// src/components/quiz/QuizOnboardingGate.jsx
// Route guard untuk seluruh area Quiziz (/quiziz/* dan /quizizuas/*):
// - Bagian Materi, Praktikum, dan katalog/browsing BEBAS tanpa login.
// - Bagian SOAL (latsol per matkul, paket UAS/UTS, OSCE aktif) & AI WAJIB login Google pas dipencet.
// - User yang BARU selesai login Google -> diarahkan ke kuis singkat (/quiziz/kuesioner).
// - User yang SUDAH login dari sebelumnya & belum isi kuis singkat v2 -> diberi pilihan interaktif
//   (Isi Kuis Singkat Dulu vs Langsung Kerjakan Soal) tanpa redirect paksa.
import { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  useQuizSession,
  fetchOnboardingStatus,
  isFreshQuizLogin,
  clearFreshQuizLogin,
  isOnboardingPromptDismissed,
  dismissOnboardingPrompt,
} from './quizOnboarding';
import QuizShortSurveyPrompt from './QuizShortSurveyPrompt';
import { buildLoginUrl } from '@/lib/authRedirect';
import { isGoogleQuizUser } from '@/lib/quizAuth';
import { decideQuizGateAction } from '@/lib/quizAccessRules';

export default function QuizOnboardingGate() {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const { ready, user } = useQuizSession();
  const [res, setRes] = useState({ uid: null, value: null }); // hasil cek terakhir, dikunci ke uid
  const [promptSkippedUid, setPromptSkippedUid] = useState(null);
  const isGoogle = isGoogleQuizUser(user);

  useEffect(() => {
    if (!ready || !isGoogle || !user?.uid) return undefined;
    let alive = true;
    fetchOnboardingStatus(user.uid).then((s) => {
      if (alive) setRes({ uid: user.uid, value: s });
    });
    return () => { alive = false; };
  }, [ready, isGoogle, user?.uid]);

  const onboardingStatus = !isGoogle || !user?.uid
    ? 'done'
    : (res.uid === user.uid ? (res.value || 'loading') : 'loading');

  const freshLogin = isGoogle && isFreshQuizLogin();
  const promptDismissed = Boolean(
    user?.uid && (promptSkippedUid === user.uid || isOnboardingPromptDismissed(user.uid))
  );

  const decision = decideQuizGateAction({
    pathname,
    ready,
    isGoogle,
    onboardingStatus,
    freshLogin,
    promptDismissed,
  });

  if (decision.action === 'loading') {
    return <div className="qg-loading" role="status">Memeriksa sesi…</div>;
  }

  if (decision.action === 'login') {
    return <Navigate to={buildLoginUrl({ next: pathname + search, from: 'quiziz' })} replace />;
  }

  if (decision.action === 'redirect_survey') {
    clearFreshQuizLogin();
    const next = encodeURIComponent(pathname + search);
    return <Navigate to={`/quiziz/kuesioner?next=${next}`} replace />;
  }

  const handleStartSurvey = () => {
    const next = encodeURIComponent(pathname + search);
    navigate(`/quiziz/kuesioner?next=${next}&mode=prompt`);
  };

  const handleContinueDirect = () => {
    if (user?.uid) {
      dismissOnboardingPrompt(user.uid);
      setPromptSkippedUid(user.uid);
    }
  };

  return (
    <>
      <Outlet />
      {decision.action === 'prompt_interactive' && (
        <QuizShortSurveyPrompt
          user={user}
          isQuestionRoute={decision.isQuestionRoute}
          onStartSurvey={handleStartSurvey}
          onContinueDirect={handleContinueDirect}
        />
      )}
    </>
  );
}
