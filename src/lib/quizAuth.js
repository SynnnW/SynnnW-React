// src/lib/quizAuth.js
// Aturan otorisasi khusus area Quiziz:
//   - Semua login dan pengerjaan soal/OSCE/cetak soal di Quiziz WAJIB menggunakan akun Google.
//   - Sesi anonim maupun login Email/Password biasa TIDAK boleh masuk atau mengerjakan di Quiziz.

export const KOMDAS_UAS_BANNER_DISMISSED_KEY = 'qz_komdas_uas_banner_dismissed_v1';

/**
 * Mengembalikan true hanya jika user adalah akun penuh yang terautentikasi dengan Google.
 * Menolak: null/undefined, sesi anonim, serta akun email/password non-Google.
 */
export function isGoogleQuizUser(user) {
  if (!user || user.isAnonymous) return false;
  const raw = user.raw || user;
  if (raw.is_anonymous) return false;

  const directProvider = String(user.provider || raw.app_metadata?.provider || '').toLowerCase();
  const providerList = [
    ...(Array.isArray(user.providers) ? user.providers : []),
    ...(Array.isArray(raw.app_metadata?.providers) ? raw.app_metadata.providers : []),
  ].map((p) => String(p || '').toLowerCase());
  const identityProviders = Array.isArray(raw.identities)
    ? raw.identities.map((item) => String(item?.provider || '').toLowerCase())
    : [];
  const authMethod = String(user.authMethod || '').toLowerCase();

  return (
    directProvider === 'google' ||
    providerList.includes('google') ||
    identityProviders.includes('google') ||
    authMethod === 'google'
  );
}

/**
 * Menjelaskan alasan penolakan akses Quiziz bila user belum masuk via Google.
 * @returns {{ allowed: boolean, reason: 'ok' | 'unauthenticated' | 'anonymous' | 'non-google' }}
 */
export function getQuizizAuthStatus(user) {
  if (!user) return { allowed: false, reason: 'unauthenticated' };
  const raw = user.raw || user;
  if (user.isAnonymous || raw.is_anonymous) {
    return { allowed: false, reason: 'anonymous' };
  }
  if (!isGoogleQuizUser(user)) {
    return { allowed: false, reason: 'non-google' };
  }
  return { allowed: true, reason: 'ok' };
}

/**
 * Menentukan apakah halaman /login boleh otomatis mengalihkan user yang sedang aktif.
 * Untuk area 'quiziz', sesi anonim dan sesi email/password non-Google TIDAK boleh auto-redirect.
 */
export function shouldAutoRedirectAfterLogin(area, user, googlePendingRegistration = false) {
  if (googlePendingRegistration) return false;
  if (area === 'quiziz') return isGoogleQuizUser(user);
  return Boolean(user && !user.isAnonymous);
}

/** Membaca status penutupan banner pengumuman UAS Komdas dari storage yang diberikan. */
export function isBannerDismissed(storage) {
  try {
    return storage?.getItem?.(KOMDAS_UAS_BANNER_DISMISSED_KEY) === '1';
  } catch {
    return false;
  }
}

/** Menyimpan status penutupan banner pengumuman UAS Komdas agar tidak muncul/mengambang lagi. */
export function persistBannerDismissed(storage, dismissed = true) {
  try {
    if (!storage) return false;
    if (dismissed) storage.setItem(KOMDAS_UAS_BANNER_DISMISSED_KEY, '1');
    else storage.removeItem(KOMDAS_UAS_BANNER_DISMISSED_KEY);
    return true;
  } catch {
    return false;
  }
}
