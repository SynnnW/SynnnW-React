// src/lib/shuffleQuizOptions.js
// Mengacak posisi pilihan jawaban (A/B/C/D/E) tanpa mengubah urutan soal.
// Mendukung bentuk { options, correct }, { options, correctIndex }, dan { opts, ans },
// serta menyimpan/memulihkan permutasi opsi per sesi quiz agar progres tersimpan tetap akurat.

const POSITIONAL_OPTION_RE = /(semua\s+(jawaban|pernyataan|opsi|pilihan)?\s*(di\s*atas\s*)?(benar|salah)|di\s+atas\s+(benar|salah)|bukan\s+salah\s+satu|^(pilihan|opsi|jawaban)?\s*[a-e]\s*(dan|&|atau|,)\s*[a-e]\s*(benar|salah)?$)/i;

function isValidOrder(order, len) {
  if (!Array.isArray(order) || order.length !== len) return false;
  const seen = new Set();
  for (const idx of order) {
    if (!Number.isInteger(idx) || idx < 0 || idx >= len || seen.has(idx)) return false;
    seen.add(idx);
  }
  return seen.size === len;
}

function makeRng(seed) {
  if (seed == null) return Math.random;
  let s = (Number(seed) >>> 0) || 1;
  return () => {
    // Mulberry32 PRNG agar distribusi pengacakan deterministik merata
    s = (s + 0x6D2B79F5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleIndexOrder(length, rng = Math.random) {
  const order = Array.from({ length }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export function shouldSkipOptionShuffle(opts) {
  if (!Array.isArray(opts) || opts.length < 2) return true;
  return opts.some((opt) => POSITIONAL_OPTION_RE.test(String(opt ?? '').trim()));
}

/**
 * Mengacak opsi satu soal dan me-remap indeks jawaban benar.
 * @param {object} question
 * @param {number[]|'identity'|null} savedOrder
 * @param {() => number} rng
 */
export function shuffleQuestionOptions(question, savedOrder = null, rng = Math.random) {
  if (!question || typeof question !== 'object') {
    return { question, order: null };
  }
  const optsKey = Array.isArray(question.options)
    ? 'options'
    : Array.isArray(question.opts)
      ? 'opts'
      : null;

  if (!optsKey) return { question, order: null };

  const rawOpts = question[optsKey];
  const len = rawOpts.length;
  const origCorrect = typeof question.correct === 'number'
    ? question.correct
    : typeof question.correctIndex === 'number'
      ? question.correctIndex
      : typeof question.ans === 'number'
        ? question.ans
        : 0;

  if (savedOrder === 'identity' || shouldSkipOptionShuffle(rawOpts)) {
    const identity = Array.from({ length: len }, (_, i) => i);
    const nextQ = { ...question, _optionOrder: identity };
    if (nextQ.correct == null && optsKey === 'options') nextQ.correct = origCorrect;
    return { question: nextQ, order: identity };
  }

  const order = isValidOrder(savedOrder, len)
    ? [...savedOrder]
    : shuffleIndexOrder(len, rng);

  const nextOpts = order.map((oldIdx) => rawOpts[oldIdx]);
  const nextOptExplanations = Array.isArray(question.optionExplanations) && question.optionExplanations.length === len
    ? order.map((oldIdx) => question.optionExplanations[oldIdx])
    : question.optionExplanations;
  const mappedCorrect = order.indexOf(origCorrect);
  const safeCorrect = mappedCorrect >= 0 ? mappedCorrect : 0;

  const nextQ = {
    ...question,
    [optsKey]: nextOpts,
    ...(Array.isArray(nextOptExplanations) ? { optionExplanations: nextOptExplanations } : {}),
    _optionOrder: order,
  };

  if (optsKey === 'options') {
    nextQ.correct = safeCorrect;
    if ('correctIndex' in question) nextQ.correctIndex = safeCorrect;
  } else {
    nextQ.ans = safeCorrect;
    if ('correct' in question) nextQ.correct = safeCorrect;
    if ('correctIndex' in question) nextQ.correctIndex = safeCorrect;
  }

  return { question: nextQ, order };
}

/**
 * Mengacak opsi setiap soal dalam array TANPA mengubah urutan soal.
 * @param {Array} questions
 * @param {Object|'identity'|null} savedOrderMap
 * @param {number|null} seed
 */
export function shuffleQuestionsOptions(questions = [], savedOrderMap = null, seed = null) {
  const list = Array.isArray(questions) ? questions : [];
  const rng = makeRng(seed);
  const optionOrders = {};
  const nextQuestions = list.map((q, idx) => {
    const qKey = String(q?.id ?? idx);
    const savedOrder = savedOrderMap === 'identity'
      ? 'identity'
      : savedOrderMap && typeof savedOrderMap === 'object'
        ? savedOrderMap[qKey]
        : null;
    const { question, order } = shuffleQuestionOptions(q, savedOrder, rng);
    if (order) optionOrders[qKey] = order;
    return question;
  });
  return { questions: nextQuestions, optionOrders };
}

export function extractOptionOrders(questions = []) {
  const out = {};
  (Array.isArray(questions) ? questions : []).forEach((q, idx) => {
    if (q && Array.isArray(q._optionOrder)) {
      out[String(q.id ?? idx)] = q._optionOrder;
    }
  });
  return out;
}
