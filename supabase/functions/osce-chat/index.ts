// supabase/functions/osce-chat/index.ts
// Proxy aman ke Gemini API supaya API key tidak pernah dikirim ke browser.
// Dipanggil lewat supabase.functions.invoke('osce-chat', { body: {...} }) dari
// src/lib/osceApi.js (fungsi askLawanAI). verify_jwt=true, jadi hanya user
// yang sudah login (sudah lewat QuizOnboardingGate) yang bisa memanggil ini.
//
// Secret yang WAJIB diset manual (Supabase Dashboard -> Edge Functions -> Secrets,
// atau `supabase secrets set GEMINI_API_KEY=...`):
//   GEMINI_API_KEY  - API key dari https://aistudio.google.com/apikey
// Opsional:
//   GEMINI_MODEL    - default "gemini-2.5-flash-lite" (murah & stabil). Bisa
//                      diganti ke model Gemini lain kapan saja tanpa deploy ulang.

import { createClient } from 'jsr:@supabase/supabase-js@2';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS_HEADERS });

  try {
    const authHeader = req.headers.get('Authorization') || '';
    if (!authHeader) return json({ error: 'not_authenticated' }, 401);

    // Pastikan pemanggil memang user yang sudah login (verify_jwt di gateway sudah
    // menjamin ini, baris ini cuma lapis kedua + siapa tahu nanti dipakai utk rate limit).
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: authHeader } } },
    );
    const { data: userData, error: userErr } = await supabase.auth.getUser();
    if (userErr || !userData?.user) return json({ error: 'not_authenticated' }, 401);

    const body = await req.json().catch(() => null);
    const message = typeof body?.message === 'string' ? body.message.trim().slice(0, 500) : '';
    if (!message) return json({ error: 'invalid_request' }, 400);

    const setting = String(body?.setting || '').slice(0, 1500);
    const lawanTitle = String(body?.lawanTitle || 'Klien').slice(0, 80);
    const lawanBrief = String(body?.lawanBrief || '').slice(0, 1500);
    const phaseTitle = String(body?.phaseTitle || '').slice(0, 120);
    const phaseGuide = String(body?.phaseGuide || '').slice(0, 800);
    const history: Array<{ role: string; text: string }> = Array.isArray(body?.history) ? body.history : [];

    const apiKey = Deno.env.get('GEMINI_API_KEY');
    if (!apiKey) return json({ error: 'server_not_configured' }, 500);
    const model = Deno.env.get('GEMINI_MODEL') || 'gemini-2.5-flash-lite';

    const systemInstruction = [
      `Kamu memerankan karakter "${lawanTitle}" dalam simulasi latihan komunikasi keperawatan (OSCE) berbahasa Indonesia.`,
      setting ? `Latar situasi: ${setting}` : '',
      lawanBrief ? `Watak dan latar belakang karaktermu: ${lawanBrief}` : '',
      phaseTitle ? `Fase percakapan saat ini: "${phaseTitle}". ${phaseGuide}` : '',
      'Balas HANYA sebagai karakter ini dalam Bahasa Indonesia sehari-hari, jangan keluar peran, jangan menyebut dirimu AI/model, dan jangan menambahkan catatan atau penjelasan di luar dialog.',
      'Tunjukkan emosi dan nada bicara sesuai watak karaktermu apa adanya, termasuk kalau memang digambarkan marah, ketus, panik, atau tidak sabar -- ini latihan menghadapi pasien/keluarga yang sulit, jadi jangan dihaluskan jadi sopan kalau wataknya memang bukan begitu.',
      'Balas singkat dan natural, sekitar maksimal 15 kata dalam satu atau dua kalimat pendek saja.',
      'Tetap hindari kekerasan eksplisit, ujaran kebencian/SARA, atau konten seksual -- cukup nada kasar/tidak sabar secukupnya sesuai watak karakter.',
    ].filter(Boolean).join('\n');

    const contents = [
      ...history.slice(-12).map((h) => ({
        role: h.role === 'perawat' ? 'user' : 'model',
        parts: [{ text: String(h.text || '').slice(0, 500) }],
      })),
      { role: 'user', parts: [{ text: message }] },
    ];

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemInstruction }] },
          contents,
          generationConfig: { maxOutputTokens: 80, temperature: 0.95 },
          safetySettings: [
            { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_ONLY_HIGH' },
            { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_ONLY_HIGH' },
            { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
            { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          ],
        }),
      },
    );

    if (!geminiRes.ok) {
      console.error('gemini_http_error', geminiRes.status, await geminiRes.text());
      return json({ error: 'ai_unavailable' }, 502);
    }

    const data = await geminiRes.json();
    const candidate = data?.candidates?.[0];
    const text = (candidate?.content?.parts || []).map((p: { text?: string }) => p.text || '').join('').trim();

    if (!text) {
      const blocked = candidate?.finishReason === 'SAFETY';
      return json({ error: blocked ? 'ai_blocked' : 'ai_empty' }, 502);
    }

    return json({ text });
  } catch (e) {
    console.error('osce-chat_error', e);
    return json({ error: 'server_error' }, 500);
  }
});
