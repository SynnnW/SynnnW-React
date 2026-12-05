// src/components/CloudeeBubble.jsx
// Menyediakan sprite 2D SVG murni TemperMascot2D (dipakai di PicoAIDock & modal hasil QuizEngine)
// serta bridge ringan <CloudeeBubble /> yang meneruskan state latsol aktif ke PicoAIContext global
// sehingga tidak ada dua tombol mengambang bertumpuk di halaman Latsol.
import { useEffect, useRef } from 'react';
import { usePicoAI } from './quiz/picoContextDef';

/**
 * Karakter maskot 2D murni (SVG) dengan ekspresi tempramental/tsundere.
 * Dipakai di floating dock Pico AI & modal hasil quiz (ringan, tanpa WebGL/3D).
 */
export function TemperMascot2D({ mood = 'idle', size = 46, className = '' }) {
  const isAngry = mood === 'angry' || mood === 'sad';
  const isPanic = mood === 'panic';
  const isSmug = mood === 'smug' || mood === 'happy';
  const isHype = mood === 'celebrate';
  const isAnnoyed = mood === 'annoyed' || mood === 'thinking';

  const bodyFill = isAngry
    ? '#f97316'
    : isPanic
      ? '#ef4444'
      : isHype
        ? '#84cc16'
        : isSmug
          ? '#a3e635'
          : '#d9f99d';

  const strokeCol = '#18181b';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {(isAngry || isPanic) && (
        <circle cx="32" cy="34" r="27" fill="#ef4444" fillOpacity="0.16" />
      )}
      {isHype && (
        <circle cx="32" cy="34" r="27" fill="#84cc16" fillOpacity="0.2" />
      )}

      {/* Tanduk/jambul kecil ala sprite 2D */}
      <path
        d="M20 15L15 7L25 11"
        fill={bodyFill}
        stroke={strokeCol}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 15L49 7L39 11"
        fill={bodyFill}
        stroke={strokeCol}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Badan bulat-awan chibi 2D */}
      <path
        d="M14 34C14 21.8 21.5 14 32 14C42.5 14 50 21.8 50 34C50 45.2 43.2 53 32 53C20.8 53 14 45.2 14 34Z"
        fill={bodyFill}
        stroke={strokeCol}
        strokeWidth="2.8"
      />

      {/* Pipi merona / emosi */}
      <ellipse
        cx="21"
        cy="39"
        rx="4"
        ry="2.2"
        fill={isAngry || isPanic ? '#dc2626' : '#fb7185'}
        fillOpacity={isAngry || isHype ? '0.55' : '0.35'}
      />
      <ellipse
        cx="43"
        cy="39"
        rx="4"
        ry="2.2"
        fill={isAngry || isPanic ? '#dc2626' : '#fb7185'}
        fillOpacity={isAngry || isHype ? '0.55' : '0.35'}
      />

      {/* Mata & Alis sesuai mood */}
      {isAngry ? (
        <>
          <path d="M19 26L28 30" stroke={strokeCol} strokeWidth="3" strokeLinecap="round" />
          <path d="M45 26L36 30" stroke={strokeCol} strokeWidth="3" strokeLinecap="round" />
          <circle cx="24" cy="34" r="2.7" fill={strokeCol} />
          <circle cx="40" cy="34" r="2.7" fill={strokeCol} />
          <rect x="25" y="41" width="14" height="5.5" rx="2.5" fill="#fff" stroke={strokeCol} strokeWidth="2.2" />
          <line x1="29.5" y1="41" x2="29.5" y2="46.5" stroke={strokeCol} strokeWidth="1.6" />
          <line x1="34.5" y1="41" x2="34.5" y2="46.5" stroke={strokeCol} strokeWidth="1.6" />
          <path d="M49 16L52 19M55 16L52 19M49 22L52 19M55 22L52 19" stroke="#dc2626" strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : isPanic ? (
        <>
          <circle cx="24" cy="32" r="5" fill="#fff" stroke={strokeCol} strokeWidth="2.2" />
          <circle cx="40" cy="32" r="5" fill="#fff" stroke={strokeCol} strokeWidth="2.2" />
          <circle cx="24" cy="32" r="1.8" fill={strokeCol} />
          <circle cx="40" cy="32" r="1.8" fill={strokeCol} />
          <ellipse cx="32" cy="43.5" rx="4.2" ry="5" fill={strokeCol} />
          <path d="M51 22C51 22 55 27 55 29.5C55 31.4 53.2 33 51 33C48.8 33 47 31.4 47 29.5C47 27 51 22 51 22Z" fill="#38bdf8" stroke={strokeCol} strokeWidth="1.6" />
        </>
      ) : isHype ? (
        <>
          <path d="M20 33L24 29L28 33" stroke={strokeCol} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M36 33L40 29L44 33" stroke={strokeCol} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M25 40C27.5 45 36.5 45 39 40" stroke={strokeCol} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M52 13L53.5 16.5L57 18L53.5 19.5L52 23L50.5 19.5L47 18L50.5 16.5Z" fill="#facc15" stroke={strokeCol} strokeWidth="1.3" />
        </>
      ) : isSmug ? (
        <>
          <path d="M19 28L28 29.5" stroke={strokeCol} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M36 28.5L45 26" stroke={strokeCol} strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="24" cy="33.5" rx="2.6" ry="3" fill={strokeCol} />
          <ellipse cx="40" cy="33.5" rx="2.6" ry="3" fill={strokeCol} />
          <circle cx="25" cy="32.5" r="0.9" fill="#fff" />
          <circle cx="41" cy="32.5" r="0.9" fill="#fff" />
          <path d="M26 42.5C30 44.5 36 43 39.5 39.8" stroke={strokeCol} strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : isAnnoyed ? (
        <>
          <line x1="19" y1="30" x2="29" y2="30" stroke={strokeCol} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="35" y1="30" x2="45" y2="30" stroke={strokeCol} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="25.5" cy="33" r="2.2" fill={strokeCol} />
          <circle cx="41.5" cy="33" r="2.2" fill={strokeCol} />
          <line x1="27" y1="43" x2="37" y2="42" stroke={strokeCol} strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M19 27.5L28 29.5" stroke={strokeCol} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M45 27.5L36 29.5" stroke={strokeCol} strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="24" cy="33.5" r="2.7" fill={strokeCol} />
          <circle cx="40" cy="33.5" r="2.7" fill={strokeCol} />
          <circle cx="25" cy="32.4" r="0.9" fill="#fff" />
          <circle cx="41" cy="32.4" r="0.9" fill="#fff" />
          <path d="M27 43C29.5 41.2 34.5 41.2 37 43" stroke={strokeCol} strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

/**
 * Bridge ringan dari QuizEngine → PicoAIContext global.
 * Tampilan maskot & panel chat dirender satu kali saja oleh <PicoAIDock /> agar persisten lintas halaman.
 */
export default function CloudeeBubble({ quizState, timeLeft, quizContext }) {
  const ai = usePicoAI();
  const setLatsolBridge = ai?.setLatsolBridge;
  const prevSigRef = useRef('');

  const sig = JSON.stringify([
    quizState?.answerTick ?? null,
    quizState?.lastCorrect ?? null,
    quizState?.correctStreak ?? null,
    quizState?.wrongStreak ?? null,
    quizState?.inRefleksi ?? null,
    quizState?.result?.pct ?? null,
    timeLeft ?? null,
    quizContext?.subjectName ?? null,
    quizContext?.packLabel ?? null,
    quizContext?.questionNumber ?? null,
    quizContext?.questionText ?? null,
    quizContext?.isChecked ?? null,
  ]);

  useEffect(() => {
    if (!setLatsolBridge) return undefined;
    if (prevSigRef.current === sig) return undefined;
    prevSigRef.current = sig;
    setLatsolBridge({ quizState, timeLeft, quizContext });
    return undefined;
  }, [setLatsolBridge, sig, quizState, timeLeft, quizContext]);

  useEffect(() => () => {
    prevSigRef.current = '';
    setLatsolBridge?.(null);
  }, [setLatsolBridge]);

  return null;
}
