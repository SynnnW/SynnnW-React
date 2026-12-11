// src/data/quiziz/picoPagesIndex.js
// Indeks terstruktur semua halaman & bagian (tab/section) di area Quiziz, UAS, Profil, Riwayat, & Anatomy Lab.
// Dipakai oleh Pico AI untuk "cari dulu" dan memberi saran halaman + bagian spesifik yang harus dibuka pengguna.

const PAGE_STOPWORDS = new Set([
  'apa', 'apakah', 'itu', 'ini', 'yang', 'dan', 'atau', 'di', 'ke', 'dari', 'untuk', 'pada',
  'dengan', 'dalam', 'bisa', 'dapat', 'cara', 'gimana', 'bagaimana', 'tolong', 'bantu', 'coba',
  'jelasin', 'jelaskan', 'kasih', 'dong', 'nih', 'ya', 'sih', 'gak', 'ga', 'tidak', 'ada', 'aja',
  'saja', 'aku', 'saya', 'kamu', 'kita', 'tentang', 'pico', 'ai', 'mau', 'cari', 'carikan',
]);

const normPage = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const pageTokens = (s) =>
  normPage(s)
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !PAGE_STOPWORDS.has(w));

/**
 * Katalog halaman & bagian spesifik yang 100% sesuai router & tab UI di App.jsx / pages/quiziz/*.
 */
export const SITE_PAGES = [
  // ── Beranda, UAS, Profil, Riwayat, UTS, OSCE ──
  {
    id: 'home-quiziz',
    matkul: 'Quiziz',
    slug: '',
    pageTitle: 'Beranda Quiziz',
    section: 'Halaman Utama & Api Streak',
    label: 'Beranda Quiziz',
    badge: 'Beranda',
    to: '/quiziz',
    desc: 'Pintu utama ke Materi, Latsol, UTS, UAS, Anatomy Lab, Gizi Klinik, dan kartu Streak Api harian.',
    keywords: 'beranda home awal quiziz mulai daftar menu streak api harian pengumuman',
  },
  {
    id: 'home-materi',
    matkul: 'Quiziz',
    slug: '',
    pageTitle: 'Katalog Materi & Praktikum',
    section: 'Filter Materi di Beranda',
    label: 'Daftar Semua Materi',
    badge: 'Materi',
    to: '/quiziz?view=materi',
    desc: 'Daftar mata kuliah yang punya modul bacaan Materi dan Praktikum lengkap.',
    keywords: 'semua materi baca modul daftar matkul materi kuliah praktikum bacaan',
  },
  {
    id: 'home-latsol',
    matkul: 'Quiziz',
    slug: '',
    pageTitle: 'Katalog Latihan Soal (Latsol)',
    section: 'Filter Latsol di Beranda',
    label: 'Daftar Semua Latsol',
    badge: 'Latsol',
    to: '/quiziz?view=quiz',
    desc: 'Daftar semua mata kuliah yang memiliki paket Latihan Soal interaktif & cetak PDF.',
    keywords: 'semua latsol latihan soal quiz bank soal kerjakan',
  },
  {
    id: 'uas-center',
    matkul: 'UAS',
    slug: '',
    pageTitle: 'Pusat Persiapan UAS',
    section: 'Jadwal, Countdown & Brankas Nilai Rapot',
    label: 'Pusat UAS & Jadwal',
    badge: 'Pusat UAS',
    to: '/quizizuas',
    desc: 'Jadwal UAS Sesi 1 (Kelas A & B) dan Sesi 2 (Kelas C & D), tombol tampil/sembunyi countdown, urutan matkul aktif/selesai, dan Brankas Nilai & Rapot 2026–2030.',
    keywords: 'pusat uas menu uas jadwal uas tanggal ujian jam sesi 1 sesi 2 kelas ab cd countdown hitung mundur rapot nilai brankas semester',
  },
  {
    id: 'profil-border',
    matkul: 'Profil',
    slug: '',
    pageTitle: 'Profil Quiziz',
    section: 'Bagian Border Avatar, Foto Google & Streak Api',
    label: 'Profil & Koleksi Border',
    badge: 'Profil',
    to: '/quiziz/profil',
    desc: 'Foto profil Google, koleksi Border Avatar (buka di 7 hari & 10 hari api streak + border admin), pengubah nama/kelas/NIM ranking, dan ringkasan riwayat.',
    keywords: 'profil profile akun foto google border bingkai avatar terkunci kunci api streak 3 hari biru 7 hari ungu 10 hari warna warni pelangi admin nama tampilan kelas nim',
  },
  {
    id: 'riwayat-refleksi',
    matkul: 'Riwayat',
    slug: '',
    pageTitle: 'Riwayat & Refleksi Latsol',
    section: 'Daftar Sesi Selesai & Soal Salah',
    label: 'Riwayat & Refleksi Salah',
    badge: 'Refleksi',
    to: '/quiziz/riwayat',
    desc: 'Riwayat semua latihan & simulasi UAS yang sudah dikerjakan, filter matkul, daftar soal yang salah, perbandingan jawabanmu vs kunci benar, dan pembahasan.',
    keywords: 'riwayat history refleksi evaluasi salah soal salah salahnya mana nilai skor hasil pengerjaan review ulang',
  },
  {
    id: 'uts-bank',
    matkul: 'UTS',
    slug: '',
    pageTitle: 'Bank Soal UTS',
    section: 'Arsip Soal UTS Lintas Matkul',
    label: 'Bank Soal UTS',
    badge: 'Arsip UTS',
    to: '/quizizuas/uts',
    desc: 'Arsip UTS: IBD (250 soal), Komdas TM 1–7 (200 soal), KesGlob (150 soal), dan FTK BAB 1–6 (150 soal).',
    keywords: 'uts bank soal uts arsip uts tengah semester',
  },
  {
    id: 'osce-hub',
    matkul: 'Komdas',
    slug: 'komdas',
    pageTitle: 'Simulasi OSCE Komdas',
    section: 'Mode Solo & Multiplayer Room',
    label: 'Simulasi OSCE Komdas',
    badge: 'OSCE',
    to: '/quizizuas/osce',
    desc: 'Simulasi praktik komunikasi klinis OSCE (solo atau multiplayer bareng teman) untuk Komdas.',
    keywords: 'osce simulasi praktik komunikasi komdas roleplay skenario room solo',
  },
  {
    id: 'tanya-ai-hub',
    matkul: 'Pico AI',
    slug: '',
    pageTitle: 'Tanya Pico AI',
    section: 'Halaman Khusus AI Keperawatan & Gizi Klinik',
    label: 'Tanya Pico AI (Keperawatan & Gizi)',
    badge: 'Tanya AI',
    to: '/quiziz/ai',
    desc: 'Ruang chat penuh khusus AI untuk bertanya apa saja tentang Keperawatan maupun Gizi Klinik (ADIME, dietetik, TKPI/DBMP, ANFIS), dilengkapi mode fokus topik, riwayat akun, dan pencarian otomatis.',
    keywords: 'tanya ai chat ai halaman ai pico ai keperawatan gizi klinik adime dietetik nutrisi ncp',
  },
  {
    id: 'gizi-klinik-hub',
    matkul: 'Gizi Klinik',
    slug: 'gizi-klinik',
    pageTitle: 'Prodi Gizi Klinik',
    section: 'Ruang Khusus Bank Soal & Topik Gizi Klinik',
    label: 'Prodi Gizi Klinik (Hub)',
    badge: 'Gizi Klinik',
    to: '/quiziz/gizi-klinik',
    desc: 'Ruang khusus Prodi Gizi Klinik (Ilmu Gizi 200 soal + ANFIS 200 soal; modul bacaan lengkap masih tahap penyusunan sehingga bisa tanya langsung ke Pico AI).',
    keywords: 'gizi klinik prodi gizi ilmu gizi dietetik nutrisi adime ncp tkpi dkbm dbmp pgs isi piringku label pangan bpom malnutrisi stunting kwashiorkor marasmus anfis',
  },
  {
    id: 'gizi-klinik-ilmu-gizi',
    matkul: 'Gizi Klinik',
    slug: 'gizi-klinik',
    pageTitle: 'Ilmu Gizi · Gizi Klinik',
    section: 'Latsol 200 Soal (5 Topik Gizi + Ilustrasi SVG)',
    label: 'Ilmu Gizi · 200 Soal',
    badge: 'Ilmu Gizi',
    to: '/quiziz/gizi-klinik/ilmu-gizi',
    desc: 'Bank soal Ilmu Gizi (kode khusus): Air & Mineral Mikro, TKPI/DKBM/%BDD & DBMP, PGS & Isi Piringku, Label Pangan PerBPOM 10/2026, serta Triple Burden & Defisiensi Zat Gizi.',
    keywords: 'ilmu gizi tbw icf ecf adh raas mineral mikro zat besi seng iodium tkpi dkbm dbmp bdd pgs tumpeng gizi g4g1l5 label pangan akg bpom marasmus kwashiorkor stunting',
  },
  {
    id: 'gizi-klinik-anfis',
    matkul: 'Gizi Klinik',
    slug: 'gizi-klinik',
    pageTitle: 'Anatomi & Fisiologi (ANFIS)',
    section: 'Latsol 200 Soal HOTS (7 Bagian · 3D & 2D)',
    label: 'ANFIS · 200 Soal HOTS',
    badge: 'ANFIS',
    to: '/quiziz/anfis',
    desc: 'Bank soal Anatomi & Fisiologi (Indera 1 & 2, Reproduksi, Respirasi, Urinaria, Endokrin, Usus Besar & Histologi) dengan model 3D/2D.',
    keywords: 'anfis anatomi fisiologi indera mata kulit hidung lidah telinga reproduksi respirasi urinaria endokrin usus besar histologi gizi klinik',
  },

  // ── KOMDAS ──
  {
    id: 'komdas-ringkas',
    matkul: 'Komdas',
    slug: 'komdas',
    pageTitle: 'Komdas UAS',
    section: 'Tab Mengingat Sebelum Ujian (Ringkasan & 35 Soal)',
    label: 'Komdas · Tab Ringkasan Mengingat',
    badge: 'Tab Ringkas',
    to: '/quizizuas/komdas?tab=ringkas',
    desc: 'Bacaan ulang multi-paragraf TM 9–14 (Yankes, Agronursing, Terapeutik, Keluarga, Kelompok, SBAR/TBAK) + 35 Soal Ringkas Komdas.',
    keywords: 'komdas komunikasi dasar mengingat ringkasan rangkuman bacaan ulang sebelum ujian paragraf 35 soal sbar tbak spikes tuckman soler agronursing',
  },
  {
    id: 'komdas-uas',
    matkul: 'Komdas',
    slug: 'komdas',
    pageTitle: 'Komdas UAS',
    section: 'Tab Paket UAS (Kisi-Kisi 60 + 150 + 50)',
    label: 'Komdas · Tab Paket UAS',
    badge: 'Tab UAS',
    to: '/quizizuas/komdas?tab=uas',
    desc: 'Paket UAS Komdas TM 9–14: Kisi-Kisi Resmi 60 Soal HOTS, 150 Soal Belajar, dan 50 Soal Simulasi.',
    keywords: 'komdas uas kisi kisi 60 soal hots 150 50 simulasi latihan uas komunikasi',
  },
  {
    id: 'komdas-pertm',
    matkul: 'Komdas',
    slug: 'komdas',
    pageTitle: 'Komdas UAS',
    section: 'Tab Latsol Per-TM (13 TM × 30 Soal)',
    label: 'Komdas · Tab Per-TM',
    badge: 'Tab Per-TM',
    to: '/quizizuas/komdas?tab=pertm',
    desc: 'Latihan soal terpisah per pertemuan TM 1–7 (UTS) dan TM 9–14 (UAS) masing-masing 30 soal.',
    keywords: 'komdas per tm pertemuan tm 9 tm 10 tm 11 tm 12 tm 13 tm 14 30 soal',
  },
  {
    id: 'komdas-materi',
    matkul: 'Komdas',
    slug: 'komdas',
    pageTitle: 'Materi Komdas',
    section: 'Reader Modul Kuliah per Bab',
    label: 'Materi Komdas Lengkap',
    badge: 'Materi',
    to: '/quiziz/komdas/materi',
    desc: 'Modul lengkap Komunikasi Dasar Keperawatan per bab (Terapeutik, SBAR/IPASS/DESC, Keluarga 7C/FCC, Agronursing, dll.).',
    keywords: 'materi komdas baca modul bab komunikasi terapeutik sbar ipass desc agronursing keluarga',
  },
  {
    id: 'komdas-praktikum',
    matkul: 'Komdas',
    slug: 'komdas',
    pageTitle: 'Praktikum Komdas',
    section: 'Modul Praktikum Komunikasi',
    label: 'Praktikum Komdas',
    badge: 'Praktikum',
    to: '/quiziz/komdas/praktikum',
    desc: 'Panduan modul praktikum komunikasi dasar keperawatan.',
    keywords: 'praktikum komdas modul praktik',
  },

  // ── FTK ──
  {
    id: 'ftk-ringkas',
    matkul: 'FTK',
    slug: 'ftk',
    pageTitle: 'FTK UAS',
    section: 'Tab Mengingat Sebelum Ujian (Per-Tokoh & 35 Soal)',
    label: 'FTK · Tab Ringkasan Mengingat',
    badge: 'Tab Ringkas',
    to: '/quizizuas/ftk?tab=ringkas',
    desc: 'Penjelasan ulang multi-paragraf per tokoh teori keperawatan (Orem, Roy, Neuman, Kolcaba, Pender, Peplau, Pendekatan Sistem) + paket 35 Soal Ringkas.',
    keywords: 'ftk falsafah teori keperawatan mengingat ringkasan rangkuman tokoh paragraf sebelum ujian 35 soal orem roy neuman kolcaba pender peplau bertalanffy sistem',
  },
  {
    id: 'ftk-uas',
    matkul: 'FTK',
    slug: 'ftk',
    pageTitle: 'FTK UAS',
    section: 'Tab Paket UAS (50 Sulit Baru, 150 Belajar, 50 Simulasi)',
    label: 'FTK · Tab Paket UAS',
    badge: 'Tab UAS',
    to: '/quizizuas/ftk?tab=uas',
    desc: 'Paket UAS FTK kisi-kisi BAB 8–14 (TM 9–15): 50 Soal Sulit Baru, 150 Soal Belajar, 50 Soal Simulasi Paket 2, dan label materi/tokoh di tiap soal.',
    keywords: 'ftk uas 50 soal sulit baru 150 soal 50 simulasi kisi kisi bab 8 bab 9 bab 10 bab 11 bab 12 bab 13 bab 14 tokoh',
  },
  {
    id: 'ftk-pertm',
    matkul: 'FTK',
    slug: 'ftk',
    pageTitle: 'FTK UAS / Latsol FTK',
    section: 'Tab Latsol Per-TM / Per-BAB (BAB 1–14)',
    label: 'FTK · Tab Per-BAB / Per-TM',
    badge: 'Tab Per-TM',
    to: '/quizizuas/ftk?tab=pertm',
    desc: 'Latihan soal FTK per bab/pertemuan BAB 1–14 lengkap dengan potret tokoh dan tautan materi.',
    keywords: 'ftk per tm per bab bab 6 nightingale bab 7 henderson bab 8 bab 14 latsol bab',
  },
  {
    id: 'ftk-materi',
    matkul: 'FTK',
    slug: 'ftk',
    pageTitle: 'Materi FTK',
    section: 'Reader Modul Teori Keperawatan per Bab',
    label: 'Materi FTK Lengkap',
    badge: 'Materi',
    to: '/quiziz/ftk/materi',
    desc: 'Materi bacaan lengkap Falsafah dan Teori Keperawatan dari BAB 1–14 (Nightingale, Henderson, Orem, Roy, Neuman, Kolcaba, Pender, Peplau, Sistem).',
    keywords: 'materi ftk baca buku bab nightingale henderson orem roy neuman kolcaba pender peplau sistem',
  },

  // ── KESGLOB ──
  {
    id: 'kesglob-ringkas',
    matkul: 'KesGlob',
    slug: 'kesglob',
    pageTitle: 'Kesehatan Global',
    section: 'Tab Mengingat Sebelum Ujian (Ringkasan & 35 Soal)',
    label: 'KesGlob · Tab Ringkasan Mengingat',
    badge: 'Tab Ringkas',
    to: '/quiziz/kesglob?tab=ringkas',
    desc: 'Bacaan mengingat multi-paragraf KesGlob TM 9–15 (Ketenagaan/Brain Drain, Bencana START/Sphere/PFA, Iklim Heatstroke vs Heat Exhaustion, AMR One Health AWaRe, Leininger, ToC/RE-AIM, SMART/Policy Brief) + 35 Soal Sulit.',
    keywords: 'kesglob kesehatan global mengingat ringkasan rangkuman sebelum ujian paragraf 35 soal brain drain start sphere pfa heatstroke amr aware one health leininger re-aim policy brief',
  },
  {
    id: 'kesglob-uas',
    matkul: 'KesGlob',
    slug: 'kesglob',
    pageTitle: 'Kesehatan Global',
    section: 'Tab Paket UAS TM 9–15 (150 Belajar + 50 Simulasi)',
    label: 'KesGlob · Tab Paket UAS',
    badge: 'Tab UAS',
    to: '/quiziz/kesglob?tab=uas',
    desc: 'Latihan UAS Kesehatan Global TM 9–15: 150 Soal Bahan Belajar Studi Kasus + 50 Soal Simulasi 50 Menit C4–C5.',
    keywords: 'kesglob kesehatan global uas 150 soal 50 simulasi studi kasus tm 9 15',
  },
  {
    id: 'kesglob-pertm',
    matkul: 'KesGlob',
    slug: 'kesglob',
    pageTitle: 'Kesehatan Global',
    section: 'Tab Latsol Per-TM (TM 1–15 × 30 Soal)',
    label: 'KesGlob · Tab Per-TM',
    badge: 'Tab Per-TM',
    to: '/quiziz/kesglob?tab=pertm',
    desc: 'Latsol terpisah 14 TM aktif Kesehatan Global (masing-masing 30 soal) + akses materi visual SVG.',
    keywords: 'kesglob per tm tm 1 tm 15 30 soal latsol',
  },
  {
    id: 'kesglob-materi',
    matkul: 'KesGlob',
    slug: 'kesglob',
    pageTitle: 'Materi Kesehatan Global',
    section: 'Reader Modul & Infografis Visual SVG',
    label: 'Materi KesGlob Visual',
    badge: 'Materi',
    to: '/quiziz/kesglob/materi',
    desc: 'Materi bacaan Kesehatan Global lengkap dengan diagram visual SVG (DALY, UHC/PHC, AMR/IPC, Bencana, Iklim).',
    keywords: 'materi kesglob kesehatan global svg daly qaly uhc phc amr ipc ppi',
  },

  // ── BAHASA INGGRIS ──
  {
    id: 'eng-agronursing',
    matkul: 'Bahasa Inggris',
    slug: 'bahasainggris',
    pageTitle: 'Bahasa Inggris',
    section: 'Tab Agronursing & Latihan Verb (35 UAS + 3×15 Drill)',
    label: 'Inggris · Tab Agronursing & Verb',
    badge: 'Tab Agronursing',
    to: '/quiziz/bahasainggris?tab=agronursing',
    desc: 'Berisi 35 Soal UAS Sulit Banget Agronursing (singkat setara) PLUS 3 latihan khusus 15 soal per latihan: Latihan Verb (V1/V2/V3/V-ing/Passive), Menyusun Kata, dan Memilih Kata.',
    keywords: 'bahasa inggris english verb kata kerja latihan verb 15 soal menyusun kata memilih kata susun kalimat pilih kata agronursing 35 soal sulit uas perawat',
  },
  {
    id: 'eng-ringkas',
    matkul: 'Bahasa Inggris',
    slug: 'bahasainggris',
    pageTitle: 'Bahasa Inggris',
    section: 'Tab Mengingat Sebelum Ujian (7 Pilar Grammar)',
    label: 'Inggris · Tab Ringkasan Mengingat',
    badge: 'Tab Ringkas',
    to: '/quiziz/bahasainggris?tab=ringkas',
    desc: 'Ringkasan multi-paragraf 7 pilar Grammar & Agronursing (Error Analysis, SVA, Tenses & Passive, Conditional & Subjunctive, Clauses, Agronursing Vocab, Word Order & Reading).',
    keywords: 'bahasa inggris english mengingat ringkasan rangkuman grammar tenses sva passive conditional subjunctive reading',
  },
  {
    id: 'eng-paket',
    matkul: 'Bahasa Inggris',
    slug: 'bahasainggris',
    pageTitle: 'Bahasa Inggris',
    section: 'Tab Paket Format Dosen & TM 1 Dasar',
    label: 'Inggris · Tab Paket Dosen',
    badge: 'Tab Paket',
    to: '/quiziz/bahasainggris?tab=paket',
    desc: 'Paket Format Dosen: 60 Soal Grammar Combos & Non-FKEP, 50 Soal Reading T/F/NG + Netiquette AACN + RTM 1–3, serta TM 1 Dasar (100 Belajar + 50 Latihan).',
    keywords: 'bahasa inggris paket dosen combos error analysis reading rtm netiquette aacn tm 1',
  },
  {
    id: 'eng-materi',
    matkul: 'Bahasa Inggris',
    slug: 'bahasainggris',
    pageTitle: 'Materi Bahasa Inggris',
    section: 'Reader Topik Grammar & Diagram SVG',
    label: 'Materi Grammar Inggris',
    badge: 'Materi',
    to: '/quiziz/bahasainggris/materi',
    desc: 'Materi grammar interaktif Bahasa Inggris Keperawatan (Tenses, Verb Forms, Modal, SVA, Conditional, Passive, Gerund/Infinitive, Relative Pronoun, Subjunctive, Comparative, Preposition).',
    keywords: 'materi bahasa inggris grammar tenses verb modal sva conditional passive gerund infinitive relative subjunctive',
  },

  // ── KDK ──
  {
    id: 'kdk-ringkas',
    matkul: 'KDK',
    slug: 'kdk',
    pageTitle: 'KDK · Konsep Dasar Keperawatan',
    section: 'Tab Mengingat Sebelum Ujian (Ringkasan & 35 Soal)',
    label: 'KDK · Tab Ringkasan Mengingat',
    badge: 'Tab Ringkas',
    to: '/quiziz/kdk?tab=ringkas',
    desc: 'Bacaan mengingat multi-paragraf TM 9–15 KDK (Berpikir Kritis, Diagnosa SDKI/PES, Perencanaan SLKI/SIKI, Implementasi/Dokumentasi, Evaluasi, Etika/Hukum, Advokasi/DNR) + 35 Soal Sulit.',
    keywords: 'kdk konsep dasar keperawatan mengingat ringkasan rangkuman sebelum ujian paragraf 35 soal sdki slki siki pes etika hukum dnr informed consent advokasi',
  },
  {
    id: 'kdk-uas',
    matkul: 'KDK',
    slug: 'kdk',
    pageTitle: 'KDK · Konsep Dasar Keperawatan',
    section: 'Tab Paket UAS (100 Soal UAS + 50 Soal HOTS)',
    label: 'KDK · Tab Paket UAS (100+50)',
    badge: 'Tab UAS',
    to: '/quiziz/kdk?tab=uas',
    desc: 'Paket UAS KDK TM 9–15: 100 Soal UAS + 50 Soal Latihan HOTS C4–C5 lengkap dengan diagram PPT dan bedah kasus LKM 1–4.',
    keywords: 'kdk uas 100 soal 50 hots lkm proses keperawatan caring etika',
  },
  {
    id: 'kdk-pertm',
    matkul: 'KDK',
    slug: 'kdk',
    pageTitle: 'KDK · Konsep Dasar Keperawatan',
    section: 'Tab Latihan Per-TM (14 TM × 30 Soal)',
    label: 'KDK · Tab Per-TM',
    badge: 'Tab Per-TM',
    to: '/quiziz/kdk?tab=pertm',
    desc: 'Latihan soal per pertemuan KDK (14 TM aktif × 30 soal = 420 soal).',
    keywords: 'kdk per tm 14 tm 30 soal latsol',
  },
  {
    id: 'kdk-materi',
    matkul: 'KDK',
    slug: 'kdk',
    pageTitle: 'Materi KDK',
    section: 'Reader Modul KDK per Bab',
    label: 'Materi KDK Lengkap',
    badge: 'Materi',
    to: '/quiziz/kdk/materi',
    desc: 'Materi bacaan Konsep Dasar Keperawatan (Caring Watson/Swanson, Etika & Moral, Kode Etik ICN/PPNI, Proses Keperawatan).',
    keywords: 'materi kdk caring watson swanson etika kode etik icn ppni',
  },

  // ── IBD ──
  {
    id: 'ibd-ringkas',
    matkul: 'IBD',
    slug: 'ibd',
    pageTitle: 'IBD · Ilmu Biomedik Dasar',
    section: 'Tab Mengingat Sebelum Ujian (Ringkasan & 35 Soal)',
    label: 'IBD · Tab Ringkasan Mengingat',
    badge: 'Tab Ringkas',
    to: '/quiziz/ibd?tab=ringkas',
    desc: 'Bacaan mengingat multi-paragraf TM 9–15 IBD (Pencernaan & Enzim, Nutrisi & Metabolisme, Reproduksi & Hormon, Cairan/Elektrolit/Asam-Basa AGD, Imunologi/Limfatik, Hemostasis/Koagulasi, Homeostasis Termoregulasi) + 35 Soal Sulit.',
    keywords: 'ibd biomedik mengingat ringkasan rangkuman sebelum ujian paragraf 35 soal agd asam basa cairan elektrolit pencernaan metabolisme reproduksi imun koagulasi',
  },
  {
    id: 'ibd-uas',
    matkul: 'IBD',
    slug: 'ibd',
    pageTitle: 'IBD · Ilmu Biomedik Dasar',
    section: 'Tab Paket UAS TM 9–15 (150 Belajar + 50 Simulasi)',
    label: 'IBD · Tab Paket UAS',
    badge: 'Tab UAS',
    to: '/quiziz/ibd?tab=uas',
    desc: 'Paket UAS IBD TM 9–15 (150 Soal Belajar + 50 Soal Simulasi 50 Menit) dengan pilihan mode visual 3D atau skema 2D.',
    keywords: 'ibd uas 150 soal 50 simulasi biomedik anatomi fisiologi',
  },
  {
    id: 'ibd-pertm',
    matkul: 'IBD',
    slug: 'ibd',
    pageTitle: 'IBD · Ilmu Biomedik Dasar',
    section: 'Tab Latsol Per-TM (14 TM × 30 Soal)',
    label: 'IBD · Tab Per-TM',
    badge: 'Tab Per-TM',
    to: '/quiziz/ibd?tab=pertm',
    desc: 'Latihan soal per pertemuan IBD (TM 1–7 UTS & TM 9–15 UAS, 30 soal per TM).',
    keywords: 'ibd per tm 30 soal anatomi fisiologi',
  },
  {
    id: 'ibd-praktikum-quiz',
    matkul: 'IBD',
    slug: 'ibd',
    pageTitle: 'IBD · Ilmu Biomedik Dasar',
    section: 'Tab Latsol Praktikum Mandiri (14 Modul × 20 Soal)',
    label: 'IBD · Tab Latsol Praktikum',
    badge: 'Tab Praktikum',
    to: '/quiziz/ibd?tab=praktikum',
    desc: '280 soal latihan praktikum mandiri IBD (14 modul terpisah dari UAS).',
    keywords: 'ibd latsol praktikum 14 modul 20 soal',
  },
  {
    id: 'ibd-materi',
    matkul: 'IBD',
    slug: 'ibd',
    pageTitle: 'Materi IBD',
    section: 'Reader Modul Sistem Organ & Biomolekul',
    label: 'Materi IBD Lengkap',
    badge: 'Materi',
    to: '/quiziz/ibd/materi',
    desc: 'Materi bacaan Ilmu Biomedik Dasar lengkap per sistem organ (kardiovaskular, pernapasan, persarafan, perkemihan, endokrin, cairan & elektrolit, dll.).',
    keywords: 'materi ibd biomedik anatomi fisiologi jantung paru saraf ginjal endokrin cairan',
  },
  {
    id: 'ibd-praktikum-materi',
    matkul: 'IBD',
    slug: 'ibd',
    pageTitle: 'Modul Praktikum IBD',
    section: 'Reader Panduan Praktikum IBD',
    label: 'Modul Praktikum IBD',
    badge: 'Praktikum',
    to: '/quiziz/ibd/praktikum',
    desc: 'Bacaan panduan praktikum laboratorium Ilmu Biomedik Dasar.',
    keywords: 'praktikum ibd modul lab biomedik',
  },

  // ── ANATOMY LAB 3D ──
  {
    id: 'anatomy-hub',
    matkul: 'Anatomy Lab',
    slug: 'ibd',
    pageTitle: 'Anatomy Lab 3D',
    section: 'Hub 11 Sistem Organ 3D Interaktif',
    label: 'Anatomy Lab 3D',
    badge: '3D Lab',
    to: '/anatomy-lab',
    desc: 'Belajar anatomi 3D per-organ, fisiologi dinamis, biologi sel, dan struktur tubuh manusia.',
    keywords: 'anatomy lab 3d anatomi organ tubuh manusia model 3d',
  },
  {
    id: 'anatomy-flashcard',
    matkul: 'Anatomy Lab',
    slug: 'ibd',
    pageTitle: 'Anatomy Lab 3D',
    section: 'Halaman Flashcard & Kamus Latin',
    label: 'Flashcard Anatomi',
    badge: 'Flashcard',
    to: '/anatomy-lab/flashcard',
    desc: 'Kartu hafalan cepat istilah anatomi & organ tubuh.',
    keywords: 'flashcard anatomi hafalan organ istilah latin kamus',
  },
  {
    id: 'anatomy-kamus',
    matkul: 'Anatomy Lab',
    slug: 'ibd',
    pageTitle: 'Anatomy Lab 3D',
    section: 'Halaman Kamus Istilah Anatomi',
    label: 'Kamus Anatomi',
    badge: 'Kamus',
    to: '/anatomy-lab/kamus',
    desc: 'Kamus istilah anatomi Latin-Indonesia untuk mahasiswa keperawatan.',
    keywords: 'kamus anatomi istilah latin arti kata',
  },
  {
    id: 'anatomy-latihan',
    matkul: 'Anatomy Lab',
    slug: 'ibd',
    pageTitle: 'Anatomy Lab 3D',
    section: 'Latihan Identifikasi & Ujian 3D',
    label: 'Latihan Tebak Organ 3D',
    badge: 'Latihan 3D',
    to: '/anatomy-lab/latihan',
    desc: 'Latihan tebak dan identifikasi struktur organ pada model 3D interaktif.',
    keywords: 'tebak organ 3d identifikasi anatomi latihan ujian',
  },
];

// Kata kunci intent navigasi agar pertanyaan seperti "di mana...", "halaman apa...", "bagian mana..." langsung memicu saran halaman kuat
const NAV_INTENT_RE = /\b(di\s*mana|dimana|mana\s+sih|halaman|bagian|tab|menu|link|buka|letak|posisi|cara\s+lihat|cara\s+cek|carinya|tempat|fitur|akses)\b/i;

/**
 * Cari halaman dan bagian/tab aplikasi yang paling relevan untuk pertanyaan pengguna.
 */
export function searchSitePages(query, { activeSlug = '', mentionedSlugs = new Set(), limit = 3 } = {}) {
  const qNorm = normPage(query);
  const tokens = pageTokens(query);
  const hasNavIntent = NAV_INTENT_RE.test(qNorm);

  const scored = SITE_PAGES.map((p) => {
    const titleNorm = normPage(`${p.matkul} ${p.pageTitle} ${p.section} ${p.label}`);
    const blobNorm = normPage(`${p.matkul} ${p.pageTitle} ${p.section} ${p.label} ${p.desc} ${p.keywords}`);
    let score = 0;

    for (const tok of tokens) {
      if (titleNorm.includes(tok)) {
        score += tok.length >= 5 ? 9 : 6;
      } else if (blobNorm.includes(tok)) {
        score += tok.length >= 5 ? 5 : 3;
      }
    }

    for (let i = 0; i < tokens.length - 1; i += 1) {
      const bigram = `${tokens[i]} ${tokens[i + 1]}`;
      if (titleNorm.includes(bigram)) score += 11;
      else if (blobNorm.includes(bigram)) score += 6;
    }

    if (p.slug && mentionedSlugs.has(p.slug)) {
      score += 8;
    } else if (p.slug && activeSlug && p.slug === activeSlug && mentionedSlugs.size === 0) {
      score += 2;
    }

    // Jika pertanyaan jelas bertanya "di mana / bagian mana", boost halaman ringkasan/tab spesifik yang cocok
    if (hasNavIntent && score > 0) score += 3;

    return { page: p, score };
  })
    .filter((item) => item.score >= (hasNavIntent ? 5 : 7))
    .sort((a, b) => b.score - a.score);

  const topPages = scored.slice(0, limit).map(({ page }) => ({
    label: page.label,
    matkul: page.matkul,
    badge: page.badge,
    section: page.section,
    to: page.to,
    desc: page.desc,
    kind: 'page',
  }));

  // Susun ringkasan <halaman_app> untuk AI: halaman paling relevan di atas + ringkasan peta utama
  const lines = [];
  if (topPages.length > 0) {
    lines.push('HALAMAN & BAGIAN PALING RELEVAN DENGAN PERTANYAAN:');
    for (const p of topPages) {
      lines.push(`- ${p.matkul} → Halaman "${p.label}" (${p.to}) · Bagian: ${p.section} — ${p.desc}`);
    }
  }
  lines.push(
    'PETA RINGKAS FITUR WEBSITE (gunakan hanya rute & bagian nyata ini):',
    '- Beranda (/quiziz): Pintu utama, Pengumuman UAS, Kartu Streak Api Harian.',
    '- Pusat UAS (/quizizuas): Jadwal & Countdown Sesi 1/2, tombol sembunyi countdown, Brankas Nilai & Rapot.',
    '- Profil (/quiziz/profil): Foto Google, Koleksi Border Avatar (7 hari & 10 hari api streak + Admin), Edit Nama/Kelas.',
    '- Riwayat & Refleksi (/quiziz/riwayat): Daftar latsol selesai, filter matkul, daftar soal salah + jawaban vs kunci benar.',
    '- Komdas (/quizizuas/komdas): tab Mengingat (?tab=ringkas + 35 soal), tab Paket UAS (?tab=uas: 60 Kisi + 150 + 50), tab Per-TM (?tab=pertm), OSCE (/quizizuas/osce), Materi (/quiziz/komdas/materi), Praktikum (/quiziz/komdas/praktikum).',
    '- FTK (/quizizuas/ftk): tab Ringkasan Mengingat Per-Tokoh (?tab=ringkas + 35 soal), tab Paket UAS (?tab=uas: 50 Sulit Baru + 150 + 50), tab Per-BAB (?tab=pertm), Materi (/quiziz/ftk/materi).',
    '- KesGlob (/quiziz/kesglob): tab Mengingat (?tab=ringkas + 35 soal), tab Paket UAS (?tab=uas: 150 + 50), tab Per-TM (?tab=pertm), Materi Visual (/quiziz/kesglob/materi).',
    '- Bahasa Inggris (/quiziz/bahasainggris): tab Agronursing (?tab=agronursing: 35 Sulit + Latihan Verb 15, Menyusun Kata 15, Memilih Kata 15), tab Mengingat (?tab=ringkas), tab Paket Dosen (?tab=paket), Materi Grammar (/quiziz/bahasainggris/materi).',
    '- KDK (/quiziz/kdk): tab Mengingat (?tab=ringkas + 35 soal), tab Paket UAS (?tab=uas: 100 + 50 HOTS), tab Per-TM (?tab=pertm), Materi (/quiziz/kdk/materi).',
    '- IBD (/quiziz/ibd): tab Mengingat (?tab=ringkas + 35 soal), tab Paket UAS (?tab=uas: 150 + 50), tab Per-TM (?tab=pertm), tab Praktikum (?tab=praktikum), Materi (/quiziz/ibd/materi), Praktikum (/quiziz/ibd/praktikum).',
    '- Anatomy Lab 3D (/anatomy-lab): Model 3D 11 sistem organ, Kamus (/anatomy-lab/kamus), Flashcard (/anatomy-lab/flashcard), Latihan Tebak Organ (/anatomy-lab/latihan).',
    '- Prodi Gizi Klinik (/quiziz/gizi-klinik): Ilmu Gizi (/quiziz/gizi-klinik/ilmu-gizi · Air & Mineral Mikro, TKPI/DKBM/DBMP/%BDD, PGS, Label Pangan BPOM, Malnutrisi) & ANFIS (/quiziz/anfis · 7 bagian). Catatan: modul bacaan teks Gizi Klinik belum tersedia/masih tahap penyusunan.',
    '- Tanya Pico AI (/quiziz/ai): Halaman tanya jawab penuh khusus Keperawatan & Gizi Klinik dengan mode fokus topik & riwayat chat.'
  );

  return {
    pages: topPages,
    pagesText: lines.join('\n'),
    hasNavIntent,
  };
}
