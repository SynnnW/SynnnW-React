// DIHASILKAN oleh scripts/materi/build.py
const manifestPraktikum = [
  { category: "14 Modul Praktikum", babs: [
    { id: "p-sel-genetika", label: "Prak 1: Biologi Sel & Konsep Genetika", badge: "Prak 1", load: () => import('./bab-p-sel-genetika.js') },
    { id: "p-konsep-anatomi", label: "Prak 2: Konsep Anatomi Fisiologi & Terminologi Dasar", badge: "Prak 2", load: () => import('./bab-p-konsep-anatomi.js') },
    { id: "p-saraf", label: "Prak 3: Sistem Saraf & Biolistrik", badge: "Prak 3", load: () => import('./bab-p-saraf.js') },
    { id: "p-pencernaan", label: "Prak 4: Sistem Pencernaan, Gizi & POCT", badge: "Prak 4", load: () => import('./bab-p-pencernaan.js') },
    { id: "p-endokrin", label: "Prak 5: Sistem Endokrin & Umpan Balik", badge: "Prak 5", load: () => import('./bab-p-endokrin.js') },
    { id: "p-rangka", label: "Prak 6: Sistem Rangka & Sendi", badge: "Prak 6", load: () => import('./bab-p-rangka.js') },
    { id: "p-otot", label: "Prak 7: Sistem Otot & Kontraksi", badge: "Prak 7", load: () => import('./bab-p-otot.js') },
    { id: "p-kardiovaskular", label: "Prak 8: Sistem Kardiovaskular & Konduksi", badge: "Prak 8", load: () => import('./bab-p-kardiovaskular.js') },
    { id: "p-hematologi", label: "Prak 9: Hematologi (Golongan Darah ABO & Rhesus)", badge: "Prak 9", load: () => import('./bab-p-hematologi.js') },
    { id: "p-respirasi", label: "Prak 10: Sistem Respirasi & Pertukaran Gas", badge: "Prak 10", load: () => import('./bab-p-respirasi.js') },
    { id: "p-perkemihan", label: "Prak 11: Sistem Perkemihan & Nefron", badge: "Prak 11", load: () => import('./bab-p-perkemihan.js') },
    { id: "p-penginderaan", label: "Prak 12: Sistem Penginderaan & Bio-optik/Akustik", badge: "Prak 12", load: () => import('./bab-p-penginderaan.js') },
    { id: "p-reproduksi", label: "Prak 13: Sistem Reproduksi & Siklus Haid", badge: "Prak 13", load: () => import('./bab-p-reproduksi.js') },
    { id: "p-integumen", label: "Prak 14: Sistem Integumen & Kulit", badge: "Prak 14", load: () => import('./bab-p-integumen.js') },
  ] },
  { category: "Panduan pengerjaan LKP", babs: [
    { id: "p-pandu-umum", label: "Panduan Pengerjaan Tugas LKP (umum)", badge: "Panduan", load: () => import('./bab-p-pandu-umum.js') },
    { id: "p-pandu-endokrin", label: "Panduan LKP Endokrin", badge: "Panduan", load: () => import('./bab-p-pandu-endokrin.js') },
    { id: "p-pandu-otot", label: "Panduan LKP Otot", badge: "Panduan", load: () => import('./bab-p-pandu-otot.js') },
    { id: "p-pandu-pencernaan", label: "Panduan LKP Pencernaan", badge: "Panduan", load: () => import('./bab-p-pandu-pencernaan.js') },
    { id: "p-pandu-kardiovaskular", label: "Panduan LKP Kardiovaskular", badge: "Panduan", load: () => import('./bab-p-pandu-kardiovaskular.js') },
    { id: "p-pandu-pernapasan", label: "Panduan LKP Pernapasan", badge: "Panduan", load: () => import('./bab-p-pandu-pernapasan.js') },
    { id: "p-pandu-perkemihan", label: "Panduan LKP Perkemihan", badge: "Panduan", load: () => import('./bab-p-pandu-perkemihan.js') },
    { id: "p-pandu-penginderaan", label: "Petunjuk LKP Penginderaan", badge: "Panduan", load: () => import('./bab-p-pandu-penginderaan.js') },
  ] },
];
export default manifestPraktikum;
