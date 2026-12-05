// src/components/quiz/printHelpers.js
// Konstanta & helper bersama untuk Print & Offline Studio (dipisah dari komponen JSX agar ESLint react-refresh bersih).

/** Daftar mata kuliah yang sudah memiliki bank soal / latsol aktif (sehingga materinya bisa dicetak). */
export const SUBJECTS_WITH_LATSOL = new Set([
  'komdas',
  'ftk',
  'ibd',
  'kesglob',
  'bahasainggris',
]);

export function hasSubjectLatsol(slug) {
  return SUBJECTS_WITH_LATSOL.has(String(slug || '').toLowerCase());
}

export const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

/** Normalisasi bentuk soal dari berbagai sumber data (UAS, UTS, Per-TM, Bahasa Inggris). */
export function normalizePrintQuestion(q, idx) {
  if (!q) return null;
  const correctIdx = typeof q.correct === 'number'
    ? q.correct
    : typeof q.correctIndex === 'number'
      ? q.correctIndex
      : 0;
  return {
    id: q.id ?? idx + 1,
    text: String(q.text ?? q.q ?? '').trim(),
    passage: q.passage ? String(q.passage).trim() : '',
    options: Array.isArray(q.options) ? q.options : Array.isArray(q.opts) ? q.opts : [],
    correct: correctIdx,
    explanation: String(q.explanation ?? q.exp ?? '').trim(),
  };
}

/** Acak array secara deterministik dari seed integer agar Pratinjau & hasil Print selalu identik. */
export function seededShuffle(list, seed = 1) {
  const arr = [...list];
  let s = (seed >>> 0) || 1;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
