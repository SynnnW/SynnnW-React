import { BELAJAR_PART_1 } from './belajarPart1.js';
import { BELAJAR_PART_2 } from './belajarPart2.js';
import { BELAJAR_PART_3 } from './belajarPart3.js';
import { LATIHAN_PART_1 } from './latihanPart1.js';
import { LATIHAN_PART_2 } from './latihanPart2.js';
import { SOSIO_DECKS, SOSIO_DECK_BY_ID, SOSIO_TOTAL_SLIDES } from './manifest.js';

export const SOSIO_BELAJAR_100 = [
  ...BELAJAR_PART_1,
  ...BELAJAR_PART_2,
  ...BELAJAR_PART_3,
];

export const SOSIO_LATIHAN_50 = [
  ...LATIHAN_PART_1,
  ...LATIHAN_PART_2,
];

export const SOSIO_ALL_QUESTIONS = [
  ...SOSIO_BELAJAR_100,
  ...SOSIO_LATIHAN_50,
];

export function getSosioQuestions(mode) {
  if (mode === 'latihan50') return SOSIO_LATIHAN_50;
  return SOSIO_BELAJAR_100;
}

export const SOSIO_STATS = {
  belajarCount: SOSIO_BELAJAR_100.length,
  latihanCount: SOSIO_LATIHAN_50.length,
  totalQuestions: SOSIO_ALL_QUESTIONS.length,
  totalDecks: SOSIO_DECKS.length,
  totalSlides: SOSIO_TOTAL_SLIDES,
};

export { SOSIO_DECKS, SOSIO_DECK_BY_ID, SOSIO_TOTAL_SLIDES };
