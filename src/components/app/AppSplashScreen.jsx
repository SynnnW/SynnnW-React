// src/components/app/AppSplashScreen.jsx
// Layar pembuka beranimasi "SynnnW Studio" dengan Pico 3D halus (+ fallback instan Pico 2D kartun).
import { useEffect, useState } from 'react';
import Mascot from '../mascot/Mascot';

const SPLASH_DURATION_MS = 2200;
const REDUCED_DURATION_MS = 650;

export default function AppSplashScreen({ onDone }) {
  const [mood, setMood] = useState('wave');
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reduced = typeof window !== 'undefined'
      && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const total = reduced ? REDUCED_DURATION_MS : SPLASH_DURATION_MS;

    const moodTimer = setTimeout(() => setMood('celebrate'), reduced ? 150 : 780);
    const exitTimer = setTimeout(() => setExiting(true), total - 320);
    const doneTimer = setTimeout(() => onDone?.(), total);

    return () => {
      clearTimeout(moodTimer);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone]);

  const handleSkip = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(() => onDone?.(), 240);
  };

  return (
    <div
      className={`sw-splash${exiting ? ' is-exiting' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="SynnnW Studio Splash Screen"
    >
      <div className="sw-splash-glow" aria-hidden="true" />

      <div className="sw-splash-center">
        <div className="sw-splash-mascot-stage" title="Ketuk Pico!">
          <Mascot mood={mood} size="lg" />
        </div>

        <div className="sw-splash-brand">
          <h1 className="sw-splash-title">
            Synnn<span>W</span> Studio
          </h1>
          <p className="sw-splash-sub">Dashboard · Quiziz · 26Menfess</p>
        </div>

        <div className="sw-splash-bar" aria-hidden="true">
          <div className="sw-splash-bar-fill" />
        </div>
      </div>

      <button type="button" className="sw-splash-skip" onClick={handleSkip}>
        Lewati <i className="fa-solid fa-arrow-right" aria-hidden="true" />
      </button>
    </div>
  );
}
