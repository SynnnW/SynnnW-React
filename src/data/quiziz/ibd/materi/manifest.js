// DIHASILKAN oleh scripts/materi/build.py
const manifest = [
  { category: "Cakupan UTS (TM 1–7)", babs: [
    { id: "konsep-dasar", label: "Konsep Dasar Ilmu Biomedik (TM 1)", badge: "UTS · TM 1", load: () => import('./bab-konsep-dasar.js') },
    { id: "persarafan", label: "Sistem Persarafan (TM 2)", badge: "UTS · TM 2", load: () => import('./bab-persarafan.js') },
    { id: "pencernaan", label: "Sistem Pencernaan, Biokimia & Gizi (TM 3)", badge: "UTS · TM 3", load: () => import('./bab-pencernaan.js') },
    { id: "endokrin", label: "Sistem Endokrin (TM 4)", badge: "UTS · TM 4", load: () => import('./bab-endokrin.js') },
    { id: "rangka", label: "Sistem Rangka (TM 5)", badge: "UTS · TM 5", load: () => import('./bab-rangka.js') },
    { id: "otot", label: "Sistem Otot (TM 6)", badge: "UTS · TM 6", load: () => import('./bab-otot.js') },
    { id: "kardiovaskular", label: "Sistem Kardiovaskular (TM 7)", badge: "UTS · TM 7", load: () => import('./bab-kardiovaskular.js') },
  ] },
  { category: "Cakupan UAS (TM 9–15)", babs: [
    { id: "hematologi", label: "Hematologi, Limfatik & Imunologi Dasar (TM 9)", badge: "UAS · TM 9", load: () => import('./bab-hematologi.js') },
    { id: "perkemihan", label: "Sistem Perkemihan (TM 10)", badge: "UAS · TM 10", load: () => import('./bab-perkemihan.js') },
    { id: "cairan", label: "Keseimbangan Cairan, Elektrolit & Asam-Basa (TM 10)", badge: "UAS · TM 10", load: () => import('./bab-cairan.js') },
    { id: "indera", label: "Sistem Penginderaan (TM 11)", badge: "UAS · TM 11", load: () => import('./bab-indera.js') },
    { id: "pernapasan", label: "Sistem Pernapasan (TM 12)", badge: "UAS · TM 12", load: () => import('./bab-pernapasan.js') },
    { id: "reproduksi", label: "Sistem Reproduksi (TM 13)", badge: "UAS · TM 13", load: () => import('./bab-reproduksi.js') },
    { id: "integumen", label: "Sistem Integumen (TM 14)", badge: "UAS · TM 14", load: () => import('./bab-integumen.js') },
    { id: "homeostasis", label: "Integrasi 12 Sistem Tubuh & Homeostasis (TM 15)", badge: "UAS · TM 15", load: () => import('./bab-homeostasis.js') },
  ] },
];
export default manifest;
