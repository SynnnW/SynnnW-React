// src/lib/authRedirect.js
// Helper terpusat untuk route login tunggal (/login) di seluruh website SynnnW
// (Web Utama, Admin, 26Menfess, Quiziz/UAS/OSCE, dan Makrab).
// Mencegah open-redirect dan redirect loop secara konsisten.

const BLOCKED_PREFIXES = ['/login', '/26menfess/masuk', '/quiziz/masuk'];

/**
 * Validasi path redirect internal yang aman.
 * Hanya mengizinkan path relatif satu origin (diawali `/`, bukan `//` atau URL eksternal)
 * dan tidak mengarah kembali ke halaman login agar bebas loop.
 */
export function safeInternalPath(raw, fallback = '') {
  if (typeof raw !== 'string') return fallback;
  const trimmed = raw.trim();
  if (!trimmed || !trimmed.startsWith('/')) return fallback;
  if (trimmed.startsWith('//') || trimmed.startsWith('/\\')) return fallback;
  if (trimmed.includes('://') || /[\r\n\0]/.test(trimmed)) return fallback;
  const lower = trimmed.toLowerCase();
  if (BLOCKED_PREFIXES.some((p) => lower === p || lower.startsWith(`${p}?`) || lower.startsWith(`${p}/`))) {
    return fallback;
  }
  return trimmed;
}

/**
 * Menyusun URL menuju halaman login utama `/login` dengan parameter `next` dan `from` yang aman.
 */
export function buildLoginUrl({ next = '', from = '' } = {}) {
  const params = new URLSearchParams();
  const cleanNext = safeInternalPath(next, '');
  if (cleanNext) params.set('next', cleanNext);
  if (from && /^[a-z0-9_-]{1,24}$/i.test(from)) params.set('from', from.toLowerCase());
  const qs = params.toString();
  return qs ? `/login?${qs}` : '/login';
}

/**
 * Menentukan konteks asal login agar tampilan /login menyesuaikan fitur yang dituju
 * tanpa memisahkan sesi atau database.
 */
export function detectLoginArea(fromParam = '', nextPath = '') {
  const f = String(fromParam || '').toLowerCase();
  if (f === 'menfess' || f === '26menfess') return 'menfess';
  if (f === 'quiziz' || f === 'uas' || f === 'osce') return 'quiziz';
  if (f === 'makrab') return 'makrab';
  if (f === 'admin') return 'admin';

  const n = String(nextPath || '').toLowerCase();
  if (n.startsWith('/26menfess')) return 'menfess';
  if (n.startsWith('/quiziz')) return 'quiziz';
  if (n.startsWith('/makrab')) return 'makrab';
  if (n.startsWith('/admin-dashboard')) return 'admin';
  return 'main';
}
