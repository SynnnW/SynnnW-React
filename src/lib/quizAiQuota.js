// src/lib/quizAiQuota.js
// Perhitungan kuota AI Pico: 5x pemakaian per 3 jam berjalan (sliding window).
// Murni tanpa dependensi browser/server supaya bisa dipakai di api/leo-chat.js, frontend, dan unit test.

export const AI_QUOTA_LIMIT = 5;
export const AI_WINDOW_HOURS = 3;
export const AI_WINDOW_MS = AI_WINDOW_HOURS * 60 * 60 * 1000;

/**
 * Hitung status kuota dari daftar timestamp pemakaian (`used_at` ISO string atau epoch ms).
 * Hanya menghitung pemakaian dalam jendela `windowMs` terakhir terhadap `nowMs`.
 */
export function computeQuotaState(
  timestamps,
  nowMs = Date.now(),
  limit = AI_QUOTA_LIMIT,
  windowMs = AI_WINDOW_MS
) {
  const cutoff = nowMs - windowMs;
  const active = (Array.isArray(timestamps) ? timestamps : [])
    .map((t) => (typeof t === 'number' ? t : Date.parse(String(t))))
    .filter((ms) => Number.isFinite(ms) && ms > cutoff && ms <= nowMs + 60_000)
    .sort((a, b) => a - b);

  const used = active.length;
  const remaining = Math.max(0, limit - used);
  const allowed = remaining > 0;
  // Slot berikutnya terbuka saat pemakaian paling lama di jendela keluar dari batas 3 jam
  const oldestActive = active.length > 0 ? active[0] : null;
  const resetAtMs = !allowed && oldestActive !== null ? oldestActive + windowMs : (oldestActive !== null ? oldestActive + windowMs : null);
  const retryAfterSec = !allowed && resetAtMs !== null
    ? Math.max(1, Math.ceil((resetAtMs - nowMs) / 1000))
    : 0;

  return {
    limit,
    used,
    remaining,
    allowed,
    windowHours: Math.round(windowMs / (60 * 60 * 1000)) || AI_WINDOW_HOURS,
    resetAt: resetAtMs ? new Date(resetAtMs).toISOString() : null,
    retryAfterSec,
  };
}

/** Format waktu tunggu ramah dalam bahasa santai. */
export function formatResetCountdown(resetAt, nowMs = Date.now()) {
  if (!resetAt) return '';
  const target = typeof resetAt === 'number' ? resetAt : Date.parse(String(resetAt));
  if (!Number.isFinite(target)) return '';
  const diffMs = Math.max(0, target - nowMs);
  if (diffMs <= 0) return 'sebentar lagi';
  const totalMin = Math.ceil(diffMs / 60_000);
  const jam = Math.floor(totalMin / 60);
  const menit = totalMin % 60;
  if (jam > 0 && menit > 0) return `${jam} jam ${menit} menit lagi`;
  if (jam > 0) return `${jam} jam lagi`;
  return `${menit} menit lagi`;
}
