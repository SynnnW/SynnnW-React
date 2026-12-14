// src/data/quiziz/ikm/manifest.js
// Metadata lengkap Mata Kuliah Ilmu Kesehatan Masyarakat (IKM · Prodi Gizi Klinik Polije · UAS Semester 1).
// Disusun dari 5 dokumen PPT kuliah resmi (Dosen Pengampu: Dessya Putri Ayu, S.KM., M.Kes & Dahlia Indah Amareta).

export const IKM_AVAILABLE_TM = [1, 2, 3, 4, 5, 6, 7, 8];

export const IKM_LECTURERS = [
  'Dessya Putri Ayu, S.KM., M.Kes (TM 1–4: Manajemen Yankes, Posyandu/ILP, Puskesmas & PGRS Rumah Sakit)',
  'Dahlia Indah Amareta (TM 5–8: Pemberdayaan Masyarakat, Sistem Rujukan, Wabah/Surveilens & Gizi Masyarakat)',
];

export const IKM_TM_META = {
  1: {
    tm: 1,
    babId: 'tm1-manajemen',
    shortTitle: 'Manajemen Pelayanan Kesehatan',
    title: 'Manajemen Pelayanan Kesehatan (6M, POACE & Sistem)',
    lecturer: 'Dessya Putri Ayu, S.KM., M.Kes',
    diagramId: 'manajemen_6m_poace',
    desc: 'Definisi manajemen, efektivitas vs efisiensi, unsur 6M, tujuan & fungsi manajemen POACE, komponen sistem (Input–Process–Output–Outcome–Impact), dan 3 tingkatan pelayanan kesehatan.',
  },
  2: {
    tm: 2,
    babId: 'tm2-posyandu-ilp',
    shortTitle: 'Posyandu, Posbindu & ILP',
    title: 'Konsep Dasar Posyandu, Posbindu PTM, Remaja & ILP',
    lecturer: 'Dessya Putri Ayu, S.KM., M.Kes',
    diagramId: 'posyandu_5meja_ilp',
    desc: 'Sejarah PKMD 1975→Posyandu 1984, UKBM, 5 kegiatan utama & 5 meja, 5 imunisasi wajib <1 thn, Posbindu PTM, Posyandu Remaja (10–18 thn, 5 langkah), pendanaan, SIP/SIM, dan Transformasi ILP.',
  },
  3: {
    tm: 3,
    babId: 'tm3-puskesmas',
    shortTitle: 'Puskesmas & Gizi Masyarakat',
    title: 'Puskesmas, Basic Six Programs & Perbaikan Gizi',
    lecturer: 'Dessya Putri Ayu, S.KM., M.Kes',
    diagramId: 'puskesmas_basicsix',
    desc: 'Definisi UKM & UKP tingkat pertama, 6 prinsip penyelenggaraan, kategori wilayah Permenkes 43/2019, Basic Six Programs, UPGK–KADARZI, UPGI, penanggulangan kelainan gizi, SKPG, manajemen P1–P2–P3, dan jejaring kerja.',
  },
  4: {
    tm: 4,
    babId: 'tm4-rs-pgrs',
    shortTitle: 'Rumah Sakit & PGRS',
    title: 'Rumah Sakit, PAGT (ADIME) & Penyelenggaraan Makanan RS',
    lecturer: 'Dessya Putri Ayu, S.KM., M.Kes',
    diagramId: 'rs_pagt_makanan',
    desc: 'Sejarah RS (VOC–CBZ), normatif vs utilitarian, UU No. 44/2009, klasifikasi Permenkes 30/2019, PGRS 2013, 4 langkah PAGT, 3 sistem penyelenggaraan makanan RS (Swakelola/Outsourcing/Kombinasi), Litbang Gizi, dan kualifikasi RD vs TRD.',
  },
  5: {
    tm: 5,
    babId: 'tm5-pemberdayaan',
    shortTitle: 'Pemberdayaan Masyarakat',
    title: 'Konsep, Prinsip, 5 Tahap & Strategi Pemberdayaan Masyarakat',
    lecturer: 'Dahlia Indah Amareta',
    diagramId: 'pemberdayaan_5tahap',
    desc: 'Definisi partisipatif (WHO 2020 & Haldane 2019), 5 prinsip pemberdayaan, 5 tahapan siklus berkelanjutan program gizi, 5 strategi (Organizing, Development, Capacity Building, Partnership, Advocacy), serta Posyandu, P2L, Desa Siaga & DASHAT.',
  },
  6: {
    tm: 6,
    babId: 'tm6-sistem-rujukan',
    shortTitle: 'Sistem Rujukan Kesehatan',
    title: 'Sistem Rujukan Berjenjang & 5 Level Prevention',
    lecturer: 'Dahlia Indah Amareta',
    diagramId: 'rujukan_berjenjang',
    desc: 'Five Levels of Prevention (Leavell & Clark), rujukan medik vs kesmas, skema FKTP–FKRTL (Sekunder & Tersier), rujukan horizontal (5 manfaat), vertikal & rujuk balik, rujukan parsial, 4 langkah rujukan, serta hambatan JKN.',
  },
  7: {
    tm: 7,
    babId: 'tm7-wabah-surveilens',
    shortTitle: 'Wabah, KLB & Surveilens',
    title: 'Wabah, KLB, Rumus AR/CFR & Surveilens Epidemiologi',
    lecturer: 'Dahlia Indah Amareta',
    diagramId: 'wabah_ar_cfr_klb',
    desc: 'Permenkes 82/2014 & 1501/2010, perbedaan endemi/epidemi/pandemi/KLB, 5 dampak wabah, variabel Person-Place-Time, 9 tahap PE, perhitungan Attack Rate & CFR, 4 kriteria KLB, serta perbedaan Survey vs Surveilens Epidemiologi.',
  },
  8: {
    tm: 8,
    babId: 'tm8-gizi-masyarakat',
    shortTitle: 'Gizi Masyarakat, 1000 HPK & GERMAS',
    title: 'Gizi Masyarakat, Triple Burden, 1000 HPK, H.L. Blum & GERMAS',
    lecturer: 'Dahlia Indah Amareta',
    diagramId: 'gizi_triple_1000hpk',
    desc: '7 pilar IKM, Triple Burden, KEP (Kwashiorkor vs Marasmus), Bagan UNICEF, tren Stunting (target 14,2% 2029), Obesitas SKI 2023, Anemia (cut-off Hb & MUDAH), Intervensi Spesifik (30%) vs Sensitif (70%), 1000 HPK, Teori H.L. Blum, GERMAS, 10 PHBS Sekolah & 4 Pilar AKSI Bergizi.',
  },
};

export const IKM_MILESTONES = [
  { label: 'TM 1–4', title: 'Manajemen, UKBM, Puskesmas & RS', note: 'Dessya Putri Ayu, S.KM., M.Kes' },
  { label: 'TM 5–8', title: 'Pemberdayaan, Rujukan, Wabah & Gizi Masy.', note: 'Dahlia Indah Amareta' },
];
