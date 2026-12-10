// DIHASILKAN oleh scripts/materi/build.py
const manifest = [
  { category: "Sebelum UTS (TM 1–7)", babs: [
    { id: "kontrak-pengenalan", label: "Kontrak Kuliah & Pengenalan KDK", badge: "TM 1", load: () => import('./bab-kontrak-pengenalan.js') },
    { id: "caring", label: "Konsep dan Teori Caring dalam Keperawatan", badge: "TM 2", load: () => import('./bab-caring.js') },
    { id: "paradigma", label: "Paradigma Keperawatan & LKM 1: Caring", badge: "TM 3", load: () => import('./bab-paradigma.js') },
    { id: "pelayanan", label: "Pelayanan Keperawatan dalam Sistem Kesehatan", badge: "TM 4", load: () => import('./bab-pelayanan.js') },
    { id: "profesi", label: "Keperawatan sebagai Profesi", badge: "TM 5", load: () => import('./bab-profesi.js') },
    { id: "standar", label: "Standar Praktik Keperawatan Profesional", badge: "TM 6", load: () => import('./bab-standar.js') },
    { id: "kode-etik", label: "Kode Etik ICN & LKM 2: Perilaku Profesional", badge: "TM 7", load: () => import('./bab-kode-etik.js') },
  ] },
  { category: "Setelah UTS", babs: [
    { id: "etika-moral", label: "Prinsip Moral, Etika & Kode Etik Indonesia", badge: "TM 9", load: () => import('./bab-etika-moral.js') },
    { id: "aspek-legal", label: "Aspek Legal, Regulasi UU 17/2023 & Hukum Keperawatan", badge: "TM 10", load: () => import('./bab-aspek-legal.js') },
    { id: "advokasi", label: "Advokasi dalam Keperawatan", badge: "TM 11", load: () => import('./bab-advokasi.js') },
    { id: "lkm3-etis-legal", label: "LKM 3: Dilema Etis-Legal & Sengketa Hukum", badge: "TM 12", load: () => import('./bab-lkm3-etis-legal.js') },
    { id: "kehilangan-berduka", label: "Konsep Kehilangan & Berduka (Loss & Grief)", badge: "TM 13", load: () => import('./bab-kehilangan-berduka.js') },
    { id: "lkm4-kasus-bullying", label: "LKM 4: Praktik Berduka & Pencegahan Bullying Remaja", badge: "TM 14", load: () => import('./bab-lkm4-kasus-bullying.js') },
    { id: "ipe-cp", label: "Interprofessional Education & Collaborative Practice (IPE-CP)", badge: "TM 15", load: () => import('./bab-ipe-cp.js') },
  ] },
  { category: "Kompilasi Studi Kasus", babs: [
    { id: "studi-kasus-lkm", label: "Kompilasi Studi Kasus LKM 1–4", badge: "LKM 1–4", load: () => import('./bab-studi-kasus-lkm.js') },
  ] },
];
export default manifest;
