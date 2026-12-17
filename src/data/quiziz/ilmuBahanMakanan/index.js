// src/data/quiziz/ilmuBahanMakanan/index.js
// Ekspor terpadu Bank Soal Ilmu Bahan Makanan (Prodi Gizi Klinik):
//   - 70 Soal Belajar (merinci seluruh 8 PPT perkuliahan)
//   - 30 Soal Latihan HOTS C4–C5 (0% duplikasi dari bank belajar)
//   - Manifest & ringkasan 8 dek PPT

import { IBM_DECKS, IBM_METADATA } from './manifest.js';
import { IBM_BELAJAR_PART_1 } from './belajarPart1.js';
import { IBM_BELAJAR_PART_2 } from './belajarPart2.js';
import { IBM_LATIHAN_30 } from './latihan30.js';

export const IBM_BELAJAR_70 = [...IBM_BELAJAR_PART_1, ...IBM_BELAJAR_PART_2];
export const IBM_LATIHAN_30_LIST = IBM_LATIHAN_30;
export const IBM_ALL_QUESTIONS = [...IBM_BELAJAR_70, ...IBM_LATIHAN_30];

export const IBM_STATS = {
  totalDecks: IBM_DECKS.length,
  totalSlides: IBM_DECKS.reduce((acc, d) => acc + (d.slides || 0), 0),
  belajarCount: IBM_BELAJAR_70.length,
  latihanCount: IBM_LATIHAN_30.length,
  totalQuestions: IBM_ALL_QUESTIONS.length,
};

export function getIbmQuestions(mode = 'belajar70') {
  if (mode === 'latihan30') return IBM_LATIHAN_30;
  if (mode === 'all') return IBM_ALL_QUESTIONS;
  return IBM_BELAJAR_70;
}

export { IBM_DECKS, IBM_METADATA, IBM_LATIHAN_30 };
