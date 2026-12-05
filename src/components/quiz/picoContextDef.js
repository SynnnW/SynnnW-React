// src/components/quiz/picoContextDef.js
// Definisi Context & hook usePicoAI dipisah dari komponen provider agar lolos react-refresh/only-export-components.
import { createContext, useContext } from 'react';

export const PicoAIContext = createContext(null);

/** Cek apakah pathname berada di area Quiziz / Materi / Latsol / UAS (kecuali halaman masuk & kuesioner) */
export function isPicoAreaPath(pathname = '') {
  if (pathname === '/quiziz/masuk' || pathname === '/quiziz/kuesioner') return false;
  return (
    pathname === '/quiziz' ||
    pathname.startsWith('/quiziz/') ||
    pathname.startsWith('/quizizuas') ||
    pathname.startsWith('/app/quiziz')
  );
}

export function usePicoAI() {
  return useContext(PicoAIContext);
}
