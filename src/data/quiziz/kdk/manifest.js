// src/data/quiziz/kdk/manifest.js
// Daftar TM aktif KDK (KKA1101) — UTS (TM 1–7) dan UAS (TM 9–15). TM 8 = UTS, TM 16 = UAS.
// Catatan: KDK hanya menyediakan paket per-TM (tanpa paket 150/50) + materi gabungan & LKM 1–4.

export const availableTM = [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15];

export const KDK_MILESTONES = {
  8: 'UTS',
  16: 'UAS',
};

export const KDK_TM_META = {
  1: {
    tm: 1,
    scope: 'uts',
    babId: 'kontrak-pengenalan',
    title: 'Kontrak Kuliah & Pengenalan KDK (15 Soal)',
    desc: 'Peta 5 CPMK KKA1101, proporsi LKM 1–4 & CBT, aturan plagiarisme 30%, syarat remidi 80%, dan pustaka UU 17/2023.',
  },
  2: {
    tm: 2,
    scope: 'uts',
    babId: 'caring',
    title: 'Konsep & Teori Caring (15 Soal + Diagram)',
    desc: 'Perspektif Procter (2000), 10 Faktor Karatif Jean Watson, Struktur Caring Kristen Swanson, Leininger, Marilyn Ray, & Caring vs Curing.',
  },
  3: {
    tm: 3,
    scope: 'uts',
    babId: 'paradigma',
    title: 'Paradigma & LKM 1: Caring (15 Soal)',
    desc: '4 Metaparadigma keperawatan + bedah 4 kasus LKM 1 (Ns. Luffy home visit, Ny. L kemoterapi, Ny. A Islamic caring, Sdr. R vs K).',
  },
  4: {
    tm: 4,
    scope: 'uts',
    babId: 'pelayanan',
    title: 'Pelayanan Keperawatan Sistem Yankes (15 Soal + Infografis)',
    desc: '5 peran Ners, 3 fungsi Kozier, 5 tingkat pencegahan Leavell & Clark, piramida faskes primer–sekunder–tersier, sistem rujukan JKN & SDOH.',
  },
  5: {
    tm: 5,
    scope: 'uts',
    babId: 'profesi',
    title: 'Keperawatan sebagai Profesi (15 Soal + Bagan)',
    desc: '3 Dimensi Profesi, karakteristik Moore & Rosenblum, 9 pilar profesi, akuntabilitas, EBP, budaya keselamatan, & sosialisasi profesional.',
  },
  6: {
    tm: 6,
    scope: 'uts',
    babId: 'standar',
    title: 'Standar Praktik Profesional (15 Soal + Diagram)',
    desc: '5 Standar Praktik PPNI (2005), 5 Area Kompetensi Kepmenkes 425/2020, Permenkes 26/2019, dan 6 pilar kinerja profesional.',
  },
  7: {
    tm: 7,
    scope: 'uts',
    babId: 'kode-etik',
    title: 'Kode Etik ICN & LKM 2 Profesional (15 Soal)',
    desc: '4 elemen ICN Code of Ethics (2021) + bedah 4 kasus LKM 2 (perawat baru ruang bedah, lansia nyeri dada IGD, orang tua PICU, Posyandu).',
  },
  8: {
    tm: 8,
    scope: 'uts',
    babId: 'caring',
    title: 'UTS — Evaluasi CPMK 1, 2 & 3',
    desc: 'Evaluasi tengah semester mencakup TM 1–7 (Caring, Paradigma, Pelayanan Yankes, Profesi, & Standar Praktik).',
  },
  9: {
    tm: 9,
    scope: 'uas',
    babId: 'etika-moral',
    title: 'Prinsip Moral, Etika & Kode Etik (15 Soal + Visual)',
    desc: 'Etika vs moral vs nilai, 8 prinsip bioetik, diagram nilai ICN, 5 pokok Kode Etik PPNI, & analisis pelanggaran medsos.',
  },
  10: {
    tm: 10,
    scope: 'uas',
    babId: 'aspek-legal',
    title: 'Aspek Legal, UU 17/2023 & Hukum (15 Soal)',
    desc: 'STR seumur hidup & SIPP, pelimpahan wewenang delegatif vs mandat, informed refusal, 4 unsur kelalaian (4D), MDP & mediasi.',
  },
  11: {
    tm: 11,
    scope: 'uas',
    babId: 'advokasi',
    title: 'Advokasi dalam Keperawatan (15 Soal + Infografis)',
    desc: '5 ruang lingkup advokasi, 3 bentuk advokasi, 7 strategi, tantangan hierarki klinis, & moral courage perawat advokat.',
  },
  12: {
    tm: 12,
    scope: 'uas',
    babId: 'lkm3-etis-legal',
    title: 'LKM 3: Dilema Etis-Legal & Sengketa (15 Soal)',
    desc: 'Bedah tuntas 4 kasus LKM 3: DNR gagal ginjal ICU, penyembunyian diagnosis kanker, overdosis asam tranexamat 10×, & video TikTok ruang OK.',
  },
  13: {
    tm: 13,
    scope: 'uas',
    babId: 'kehilangan-berduka',
    title: 'Kehilangan & Berduka / Loss & Grief (15 Soal + Bagan)',
    desc: 'Jenis kehilangan, 5 tahap Kübler-Ross, 4 respons berduka, proses keperawatan NANDA (00301/00302/00285)–NOC–NIC, & studi kasus.',
  },
  14: {
    tm: 14,
    scope: 'uas',
    babId: 'lkm4-kasus-bullying',
    title: 'LKM 4: Praktik Berduka & Bullying Remaja (15 Soal)',
    desc: 'Praktik asuhan berduka + Resume Pengganti LKM 4: pencegahan bullying/cyberbullying remaja SMP, pemicu, dan peran promosi kesehatan jiwa.',
  },
  15: {
    tm: 15,
    scope: 'uas',
    babId: 'ipe-cp',
    title: 'IPE & Collaborative Practice / IPE-CP (15 Soal)',
    desc: 'Kerangka WHO IPE-CP, 4 domain IPEC (Values/Ethics, Roles, Communication SBAR, Teams/CPPT), serta pencegahan siloed care.',
  },
  16: {
    tm: 16,
    scope: 'uas',
    babId: 'studi-kasus-lkm',
    title: 'UAS — Evaluasi CPMK 3, 4 & 5',
    desc: 'Evaluasi akhir semester mencakup Standar/IPE-CP (CPMK 3), Etik-Legal & Advokasi (CPMK 4), dan Kehilangan/Berduka (CPMK 5).',
  },
};
