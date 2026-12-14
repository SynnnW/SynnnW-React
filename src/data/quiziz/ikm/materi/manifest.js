// src/data/quiziz/ikm/materi/manifest.js
// Manifest 8 Bab Materi Bacaan Ilmu Kesehatan Masyarakat (IKM · Prodi Gizi Klinik Polije)
const manifest = [
  {
    category: 'Blok I — Manajemen & Fasilitas Layanan Kesehatan (TM 1–4)',
    babs: [
      { id: 'tm1-manajemen', label: 'Manajemen Pelayanan Kesehatan (6M & POACE)', badge: 'TM 1', load: () => import('./bab-tm1-manajemen.js') },
      { id: 'tm2-posyandu-ilp', label: 'Posyandu, Posbindu PTM, Remaja & Era ILP', badge: 'TM 2', load: () => import('./bab-tm2-posyandu-ilp.js') },
      { id: 'tm3-puskesmas', label: 'Puskesmas, Basic Six, Gizi & Manajemen P1–P3', badge: 'TM 3', load: () => import('./bab-tm3-puskesmas.js') },
      { id: 'tm4-rs-pgrs', label: 'Rumah Sakit, PGRS 2013, PAGT & Makanan RS', badge: 'TM 4', load: () => import('./bab-tm4-rs-pgrs.js') },
    ],
  },
  {
    category: 'Blok II — Pemberdayaan, Rujukan, Wabah & Gizi Masyarakat (TM 5–8)',
    babs: [
      { id: 'tm5-pemberdayaan', label: 'Pemberdayaan Masyarakat: 5 Prinsip, Tahap & Strategi', badge: 'TM 5', load: () => import('./bab-tm5-pemberdayaan.js') },
      { id: 'tm6-sistem-rujukan', label: 'Sistem Rujukan Kesehatan & 5 Level Leavell–Clark', badge: 'TM 6', load: () => import('./bab-tm6-sistem-rujukan.js') },
      { id: 'tm7-wabah-surveilens', label: 'Wabah, KLB, Rumus AR–CFR, PE & Surveilens', badge: 'TM 7', load: () => import('./bab-tm7-wabah-surveilens.js') },
      { id: 'tm8-gizi-masyarakat', label: 'Gizi Masyarakat, 1000 HPK, H.L. Blum & GERMAS', badge: 'TM 8', load: () => import('./bab-tm8-gizi-masyarakat.js') },
    ],
  },
];

export default manifest;
