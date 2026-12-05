// src/data/quiziz/ftk/manifest.js
// Daftar 14 BAB buku Falsafah & Teori Keperawatan (FTK) yang sudah lengkap dengan
// materi reader (ftk/materi/buku-bab-XX.js) dan bank soal per bab (30 soal/bab) di bankSoal.js.
// Cakupan UAS sesuai kisi-kisi: TM 6–14 (dipetakan ke BAB 6–14).

export const chapters = [
  { id: 'bab01', chapterKey: 'BAB 1',  tm: 1,  materiId: 'buku-bab-01', scope: 'uts', title: 'Pengenalan Jurnal Keperawatan sebagai Referensi Utama', soalCount: 30 },
  { id: 'bab02', chapterKey: 'BAB 2',  tm: 2,  materiId: 'buku-bab-02', scope: 'uts', title: 'Konsep Falsafah Keperawatan', soalCount: 30 },
  { id: 'bab03', chapterKey: 'BAB 3',  tm: 3,  materiId: 'buku-bab-03', scope: 'uts', title: 'Konsep Paradigma Keperawatan', soalCount: 30 },
  { id: 'bab04', chapterKey: 'BAB 4',  tm: 4,  materiId: 'buku-bab-04', scope: 'uts', title: 'Konsep Holistic Care: Holisme dan Humanisme', soalCount: 30 },
  { id: 'bab05', chapterKey: 'BAB 5',  tm: 5,  materiId: 'buku-bab-05', scope: 'uts', title: 'Konsep Teori Keperawatan', soalCount: 30 },
  { id: 'bab06', chapterKey: 'BAB 6',  tm: 6,  materiId: 'buku-bab-06', scope: 'uas', title: 'Teori Florence Nightingale', soalCount: 30 },
  { id: 'bab07', chapterKey: 'BAB 7',  tm: 7,  materiId: 'buku-bab-07', scope: 'uas', title: 'Teori Virginia Henderson', soalCount: 30 },
  { id: 'bab08', chapterKey: 'BAB 8',  tm: 8,  materiId: 'buku-bab-08', scope: 'uas', title: 'Teori Dorothea E. Orem', soalCount: 30 },
  { id: 'bab09', chapterKey: 'BAB 9',  tm: 9,  materiId: 'buku-bab-09', scope: 'uas', title: 'Teori Sister Callista Roy', soalCount: 30 },
  { id: 'bab10', chapterKey: 'BAB 10', tm: 10, materiId: 'buku-bab-10', scope: 'uas', title: 'Teori Betty Neuman', soalCount: 30 },
  { id: 'bab11', chapterKey: 'BAB 11', tm: 11, materiId: 'buku-bab-11', scope: 'uas', title: 'Teori Katharine Kolcaba', soalCount: 30 },
  { id: 'bab12', chapterKey: 'BAB 12', tm: 12, materiId: 'buku-bab-12', scope: 'uas', title: 'Teori Nola J. Pender', soalCount: 30 },
  { id: 'bab13', chapterKey: 'BAB 13', tm: 13, materiId: 'buku-bab-13', scope: 'uas', title: 'Teori Hildegard E. Peplau', soalCount: 30 },
  { id: 'bab14', chapterKey: 'BAB 14', tm: 14, materiId: 'buku-bab-14', scope: 'uas', title: 'Konsep Sistem dan Pendekatan Sistem dalam Keperawatan', soalCount: 30 },
];

export const UAS_CHAPTER_KEYS = chapters.filter((c) => c.scope === 'uas').map((c) => c.chapterKey);
