// src/components/quiz/QuizOnboardingGate.jsx
// Route guard untuk semua halaman Quiziz (/quiziz/* dan /quizizuas), dipasang sebagai layout route di App.jsx.
// Lolos kalau: (1) sudah login DAN (2) sudah pernah menyelesaikan onboarding (login + penjelasan + kuesioner).
// Selain itu diarahkan ke /quiziz/masuk, dengan ?next= supaya setelah selesai balik ke halaman tujuan.
import { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useQuizSession, fetchOnboardingStatus } from './quizOnboarding';
import { buildLoginUrl } from '@/lib/authRedirect';
import { isGoogleQuizUser } from '@/lib/quizAuth';

//
// KECUALI: FREE_PATHS di bawah ini boleh dilihat untuk browsing & baca materi dulu,
// sementara setiap pengerjaan soal/quiz/OSCE tetap dikunci wajib login Google.
const FREE_EXACT_PATHS = new Set([
  '/quiziz',
  '/quiziz/profil',
  '/quiziz/bahasainggris',
  '/quiziz/ftk',
  '/quiziz/pai',
  '/quiziz/kdk',
  '/quiziz/pancasila',
  '/quiziz/kesglob',
  '/quiziz/ibd',
  '/quiziz/komdas',
  '/quiziz/anfis',
  '/quiziz/gizi-klinik',
  '/quiziz/gizi-klinik/ilmu-gizi',
  '/quiziz/gizi-klinik/anfis',
  '/quizizuas',
  '/quizizuas/ftk',
  '/quizizuas/komdas',
  '/quizizuas/uts',
  '/quizizuas/osce',
  '/quiziz/komdas/materi/konsep-dasar',
]);
const FREE_PATTERNS = [/^\/quiziz\/[^/]+\/materi(?:\/[^/]+)?$/];

function isFreePath(pathname) {
  const path = String(pathname).replace(/\/+$/, '') || '/';
  if (FREE_EXACT_PATHS.has(path)) return true;
  return FREE_PATTERNS.some((re) => re.test(path));
}

export default function QuizOnboardingGate() {
  const { pathname, search } = useLocation();
  const { ready, user } = useQuizSession();
  const [res, setRes] = useState({ uid: null, value: null }); // hasil cek terakhir, dikunci ke uid
  const isGoogle = isGoogleQuizUser(user);

  useEffect(() => {
    if (!ready || !isGoogle || !user?.uid) return undefined;
    let alive = true;
    fetchOnboardingStatus(user.uid).then((s) => { if (alive) setRes({ uid: user.uid, value: s }); });
    return () => { alive = false; };
  }, [ready, isGoogle, user?.uid]); // eslint-disable-line react-hooks/exhaustive-deps

  if (isFreePath(pathname)) return <Outlet />;

  // null = masih memeriksa · 'done' | 'todo' | 'open'
  if (!ready) return <div className="qg-loading" role="status">Memeriksa sesi…</div>;
  if (!isGoogle) {
    return <Navigate to={buildLoginUrl({ next: pathname + search, from: 'quiziz' })} replace />;
  }

  const status = res.uid === user.uid ? res.value : null;
  if (status === null) return <div className="qg-loading" role="status">Memeriksa sesi…</div>;
  if (status === 'todo') {
    const next = encodeURIComponent(pathname + search);
    return <Navigate to={`/quiziz/kuesioner?next=${next}`} replace />;
  }
  return <Outlet />; // 'done' atau 'open' (fail-open)
}
