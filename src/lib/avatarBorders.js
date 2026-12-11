// src/lib/avatarBorders.js
// Definisi 4 pilihan border foto profil Quiziz:
// - none            : Polos (selalu terbuka)
// - streak_7        : Terkunci — terbuka saat streak mencapai 7 hari (Api Ungu)
// - streak_10       : Terkunci — terbuka saat streak mencapai 10 hari atau mentok 18 Des (Api Warna-Warni)
// - admin_exclusive : Eksklusif hanya untuk akun Admin
import { BORDER_STREAK_7_DAYS, BORDER_STREAK_10_DAYS, UAS_RAINBOW_DATE_KEY } from './dailyStreak';

export const AVATAR_BORDERS = [
  {
    id: 'none',
    name: 'Polos',
    subtitle: 'Tampilan bersih bawaan akun Google',
    kind: 'free',
    requiredDays: 0,
    unlockLabel: 'Selalu terbuka',
    badgeIcon: null,
  },
  {
    id: 'streak_7',
    name: 'Api Ungu',
    subtitle: 'Bingkai energi ungu menyala',
    kind: 'streak',
    requiredDays: BORDER_STREAK_7_DAYS,
    unlockLabel: `Terkunci · Streak ${BORDER_STREAK_7_DAYS} hari`,
    badgeIcon: 'fa-fire',
  },
  {
    id: 'streak_10',
    name: 'Pelangi Finisher',
    subtitle: 'Bingkai warna-warni pejuang UAS',
    kind: 'streak',
    requiredDays: BORDER_STREAK_10_DAYS,
    unlockLabel: `Terkunci · Streak ${BORDER_STREAK_10_DAYS} hari`,
    badgeIcon: 'fa-sparkles',
  },
  {
    id: 'admin_exclusive',
    name: 'Sovereign Admin',
    subtitle: 'Bingkai emas-zamrud eksklusif pengelola',
    kind: 'admin',
    requiredDays: 0,
    unlockLabel: 'Khusus Admin',
    badgeIcon: 'fa-crown',
  },
];

export const VALID_AVATAR_BORDER_IDS = new Set(AVATAR_BORDERS.map((b) => b.id));

export function getAvatarBorderMeta(borderId) {
  return AVATAR_BORDERS.find((b) => b.id === borderId) || AVATAR_BORDERS[0];
}

/** Hitung max streak + status tanggal 18 dari objek hasil readDailyStreak(). */
export function extractBorderProgress(streak) {
  const effective = Math.max(0, Number(streak?.effectiveStreak) || 0);
  const longest = Math.max(effective, Number(streak?.longestStreak) || 0);
  const todayKey = streak?.todayKey || '';
  const reachedDec18 = Boolean(
    streak?.todayActive && effective >= 1 && todayKey >= UAS_RAINBOW_DATE_KEY
  );
  return { maxStreak: longest, effectiveStreak: effective, reachedDec18 };
}

/** Mengecek apakah border tertentu sudah terbuka untuk pengguna. */
export function isAvatarBorderUnlocked(borderId, { maxStreak = 0, isAdmin = false, reachedDec18 = false } = {}) {
  const safeMax = Math.max(0, Number(maxStreak) || 0);
  switch (borderId) {
    case 'none':
      return true;
    case 'streak_7':
      return safeMax >= BORDER_STREAK_7_DAYS;
    case 'streak_10':
      return safeMax >= BORDER_STREAK_10_DAYS || Boolean(reachedDec18);
    case 'admin_exclusive':
      return Boolean(isAdmin);
    default:
      return false;
  }
}

/** Memastikan border yang dipakai benar-benar valid & sudah terbuka, fallback ke 'none'. */
export function resolveEquippedAvatarBorder(borderId, ctx = {}) {
  if (!borderId || !VALID_AVATAR_BORDER_IDS.has(borderId)) return 'none';
  return isAvatarBorderUnlocked(borderId, ctx) ? borderId : 'none';
}
