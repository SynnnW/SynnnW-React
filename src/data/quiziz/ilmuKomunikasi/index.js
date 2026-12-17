// src/data/quiziz/ilmuKomunikasi/index.js
// Hub data bank soal Ilmu Komunikasi (Prodi Gizi Klinik):
// - 70 Soal Belajar (merinci seluruh isi 6 PPT kuliah, kunci A–E seimbang 14× tiap huruf)
// - 30 Soal Latihan HOTS C4–C5 (0% duplikasi dari 70 Belajar, 5 soal × 6 PPT, kunci 6× tiap huruf)

import { ILKOM_DECKS, ILKOM_DECK_MAP } from './manifest.js';
import { ILKOM_BELAJAR_PART_1 } from './belajarPart1.js';
import { ILKOM_BELAJAR_PART_2 } from './belajarPart2.js';
import { ILKOM_LATIHAN_30 } from './latihan30.js';

export { ILKOM_DECKS, ILKOM_DECK_MAP };

export const ILKOM_BELAJAR_70 = [...ILKOM_BELAJAR_PART_1, ...ILKOM_BELAJAR_PART_2];
export { ILKOM_LATIHAN_30 };
export const ILKOM_ALL_QUESTIONS = [...ILKOM_BELAJAR_70, ...ILKOM_LATIHAN_30];

export const ILKOM_STATS = {
  totalDecks: ILKOM_DECKS.length,
  totalSlides: ILKOM_DECKS.reduce((acc, d) => acc + d.slideCount, 0),
  belajarCount: ILKOM_BELAJAR_70.length,
  latihanCount: ILKOM_LATIHAN_30.length,
  totalQuestions: ILKOM_BELAJAR_70.length + ILKOM_LATIHAN_30.length,
};

export function getIlkomQuestions(typeKey) {
  if (typeKey === 'latihan30') return ILKOM_LATIHAN_30;
  return ILKOM_BELAJAR_70;
}
