// src/data/quiziz/ibd/remidial35.js
// Paket Khusus UAS Remedial Ilmu Biomedik Dasar (IBD) — 35 Soal HOTS C4–C5 (TM 9–15)
// 100% soal direkreasi baru sesuai Kisi-Kisi UAS & PPT Dosen TM 9–15 (5 soal × 7 TM = 35 soal).
// Distribusi kunci jawaban merata sempurna: A(7), B(7), C(7), D(7), E(7), tanpa kunci berurutan sama.

import { IBD_REMIDIAL_PART_A } from './remidial35PartA';
import { IBD_REMIDIAL_PART_B } from './remidial35PartB';

export const IBD_REMIDIAL_35 = [...IBD_REMIDIAL_PART_A, ...IBD_REMIDIAL_PART_B];

export const IBD_REMIDIAL_META = {
  total: IBD_REMIDIAL_35.length,
  scopeLabel: 'TM 9–15 (Kisi-Kisi UAS + Integrasi Homeostasis)',
  recommendedMinutes: 40,
  breakdown: [
    { tm: 9, label: 'TM 9 · Hematologi, Limfatik & Imunologi', count: 5 },
    { tm: 10, label: 'TM 10 · Urinari & Cairan–Elektrolit–AGD', count: 5 },
    { tm: 11, label: 'TM 11 · Penginderaan Khusus (Mata, Telinga, Hidung, Lidah)', count: 5 },
    { tm: 12, label: 'TM 12 · Respirasi (Ventilasi, Volume Paru & Gas Darah)', count: 5 },
    { tm: 13, label: 'TM 13 · Reproduksi Pria & Wanita + Siklus 28 Hari', count: 5 },
    { tm: 14, label: 'TM 14 · Integumen, Derivat, Reseptor & Luka Bakar', count: 5 },
    { tm: 15, label: 'TM 15 · Integrasi 12 Sistem & Homeostasis Klinis', count: 5 },
  ],
};
