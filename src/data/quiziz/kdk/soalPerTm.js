// src/data/quiziz/kdk/soalPerTm.js
// Gabungan bank soal latihan Per-TM Konsep Dasar Keperawatan (KDK · KKA1101) — TM 1–7 & TM 9–15
// (420 soal inti 30/TM + 35 soal pelengkap kisi-kisi & slide PDF = 455 soal Per-TM).
import { KDK_TM_META } from './manifest.js';
import { soalPerTmUts } from './soalPerTmUts.js';
import { soalPerTmUtsPart2 } from './soalPerTmUtsPart2.js';
import { soalPerTmUas } from './soalPerTmUas.js';
import { soalPerTmUasPart2 } from './soalPerTmUasPart2.js';
import { soalTambahanPerTm } from './kisiKisiTambahan.js';

function rotateOptionsToSlot(q, targetSlot, tmNum) {
  const opts = Array.isArray(q.options) ? [...q.options] : [];
  const origIdx = typeof q.correctIndex === 'number' ? q.correctIndex : typeof q.correct === 'number' ? q.correct : 0;
  const slot = ((targetSlot % 5) + 5) % 5;
  if (opts.length === 5 && origIdx >= 0 && origIdx < 5 && origIdx !== slot) {
    const tmp = opts[slot];
    opts[slot] = opts[origIdx];
    opts[origIdx] = tmp;
  }
  const meta = KDK_TM_META[tmNum];
  const text = q.text ?? q.question ?? '';
  return {
    ...q,
    tm: tmNum,
    question: text,
    text,
    options: opts,
    correctIndex: opts.length === 5 ? slot : origIdx,
    correct: opts.length === 5 ? slot : origIdx,
    materiTag: q.materiTag || (meta ? `TM ${tmNum} · ${meta.shortTitle || meta.title}` : `TM ${tmNum}`),
    materiSub: q.materiSub || q.topic || (meta?.scope === 'uas' ? 'Cakupan UAS (TM 9–15)' : 'Cakupan UTS (TM 1–7)'),
  };
}

function mergeTmMap(baseMap, extraMap, kisiExtraMap = {}) {
  const keys = Array.from(new Set([...Object.keys(baseMap), ...Object.keys(extraMap)]))
    .map(Number)
    .sort((a, b) => a - b);
  const out = {};
  for (const tm of keys) {
    const combined = [...(baseMap[tm] || []), ...(extraMap[tm] || []), ...(kisiExtraMap[tm] || [])];
    out[tm] = combined.map((q, idx) => rotateOptionsToSlot(q, (idx + tm) % 5, tm));
  }
  return out;
}

export const soalPerTmUts30 = mergeTmMap(soalPerTmUts, soalPerTmUtsPart2, soalTambahanPerTm);
export const soalPerTmUas30 = mergeTmMap(soalPerTmUas, soalPerTmUasPart2, soalTambahanPerTm);

export const soalPerTm = {
  ...soalPerTmUts30,
  ...soalPerTmUas30,
};

export const KDK_PER_TM_TOTAL = Object.values(soalPerTm).reduce(
  (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
  0
);
