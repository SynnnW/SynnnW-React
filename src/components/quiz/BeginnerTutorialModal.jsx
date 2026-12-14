// src/components/quiz/BeginnerTutorialModal.jsx
// Spotlight Web Tour interaktif 6 langkah: belakang gelap, sorot elemen asli sambil nunjuk-nunjuk,
// copy singkat santai (tidak bertele-tele), dan selalu bisa di-skip kapan saja.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { TemperMascot2D } from '../CloudeeBubble';
import { useAppMode } from '../app/AppModeContext';
import {
  TUTORIAL_OPEN_EVENT,
  hasSeenBeginnerTutorial,
  markBeginnerTutorialSeen,
} from './tutorialBus';
import '../../styles/beginnerTutorial.css';

const QUIZIZ_STEPS = [
  {
    id: 'mala',
    selectors: ['[data-tour="mala"]'],
    mood: 'happy',
    title: 'MALA (Materi & Latsol)',
    text: 'Pilih semester, baca materi lengkap, cetak PDF, dan latihan soal per-TM.',
  },
  {
    id: 'uts',
    selectors: ['[data-tour="uts"]'],
    mood: 'smug',
    title: 'Area UTS',
    text: 'Kisi-kisi Tengah Semester, paket bank soal, dan jadwal ujian.',
  },
  {
    id: 'uas',
    selectors: ['[data-tour="uas"]'],
    mood: 'thinking',
    title: 'Area UAS',
    text: 'Persiapan Akhir Semester lengkap dengan kisi-kisi & simulasi soal.',
  },
  {
    id: 'ai',
    selectors: ['[data-tour="ai"]'],
    mood: 'celebrate',
    title: 'Tanya Pico AI',
    text: 'Chat khusus buat bedah materi, istilah medis, atau contoh soal kuliah.',
  },
  {
    id: 'streak',
    selectors: ['[data-tour="streak"]'],
    mood: 'happy',
    title: 'Api Streak',
    text: 'Otomatis nyala pas kamu buka materi atau mulai kuis tiap hari.',
  },
  {
    id: 'pico-auth',
    selectors: ['.pk-dock-anchor', '[data-tour="auth"]'],
    mood: 'smug',
    title: 'Pico Cepat & Akun',
    text: 'Klik Pico di pojok buat tanya cepat, atau masuk akun biar progres tersimpan.',
  },
];

const APP_STEPS = [
  {
    id: 'app-quiziz',
    selectors: ['[data-tour="app-quiziz"]'],
    mood: 'happy',
    title: 'Quiziz & Materi',
    text: 'Semua materi kuliah, PDF, Latsol, dan UTS/UAS kumpul di sini.',
  },
  {
    id: 'app-anatomy',
    selectors: ['[data-tour="app-anatomy"]'],
    mood: 'celebrate',
    title: 'Anatomy Lab 3D',
    text: 'Putar model organ, sel, & DNA 3D langsung dari HP.',
  },
  {
    id: 'app-menfess',
    selectors: ['[data-tour="app-menfess"]'],
    mood: 'smug',
    title: '26Menfess',
    text: 'Baca & kirim menfess anonim langsung dari dalam app.',
  },
  {
    id: 'app-streak',
    selectors: ['[data-tour="streak"]'],
    mood: 'happy',
    title: 'Api Streak',
    text: 'Otomatis nyala tiap kamu buka materi atau mulai kuis.',
  },
  {
    id: 'app-nav',
    selectors: ['[data-tour="app-bottombar"]', '[data-tour="app-sidebar"]'],
    mood: 'thinking',
    title: 'Pindah Cepat',
    text: 'Ganti halaman atau install jadi aplikasi dari bar menu ini.',
  },
  {
    id: 'app-auth',
    selectors: ['[data-tour="app-auth"]', '.sw-dash-mascot'],
    mood: 'idle',
    title: 'Tamu & Akun',
    text: 'Bisa lanjut mode Tamu dulu, masuk kapan aja buat simpan progres.',
  },
];

function findVisibleTarget(selectors = []) {
  for (const sel of selectors) {
    const nodes = document.querySelectorAll(sel);
    for (const el of nodes) {
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) return el;
    }
  }
  return null;
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

export default function BeginnerTutorialModal({ autoOpen = false }) {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const { inAppShell } = useAppMode();

  const [open, setOpen] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [targetRect, setTargetRect] = useState(null);
  const [popoverSize, setPopoverSize] = useState({ w: 320, h: 190 });
  const popRef = useRef(null);
  const lastScrolledStepRef = useRef(-1);

  const steps = inAppShell ? APP_STEPS : QUIZIZ_STEPS;
  const total = steps.length;
  const current = steps[Math.max(0, Math.min(stepIdx, total - 1))];

  const closeAndRemember = useCallback(() => {
    markBeginnerTutorialSeen();
    setOpen(false);
    lastScrolledStepRef.current = -1;
  }, []);

  useEffect(() => {
    if (!autoOpen) return undefined;
    if (hasSeenBeginnerTutorial()) return undefined;
    const timer = window.setTimeout(() => {
      lastScrolledStepRef.current = -1;
      setStepIdx(0);
      setOpen(true);
    }, 360);
    return () => window.clearTimeout(timer);
  }, [autoOpen]);

  useEffect(() => {
    const onOpenRequest = (event) => {
      const requested = Number(event?.detail?.step ?? 0);
      const safe = Number.isFinite(requested) ? Math.max(0, Math.min(requested, total - 1)) : 0;

      // Pastikan pengguna berada di halaman yang punya elemen sorotan tour
      const needNavToApp = inAppShell && pathname !== '/app';
      const needNavToQuiziz = !inAppShell && (pathname !== '/quiziz' || Boolean(search));

      if (needNavToApp || needNavToQuiziz) {
        navigate(inAppShell ? '/app' : '/quiziz');
        window.setTimeout(() => {
          lastScrolledStepRef.current = -1;
          setStepIdx(safe);
          setOpen(true);
        }, 160);
      } else {
        lastScrolledStepRef.current = -1;
        setStepIdx(safe);
        setOpen(true);
      }
    };
    window.addEventListener(TUTORIAL_OPEN_EVENT, onOpenRequest);
    return () => window.removeEventListener(TUTORIAL_OPEN_EVENT, onOpenRequest);
  }, [total, inAppShell, pathname, search, navigate]);

  // Esc & panah keyboard
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeAndRemember();
      } else if (e.key === 'ArrowRight') {
        setStepIdx((i) => Math.min(total - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setStepIdx((i) => Math.max(0, i - 1));
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, total, closeAndRemember]);

  // Cari elemen target, scroll halus ke tengah layar, dan sinkronkan posisi spotlight
  useEffect(() => {
    if (!open) return undefined;

    const updateRect = () => {
      const el = findVisibleTarget(current.selectors);
      if (!el) {
        setTargetRect(null);
        return;
      }
      const r = el.getBoundingClientRect();
      setTargetRect({
        top: r.top,
        left: r.left,
        width: r.width,
        height: r.height,
      });
    };

    const el = findVisibleTarget(current.selectors);
    if (el && lastScrolledStepRef.current !== stepIdx) {
      lastScrolledStepRef.current = stepIdx;
      const r = el.getBoundingClientRect();
      const inView = r.top >= 72 && r.bottom <= window.innerHeight - 80;
      if (!inView) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
      }
    }

    updateRect();
    let rafId = 0;
    const start = performance.now();
    const tick = (now) => {
      updateRect();
      if (now - start < 420) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);

    window.addEventListener('scroll', updateRect, true);
    window.addEventListener('resize', updateRect);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateRect, true);
      window.removeEventListener('resize', updateRect);
    };
  }, [open, stepIdx, current]);

  // Ukur ukuran tooltip agar posisi panah & batas layar akurat
  useLayoutEffect(() => {
    if (!open || !popRef.current) return;
    const r = popRef.current.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      setPopoverSize((prev) =>
        Math.abs(prev.w - r.width) > 2 || Math.abs(prev.h - r.height) > 2
          ? { w: r.width, h: r.height }
          : prev
      );
    }
  }, [open, stepIdx]);

  if (!open) return null;

  const isFirst = stepIdx === 0;
  const isLast = stepIdx === total - 1;
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 768;

  const pad = 6;
  const spotStyle = targetRect
    ? {
        top: Math.max(4, targetRect.top - pad),
        left: Math.max(4, targetRect.left - pad),
        width: Math.min(vw - 8, targetRect.width + pad * 2),
        height: Math.min(vh - 8, targetRect.height + pad * 2),
      }
    : null;

  // Hitung posisi popover (di bawah target jika muat, kalau tidak di atas target)
  let popTop = Math.round((vh - popoverSize.h) / 2);
  let popLeft = Math.round((vw - popoverSize.w) / 2);
  let arrowSide = null;
  let arrowLeft = 24;

  if (targetRect) {
    const gap = 14;
    const targetCenterX = targetRect.left + targetRect.width / 2;
    popLeft = clamp(Math.round(targetCenterX - popoverSize.w / 2), 12, vw - popoverSize.w - 12);

    const spaceBelow = vh - (targetRect.top + targetRect.height + pad);
    const spaceAbove = targetRect.top - pad;

    if (spaceBelow >= popoverSize.h + gap + 8 || spaceBelow >= spaceAbove) {
      popTop = clamp(Math.round(targetRect.top + targetRect.height + pad + gap), 12, vh - popoverSize.h - 12);
      arrowSide = 'up';
    } else {
      popTop = clamp(Math.round(targetRect.top - pad - gap - popoverSize.h), 12, vh - popoverSize.h - 12);
      arrowSide = 'down';
    }
    arrowLeft = clamp(Math.round(targetCenterX - popLeft - 6), 18, popoverSize.w - 28);
  }

  return (
    <>
      <div
        className={`bt-scrim${spotStyle ? '' : ' bt-scrim--fallback'}`}
        aria-hidden="true"
      />

      {spotStyle && <div className="bt-spotlight" style={spotStyle} aria-hidden="true" />}

      <div
        ref={popRef}
        className="bt-popover"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bt-pop-title"
        style={{ top: popTop, left: popLeft }}
      >
        {arrowSide && (
          <span
            className={`bt-arrow bt-arrow--${arrowSide}`}
            style={{ left: arrowLeft }}
            aria-hidden="true"
          />
        )}

        <div className="bt-pop-head">
          <span className="bt-pop-step">Step {stepIdx + 1} / {total}</span>
          <button
            type="button"
            className="bt-skip-btn"
            onClick={closeAndRemember}
            aria-label="Lewati tutorial"
          >
            Lewati <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>

        <div className="bt-pop-main">
          <div className="bt-pop-pico" aria-hidden="true">
            <TemperMascot2D mood={current.mood} size={34} />
          </div>
          <div>
            <h2 id="bt-pop-title" className="bt-pop-title">{current.title}</h2>
            <p className="bt-pop-text">{current.text}</p>
          </div>
        </div>

        <div className="bt-pop-foot">
          <div className="bt-dots" role="tablist" aria-label="Pilih langkah tutorial">
            {steps.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === stepIdx}
                aria-label={`Step ${idx + 1}: ${s.title}`}
                className={`bt-dot${idx === stepIdx ? ' is-active' : ''}`}
                onClick={() => setStepIdx(idx)}
              />
            ))}
          </div>

          <div className="bt-pop-btns">
            {!isFirst && (
              <button
                type="button"
                className="bt-btn"
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                aria-label="Langkah sebelumnya"
              >
                <i className="fa-solid fa-arrow-left" aria-hidden="true" />
              </button>
            )}
            {isLast ? (
              <button
                type="button"
                className="bt-btn bt-btn-primary"
                onClick={closeAndRemember}
              >
                Selesai <i className="fa-solid fa-check" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                className="bt-btn bt-btn-primary"
                onClick={() => setStepIdx((i) => Math.min(total - 1, i + 1))}
              >
                Lanjut <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
