// src/data/quiziz/kesglob/materi/manifest.js
// Manifest Materi Lengkap Kesehatan Global (TM 1–7 UTS & TM 9–15 UAS + Dokumen & Makalah Tambahan)
const manifest = [
  {
    category: "Materi UAS Kesehatan Global (TM 9–15 · Studi Kasus & Visual SVG)",
    babs: [
      { id: "tm09", label: "TM 9: Ketenagaan Kesehatan Global: Workforce, Pendidikan, Pekerjaan, Kepemimpinan, Migrasi, dan Digital Health", badge: "TM 9 · UAS", load: () => import("./bab-tm09.js") },
      { id: "tm10", label: "TM 10: Analisis Kebutuhan Keperawatan pada Migrasi, Konflik, Bencana, dan Krisis Kemanusiaan", badge: "TM 10 · UAS", load: () => import("./bab-tm10.js") },
      { id: "tm11", label: "TM 11: Perubahan Iklim dan Kesehatan", badge: "TM 11 · UAS", load: () => import("./bab-tm11.js") },
      { id: "tm12", label: "TM 12: AMR, Antimicrobial Stewardship, IPC, Keselamatan Pasien, dan One Health", badge: "TM 12 · UAS", load: () => import("./bab-tm12.js") },
      { id: "tm13", label: "TM 13: Keperawatan Transkultural, Hak Asasi Manusia, Advokasi, dan Keadilan Kesehatan", badge: "TM 13 · UAS", load: () => import("./bab-tm13.js") },
      { id: "tm14", label: "TM 14: Intervensi Keperawatan Komunitas: Pengkajian Kebutuhan, Theory of Change, Bukti, dan Evaluasi", badge: "TM 14 · UAS", load: () => import("./bab-tm14.js") },
      { id: "tm15", label: "TM 15: Merancang Proyek Intervensi Kesehatan Global: Evidence to Action, SMART, Policy Brief, dan Evaluasi", badge: "TM 15 · UAS", load: () => import("./bab-tm15.js") }
    ],
  },
  {
    category: "Materi UTS Kesehatan Global (TM 1–7 · Studi Kasus & Visual SVG)",
    babs: [
      { id: "tm01", label: "TM 1: Konsep, Sejarah, Ruang Lingkup, dan Prinsip Dasar Kesehatan Global", badge: "TM 1 · UTS", load: () => import("./bab-tm01.js") },
      { id: "tm02", label: "TM 2: Data Kesehatan Global, Indikator Mortalitas–Morbiditas, DALY, dan UHC", badge: "TM 2 · UTS", load: () => import("./bab-tm02.js") },
      { id: "tm03", label: "TM 3: Determinan Sosial Kesehatan dan Ketimpangan Kesehatan", badge: "TM 3 · UTS", load: () => import("./bab-tm03.js") },
      { id: "tm04", label: "TM 4: Penyakit Menular, Keamanan Kesehatan, Kesiapsiagaan Wabah, PTM, dan Promosi Kesehatan", badge: "TM 4 · UTS", load: () => import("./bab-tm04.js") },
      { id: "tm05", label: "TM 5: Resistensi Antimikroba (AMR) dan Pencegahan Infeksi", badge: "TM 5 · UTS", load: () => import("./bab-tm05.js") },
      { id: "tm06", label: "TM 6: Kesehatan Sepanjang Daur Kehidupan dan Kelompok Rentan", badge: "TM 6 · UTS", load: () => import("./bab-tm06.js") },
      { id: "tm07", label: "TM 7: Sistem Kesehatan, PHC, UHC, Pembiayaan, dan Tata Kelola Global", badge: "TM 7 · UTS", load: () => import("./bab-tm07.js") }
    ],
  },
  {
    category: "Rangkuman Cepat & Dokumen Kuliah Tambahan",
    babs: [
      { id: "konsep", label: "Ringkasan Cepat: Konsep, Sejarah & Prinsip", badge: "Minggu 1", load: () => import("./bab-konsep.js") },
      { id: "indikator", label: "Ringkasan Cepat: Indikator GHO, DALY & UHC Index", badge: "Minggu 2", load: () => import("./bab-indikator.js") },
      { id: "amr-ipc", label: "Ringkasan Cepat: Resistensi Antimikroba & IPC", badge: "Minggu 5", load: () => import("./bab-amr-ipc.js") },
      { id: "daur-hidup", label: "Ringkasan Cepat: Daur Kehidupan & Kelompok Rentan", badge: "Minggu 6", load: () => import("./bab-daur-hidup.js") },
      { id: "phc-uhc", label: "Ringkasan Cepat: Sistem Kesehatan, PHC & UHC", badge: "Minggu 7", load: () => import("./bab-phc-uhc.js") },
      { id: "ketenagaan", label: "Ringkasan Cepat: Ketenagaan Kesehatan Global", badge: "Minggu 9", load: () => import("./bab-ketenagaan.js") },
      { id: "emerging", label: "Emerging dan Re-emerging Diseases", badge: "Dokumen", load: () => import("./bab-emerging.js") },
      { id: "ptm", label: "Penyakit Tidak Menular", badge: "Dokumen", load: () => import("./bab-ptm.js") },
      { id: "panduan-ptm", label: "Panduan PTM dan Faktor Risiko", badge: "Panduan", load: () => import("./bab-panduan-ptm.js") },
      { id: "lkm", label: "LKM Kesehatan Global", badge: "LKM", load: () => import("./bab-lkm.js") },
    ],
  },
  {
    category: "Presentasi & Makalah Kelompok Mahasiswa",
    babs: [
      { id: "klp1", label: "Penyakit Menular, Keamanan Kesehatan, Surveilans, dan Kesiapan Wabah", badge: "Kelompok 1", load: () => import("./bab-klp1.js") },
      { id: "klp2", label: "Keperawatan Migran pada Bencana, Konflik, dan Krisis Kemanusiaan", badge: "Kelompok 2", load: () => import("./bab-klp2.js") },
      { id: "klp3", label: "Perubahan Iklim, Kesehatan Lingkungan, dan Panas Ekstrem", badge: "Kelompok 3", load: () => import("./bab-klp3.js") },
      { id: "klp4", label: "Ketenagaan, Migrasi, dan Resistensi Antimikroba", badge: "Kelompok 4", load: () => import("./bab-klp4.js") },
      { id: "mk2", label: "Makalah Kelompok 2: Keperawatan Migran pada Bencana dan Konflik", badge: "Makalah 2", load: () => import("./bab-mk2.js") },
      { id: "mk4", label: "Makalah Kelompok 4: Ketenagaan Keperawatan Global, Migrasi, dan AMR", badge: "Makalah 4", load: () => import("./bab-mk4.js") },
    ],
  },
];

export default manifest;
