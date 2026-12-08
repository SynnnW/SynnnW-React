// src/components/CloudeeBubble.jsx
// Menyediakan sprite 2D kartun SVG murni TemperMascot2D (dipakai di PicoAIDock & modal hasil QuizEngine)
// serta bridge ringan <CloudeeBubble /> yang meneruskan state latsol aktif ke PicoAIContext global.
import { useEffect, useRef } from 'react';
import { usePicoAI } from './quiz/picoContextDef';
import './mascot/mascot.css';

/**
 * Karakter maskot 2D kartun cel-shaded (SVG murni, tanpa WebGL/3D) dengan ekspresi tempramental/tsundere.
 * Dipakai di floating dock Pico AI & modal hasil quiz — ringan, lucu, dan hidup.
 */
export function TemperMascot2D({ mood = 'idle', size = 46, className = '' }) {
  const isAngry = mood === 'angry' || mood === 'sad';
  const isPanic = mood === 'panic';
  const isSmug = mood === 'smug' || mood === 'happy';
  const isHype = mood === 'celebrate';
  const isAnnoyed = mood === 'annoyed' || mood === 'thinking';

  const bodyFill = isAngry
    ? '#fb923c'
    : isPanic
      ? '#f87171'
      : isHype
        ? '#bef264'
        : isSmug
          ? '#d7ff3a'
          : '#d7ff3a';

  const bodyShade = isAngry
    ? '#ea580c'
    : isPanic
      ? '#dc2626'
      : '#a8cf19';

  const strokeCol = '#17160F';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pk2d-cartoon ${className}`.trim()}
      data-mood={mood}
      aria-hidden="true"
    >
      {(isAngry || isPanic) && (
        <circle cx="32" cy="35" r="27" fill="#ef4444" fillOpacity="0.18" />
      )}
      {isHype && (
        <circle cx="32" cy="35" r="27" fill="#d7ff3a" fillOpacity="0.24" />
      )}

      {/* Bayangan chibi */}
      <ellipse cx="32" cy="57" rx="16" ry="3.2" fill={strokeCol} fillOpacity="0.18" />

      <g className="pk2d-body">
        {/* Tunas kartun Pico */}
        <g className="pk2d-sprout">
          <path d="M32 15 Q31 9 34 5" stroke="#3E5200" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M34 7 Q42 2 44 10 Q37 14 34 7 Z" fill="#6E9A00" stroke={strokeCol} strokeWidth="2" strokeLinejoin="round" />
          <path d="M32 10 Q24 6 21 13 Q28 17 32 10 Z" fill="#8DBA10" stroke={strokeCol} strokeWidth="2" strokeLinejoin="round" />
        </g>

        {/* Tangan kartun mini */}
        <ellipse cx="12" cy="37" rx="3.8" ry="5.5" fill={bodyFill} stroke={strokeCol} strokeWidth="2.4" transform="rotate(20 12 37)" />
        <ellipse cx="52" cy="37" rx="3.8" ry="5.5" fill={bodyFill} stroke={strokeCol} strokeWidth="2.4" transform="rotate(-20 52 37)" />

        {/* Badan bulat-kartun cel-shaded */}
        <path
          d="M14 35C14 22.2 21.6 15 32 15C42.4 15 50 22.2 50 35C50 46 43 54 32 54C21 54 14 46 14 35Z"
          fill={bodyFill}
          stroke={strokeCol}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Cel-shading bawah */}
        <path
          d="M17 42 C20 49.5 25.5 52.2 32 52.2 C40.2 52.2 46.2 48.2 48.2 39.5 C45.2 45.8 39.2 48.8 31.2 48.8 C24.5 48.8 19.6 46 17 42 Z"
          fill={bodyShade}
          fillOpacity="0.45"
        />
        {/* Specular highlight kartun */}
        <path
          d="M20 24 C22.5 19.5 26.5 18 30.5 18.4 C26.5 20.4 23.2 23.2 21.4 27 C20.2 27.6 19.2 25.6 20 24 Z"
          fill="#F6FFB8"
          fillOpacity="0.92"
        />

        {/* Pipi merona kartun */}
        <ellipse
          cx="20.5"
          cy="40"
          rx="4.2"
          ry="2.5"
          fill={isAngry || isPanic ? '#dc2626' : '#fb7185'}
          fillOpacity={isAngry || isHype ? '0.68' : '0.48'}
        />
        <ellipse
          cx="43.5"
          cy="40"
          rx="4.2"
          ry="2.5"
          fill={isAngry || isPanic ? '#dc2626' : '#fb7185'}
          fillOpacity={isAngry || isHype ? '0.68' : '0.48'}
        />

        {/* Mata & Mulut kartun sesuai mood */}
        {isAngry ? (
          <>
            <path d="M18 26.5L28 31" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M46 26.5L36 31" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="24" cy="34.5" r="2.9" fill={strokeCol} />
            <circle cx="40" cy="34.5" r="2.9" fill={strokeCol} />
            <circle cx="24.9" cy="33.4" r="1" fill="#fff" />
            <circle cx="40.9" cy="33.4" r="1" fill="#fff" />
            <rect x="24.5" y="41.5" width="15" height="6" rx="2.6" fill="#fff" stroke={strokeCol} strokeWidth="2.3" />
            <line x1="29.5" y1="41.5" x2="29.5" y2="47.5" stroke={strokeCol} strokeWidth="1.7" />
            <line x1="34.5" y1="41.5" x2="34.5" y2="47.5" stroke={strokeCol} strokeWidth="1.7" />
            <path d="M49 16L52 19M55 16L52 19M49 22L52 19M55 22L52 19" stroke="#dc2626" strokeWidth="2.6" strokeLinecap="round" />
          </>
        ) : isPanic ? (
          <>
            <circle cx="24" cy="33" r="5.2" fill="#fff" stroke={strokeCol} strokeWidth="2.4" />
            <circle cx="40" cy="33" r="5.2" fill="#fff" stroke={strokeCol} strokeWidth="2.4" />
            <circle cx="24" cy="33" r="1.9" fill={strokeCol} />
            <circle cx="40" cy="33" r="1.9" fill={strokeCol} />
            <ellipse cx="32" cy="44" rx="4.4" ry="5.2" fill={strokeCol} />
            <path d="M52 21C52 21 56 26.5 56 29C56 31.2 54.2 33 52 33C49.8 33 48 31.2 48 29C48 26.5 52 21 52 21Z" fill="#38bdf8" stroke={strokeCol} strokeWidth="1.7" />
          </>
        ) : isHype ? (
          <>
            <path d="M19.5 34Q24 28 28.5 34" stroke={strokeCol} strokeWidth="3" strokeLinecap="round" />
            <path d="M35.5 34Q40 28 44.5 34" stroke={strokeCol} strokeWidth="3" strokeLinecap="round" />
            <path d="M24.5 40Q32 49.5 39.5 40Z" fill={strokeCol} stroke={strokeCol} strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M28.5 44.5Q32 47.5 35.5 44.5" fill="#fb7185" />
            <path d="M52 12L53.8 15.8L57.5 17.5L53.8 19.2L52 23L50.2 19.2L46.5 17.5L50.2 15.8Z" fill="#facc15" stroke={strokeCol} strokeWidth="1.4" />
          </>
        ) : isSmug ? (
          <>
            <path d="M18.5 28.5L28 30" stroke={strokeCol} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M36 29L45.5 26" stroke={strokeCol} strokeWidth="2.8" strokeLinecap="round" />
            <ellipse cx="24" cy="34" rx="2.8" ry="3.3" fill={strokeCol} />
            <ellipse cx="40" cy="34" rx="2.8" ry="3.3" fill={strokeCol} />
            <circle cx="25.1" cy="32.7" r="1.1" fill="#fff" />
            <circle cx="41.1" cy="32.7" r="1.1" fill="#fff" />
            <path d="M25.5 43C30 45.2 36.5 43.5 40 39.8" stroke={strokeCol} strokeWidth="2.7" strokeLinecap="round" />
          </>
        ) : isAnnoyed ? (
          <>
            <line x1="18.5" y1="30.5" x2="29" y2="30.5" stroke={strokeCol} strokeWidth="3" strokeLinecap="round" />
            <line x1="35" y1="30.5" x2="45.5" y2="30.5" stroke={strokeCol} strokeWidth="3" strokeLinecap="round" />
            <circle cx="25.5" cy="34" r="2.4" fill={strokeCol} />
            <circle cx="41.5" cy="34" r="2.4" fill={strokeCol} />
            <circle cx="26.2" cy="33.2" r="0.8" fill="#fff" />
            <circle cx="42.2" cy="33.2" r="0.8" fill="#fff" />
            <line x1="27" y1="43.5" x2="37" y2="42.5" stroke={strokeCol} strokeWidth="2.7" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M19 28L28 30" stroke={strokeCol} strokeWidth="2.7" strokeLinecap="round" />
            <path d="M45 28L36 30" stroke={strokeCol} strokeWidth="2.7" strokeLinecap="round" />
            <ellipse cx="24" cy="34" rx="2.9" ry="3.4" fill={strokeCol} />
            <ellipse cx="40" cy="34" rx="2.9" ry="3.4" fill={strokeCol} />
            <circle cx="25.1" cy="32.6" r="1.15" fill="#fff" />
            <circle cx="41.1" cy="32.6" r="1.15" fill="#fff" />
            <path d="M26.5 43.2C29.5 41.2 34.5 41.2 37.5 43.2" stroke={strokeCol} strokeWidth="2.6" strokeLinecap="round" />
          </>
        )}
      </g>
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

  // Bucket timeLeft agar tidak memicu re-render global PicoAIContext setiap 1 detik
  const timeBucket =
    timeLeft == null
      ? null
      : timeLeft <= 0
        ? 0
        : timeLeft <= 60
          ? 60
          : timeLeft <= 300
            ? 300
            : 999;

  const sig = JSON.stringify([
    quizState?.answerTick ?? null,
    quizState?.lastCorrect ?? null,
    quizState?.correctStreak ?? null,
    quizState?.wrongStreak ?? null,
    quizState?.inRefleksi ?? null,
    quizState?.result?.pct ?? null,
    timeBucket,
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
    setLatsolBridge({ quizState, timeLeft: timeBucket, quizContext });
    return undefined;
  }, [setLatsolBridge, sig, quizState, timeBucket, quizContext]);

  useEffect(() => () => {
    prevSigRef.current = '';
    setLatsolBridge?.(null);
  }, [setLatsolBridge]);

  return null;
}
