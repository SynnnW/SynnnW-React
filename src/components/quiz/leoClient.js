// src/components/quiz/leoClient.js
// Klien tipis ke /api/leo-chat (API key Gemini TIDAK pernah ada di browser; server yang memegangnya).
// Server mewajibkan sesi login Supabase: token dikirim lewat header Authorization.
import { supabase } from '@/supabaseClient';

async function authHeader() {
  const { data } = await supabase.auth.getSession();
  let session = data?.session;
  // Refresh otomatis bila token hampir/sudah kedaluwarsa agar tidak kena 401 palsu
  if (session?.expires_at && session.expires_at * 1000 - Date.now() < 60000) {
    const refreshed = await supabase.auth.refreshSession().catch(() => null);
    if (refreshed?.data?.session) session = refreshed.data.session;
  }
  const token = session?.access_token;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function post(body) {
  const res = await fetch('/api/leo-chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(await authHeader()) },
    body: JSON.stringify(body),
  });
  const contentType = res.headers.get('content-type') || '';
  const json = contentType.includes('application/json')
    ? await res.json().catch(() => ({}))
    : {};
  if (!res.ok) {
    const fallbackMsg = !contentType.includes('application/json') && res.status === 404
      ? 'Endpoint /api/leo-chat tidak ditemukan di server.'
      : `HTTP ${res.status}`;
    const err = new Error(json.error || fallbackMsg);
    err.status = res.status;
    err.retryAfter = json.retryAfter;
    err.code = json.code;
    err.quota = json.quota || null;
    throw err;
  }
  if (!contentType.includes('application/json')) {
    const err = new Error('Endpoint /api/leo-chat mengembalikan HTML bukan JSON. Pastikan vercel.json mengecualikan /api/.');
    err.status = 502;
    throw err;
  }
  return json;
}

/** Cek sisa kuota token AI (5x / 3 jam berjalan) dari database Supabase. */
export const fetchAiQuota = () => post({ mode: 'quota' });

/**
 * Chat bebas Pico AI.
 * history = [{role:'user'|'model', text}] (maks 10 terakhir dikirim).
 * needTitle = true pada pesan pertama thread baru agar server sekalian membuatkan judul singkat.
 */
export const sendChat = ({ message, history, pageContext, materiText, latsolText, pagesText = '', needTitle = false }) =>
  post({ mode: 'chat', message, history, pageContext, materiText, latsolText, pagesText, needTitle });

/** Penjelasan soal; server meng-cache per questionId di tabel quiz_ai_explanations. */
export const explainQuestion = ({ questionId, question, options, correctIndex, pageContext }) =>
  post({ mode: 'explain', questionId, question, options, correctIndex, pageContext });
