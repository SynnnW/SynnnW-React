// src/data/quiziz/komdas/materi/manifest.js
// Daftar lengkap materi Komunikasi Dasar Keperawatan (TM 1–7 UTS & TM 9–14 UAS + Studi Kasus PR 10).
// Konten TM 1–7 & TM 9–14 memakai materi ringkas terbaru (materiPerTm.js) dengan ringkasan, poin kunci, istilah penting, & tips ujian.
const loadTm = (tmId, babId) => () =>
  import('./buildKomdasBab.js').then((m) => ({ default: m.buildKomdasBab(tmId, babId) }));

const manifest = [
  {
    category: 'Cakupan UTS (TM 1–7)',
    babs: [
      { id: 'konsep-dasar', label: 'Konsep Dasar Komunikasi dalam Keperawatan', badge: 'TM 1', load: loadTm('tm1', 'konsep-dasar') },
      { id: 'jenis', label: 'Komunikasi Verbal, Pengaruh Kata & Nonverbal', badge: 'TM 2', load: loadTm('tm2', 'jenis') },
      { id: 'terapeutik', label: 'Konsep Komunikasi Terapeutik', badge: 'TM 3', load: loadTm('tm3', 'terapeutik') },
      { id: 'faktor', label: 'Komunikasi Efektif & Klien dengan Hambatan', badge: 'TM 4', load: loadTm('tm4', 'faktor') },
      { id: 'sosial-budaya', label: 'Komunikasi dalam Konteks Sosial, Budaya & Keyakinan', badge: 'TM 5', load: loadTm('tm5', 'sosial-budaya') },
      { id: 'agronursing', label: 'Nilai, Norma & Komunikasi Budaya Agronursing', badge: 'TM 6', load: loadTm('tm6', 'agronursing') },
      { id: 'multidisiplin', label: 'Komunikasi dalam Pelayanan Multidisipliner', badge: 'TM 7', load: loadTm('tm7', 'multidisiplin') },
    ],
  },
  {
    category: 'Cakupan UAS (TM 9–14)',
    babs: [
      { id: 'tren-isu', label: 'Perspektif, Tren & Isu Komunikasi Pelayanan Kesehatan', badge: 'TM 9', load: loadTm('tm9', 'tren-isu') },
      { id: 'tren-agronursing', label: 'Perspektif, Tren & Isu Komunikasi Agronursing', badge: 'TM 10', load: loadTm('tm10', 'tren-agronursing') },
      { id: 'klien', label: 'Komunikasi Efektif dengan Klien', badge: 'TM 11', load: loadTm('tm11', 'klien') },
      { id: 'keluarga', label: 'Komunikasi Efektif dengan Keluarga (7C & FCC)', badge: 'TM 12', load: loadTm('tm12', 'keluarga') },
      { id: 'kelompok', label: 'Komunikasi Efektif dengan Kelompok', badge: 'TM 13', load: loadTm('tm13', 'kelompok') },
      { id: 'perawat-perawat', label: 'Komunikasi Efektif Perawat–Perawat (SBAR, I-PASS, DESC)', badge: 'TM 14', load: loadTm('tm14', 'perawat-perawat') },
    ],
  },
  {
    category: 'Studi kasus',
    babs: [
      { id: 'pr10-kasus', label: 'PR 10: Kasus Komunikasi dengan Pasien', badge: 'PR 10', load: () => import('./bab-pr10-kasus.js') },
    ],
  },
];

export default manifest;
