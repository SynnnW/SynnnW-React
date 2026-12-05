// src/components/quiz/QuizOnboardingGate.jsx
// Route guard untuk semua halaman Quiziz (/quiziz/* dan /quizizuas), dipasang sebagai layout route di App.jsx.
// Lolos kalau: (1) sudah login DAN (2) sudah pernah menyelesaikan onboarding (login + penjelasan + kuesioner).
// Selain itu diarahkan ke /quiziz/masuk, dengan ?next= supaya setelah selesai balik ke halaman tujuan.
import { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useQuizSession, fetchOnboardingStatus } from './quizOnboarding';
import { buildLoginUrl } from '@/lib/authRedirect';

//
// KECUALI: FREE_PATHS di bawah ini boleh dilihat tanpa login sama sekali ("browsing" dulu,
// baru diminta login pas benar-benar mau "ngerjain"). Daftar ini SENGAJA sempit dan manual:
// - Beranda Quiziz + hub tiap matkul yang BELUM ada soal embed langsung di halaman hub-nya
//   (PAI/KDK/Pancasila/Kesglob/IBD/Komdas — semuanya masih "Coming Soon" TMPicker polos).
// - Hub UAS dan hub OSCE (cuma menu/aturan, bukan soal).
// - Sesi solo OSCE (perlu dibuka tanpa login supaya jatah "1x chat AI gratis" bisa kepake).
// - SATU materi gratis di seluruh web: Komdas TM1 "Konsep Dasar Komunikasi".
// JANGAN tambah Bahasa Inggris/FTK ke daftar ini -- QuizEngine (soal sungguhan) dirender
// langsung di halaman hub-nya sendiri (lihat QuizBahasaInggris.jsx/QuizFTK.jsx), jadi hub-nya
// WAJIB tetap di balik gate, dan materi/praktikum matkul lain WAJIB tetap gated juga.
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
  '/quizizuas',
  '/quizizuas/ftk',
  '/quizizuas/komdas',
  '/quizizuas/uts',
  '/quizizuas/osce',
  '/quiziz/komdas/materi/konsep-dasar',
]);
const FREE_PATTERNS = [/^\/quizizuas\/osce\/solo\/[^/]+$/, /^\/quiziz\/[^/]+\/materi(?:\/[^/]+)?$/];

function isFreePath(pathname) {
  const path = String(pathname).replace(/\/+$/, '') || '/';
  if (FREE_EXACT_PATHS.has(path)) return true;
  return FREE_PATTERNS.some((re) => re.test(path));
}

export default function QuizOnboardingGate() {
  const { pathname, search } = useLocation();
  const { ready, user } = useQuizSession();
  const [res, setRes] = useState({ uid: null, value: null }); // hasil cek terakhir, dikunci ke uid

  useEffect(() => {
    if (!ready || !user) return undefined;
    let alive = true;
    fetchOnboardingStatus(user.uid).then((s) => { if (alive) setRes({ uid: user.uid, value: s }); });
    return () => { alive = false; };
  }, [ready, user?.uid]); // eslint-disable-line react-hooks/exhaustive-deps

  if (isFreePath(pathname)) return <Outlet />;

  // null = masih memeriksa · 'done' | 'todo' | 'open'
  if (!ready) return <div className="qg-loading" role="status">Memeriksa sesi…</div>;
  if (!user || user.isAnonymous) {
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
