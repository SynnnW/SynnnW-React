import { slideRef } from './manifest.js';

// 40 Soal Belajar Bagian 2:
// - 20 Soal Perkembangan Teknologi dalam Pangan & Gizi (sos-b-041 .. sos-b-060) — kunci 4x A..E
// - 20 Soal Peranan Keluarga dalam Pembinaan Kebiasaan Makan (sos-b-061 .. sos-b-080) — kunci 4x A..E

export const BELAJAR_PART_2 = [
  // ================= MATERI 3: PERKEMBANGAN TEKNOLOGI DALAM PANGAN & GIZI (20 SOAL) =================
  {
    id: 'sos-b-041',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C2',
    question:
      'Dalam kajian sosioantropologi pangan, perbedaan sudut pandang antara konsep "teknologi pangan" dan "perspektif sosioantropologi" atas teknologi pangan terletak pada fokus analisisnya, yaitu?',
    options: [
      'Teknologi pangan mengkaji proses teknis produksi-distribusi, sedangkan sosioantropologi menelaah interaksinya dengan relasi kuasa dan identitas.',
      'Teknologi pangan hanya membahas bahan sintetis modern, sedangkan sosioantropologi terbatas pada resep adat masyarakat pedalaman.',
      'Teknologi pangan berfokus pada regulasi harga pasar, sedangkan sosioantropologi mengkaji standar keamanan mikrobiologi pangan olahan.',
      'Teknologi pangan meneliti kandungan zat gizi mikro, sedangkan sosioantropologi menilai efisiensi mesin pengolahan skala pabrik.',
      'Teknologi pangan bersifat netral tanpa dampak sosial, sedangkan sosioantropologi mengkaji dampak ekologis rantai pendingin saja.',
    ],
    correct: 0,
    explanation:
      'Teknologi pangan mencakup pengetahuan, alat, proses, dan sistem produksi-olah-simpan-kemas-distribusi, sedangkan perspektif sosioantropologi melihat bagaimana teknologi berinteraksi dengan struktur sosial, relasi kuasa, identitas, dan kebiasaan makan.',
    optionExplanations: [
      'Benar: sosioantropologi melampaui aspek teknis dengan mengkaji struktur sosial, relasi kuasa, identitas, dan kebiasaan.',
      'Keliru: teknologi pangan mencakup proses tradisional maupun modern, dan sosioantropologi juga mengkaji masyarakat urban modern.',
      'Keliru: regulasi harga lebih dekat ke ekonomi pangan, sedangkan mikrobiologi merupakan domain ilmu dan teknologi pangan.',
      'Keliru: efisiensi mesin justru domain keteknikan pangan, bukan fokus utama sosioantropologi.',
      'Keliru: teknologi pangan tidak pernah sepenuhnya netral sosial karena selalu mengubah pola kerja dan akses masyarakat.',
    ],
    slideImg: slideRef('teknologi', 3, 'reference'),
  },
  {
    id: 'sos-b-042',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C3',
    question:
      'Pada skema evolusi empat tahap sistem pangan (produksi, pengolahan, distribusi, konsumsi), teknologi rantai dingin (cold chain), marketplace, dan sistem logistik digital merupakan penanda utama tahap?',
    options: [
      'Tahap produksi yang menekankan mekanisasi lahan serta pertanian presisi.',
      'Tahap distribusi yang menjembatani penyimpanan dingin dan jaringan pemasaran.',
      'Tahap pengolahan yang mengembangkan fermentasi terkontrol dan pembekuan bahan.',
      'Tahap konsumsi yang membentuk budaya convenience food dan pesan antar.',
      'Tahap pascakonsumsi yang berfokus pada pengelolaan limbah kemasan sekali pakai.',
    ],
    correct: 1,
    explanation:
      'Dalam evolusi 4 tahap sistem pangan: Produksi (mekanisasi, benih unggul, sensor/presisi), Pengolahan (mesin, fermentasi terkontrol, pengeringan, pembekuan, kemasan), Distribusi (transportasi, rantai dingin, marketplace, logistik digital), Konsumsi (supermarket, convenience food, pesan antar, medsos).',
    optionExplanations: [
      'Keliru: mekanisasi, benih unggul, irigasi, dan sensor termasuk tahap produksi.',
      'Benar: transportasi, rantai dingin, marketplace, dan logistik digital adalah ciri utama tahap distribusi.',
      'Keliru: fermentasi terkontrol, pengeringan, dan pembekuan berada pada tahap pengolahan.',
      'Keliru: supermarket, convenience food, dan pesan antar dikelompokkan pada tahap konsumsi.',
      'Keliru: pascakonsumsi bukan bagian dari empat tahap klasik sistem pangan dalam materi.',
    ],
    slideImg: slideRef('teknologi', 5, 'reference'),
  },
  {
    id: 'sos-b-043',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C4',
    question:
      'Peralihan dari rantai pangan lokal menuju rantai pangan global memang memperluas ragam pilihan konsumen, namun secara struktural memunculkan kerentanan baru berupa?',
    options: [
      'Menghilangnya seluruh teknik fermentasi tradisional di negara berkembang.',
      'Turunnya standar keamanan kemasan pada produk ekspor lintas benua.',
      'Meningkatnya ketergantungan masyarakat pada pasar, industri, dan sistem distribusi.',
      'Terhentinya inovasi pengolahan pangan lokal berbasis umbi dan ikan setempat.',
      'Berkurangnya peran teknologi komunikasi dalam pemasaran produk pangan.',
    ],
    correct: 2,
    explanation:
      'Transisi dari rantai pangan lokal ke global memperkaya pilihan pangan, tetapi sekaligus meningkatkan ketergantungan masyarakat pada mekanisme pasar, industri besar, dan rantai distribusi lintas wilayah.',
    optionExplanations: [
      'Keliru: teknik fermentasi tradisional tidak hilang total, bahkan sebagian diadaptasi ke industri.',
      'Keliru: perdagangan global justru cenderung menerapkan standar kemasan dan keamanan yang ketat.',
      'Benar: ketergantungan pada pasar, industri, dan distribusi menjadi konsekuensi struktural utama.',
      'Keliru: inovasi pangan lokal seperti mocaf dan tepung ikan tetap berkembang di era global.',
      'Keliru: peran teknologi komunikasi dan platform digital justru semakin dominan.',
    ],
    slideImg: slideRef('teknologi', 6, 'reference'),
  },
  {
    id: 'sos-b-044',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C3',
    question:
      'Hadirnya kulkas dan freezer di rumah tangga perkotaan secara langsung memicu transformasi salah satu dari empat praktik budaya makan, yaitu praktik penyimpanan, yang terlihat melalui perubahan pola apa?',
    options: [
      'Pergeseran pewarisan resep keluarga dari orang tua menjadi video resep daring.',
      'Penggantian seluruh masakan berkuah tradisional dengan menu restoran cepat saji.',
      'Peningkatan intensitas makan bersama seluruh keluarga besar setiap akhir pekan.',
      'Perubahan frekuensi belanja bahan pangan sekaligus pola pengelolaan sisa makanan.',
      'Penghapusan peran pedagang pasar tradisional dalam menyediakan bumbu segar.',
    ],
    correct: 3,
    explanation:
      'Dalam transformasi 4 praktik budaya makan: Memasak (manual->alat modern/siap olah), Makan bersama (jadwal kerja/pesan antar), Penyimpanan (kulkas/freezer mengubah frekuensi belanja & pengelolaan sisa makanan), Pengetahuan kuliner (keluarga->video/media digital).',
    optionExplanations: [
      'Keliru: pergeseran resep keluarga ke video daring termasuk transformasi praktik pengetahuan kuliner.',
      'Keliru: kepemilikan kulkas tidak otomatis mengganti seluruh masakan berkuah dengan fast food.',
      'Keliru: dinamika makan bersama lebih dipengaruhi jadwal kerja dan layanan pesan antar.',
      'Benar: kulkas dan freezer menurunkan frekuensi belanja harian serta mengubah cara mengelola sisa makanan.',
      'Keliru: pedagang pasar tradisional tetap bertahan meski frekuensi kunjungan konsumen dapat berubah.',
    ],
    slideImg: slideRef('teknologi', 8, 'reference'),
  },
  {
    id: 'sos-b-045',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C4',
    question:
      'Masuknya sushi, pizza, burger, dan kimchi ke pasar Indonesia yang kemudian disesuaikan cita rasanya dengan lidah lokal (misalnya versi pedas atau halal), sementara pangan lokal seperti papeda atau rawon rentan bergeser menjadi sekadar produk wisata, menunjukkan dinamika budaya apa?',
    options: [
      'Asimilasi biologis yang menyeragamkan kebutuhan zat gizi makro antarbangsa.',
      'Homogenisasi mutlak yang menolak segala bentuk penyesuaian resep lokal.',
      'Degradasi sanitasi kuliner akibat hilangnya sistem rantai dingin perkotaan.',
      'Polarisasi ekologis antara konsumsi pangan laut dan pangan daratan tinggi.',
      'Adaptasi lokal makanan global sekaligus risiko lokalitas menjadi nostalgia wisata.',
    ],
    correct: 4,
    explanation:
      'Dalam slide Identitas & Globalisasi: makanan global (sushi, pizza, burger, kimchi) mengalami adaptasi lokal, sedangkan tantangan pangan lokal (Coto Makassar, rawon, rendang, papeda) adalah pergeseran fungsi dari menu harian menjadi sekadar produk nostalgia atau wisata.',
    optionExplanations: [
      'Keliru: kebutuhan zat gizi makro biologis manusia tidak mengalami asimilasi karena tren kuliner.',
      'Keliru: penyesuaian rasa pedas/halal justru menunjukkan adaptasi lokal, bukan penolakan penyesuaian.',
      'Keliru: fenomena ini menyangkut identitas kuliner dan globalisasi, bukan degradasi sanitasi rantai dingin.',
      'Keliru: kontrasnya adalah antara pangan global teradaptasi dan pangan lokal harian vs wisata.',
      'Benar: makanan global beradaptasi secara lokal, sementara pangan lokal terancam terpinggirkan menjadi produk nostalgia/wisata.',
    ],
    slideImg: slideRef('teknologi', 9, 'reference'),
  },
  {
    id: 'sos-b-046',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C3',
    question:
      'Dalam analisis peran media digital terhadap perilaku makan, kombinasi promosi diskon aplikasi pesan antar, konten mukbang, dan ulasan food influencer menuntut penguatan literasi kritis konsumen agar mampu melakukan hal apa?',
    options: [
      'Memilah informasi gizi berbasis bukti ilmiah dari muatan iklan ataupun opini viral.',
      'Mengarahkan belanja rumah tangga kembali pada sistem tukar-menukar komoditas lokal.',
      'Menetapkan patokan harga eceran wajar bagi pelaku usaha kuliner mikro media sosial.',
      'Menghitung angka kecukupan energi harian berdasar popularitas tayangan video resep.',
      'Membatasi konsumsi produk pangan olahan industri berdasarkan usia kemasan di toko.',
    ],
    correct: 0,
    explanation:
      'Promosi/diskon memicu pembelian spontan dan porsi besar, sementara mukbang/resep viral membentuk persepsi pangan; karena itu diperlukan literasi kritis untuk membedakan bukti ilmiah dari iklan dan opini.',
    optionExplanations: [
      'Benar: inti literasi kritis media pangan adalah memilah bukti ilmiah dari promosi berbayar dan opini.',
      'Keliru: solusi sosioantropologi gizi bukan memboikot total teknologi digital secara kaku.',
      'Keliru: penetapan harga eceran merupakan kewenangan regulasi ekonomi, bukan literasi konsumen.',
      'Keliru: popularitas atau jumlah tayangan video sama sekali tidak mencerminkan validitas gizi.',
      'Keliru: tidak semua inovasi pangan olahan berdampak buruk; literasi kritis menilainya berbasis bukti.',
    ],
    slideImg: slideRef('teknologi', 10, 'reference'),
  },
  {
    id: 'sos-b-047',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C3',
    question:
      'Konsep "digital divide" dalam sistem pangan modern tidak hanya berkaitan dengan kepemilikan ponsel pintar konsumen, tetapi juga berdampak pada ketimpangan sisi hulu dan pelaku usaha, yaitu?',
    options: [
      'Menurunnya kualitas benih unggul di wilayah pertanian beririgasi teknis modern.',
      'Kesenjangan produsen dan UMKM pangan yang sulit menjangkau pasar serta layanan digital.',
      'Terbatasnya jenis kemasan kaca pada industri minuman skala multinasional.',
      'Hilangnya selera konsumen kota terhadap seluruh hidangan tradisional daerah.',
      'Meningkatnya biaya sertifikasi organik di negara pengekspor gandum utama.',
    ],
    correct: 1,
    explanation:
      'Digital divide dalam sistem pangan mencakup 4 dimensi: akses perangkat, akses layanan, kesenjangan produsen/UMKM (sulit bersaing dengan industri bermodal digital besar), serta prinsip keadilan.',
    optionExplanations: [
      'Keliru: kualitas benih di irigasi modern merupakan isu agronomi, bukan kesenjangan digital UMKM.',
      'Benar: kesenjangan produsen dan UMKM dalam mengakses platform dan layanan digital adalah dimensi utama digital divide.',
      'Keliru: industri multinasional justru paling diuntungkan oleh infrastruktur digital dan modal besar.',
      'Keliru: digital divide berbicara soal ketimpangan akses dan keadilan, bukan hilangnya selera kuliner daerah.',
      'Keliru: sertifikasi organik gandum impor bukan fokus konsep digital divide dalam materi.',
    ],
    slideImg: slideRef('teknologi', 12, 'reference'),
  },
  {
    id: 'sos-b-048',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C4',
    question:
      'Pernyataan manakah yang paling akurat mencerminkan hubungan antara teknologi pangan modern dengan keberlanjutan lingkungan (environmental sustainability)?',
    options: [
      'Rantai dingin dan distribusi digital otomatis menekan habis food waste di tingkat rumah tangga.',
      'Kemasan sekali pakai umumnya lebih ramah lingkungan karena mengurangi bobot pengiriman logistik.',
      'Distribusi digital berpotensi kurangi susut pangan, namun energi dingin dan kemasan jadi tantangan.',
      'Mekanisasi pertanian modern menjaga kelestarian hayati lokal lewat pemakaian pupuk kimia terukur.',
      'Teknologi pembekuan cepat hemat sumber daya listrik sehingga bebas dari jejak emisi rantai pasok.',
    ],
    correct: 2,
    explanation:
      'Materi menegaskan bahwa distribusi digital berpotensi mengurangi kehilangan pangan tetapi tidak otomatis berhasil; di sisi lain teknologi pangan membawa beban kemasan sekali pakai, kebutuhan energi rantai dingin, serta persoalan food waste.',
    optionExplanations: [
      'Keliru: materi secara eksplisit menekankan pengurangan food waste melalui distribusi digital tidak terjadi otomatis.',
      'Keliru: kemasan sekali pakai justru menjadi salah satu sumber masalah limbah lingkungan utama.',
      'Benar: ada potensi efisiensi distribusi, tetapi diimbangi isu energi rantai dingin, sampah kemasan, dan food waste.',
      'Keliru: mekanisasi intensif tetap memerlukan evaluasi dampak ekologis dan keberlanjutan.',
      'Keliru: rantai dingin dan pembekuan justru menuntut konsumsi energi yang tinggi.',
    ],
    slideImg: slideRef('teknologi', 13, 'reference'),
  },
  {
    id: 'sos-b-049',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C3',
    question:
      'Pengembangan singkong menjadi tepung mocaf, ikan menjadi tepung ikan, dan inovasi produk berbahan tempe atau pisang merupakan bentuk adaptasi pangan lokal. Risiko sosial-budaya yang perlu diwaspadai ketika inovasi ini dikomersialisasi besar-besaran adalah?',
    options: [
      'Penurunan kadar protein dan mineral alami akibat proses sosialisasi di posyandu.',
      'Terhentinya akses konsumen perkotaan terhadap produk pangan lokal kemasan modern.',
      'Peningkatan biaya transportasi karena bahan baku lokal lebih mudah busuk setelah dikeringkan.',
      'Perubahan resep asli, pergeseran makna budaya, serta terpinggirkannya kepemilikan pengetahuan lokal.',
      'Menghilangnya kemampuan petani menanam tanaman musiman di pekarangan rumah tangga.',
    ],
    correct: 3,
    explanation:
      'Materi secara khusus menyoroti risiko komersialisasi inovasi pangan lokal: dapat mengubah resep, menggeser makna budaya, dan mengambil alih kepemilikan pengetahuan lokal dari komunitas asalnya.',
    optionExplanations: [
      'Keliru: sosialisasi di posyandu tidak menurunkan kadar zat gizi produk inovasi.',
      'Keliru: komersialisasi justru sering memperluas akses perkotaan, tetapi berisiko secara makna dan kepemilikan lokal.',
      'Keliru: pengeringan menjadi tepung (mocaf/tepung ikan) justru memperpanjang masa simpan dan memudahkan distribusi.',
      'Benar: perubahan resep, pergeseran makna, dan isu kepemilikan pengetahuan lokal adalah risiko utama komersialisasi.',
      'Keliru: komersialisasi olahan tidak serta-merta menghilangkan kemampuan teknis berkebun di pekarangan.',
    ],
    slideImg: slideRef('teknologi', 15, 'reference'),
  },
  {
    id: 'sos-b-050',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C4',
    question:
      'Pada studi contoh pengembangan "tepung ikan" sebagai inovasi pangan kaya protein dan kalsium, hambatan kultural-sensorik utama yang paling menentukan keberhasilan adopsinya di tingkat rumah tangga adalah?',
    options: [
      'Ketidaksediaan peralatan pengering surya di seluruh wilayah pesisir nusantara.',
      'Larangan keagamaan terhadap pengolahan segala jenis hasil laut menjadi bentuk tepung.',
      'Kandungan asam lemak jenuh tepung ikan yang melampaui ambang batas aman balita.',
      'Persyaratan izin edar ekspor yang mengharuskan pencampuran tepung terigu impor.',
      'Penerimaan budaya terhadap aroma dan rasa khas ikan selain faktor harga dan keamanan.',
    ],
    correct: 4,
    explanation:
      'Studi contoh tepung ikan menekankan empat aspek: potensi gizi, penerimaan budaya terutama aroma dan rasa, kondisi ekonomi, serta evaluasi organoleptik, keamanan, dan kelayakan.',
    optionExplanations: [
      'Keliru: hambatan yang disoroti dalam kajian penerimaan konsumen adalah aspek aroma, rasa, budaya, dan ekonomi.',
      'Keliru: tidak ada larangan agama umum terhadap pengolahan ikan menjadi tepung.',
      'Keliru: ikan justru kaya asam lemak tak jenuh bermanfaat, bukan lemak jenuh berbahaya.',
      'Keliru: tepung ikan dikembangkan untuk pangan lokal bergizi, tidak mensyaratkan izin ekspor terigu impor.',
      'Benar: aroma amis dan rasa khas sangat memengaruhi penerimaan budaya dan uji organoleptik tepung ikan.',
    ],
    slideImg: slideRef('teknologi', 16, 'reference'),
  },
  {
    id: 'sos-b-051',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C3',
    question:
      'Menurut materi penerimaan inovasi pangan lokal, empat faktor penentu apakah suatu produk inovasi akan diterima secara berkelanjutan oleh masyarakat adalah?',
    options: [
      'Rasa dan tekstur, kepercayaan konsumen, harga dan akses, serta partisipasi masyarakat.',
      'Kemasan mewah, dukungan selebritas global, sertifikasi ekspor, serta diskon musiman.',
      'Kadar air rendah, warna mencolok, durasi iklan televisi, serta kapasitas gudang pabrik.',
      'Skala produksi pabrik, merek asing, saluran rantai dingin, serta subsidi pajak impor.',
      'Popularitas media sosial, variasi ukuran porsi, lama fermentasi, serta jenis mesin giling.',
    ],
    correct: 0,
    explanation:
      'Empat faktor penerimaan inovasi pangan dalam materi adalah: (1) rasa & tekstur, (2) kepercayaan, (3) harga & akses, dan (4) partisipasi komunitas.',
    optionExplanations: [
      'Benar: keempat faktor tersebut mencakup dimensi organoleptik, psikososial, ekonomi, dan pemberdayaan.',
      'Keliru: kemasan mewah dan selebritas global bukan empat pilar penerimaan inovasi pangan lokal.',
      'Keliru: kadar air dan kapasitas gudang adalah parameter teknis industri, bukan empat faktor penerimaan sosial.',
      'Keliru: merek asing dan subsidi impor tidak sesuai dengan prinsip penerimaan inovasi pangan lokal.',
      'Keliru: durasi fermentasi dan jenis mesin giling adalah variabel proses pengolahan semata.',
    ],
    slideImg: slideRef('teknologi', 15, 'reference'),
  },
  {
    id: 'sos-b-052',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C4',
    question:
      'Mengapa materi menegaskan bahwa hubungan antara kemajuan teknologi pangan dan perbaikan status gizi masyarakat bersifat "tidak otomatis"?',
    options: [
      'Teknologi pangan terutama relevan bagi komoditas serealia dibandingkan produk hewani segar.',
      'Selain membuka peluang distribusi-edukasi, teknologi memperluas produk tinggi GGL dan misinformasi.',
      'Kemajuan pengolahan industri umumnya mengurai vitamin larut lemak dari bahan pangan mentah.',
      'Masyarakat modern mulai menggantikan konseling ahli gizi memakai aplikasi pelacak kalori daring.',
      'Biaya riset teknologi pengolahan mendorong kenaikan harga sayur serta buah segar di pasar desa.',
    ],
    correct: 1,
    explanation:
      'Implikasi gizi teknologi pangan bersifat ambivalen (tidak otomatis positif): di satu sisi memperluas distribusi, keamanan, dan edukasi gizi, namun di sisi lain meningkatkan akses produk tinggi gula-garam-lemak (GGL) dan misinformasi diet.',
    optionExplanations: [
      'Keliru: teknologi pangan berlaku luas pada hewani maupun nabati (misalnya rantai dingin ikan, tepung ikan, susu).',
      'Benar: peluang distribusi/edukasi berjalan beriringan dengan risiko produk tinggi GGL dan misinformasi.',
      'Keliru: teknik pengolahan tepat seperti pembekuan cepat atau fortifikasi justru dapat mempertahankan/meningkatkan gizi.',
      'Keliru: maraknya misinformasi di media digital justru membuat peran edukasi ahli gizi makin penting.',
      'Keliru: teknologi pertanian justru bisa mendukung produksi hortikultura bila diarahkan dengan tepat.',
    ],
    slideImg: slideRef('teknologi', 17, 'reference'),
  },
  {
    id: 'sos-b-053',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C3',
    question:
      'Dalam Studi Kasus 1 mengenai keluarga urban yang sering memanfaatkan layanan pesan antar makanan (food delivery), sikap analitis yang ditekankan bagi ahli gizi adalah?',
    options: [
      'Menyimpulkan layanan pesan antar sebagai penyebab tunggal obesitas sehingga harus dilarang total.',
      'Menyarankan keluarga menghentikan seluruh pekerjaan luar rumah agar kembali memasak tiga kali sehari.',
      'Menghindari kesimpulan hitam-putih dengan memahami kendala waktu, ekonomi, dan mencari pilihan menu lebih sehat.',
      'Menganggap kebiasaan pesan antar sepenuhnya positif selama aplikasi menyediakan promo gratis ongkos kirim.',
      'Menyerahkan seluruh pengaturan komposisi menu kepada algoritma rekomendasi di aplikasi pesan antar.',
    ],
    correct: 2,
    explanation:
      'Studi Kasus 1 menekankan agar ahli gizi menghindari kesimpulan hitam-putih terhadap layanan food delivery; penting membaca konteks kerja, beban waktu, gender, dan akses keluarga agar rekomendasi gizi realistis.',
    optionExplanations: [
      'Keliru: pelarangan total adalah pendekatan hitam-putih yang mengabaikan realitas beban kerja keluarga urban.',
      'Keliru: meminta anggota keluarga berhenti bekerja bukan solusi intervensi gizi yang realistis.',
      'Benar: pendekatan sosioantropologi gizi menghindari penilaian hitam-putih dan mengarahkan pilihan adaptif.',
      'Keliru: promo justru sering mendorong pembelian spontan dan porsi berlebih sehingga tetap perlu dikritisi.',
      'Keliru: algoritma aplikasi berorientasi pada transaksi komersial, bukan kecukupan gizi seimbang.',
    ],
    slideImg: slideRef('teknologi', 19, 'stimulus'),
  },
  {
    id: 'sos-b-054',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C3',
    question:
      'Ketika menghadapi remaja atau dewasa muda yang mengikuti tren diet ekstrem dari influencer media sosial (Studi Kasus 3), pendekatan komunikasi gizi yang direkomendasikan materi adalah?',
    options: [
      'Memberikan teguran keras di depan keluarga agar klien segera berhenti menggunakan media sosial.',
      'Menyetujui seluruh aturan diet viral tersebut demi menjaga hubungan terapeutik jangka pendek.',
      'Mengganti konseling tatap muka dengan pengiriman daftar larangan makanan tanpa penjelasan mekanisme.',
      'Menerapkan komunikasi tidak menghakimi, menggali motivasi klien, serta menyajikan edukasi berbasis bukti.',
      'Menyarankan klien mengganti seluruh asupan makanan padat dengan suplemen multivitamin dosis tinggi.',
    ],
    correct: 3,
    explanation:
      'Studi Kasus 3 (Tren Diet & Influencer) menekankan komunikasi gizi yang tidak menghakimi (non-judgmental), memahami konteks psikososial klien, dan meluruskan klaim menggunakan bukti ilmiah.',
    optionExplanations: [
      'Keliru: pendekatan menghakimi dan menegur keras justru memicu resistensi serta putusnya konseling.',
      'Keliru: menyetujui diet tidak aman bertentangan dengan tanggung jawab etis dan ilmiah ahli gizi.',
      'Keliru: daftar larangan satu arah tanpa dialog tidak membangun literasi gizi kritis klien.',
      'Benar: komunikasi empatik, tidak menghakimi, dan berbasis bukti adalah kunci menghadapi tren diet viral.',
      'Keliru: suplemen dosis tinggi bukan pengganti pola makan seimbang dan berisiko bila tanpa indikasi medis.',
    ],
    slideImg: slideRef('teknologi', 21, 'stimulus'),
  },
  {
    id: 'sos-b-055',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C3',
    question:
      'Urutan lima langkah kerangka latihan analisis sosioantropologi terhadap fenomena teknologi pangan yang tepat dari awal hingga akhir adalah?',
    options: [
      'Rekomendasi -> Fenomena -> Implikasi gizi -> Makna budaya -> Konteks sosial.',
      'Implikasi gizi -> Fenomena -> Konteks sosial -> Rekomendasi -> Makna budaya.',
      'Konteks sosial -> Makna budaya -> Fenomena -> Rekomendasi -> Implikasi gizi.',
      'Fenomena -> Implikasi gizi -> Rekomendasi -> Konteks sosial -> Makna budaya.',
      'Fenomena -> Konteks sosial -> Makna budaya -> Implikasi gizi -> Rekomendasi.',
    ],
    correct: 4,
    explanation:
      'Kerangka 5 langkah analisis dalam materi bergerak sistematis: (1) Fenomena -> (2) Konteks sosial -> (3) Makna budaya -> (4) Implikasi gizi -> (5) Rekomendasi.',
    optionExplanations: [
      'Keliru: rekomendasi merupakan tahap akhir setelah analisis lengkap, bukan langkah pembuka.',
      'Keliru: implikasi gizi baru dapat dinilai utuh setelah fenomena, konteks sosial, dan makna budaya dipetakan.',
      'Keliru: identifikasi fenomena konkret harus mendahului pemetaan konteks sosial dan makna budaya.',
      'Keliru: menyusun rekomendasi sebelum membedah konteks sosial dan makna budaya melanggar alur sosioantropologi.',
      'Benar: urutan tepat adalah Fenomena -> Konteks sosial -> Makna budaya -> Implikasi gizi -> Rekomendasi.',
    ],
    slideImg: slideRef('teknologi', 22, 'reference'),
  },
  {
    id: 'sos-b-056',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C2',
    question:
      'Manakah kombinasi empat peran strategis ahli gizi dalam merespons perkembangan teknologi pangan sebagaimana dirumuskan pada materi?',
    options: [
      'Menilai bukti ilmiah, memahami konteks sosial-budaya, merancang intervensi, serta memberdayakan komunitas.',
      'Merakit mesin pengolahan, mengaudit pajak impor, mengelola iklan viral, serta mematok tarif logistik.',
      'Melarang makanan kemasan, menghapus tradisi kuliner lama, menyeragamkan menu, serta membatasi UMKM.',
      'Memproduksi suplemen sintetis, mengatur algoritma aplikasi, menggantikan tokoh adat, serta memonopoli distribusi.',
      'Meneliti genetika benih, menentukan kuota ekspor, mengawasi kemasan plastik, serta menetapkan upah petani.',
    ],
    correct: 0,
    explanation:
      'Empat peran strategis ahli gizi di era teknologi pangan adalah: (1) menilai bukti, (2) memahami konteks, (3) merancang intervensi, dan (4) memberdayakan komunitas.',
    optionExplanations: [
      'Benar: keempat peran tersebut mencerminkan kompetensi ilmiah sekaligus kepekaan sosioantropologi ahli gizi.',
      'Keliru: perakitan mesin, audit pajak, dan tarif logistik bukan peran inti profesi ahli gizi.',
      'Keliru: melarang total kemasan dan menghapus tradisi bertentangan dengan pendekatan partisipatif gizi.',
      'Keliru: memproduksi suplemen sintetis dan mengatur algoritma bukan domain utama peran ahli gizi.',
      'Keliru: genetika benih dan kuota ekspor berada di ranah agronomi dan kebijakan perdagangan.',
    ],
    slideImg: slideRef('teknologi', 18, 'reference'),
  },
  {
    id: 'sos-b-057',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C3',
    question:
      'Dalam analisis perubahan kerja pangan akibat modernisasi teknologi, perubahan tuntutan yang dihadapi kelompok petani dan nelayan kecil adalah?',
    options: [
      'Terlindung penuh dari gejolak harga pasar karena panen terserap langsung oleh konsumen.',
      'Memerlukan dukungan modal serta keterampilan baru agar mampu bersaing di rantai modern.',
      'Makin fokus pada produksi mentah karena penanganan pascapanen diambil alih media sosial.',
      'Langsung berperan sebagai pengelola platform marketplace digital di tingkat kecamatan.',
      'Menikmati penurunan beban kerja lahan sekaligus penguasaan pasar pangan lintas negara.',
    ],
    correct: 1,
    explanation:
      'Modernisasi kerja pangan menuntut petani dan nelayan memiliki modal dan keterampilan baru, menimbulkan persaingan antara produsen industri vs usaha kecil, mendorong pedagang memakai platform digital, dan membuat konsumen dipengaruhi promosi serta algoritma.',
    optionExplanations: [
      'Keliru: keterhubungan dengan pasar luas justru membuat petani kecil tetap rentan terhadap fluktuasi harga.',
      'Benar: adaptasi teknologi produksi dan pasar menuntut modal serta peningkatan keterampilan baru.',
      'Keliru: penanganan pascapanen justru makin krusial agar mutu pangan memenuhi standar distribusi.',
      'Keliru: keterbatasan infrastruktur dan literasi digital sering menghambat transisi langsung ke pengelola platform.',
      'Keliru: produk lokal tidak otomatis mendominasi pasar global tanpa dukungan rantai pasok dan kebijakan.',
    ],
    slideImg: slideRef('teknologi', 7, 'reference'),
  },
  {
    id: 'sos-b-058',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C2',
    question:
      'Materi menjelaskan bahwa pilihan makan individu dalam masyarakat modern bukanlah keputusan pribadi yang bebas nilai, melainkan dibentuk oleh empat kondisi struktural utama, yaitu?',
    options: [
      'Genetika metabolisme, golongan darah, tinggi badan, dan kapasitas lambung.',
      'Iklim tropis, curah hujan tahunan, topografi pegunungan, dan jenis tanah.',
      'Ekonomi, lingkungan pangan, keluarga dan gender, serta pengetahuan dan budaya.',
      'Usia kronologis, jumlah jam tidur, intensitas olahraga, dan riwayat imunisasi.',
      'Kepemilikan kendaraan, luas dapur rumah, merek peralatan masak, dan tarif listrik.',
    ],
    correct: 2,
    explanation:
      'Empat kondisi penentu pilihan makan dalam slide Ketimpangan & Pilihan Makan adalah: (1) ekonomi, (2) lingkungan, (3) keluarga & gender, dan (4) pengetahuan & budaya.',
    optionExplanations: [
      'Keliru: faktor-faktor tersebut bersifat biologis-individual, bukan empat kondisi struktural sosial.',
      'Keliru: faktor geografis semata tidak mencakup dinamika ekonomi, gender, dan pengetahuan budaya.',
      'Benar: ekonomi, lingkungan, keluarga & gender, serta pengetahuan & budaya membentuk ruang pilihan makan.',
      'Keliru: variabel gaya hidup dan medis tersebut tidak merangkum struktur sosioantropologi pilihan makan.',
      'Keliru: kepemilikan alat rumah tangga hanyalah sebagian kecil indikator ekonomi, bukan empat dimensi utuh.',
    ],
    slideImg: slideRef('teknologi', 11, 'reference'),
  },
  {
    id: 'sos-b-059',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C3',
    question:
      'Perubahan cara generasi muda mempelajari resep—dari proses belajar langsung bersama ibu atau nenek di dapur menuju video singkat dan media digital—termasuk transformasi budaya makan pada aspek?',
    options: [
      'Transformasi praktik penyimpanan bahan pangan rumah tangga.',
      'Transformasi frekuensi makan bersama lintas generasi keluarga.',
      'Transformasi mekanisasi produksi pertanian di tingkat pedesaan.',
      'Transformasi transmisi dan sumber pengetahuan kuliner masyarakat.',
      'Transformasi regulasi keamanan pangan pada rantai distribusi dingin.',
    ],
    correct: 3,
    explanation:
      'Salah satu dari 4 praktik budaya makan yang bertransformasi akibat teknologi adalah pengetahuan kuliner: yang semula diwariskan antargenerasi di dalam keluarga kini banyak diperoleh dari video dan media digital.',
    optionExplanations: [
      'Keliru: praktik penyimpanan berkaitan dengan penggunaan kulkas dan freezer.',
      'Keliru: makan bersama lebih dipengaruhi jadwal kerja dan kemudahan layanan pesan antar.',
      'Keliru: mekanisasi produksi berada di sektor hulu pertanian, bukan pembelajaran resep konsumen.',
      'Benar: pergeseran sumber belajar memasak ke media digital adalah transformasi pengetahuan kuliner.',
      'Keliru: regulasi keamanan rantai dingin adalah aspek teknis distribusi, bukan transmisi pengetahuan resep.',
    ],
    slideImg: slideRef('teknologi', 8, 'reference'),
  },
  {
    id: 'sos-b-060',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C2',
    question:
      'Pasangan karya rujukan ilmiah utama yang menjadi fondasi antropologi pangan, budaya makan, dan sistem pangan global dalam daftar referensi materi Perkembangan Teknologi Pangan & Gizi adalah?',
    options: [
      'Harris (1985) tentang tabu ekologis dan Almatsier (2002) tentang prinsip dasar gizi.',
      'Pavlov (1927) tentang refleks makan dan Maslow (1943) tentang hierarki kebutuhan.',
      'Keynes (1936) tentang ekonomi makro dan Weber (1922) tentang birokrasi modern.',
      'Bronfenbrenner (1979) tentang ekologi anak dan Bandura (1977) tentang belajar sosial.',
      'Mintz & Du Bois (2002), Counihan & Van Esterik (2013), FAO (2017), dan Nestle (2013).',
    ],
    correct: 4,
    explanation:
      'Daftar referensi utama pada materi Perkembangan Teknologi dalam Pangan dan Gizi merujuk pada Mintz & Du Bois (2002), Counihan & Van Esterik (2013), FAO (2017), dan Nestle (2013).',
    optionExplanations: [
      'Keliru: Harris (1985) dirujuk di materi Tabu Makanan dan Almatsier (2002) pada materi Nilai Sosial Pangan.',
      'Keliru: Pavlov dan Maslow adalah tokoh psikologi klasik, bukan daftar referensi materi teknologi pangan ini.',
      'Keliru: Keynes dan Weber adalah tokoh ekonomi-sosiologi umum, bukan rujukan utama dek ini.',
      'Keliru: Bronfenbrenner dan Bandura berasal dari teori perkembangan psikososial, bukan referensi dek ini.',
      'Benar: keempat referensi tersebut secara eksplisit tercantum sebagai rujukan utama materi teknologi pangan.',
    ],
    slideImg: slideRef('teknologi', 26, 'reference'),
  },

  // ================= MATERI 4: PERANAN KELUARGA DALAM PEMBINAAN KEBIASAAN MAKAN (20 SOAL) =================
  {
    id: 'sos-b-061',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C3',
    question:
      'Kebiasaan orang tua memberikan permen atau cokelat sebagai hadiah setiap kali anak berhasil menyelesaikan tugas secara psikososial dalam materi Peranan Keluarga berdampak membentuk pola apa?',
    options: [
      'Preferensi kuat anak terhadap makanan manis serta asosiasi emosional pangan sebagai imbalan.',
      'Kemandirian anak dalam mengenali sinyal lapar dan kenyang secara fisiologis sejak dini.',
      'Peningkatan penerimaan anak terhadap variasi rasa pahit dan tekstur sayuran berserat tinggi.',
      'Terbentuknya rutinitas makan bersama keluarga yang teratur tanpa distraksi layar gawai.',
      'Penurunan minat anak terhadap produk ultra-processed food di lingkungan teman sebaya.',
    ],
    correct: 0,
    explanation:
      'Pada slide pengantar Peranan Keluarga: melihat orang tua makan sayur menumbuhkan familiaritas, makan bersama membentuk pola teratur, sedangkan pemberian makanan manis sebagai hadiah justru membentuk preferensi terhadap rasa manis.',
    optionExplanations: [
      'Benar: menjadikan makanan manis sebagai hadiah menguatkan preferensi rasa manis dan makna hadiah pada pangan tersebut.',
      'Keliru: penggunaan makanan sebagai hadiah justru mengganggu regulasi sinyal lapar-kenyang alami anak.',
      'Keliru: hadiah manis tidak meningkatkan penerimaan rasa pahit atau tekstur sayuran.',
      'Keliru: pola makan teratur terbentuk melalui rutinitas makan bersama, bukan imbalan permen.',
      'Keliru: pembiasaan hadiah manis cenderung meningkatkan ketertarikan terhadap makanan olahan manis.',
    ],
    slideImg: slideRef('keluarga', 2, 'reference'),
  },
  {
    id: 'sos-b-062',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C2',
    question:
      'Dalam konsep tujuh aspek kebiasaan makan yang dibina di dalam keluarga, elemen berikut manakah yang termasuk cakupan langsung dari ketujuh aspek tersebut?',
    options: [
      'Harga jual komoditas ekspor, luas lahan pertanian, serta lama penyimpanan di gudang pabrik.',
      'Jenis makanan, jumlah porsi, frekuensi, waktu makan, cara olah, cara saji, serta makan bersama atau sendiri.',
      'Kadar hemoglobin darah, indeks massa tubuh, lingkar lengan atas, serta riwayat imunisasi anak.',
      'Jumlah pengikut media sosial, jenis gawai orang tua, serta jarak rumah menuju pusat perbelanjaan.',
      'Pendapatan kotor bulanan, tingkat pendidikan kakek-nenek, serta luas ruang tamu keluarga.',
    ],
    correct: 1,
    explanation:
      'Tujuh aspek kebiasaan makan meliputi: (1) jenis makanan, (2) jumlah/porsi, (3) frekuensi makan, (4) waktu makan, (5) cara pengolahan, (6) cara penyajian, dan (7) kebiasaan makan bersama atau sendiri.',
    optionExplanations: [
      'Keliru: indikator tersebut merupakan aspek rantai pasok pangan, bukan aspek kebiasaan makan keluarga.',
      'Benar: ketujuh elemen tersebut secara lengkap merupakan tujuh aspek kebiasaan makan dalam materi.',
      'Keliru: hemoglobin, IMT, dan LiLA merupakan indikator penilaian status gizi (outcome), bukan aspek kebiasaan makan.',
      'Keliru: indikator tersebut merupakan variabel paparan media dan lingkungan fisik.',
      'Keliru: pendapatan dan pendidikan adalah faktor determinan, bukan aspek penyusun kebiasaan makan itu sendiri.',
    ],
    slideImg: slideRef('keluarga', 3, 'reference'),
  },
  {
    id: 'sos-b-063',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C3',
    question:
      'Ketika keluarga menjalankan fungsi sebagai "agen sosialisasi gizi" dalam transmisi budaya makan antargenerasi, lima mekanisme utama yang bekerja secara bersamaan adalah?',
    options: [
      'Pemaksaan jadwal, pembatasan kalori ketat, hukuman makan, imbalan manis, dan isolasi sebaya.',
      'Promosi iklan, diskon aplikasi, tren kuliner viral, kompetisi porsi, dan konsumsi cepat saji.',
      'Pewarisan kebiasaan, pembelajaran, pembentukan nilai, pembiasaan, dan pengawasan.',
      'Asesmen antropometri, terapi diet klinis, suplementasi besi, fortifikasi garam, dan rujukan.',
      'Produksi pangan, pengolahan industri, rantai pendingin, logistik digital, dan konsumsi.',
    ],
    correct: 2,
    explanation:
      'Keluarga sebagai agen sosialisasi gizi mentransmisikan budaya makan antargenerasi melalui 5 mekanisme: pewarisan kebiasaan, pembelajaran, pembentukan nilai, pembiasaan, dan pengawasan.',
    optionExplanations: [
      'Keliru: pemaksaan dan hukuman bertentangan dengan prinsip pembinaan sehat dan responsive feeding.',
      'Keliru: mekanisme tersebut berasal dari pasar digital dan media sosial, bukan sosialisasi keluarga.',
      'Benar: kelima mekanisme itulah yang menjadi saluran transmisi kebiasaan makan antargenerasi di keluarga.',
      'Keliru: langkah-langkah tersebut merupakan tindakan pelayanan gizi klinis/kesehatan masyarakat.',
      'Keliru: kelima hal tersebut merupakan tahapan dalam sistem pangan, bukan sosialisasi keluarga.',
    ],
    slideImg: slideRef('keluarga', 4, 'reference'),
  },
  {
    id: 'sos-b-064',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C3',
    question:
      'Perhatikan 5 tahap proses pembentukan kebiasaan makan dalam keluarga pada slide berikut. Apabila seorang balita sudah melewati tahap pengenalan dan pembiasaan, lalu mulai meniru ayah dan ibunya menyantap sayur bayam, tahap berikutnya yang menandai terbentuknya sikap dan makna bahwa sayur itu "baik, sehat, dan pantas" adalah tahap?',
    options: [
      'Tahap Pengenalan rasa dan tekstur sejak dini.',
      'Tahap Pembiasaan melalui pengulangan menu harian.',
      'Tahap Pemeliharaan kebiasaan menjadi gaya hidup menetap.',
      'Tahap Internalisasi Nilai dalam diri anggota keluarga.',
      'Tahap Pengawasan ketat terhadap distraksi layar gawai.',
    ],
    correct: 3,
    explanation:
      'Urutan 5 tahap pembentukan kebiasaan makan di keluarga (slide 9): (1) Pengenalan -> (2) Pembiasaan -> (3) Peniruan -> (4) Internalisasi Nilai (terbentuknya sikap, preferensi, dan makna makan apa yang dianggap baik, sehat, pantas) -> (5) Pemeliharaan.',
    optionExplanations: [
      'Keliru: pengenalan adalah tahap pertama ketika anak mulai mengenal rasa, tekstur, dan jenis makanan.',
      'Keliru: pembiasaan adalah tahap kedua berupa pengulangan konsumsi sehat dalam rutinitas keluarga.',
      'Keliru: pemeliharaan adalah tahap kelima (terakhir) ketika kebiasaan sudah konsisten menjadi gaya hidup.',
      'Benar: tahap ke-4 (Internalisasi Nilai) menandai terbentuknya sikap, preferensi, dan makna baik/sehat/pantas.',
      'Keliru: pengawasan adalah salah satu mekanisme sosialisasi dan peran keluarga, bukan nama tahap ke-4.',
    ],
    slideImg: slideRef('keluarga', 9, 'stimulus'),
  },
  {
    id: 'sos-b-065',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C3',
    question:
      'Dalam prinsip "Responsive Feeding" untuk membentuk kebiasaan makan sehat anak, tindakan orang tua manakah yang secara langsung MENCERMINKAN salah satu dari lima prinsip utamanya?',
    options: [
      'Menyalakan video kartun di ponsel agar anak bersemangat membuka mulut saat disuapi.',
      'Mengarahkan anak menghabiskan piring makan penuh demi mengejar target energi harian.',
      'Mengganti sayur yang ditolak pertama kali dengan nugget goreng agar anak mau makan.',
      'Menyajikan makanan baru dalam porsi besar sekaligus agar anak cepat terbiasa rasanya.',
      'Mengenali sinyal lapar-kenyang anak serta memberi pujian saat anak mencoba menu baru.',
    ],
    correct: 4,
    explanation:
      'Lima prinsip utama Responsive Feeding (slide 12): (1) mengenali & merespons sinyal lapar-kenyang anak, (2) tidak memaksa anak makan, (3) mengenalkan makanan baru bertahap & berulang, (4) suasana makan hangat tanpa distraksi berlebihan, (5) memberikan dukungan positif seperti pujian atas usaha mencoba makanan baru.',
    optionExplanations: [
      'Keliru: penggunaan gadget/TV saat makan adalah distraksi yang justru harus dihindari dalam responsive feeding.',
      'Keliru: memaksa anak menghabiskan piring melanggar prinsip tidak memaksa dan merespons sinyal kenyang.',
      'Keliru: menyerah pada penolakan pertama dan mengganti dengan UPF menghambat eksplorasi makanan sehat.',
      'Keliru: pengenalan makanan baru seharusnya dilakukan secara bertahap dan berulang, bukan sekaligus memaksa.',
      'Benar: peka terhadap sinyal lapar-kenyang dan memberi dukungan positif adalah inti responsive feeding.',
    ],
    slideImg: slideRef('keluarga', 12, 'reference'),
  },
  {
    id: 'sos-b-066',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C4',
    question:
      'Penerapan Responsive Feeding secara konsisten di rumah menghasilkan empat implikasi jangka panjang bagi kebiasaan makan anak, salah satunya adalah?',
    options: [
      'Anak lebih mandiri mengatur asupan makan serta menurun risiko menjadi picky eater.',
      'Anak terbiasa meminta tambahan porsi besar melebihi kebutuhan energi basal hariannya.',
      'Anak cenderung memilih hidangan bertekstur lembut agar proses mengunyah lebih ringkas.',
      'Anak menjadi terbiasa memerlukan tontonan edukatif singkat untuk memulai jam makan.',
      'Anak berkembang mandiri sehingga peran keteladanan orang tua berkurang sejak usia dini.',
    ],
    correct: 0,
    explanation:
      'Empat implikasi Responsive Feeding (slide 12): anak lebih mandiri mengatur asupan makan, terbentuk sikap positif terhadap makanan sehat, menurunkan risiko masalah makan (picky eater/susah makan), dan menjadi fondasi pola makan sehat hingga dewasa.',
    optionExplanations: [
      'Benar: kemandirian mengatur asupan dan turunnya risiko picky eater merupakan implikasi langsung responsive feeding.',
      'Keliru: responsive feeding melatih regulasi kenyang alami, bukan makan melebihi kebutuhan.',
      'Keliru: responsive feeding justru mendorong eksplorasi beragam rasa dan tekstur secara bertahap.',
      'Keliru: responsive feeding secara eksplisit menghindari distraksi gadget dan TV saat makan.',
      'Keliru: keteladanan orang tua tetap menjadi faktor kunci keberhasilan pembinaan kebiasaan makan.',
    ],
    slideImg: slideRef('keluarga', 12, 'reference'),
  },
  {
    id: 'sos-b-067',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C3',
    question:
      'Dalam dinamika transisi pola makan keluarga Indonesia dari tradisional menuju gaya hidup modern dengan peningkatan konsumsi ultra-processed food (UPF), dampak gizi ganda yang muncul secara bersamaan adalah?',
    options: [
      'Kelebihan asupan serat larut air disertai penurunan dramatis asupan natrium harian.',
      'Risiko malnutrisi seperti underweight/stunting bersamaan dengan gizi lebih serta PTM.',
      'Hilangnya seluruh kasus anemia defisiensi besi dan meningkatnya kepadatan tulang anak.',
      'Peningkatan konsumsi sayur lokal disertai penurunan angka kejadian gangguan pencernaan.',
      'Keseimbangan sempurna asupan mikronutrien pada seluruh kelompok usia keluarga modern.',
    ],
    correct: 1,
    explanation:
      'Dinamika transisi pola makan keluarga modern (naiknya UPF/tinggi GGL, turunnya sayur/buah segar) memicu beban ganda gizi: risiko malnutrisi (underweight, stunting, kurang mikronutrien) sekaligus gizi lebih/obesitas dan PTM (jantung, diabetes, hipertensi).',
    optionExplanations: [
      'Keliru: UPF justru rendah serat dan tinggi natrium/gula/lemak.',
      'Benar: beban ganda berupa kurang gizi/defisiensi mikronutrien dan gizi lebih/PTM menjadi ancaman utama.',
      'Keliru: kurangnya pangan segar bergizi tetap mempertahankan risiko anemia dan defisiensi mikronutrien.',
      'Keliru: keluarga modern justru menghadapi penurunan konsumsi sayur-buah segar serta gangguan pencernaan.',
      'Keliru: dominasi UPF menciptakan kesenjangan dan ketidakseimbangan mikronutrien, bukan keseimbangan sempurna.',
    ],
    slideImg: slideRef('keluarga', 10, 'reference'),
  },
  {
    id: 'sos-b-068',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C4',
    question:
      'Amati studi kasus anak perempuan usia 5 tahun pada slide berikut (lebih suka nugget/sosis/mi instan, menolak sayur-buah, makan tak teratur sambil menonton TV/HP). Faktor "Budaya Makan Keluarga" dalam analisis kasus tersebut merujuk pada kondisi apa?',
    options: [
      'Teman sebaya di sekolah yang sering membawa bekal makanan instan kemasan.',
      'Paparan iklan makanan cepat saji di televisi dan media sosial yang menarik anak.',
      'Kebiasaan anggota keluarga sendiri yang memang jarang mengonsumsi sayur dan buah.',
      'Anggapan bahwa makanan instan lebih praktis, murah, dan menghemat waktu kerja.',
      'Sikap orang tua yang kurang menerapkan aturan makan dan sering mengalah pada anak.',
    ],
    correct: 2,
    explanation:
      'Dalam analisis 5 faktor studi kasus anak 5 tahun (slide 13): Pola Asuh (kurang aturan, sering mengalah), Sosial Ekonomi (instan dianggap praktis/murah/hemat waktu), Budaya Makan Keluarga (keluarga juga jarang makan sayur & buah), Pengaruh Media (iklan TV/medsos), Lingkungan Sosial (teman sebaya bawa instan).',
    optionExplanations: [
      'Keliru: bekal teman sebaya termasuk dalam faktor Lingkungan Sosial.',
      'Keliru: iklan makanan cepat saji di TV/medsos termasuk dalam faktor Pengaruh Media.',
      'Benar: jarang makan sayur-buah sebagai kebiasaan serumah adalah wujud faktor Budaya Makan Keluarga.',
      'Keliru: pertimbangan praktis, murah, dan hemat waktu masuk dalam faktor Sosial Ekonomi.',
      'Keliru: kurangnya aturan dan sikap sering mengalah masuk dalam faktor Pola Asuh.',
    ],
    slideImg: slideRef('keluarga', 13, 'stimulus'),
  },
  {
    id: 'sos-b-069',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C3',
    question:
      'Masih merujuk pada studi kasus anak perempuan usia 5 tahun yang gemar makanan instan dan menolak sayur-buah, mengapa dampak jangka pendek dan menengah pada status gizinya dapat berupa "underweight ATAU overweight"?',
    options: [
      'Makanan instan selalu bebas kalori sehingga anak otomatis mengalami penurunan berat badan drastis.',
      'Sayur dan buah merupakan satu-satunya sumber energi utama yang menentukan kenaikan berat badan anak.',
      'Menonton televisi saat makan secara fisiologis meningkatkan metabolisme basal anak hingga dua kali lipat.',
      'Asupan tinggi energi-lemak memicu overweight, sedangkan makan tak teratur dan kurang gizi seimbang bisa memicu underweight.',
      'Status gizi anak usia 5 tahun hanya ditentukan oleh faktor genetik tanpa dipengaruhi kebiasaan makan.',
    ],
    correct: 3,
    explanation:
      'Pola makan tinggi pangan instan dan rendah sayur/buah menyebabkan ketidakseimbangan gizi (kurang serat, vitamin, mineral); jika asupan padat energi berlebih memicu overweight, sedangkan jika porsi tidak teratur/picky eater parah dan sering infeksi dapat memicu underweight.',
    optionExplanations: [
      'Keliru: makanan instan seperti nugget, sosis, dan mi instan justru umumnya padat energi dan tinggi lemak/natrium.',
      'Keliru: sayur dan buah terutama memasok serat, vitamin, dan mineral, bukan satu-satunya sumber kalori.',
      'Keliru: menonton TV saat makan justru menurunkan aktivitas fisik dan mengganggu kepekaan rasa kenyang.',
      'Benar: ketidakseimbangan energi dan zat gizi dapat mengarah ke kedua spektrum malnutrisi (underweight maupun overweight).',
      'Keliru: kebiasaan makan keluarga adalah determinan lingkungan yang sangat kuat terhadap status gizi anak.',
    ],
    slideImg: slideRef('keluarga', 13, 'reference'),
  },
  {
    id: 'sos-b-070',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C3',
    question:
      'Dalam 6 peranan keluarga membina kebiasaan makan (Pendidik, Pemberi contoh, Penyedia makanan, Pengatur pola makan, Pengawas, Pembentuk budaya), tindakan orang tua menyediakan stok buah potong segar di kulkas dan membatasi stok minuman manis kemasan terutama mewujudkan peran sebagai?',
    options: [
      'Pembentuk budaya melalui pewarisan resep upacara adat daerah.',
      'Pendidik melalui penyampaian materi tabel angka kecukupan gizi.',
      'Pemberi contoh melalui ekspresi menikmati sayur saat makan siang.',
      'Pengatur jadwal melalui penetapan jam makan malam keluarga.',
      'Penyedia makanan sekaligus pengawas lingkungan pangan di rumah.',
    ],
    correct: 4,
    explanation:
      'Menyediakan bahan pangan sehat di rumah adalah wujud peran Penyedia Makanan, sementara membatasi paparan stok minuman manis kemasan mencerminkan peran Pengawas dalam mengendalikan kualitas asupan keluarga.',
    optionExplanations: [
      'Keliru: pembentuk budaya berfokus pada nilai, norma, dan tradisi makan yang diwariskan keluarga.',
      'Keliru: peran pendidik menekankan pemberian pengetahuan dan pemahaman gizi kepada anggota keluarga.',
      'Keliru: pemberi contoh (role model) terwujud saat orang tua langsung mempraktikkan makan sehat di depan anak.',
      'Keliru: pengatur pola makan menyangkut keteraturan jadwal, frekuensi, dan keseimbangan menu harian.',
      'Benar: menghadirkan pangan sehat sekaligus membatasi pangan tidak sehat adalah peran penyedia dan pengawas.',
    ],
    slideImg: slideRef('keluarga', 5, 'reference'),
  },
  {
    id: 'sos-b-071',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C3',
    question:
      'Pada slide Aplikasi Sosioantropologi Gizi dalam Pelayanan Gizi, urutan lima langkah sistematis yang harus ditempuh ahli gizi saat merancang program berbasis keluarga dan masyarakat adalah?',
    options: [
      'Asesmen konteks sosial budaya -> Analisis masalah gizi -> Perencanaan intervensi -> Pelaksanaan -> Evaluasi & adaptasi.',
      'Pelaksanaan edukasi -> Evaluasi status gizi -> Asesmen konteks budaya -> Perencanaan intervensi -> Analisis masalah.',
      'Analisis masalah gizi -> Perencanaan intervensi -> Asesmen konteks budaya -> Evaluasi -> Pelaksanaan program.',
      'Perencanaan intervensi -> Asesmen konteks budaya -> Pelaksanaan -> Analisis masalah gizi -> Evaluasi akhir.',
      'Asesmen antropometri saja -> Distribusi suplemen -> Pelaksanaan konseling -> Evaluasi -> Perencanaan lanjutan.',
    ],
    correct: 0,
    explanation:
      'Lima langkah penerapan sosioantropologi gizi dalam pelayanan gizi (slide 14): (1) Asesmen Konteks Sosial Budaya -> (2) Analisis Masalah Gizi -> (3) Perencanaan Intervensi -> (4) Pelaksanaan -> (5) Evaluasi & Adaptasi.',
    optionExplanations: [
      'Benar: proses dimulai dari asesmen konteks sosial budaya hingga evaluasi dan adaptasi berkelanjutan.',
      'Keliru: pelaksanaan tidak dapat mendahului asesmen budaya dan analisis masalah gizi.',
      'Keliru: asesmen konteks sosial budaya harus menjadi langkah awal sebelum analisis dan perencanaan.',
      'Keliru: perencanaan intervensi tanpa asesmen konteks terlebih dahulu berisiko ditolak masyarakat.',
      'Keliru: asesmen hanya antropometri tanpa konteks sosial budaya tidak sesuai prinsip sosioantropologi gizi.',
    ],
    slideImg: slideRef('keluarga', 14, 'reference'),
  },
  {
    id: 'sos-b-072',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C3',
    question:
      'Dalam Strategi Penguatan Kebiasaan Makan Sehat di Tingkat Keluarga (slide 11), pelibatan seluruh anggota keluarga—termasuk anak—dalam memilih, menyiapkan, dan memasak makanan bertujuan utama untuk?',
    options: [
      'Menekan pengeluaran belanja bahan pangan harian hingga separuh anggaran bulanan.',
      'Membangun rasa memiliki, minat mencoba pangan sehat, serta kebiasaan positif bersama.',
      'Mengambil alih fungsi edukasi literasi gizi dari sekolah maupun puskesmas setempat.',
      'Menyamakan ukuran porsi energi harian antara anak balita dan anggota keluarga dewasa.',
      'Membentuk keseragaman selera pada satu menu pokok yang dimasak berulang tiap pekan.',
    ],
    correct: 1,
    explanation:
      'Melibatkan anggota keluarga (termasuk anak) dalam memilih, menyiapkan, dan memasak pangan sehat membangun keterlibatan aktif, sikap positif, serta keberlanjutan kebiasaan makan sehat sekaligus mempererat hubungan keluarga.',
    optionExplanations: [
      'Keliru: tujuan utamanya adalah pembentukan kebiasaan dan penerimaan makanan sehat, bukan pemangkasan anggaran 50%.',
      'Benar: partisipasi langsung menumbuhkan rasa memiliki, minat eksplorasi pangan sehat, dan ikatan keluarga.',
      'Keliru: dukungan literasi dari sekolah, puskesmas, dan media tetap menjadi pilar pendukung lingkungan.',
      'Keliru: kebutuhan porsi energi tetap harus disesuaikan dengan usia dan kondisi fisiologis masing-masing.',
      'Keliru: strategi keluarga justru menekankan menu sehat yang beragam dan memanfaatkan pangan lokal musiman.',
    ],
    slideImg: slideRef('keluarga', 11, 'reference'),
  },
  {
    id: 'sos-b-073',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C3',
    question:
      'Salah satu tantangan khas kebiasaan makan keluarga modern di perkotaan yang turut memperlemah keseragaman menu sehat di rumah (slide 10) adalah?',
    options: [
      'Ketiadaan akses informasi resep sehat di media daring maupun fasilitas kesehatan.',
      'Larangan adat perkotaan terhadap konsumsi buah-buahan musiman lokal.',
      'Perbedaan preferensi makan antaranggota keluarga serta terbatasnya waktu memasak.',
      'Kelebihan waktu luang orang tua yang mendorong eksperimen bumbu berlebihan.',
      'Sulitnya memperoleh produk pangan olahan praktis di lingkungan permukiman.',
    ],
    correct: 2,
    explanation:
      'Slide 10 mencatat lima tantangan utama keluarga modern: naiknya konsumsi tinggi GGL, turunnya pangan segar (sayur/buah), paparan iklan tak sehat pada anak, keterbatasan waktu menyiapkan makanan sehat, dan perbedaan preferensi makan antaranggota keluarga.',
    optionExplanations: [
      'Keliru: informasi resep sehat di era digital sebenarnya sangat banyak, tantangannya adalah literasi dan waktu.',
      'Keliru: tidak ada larangan adat perkotaan terhadap konsumsi buah musiman lokal.',
      'Benar: perbedaan selera antaranggota keluarga dan keterbatasan waktu memasak adalah tantangan nyata keluarga modern.',
      'Keliru: keluarga modern dengan orang tua bekerja justru menghadapi keterbatasan waktu, bukan kelebihan waktu.',
      'Keliru: akses makanan olahan praktis di perkotaan justru sangat tinggi dan mudah dijangkau.',
    ],
    slideImg: slideRef('keluarga', 10, 'reference'),
  },
  {
    id: 'sos-b-074',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C3',
    question:
      'Dalam slide 9, keberhasilan proses 5 tahap pembentukan kebiasaan makan anak di rumah ditopang oleh lima faktor kunci keberhasilan. Faktor manakah yang mencerminkan konsistensi lingkungan sosial-emosional saat makan?',
    options: [
      'Variasi kemasan produk impor yang menarik perhatian anak usia prasekolah.',
      'Penggunaan alat makan berharga mahal agar anak menghargai jam makan.',
      'Pemberian suplemen penambah nafsu makan setiap minggu secara rutin.',
      'Suasana makan positif, keteladanan orang tua, serta rutinitas yang konsisten.',
      'Penerapan target berat badan mingguan yang dipasang pada dinding ruang makan.',
    ],
    correct: 3,
    explanation:
      'Lima faktor kunci keberhasilan pembentukan kebiasaan makan (slide 9): (1) ketersediaan pangan sehat, (2) keteladanan orang tua, (3) suasana makan positif, (4) rutinitas yang konsisten, dan (5) dukungan nilai budaya keluarga.',
    optionExplanations: [
      'Keliru: kemasan produk impor bukan faktor kunci keberhasilan pembinaan kebiasaan makan keluarga.',
      'Keliru: harga alat makan tidak menentukan kualitas suasana emosional saat makan.',
      'Keliru: suplemen penambah nafsu makan bukan pengganti pola pembiasaan makan sehat.',
      'Benar: suasana makan positif, keteladanan orang tua, dan rutinitas konsisten adalah inti faktor kunci keberhasilan.',
      'Keliru: target berat badan ketat di ruang makan justru dapat menciptakan tekanan emosional pada anak.',
    ],
    slideImg: slideRef('keluarga', 9, 'reference'),
  },
  {
    id: 'sos-b-075',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C4',
    question:
      'Dampak kesehatan "kesenjangan pola makan antaranggota keluarga" pada keluarga modern (slide 10) paling tepat dicontohkan oleh situasi rumah tangga berikut?',
    options: [
      'Seluruh anggota keluarga menyantap menu nasi, ikan bakar, dan sayur bening bersama setiap malam.',
      'Bayi berusia 8 bulan diberi MP-ASI lumat sementara orang dewasa mengonsumsi makanan keluarga utuh.',
      'Keluarga memanfaatkan buah musiman lokal sebagai selingan sore bagi anak maupun orang tua.',
      'Ibu dan ayah menyesuaikan porsi energi harian sesuai kebutuhan aktivitas kerja masing-masing.',
      'Orang tua mengonsumsi masakan rumah tradisional sementara anak terbiasa makan cepat saji pesan antar sendiri.',
    ],
    correct: 4,
    explanation:
      'Kesenjangan pola makan antaranggota keluarga terjadi ketika tradisi makan bersama memudar dan preferensi terpecah—misalnya orang tua masih makan masakan tradisional sementara anak/remaja terbiasa menyantap makanan instan/cepat saji sendiri.',
    optionExplanations: [
      'Keliru: makan menu bergizi bersama justru menunjukkan keselarasan pola makan sehat keluarga.',
      'Keliru: perbedaan tekstur MP-ASI bayi 8 bulan adalah adaptasi fisiologis wajar, bukan kesenjangan pola makan modern.',
      'Keliru: konsumsi buah lokal bersama mencerminkan kebiasaan makan sehat lintas generasi.',
      'Keliru: penyesuaian porsi sesuai kebutuhan energi individu merupakan prinsip gizi seimbang yang tepat.',
      'Benar: terpisahnya menu dan kualitas asupan antara orang tua dan anak mencerminkan kesenjangan pola makan modern.',
    ],
    slideImg: slideRef('keluarga', 10, 'reference'),
  },
  {
    id: 'sos-b-076',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C3',
    question:
      'Pada aplikasi sosioantropologi gizi dalam pelayanan gizi (slide 14), contoh penerapan nyata agar pesan perubahan perilaku makan lebih diterima dan berkelanjutan di masyarakat adalah?',
    options: [
      'Edukasi gizi memakai makanan khas daerah, melibatkan tokoh lokal, serta selaras waktu makan.',
      'Mengadopsi contoh menu diet Barat agar peserta penyuluhan merasa program modern dan bergengsi.',
      'Menyampaikan ceramah berbasis istilah biokimia klinis agar kredibilitas ahli gizi lebih kuat.',
      'Menetapkan satu jadwal makan standar nasional yang seragam bagi wilayah agraris dan pesisir.',
      'Mengubah kebiasaan makan bersama setempat menjadi sistem kotak porsi individual standar klinis.',
    ],
    correct: 0,
    explanation:
      'Tiga contoh penerapan konkret pada slide 14 adalah: (1) edukasi gizi menggunakan makanan khas daerah, (2) melibatkan tokoh masyarakat/keluarga dalam intervensi, dan (3) menyesuaikan pesan gizi dengan kebiasaan waktu makan setempat (misalnya makan bersama).',
    optionExplanations: [
      'Benar: ketiganya adalah contoh penerapan eksplisit agar intervensi relevan, diterima, dan berkelanjutan.',
      'Keliru: menu asing yang tidak kontekstual justru sulit diterapkan dan tidak menghargai kearifan lokal.',
      'Keliru: ceramah satu arah penuh jargon teknis tanpa pelibatan keluarga kurang komunikatif dan tidak partisipatif.',
      'Keliru: mengabaikan ritme waktu makan dan kerja lokal menghambat kepatuhan jangka panjang.',
      'Keliru: menghilangkan tradisi makan bersama justru merusak modal sosial pendukung kebiasaan makan sehat.',
    ],
    slideImg: slideRef('keluarga', 14, 'reference'),
  },
  {
    id: 'sos-b-077',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C2',
    question:
      'Inti pesan dari penerapan sosioantropologi gizi dalam pelayanan gizi menurut slide penutup Peranan Keluarga adalah?',
    options: [
      'Keberhasilan intervensi gizi semata-mata ditentukan oleh ketepatan perhitungan kebutuhan kalori harian.',
      'Pelayanan gizi efektif tidak hanya berbasis ilmu gizi, tetapi juga memahami manusia, budaya, dan konteks sosialnya.',
      'Faktor budaya selalu menjadi penghambat utama sehingga harus diganti total oleh standar medis modern.',
      'Perubahan perilaku makan masyarakat hanya dapat dicapai melalui regulasi sanksi hukum pemerintah.',
      'Pelayanan gizi klinis di rumah sakit tidak perlu mempertimbangkan kebiasaan makan keluarga pasien.',
    ],
    correct: 1,
    explanation:
      'Inti pesan slide 14 secara tegas menyatakan: "Pelayanan gizi yang efektif tidak hanya berbasis ilmu gizi, tetapi juga harus memahami manusia, budaya, dan konteks sosialnya."',
    optionExplanations: [
      'Keliru: ketepatan perhitungan kalori penting, tetapi tanpa pemahaman sosial-budaya sering gagal diterapkan.',
      'Benar: memadukan ilmu gizi dengan pemahaman manusia, budaya, dan konteks sosial adalah kunci efektivitas.',
      'Keliru: budaya tidak selalu menghambat; banyak kearifan lokal justru menjadi modal penguatan gizi.',
      'Keliru: perubahan perilaku makan berkelanjutan dibangun melalui edukasi partisipatif, bukan semata sanksi hukum.',
      'Keliru: pelayanan gizi klinis tetap perlu memahami konteks keluarga agar diet pascapulang dapat dijalankan.',
    ],
    slideImg: slideRef('keluarga', 14, 'reference'),
  },
  {
    id: 'sos-b-078',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C3',
    question:
      'Dalam upaya adaptasi keluarga menghadapi derasnya arus modernisasi dan promosi makanan ultra-proses (slide 10), langkah paling operasional yang dianjurkan bagi orang tua bekerja adalah?',
    options: [
      'Menghapus waktu sarapan agar keluarga cukup makan satu kali dalam porsi besar pada malam hari.',
      'Mengandalkan suplemen serat pabrikan sebagai pengganti penuh sayur dan buah segar di rumah.',
      'Meningkatkan literasi gizi, merencanakan menu sehat praktis, membatasi UPF, serta membangun makan bersama.',
      'Membiarkan setiap anggota keluarga memesan makanan instan berbeda setiap hari demi efisiensi waktu.',
      'Melarang anak bergaul dengan teman sekolah yang membawa bekal makanan kemasan pabrik.',
    ],
    correct: 2,
    explanation:
      'Upaya adaptasi keluarga (slide 10): meningkatkan literasi gizi, merencanakan menu sehat dan praktis, membatasi makanan ultra-proses (UPF), serta membangun kembali kebiasaan makan bersama.',
    optionExplanations: [
      'Keliru: melewatkan sarapan dan makan sekali dalam porsi sangat besar merusak keteraturan pola makan.',
      'Keliru: suplemen serat tidak dapat menggantikan matriks zat gizi utuh dari sayur dan buah segar.',
      'Benar: kombinasi literasi gizi, meal planning sehat-praktis, pembatasan UPF, dan makan bersama adalah adaptasi tepat.',
      'Keliru: kebiasaan memesan instan terpisah justru memperlebar kesenjangan pola makan dan asupan GGL.',
      'Keliru: melarang pergaulan anak bukan solusi pedagogis; yang diperlukan adalah penguatan kebiasaan di rumah.',
    ],
    slideImg: slideRef('keluarga', 10, 'reference'),
  },
  {
    id: 'sos-b-079',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C3',
    question:
      'Pada tahap "Evaluasi dan Adaptasi" dalam lima langkah penerapan sosioantropologi gizi di pelayanan gizi, kegiatan yang membedakannya dari evaluasi klinis biasa adalah?',
    options: [
      'Mengukur berat badan pasien satu kali di klinik sebagai indikator akhir keberhasilan diet.',
      'Mengakhiri program intervensi apabila capaian bulan pertama masih berada di bawah target.',
      'Menghitung jumlah brosur penyuluhan yang terbagi sebagai tolok ukur penerimaan warga.',
      'Menilai hasil program sekaligus mengadaptasi strategi mengikuti dinamika sosial budaya.',
      'Menyeragamkan modul penyuluhan antarwilayah agar standar operasional lebih mudah diaudit.',
    ],
    correct: 3,
    explanation:
      'Tahap ke-5 (Evaluasi & Adaptasi) tidak berhenti pada pengukuran luaran, melainkan menilai hasil serta menyesuaikan strategi pelayanan gizi mengikuti dinamika sosial budaya masyarakat yang terus berkembang.',
    optionExplanations: [
      'Keliru: pengukuran tunggal tanpa meninjau keberlanjutan perilaku rumah tangga tidak mencerminkan adaptasi.',
      'Keliru: evaluasi justru dipakai untuk memperbaiki strategi, bukan langsung menghentikan program.',
      'Keliru: jumlah brosur hanya indikator keluaran administratif, bukan evaluasi penerimaan sosial-budaya.',
      'Benar: menilai hasil sekaligus mengadaptasi strategi mengikuti dinamika sosial budaya adalah inti tahap ke-5.',
      'Keliru: penyeragaman kaku tanpa umpan balik lokal bertentangan dengan prinsip adaptasi budaya.',
    ],
    slideImg: slideRef('keluarga', 14, 'reference'),
  },
  {
    id: 'sos-b-080',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C3',
    question:
      'Salah satu ciri khas pola makan tradisional keluarga Indonesia sebelum intensifikasi modernisasi dan ultra-processed food adalah?',
    options: [
      'Dominasi tunggal produk susu fermentasi dan roti gandum sebagai makanan pokok utama.',
      'Pola konsumsi individual di ruang terpisah tanpa keterkaitan dengan momentum perayaan.',
      'Minimnya penggunaan rempah alami karena keterbatasan keanekaragaman tanaman lokal.',
      'Ketergantungan tinggi pada makanan beku siap panaskan untuk menghemat bahan bakar dapur.',
      'Berbasis serealia/nasi, lauk dan sayur beragam sesuai daerah, kaya rempah, serta tradisi makan bersama.',
    ],
    correct: 4,
    explanation:
      'Pola makan tradisional keluarga Indonesia bercirikan makanan pokok berbasis serealia/nasi (dan pangan lokal daerah), sayur serta lauk beragam sesuai daerah, kaya rempah, tradisi makan bersama, serta erat kaitannya dengan perayaan.',
    optionExplanations: [
      'Keliru: produk susu dan roti gandum merupakan pola khas sebagian wilayah Barat, bukan tradisi Indonesia.',
      'Keliru: tradisi keluarga Indonesia justru menekankan makan bersama dan keterkaitan dengan perayaan.',
      'Keliru: kuliner tradisional Indonesia justru sangat kaya akan penggunaan bumbu dan rempah alami.',
      'Keliru: makanan beku siap panaskan merupakan ciri modernisasi dan teknologi rantai dingin.',
      'Benar: kelima ciri tersebut secara akurat mendeskripsikan pola makan tradisional keluarga Indonesia.',
    ],
    slideImg: slideRef('keluarga', 7, 'reference'),
  },
];
