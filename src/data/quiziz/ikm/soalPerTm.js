// src/data/quiziz/ikm/soalPerTm.js
// Agregator 200 soal Per-TM Ilmu Kesehatan Masyarakat (8 TM × 25 soal).
import { IKM_TM1_QUESTIONS, IKM_TM2_QUESTIONS } from './tm1_tm2';
import { IKM_TM3_QUESTIONS, IKM_TM4_QUESTIONS } from './tm3_tm4';
import { IKM_TM5_QUESTIONS, IKM_TM6_QUESTIONS } from './tm5_tm6';
import { IKM_TM7_QUESTIONS, IKM_TM8_QUESTIONS } from './tm7_tm8';

export const soalPerTm = {
  1: IKM_TM1_QUESTIONS,
  2: IKM_TM2_QUESTIONS,
  3: IKM_TM3_QUESTIONS,
  4: IKM_TM4_QUESTIONS,
  5: IKM_TM5_QUESTIONS,
  6: IKM_TM6_QUESTIONS,
  7: IKM_TM7_QUESTIONS,
  8: IKM_TM8_QUESTIONS,
};

export const ALL_IKM_PER_TM_QUESTIONS = [
  ...IKM_TM1_QUESTIONS,
  ...IKM_TM2_QUESTIONS,
  ...IKM_TM3_QUESTIONS,
  ...IKM_TM4_QUESTIONS,
  ...IKM_TM5_QUESTIONS,
  ...IKM_TM6_QUESTIONS,
  ...IKM_TM7_QUESTIONS,
  ...IKM_TM8_QUESTIONS,
];

export const IKM_PER_TM_TOTAL = ALL_IKM_PER_TM_QUESTIONS.length;
