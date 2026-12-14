// src/data/quiziz/ikm/uasIkmBank.js
// Agregasi Paket UAS Ilmu Kesehatan Masyarakat (IKM · Prodi Gizi Klinik):
//   - 100 Soal Latihan Belajar (TM 1–8 · ID 1001–1100)
//   - 50 Soal Ujian Paling Sulit HOTS C4–C5 (TM 1–8 · ID 2001–2050)
import { IKM_BELAJAR_PART1 } from './belajar100Part1';
import { IKM_BELAJAR_PART2 } from './belajar100Part2';
import { IKM_UJIAN_SULIT_50 } from './ujianSulit50';

export const ikmBelajar100 = [...IKM_BELAJAR_PART1, ...IKM_BELAJAR_PART2];
export const ikmUjianSulit50 = IKM_UJIAN_SULIT_50;
export const IKM_UAS_TOTAL = ikmBelajar100.length + ikmUjianSulit50.length;
