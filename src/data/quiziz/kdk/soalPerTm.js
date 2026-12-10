// src/data/quiziz/kdk/soalPerTm.js
// Gabungan bank soal latihan Per-TM Konsep Dasar Keperawatan (KDK · KKA1101) — TM 1–7 & TM 9–15 (210 soal, 15/TM).
import { soalPerTmUts } from './soalPerTmUts';
import { soalPerTmUas } from './soalPerTmUas';

export const soalPerTm = {
  ...soalPerTmUts,
  ...soalPerTmUas,
};

export const KDK_PER_TM_TOTAL = Object.values(soalPerTm).reduce(
  (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
  0
);
