import { slideRef } from './manifest.js';

// 25 Soal Latihan/Ujian HOTS Bagian 1 (sos-l-001 .. sos-l-025)
// Kunci seimbang: 5x A, 5x B, 5x C, 5x D, 5x E | Panjang opsi & polaritas terjaga ketat.

export const LATIHAN_PART_1 = [
  // ================= HOTS 1: TABU MAKANAN & ASPEK GIZI (10 SOAL) =================
  {
    id: 'sos-l-001',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C4',
    question:
      'Seorang ahli gizi membandingkan dua wilayah binaan: di Wilayah A, ibu nifas menghindari telur dan ikan laut selama 40 hari karena dianggap menimbulkan bau amis; di Wilayah B, warga Hindu menghindari daging sapi sepanjang hayat namun rutin makan ayam, telur, dan ikan. Analisis risiko gizi yang paling tepat adalah?',
    options: [
      'Wilayah A lebih rawan defisit protein-omega-3 pada masa nifas karena minim substitusi hewani.',
      'Wilayah B lebih rawan mengalami anemia maternal kronis akibat sifat permanen pantangan sapi.',
      'Kedua wilayah memikul risiko defisiensi mikronutrien setara akibat hilangnya sumber hewani.',
      'Wilayah A memiliki tingkat kerentanan lebih ringan karena durasi pantangan terbatas 40 hari.',
      'Wilayah B berisiko lebih berat pada neurodevelopment bayi karena rendahnya asupan besi heme.',
    ],
    correct: 0,
    explanation:
      'Dampak gizi suatu tabu ditentukan oleh ketersediaan substitusi pangan bergizi pada kelompok rentan. Di Wilayah A, pantangan telur dan ikan saat nifas tanpa pengganti hewani jauh lebih berisiko dibandingkan tabu sapi permanen di Wilayah B yang memiliki substitusi ayam, telur, dan ikan.',
    optionExplanations: [
      'Benar: ketiadaan substitusi hewani saat fase kebutuhan tinggi (nifas) membuat tabu sementara jauh lebih berisiko.',
      'Keliru: keberadaan substitusi ayam, ikan, dan telur pada kasus Hindu Bali menekan risiko anemia secara bermakna.',
      'Keliru: dampak kedua wilayah berbeda jauh karena ketersediaan sumber protein penggantinya berbeda.',
      'Keliru: masa 40 hari nifas adalah fase pemulihan jaringan dan laktasi yang sangat sensitif terhadap defisit protein.',
      'Keliru: neurodevelopment bayi sangat bergantung pada omega-3 ikan yang justru tersedia di Wilayah B.',
    ],
    slideImg: slideRef('tabu', 9, 'reference'),
  },
  {
    id: 'sos-l-002',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C5',
    question:
      'Di desa pesisir, tokoh adat menetapkan larangan menangkap penyu dan kerang selama musim bertelur, sedangkan di desa tetangga remaja putri menghindari daging kambing karena dipercaya memicu "darah panas". Berdasarkan kerangka Harris (1985) dan klasifikasi enam jenis tabu, perbandingan paling akurat keduanya adalah?',
    options: [
      'Kasus pertama tergolong tabu medis berbasis kesehatan cerna; kasus kedua adalah tabu ekologis iklim.',
      'Kasus pertama tergolong tabu ekologis penjaga stok pangan; kasus kedua adalah tabu kultural berisiko anemia.',
      'Kasus pertama tergolong tabu ritual penyucian komunal; kasus kedua adalah tabu religius kitab suci.',
      'Kasus pertama tergolong tabu status berbasis jabatan adat; kasus kedua adalah adaptasi pencegah parasit.',
      'Kasus pertama tergolong tabu kultural kalender tanam; kasus kedua adalah tabu fisiologis pengatur lemak.',
    ],
    correct: 1,
    explanation:
      'Larangan panen saat musim bertelur adalah tabu ekologis yang sejalan dengan tesis Harris (1985) tentang perlindungan sumber daya alam, sedangkan pantang daging kambing pada remaja putri (seperti kasus Suku Sasak Lombok) adalah tabu kultural yang berisiko menurunkan asupan zat besi.',
    optionExplanations: [
      'Keliru: larangan panen saat bertelur adalah tabu ekologis, bukan tabu medis saluran cerna.',
      'Benar: keduanya kontras antara fungsi konservasi SDA (tabu ekologis) dan pantangan adat pemicu risiko anemia remaja putri.',
      'Keliru: larangan panen musim bertelur bukan ritual penyucian, dan alasan "darah panas" bersifat kultural.',
      'Keliru: hierarki jabatan adat merupakan ciri Polinesia/Melanesia, bukan konservasi musim bertelur.',
      'Keliru: alasan "darah panas" bukan indikasi klinis pengatur lemak (tabu fisiologis).',
    ],
    slideImg: slideRef('tabu', 5, 'reference'),
  },
  {
    id: 'sos-l-003',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C4',
    question:
      'Sebuah komunitas agraris di India menjalankan pola makan vegetarian secara turun-temurun berdasarkan nilai keagamaan. Dalam tinjauan dampak positif dan negatif tabu makanan terhadap gizi, profil risiko yang paling akurat bagi komunitas tersebut adalah?',
    options: [
      'Memperoleh proteksi penuh terhadap gangguan mikronutrien berkat tingginya serat dan fitokimia nabati.',
      'Berisiko mengalami akumulasi berlebih vitamin B12 serta omega-3 akibat fermentasi serealia harian.',
      'Berpotensi menekan risiko penyakit degeneratif, namun rentan defisiensi besi dan vitamin B12.',
      'Berisiko memicu peningkatan tajam lemak jenuh darah akibat substitusi penuh kacang-kacangan lokal.',
      'Memperoleh kecukupan besi heme optimal dari kombinasi umbi-umbian dan bumbu rempah tradisional.',
    ],
    correct: 2,
    explanation:
      'Slide Dampak Positif dan Kasus Dunia (India Hindu) menunjukkan sisi ganda vegetarianisme: pola makan rendah lemak dan tinggi serat membantu menekan penyakit degeneratif, namun rentan defisiensi zat besi (Fe) dan vitamin B12 apabila tidak direncanakan baik.',
    optionExplanations: [
      'Keliru: diet nabati ketat tetap rentan terhadap defisiensi vitamin B12 dan bioavailabilitas besi non-heme rendah.',
      'Keliru: vitamin B12 hampir eksklusif berasal dari pangan hewani sehingga risikonya adalah defisiensi, bukan kelebihan.',
      'Benar: pernyataan ini merangkum manfaat protektif PTM sekaligus kerentanan Fe dan B12 secara tepat.',
      'Keliru: kacang-kacangan justru didominasi lemak tak jenuh dan serat, bukan pemicu lonjakan lemak jenuh.',
      'Keliru: besi heme bersumber dari pangan hewani, sedangkan umbi dan rempah memasok besi non-heme.',
    ],
    slideImg: slideRef('tabu', 11, 'reference'),
  },
  {
    id: 'sos-l-004',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C5',
    question:
      'Seorang ahli gizi mendapati anemia tinggi pada ibu hamil di komunitas pedalaman yang memegang pantangan ikan dan telur karena diyakini memicu "bau amis" persalinan (serupa kasus Suku Dani/Jawa tradisional). Intervensi gizi sensitif budaya yang paling strategis pada tahap awal adalah?',
    options: [
      'Mengusulkan peraturan desa bersanksi administratif bagi keluarga yang masih menerapkan pantangan ikan.',
      'Menganjurkan ibu hamil mengonsumsi telur secara tertutup terpisah dari keluarga guna menghindari konflik.',
      'Mendistribusikan modul biokimia asam lemak omega-3 agar ibu memahami kekeliruan kepercayaan lokalnya.',
      'Melibatkan tokoh adat dan keluarga mencari substitusi protein lokal sambil mengedukasi olahan tak amis.',
      'Menyetujui pantangan telur serta menyarankan penambahan porsi karbohidrat nasi guna mengejar berat janin.',
    ],
    correct: 3,
    explanation:
      'Pendekatan sosioantropologi gizi melibatkan tokoh adat dan pengambil keputusan keluarga untuk menyepakati substitusi protein lokal yang diterima budaya sambil mengedukasi pengolahan bergizi yang mengurangi aroma amis.',
    optionExplanations: [
      'Keliru: sanksi administratif bersifat koersif dan cenderung memicu resistensi kultural.',
      'Keliru: anjuran makan diam-diam merusak kepercayaan keluarga dan tidak mengubah norma pengasuhan.',
      'Keliru: modul biokimia satu arah kurang menyentuh akar nilai budaya dan struktur pengambilan keputusan keluarga.',
      'Benar: kolaborasi tokoh adat/keluarga, substitusi lokal, dan teknik olah tepat merupakan strategi sensitif budaya.',
      'Keliru: tambahan karbohidrat nasi tidak menggantikan defisit protein, besi, dan omega-3 ibu hamil.',
    ],
    slideImg: slideRef('tabu', 13, 'reference'),
  },
  {
    id: 'sos-l-005',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C4',
    question:
      'Bandingkan penolakan ikan pada Suku Masai di Kenya karena dianggap makanan "orang miskin" dengan larangan daging hewan darat pada masyarakat Jepang zaman Edo karena pengaruh Buddhis. Mengapa luaran gizi keduanya berkebalikan?',
    options: [
      'Suku Masai menghuni kawasan pesisir yang kaya hasil laut, sedangkan Jepang Edo beriklim sabana kering.',
      'Masyarakat Jepang Edo turut melarang seluruh ikan laut, sedangkan Suku Masai mengonsumsi kerang rutin.',
      'Suku Masai mencukupi kebutuhan DHA dari jagung kering, sedangkan Jepang Edo kekurangan protein hewani.',
      'Masyarakat Jepang Edo membatasi pantangan pada balita, sedangkan Suku Masai menerapkannya saat kemarau.',
      'Tabu daging di Jepang mengarahkan ke ikan kaya omega-3, sedangkan tabu Masai menutup protein alternatif.',
    ],
    correct: 4,
    explanation:
      'Di Jepang zaman Edo, larangan daging darat mendorong pola makan berbasis ikan yang kaya omega-3; sebaliknya, penolakan ikan pada Suku Masai di wilayah tandus menutup akses sumber protein hewani alternatif yang penting.',
    optionExplanations: [
      'Keliru: kondisi geografisnya terbalik—Jepang merupakan negara maritim, sedangkan wilayah Masai relatif tandus.',
      'Keliru: Jepang zaman Edo justru mengandalkan ikan dan hasil laut, bukan melarangnya.',
      'Keliru: jagung bukan sumber DHA/EPA omega-3, dan masyarakat Edo memperoleh protein tinggi dari ikan.',
      'Keliru: kedua pantangan tersebut berlaku lintas usia sebagai norma budaya masing-masing.',
      'Benar: arah substitusi pangan akibat tabu menentukan apakah dampaknya protektif (omega-3) atau merugikan.',
    ],
    slideImg: slideRef('tabu', 12, 'reference'),
  },
  {
    id: 'sos-l-006',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C4',
    question:
      'Dalam kajian kasus Indonesia, mengapa pantangan daging babi pada kelompok Kristen tertentu di NTT (adopsi norma sosial) serta pantangan nanas pada ibu hamil di Minangkabau dinilai berdampak gizi "tidak signifikan"?',
    options: [
      'Zat gizi bahan yang dipantang mudah tergantikan oleh pangan lokal lain yang diterima budaya setempat.',
      'Komposisi kimia daging babi dan nanas tergolong miskin zat gizi esensial bagi metabolisme manusia.',
      'Durasi penerapan kedua pantangan tersebut terbatas pada tiga hari menjelang hari besar keagamaan.',
      'Pemerintah daerah setempat mewajibkan fortifikasi mikronutrien pada seluruh bahan pangan kemasan.',
      'Kebutuhan vitamin C dan protein kedua kelompok tercukupi secara alami lewat sintesis endogen tubuh.',
    ],
    correct: 0,
    explanation:
      'Baik pada kasus NTT (protein nabati/hewani lain tersedia) maupun Minangkabau (buah lain mencukupi vitamin & serat), dampak gizi tabu minimal selama zat gizi yang dihindari mudah disubstitusi pangan lokal yang diterima budaya.',
    optionExplanations: [
      'Benar: kemudahan substitusi zat gizi oleh alternatif lokal yang diterima menjadikan dampak gizinya minimal.',
      'Keliru: daging babi kaya protein/lemak dan nanas kaya vitamin C serta serat.',
      'Keliru: pantangan nanas berlangsung selama kehamilan dan norma sosial NTT berlaku terus-menerus.',
      'Keliru: faktor penentu utamanya adalah ketersediaan substitusi pangan lokal, bukan fortifikasi kemasan.',
      'Keliru: manusia memerlukan asupan eksternal untuk vitamin C dan asam amino esensial.',
    ],
    slideImg: slideRef('tabu', 10, 'reference'),
  },
  {
    id: 'sos-l-007',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C4',
    question:
      'Di sebuah komunitas adat, potongan daging buruan utama dikhususkan bagi kepala suku dan tetua laki-laki, sementara perempuan menghindari telur demi kelancaran persalinan. Dalam taksonomi enam jenis tabu makanan, fenomena ganda ini paling tepat diklasifikasikan sebagai?',
    options: [
      'Tabu ekologis pelestari satwa buruan serta tabu medis pencegah alergi protein.',
      'Tabu sosial berbasis status dan gender yang mempersempit akses protein perempuan.',
      'Tabu ritual persiapan panen yang berlangsung singkat menjelang upacara tahunan.',
      'Tabu religius universal kitab suci yang menjamin pemerataan pangan rumah tangga.',
      'Tabu fisiologis klinis guna menstabilkan profil lipid darah perempuan usia subur.',
    ],
    correct: 1,
    explanation:
      'Hak eksklusif kepala suku atas daging buruan serta larangan telur bagi perempuan adalah contoh langsung tabu sosial (status/gender) pada slide 5 yang memicu ketimpangan akses protein hewani.',
    optionExplanations: [
      'Keliru: tidak ada motif konservasi musim kawin maupun diagnosis alergi medis pada aturan tersebut.',
      'Benar: pembedaan hak makan berdasar jabatan adat dan gender adalah wujud tabu sosial status-gender.',
      'Keliru: pembatasan akses protein hewani pada perempuan berisiko nyata terhadap anemia dan BBLR.',
      'Keliru: aturan ini bersumber pada hierarki adat dan norma gender lokal, bukan doktrin religius universal.',
      'Keliru: pantangan telur adat didasarkan keyakinan persalinan, bukan terapi kolesterol klinis.',
    ],
    slideImg: slideRef('tabu', 5, 'reference'),
  },
  {
    id: 'sos-l-008',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C4',
    question:
      'Pada mekanisme "perpetuasi kemiskinan gizi lintas generasi", ibu hamil yang kekurangan zat besi akibat pantang daging merah berisiko melahirkan bayi BBLR. Mengapa intervensi pemberian makanan tambahan pada bayi setelah lahir saja dinilai belum memutus akar siklus tersebut?',
    options: [
      'Bayi BBLR mengalami gangguan enzimatik menetap sehingga sulit menyerap protein hewani dari MP-ASI.',
      'Program pemberian makanan tambahan bayi umumnya ditolak komunitas yang menganut pantangan daging.',
      'Norma tabu pada remaja putri dan ibu hamil tetap bertahan sehingga siklus anemia-BBLR berulang.',
      'Kejadian berat lahir rendah lebih dominan dipengaruhi tinggi badan ayah daripada status gizi ibu.',
      'Makanan tambahan pemulihan bayi berfokus memasok energi karbohidrat dengan porsi mikronutrien minim.',
    ],
    correct: 2,
    explanation:
      'Akar perpetuasi lintas generasi adalah bertahannya norma tabu pada kelompok rentan (remaja putri & ibu hamil). Tanpa memperbaiki pola konsumsi dan kepercayaan di hulu, siklus anemia maternal -> BBLR akan terus terulang pada generasi berikutnya.',
    optionExplanations: [
      'Keliru: bayi BBLR tetap mampu mencerna protein hewani secara bertahap sesuai usia MP-ASI.',
      'Keliru: masalah utamanya adalah berulangnya tabu di hulu (maternal), bukan penolakan otomatis PMT bayi.',
      'Benar: selama norma tabu sumber Fe/protein pada remaja putri dan ibu hamil bertahan, siklus akan berulang.',
      'Keliru: status gizi dan hemoglobin ibu hamil merupakan determinan kuat berat lahir bayi.',
      'Keliru: PMT pemulihan modern dirancang padat energi, protein, dan mikronutrien.',
    ],
    slideImg: slideRef('tabu', 7, 'reference'),
  },
  {
    id: 'sos-l-009',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C4',
    question:
      'Larangan konsumsi babi ditemukan baik pada peradaban Mesir Kuno maupun Yahudi Kuno (Taurat/Kitab Imamat). Namun, spesifikasi tambahan yang membedakan aturan Yahudi Kuno dalam slide Peradaban Kuno adalah?',
    options: [
      'Larangan menyantap jenis ikan Sungai Nil tertentu yang dikaitkan dengan simbol dewa-dewi.',
      'Penetapan sapi sebagai hewan suci simbol kehidupan yang dihormati sepanjang generasi.',
      'Pantangan menyantap hewan darat tertentu saat masa berkabung untuk menghormati leluhur.',
      'Ketentuan hewan berkuku belah dan ikan tanpa sisik demi menjaga kesucian serta kebersihan.',
      'Pembatasan hasil laut tertentu bagi perempuan untuk menjaga hierarki sosial kepala suku.',
    ],
    correct: 3,
    explanation:
      'Slide 4 membedakan: Mesir Kuno (babi & ikan Sungai Nil terkait dewa/najis) vs Yahudi Kuno/Taurat Kitab Imamat (babi, hewan berkuku belah, ikan tanpa sisik demi kesucian dan kebersihan).',
    optionExplanations: [
      'Keliru: ikan Sungai Nil dan dewa-dewi merujuk pada tradisi Mesir Kuno.',
      'Keliru: sapi sebagai hewan suci simbol kehidupan adalah ciri Hindu India.',
      'Keliru: pantangan hewan saat duka demi leluhur merupakan ciri Suku Batak dan Toraja.',
      'Benar: hewan berkuku belah dan ikan tanpa sisik adalah spesifikasi khas Taurat Kitab Imamat.',
      'Keliru: pembatasan hasil laut demi hierarki kepala suku merupakan ciri Polinesia & Melanesia.',
    ],
    slideImg: slideRef('tabu', 4, 'reference'),
  },
  {
    id: 'sos-l-010',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C5',
    question:
      'Seorang balita usia 2 tahun mengalami berat badan kurang dan anemia ringan; keluarganya memantang telur karena dianggap "panas" serta udang karena takut gatal. Di antara lima tindakan konselor gizi berikut, manakah yang justru mencerminkan kesalahan pendekatan komunikasi lintas budaya?',
    options: [
      'Menggali makna kepercayaan keluarga lebih dahulu sebelum menyusun daftar pengganti lauk harian.',
      'Menawarkan uji coba porsi kecil hati ayam atau ikan air tawar yang diterima sebagai sumber Fe.',
      'Melibatkan nenek dan ayah dalam konseling karena keduanya turut menentukan komposisi menu anak.',
      'Menjelaskan hubungan protein-zat besi dan pertumbuhan balita memakai bahasa daerah yang akrab.',
      'Menegur keyakinan keluarga sebagai mitos keliru di ruang konseling agar pantangan segera dihentikan.',
    ],
    correct: 4,
    explanation:
      'Menegur atau menyalahkan keyakinan budaya keluarga secara konfrontatif memicu resistensi psikologis; konseling sensitif budaya menggali makna kepercayaan, melibatkan pengambil keputusan keluarga, dan menawarkan alternatif bergizi yang diterima.',
    optionExplanations: [
      'Keliru: menggali makna kepercayaan adalah langkah asesmen sosial budaya yang tepat.',
      'Keliru: menawarkan substitusi protein-Fe yang diterima budaya adalah strategi kompromi efektif.',
      'Keliru: melibatkan nenek dan ayah tepat mengingat struktur kewenangan pangan keluarga.',
      'Keliru: penjelasan sederhana dengan bahasa akrab membantu pemahaman tanpa mengintimidasi.',
      'Benar: pendekatan menghakimi dan menegur tradisi keluarga merupakan kesalahan fatal dalam konseling lintas budaya.',
    ],
    slideImg: slideRef('tabu', 13, 'reference'),
  },

  // ================= HOTS 2: NILAI SOSIAL PANGAN & MAKANAN (10 SOAL) =================
  {
    id: 'sos-l-011',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C4',
    question:
      'Bandingkan pola interaksi manusia dengan alam pada Fase Ekstraksi, Fase Ekstraksi & Rehabilitasi/Regenerasi, dan Fase Produksi & Sintesis Teknokimia. Alur historis yang paling tepat menggambarkan ketiganya adalah?',
    options: [
      'Mengambil langsung dari alam, berlanjut budidaya dan olahan, hingga produksi industri sintesis.',
      'Mengonsumsi produk olahan pabrik, berlanjut pertanian menetap, hingga kembali berburu hewan besar.',
      'Mengandalkan budidaya serealia, berlanjut sintesis kimia murni, hingga meramu tanaman liar hutan.',
      'Mengonsumsi daging mentah, berlanjut perdagangan rempah antarbenua, hingga penghentian peternakan.',
      'Mengelola rantai pendingin modern, berlanjut penggembalaan ternak, hingga pengurangan pangan olahan.',
    ],
    correct: 0,
    explanation:
      'Evolusi pola hidangan bergerak dari Fase 1 (Ekstraksi: mengambil dari alam tanpa memperbaiki), Fase 2 (Ekstraksi & Rehabilitasi/Regenerasi: menggembala, bertani, beternak + makanan olahan), menuju Fase 3 (Produksi & Sintesis Teknokimia: hasil olahan industri).',
    optionExplanations: [
      'Benar: urutan historisnya tepat dari ekstraksi alam -> budidaya/regenerasi -> produksi industri teknokimia.',
      'Keliru: urutan fase terbalik; hasil olahan industri baru hadir pada Fase 3.',
      'Keliru: berburu dan meramu berada pada Fase 1, bukan fase terakhir setelah sintesis kimia.',
      'Keliru: peternakan justru tumbuh di Fase 2 dan berlanjut di Fase 3.',
      'Keliru: rantai pendingin adalah teknologi modern, bukan fase prasejarah sebelum penggembalaan.',
    ],
    slideImg: slideRef('nilai', 4, 'reference'),
  },
  {
    id: 'sos-l-012',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C5',
    question:
      'Kampanye konsumsi ikan lokal yang disampaikan kepala dinas di sebuah kecamatan mendapat respons rendah. Sebaliknya, saat pengusaha kuliner daerah yang populer dan tokoh pengajian setempat mempromosikan kebiasaan makan ikan tiap pekan, pembelian ikan di pasar melonjak. Mekanisme sosial yang menjelaskan kontras ini adalah?',
    options: [
      'Fungsi gastronomi yang seketika mengubah preferensi cita rasa lidah warga dalam beberapa hari.',
      'Pengaruh pendapat tokoh tidak resmi berbasis popularitas dan kearifan melampaui pejabat resmi.',
      'Kewenangan struktural pemerintah melalui subsidi harga pasar yang mendorong perubahan perilaku.',
      'Fungsi religi dan magis yang mewajibkan warga membeli lauk laut melalui figur keagamaan lokal.',
      'Perubahan demografi ukuran rumah tangga yang memperbesar alokasi belanja protein per kapita.',
    ],
    correct: 1,
    explanation:
      'Slide 7 menegaskan bahwa pendapat tokoh tidak resmi (yang bersumber dari popularitas, kekayaan, status sosial, atau kearifan/pengalaman) sering kali mampu mengalahkan pengaruh tokoh atau pejabat resmi.',
    optionExplanations: [
      'Keliru: fungsi gastronomi berkaitan dengan kenikmatan sensorik budaya, bukan kredibilitas komunikator.',
      'Benar: legitimasi sosial tokoh tidak resmi sering lebih persuasif dibanding pejabat formal.',
      'Keliru: dalam kasus ini pesan pejabat resmi justru kalah efektif dibanding figur tidak resmi.',
      'Keliru: tidak ada kewajiban magis untuk membeli ikan dari figur keagamaan dalam kasus tersebut.',
      'Keliru: kasus tidak melibatkan perubahan jumlah anggota rumah tangga.',
    ],
    slideImg: slideRef('nilai', 7, 'reference'),
  },
  {
    id: 'sos-l-013',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C4',
    question:
      'Di rumah tangga yang dihuni pasangan muda, bayi 7 bulan, dan ibu mertua (nenek), sang ibu muda telah memahami konseling MP-ASI kaya protein hewani. Namun di dapur, bayi tetap diberi pisang kerok dan bubur encer karena nenek menilai ikan dan daging terlalu berat bagi perut bayi. Hambatan struktural paling tepat pada kasus ini adalah?',
    options: [
      'Keterbatasan pendidikan formal ibu muda dalam memahami informasi zat gizi dari tenaga kesehatan.',
      'Tekanan kelompok referensi sebaya yang mendorong penggunaan makanan pendamping ASI instan.',
      'Otoritas nenek dalam menentukan pola makan anak pada keluarga muda yang tinggal serumah.',
      'Fungsi komunikasi sosial makanan yang mengharuskan penyajian bubur encer saat kerabat datang.',
      'Kontrol tidak langsung ayah terhadap tingkat kepedasan dan cita rasa menu harian keluarga.',
    ],
    correct: 2,
    explanation:
      'Slide 6 menekankan bahwa pada keluarga muda yang tinggal serumah dengan orang tua, nenek sering berkuasa menentukan makanan anak, ibu hamil, dan ibu menyusui sehingga konseling perlu turut melibatkan nenek.',
    optionExplanations: [
      'Keliru: ibu muda sudah memahami konseling, tetapi pelaksanaannya terbentur kewenangan di rumah.',
      'Keliru: pisang kerok dan bubur encer merupakan praktik tradisi, bukan pengaruh produk instan sebaya.',
      'Benar: struktur kekuasaan multigenerasi menempatkan nenek sebagai penentu utama makan bayi serumah.',
      'Keliru: motif pemberian pisang kerok adalah keyakinan cerna bayi, bukan fungsi hospitality tamu.',
      'Keliru: kontrol selera ayah bukan penyebab langsung pemberian pisang kerok pada bayi 7 bulan.',
    ],
    slideImg: slideRef('nilai', 6, 'reference'),
  },
  {
    id: 'sos-l-014',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C4',
    question:
      'Dua keluarga memiliki pendapatan bulanan setara Rp4.500.000. Keluarga P terdiri dari 4 jiwa dengan ibu bekerja paruh waktu; Keluarga Q terdiri dari 8 jiwa (orang tua, 4 anak, dan 2 kerabat) dengan ibu rumah tangga. Berdasarkan determinan sosial rumah tangga, prediksi asupan per kapita yang paling akurat adalah?',
    options: [
      'Keluarga Q cenderung lebih baik asupan per kapitanya berkat waktu memasak ibu lebih panjang.',
      'Kedua keluarga memperoleh kecukupan energi-protein per kapita identik karena pendapatan sama.',
      'Keluarga P cenderung menurun kualitas konsumsinya akibat berkurangnya alokasi belanja pangan ibu.',
      'Keluarga P berpeluang lebih baik karena tanggungan kecil dan pendapatan ibu banyak dialokasikan ke pangan.',
      'Keluarga Q terhindar dari penurunan asupan per kapita karena batas kritis baru muncul di atas 10 jiwa.',
    ],
    correct: 3,
    explanation:
      'Dua determinan rumah tangga bekerja bersamaan: jumlah anggota >6 orang menurunkan asupan energi-protein per kapita, sedangkan ibu bekerja cenderung mengalokasikan proporsi penghasilannya lebih besar untuk belanja pangan seluruh rumah tangga.',
    optionExplanations: [
      'Keliru: dengan pendapatan sama dibagi 8 jiwa (>6 orang), alokasi pangan per kapita Keluarga Q jauh menyempit.',
      'Keliru: pendapatan nominal sama tidak menghasilkan kecukupan per kapita sama jika tanggungan dua kali lipat.',
      'Keliru: materi justru mencatat kenaikan penghasilan ibu bekerja cenderung memperbaiki konsumsi seluruh RT.',
      'Benar: tanggungan lebih kecil (4 vs 8 jiwa) ditambah kecenderungan alokasi pangan ibu menguntungkan Keluarga P.',
      'Keliru: prevalensi defisit tertinggi dalam materi justru berada pada rumah tangga beranggotakan >6 orang.',
    ],
    slideImg: slideRef('nilai', 10, 'reference'),
  },
  {
    id: 'sos-l-015',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C4',
    question:
      'Perhatikan empat contoh praktik pangan: (1) Roti putih sebagai penanda kelas atas di Eropa, (2) Pengutamaan daging terbaik bagi ayah pencari nafkah, (3) Penyajian makanan nadzar setelah sembuh sakit, (4) Selera masakan pedas berempah di Indonesia. Urutan klasifikasi Almatsier (2002) yang tepat adalah?',
    options: [
      '(1) Komunikasi sosial, (2) Arti budaya, (3) Status sosial, (4) Fungsi religi & magis.',
      '(1) Simbol kekuasaan, (2) Status sosial, (3) Gastronomic function, (4) Komunikasi sosial.',
      '(1) Arti budaya, (2) Komunikasi sosial, (3) Simbol kekuasaan, (4) Gastronomic function.',
      '(1) Gastronomic function, (2) Fungsi religi, (3) Status sosial, (4) Simbol kekuasaan.',
      '(1) Status sosial, (2) Simbol kekuasaan, (3) Komunikasi sosial, (4) Gastronomic function.',
    ],
    correct: 4,
    explanation:
      'Menurut Almatsier (2002): (1) roti putih = Pernyataan Status Sosial, (2) pengutamaan makanan ayah = Simbol Kekuasaan & Kekuatan, (3) makanan nadzar = Fungsi Komunikasi (dengan Yang Maha Kuasa), (4) selera pedas/rempah Indonesia = Gastronomic Function.',
    optionExplanations: [
      'Keliru: roti putih adalah status sosial dan masakan pedas Indonesia adalah gastronomic function.',
      'Keliru: roti putih adalah status sosial, sedangkan prioritas ayah adalah simbol kekuasaan.',
      'Keliru: urutan fungsi (1), (2), dan (3) tertukar dari klasifikasi Almatsier.',
      'Keliru: roti putih bukan gastronomi dan makanan nadzar diklasifikasikan di fungsi komunikasi.',
      'Benar: keempat pasangan contoh dan kategori fungsi sosial Almatsier (2002) tepat seluruhnya.',
    ],
    slideImg: slideRef('nilai', 19, 'reference'),
  },
  {
    id: 'sos-l-016',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C4',
    question:
      'Program diversifikasi pangan dari beras putih ke roti gandum utuh dan umbi berserat tinggi terhambat karena warga menilai roti berwarna cokelat serta singkong sebagai "makanan kelas bawah", sedangkan roti putih dipandang lebih bergengsi. Menurut kerangka Almatsier (2002), paradoks gizi-sosial ini bersumber dari?',
    options: [
      'Fungsi pernyataan status sosial yang mengaitkan prestise dengan pangan rafinasi rendah serat.',
      'Gastronomic function yang menurunkan daya cerna enzim amilase terhadap pati umbi lokal.',
      'Fungsi religi dan magis yang membatasi konsumsi serealia berwarna cokelat di luar upacara.',
      'Pengaruh tokoh tidak resmi yang menyamakan densitas mikronutrien dengan tingkat keputihan bahan.',
      'Kewenangan pemerintah daerah yang mengalihkan subsidi pangan ke komoditas terigu impor putih.',
    ],
    correct: 0,
    explanation:
      'Sama seperti kasus white bread vs brown bread di Eropa (Almatsier, 2002), fungsi pernyataan status sosial mendorong masyarakat memilih pangan berprestise meski secara gizi lebih rendah serat dibanding pangan yang distigma "kelas bawah".',
    optionExplanations: [
      'Benar: prestise status sosial sering berlawanan arah dengan keunggulan serat dan mikronutrien pangan utuh.',
      'Keliru: enzim amilase manusia mencerna pati umbi-umbian lokal dengan baik.',
      'Keliru: penolakan ini berakar pada stigma kelas ekonomi/prestise, bukan larangan religi-magis.',
      'Keliru: persoalannya adalah persepsi prestise status sosial masyarakat, bukan ajaran tokoh tidak resmi.',
      'Keliru: fokus paradoks pada soal adalah nilai prestise budaya sebagaimana contoh white bread vs brown bread.',
    ],
    slideImg: slideRef('nilai', 19, 'reference'),
  },
  {
    id: 'sos-l-017',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C4',
    question:
      'Di sebagian keluarga tradisional, lauk hewani terbaik didahulukan untuk ayah sebagai pencari nafkah utama, sementara ibu hamil dan balita menyantap bagian sisa setelahnya. Mengapa manifestasi "Simbol Kekuasaan dan Kekuatan" ini menjadi sorotan penting dalam gizi masyarakat?',
    options: [
      'Ayah yang bekerja di sektor publik memiliki kebutuhan protein harian paling rendah di keluarga.',
      'Ketimpangan distribusi intrarumah tangga memicu defisit gizi bumil-balita meski stok pangan cukup.',
      'Pengutamaan porsi ayah memperpanjang durasi memasak ibu sehingga jadwal makan menjadi mundur.',
      'Pola distribusi tersebut dominan muncul pada keluarga kaya sehingga berdampak pada kelebihan gizi.',
      'Kebutuhan besi dan protein per kilogram berat badan balita lebih kecil dibandingkan pria dewasa.',
    ],
    correct: 1,
    explanation:
      'Ketersediaan pangan di tingkat rumah tangga tidak menjamin kecukupan setiap individu bila distribusi intrarumah tangga timpang; prioritas eksklusif pada ayah berisiko membuat ibu hamil dan balita kekurangan protein dan zat besi kritis.',
    optionExplanations: [
      'Keliru: ayah tetap membutuhkan protein, namun pembagian tidak boleh mengorbankan kelompok rentan.',
      'Benar: ketimpangan distribusi intrarumah tangga menyebabkan defisit pada bumil/balita meski pangan keluarga tersedia.',
      'Keliru: masalah utamanya adalah ketimpangan alokasi zat gizi antaranggota, bukan durasi memasak.',
      'Keliru: dampak paling berat justru terjadi pada rumah tangga berpendapatan terbatas dengan lauk terbatas.',
      'Keliru: kebutuhan zat gizi per kg berat badan pada balita dan ibu hamil justru sangat tinggi.',
    ],
    slideImg: slideRef('nilai', 20, 'reference'),
  },
  {
    id: 'sos-l-018',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C4',
    question:
      'Seorang peneliti memetakan empat simbol pangan dalam kajian fungsi religi dan magis Nusantara: Padi (Dewi Sri), Sagu ("Agustina"), Singkong, dan Jagung (Madura). Manakah pasangan simbol dan makna budaya yang KELIRU?',
    options: [
      'Padi (Dewi Sri) -> melambangkan filosofi semakin berisi semakin merunduk sebagai kerendahan hati.',
      'Sagu ("Agustina") -> dipersonifikasikan sebagai wanita sehingga pemanenannya dilakukan laki-laki.',
      'Jagung (Madura) -> melambangkan keluwesan konsumen menyesuaikan diri karena tumbuh di mana saja.',
      'Singkong -> melambangkan kemampuan konsumen beradaptasi di berbagai tempat dan kondisi lahan.',
      'Kambing (Akikah) -> merepresentasikan fungsi religi dan magis dalam rangkaian upacara siklus hidup.',
    ],
    correct: 2,
    explanation:
      'Keluwesan menyesuaikan diri karena dapat ditanam di mana-mana adalah simbol SINGKONG; sedangkan JAGUNG pada masyarakat Madura melambangkan ikatan genealogis yang kuat seperti butiran jagung tersusun rapi di bonggol.',
    optionExplanations: [
      'Keliru (pernyataan benar): padi/Dewi Sri memang membawa filosofi makin berisi makin merunduk.',
      'Keliru (pernyataan benar): sagu "Agustina" memang dilarang dipanen perempuan dan dipanen laki-laki.',
      'Benar (inilah pasangan yang KELIRU): jagung Madura melambangkan ikatan genealogis kuat, bukan keluwesan tumbuh di mana saja.',
      'Keliru (pernyataan benar): singkong melambangkan kemudahan konsumen menyesuaikan diri.',
      'Keliru (pernyataan benar): kambing untuk akikah termasuk contoh fungsi religi dan magis.',
    ],
    slideImg: slideRef('nilai', 15, 'reference'),
  },
  {
    id: 'sos-l-019',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C4',
    question:
      'Merek minuman kopi kekinian menampilkan figur profesional muda mapan dalam kampanye iklan sehingga pelajar dan pekerja pemula terdorong membelinya demi merasa setara dalam pergaulan. Determinan sosial utama yang dieksploitasi kampanye tersebut adalah?',
    options: [
      'Fungsi religi dan magis minuman berkafein dalam ritual peralihan usia dewasa muda.',
      'Kewenangan formal negara dalam mengatur standar kafein pada industri minuman siap saji.',
      'Gastronomic function yang terbentuk dari preferensi struktur granula bahan pokok Asia.',
      'Pengaruh panutan dan kelompok referensi yang mendorong imitasi strata sosial lebih tinggi.',
      'Dampak berkurangnya anggota rumah tangga terhadap frekuensi konsumsi minuman manis harian.',
    ],
    correct: 3,
    explanation:
      'Keinginan meniru gaya hidup strata sosial lebih tinggi agar dianggap berstatus sama adalah inti mekanisme panutan dan kelompok sebaya/referensi (slide 8) yang dimanfaatkan perusahaan komersial.',
    optionExplanations: [
      'Keliru: tren kopi kekinian merupakan dinamika gaya hidup komersial, bukan ritual religi/magis.',
      'Keliru: kasus menggambarkan strategi pemasaran sosial, bukan kebijakan regulasi negara.',
      'Keliru: dorongan utamanya adalah aspirasi penerimaan dan status sosial, bukan tekstur granula.',
      'Benar: iklan tersebut secara langsung memanfaatkan dorongan imitasi terhadap kelompok referensi/panutan.',
      'Keliru: tidak ada kaitan dengan perubahan demografi jumlah anggota rumah tangga.',
    ],
    slideImg: slideRef('nilai', 8, 'reference'),
  },
  {
    id: 'sos-l-020',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C4',
    question:
      'Survei menunjukkan rumah tangga berpendapatan menengah ke atas memiliki keragaman makanan pokok dan lauk lebih tinggi dibandingkan kelompok berpendapatan rendah, namun angka berat badan lebih pada anaknya juga meningkat. Penjelasan determinan sosial rumah tangga yang paling tepat adalah?',
    options: [
      'Kenaikan pendapatan rumah tangga menurunkan kemampuan ibu menyerap informasi gizi kesehatan.',
      'Pendapatan tinggi mempersempit variasi bahan makanan sehingga anak terpaku pada satu lauk.',
      'Rumah tangga berpendapatan tinggi umumnya beranggotakan lebih dari enam jiwa sehingga makan berlebih.',
      'Tingkat pendidikan ibu berpengaruh pada kelompok berpendapatan rendah, sementara di kelas atas netral.',
      'Daya beli tinggi memperluas keragaman pangan sekaligus akses pangan padat energi bila literasi lemah.',
    ],
    correct: 4,
    explanation:
      'Pendapatan tinggi meningkatkan daya beli dan keanekaragaman bahan makanan (slide 11), tetapi tanpa literasi gizi dan pengawasan keluarga yang memadai, daya beli yang sama turut membuka akses lebar pada pangan padat energi tinggi GGL.',
    optionExplanations: [
      'Keliru: pendapatan tinggi tidak menurunkan kapasitas ibu menyerap informasi gizi.',
      'Keliru: pendapatan tinggi justru memperluas keanekaragaman bahan makanan.',
      'Keliru: rumah tangga berpendapatan tinggi umumnya berukuran lebih kecil.',
      'Keliru: pendidikan dan literasi gizi ibu tetap berpengaruh positif lintas strata pendapatan.',
      'Benar: daya beli memfasilitasi keragaman pangan, namun arah gizinya bergantung pada literasi dan pola asuh.',
    ],
    slideImg: slideRef('nilai', 11, 'reference'),
  },

  // ================= HOTS 3A: TEKNOLOGI PANGAN & BUDAYA (5 SOAL) =================
  {
    id: 'sos-l-021',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C5',
    question:
      'Tim inovasi pangan membuat biskuit balita berbahan tepung ikan lokal yang kaya protein dan kalsium. Saat diuji di desa, ibu-ibu menolaknya karena aroma amis tajam, harga lebih mahal dari biskuit biasa, serta kader desa merasa dilangkahi sejak awal. Faktor penerimaan inovasi mana yang gagal terpenuhi?',
    options: [
      'Rasa dan tekstur, harga dan akses, serta partisipasi masyarakat dalam proses pengembangan.',
      'Mekanisasi pertanian, sarana rantai dingin jarak jauh, serta sertifikasi ekspor internasional.',
      'Promosi food influencer, potongan harga aplikasi digital, serta desain kemasan sekali pakai.',
      'Kewenangan pajak daerah, subsidi terigu impor, serta pengendalian ukuran rumah tangga.',
      'Adaptasi kuliner global, kapasitas penyimpanan kulkas rumah, serta standar pelabelan gizi.',
    ],
    correct: 0,
    explanation:
      'Empat faktor penerimaan inovasi pangan (slide 15 & studi tepung ikan slide 16) adalah rasa & tekstur, kepercayaan, harga & akses, serta partisipasi. Aroma amis, harga mahal, dan minimnya pelibatan kader langsung menjegal adopsi produk.',
    optionExplanations: [
      'Benar: rasa/aroma, harga/akses, dan partisipasi komunitas adalah pilar langsung penerimaan inovasi.',
      'Keliru: mekanisasi lahan dan sertifikasi ekspor bukan faktor penerimaan konsumen rumah tangga desa.',
      'Keliru: promosi influencer dan diskon aplikasi tidak menjawab masalah aroma dan keterlibatan kader desa.',
      'Keliru: pajak daerah dan ukuran rumah tangga tidak menyentuh hambatan organoleptik dan partisipasi kasus ini.',
      'Keliru: kasus berfokus pada adopsi pangan lokal desa, bukan kuliner global maupun kulkas.',
    ],
    slideImg: slideRef('teknologi', 16, 'stimulus'),
  },
  {
    id: 'sos-l-022',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C4',
    question:
      'Sebuah waralaba besar mengambil resep singkong fermentasi khas komunitas adat, mendaftarkan mereknya sendiri, memodifikasi rasanya menjadi manis-keju, serta menjualnya mahal di mal tanpa melibatkan maupun memberi nilai tambah bagi komunitas asal. Risiko inovasi pangan yang tergambar adalah?',
    options: [
      'Kegagalan sarana rantai dingin yang memicu pembusukan bahan baku pada distribusi kota.',
      'Risiko komersialisasi yang mengubah resep, menggeser makna, dan mengikis kepemilikan lokal.',
      'Kesenjangan digital konsumen kota dalam menemukan gerai pangan tradisional di aplikasi.',
      'Penurunan mutu mikrobiologi olahan singkong akibat tidak adanya bahan pengawet pabrikan.',
      'Rendahnya daya terima organoleptik konsumen urban terhadap aneka pangan berbahan umbi.',
    ],
    correct: 1,
    explanation:
      'Slide 15 menyoroti tiga risiko komersialisasi inovasi pangan lokal: mengubah resep asli, menggeser makna budaya, serta mengalihkan kepemilikan pengetahuan lokal dari komunitas asalnya.',
    optionExplanations: [
      'Keliru: kasus tidak menyangkut kerusakan rantai dingin ataupun pembusukan distribusi.',
      'Benar: modifikasi resep, pergeseran makna, dan terpinggirkannya kepemilikan pengetahuan lokal adalah risiko komersialisasi.',
      'Keliru: konsumen mal mudah mengakses produk; yang tersisih adalah komunitas asal pemilik tradisi.',
      'Keliru: kasus tidak membahas cemaran mikrobiologi ataupun pengawet pabrikan.',
      'Keliru: produk justru laku dijual mahal di mal sehingga daya terima konsumen urban bukan masalahnya.',
    ],
    slideImg: slideRef('teknologi', 15, 'reference'),
  },
  {
    id: 'sos-l-023',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C4',
    question:
      'Seorang ibu bekerja di kota menggunakan layanan pesan antar 4 kali sepekan karena pulang malam, lalu merasa bersalah akibat unggahan medsos yang melabeli pengguna food delivery sebagai "orang tua lalai". Berdasarkan Studi Kasus 1 dan kerangka 5 langkah analisis, rekomendasi paling realistis ahli gizi adalah?',
    options: [
      'Menyarankan penghentian permanen seluruh pesanan daring agar keluarga memasak ulang tiap malam.',
      'Mengarahkan keluarga mengganti makan malam utama dengan sereal kemasan cepat seduh setiap hari.',
      'Memahami kendala waktu kerja lalu melatih pemilihan menu pesan antar sehat dipadu meal prep praktis.',
      'Menganjurkan ibu mengikuti rekomendasi algoritma promo aplikasi selama anak bersedia menghabiskan porsi.',
      'Memanfaatkan video mukbang kuliner daring saat makan malam agar nafsu makan anak tetap terjaga.',
    ],
    correct: 2,
    explanation:
      'Studi Kasus 1 (Food Delivery Keluarga) menghindari penilaian hitam-putih: setelah membaca konteks kerja dan waktu, ahli gizi melatih strategi kurasi menu pesan antar bergizi seimbang dipadukan meal prep praktis.',
    optionExplanations: [
      'Keliru: penghentian permanen mengabaikan realitas jam kerja serta beban domestik keluarga urban.',
      'Keliru: mengganti makan malam dengan sereal kemasan kurang memenuhi kecukupan gizi seimbang keluarga.',
      'Benar: pendekatan kontekstual memadukan kurasi menu pesan antar sehat dengan perencanaan meal prep praktis.',
      'Keliru: algoritma promo berorientasi transaksi komersial, sering menonjolkan pangan tinggi GGL.',
      'Keliru: konten mukbang memicu distraksi makan serta porsi berlebih.',
    ],
    slideImg: slideRef('teknologi', 19, 'reference'),
  },
  {
    id: 'sos-l-024',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C4',
    question:
      'Koperasi petani sayur pegunungan berupaya masuk ke pasar digital untuk menekan susut panen, namun terkendala sinyal internet lemah, minim keterampilan pemasaran daring, serta ketiadaan armada rantai dingin sehingga kalah dari distributor besar. Fenomena ini merupakan wujud nyata dari?',
    options: [
      'Gastronomic function konsumen urban yang memprioritaskan sayuran hasil rumah kaca.',
      'Transformasi tahap konsumsi rumah tangga yang mengubah tradisi makan bersama harian.',
      'Peningkatan literasi kritis konsumen yang memperketat seleksi produk hortikultura segar.',
      'Digital divide dan ketimpangan struktural produsen kecil dalam ekosistem pangan modern.',
      'Efisiensi penuh sistem logistik daring yang meniadakan rantai perantara pascapanen.',
    ],
    correct: 3,
    explanation:
      'Slide 7 & 12 memaparkan digital divide dan ketimpangan sistem pangan: kesenjangan akses perangkat, layanan digital, modal, dan infrastruktur membuat produsen kecil/UMKM tertinggal dibanding pemain industri bermodal besar.',
    optionExplanations: [
      'Keliru: hambatannya adalah infrastruktur digital dan rantai dingin, bukan preferensi gastronomi konsumen.',
      'Keliru: fenomena berada di sisi distribusi dan kapasitas produsen hulu, bukan tahap konsumsi.',
      'Keliru: literasi kritis konsumen bukan penyebab terhambatnya koneksi internet petani pegunungan.',
      'Benar: kesenjangan perangkat, layanan digital, dan kapasitas bersaing produsen kecil adalah inti digital divide.',
      'Keliru: kasus justru memperlihatkan hambatan nyata koperasi petani mengakses logistik digital.',
    ],
    slideImg: slideRef('teknologi', 12, 'reference'),
  },
  {
    id: 'sos-l-025',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C5',
    question:
      'Seorang mahasiswi mengeluh lemas dan rambut rontok setelah dua bulan mengikuti "diet detoks jus buah tanpa protein" dari seorang food influencer populer. Merujuk Studi Kasus 3 materi Teknologi Pangan, langkah komunikasi konseling yang paling tepat adalah?',
    options: [
      'Mewajibkan klien menutup akun media sosialnya sebelum memulai penyusunan rencana diet klinis.',
      'Mempertahankan diet jus buah selama sebulan tambahan sembari meresepkan suplemen besi dosis tinggi.',
      'Mengirimkan daftar artikel jurnal biokimia sebagai bahan bacaan mandiri pengganti diskusi motivasi.',
      'Mengkritik kredibilitas sang influencer secara emosional agar klien segera meninggalkan tren dietnya.',
      'Menggali motivasi klien secara empatik tanpa menghakimi lalu meluruskan klaim berbasis bukti ilmiah.',
    ],
    correct: 4,
    explanation:
      'Studi Kasus 3 (Tren Diet & Influencer) menekankan komunikasi tidak menghakimi (non-judgmental), memahami konteks psikososial klien, serta edukasi berbasis bukti untuk membangun literasi kritis.',
    optionExplanations: [
      'Keliru: ultimatum menutup media sosial bersifat koersif dan menghakimi.',
      'Keliru: melanjutkan diet ekstrem tanpa protein membahayakan kondisi klinis klien.',
      'Keliru: memberi jurnal tanpa menggali motivasi mengabaikan dimensi psikososial konseling.',
      'Keliru: menyerang influencer secara emosional dapat membuat klien defensif dan tertutup.',
      'Benar: komunikasi tidak menghakimi dipadukan koreksi berbasis bukti ilmiah adalah standar konseling efektif.',
    ],
    slideImg: slideRef('teknologi', 21, 'reference'),
  },
];
