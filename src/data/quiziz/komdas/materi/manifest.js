// DIHASILKAN oleh scripts/materi/build-kesglob-tm.mjs
const manifest = [
  { category: "Sebelum UTS (TM 1–7)", babs: [
    { id: "konsep-dasar", label: "Konsep Dasar Komunikasi dalam Keperawatan", badge: "TM 1", load: () => import('./bab-konsep-dasar.js') },
    { id: "jenis", label: "Komunikasi Verbal, Pengaruh Kata terhadap Tindakan, dan Nonverbal", badge: "TM 2", load: () => import('./bab-jenis.js') },
    { id: "terapeutik", label: "Konsep Komunikasi Terapeutik", badge: "TM 3", load: () => import('./bab-terapeutik.js') },
    { id: "faktor", label: "Konsep Komunikasi Efektif & Komunikasi pada Klien dengan Hambatan", badge: "TM 4", load: () => import('./bab-faktor.js') },
    { id: "sosial-budaya", label: "Komunikasi Efektif dalam Konteks Sosial, Budaya, dan Keyakinan", badge: "TM 5", load: () => import('./bab-sosial-budaya.js') },
    { id: "agronursing", label: "Nilai, Norma, Karakteristik Budaya, dan Komunikasi Budaya Agronursing", badge: "TM 6", load: () => import('./bab-agronursing.js') },
    { id: "multidisiplin", label: "Komunikasi dalam Pelayanan Kesehatan Multidisipliner", badge: "TM 7", load: () => import('./bab-multidisiplin.js') },
  ] },
  { category: "Setelah UTS (TM 9–14)", babs: [
    { id: "tren-isu", label: "Perspektif, Tren, dan Isu Komunikasi dalam Pelayanan Kesehatan", badge: "TM 9", load: () => import('./bab-tren-isu.js') },
    { id: "tren-agronursing", label: "Perspektif, Tren, dan Isu Komunikasi Kesehatan dalam Lingkup Agronursing", badge: "TM 10", load: () => import('./bab-tren-agronursing.js') },
    { id: "klien", label: "Konsep Komunikasi Efektif dalam Hubungan Interpersonal dengan Klien", badge: "TM 11", load: () => import('./bab-klien.js') },
    { id: "keluarga", label: "Komunikasi Efektif dalam Hubungan Interpersonal dengan Keluarga", badge: "TM 12", load: () => import('./bab-keluarga.js') },
    { id: "kelompok", label: "Komunikasi Efektif dalam Hubungan Interpersonal dengan Kelompok", badge: "TM 13", load: () => import('./bab-kelompok.js') },
    { id: "perawat-perawat", label: "Komunikasi Efektif pada Hubungan Interpersonal Perawat–Perawat", badge: "TM 14", load: () => import('./bab-perawat-perawat.js') },
  ] },
  { category: "Studi kasus", babs: [
    { id: "pr10-kasus", label: "PR 10: Kasus Komunikasi dengan Pasien", badge: "PR 10", load: () => import('./bab-pr10-kasus.js') },
  ] },
];
export default manifest;
