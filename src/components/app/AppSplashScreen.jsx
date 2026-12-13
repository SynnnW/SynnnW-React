// src/components/app/AppSplashScreen.jsx
// Splash screen global editorial yang tenang & minimalis untuk seluruh web SynnnW Studio:
// hanya Pico + wordmark tipis "SynnnW", tanpa glow berlebihan, lengkap dengan exit animation & reduced-motion.
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Mascot from '../mascot/Mascot';
import { EASE_IN_OUT, EASE_OUT, SPRING_GENTLE, usePrefersReducedMotion } from '@/lib/motion';

export const SPLASH_SESSION_KEY = 'synnnw_app_splash_seen_v1';
export const SPLASH_REPLAY_EVENT = 'synnnw:replay-splash';

export function hasSeenGlobalSplash() {
  try {
    return sessionStorage.getItem(SPLASH_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function markGlobalSplashSeen() {
  try {
    sessionStorage.setItem(SPLASH_SESSION_KEY, '1');
  } catch {
    /* ignore */
  }
}

export function triggerGlobalSplashReplay() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(SPLASH_REPLAY_EVENT));
  }
}

const SPLASH_DURATION_MS = 1450;
const REDUCED_DURATION_MS = 420;

const SPLASH_CSS = `
  .swg-splash {
    position: fixed;
    inset: 0;
    z-index: 10500;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: var(--nm-bg, var(--bg, #1B1E22));
    color: var(--text, #ECE9E0);
    padding: 24px;
    font-family: var(--font-body, 'Plus Jakarta Sans', system-ui, sans-serif);
  }
  .swg-splash-center {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 14px;
    text-align: center;
  }
  .swg-splash-mascot {
    width: 176px;
    height: 176px;
    display: grid;
    place-items: center;
  }
  .swg-splash-wordmark {
    margin: 0;
    font-family: var(--font-display, 'Playfair Display', Georgia, serif);
    font-style: italic;
    font-weight: 600;
    font-size: clamp(1.55rem, 4vw, 2.05rem);
    letter-spacing: -0.02em;
    line-height: 1.1;
    color: var(--text, #ECE9E0);
  }
  .swg-splash-wordmark span {
    color: var(--accent-text, var(--accent, #D7FF3A));
  }
  .swg-splash-line {
    width: 92px;
    height: 2px;
    border-radius: 999px;
    background: var(--nm-edge, rgba(236, 233, 224, 0.14));
    overflow: hidden;
    margin-top: 2px;
  }
  .swg-splash-line-fill {
    width: 100%;
    height: 100%;
    border-radius: 999px;
    background: var(--accent-text, var(--accent, #D7FF3A));
    transform-origin: left center;
  }
  .swg-splash-skip {
    position: fixed;
    right: 20px;
    bottom: calc(22px + env(safe-area-inset-bottom, 0px));
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    padding: 0 18px;
    border-radius: 999px;
    border: 1px solid var(--nm-edge, var(--border2, rgba(236, 233, 224, 0.18)));
    background: var(--nm-bg, var(--bg2, #212529));
    box-shadow: var(--nm-raise-sm, none);
    color: var(--text-dim, #A3A8AE);
    font-family: var(--font-mono, monospace);
    font-size: 0.74rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    cursor: pointer;
    transition: color 0.16s ease, border-color 0.16s ease;
  }
  .swg-splash-skip:hover {
    color: var(--text, #ECE9E0);
    border-color: var(--accent-text, var(--accent, #D7FF3A));
  }
  .swg-splash-skip:focus-visible {
    outline: 2px solid var(--accent-text, var(--accent, #D7FF3A));
    outline-offset: 2px;
  }
`;

export default function AppSplashScreen({ onDone }) {
  const reduced = usePrefersReducedMotion();
  const [mood, setMood] = useState('wave');

  useEffect(() => {
    const total = reduced ? REDUCED_DURATION_MS : SPLASH_DURATION_MS;
    const moodTimer = setTimeout(() => setMood('happy'), reduced ? 100 : 580);
    const doneTimer = setTimeout(() => onDone?.(), total);
    return () => {
      clearTimeout(moodTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone, reduced]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onDone?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onDone]);

  return (
    <motion.div
      className="swg-splash"
      role="dialog"
      aria-modal="true"
      aria-label="SynnnW Splash Screen"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: reduced ? 1 : 1.015,
        transition: { duration: reduced ? 0.14 : 0.34, ease: EASE_IN_OUT },
      }}
    >
      <style>{SPLASH_CSS}</style>

      <div className="swg-splash-center">
        <motion.div
          className="swg-splash-mascot"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.92 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          transition={reduced ? { duration: 0.14 } : SPRING_GENTLE}
        >
          <Mascot mood={mood} size={148} force2D />
        </motion.div>

        <motion.h1
          className="swg-splash-wordmark"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0.12 : 0.38, delay: reduced ? 0 : 0.12, ease: EASE_OUT }}
        >
          Synnn<span>W</span>
        </motion.h1>

        {!reduced && (
          <div className="swg-splash-line" aria-hidden="true">
            <motion.div
              className="swg-splash-line-fill"
              initial={{ scaleX: 0.05 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.25, ease: EASE_OUT }}
            />
          </div>
        )}
      </div>

      <button type="button" className="swg-splash-skip" onClick={() => onDone?.()}>
        Lewati
      </button>
    </motion.div>
  );
}
