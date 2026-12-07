// src/pages/quiziz/QuizMasuk.jsx — route: /quiziz/masuk
// Route kompatibilitas: semua proses login Quiziz sekarang terpusat di /login (AuthLogin.jsx).
// Jika belum login (atau masih sesi anonim) → langsung ke /login?next=...&from=quiziz.
// Jika sudah login → cek status onboarding, lanjut ke halaman tujuan atau kuesioner.
import { useEffect } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { useQuizSession, fetchOnboardingStatus, safeNext } from '../../components/quiz/quizOnboarding';
import { buildLoginUrl } from '@/lib/authRedirect';
import { isGoogleQuizUser } from '@/lib/quizAuth';

export default function QuizMasuk() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeNext(params.get('next'));
  const { ready, user } = useQuizSession();
  const isGoogle = isGoogleQuizUser(user);

  useEffect(() => {
    if (!ready || !isGoogle || !user?.uid) return;
    let alive = true;
    fetchOnboardingStatus(user.uid).then((s) => {
      if (!alive) return;
      if (s === 'done' || s === 'open') navigate(next, { replace: true });
      else navigate(`/quiziz/kuesioner?next=${encodeURIComponent(next)}`, { replace: true });
    });
    return () => { alive = false; };
  }, [ready, isGoogle, user?.uid, next, navigate]);

  if (!ready) return <div className="qg-loading" role="status">Memeriksa sesi…</div>;
  if (!isGoogle) {
    return <Navigate to={buildLoginUrl({ next, from: 'quiziz' })} replace />;
  }
  return <div className="qg-loading" role="status">Mengarahkan ke Quiziz…</div>;
}
