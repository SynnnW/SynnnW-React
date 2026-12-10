// DIHASILKAN oleh scripts/materi/build-kesglob-tm.mjs — Fokus 100% Materi PPT Dosen (TM 1–7 & TM 9–15)
const manifest = [
  { category: "Sebelum UTS — Materi PPT Dosen (TM 1–7)", babs: [
    { id: "tm01", label: "Konsep, Sejarah, Ruang Lingkup, dan Prinsip Dasar Kesehatan Global", badge: "TM 1", load: () => import('./bab-tm01.js') },
    { id: "tm02", label: "Indikator Kesehatan Global, GHO, DALY, dan UHC Service Coverage Index", badge: "TM 2", load: () => import('./bab-tm02.js') },
    { id: "tm03", label: "Determinan Sosial, Ekonomi, Politik, Budaya, dan Lingkungan (SDOH)", badge: "TM 3", load: () => import('./bab-tm03.js') },
    { id: "tm04", label: "Penyakit Menular, Emerging & Re-emerging Diseases, dan PTM Global", badge: "TM 4", load: () => import('./bab-tm04.js') },
    { id: "tm05", label: "Resistensi Antimikroba (AMR), Kewaspadaan Standar, dan IPC", badge: "TM 5", load: () => import('./bab-tm05.js') },
    { id: "tm06", label: "Kesehatan sepanjang Daur Kehidupan & Kelompok Rentan (1000 HPK & Three Delays)", badge: "TM 6", load: () => import('./bab-tm06.js') },
    { id: "tm07", label: "Sistem Kesehatan, Primary Health Care (PHC), dan Universal Health Coverage (UHC)", badge: "TM 7", load: () => import('./bab-tm07.js') },
  ] },
  { category: "Setelah UTS — Materi PPT Dosen (TM 9–15)", babs: [
    { id: "tm09", label: "Ketenagaan Kesehatan Global, Migrasi Perawat, Brain Drain & Retensi", badge: "TM 9", load: () => import('./bab-tm09.js') },
    { id: "tm10", label: "Keperawatan Migran pada Bencana, Konflik, dan Krisis Kemanusiaan", badge: "TM 10", load: () => import('./bab-tm10.js') },
    { id: "tm11", label: "Perubahan Iklim, Kesehatan Lingkungan, dan Panas Ekstrem (Heatstroke)", badge: "TM 11", load: () => import('./bab-tm11.js') },
    { id: "tm12", label: "AMR, Antimicrobial Stewardship (AMS), IPC, Keselamatan Pasien, dan One Health", badge: "TM 12", load: () => import('./bab-tm12.js') },
    { id: "tm13", label: "Keperawatan Transkultural: Komunikasi Terapeutik, HAM, Etika, dan Advokasi Pasien", badge: "TM 13", load: () => import('./bab-tm13.js') },
    { id: "tm14", label: "Intervensi Keperawatan Komunitas: Theory of Change, Penerapan Bukti, dan Evaluasi Program", badge: "TM 14", load: () => import('./bab-tm14.js') },
    { id: "tm15", label: "Merancang Proyek Intervensi Kesehatan Global: Evidence to Action, SMART, dan Policy Brief", badge: "TM 15", load: () => import('./bab-tm15.js') },
  ] },
];
export default manifest;
