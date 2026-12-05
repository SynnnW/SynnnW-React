// api/send-telegram.js
// Vercel Serverless Function — proxy Telegram
// Token & Chat ID disimpan di Vercel Environment Variables:
//   TELEGRAM_BOT_TOKEN = token dari BotFather
//   TELEGRAM_CHAT_ID   = chat/group ID tujuan (dari @userinfobot)

const rateMap = new Map();
const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 5;

function checkIpLimit(req) {
  const ip =
    String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown')
      .split(',')[0]
      .trim();
  const now = Date.now();
  const entry = rateMap.get(ip) || { start: now, count: 0 };
  if (now - entry.start > RATE_WINDOW_MS) {
    entry.start = now;
    entry.count = 0;
  }
  if (entry.count >= RATE_MAX) return false;
  entry.count += 1;
  rateMap.set(ip, entry);
  if (rateMap.size > 2000) rateMap.clear();
  return true;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  if (!checkIpLimit(req)) {
    return res.status(429).json({ error: 'Terlalu banyak permintaan. Coba lagi dalam 1 menit.' });
  }

  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const CHAT_ID   = process.env.TELEGRAM_CHAT_ID;

  if (!BOT_TOKEN || !CHAT_ID) {
    return res.status(500).json({ error: 'Telegram belum dikonfigurasi di Vercel env vars' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { return res.status(400).json({ error: 'Payload JSON tidak valid' }); }
  }
  if (!body || typeof body !== 'object') {
    return res.status(400).json({ error: 'Body kosong' });
  }

  const clip = (v, max = 500) => String(v ?? '').slice(0, max);
  let text;

  // ── Tipe 1: Hasil Quiz ──
  if (!body.type || body.type === 'quiz_result') {
    const { nickname, subject, score, maxScore, correct, total, duration, mode, suggestion } = body;
    const totalNum = Number(total) || 0;
    const correctNum = Number(correct) || 0;
    const pct   = totalNum > 0 ? Math.round((correctNum / totalNum) * 100) : 0;
    const medal = pct >= 80 ? '🏆' : pct >= 60 ? '💪' : pct >= 40 ? '📖' : '😢';
    text = [
      `${medal} *HASIL QUIZ KEPERAWATAN*`,
      ``,
      `👤 *Nama:* ${esc(clip(nickname, 80))}`,
      `📚 *Matkul:* ${esc(clip(subject, 120))}`,
      `🎯 *Skor:* ${esc(clip(score, 40))} / ${esc(clip(maxScore, 40))}`,
      `✅ *Benar:* ${esc(correctNum)} dari ${esc(totalNum)} soal \\(${pct}%\\)`,
      `⏱️ *Durasi:* ${esc(clip(duration, 40))}`,
      `🎮 *Mode:* ${mode === 'hard' ? '🔴 Timed' : '🟢 Unlimited'}`,
      ``,
      `💡 *Saran:*`,
      esc(clip(suggestion || '-', 1000)),
      ``,
      `_Dikirim via Quiz Keperawatan SynnnW_`,
    ].join('\n');

  // ── Tipe 2: Saran Website ──
  } else if (body.type === 'saran_website') {
    const name = clip(body.name || 'Anonim', 80).trim();
    const message = clip(body.message, 1500).trim();
    if (!message) return res.status(400).json({ error: 'Pesan tidak boleh kosong' });
    text = [
      `💬 *SARAN WEBSITE*`,
      ``,
      `👤 *Dari:* ${esc(name || 'Anonim')}`,
      ``,
      `📝 *Pesan:*`,
      esc(message),
      ``,
      `_Dikirim via Form Saran SynnnW Website_`,
    ].join('\n');

  } else {
    return res.status(400).json({ error: 'Tipe pesan tidak dikenal' });
  }

  try {
    const r = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ chat_id: CHAT_ID, text, parse_mode: 'MarkdownV2' }),
      }
    );
    const data = await r.json();
    if (!data.ok) return res.status(400).json({ error: data.description });
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}

// Escape karakter khusus MarkdownV2
function esc(str = '') {
  return String(str).replace(/[_*[\]()~`>#+\-=|{}.!\\]/g, '\\$&');
}
