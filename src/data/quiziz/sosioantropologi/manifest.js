// Manifest 5 dek PPT Sosioantropologi Gizi (Prodi Gizi Klinik) — 92 slide total.

function buildSlides(folder, titles) {
  return titles.map((title, idx) => {
    const num = idx + 1;
    const padded = String(num).padStart(2, '0');
    return {
      slide: num,
      title,
      src: `/assets/sosioantropologi/${folder}/slide_${padded}.jpg`,
    };
  });
}

export const SOSIO_DECKS = [
  {
    id: 'tabu',
    code: 'M1',
    title: 'Tabu Makanan & Aspek Gizi',
    shortTitle: 'Food Taboo & Gizi',
    lecturer: 'Surya Dewi Puspita, S.ST., M.Kes',
    accent: '#9a3412',
    summary:
      'Konsep tabu makanan, sejarah lintas peradaban, klasifikasi 6 jenis tabu, dampak positif-negatif terhadap gizi, kelompok rentan, serta studi kasus Indonesia dan dunia.',
    slides: buildSlides('tabu', [
      'Sampul — Tabu Makanan & Aspek Gizi',
      'Pengertian Tabu & Tabu Makanan',
      'Sejarah & Asal Usul Tabu Makanan (Harris, 1985)',
      'Tabu Makanan di Berbagai Peradaban Kuno',
      'Klasifikasi 6 Jenis Tabu Makanan',
      'Dampak Positif Tabu Makanan terhadap Gizi',
      'Dampak Negatif Tabu Makanan terhadap Gizi',
      'Kelompok Rentan Terdampak Tabu Makanan',
      'Tabu Makanan di Indonesia (Jawa, Bali, Minangkabau, Bugis-Makassar)',
      'Tabu Makanan di Indonesia (Papua, Lombok/Sasak, NTT)',
      'Tabu Makanan di Dunia (India, Yahudi, Islam)',
      'Tabu Makanan di Dunia (China, Afrika Timur/Masai, Jepang Edo)',
      'Analisis Aspek Gizi & Strategi Pendekatan Budaya',
      'Diskusi & Refleksi Kasus Tabu Makanan',
      'Penutup & Referensi Materi Tabu Makanan',
    ]),
  },
  {
    id: 'nilai',
    code: 'M2',
    title: 'Nilai Sosial Pangan dan Makanan',
    shortTitle: 'Nilai Sosial Pangan',
    lecturer: 'Tim Dosen Sosioantropologi Gizi',
    accent: '#1d4ed8',
    summary:
      'Tiga fase evolusi pola hidangan manusia, pengaruh kewenangan & panutan, faktor sosial rumah tangga, serta enam fungsi sosial makanan menurut Almatsier (2002).',
    slides: buildSlides('nilai', [
      'Sampul — Nilai Sosial Pangan dan Makanan',
      'Konsep Nilai Sosial Pangan dalam Masyarakat',
      'Fase 1 — Fase Ekstraksi (Berburu, Memetik, Meramu)',
      'Fase 2 & 3 — Rehabilitasi/Regenerasi & Produksi Teknokimia',
      'Pengaruh Sosial: Kewibawaan, Kewenangan & Kekuasaan',
      'Struktur Kewenangan Pangan dalam Keluarga',
      'Pengaruh Pendapat Tokoh Tidak Resmi',
      'Pengaruh Panutan & Kelompok Sebaya (Kelompok Referensi)',
      'Faktor Sosial Rumah Tangga: Strata & Pendidikan Ibu',
      'Faktor Sosial Rumah Tangga: Jumlah Anggota & Status Pekerjaan',
      'Faktor Sosial Rumah Tangga: Pendapatan & Keragaman Pangan',
      'Fungsi Sosial Makanan (Almatsier, 2002) — Pengantar',
      'Fungsi 1 — Gastronomic Function (Kenikmatan & Preferensi)',
      'Fungsi 2 — Makanan sebagai Arti & Identitas Budaya',
      'Fungsi 3 — Fungsi Religi dan Magis (Padi, Sagu, Singkong, Jagung)',
      'Fungsi 3 (Lanjutan) — Simbolisme Makanan dalam Upacara',
      'Fungsi 4 — Fungsi Komunikasi ("Say It With Foods" & Hospitality)',
      'Fungsi 4 (Lanjutan) — Komunikasi Sosial & Makanan Nadzar',
      'Fungsi 5 — Pernyataan Status Sosial (Makanan Berprestise)',
      'Fungsi 6 — Simbol Kekuasaan dan Kekuatan',
    ]),
  },
  {
    id: 'teknologi',
    code: 'M3',
    title: 'Perkembangan Teknologi dalam Pangan dan Gizi',
    shortTitle: 'Teknologi & Budaya Pangan',
    lecturer: 'Dessya Putri Ayu, S.KM., M.Kes',
    accent: '#0f766e',
    summary:
      'Evolusi 4 tahap sistem pangan, transformasi praktik budaya makan, globalisasi, digital divide, keberlanjutan lingkungan, inovasi pangan lokal (mocaf, tepung ikan), dan peran ahli gizi.',
    slides: buildSlides('teknologi', [
      'Sampul — Perkembangan Teknologi dalam Pangan dan Gizi',
      'Capaian & Gambaran Umum Perkuliahan',
      'Konsep Dasar: Teknologi Pangan, Budaya Pangan & Perspektif Sosioantropologi',
      'Evolusi Sistem Pangan: Produksi hingga Pengolahan',
      'Evolusi Sistem Pangan: Distribusi hingga Konsumsi',
      'Dari Rantai Pangan Lokal menuju Rantai Pangan Global',
      'Perubahan Kerja Pangan: Petani, Produsen, Pedagang & Konsumen',
      'Transformasi 4 Praktik Budaya Makan (Memasak, Makan Bersama, Penyimpanan, Pengetahuan)',
      'Teknologi Pangan, Identitas Kuliner & Globalisasi',
      'Media Digital, Food Influencer, Promosi & Literasi Kritis',
      'Empat Kondisi Penentu Pilihan Makan dalam Masyarakat',
      'Ketimpangan Akses & Digital Divide dalam Sistem Pangan',
      'Teknologi Pangan, Lingkungan & Keberlanjutan (Food Waste & Rantai Dingin)',
      'Adaptasi & Inovasi Pangan Lokal (Mocaf, Tepung Ikan, Tempe, Pisang)',
      'Risiko Komersialisasi & 4 Faktor Penerimaan Inovasi Pangan',
      'Studi Contoh: Pengembangan & Evaluasi Tepung Ikan',
      'Implikasi Gizi: Peluang vs Risiko Teknologi Pangan',
      'Empat Peran Strategis Ahli Gizi di Era Teknologi Pangan',
      'Studi Kasus 1 — Layanan Pesan Antar (Food Delivery) pada Keluarga',
      'Studi Kasus 2 — Modernisasi & Inovasi Pangan Lokal',
      'Studi Kasus 3 — Tren Diet, Media Sosial & Komunikasi Gizi',
      'Kerangka 5 Langkah Analisis Sosioantropologi Teknologi Pangan',
      'Sintesis Hubungan Teknologi, Budaya & Status Gizi',
      'Diskusi Kelompok & Aplikasi Lapangan',
      'Rangkuman Kunci Perkuliahan',
      'Daftar Referensi Utama (Mintz & Du Bois, Counihan, FAO, Nestle)',
    ]),
  },
  {
    id: 'keluarga',
    code: 'M4',
    title: 'Peranan Keluarga dalam Pembinaan Kebiasaan Makan',
    shortTitle: 'Peran Keluarga & Makan',
    lecturer: 'Dessya Putri Ayu, S.KM., M.Kes',
    accent: '#b45309',
    summary:
      'Keluarga sebagai agen sosialisasi gizi, 7 aspek & 5 tahap pembentukan kebiasaan makan, responsive feeding, tantangan keluarga modern, studi kasus anak 5 tahun, dan aplikasi pelayanan gizi.',
    slides: buildSlides('keluarga', [
      'Sampul — Peranan Keluarga dalam Pembinaan Kebiasaan Makan',
      'Mengapa Keluarga Menjadi Lingkungan Sosial Pertama dalam Makan',
      'Konsep Kebiasaan Makan & 7 Aspek Kebiasaan Makan',
      'Keluarga sebagai Agen Sosialisasi Gizi (5 Mekanisme)',
      'Enam Peranan Keluarga dalam Pembinaan Kebiasaan Makan',
      'Enam Faktor yang Mempengaruhi Kebiasaan Makan Keluarga',
      'Pola Makan Tradisional Keluarga Indonesia',
      'Dinamika Transisi Pola Makan & Risiko Beban Ganda Gizi',
      'Proses Pembentukan Kebiasaan Makan (5 Tahap & Faktor Kunci)',
      'Perubahan & Tantangan Kebiasaan Makan Keluarga Modern',
      'Strategi Penguatan Kebiasaan Makan Sehat di Tingkat Keluarga',
      'Responsive Feeding: 5 Prinsip & Praktik di Rumah',
      'Studi Kasus: Anak Perempuan Usia 5 Tahun & Intervensi Keluarga',
      'Aplikasi Sosioantropologi Gizi dalam Pelayanan Gizi (5 Langkah)',
    ]),
  },
  {
    id: 'materi5',
    code: 'M5',
    title: 'Teknologi Pangan & Transformasi Perilaku Konsumsi',
    shortTitle: 'Perilaku Konsumsi & Gizi Budaya',
    lecturer: 'Dessya Putri Ayu, S.KM., M.Kes',
    accent: '#6d28d9',
    summary:
      'Ruang lingkup sosioantropologi gizi, pangan sebagai produk budaya, determinan psikologis & literasi gizi, modernisasi & media sosial, gizi budaya Indonesia, dan model perilaku konsumsi.',
    slides: buildSlides('materi5', [
      'Sampul — Teknologi Pangan & Transformasi Perilaku Konsumsi Masyarakat',
      'Capaian Pembelajaran Mata Kuliah',
      'Mengapa Calon Ahli Gizi Perlu Mempelajari Sosioantropologi Gizi',
      'Pengertian, Fokus Kajian & 5 Ruang Lingkup Sosioantropologi Gizi',
      'Pangan sebagai Produk Budaya (Tumpeng, Papeda, Rendang)',
      'Enam Faktor Sosioantropologi yang Mempengaruhi Perilaku Konsumsi',
      'Hubungan Budaya dengan Kebiasaan Makan',
      'Pengaruh Sosial dalam Perilaku Konsumsi Pangan',
      'Pengaruh Budaya terhadap Pemilihan & Pantangan Makanan',
      'Pengaruh Psikologis dalam Perilaku Konsumsi Pangan',
      'Pengetahuan & 4 Komponen Literasi Gizi',
      'Pengaruh Lingkungan & Ketersediaan Pangan (4 Faktor Lingkungan)',
      'Modernisasi & Globalisasi Pangan terhadap Pola Konsumsi',
      'Media Sosial, Iklan & Tren Makanan (Dampak Positif & Negatif)',
      'Gizi Budaya & Contoh Praktik Gizi Budaya di Indonesia',
      'Model Perilaku Konsumsi Pangan (Faktor Internal & Eksternal)',
      'Implikasi & 4 Strategi Perbaikan Perilaku Konsumsi Pangan',
    ]),
  },
];

export const SOSIO_DECK_BY_ID = Object.fromEntries(SOSIO_DECKS.map((d) => [d.id, d]));

export const SOSIO_TOTAL_SLIDES = SOSIO_DECKS.reduce((sum, d) => sum + d.slides.length, 0);

export function slideRef(deckId, slideNum, mode = 'reference') {
  const deck = SOSIO_DECK_BY_ID[deckId];
  const entry = deck?.slides.find((s) => s.slide === slideNum);
  if (!deck || !entry) return null;
  return {
    deckId,
    deckTitle: deck.title,
    deckCode: deck.code,
    slide: slideNum,
    title: entry.title,
    src: entry.src,
    mode, // 'stimulus' (shown with question) | 'reference' (expandable / shown in review)
  };
}
