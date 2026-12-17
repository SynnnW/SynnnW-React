// src/data/quiziz/ilmuKomunikasi/belajarPart2.js
// 35 Soal Belajar Bagian 2 (Ilmu Komunikasi · Prodi Gizi Klinik):
// - PPT 4: Personal Branding (ilkom-b-036 .. ilkom-b-046) — 11 soal
// - PPT 5: Strategi Belajar Efektif & Lifelong Learning (ilkom-b-047 .. ilkom-b-058) — 12 soal
// - PPT 6: Peran Komunikasi Organisasi (ilkom-b-059 .. ilkom-b-070) — 12 soal
// Kunci seimbang tepat: 7×A, 7×B, 7×C, 7×D, 7×E (gabungan Part 1 + Part 2 = tepat 14× setiap huruf A–E)

export const ILKOM_BELAJAR_PART_2 = [
  // ===================== PPT 4: PERSONAL BRANDING (11 SOAL) =====================
  {
    id: 'ilkom-b-036',
    deckId: 'branding',
    topic: 'Personal Branding',
    slideRef: 'PPT 4 · Slide 2–5',
    bloom: 'C3',
    question:
      'Dalam studi kasus teori kredibilitas Najwa Shihab, sikapnya yang aktif membahas isu kemanusiaan, membuka webinar literasi media, serta bertanya untuk menggali kebenaran bukan menjatuhkan narasumber mencerminkan dimensi kredibilitas yang mana?',
    options: [
      'Goodwill (niat baik)',
      'Expertise (keahlian)',
      'Trustworthiness (kejujuran)',
      'Authority (kewenangan)',
      'Charisma (daya tarik)',
    ],
    correct: 0,
    explanation:
      'Teori kredibilitas terdiri atas tiga pilar: Expertise (kompetensi/pendidikan/analitis), Trustworthiness (jujur, transparan, netral tanpa agenda pribadi), dan Goodwill (niat baik, empati, kepedulian publik, serta bertanya untuk menggali kebenaran bukan menjatuhkan).',
    optionExplanations: [
      'Benar: kepedulian pada isu kemanusiaan, literasi media, dan niat menggali kebenaran tanpa menjatuhkan adalah ciri Goodwill.',
      'Keliru: Expertise ditunjukkan lewat latar belakang pendidikan hukum, pengalaman jurnalis senior, dan bahasa analitis berbasis data.',
      'Keliru: Trustworthiness ditunjukkan lewat netralitas tanpa agenda politik pribadi, track record bersih, dan kutipan sumber kredibel.',
      'Keliru: Authority bukan salah satu dari tiga pilar utama teori kredibilitas pada slide materi.',
      'Keliru: Charisma bukan nama dimensi dalam tiga pilar teori kredibilitas yang dibahas.',
    ],
  },
  {
    id: 'ilkom-b-037',
    deckId: 'branding',
    topic: 'Personal Branding',
    slideRef: 'PPT 4 · Slide 6–7',
    bloom: 'C2',
    question:
      'Secara konseptual, bagaimana definisi Personal Branding dirumuskan dalam materi perkuliahan Ilmu Komunikasi bagi mahasiswa gizi?',
    options: [
      'Upaya menyusun profil media sosial yang mewah agar memperoleh jumlah pengikut setinggi mungkin dalam waktu singkat.',
      'Teknik promosi berbayar untuk mengiklankan jasa konsultasi diet pribadi sejak semester awal perkuliahan di kampus.',
      'Strategi menutupi kelemahan akademik di depan dosen dan pasien melalui penampilan formal yang serba seragam setiap hari.',
      'Komunikasi strategis untuk menampilkan citra diri secara konsisten, terstruktur, dan sesuai tujuan (goal-oriented).',
      'Proses meniru gaya bicara tokoh publik terkenal agar mahasiswa lebih mudah diterima oleh berbagai kalangan masyarakat.',
    ],
    correct: 3,
    explanation:
      'Personal branding adalah komunikasi strategis untuk menampilkan citra diri secara konsisten, terstruktur, dan sesuai tujuan (goal-oriented)—yakni cara mengelola pesan tentang diri sendiri secara sadar dan profesional.',
    optionExplanations: [
      'Keliru: personal branding bukan sekadar mengejar popularitas atau tampilan mewah di media sosial.',
      'Keliru: personal branding mencakup karakter, etika, dan komunikasi menyeluruh, bukan iklan berbayar.',
      'Keliru: menutupi kelemahan secara buatan lebih dekat pada pencitraan, bukan personal branding autentik.',
      'Benar: tiga kata kunci definisi personal branding di slide adalah konsisten, terstruktur, dan sesuai tujuan (goal-oriented).',
      'Keliru: meniru atau berpura-pura menjadi orang lain justru termasuk kesalahan mahasiswa dalam personal branding.',
    ],
  },
  {
    id: 'ilkom-b-038',
    deckId: 'branding',
    topic: 'Personal Branding',
    slideRef: 'PPT 4 · Slide 8',
    bloom: 'C3',
    question:
      'Saat kegiatan posyandu, seorang mahasiswa gizi menghadapi ibu balita yang bertanya berulang kali dengan nada cemas. Penerapan unsur "Sikap & Etika" dalam personal branding yang paling tepat ditunjukkan dengan tindakan mana?',
    options: [
      'Menegur langsung pola asuh sang ibu agar segera menyadari kekeliruan pemberian makanan pendamping ASI.',
      'Mendengarkan keluhan dengan sabar terlebih dahulu tanpa menyalahkan pola asuh sebelum memberikan solusi gizi.',
      'Menggunakan istilah medis lengkap agar sang ibu percaya bahwa mahasiswa menguasai ilmu gizi klinik.',
      'Mengakhiri percakapan secara singkat dan menyerahkan brosur cetak supaya antrean timbangan berjalan lebih cepat.',
      'Meminta kader posyandu mengambil alih penjelasan karena mahasiswa belum memiliki pengalaman praktik klinis penuh.',
    ],
    correct: 1,
    explanation:
      'Pada unsur Sikap & Etika dalam personal branding mahasiswa gizi, contoh praktiknya adalah sabar saat ibu balita banyak bertanya, tidak menyalahkan pola asuh, dan mendengarkan terlebih dahulu sebelum menawarkan solusi.',
    optionExplanations: [
      'Keliru: menyalahkan pola asuh ibu justru merusak empati dan citra profesional calon tenaga gizi.',
      'Benar: bersikap sabar, tidak menyalahkan pola asuh, dan mendengarkan sebelum memberi solusi adalah contoh langsung di slide.',
      'Keliru: pada unsur Cara Bicara, mahasiswa justru dianjurkan berbahasa sederhana dan menghindari istilah medis rumit.',
      'Keliru: memutus interaksi tanpa mendengar keluhan tidak mencerminkan etika dan empati pelayanan gizi.',
      'Keliru: menghindar dari pertanyaan masyarakat tidak melatih kompetensi komunikasi edukasi gizi.',
    ],
  },
  {
    id: 'ilkom-b-039',
    deckId: 'branding',
    topic: 'Personal Branding',
    slideRef: 'PPT 4 · Slide 9',
    bloom: 'C2',
    question:
      'Dalam lima nilai inti (core values) personal branding, nilai yang ditandai oleh sikap terbuka terhadap ilmu baru serta memandang kesalahan sebagai peluang berkembang disebut apa?',
    options: [
      'Integritas profesional',
      'Empati interpersonal',
      'Profesionalisme kerja',
      'Tanggung jawab moral',
      'Growth mindset belajar',
    ],
    correct: 4,
    explanation:
      'Lima core values personal branding meliputi: Integritas (jujur & konsisten ucapan-tindakan), Empati (memahami perasaan/kebutuhan), Profesionalisme (disiplin, sopan, ikut standar), Tanggung Jawab (tepat waktu & terima konsekuensi), dan Keinginan Belajar / Growth Mindset (terbuka ilmu baru & lihat kesalahan sbg peluang berkembang).',
    optionExplanations: [
      'Keliru: integritas menekankan kejujuran, keselarasan ucapan dengan tindakan, serta kepatuhan etika.',
      'Keliru: empati berfokus pada kemampuan memahami perasaan, kebutuhan, dan kondisi orang lain.',
      'Keliru: profesionalisme menekankan disiplin, kompetensi, standar kerja, dan menjaga batasan.',
      'Keliru: tanggung jawab menekankan penyelesaian tugas tepat waktu, komitmen, dan siap menerima konsekuensi.',
      'Benar: keinginan belajar (growth mindset) ditandai keterbukaan pada ilmu baru dan menjadikan kesalahan peluang berkembang.',
    ],
  },
  {
    id: 'ilkom-b-040',
    deckId: 'branding',
    topic: 'Personal Branding',
    slideRef: 'PPT 4 · Slide 10',
    bloom: 'C2',
    question:
      'Saat membangun personal branding, mahasiswa perlu menyelaraskan elemen verbal dan nonverbal. Manakah kelompok perilaku yang seluruhnya termasuk elemen NONVERBAL pada materi perkuliahan?',
    options: [
      'Intonasi jelas, pilihan kata sederhana, tidak memotong',
      'Pilihan kata berbasis bukti, sopan, dan ikut aturan diskusi',
      'Postur tubuh tegak, kontak mata ramah, berpakaian rapi',
      'Cara bicara ringkas, ekspresi ramah, dan aktif menyimak',
      'Menghargai lawan bicara, tidak menghakimi, gestur terbuka',
    ],
    correct: 2,
    explanation:
      'Elemen nonverbal personal branding mencakup: (1) postur tubuh & gestur (tegak dan terkontrol), (2) kontak mata & ekspresi wajah (cukup dan ramah), serta (3) cara berpakaian profesional (rapi dan sesuai konteks).',
    optionExplanations: [
      'Keliru: intonasi, pilihan kata sederhana, dan etika tidak memotong pembicaraan termasuk elemen verbal.',
      'Keliru: pilihan kata berbasis bukti dan mengikuti aturan diskusi merupakan bagian dari elemen verbal.',
      'Benar: postur tegak, kontak mata serta ekspresi ramah, dan pakaian rapi seluruhnya adalah elemen nonverbal.',
      'Keliru: cara bicara ringkas termasuk elemen verbal, sehingga kelompok ini tidak seluruhnya nonverbal.',
      'Keliru: tidak menghakimi dalam pilihan kata tergolong elemen verbal.',
    ],
  },
  {
    id: 'ilkom-b-041',
    deckId: 'branding',
    topic: 'Personal Branding',
    slideRef: 'PPT 4 · Slide 11–12',
    bloom: 'C2',
    question:
      'Mahasiswa gizi yang dikenal supel, mudah akrab dengan lintas profesi kesehatan, serta aktif membangun jaringan kolaborasi program masyarakat paling sesuai dengan tipe personal branding apa?',
    options: [
      'The Connector',
      'The Style Brand',
      'The Expert',
      'The Creator',
      'The Leader',
    ],
    correct: 0,
    explanation:
      'The Connector adalah tipe personal branding bagi pribadi yang supel, pandai menjalin relasi, dan aktif membangun jaringan maupun kolaborasi lintas sektor.',
    optionExplanations: [
      'Benar: The Connector berfokus pada kekuatan membangun relasi, jejaring, dan kolaborasi lintas pihak.',
      'Keliru: The Style Brand menonjolkan ciri khas gaya penampilan dan estetika visual.',
      'Keliru: The Expert menonjolkan kedalaman kepakaran ilmiah seperti ahli gizi, peneliti, dosen, atau konsultan.',
      'Keliru: The Creator menonjolkan produksi karya kreatif seperti konten nutrisi atau food photography.',
      'Keliru: The Leader menonjolkan kepemimpinan formal seperti ketua organisasi atau koordinator kegiatan.',
    ],
  },
  {
    id: 'ilkom-b-042',
    deckId: 'branding',
    topic: 'Personal Branding',
    slideRef: 'PPT 4 · Slide 12–13',
    bloom: 'C3',
    question:
      'Seorang mahasiswa gizi dikenal sangat suka terjun ke desa terpencil, gemar menghadapi tantangan lapangan baru, dan sering merancang solusi inovatif untuk mengatasi keterbatasan bahan pangan lokal. Tipe personal branding yang paling menggambarkan dirinya adalah apa?',
    options: [
      'The Performer',
      'The Optimist',
      'The Style Brand',
      'The Service Brand',
      'The Adventurer',
    ],
    correct: 4,
    explanation:
      'The Adventurer menggambarkan pribadi problem solver yang menyukai tantangan, inovatif, dan aktif berkegiatan di lapangan.',
    optionExplanations: [
      'Keliru: The Performer berciri ekspresif dan unggul dalam public speaking atau membawakan acara (MC).',
      'Keliru: The Optimist dikenal sebagai motivator yang menularkan energi dan semangat positif.',
      'Keliru: The Style Brand berfokus pada gaya busana atau estetika penampilan yang khas.',
      'Keliru: The Service Brand (helper) menonjol dalam pelayanan berempati tinggi membantu pasien, kader, dan teman.',
      'Benar: suka tantangan lapangan, inovatif, dan problem solver merupakan karakteristik The Adventurer.',
    ],
  },
  {
    id: 'ilkom-b-043',
    deckId: 'branding',
    topic: 'Personal Branding',
    slideRef: 'PPT 4 · Slide 14',
    bloom: 'C2',
    question:
      'Dari sembilan jenis personal branding yang ada, materi perkuliahan merekomendasikan empat tipe utama yang paling relevan bagi mahasiswa gizi. Manakah kombinasi empat tipe rekomendasi tersebut?',
    options: [
      'The Leader, The Style Brand, The Optimist, The Performer',
      'The Expert, The Service Brand, The Connector, The Creator',
      'The Expert, The Adventurer, The Performer, The Style Brand',
      'The Creator, The Leader, The Optimist, The Adventurer',
      'The Service Brand, The Leader, The Performer, The Connector',
    ],
    correct: 1,
    explanation:
      'Empat jenis personal branding yang direkomendasikan khusus untuk mahasiswa gizi adalah: The Expert (edukator gizi), The Service Brand (berhubungan erat dengan masyarakat), The Connector (kolaborasi lintas sektor), dan The Creator (edukasi gizi di media sosial).',
    optionExplanations: [
      'Keliru: keempat tipe ini tidak termasuk daftar empat rekomendasi utama untuk mahasiswa gizi di slide.',
      'Benar: Expert, Service Brand, Connector, dan Creator adalah tepat empat tipe yang direkomendasikan bagi mahasiswa gizi.',
      'Keliru: The Adventurer, The Performer, dan The Style Brand bukan bagian dari empat rekomendasi khusus tersebut.',
      'Keliru: The Leader, The Optimist, dan The Adventurer tidak tercantum dalam paket empat rekomendasi mahasiswa gizi.',
      'Keliru: The Leader dan The Performer menggantikan The Expert dan The Creator yang seharusnya direkomendasikan.',
    ],
  },
  {
    id: 'ilkom-b-044',
    deckId: 'branding',
    topic: 'Personal Branding',
    slideRef: 'PPT 4 · Slide 14',
    bloom: 'C3',
    question:
      'Berdasarkan lima proses membangun personal branding yang terstruktur, tahapan yang tepat dilakukan secara berurutan dari langkah pertama hingga kelima adalah yang mana?',
    options: [
      'Bangun jejak digital, buat portofolio, kenali kelebihan diri, tentukan citra, lalu konsisten dalam komunikasi.',
      'Tentukan citra populer, unggah konten harian, kenali nilai pribadi, ikuti pelatihan, lalu perbaiki sikap lapangan.',
      'Bangun portofolio sertifikat, publikasikan di media sosial, kenali diri, pilih gaya bicara, lalu evaluasi audiens.',
      'Kenali diri, tentukan citra, bangun portofolio, konsisten perilaku komunikasi, lalu bangun jejak digital.',
      'Konsisten komunikasi, jaga jejak digital, tentukan citra unik, bangun portofolio karya, lalu kenali nilai pribadi.',
    ],
    correct: 3,
    explanation:
      'Lima proses membangun personal branding secara berurutan: (1) Kenali diri (kelebihan, nilai, karakter), (2) Tentukan citra yang ingin dibangun, (3) Bangun portofolio (karya, aktivitas sosial, sertifikat), (4) Konsisten dalam perilaku & komunikasi, dan (5) Bangun jejak digital positif.',
    optionExplanations: [
      'Keliru: langkah awal bukan membangun jejak digital, melainkan mengenali diri sendiri terlebih dahulu.',
      'Keliru: menentukan citra tanpa mengenali kelebihan dan nilai diri berisiko menghasilkan citra tidak autentik.',
      'Keliru: membangun portofolio seharusnya mengikuti tahap pengenalan diri dan penentuan citra.',
      'Benar: urutan kenali diri → tentukan citra → bangun portofolio → konsisten → jejak digital positif sesuai persis dengan materi.',
      'Keliru: konsistensi perilaku dan jejak digital merupakan tahap lanjut setelah fondasi diri dan portofolio terbentuk.',
    ],
  },
  {
    id: 'ilkom-b-045',
    deckId: 'branding',
    topic: 'Personal Branding',
    slideRef: 'PPT 4 · Slide 15–16',
    bloom: 'C2',
    question:
      'Materi kuliah mencatat empat kesalahan umum mahasiswa saat membangun personal branding, antara lain mengunggah hal negatif, tidak konsisten, serta berpura-pura menjadi orang lain. Kesalahan keempat adalah apa?',
    options: [
      'Menggunakan identitas kampus resmi',
      'Membahas satu topik gizi saja',
      'Caption atau konten hasil plagiat',
      'Menampilkan dokumentasi magang',
      'Memakai pakaian rapi nonformal',
    ],
    correct: 2,
    explanation:
      'Empat kesalahan mahasiswa dalam personal branding pada slide 15 adalah: (1) Upload hal negatif, (2) Tidak konsisten, (3) Caption/konten plagiat, dan (4) Berpura-pura jadi orang lain.',
    optionExplanations: [
      'Keliru: menampilkan identitas kampus secara sopan justru bagian dari unsur penampilan profesional.',
      'Keliru: memilih satu fokus keunikan gizi yang menonjol justru dianjurkan dalam personal branding.',
      'Benar: menyalin caption atau konten plagiat merusak integritas dan termasuk satu dari empat kesalahan utama.',
      'Keliru: dokumentasi magang merupakan bagian positif dari pembangunan portofolio.',
      'Keliru: penampilan profesional tidak harus selalu formal; rapi dan sopan sudah memadai.',
    ],
  },
  {
    id: 'ilkom-b-046',
    deckId: 'branding',
    topic: 'Personal Branding',
    slideRef: 'PPT 4 · Slide 17',
    bloom: 'C2',
    question:
      'Manakah pernyataan yang paling akurat membedakan antara "Pencitraan" dan "Personal Branding" pada bagian penutup materi Personal Branding?',
    options: [
      'Pencitraan berfokus pada tampilan luar yang dibuat-buat, sedangkan personal branding bertumpu pada karakter asli dan nilai autentik.',
      'Pencitraan dibangun melalui karya nyata bertahun-tahun, sedangkan personal branding dibentuk melalui slogan singkat sekali tampil.',
      'Pencitraan hanya berlaku di dunia politik pemerintahan, sedangkan personal branding hanya dibutuhkan oleh kreator media sosial.',
      'Pencitraan menuntut konsistensi etika profesi yang ketat, sedangkan personal branding bebas berubah mengikuti tren mingguan.',
      'Pencitraan bertujuan meningkatkan kepercayaan jangka panjang, sedangkan personal branding bertujuan menutupi kekurangan kompetensi.',
    ],
    correct: 0,
    explanation:
      'Slide penutup menegaskan: Pencitraan berfokus pada tampilan luar dan bersifat dibuat-buat, sedangkan Personal Branding dibangun dari karakter asli, nilai, dan perilaku yang konsisten sehingga bersifat autentik.',
    optionExplanations: [
      'Benar: perbedaan mendasarnya adalah pencitraan bersifat tampilan luar/dibuat-buat, sementara personal branding autentik dari karakter asli.',
      'Keliru: justru personal branding yang dibangun konsisten melalui perilaku dan karya nyata, bukan pencitraan.',
      'Keliru: keduanya dapat muncul di berbagai profesi termasuk mahasiswa dan tenaga kesehatan.',
      'Keliru: konsistensi etika adalah prinsip personal branding, sedangkan berubah-ubah mengikuti tren merupakan kelemahan konsistensi.',
      'Keliru: kepercayaan jangka panjang dibangun oleh personal branding autentik, bukan pencitraan.',
    ],
  },

  // ===================== PPT 5: STRATEGI BELAJAR EFEKTIF (12 SOAL) =====================
  {
    id: 'ilkom-b-047',
    deckId: 'belajar',
    topic: 'Strategi Belajar Efektif',
    slideRef: 'PPT 5 · Slide 2–3',
    bloom: 'C2',
    question:
      'Dalam konsep KSA (Knowledge, Skills, Attitude) pada pembelajaran ilmu gizi, kemampuan praktis mahasiswa melakukan wawancara konseling gizi dan menghitung kebutuhan energi pasien termasuk dalam komponen yang mana?',
    options: [
      'Knowledge (pengetahuan faktual)',
      'Attitude (sikap dan nilai)',
      'Motivation (dorongan internal)',
      'Reflection (evaluasi mandiri)',
      'Skills (keterampilan praktis)',
    ],
    correct: 4,
    explanation:
      'Komponen KSA dalam belajar gizi: Knowledge = informasi/konsep/fakta (mis. gizi seimbang), Skills = kemampuan praktis (mis. konseling gizi dan menghitung kebutuhan energi), Attitude = respons/nilai/kecenderungan bertindak (mis. sikap positif pola hidup sehat).',
    optionExplanations: [
      'Keliru: Knowledge merujuk pada penguasaan informasi, konsep, dan fakta seperti prinsip gizi seimbang.',
      'Keliru: Attitude merujuk pada nilai, respons emosional, dan kecenderungan bertindak positif.',
      'Keliru: Motivation merupakan faktor yang memengaruhi belajar, bukan bagian akronim KSA.',
      'Keliru: Reflection adalah keterampilan pendukung lifelong learning, bukan komponen KSA.',
      'Benar: konseling gizi dan perhitungan kebutuhan energi adalah contoh langsung komponen Skills pada slide.',
    ],
  },
  {
    id: 'ilkom-b-048',
    deckId: 'belajar',
    topic: 'Strategi Belajar Efektif',
    slideRef: 'PPT 5 · Slide 4',
    bloom: 'C2',
    question:
      'Pada lima tahap proses belajar, tahap pertama yaitu "Penerimaan informasi" memiliki tujuan utama tertentu agar pesan atau materi kuliah dapat masuk ke sistem kognitif peserta didik. Tujuan utama tahap pertama tersebut adalah apa?',
    options: [
      'Menguji daya ingat jangka panjang',
      'Mengukur ketercapaian hasil akhir',
      'Membangun perhatian (attention)',
      'Menerapkan ilmu di lapangan nyata',
      'Menyusun catatan ringkasan mandiri',
    ],
    correct: 2,
    explanation:
      'Lima tahap proses belajar: (1) Penerimaan informasi (tujuan: membangun perhatian/attention), (2) Pemahaman informasi (hubungkan dengan pengalaman), (3) Penyimpanan/memori, (4) Penerapan pada situasi nyata, dan (5) Umpan balik.',
    optionExplanations: [
      'Keliru: memori jangka pendek dan panjang merupakan fokus tahap ketiga (Penyimpanan/memori).',
      'Keliru: mengukur ketercapaian tujuan merupakan fungsi tahap kelima (Umpan balik).',
      'Benar: tahap pertama (Penerimaan informasi) secara khusus bertujuan membangun perhatian (attention).',
      'Keliru: praktik di situasi nyata merupakan tahap keempat (Penerapan).',
      'Keliru: membuat catatan adalah teknik pendukung tahap ketiga (Penyimpanan/memori).',
    ],
  },
  {
    id: 'ilkom-b-049',
    deckId: 'belajar',
    topic: 'Strategi Belajar Efektif',
    slideRef: 'PPT 5 · Slide 5',
    bloom: 'C2',
    question:
      'Salah satu dari lima faktor yang memengaruhi keberhasilan belajar adalah kondisi pikiran yang tenang, konsentrasi terjaga, emosi stabil, dan tubuh tidak kelelahan. Faktor ini disebut sebagai apa?',
    options: [
      'Kesiapan mental',
      'Motivasi internal',
      'Lingkungan sosial',
      'Strategi waktu',
      'Media belajar',
    ],
    correct: 0,
    explanation:
      'Lima faktor yang memengaruhi belajar meliputi: motivasi internal, lingkungan belajar (fisik & sosial), kesiapan mental (tenang, konsentrasi, emosi stabil, tubuh tidak lelah), waktu & strategi belajar, serta media belajar.',
    optionExplanations: [
      'Benar: kondisi tenang, konsentrasi, emosi stabil, dan tubuh tidak lelah merupakan indikator Kesiapan Mental.',
      'Keliru: motivasi internal berfokus pada dorongan dan kemauan belajar dari dalam diri.',
      'Keliru: lingkungan sosial merujuk pada suasana dukungan orang-orang sekitar saat belajar.',
      'Keliru: waktu dan strategi belajar berkaitan dengan penjadwalan serta metode mengolah materi.',
      'Keliru: media belajar merujuk pada sarana alat bantu visual, audio, atau praktik.',
    ],
  },
  {
    id: 'ilkom-b-050',
    deckId: 'belajar',
    topic: 'Strategi Belajar Efektif',
    slideRef: 'PPT 5 · Slide 6–8',
    bloom: 'C3',
    question:
      'Saat memberikan edukasi gizi MP-ASI kepada kelompok ibu yang dominan memiliki gaya belajar kinestetik, jenis media dan metode komunikasi gizi adaptif yang paling tepat dipilih adalah apa?',
    options: [
      'Infografis dinding dan poster warna',
      'Rekaman podcast audio dan ceramah',
      'Artikel ilmiah dan ringkasan tertulis',
      'Demo masak dan simulasi langsung',
      'Grafik perbandingan angka kecukupan',
    ],
    correct: 3,
    explanation:
      'Dalam komunikasi gizi adaptif terhadap gaya belajar: Visual menggunakan poster/infografis/food model; Auditori menggunakan penjelasan lisan/diskusi; Kinestetik menggunakan demonstrasi langsung seperti demo masak, simulasi, atau bermain peran.',
    optionExplanations: [
      'Keliru: infografis dan poster paling sesuai untuk peserta dengan gaya belajar Visual.',
      'Keliru: rekaman audio dan ceramah lisan paling sesuai untuk gaya belajar Auditori.',
      'Keliru: artikel dan ringkasan tertulis paling sesuai untuk gaya belajar Membaca/Menulis.',
      'Benar: gaya belajar Kinestetik mengandalkan gerak fisik dan praktik langsung seperti demo masak dan simulasi.',
      'Keliru: grafik angka lebih cocok untuk peserta bergaya belajar Visual dan Logis.',
    ],
  },
  {
    id: 'ilkom-b-051',
    deckId: 'belajar',
    topic: 'Strategi Belajar Efektif',
    slideRef: 'PPT 5 · Slide 9–11',
    bloom: 'C2',
    question:
      'Ketika menyusun edukasi gizi sarapan sehat untuk siswa sekolah dasar menggunakan pendekatan Paedagogi, karakteristik utama yang membedakannya dari pembelajaran orang dewasa adalah apa?',
    options: [
      'Peserta didik memiliki kemandirian penuh menentukan tujuan belajar serta mengevaluasi materi secara mandiri.',
      'Pembelajaran berpusat pada guru dengan materi terstruktur sederhana, motivasi eksternal, dan instruksi jelas.',
      'Proses belajar bertumpu pada pertukaran pengalaman hidup panjang peserta melalui diskusi kelompok setara.',
      'Pendekatan berfokus pada pemecahan masalah klinis kompleks yang langsung dihadapi peserta di tempat kerja.',
      'Komunikasi satu arah tidak efektif digunakan karena peserta menolak arahan langsung dari pendidik.',
    ],
    correct: 1,
    explanation:
      'Paedagogi (anak/remaja awal) berciri ketergantungan pada guru, berpusat pada guru (kontrol tujuan, materi, metode, evaluasi), materi terstruktur & sederhana, motivasi eksternal (nilai, hadiah, pujian, hukuman), dan komunikasi satu arah dengan instruksi jelas masih efektif.',
    optionExplanations: [
      'Keliru: kemandirian penuh dalam mengontrol belajar adalah prinsip Self-Concept pada Andragogi.',
      'Benar: ciri khas Paedagogi adalah berpusat pada guru, materi terstruktur sederhana, motivasi eksternal, dan instruksi jelas.',
      'Keliru: pemanfaatan pengalaman hidup peserta melalui diskusi dua arah adalah ciri Andragogi.',
      'Keliru: orientasi pemecahan masalah nyata (problem-centered) merupakan prinsip Andragogi orang dewasa.',
      'Keliru: dalam komunikasi gizi berbasis Paedagogi, instruksi sederhana satu arah justru masih efektif.',
    ],
  },
  {
    id: 'ilkom-b-052',
    deckId: 'belajar',
    topic: 'Strategi Belajar Efektif',
    slideRef: 'PPT 5 · Slide 12–13',
    bloom: 'C2',
    question:
      'Dalam enam prinsip Andragogi menurut Malcolm Knowles, prinsip yang menegaskan bahwa pembelajaran orang dewasa berfokus pada penyelesaian persoalan nyata (problem-centered) dan bukan sekadar hafalan isi buku (content-centered) disebut apa?',
    options: [
      'Need to Know (alasan)',
      'Self-Concept (mandiri)',
      'Readiness to Learn',
      'Experience (pengalaman)',
      'Orientation to Learning',
    ],
    correct: 4,
    explanation:
      'Enam prinsip Andragogi Malcolm Knowles: Need to Know (tahu manfaat belajar), Self-Concept (mandiri), Experience (pengalaman sbg sumber belajar), Readiness to Learn (relevan dgn peran hidup), Orientation to Learning (problem-centered, bukan content-centered), dan Motivation (internal).',
    optionExplanations: [
      'Keliru: Need to Know berarti orang dewasa ingin mengetahui alasan dan manfaat mengapa mereka perlu belajar.',
      'Keliru: Self-Concept berarti orang dewasa mandiri dan ingin memiliki kontrol atas proses belajarnya.',
      'Keliru: Readiness to Learn berarti kesiapan belajar muncul saat materi relevan dengan tugas atau peran hidupnya.',
      'Keliru: Experience berarti pengalaman hidup orang dewasa menjadi sumber belajar utama.',
      'Benar: Orientation to Learning menekankan orientasi pemecahan masalah (problem-centered) dibanding berpusat pada konten.',
    ],
  },
  {
    id: 'ilkom-b-053',
    deckId: 'belajar',
    topic: 'Strategi Belajar Efektif',
    slideRef: 'PPT 5 · Slide 14',
    bloom: 'C3',
    question:
      'Seorang ahli gizi akan memfasilitasi kelas ibu hamil mengenai pencegahan anemia. Agar selaras dengan prinsip komunikasi gizi berbasis Andragogi, strategi penyampaian yang paling tepat adalah apa?',
    options: [
      'Membuka diskusi dua arah, menggali pengalaman ibu sehari-hari, serta memfokuskan materi pada pemecahan masalah makan.',
      'Membacakan seluruh isi modul biokimia zat besi satu arah tanpa memberi kesempatan peserta menceritakan kendala rumah tangga.',
      'Menjanjikan hadiah kecil bagi ibu yang hafal definisi anemia serta memberi teguran bagi ibu yang lupa jadwal tablet besi.',
      'Menetapkan seluruh aturan menu secara kaku tanpa menanyakan ketersediaan bahan pangan ataupun selera makan ibu hamil.',
      'Meminta seluruh peserta mencatat ulang definisi medis dari papan tulis lalu menguji hafalan di akhir sesi penyuluhan.',
    ],
    correct: 0,
    explanation:
      'Komunikasi gizi berbasis Andragogi untuk orang dewasa (ibu hamil, kader, pasien) menggunakan diskusi dua arah, memanfaatkan pengalaman audiens sebagai sumber belajar, dan berfokus pada pemecahan masalah gizi nyata.',
    optionExplanations: [
      'Benar: diskusi dua arah, pemanfaatan pengalaman audiens, dan fokus pemecahan masalah gizi merupakan inti Andragogi.',
      'Keliru: ceramah satu arah tanpa melibatkan pengalaman peserta tidak sesuai prinsip orang dewasa.',
      'Keliru: mengandalkan motivasi eksternal hadiah/hukuman serta hafalan merupakan ciri Paedagogi, bukan Andragogi.',
      'Keliru: mengabaikan konteks dan otonomi peserta bertentangan dengan Self-Concept dan Readiness to Learn.',
      'Keliru: menyalin definisi dan menguji hafalan berorientasi content-centered, bukan problem-centered.',
    ],
  },
  {
    id: 'ilkom-b-054',
    deckId: 'belajar',
    topic: 'Strategi Belajar Efektif',
    slideRef: 'PPT 5 · Slide 15 & 17',
    bloom: 'C2',
    question:
      'Dalam klasifikasi gangguan belajar yang juga berperan sebagai hambatan penerimaan pesan komunikasi, manakah kelompok yang seluruhnya termasuk gangguan belajar INTERNAL?',
    options: [
      'Lingkungan bising, notifikasi ponsel, jadwal padat',
      'Gangguan keluarga, fasilitas minim, ruangan panas',
      'Kurang motivasi, kecemasan, keletihan, emosi negatif',
      'Media sosial, kurang minat, keterbatasan buku',
      'Keletihan fisik, suasana gaduh, tugas menumpuk',
    ],
    correct: 2,
    explanation:
      'Gangguan belajar internal berasal dari dalam diri individu: kurang motivasi, kecemasan, keletihan, emosi negatif, dan kurang minat pada materi. Adapun bising, gadget/medsos, gangguan keluarga, jadwal padat, dan fasilitas kurang termasuk gangguan eksternal.',
    optionExplanations: [
      'Keliru: bising, notifikasi ponsel, dan jadwal padat seluruhnya merupakan gangguan belajar eksternal.',
      'Keliru: gangguan keluarga, fasilitas minim, dan kondisi ruangan adalah faktor eksternal.',
      'Benar: kurang motivasi, kecemasan, keletihan, dan emosi negatif seluruhnya bersumber dari dalam diri (internal).',
      'Keliru: media sosial dan keterbatasan buku termasuk gangguan eksternal.',
      'Keliru: suasana gaduh dan jadwal tugas menumpuk merupakan faktor eksternal.',
    ],
  },
  {
    id: 'ilkom-b-055',
    deckId: 'belajar',
    topic: 'Strategi Belajar Efektif',
    slideRef: 'PPT 5 · Slide 16',
    bloom: 'C3',
    question:
      'Seorang mahasiswa gizi sering gagal fokus saat belajar menjelang ujian karena terus memeriksa notifikasi media sosial, meja belajar berantakan, dan menunda semua tugas hingga larut malam. Kombinasi strategi mengatasi gangguan belajar yang paling tepat adalah apa?',
    options: [
      'Memaksakan begadang semalaman tanpa jeda sambil memutar musik keras agar rasa kantuk tidak segera muncul.',
      'Membiarkan ponsel tetap aktif di samping buku agar bisa langsung membalas pesan sekaligus mengerjakan tiga tugas bersamaan.',
      'Menunggu motivasi datang sendiri tanpa menyusun daftar prioritas tugas maupun menyiapkan bahan bacaan sebelumnya.',
      'Merapikan lingkungan belajar, mematikan notifikasi HP, menerapkan Pomodoro, mengatur prioritas, dan menetapkan target realistis.',
      'Menghindari istirahat tidur selama minggu ujian serta menetapkan satu target besar tanpa memecahnya menjadi tujuan jangka pendek.',
    ],
    correct: 3,
    explanation:
      'Delapan strategi mengatasi gangguan belajar pada slide 16 meliputi: lingkungan tenang & rapi, kurangi distraksi (matikan notifikasi HP), manajemen waktu (Pomodoro), atur prioritas, istirahat cukup, kelola stres, siapkan alat/materi sebelum mulai, dan tetapkan tujuan jangka pendek realistis.',
    optionExplanations: [
      'Keliru: begadang tanpa jeda memicu keletihan fisik yang justru termasuk gangguan belajar internal.',
      'Keliru: membiarkan notifikasi aktif dan multitasking memperburuk distraksi belajar.',
      'Keliru: menunda tanpa prioritas dan persiapan alat justru membuat waktu belajar tidak efektif.',
      'Benar: merapikan ruang, mematikan notifikasi, memakai Pomodoro, prioritas, dan target realistis sesuai strategi pada slide.',
      'Keliru: kurang istirahat dan target tanpa tahapan jangka pendek melanggar strategi pengelolaan energi belajar.',
    ],
  },
  {
    id: 'ilkom-b-056',
    deckId: 'belajar',
    topic: 'Strategi Belajar Efektif',
    slideRef: 'PPT 5 · Slide 18–20',
    bloom: 'C2',
    question:
      'Ahli gizi perlu terus memperbarui pemahaman tentang evidence-based nutrition, AKG terbaru, dan pedoman klinis sepanjang kariernya. Lima karakteristik utama konsep Lifelong Learning mencakup berkelanjutan, relevan, fleksibel, berbasis pengalaman, dan satu ciri penting lagi yaitu apa?',
    options: [
      'Terikat ruang kelas formal',
      'Mandiri bermotivasi internal',
      'Berorientasi nilai ujian',
      'Bergantung instruksi dosen',
      'Seragam untuk semua profesi',
    ],
    correct: 1,
    explanation:
      'Lima karakteristik Lifelong Learning (Belajar Sepanjang Hayat) adalah: (1) berkelanjutan, (2) mandiri dengan motivasi internal, (3) relevan dengan kebutuhan hidup/profesi, (4) fleksibel (kapan & di mana saja), dan (5) berbasis pengalaman praktik nyata.',
    optionExplanations: [
      'Keliru: lifelong learning justru tidak terbatas pada pendidikan formal di ruang kelas.',
      'Benar: kemandirian yang digerakkan motivasi internal adalah satu dari lima karakteristik utama lifelong learning.',
      'Keliru: orientasi nilai ujian adalah ciri motivasi eksternal pada pendidikan formal/paedagogi.',
      'Keliru: ketergantungan pada instruksi pendidik bertentangan dengan sifat mandiri pembelajar sepanjang hayat.',
      'Keliru: belajar sepanjang hayat bersifat relevan dan fleksibel sesuai kebutuhan masing-masing profesi.',
    ],
  },
  {
    id: 'ilkom-b-057',
    deckId: 'belajar',
    topic: 'Strategi Belajar Efektif',
    slideRef: 'PPT 5 · Slide 21–22',
    bloom: 'C2',
    question:
      'Materi Belajar Sepanjang Hayat menyebutkan tiga strategi inti yang diterapkan pembelajar profesional, yaitu Membaca Efektif, Mendengar Aktif, dan satu strategi utama lainnya yang disebut apa?',
    options: [
      'Hafalan Berulang Terjadwal',
      'Komunikasi Massa Satu Arah',
      'Pengkondisian Eksternal',
      'Diskusi Kelompok Kompetitif',
      'Self-Directed Learning',
    ],
    correct: 4,
    explanation:
      'Tiga strategi utama Lifelong Learning pada slide 22 adalah: (1) Belajar Mandiri (Self-Directed Learning), (2) Membaca Efektif, dan (3) Mendengar Aktif.',
    optionExplanations: [
      'Keliru: hafalan berulang bukan salah satu dari tiga strategi inti yang dirumuskan di slide.',
      'Keliru: komunikasi massa satu arah bukan strategi belajar sepanjang hayat.',
      'Keliru: pengkondisian eksternal berkaitan dengan psikologi perilaku, bukan strategi lifelong learning.',
      'Keliru: diskusi kompetitif bukan nama strategi pada materi tersebut.',
      'Benar: Belajar Mandiri (Self-Directed Learning) merupakan strategi pertama bersama Membaca Efektif dan Mendengar Aktif.',
    ],
  },
  {
    id: 'ilkom-b-058',
    deckId: 'belajar',
    topic: 'Strategi Belajar Efektif',
    slideRef: 'PPT 5 · Slide 23–27',
    bloom: 'C3',
    question:
      'Seorang mahasiswa gizi kewalahan membagi waktu antara tugas laporan praktikum yang besok tenggatnya, rencana membaca jurnal gizi rutin, dan ajakan rapat tidak mendesak. Teknik manajemen waktu yang secara khusus dirancang untuk memilah tugas berdasarkan "penting vs mendesak" adalah apa?',
    options: [
      'Teknik Pomodoro (25+5)',
      'Time-blocking harian',
      'Eisenhower Matrix',
      'To-do list kronologis',
      'Self-reflection malam',
    ],
    correct: 2,
    explanation:
      'Lima teknik manajemen waktu pada slide 24: Time-blocking (blok waktu khusus, mis. 1 jam malam baca jurnal), To-do list (daftar prioritas), Eisenhower Matrix (memilah penting vs mendesak), Pomodoro (25 menit belajar + 5 menit istirahat), dan Menghindari multitasking.',
    optionExplanations: [
      'Keliru: Pomodoro adalah teknik ritme fokus 25 menit belajar dan 5 menit istirahat.',
      'Keliru: Time-blocking adalah penjadwalan blok waktu spesifik untuk satu aktivitas tertentu.',
      'Benar: Eisenhower Matrix secara khusus digunakan untuk memilah prioritas tugas berdasarkan dimensi penting dan mendesak.',
      'Keliru: To-do list adalah daftar tugas harian/mingguan tanpa kuadran khusus penting vs mendesak.',
      'Keliru: Self-reflection adalah evaluasi diri atas hasil belajar, bukan matriks prioritas penting-mendesak.',
    ],
  },

  // ===================== PPT 6: PERAN KOMUNIKASI ORGANISASI (12 SOAL) =====================
  {
    id: 'ilkom-b-059',
    deckId: 'organisasi',
    topic: 'Komunikasi Organisasi',
    slideRef: 'PPT 6 · Slide 2–4',
    bloom: 'C2',
    question:
      'Dalam pengantar materi Komunikasi Organisasi, terdapat lima konteks komunikasi (antar pribadi, kelompok, organisasi, publik, massa) serta empat ciri organisasi. Manakah yang termasuk empat ciri utama organisasi?',
    options: [
      'Anonimitas anggota, arus satu arah, teknologi mesin, serentak',
      'Tujuan sasaran, keterikatan tata tertib, kerja sama, koordinasi',
      'Interaksi santai, tanpa aturan baku, sukarela, tanpa jenjang',
      'Persaingan individu, komunikasi tertutup, wewenang tunggal, bebas',
      'Motivasi eksternal, gaya seragam, struktur datar, tanpa evaluasi',
    ],
    correct: 1,
    explanation:
      'Empat ciri organisasi pada slide 4 adalah: (1) adanya tujuan dan sasaran, (2) keterikatan format dan tata tertib, (3) adanya kerja sama sekelompok orang, serta (4) koordinasi tugas dan wewenang.',
    optionExplanations: [
      'Keliru: anonimitas, arus satu arah, teknologi mesin, dan serentak adalah karakteristik komunikasi massa.',
      'Benar: tujuan & sasaran, keterikatan format & tata tertib, kerja sama, dan koordinasi tugas/wewenang adalah empat ciri organisasi.',
      'Keliru: organisasi justru memiliki format, tata tertib, serta hierarki pembagian kerja.',
      'Keliru: organisasi menekankan kerja sama dan koordinasi, bukan persaingan tertutup.',
      'Keliru: ciri tersebut bukan empat ciri organisasi dalam materi perkuliahan.',
    ],
  },
  {
    id: 'ilkom-b-060',
    deckId: 'organisasi',
    topic: 'Komunikasi Organisasi',
    slideRef: 'PPT 6 · Slide 5–8',
    bloom: 'C2',
    question:
      'Di antara empat bentuk struktur organisasi (Garis/Lini, Pola Staff, Pola Lini dan Staf, serta Fungsional), struktur manakah yang anggotanya hanya berhubungan dengan pimpinan tertinggi untuk membantu kelancaran tugas pimpinan dan TIDAK memiliki garis komando ke bawah?',
    options: [
      'Organisasi Garis (Lini)',
      'Organisasi Lini dan Staf',
      'Organisasi Fungsional',
      'Organisasi Pola Staff',
      'Organisasi Matriks Bebas',
    ],
    correct: 3,
    explanation:
      'Pada Organisasi Pola Staff, staf hanya berhubungan dengan pimpinan tertinggi untuk membantu kelancaran tugas pimpinan dan tidak mempunyai garis komando ke bawah. Berbeda dengan Lini (komando vertikal langsung) dan Lini-Staf (komando tetap vertikal + staf memberi saran).',
    optionExplanations: [
      'Keliru: Organisasi Garis/Lini justru memiliki garis wewenang dan komando langsung secara vertikal dari atas ke bawah.',
      'Keliru: Organisasi Lini dan Staf menggabungkan garis komando vertikal lini dengan staf penasihat.',
      'Keliru: Organisasi Fungsional disusun berdasarkan fungsi-fungsi kerja seperti produksi, keuangan, dan pemasaran.',
      'Benar: Organisasi Pola Staff membantu pimpinan tertinggi secara langsung tanpa memiliki garis komando ke bawah.',
      'Keliru: struktur matriks bebas bukan salah satu dari empat bentuk struktur organisasi pada slide.',
    ],
  },
  {
    id: 'ilkom-b-061',
    deckId: 'organisasi',
    topic: 'Komunikasi Organisasi',
    slideRef: 'PPT 6 · Slide 9–10',
    bloom: 'C2',
    question:
      'Bagaimana perbedaan mendasar antara komunikasi organisasi FORMAL dan INFORMAL sebagaimana dijelaskan dalam materi Peran Komunikasi Organisasi?',
    options: [
      'Formal disetujui organisasi dan berorientasi organisasi, sedangkan informal disetujui sosial dan berorientasi anggota.',
      'Komunikasi formal hanya disampaikan secara lisan dalam rapat mendadak, sedangkan informal selalu berbentuk surat resmi dan kebijakan tertulis.',
      'Komunikasi formal bertujuan memicu konflik internal antarbagian, sedangkan informal bertujuan menegakkan sanksi tata tertib organisasi.',
      'Komunikasi formal hanya berlangsung antarkaryawan sejajar tanpa pimpinan, sedangkan informal hanya berlaku antara pimpinan dan media luar.',
      'Komunikasi formal tidak memerlukan persetujuan struktur organisasi, sedangkan informal wajib disahkan melalui memo dan jumpa pers resmi.',
    ],
    correct: 0,
    explanation:
      'Komunikasi formal disetujui oleh organisasi dan berorientasi pada kepentingan organisasi (contoh: memo, kebijakan, pernyataan, jumpa pers, surat resmi), sedangkan komunikasi informal disetujui secara sosial dan berorientasi pada anggota secara individual.',
    optionExplanations: [
      'Benar: perbedaan orientasi (kepentingan organisasi vs anggota individual) dan persetujuan (organisasi vs sosial) persis sesuai slide.',
      'Keliru: surat resmi, memo, dan kebijakan tertulis justru merupakan contoh komunikasi formal, bukan informal.',
      'Keliru: komunikasi formal bukan untuk memicu konflik, melainkan mendukung pertukaran info dan tujuan organisasi.',
      'Keliru: komunikasi formal mengalir di seluruh jalur resmi organisasi termasuk pimpinan dan staf.',
      'Keliru: definisi ini terbalik antara mekanisme pengesahan formal dan informal.',
    ],
  },
  {
    id: 'ilkom-b-062',
    deckId: 'organisasi',
    topic: 'Komunikasi Organisasi',
    slideRef: 'PPT 6 · Slide 11–13',
    bloom: 'C2',
    question:
      'Model komunikasi manakah yang menekankan pentingnya "Field of Common Experience" (kesamaan bidang pengalaman antara komunikator dan komunikan) untuk membangun kesamaan makna (commonness)?',
    options: [
      'Model Linier Harold Lasswell',
      'Model Transaksional Simultan',
      'Model Arus Diagonal Terbuka',
      'Model Jaringan Roda Terpusat',
      'Model Interaksi Wilbur Schramm',
    ],
    correct: 4,
    explanation:
      'Tiga model komunikasi pada slide 11–13: Model Linier (Lasswell), Model Transaksional (pengiriman dan penerimaan simultan), serta Model Interaksi Wilbur Schramm yang menekankan Field of Common Experience untuk menciptakan commonness.',
    optionExplanations: [
      'Keliru: Model Linier Lasswell berfokus pada rangkaian Who → Says what → Channel → To whom → Effect.',
      'Keliru: Model Transaksional menekankan transaksi pengiriman dan penerimaan pesan secara simultan dengan noise dan feedback.',
      'Keliru: arus diagonal adalah arah aliran pesan organisasi, bukan nama model komunikasi.',
      'Keliru: pola roda adalah bentuk jaringan komunikasi organisasi, bukan model interaksi Schramm.',
      'Benar: Wilbur Schramm merumuskan Model Interaksi dengan konsep kunci Field of Common Experience.',
    ],
  },
  {
    id: 'ilkom-b-063',
    deckId: 'organisasi',
    topic: 'Komunikasi Organisasi',
    slideRef: 'PPT 6 · Slide 14–16',
    bloom: 'C2',
    question:
      'Dalam arus pesan komunikasi organisasi ke bawah (Downward Communication) dari manajemen ke bawahan, pesan yang menjelaskan ALASAN mengapa suatu tugas gizi perlu dilakukan disebut apa?',
    options: [
      'Job instruction kerja',
      'Job rationale tugas',
      'Procedures & practices',
      'Upward feedback staf',
      'Cross coordination unit',
    ],
    correct: 1,
    explanation:
      'Empat fungsi arus pesan Downward: (1) Job instruction (instruksi cara kerja), (2) Job rationale (alasan mengapa tugas perlu dilakukan), (3) Procedures and practices (peraturan yang berlaku), dan (4) Motivasi kerja lebih baik.',
    optionExplanations: [
      'Keliru: Job instruction adalah petunjuk teknis mengenai apa dan bagaimana tugas harus dikerjakan.',
      'Benar: Job rationale secara khusus menjelaskan alasan dan rasionalitas mengapa tugas tersebut perlu dilaksanakan.',
      'Keliru: Procedures and practices menyampaikan kebijakan, SOP, dan peraturan organisasi yang berlaku.',
      'Keliru: Upward feedback berasal dari bawahan menuju atasan, bukan arus downward.',
      'Keliru: Cross coordination merujuk komunikasi lintas bagian (diagonal), bukan jenis pesan downward.',
    ],
  },
  {
    id: 'ilkom-b-064',
    deckId: 'organisasi',
    topic: 'Komunikasi Organisasi',
    slideRef: 'PPT 6 · Slide 17–20',
    bloom: 'C3',
    question:
      'Kepala Instalasi Gizi rumah sakit berkoordinasi langsung dengan staf perawat pelaksana di ruang rawat inap anak mengenai jadwal pemberian formula enteral khusus. Karena berbeda kedudukan sekaligus berbeda bagian, arus pesan ini disebut apa?',
    options: [
      'Downward communication',
      'Upward communication',
      'Diagonal communication',
      'Horizontal communication',
      'Informal communication',
    ],
    correct: 2,
    explanation:
      'Komunikasi Diagonal (Cross / Lintas-Saluran) berlangsung secara menyilang antarindividu yang berbeda kedudukan sekaligus berbeda bagian/departemen untuk membangun kebersamaan dan berbagi informasi.',
    optionExplanations: [
      'Keliru: Downward berlangsung dari atasan ke bawahan langsung dalam satu jalur bagian yang sama.',
      'Keliru: Upward berlangsung dari bawahan ke atasannya langsung untuk melapor tugas, kendala, saran, atau keluhan.',
      'Benar: berbeda jabatan/kedudukan sekaligus berbeda unit/bagian merupakan ciri khas komunikasi Diagonal (Cross).',
      'Keliru: Horizontal berlangsung antarpegawai dengan kedudukan/jenjang yang setara.',
      'Keliru: koordinasi jadwal formula enteral pasien merupakan komunikasi kerja resmi, bukan sekadar informal.',
    ],
  },
  {
    id: 'ilkom-b-065',
    deckId: 'organisasi',
    topic: 'Komunikasi Organisasi',
    slideRef: 'PPT 6 · Slide 21–25',
    bloom: 'C3',
    question:
      'Manajemen rumah sakit menerbitkan buletin bulanan kemajuan layanan serta mengadakan kegiatan olahraga bersama dan darmawisata tahunan agar karyawan berpartisipasi lebih erat. Kegiatan ini menjalankan fungsi komunikasi organisasi yang mana?',
    options: [
      'Fungsi regulatif',
      'Fungsi persuasif',
      'Fungsi informatif',
      'Fungsi integratif',
      'Fungsi struktural',
    ],
    correct: 3,
    explanation:
      'Fungsi Integratif menyediakan saluran formal (newsletter, buletin, laporan kemajuan) dan informal (obrolan saat istirahat, olahraga, darmawisata) agar karyawan bekerja baik dan menumbuhkan partisipasi lebih besar.',
    optionExplanations: [
      'Keliru: fungsi regulatif berkaitan dengan peraturan kerja mengenai kepastian hal yang boleh dan tidak boleh dilakukan.',
      'Keliru: fungsi persuasif berkaitan dengan atasan memberi ruang kebebasan agar bawahan menjalankan tugas secara sukarela.',
      'Keliru: fungsi informatif berfokus pada pasokan informasi kebijakan bagi manajemen dan info jaminan sosial/cuti bagi karyawan.',
      'Benar: buletin kemajuan (saluran formal) serta olahraga dan darmawisata (saluran informal) adalah contoh persis fungsi Integratif.',
      'Keliru: fungsi struktural bukan salah satu dari empat fungsi komunikasi organisasi pada slide.',
    ],
  },
  {
    id: 'ilkom-b-066',
    deckId: 'organisasi',
    topic: 'Komunikasi Organisasi',
    slideRef: 'PPT 6 · Slide 26–27',
    bloom: 'C2',
    question:
      'Gaya komunikasi organisasi yang berlandaskan kesamaan, mengalir dua arah (two-way traffic), berlangsung terbuka, rileks, santai, dan efektif memelihara empati serta kerja sama tim disebut gaya apa?',
    options: [
      'The Equalitarian Style',
      'The Controlling Style',
      'The Structuring Style',
      'The Dynamic Style',
      'The Withdrawal Style',
    ],
    correct: 0,
    explanation:
      'The Equalitarian Style ditandai landasan kesamaan, arus dua arah (two-way traffic), suasana terbuka/santai/informal, serta efektif menjaga empati dan kerja sama.',
    optionExplanations: [
      'Benar: kesamaan, two-way traffic, terbuka, dan menjaga empati kerja sama merupakan ciri khas The Equalitarian Style.',
      'Keliru: The Controlling Style bersifat membatasi, memaksa, satu arah, dan tidak mengharapkan umpan balik.',
      'Keliru: The Structuring Style memakai pesan verbal tertulis/lisan untuk memantapkan perintah yang harus dilaksanakan.',
      'Keliru: The Dynamic Style bersifat agresif merangsang aksi, tetapi penerima sering tidak menangkap maksud pemberi pesan.',
      'Keliru: The Withdrawal Style muncul ketika tindak komunikasi melemah dan komunikator mengalihkan persoalan.',
    ],
  },
  {
    id: 'ilkom-b-067',
    deckId: 'organisasi',
    topic: 'Komunikasi Organisasi',
    slideRef: 'PPT 6 · Slide 28–29',
    bloom: 'C3',
    question:
      'Seorang koordinator program gizi berskala besar lebih memilih menampung gagasan dan saran dari para ahli gizi lapangan ketimbang terus-menerus memberi perintah sepihak, karena gaya ini efektif pada organisasi besar. Gaya komunikasi yang ia terapkan disebut apa?',
    options: [
      'The Controlling Style',
      'The Structuring Style',
      'The Dynamic Style',
      'The Withdrawal Style',
      'The Relinquishing Style',
    ],
    correct: 4,
    explanation:
      'The Relinquishing Style ditandai kesediaan menerima saran, pendapat, atau gagasan orang lain daripada memerintah, mengutamakan kerja sama, dan efektif diterapkan pada kelompok atau organisasi besar.',
    optionExplanations: [
      'Keliru: The Controlling Style memaksakan kehendak satu arah tanpa mengharapkan umpan balik.',
      'Keliru: The Structuring Style berfokus pada pemantapan perintah kerja tertulis maupun lisan.',
      'Keliru: The Dynamic Style cenderung agresif sehingga kadang sulit dipahami maksudnya oleh penerima.',
      'Keliru: The Withdrawal Style justru menarik diri dan mengalihkan persoalan komunikasi.',
      'Benar: kesediaan menerima saran/gagasan dibanding memerintah dan cocok di organisasi besar adalah The Relinquishing Style.',
    ],
  },
  {
    id: 'ilkom-b-068',
    deckId: 'organisasi',
    topic: 'Komunikasi Organisasi',
    slideRef: 'PPT 6 · Slide 30–33',
    bloom: 'C3',
    question:
      'Dalam rapat proyek edukasi gizi masyarakat, ketua kelompok menenangkan dua anggota yang bersitegang, menciptakan suasana aman untuk berpendapat, serta memberi dukungan emosional agar kekompakan tim tetap terjaga. Peran kepemimpinan yang dijalankan adalah apa?',
    options: [
      'Task Roles karena ketua menetapkan target jadwal dan membagi beban pekerjaan berdasarkan kemampuan anggota.',
      'Maintenance Roles karena menjaga keharmonisan, rasa aman berpendapat, dan meredakan ketegangan tim.',
      'Controlling Roles karena ketua membatasi ruang diskusi anggota agar rapat selesai tanpa perbedaan pendapat.',
      'Structuring Roles karena ketua menerbitkan surat perintah tertulis mengenai prosedur evaluasi luaran proyek.',
      'Regulative Roles karena ketua menegakkan sanksi pelanggaran tata tertib terhadap anggota yang berbeda pandangan.',
    ],
    correct: 1,
    explanation:
      'Tiga peran pemimpin kelompok: Task Roles (tetapkan tujuan, bagi tugas, atur jadwal/SDM, awasi output), Maintenance Roles (jaga keharmonisan, suasana aman berpendapat, selesaikan ketegangan interpersonal, dukungan emosional), dan Peran Komunikasi (instruksi jelas, mediator, feedback konstruktif, bangun kepercayaan).',
    optionExplanations: [
      'Keliru: Task Roles berfokus pada penetapan tujuan, pembagian tugas, jadwal, dan pengawasan output.',
      'Benar: menjaga keharmonisan, rasa aman berpendapat, dukungan emosional, dan meredakan ketegangan adalah inti Maintenance Roles.',
      'Keliru: Controlling bukan salah satu dari tiga kategori peran pemimpin pada slide materi.',
      'Keliru: Structuring adalah gaya komunikasi, bukan kategori peran pemeliharaan hubungan kelompok.',
      'Keliru: regulatif adalah fungsi organisasi terkait aturan boleh-tidaknya suatu tindakan.',
    ],
  },
  {
    id: 'ilkom-b-069',
    deckId: 'organisasi',
    topic: 'Komunikasi Organisasi',
    slideRef: 'PPT 6 · Slide 34–36',
    bloom: 'C3',
    question:
      'Menurut materi Kepemimpinan dalam Kelompok, gaya kepemimpinan manakah yang paling efektif diterapkan pada tim mahasiswa gizi, kader posyandu, dan proyek komunitas, beserta alasan utamanya?',
    options: [
      'Gaya Otoriter karena pengambilan keputusan terpusat tanpa diskusi menjamin seluruh kader patuh pada aturan.',
      'Gaya Laissez-Faire karena memberi kebebasan penuh tanpa arahan selalu mencegah ketegangan di lapangan.',
      'Gaya Controlling karena komunikasi satu arah mempercepat penyelesaian program meski anggota kurang terlibat.',
      'Gaya Demokratis karena melibatkan anggota sehingga menumbuhkan partisipasi dan komitmen tim.',
      'Gaya Withdrawal karena membiarkan persoalan tim mereda sendiri tanpa intervensi langsung dari pemimpin.',
    ],
    correct: 3,
    explanation:
      'Slide 35 menjelaskan 3 gaya kepemimpinan: Otoriter (cocok situasi darurat, risiko kurang terlibat), Demokratis (libatkan anggota, tingkatkan partisipasi/kreativitas/komitmen—paling efektif untuk mahasiswa, kader, dan proyek komunitas), dan Laissez-Faire (cocok tim sangat kompeten & mandiri, risiko hilang arah).',
    optionExplanations: [
      'Keliru: gaya Otoriter lebih cocok untuk situasi darurat dan berisiko menurunkan keterlibatan anggota.',
      'Keliru: Laissez-Faire hanya efektif untuk tim yang sangat kompeten dan mandiri, serta berisiko kehilangan arah.',
      'Keliru: Controlling adalah gaya komunikasi satu arah, bukan gaya kepemimpinan terbaik bagi kader/komunitas.',
      'Benar: gaya Demokratis disebut secara eksplisit paling efektif bagi mahasiswa, kader, dan proyek komunitas.',
      'Keliru: Withdrawal adalah gaya komunikasi menghindar, bukan gaya kepemimpinan efektif.',
    ],
  },
  {
    id: 'ilkom-b-070',
    deckId: 'organisasi',
    topic: 'Komunikasi Organisasi',
    slideRef: 'PPT 6 · Slide 38–41',
    bloom: 'C3',
    question:
      'Saat menangani konflik jadwal jaga antaranggota tim gizi, ketua mengajak kedua pihak berdiskusi mencari solusi terbaik yang saling menguntungkan (win–win solution). Dalam lima gaya penanganan konflik Thomas–Kilmann, pendekatan paling ideal ini disebut apa?',
    options: [
      'Avoiding (menghindari)',
      'Accommodating (mengalah)',
      'Collaborating (menang)',
      'Competing (menang-kalah)',
      'Compromising (kompromi)',
    ],
    correct: 2,
    explanation:
      'Lima gaya penanganan konflik Thomas–Kilmann: Avoiding (hindari saat masalah kecil/emosi tinggi), Accommodating (mengalah demi jaga hubungan), Competing (tegas menang-kalah, cepat tapi risiko rusak hubungan), Compromising (kedua pihak mengalah sedikit), dan Collaborating (kolaborasi menang-menang, paling ideal mencari solusi terbaik).',
    optionExplanations: [
      'Keliru: Avoiding berarti menghindari konflik, cocok saat konflik kecil atau emosi masih tinggi.',
      'Keliru: Accommodating berarti mengalah demi menjaga hubungan namun dapat mengurangi efektivitas.',
      'Benar: Collaborating adalah gaya menang-menang (win–win) yang dinilai paling ideal untuk menemukan solusi terbaik.',
      'Keliru: Competing bersifat tegas menang-kalah dan berisiko merusak hubungan antarpihak.',
      'Keliru: Compromising meminta kedua pihak sama-sama mengalah sedikit, bukan solusi menang-menang penuh.',
    ],
  },
];
