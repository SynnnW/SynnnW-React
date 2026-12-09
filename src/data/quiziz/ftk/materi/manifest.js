// Manifest terpadu Buku Teori Keperawatan + PPT Dosen FTK (TM 1–15, tanpa materi tambahan terpisah)
const manifest = [
  {
    category: 'Buku Teori Keperawatan & Materi Kuliah Dosen (TM 1–15 · TM 8 = UTS)',
    babs: [
      { id: 'buku-bab-01', label: 'Pengenalan Jurnal Keperawatan sebagai Referensi Utama', badge: 'BAB 1 · TM 1', load: () => import('./buku-bab-01.js') },
      { id: 'buku-bab-02', label: 'Konsep Falsafah Keperawatan', badge: 'BAB 2 · TM 2', load: () => import('./buku-bab-02.js') },
      { id: 'buku-bab-03', label: 'Konsep Paradigma Keperawatan', badge: 'BAB 3 · TM 3', load: () => import('./buku-bab-03.js') },
      { id: 'buku-bab-04', label: 'Konsep Holistic Care: Holisme dan Humanisme', badge: 'BAB 4 · TM 4', load: () => import('./buku-bab-04.js') },
      { id: 'buku-bab-05', label: 'Konsep Teori Keperawatan', badge: 'BAB 5 · TM 5', load: () => import('./buku-bab-05.js') },
      { id: 'buku-bab-06', label: 'Teori Florence Nightingale', badge: 'BAB 6 · TM 6', portrait: '/assets/ftk-tokoh/nightingale.png', load: () => import('./buku-bab-06.js') },
      { id: 'buku-bab-07', label: 'Teori Virginia Henderson', badge: 'BAB 7 · TM 7', portrait: '/assets/ftk-tokoh/henderson.png', load: () => import('./buku-bab-07.js') },
      { id: 'buku-bab-08', label: 'Teori Dorothea E. Orem', badge: 'BAB 8 · TM 9', portrait: '/assets/ftk-tokoh/orem.png', load: () => import('./buku-bab-08.js') },
      { id: 'buku-bab-09', label: 'Teori Sister Callista Roy', badge: 'BAB 9 · TM 10', portrait: '/assets/ftk-tokoh/roy.png', load: () => import('./buku-bab-09.js') },
      { id: 'buku-bab-10', label: 'Teori Betty Neuman', badge: 'BAB 10 · TM 11', portrait: '/assets/ftk-tokoh/neuman.png', load: () => import('./buku-bab-10.js') },
      { id: 'buku-bab-11', label: 'Teori Katharine Kolcaba', badge: 'BAB 11 · TM 12', portrait: '/assets/ftk-tokoh/kolcaba.png', load: () => import('./buku-bab-11.js') },
      { id: 'buku-bab-12', label: 'Teori Nola J. Pender', badge: 'BAB 12 · TM 13', portrait: '/assets/ftk-tokoh/pender.png', load: () => import('./buku-bab-12.js') },
      { id: 'buku-bab-13', label: 'Teori Hildegard E. Peplau', badge: 'BAB 13 · TM 14', portrait: '/assets/ftk-tokoh/peplau.png', load: () => import('./buku-bab-13.js') },
      { id: 'buku-bab-14', label: 'Konsep Sistem dan Pendekatan Sistem dalam Keperawatan', badge: 'BAB 14 · TM 15', load: () => import('./buku-bab-14.js') },
    ],
  },
];

export default manifest;
