// src/lib/quizAccessRules.js
// Aturan murni (bebas browser/Supabase) untuk akses Quiziz:
// 1. Bagian Materi, Praktikum, dan halaman katalog/browsing BEBAS tanpa login.
// 2. Bagian SOAL (latsol per matkul, paket UAS/UTS, OSCE solo/room) & AI WAJIB login Google pas dipencet.
// 3. Setelah baru login Google -> tampilkan kuis singkat onboarding (/quiziz/kuesioner).
// 4. User yang SUDAH login dari sebelumnya & belum melengkapi kuis singkat v2 -> tampilkan pilihan interaktif
//    (isi kuis singkat sekarang ATAU langsung lanjut kerjakan soal), bukan redirect paksa.

export const FREE_EXACT_QUIZ_PATHS = new Set([
  '/quiziz',
  '/quiziz/profil',
  '/quiziz/gizi-klinik',
  '/quizizuas',
  '/quizizuas/uts',
  '/quizizuas/osce',
]);

export const FREE_QUIZ_PATTERNS = [
  /^\/quiziz\/[^/]+\/materi(?:\/[^/]+)?$/i,
  /^\/quiziz\/[^/]+\/praktikum(?:\/[^/]+)?$/i,
];

/** Normalisasi pathname tanpa trailing slash. */
export function normalizeQuizPath(pathname) {
  const clean = String(pathname || '/').split('?')[0].replace(/\/+$/, '');
  return clean || '/';
}

/** True jika halaman termasuk area baca materi / praktikum / browsing bebas tanpa login. */
export function isFreeQuizPath(pathname) {
  const path = normalizeQuizPath(pathname);
  if (FREE_EXACT_QUIZ_PATHS.has(path)) return true;
  return FREE_QUIZ_PATTERNS.some((re) => re.test(path));
}

/** True jika halaman adalah area pengerjaan soal / kuis / OSCE aktif / AI (wajib login Google pas dipencet). */
export function isQuizQuestionPath(pathname) {
  const path = normalizeQuizPath(pathname);
  if (isFreeQuizPath(path)) return false;
  return path.startsWith('/quiziz') || path.startsWith('/quizizuas');
}

/**
 * Tentukan aksi QuizOnboardingGate secara deterministik:
 *  - 'allow'              -> render halaman langsung
 *  - 'login'              -> arahkan ke login Google (/login?from=quiziz&next=...)
 *  - 'loading'            -> tampilkan status memeriksa sesi
 *  - 'redirect_survey'    -> baru selesai login & belum onboarding -> masuk /quiziz/kuesioner
 *  - 'prompt_interactive' -> sudah login sebelumnya -> tampilkan modal pilihan interaktif di atas halaman
 */
export function decideQuizGateAction({
  pathname,
  ready = true,
  isGoogle = false,
  onboardingStatus = 'done', // 'loading' | 'done' | 'todo' | 'legacy' | 'open'
  freshLogin = false,
  promptDismissed = false,
}) {
  const free = isFreeQuizPath(pathname);

  if (!ready) {
    return free ? { action: 'allow' } : { action: 'loading' };
  }

  // Tamu / belum login Google: Materi & browsing bebas; pas mencet Soal/AI wajib login Google
  if (!isGoogle) {
    return free ? { action: 'allow' } : { action: 'login' };
  }

  // Sudah login Google
  if (onboardingStatus === 'done' || onboardingStatus === 'open') {
    return { action: 'allow' };
  }

  if (onboardingStatus === 'loading') {
    return free ? { action: 'allow' } : { action: 'loading' };
  }

  // Baru selesai login Google -> kuis singkat langsung muncul otomatis
  if (freshLogin && (onboardingStatus === 'todo' || onboardingStatus === 'legacy')) {
    return { action: 'redirect_survey' };
  }

  // Sudah login sebelumnya -> kasih pilihan interaktif (tidak dipaksa redirect)
  if (!promptDismissed && (onboardingStatus === 'todo' || onboardingStatus === 'legacy')) {
    return { action: 'prompt_interactive', isQuestionRoute: !free };
  }

  return { action: 'allow' };
}
