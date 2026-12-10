// src/data/quiziz/ibd/soalPerTm.js
// Agregasi lengkap 14 TM Teori/PPT IBD (TM 1–7 UTS + TM 9–15 UAS = 420 Soal).
import { SOAL_PER_TM_UTS } from './soalPerTmUts';
import { SOAL_PER_TM_UAS } from './soalPerTmUas';

export const SOAL_PER_TM_IBD = {
  ...SOAL_PER_TM_UTS,
  ...SOAL_PER_TM_UAS,
};
