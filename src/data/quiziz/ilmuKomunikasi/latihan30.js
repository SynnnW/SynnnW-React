// src/data/quiziz/ilmuKomunikasi/latihan30.js
// 30 Soal Latihan HOTS C4–C5 Ilmu Komunikasi (Prodi Gizi Klinik)
// 100% terpisah dari 70 Soal Belajar (0% duplikasi): 5 soal × 6 PPT = 30 soal
// Kunci seimbang tepat: 6×A, 6×B, 6×C, 6×D, 6×E (tepat 1× tiap huruf per PPT, tanpa kunci berurutan sama)

export const ILKOM_LATIHAN_30 = [
  // ===================== PPT 1: KOMUNIKASI MASSA (5 SOAL) =====================
  {
    id: 'ilkom-l-001',
    deckId: 'kommassa',
    topic: 'Komunikasi Massa',
    slideRef: 'PPT 1 · Slide 16',
    bloom: 'C4',
    question:
      'Sebuah iklan televisi mengenai gaya hidup sehat yang diproduksi di ibu kota dianggap wajar oleh penonton perkotaan, tetapi memicu penolakan di beberapa daerah karena gaya berpakaian pemerannya dinilai tidak sopan terhadap adat lokal. Hambatan komunikasi massa yang terjadi adalah apa?',
    options: [
      'Hambatan teknis saluran',
      'Hambatan semantik bahasa',
      'Hambatan sosial dan budaya',
      'Hambatan organisasi media',
      'Hambatan fisik ekologis',
    ],
    correct: 2,
    explanation:
      'Hambatan sosial dan budaya terjadi akibat perbedaan nilai, norma, adat, dan budaya antara komunikator dan komunikan—persis seperti contoh slide di mana iklan yang wajar di kota besar dianggap tidak sopan di daerah tertentu.',
    optionExplanations: [
      'Keliru: hambatan teknis berkaitan dengan gangguan sinyal atau kerusakan perangkat siaran.',
      'Keliru: hambatan semantik timbul dari perbedaan makna kata atau istilah teknis.',
      'Benar: perbedaan norma kesopanan dan adat antara pembuat iklan kota dengan masyarakat daerah adalah hambatan sosial-budaya.',
      'Keliru: hambatan organisasi bersumber dari kebijakan redaksi atau kepentingan pemilik lembaga media.',
      'Keliru: hambatan fisik ekologis disebabkan gangguan lingkungan sekitar seperti kebisingan suara.',
    ],
  },
  {
    id: 'ilkom-l-002',
    deckId: 'kommassa',
    topic: 'Komunikasi Massa',
    slideRef: 'PPT 1 · Slide 16',
    bloom: 'C4',
    question:
      'Warga di wilayah kepulauan terpencil tidak dapat mengakses kampanye gizi berbasis situs web pemerintah akibat keterbatasan jaringan internet dan rendahnya kemampuan memilah berita hoaks kesehatan. Kondisi ini mencerminkan hambatan apa?',
    options: [
      'Hambatan teknologis digital',
      'Hambatan persepsi khalayak',
      'Hambatan psikologis audiens',
      'Hambatan semantik istilah',
      'Hambatan struktural redaksi',
    ],
    correct: 0,
    explanation:
      'Hambatan teknologis digital (modern) muncul akibat kesenjangan akses terhadap teknologi komunikasi (seperti keterbatasan internet di daerah terpencil) dan rendahnya literasi digital masyarakat.',
    optionExplanations: [
      'Benar: kesenjangan akses internet dan rendahnya literasi digital merupakan ciri khas hambatan teknologis digital (modern).',
      'Keliru: hambatan persepsi merujuk perbedaan penafsiran berita akibat perbedaan pengalaman atau sudut pandang.',
      'Keliru: hambatan psikologis berasal dari prasangka, emosi, sikap, atau motivasi penerima.',
      'Keliru: hambatan semantik muncul akibat penggunaan istilah atau simbol bahasa yang sulit dipahami.',
      'Keliru: hambatan struktural redaksi berasal dari intervensi pemilik atau kebijakan internal media.',
    ],
  },
  {
    id: 'ilkom-l-003',
    deckId: 'kommassa',
    topic: 'Komunikasi Massa',
    slideRef: 'PPT 1 · Slide 17',
    bloom: 'C4',
    question:
      'Seorang remaja merasa takut sesaat setelah menonton film horor, sedangkan anak yang terpapar tayangan kekerasan di televisi secara berulang bertahun-tahun tumbuh menjadi pribadi yang lebih agresif. Pasangan efek komunikasi massa yang tepat untuk kedua kasus secara berurutan adalah apa?',
    options: [
      'Efek kognitif yang meningkatkan pengetahuan dan efek politik yang mengubah pilihan suara warga.',
      'Efek sosial yang menciptakan tren gaya hidup dan efek ekonomi yang mendongkrak penjualan produk.',
      'Efek konatif berupa tindakan membeli produk dan efek afektif berupa kesedihan melihat berita bencana.',
      'Efek jangka panjang yang membentuk nilai permanen dan efek jangka pendek yang langsung memudar.',
      'Efek jangka pendek yang muncul sementara dan efek jangka panjang akibat paparan media berulang.',
    ],
    correct: 4,
    explanation:
      'Efek jangka pendek muncul langsung dan sementara segera setelah paparan (contoh slide: emosi sementara setelah menonton film horor), sedangkan efek jangka panjang muncul setelah paparan berulang dalam waktu lama sehingga membentuk sikap/nilai baru (contoh slide: anak sering menonton kekerasan menjadi lebih agresif).',
    optionExplanations: [
      'Keliru: kedua fenomena tidak membahas peningkatan pengetahuan kognitif maupun perilaku politik pemilu.',
      'Keliru: contoh tersebut tidak merujuk tren sosial remaja ataupun aktivitas pasar ekonomi.',
      'Keliru: rasa takut sesaat dan agresivitas menahun secara spesifik mencontohkan dimensi waktu efek (pendek vs panjang).',
      'Keliru: urutan kedua efek pada pernyataan ini terbalik dibanding urutan kasus dalam pertanyaan.',
      'Benar: ketakutan sesaat pascafilm horor adalah efek jangka pendek, dan agresivitas akibat paparan berulang adalah efek jangka panjang.',
    ],
  },
  {
    id: 'ilkom-l-004',
    deckId: 'kommassa',
    topic: 'Komunikasi Massa',
    slideRef: 'PPT 1 · Slide 15',
    bloom: 'C4',
    question:
      'Dinas Kesehatan bersama media lokal meluncurkan kampanye serentak untuk menggerakkan warga berpartisipasi dalam aksi donor darah massal dan kerja bakti kebersihan sanitasi lingkungan. Fungsi komunikasi massa yang dominan dijalankan adalah apa?',
    options: [
      'Fungsi korelasi',
      'Fungsi mobilisasi',
      'Fungsi pengawasan',
      'Fungsi hiburan',
      'Fungsi informasi',
    ],
    correct: 1,
    explanation:
      'Fungsi mobilisasi bertujuan menggerakkan masyarakat untuk bertindak nyata dalam suatu tujuan bersama, dengan contoh langsung di slide berupa kampanye donor darah dan gerakan menjaga lingkungan.',
    optionExplanations: [
      'Keliru: fungsi korelasi menjelaskan dan menafsirkan makna peristiwa melalui editorial atau talkshow.',
      'Benar: menggerakkan aksi kolektif seperti donor darah dan gerakan lingkungan merupakan contoh utama fungsi mobilisasi.',
      'Keliru: fungsi pengawasan (watchdog) memantau kekuasaan dan mengungkap penyimpangan sosial.',
      'Keliru: fungsi hiburan memberi kesenangan dan mengurangi ketegangan melalui film atau komedi.',
      'Keliru: fungsi informasi hanya menyampaikan data dan berita peristiwa tanpa menggerakkan aksi bersama.',
    ],
  },
  {
    id: 'ilkom-l-005',
    deckId: 'kommassa',
    topic: 'Komunikasi Massa',
    slideRef: 'PPT 1 · Slide 9–11',
    bloom: 'C5',
    question:
      'Sebuah kabupaten ingin menurunkan angka ketidakpatuhan diet pasien diabetes yang masih kuat menolak pesan kesehatan karena selektivitas informasi. Berdasarkan tabel perbedaan komunikasi massa dan interpersonal, strategi paling efektif untuk mengubah sikap dan perilaku pasien adalah apa?',
    options: [
      'Mengandalkan siaran radio satu arah saja karena kemampuannya mengatasi proses seleksi audiens paling tinggi.',
      'Membagikan ribuan brosur serentak tanpa konseling karena feedback media cetak paling cepat membentuk sikap.',
      'Menghapus seluruh publikasi media massa karena media massa sama sekali tidak berperan meningkatkan pengetahuan.',
      'Mengombinasikan kampanye media massa untuk memperluas pengetahuan dengan konseling tatap muka guna mengubah perilaku.',
      'Memusatkan anggaran pada billboard jalan raya karena konteks interposed lebih kuat mengubah sikap dibanding tatap muka.',
    ],
    correct: 3,
    explanation:
      'Menurut tabel slide 11, komunikasi massa unggul dalam kecepatan menjangkau audiens luas dan perubahan pengetahuan (namun kemampuan mengatasi seleksi dan feedback rendah), sedangkan komunikasi interpersonal (face to face) unggul mengatasi proses seleksi dan mengubah sikap serta perilaku; keduanya saling melengkapi (slide 9).',
    optionExplanations: [
      'Keliru: kemampuan komunikasi massa mengatasi proses seleksi justru tergolong rendah, bukan tinggi.',
      'Keliru: media cetak memiliki jumlah feedback rendah dan dominan mengubah pengetahuan, bukan langsung perilaku.',
      'Keliru: media massa tetap sangat efektif mempercepat penyebaran pengetahuan awal ke khalayak luas.',
      'Benar: memadukan media massa (jangkau luas & ubah pengetahuan) dengan tatap muka (atasi seleksi & ubah sikap/perilaku) paling efektif.',
      'Keliru: konteks interposed milik komunikasi massa justru kalah kuat dibanding face to face untuk perubahan sikap dan perilaku.',
    ],
  },

  // ===================== PPT 2: PSIKOLOGI KOMUNIKASI (5 SOAL) =====================
  {
    id: 'ilkom-l-006',
    deckId: 'psikom',
    topic: 'Psikologi Komunikasi',
    slideRef: 'PPT 2 · Slide 8',
    bloom: 'C4',
    question:
      'Saat menjadi narasumber seminar gizi kampus, seorang mahasiswa awalnya ragu, tetapi setelah melihat anggukan antusias dan mendengar umpan balik positif dari audiens, ia menjadi jauh lebih bersemangat berbicara di depan umum. Fenomena ini merupakan contoh bentuk psikologi perilaku apa?',
    options: [
      'Pengkondisian klasik',
      'Motivasi dan penguatan',
      'Pembelajaran sosial',
      'Kebiasaan pengulangan',
      'Stimulus respons sesaat',
    ],
    correct: 1,
    explanation:
      'Motivasi dan Penguatan (Reinforcement) adalah dorongan internal atau eksternal yang memperkuat perilaku tertentu dalam komunikasi—contoh eksplisit di slide: umpan balik positif audiens membuat pembicara lebih termotivasi berbicara di depan umum.',
    optionExplanations: [
      'Keliru: pengkondisian klasik mengasosiasikan dua stimulus seperti musik ceria dengan merek minuman.',
      'Benar: umpan balik positif audiens yang memicu motivasi pembicara di depan umum adalah contoh langsung Reinforcement.',
      'Keliru: pembelajaran sosial terjadi melalui pengamatan dan peniruan perilaku tokoh atau influencer.',
      'Keliru: kebiasaan dan pengulangan terbentuk karena melakukan tindakan serupa berulang kali setiap hari.',
      'Keliru: stimulus respons (S–R) menggambarkan reaksi awal terhadap pesan tanpa fokus pada dorongan penguat berkelanjutan.',
    ],
  },
  {
    id: 'ilkom-l-007',
    deckId: 'psikom',
    topic: 'Psikologi Komunikasi',
    slideRef: 'PPT 2 · Slide 8',
    bloom: 'C4',
    question:
      'Sejak semester pertama praktik klinik, seorang mahasiswa gizi melatih diri menggunakan bahasa yang sopan setiap kali menyapa pasien dan keluarganya hingga kebiasaan berbicara santun tersebut muncul otomatis dalam percakapan sehari-hari. Proses ini menggambarkan bentuk perilaku apa?',
    options: [
      'Classical Conditioning',
      'Operant Conditioning',
      'Social Learning',
      'Stimulus–Respons',
      'Habit Formation',
    ],
    correct: 4,
    explanation:
      'Kebiasaan dan Pengulangan (Habit Formation) adalah perilaku komunikasi yang terbentuk karena dilakukan berulang kali hingga menjadi kebiasaan—contoh slide: membiasakan diri menggunakan bahasa sopan dalam percakapan sehari-hari.',
    optionExplanations: [
      'Keliru: Classical Conditioning berfokus pada asosiasi antara dua stimulus seperti jingle dan merek.',
      'Keliru: Operant Conditioning berfokus pada perubahan perilaku melalui pemberian reward atau punishment.',
      'Keliru: Social Learning berfokus pada proses mengamati dan meniru perilaku figur panutan.',
      'Keliru: Stimulus–Respons hanya menerangkan hubungan pesan menimbulkan reaksi secara langsung.',
      'Benar: pengulangan bahasa sopan setiap hari hingga menjadi kebiasaan otomatis adalah contoh Habit Formation.',
    ],
  },
  {
    id: 'ilkom-l-008',
    deckId: 'psikom',
    topic: 'Psikologi Komunikasi',
    slideRef: 'PPT 2 · Slide 6',
    bloom: 'C4',
    question:
      'Dalam tabel Lingkup Psikologi Perilaku dalam Ilmu Komunikasi, terdapat empat bidang aplikasi utama. Jika kepala instalasi gizi menerapkan prinsip psikologi untuk mengatur perilaku dan motivasi staf dapurnya, sementara tim promosi merancang pesan untuk mengubah perilaku konsumen pangan, kedua kegiatan itu masing-masing masuk lingkup aplikasi apa?',
    options: [
      'Komunikasi interpersonal untuk staf dapur dan komunikasi massa untuk promosi produk konsumen.',
      'Komunikasi massa untuk staf dapur dan komunikasi interpersonal untuk promosi produk konsumen.',
      'Komunikasi organisasi untuk staf dapur dan psikologi iklan serta persuasi untuk konsumen.',
      'Psikologi iklan untuk staf dapur dan komunikasi organisasi untuk promosi produk konsumen.',
      'Komunikasi interpersonal untuk staf dapur dan psikologi klinis untuk promosi produk konsumen.',
    ],
    correct: 2,
    explanation:
      'Empat lingkup aplikasi pada slide 6: Komunikasi interpersonal (dinamika respon antarindividu), Komunikasi massa (pengaruh pesan media pada khalayak), Komunikasi organisasi (mengatur perilaku dan motivasi anggota organisasi), dan Psikologi iklan & persuasi (merancang pesan pengubah sikap/perilaku konsumen).',
    optionExplanations: [
      'Keliru: mengatur perilaku dan motivasi anggota organisasi adalah fokus komunikasi organisasi, bukan sekadar interpersonal.',
      'Keliru: keduanya tertukar dari definisi lingkup aplikasi yang tercantum pada slide.',
      'Benar: mengatur motivasi anggota termasuk Komunikasi Organisasi, sedangkan merancang pesan pengubah perilaku konsumen termasuk Psikologi Iklan & Persuasi.',
      'Keliru: urutan kedua bidang aplikasi tersebut terbalik.',
      'Keliru: psikologi klinis bukan nama bidang aplikasi dalam tabel empat lingkup tersebut.',
    ],
  },
  {
    id: 'ilkom-l-009',
    deckId: 'psikom',
    topic: 'Psikologi Komunikasi',
    slideRef: 'PPT 2 · Slide 5–6',
    bloom: 'C5',
    question:
      'Dua pasien hipertensi menerima leaflet edukasi diet rendah garam yang persis sama dari ahli gizi yang sama (Stimulus identik). Pasien pertama antusias bertanya menu pengganti garam, sedangkan pasien kedua menutup leaflet dengan wajah kesal. Secara psikologi perilaku komunikasi, faktor penentu utama perbedaan Respon tersebut terletak pada tahap apa?',
    options: [
      'Proses internal psikologis masing-masing pasien yang melibatkan persepsi, motivasi, sikap, dan pengalaman masa lalu.',
      'Perbedaan media cetak yang digunakan karena leaflet hanya mampu menimbulkan reaksi nonverbal tanpa respon verbal.',
      'Ketiadaan efek jangka pendek pada komunikasi interpersonal dibandingkan penayangan iklan di televisi nasional.',
      'Ketidakmampuan stimulus memengaruhi perilaku manusia kecuali disampaikan bersama sanksi administratif yang tegas.',
      'Kesamaan konteks sosial yang otomatis memaksa setiap penerima pesan menampilkan respon penolakan yang seragam.',
    ],
    correct: 0,
    explanation:
      'Meskipun Stimulus (S) sama, Respon (R) setiap individu bisa berbeda karena melewati Proses Internal Psikologis (persepsi, motivasi, sikap, pengalaman masa lalu) yang menentukan bagaimana stimulus dimaknai.',
    optionExplanations: [
      'Benar: perbedaan persepsi, motivasi, sikap, dan pengalaman masa lalu di tahap Proses Internal Psikologis menghasilkan respon berbeda.',
      'Keliru: media yang diterima keduanya identik, dan pasien pertama justru menunjukkan reaksi verbal aktif.',
      'Keliru: kasus ini membahas dinamika S–Proses Internal–R, bukan perbandingan efek jangka pendek televisi.',
      'Keliru: stimulus dapat memengaruhi perilaku secara positif tanpa harus disertai sanksi administratif.',
      'Keliru: kenyataannya respon kedua pasien berbeda, bukan seragam menolak.',
    ],
  },
  {
    id: 'ilkom-l-010',
    deckId: 'psikom',
    topic: 'Psikologi Komunikasi',
    slideRef: 'PPT 2 · Slide 8',
    bloom: 'C4',
    question:
      'Seorang mahasiswa sedang membuka media sosial lalu melihat foto iklan makanan ringan yang tampak sangat menggugah selera, sehingga seketika muncul keinginan untuk langsung membelinya. Reaksi langsung pesan terhadap respon ini adalah dasar teori perilaku yang mana?',
    options: [
      'Pengkondisian operan',
      'Pembelajaran sosial',
      'Kebiasaan pengulangan',
      'Stimulus–Respons (S–R)',
      'Pengkondisian klasik',
    ],
    correct: 3,
    explanation:
      'Teori Stimulus–Respons (S–R) menjelaskan bahwa setiap pesan (stimulus) akan menimbulkan reaksi (respons)—contoh persis di slide: ketika seseorang melihat iklan makanan, muncul keinginan untuk membeli.',
    optionExplanations: [
      'Keliru: pengkondisian operan membutuhkan mekanisme reward atau punishment setelah tindakan terjadi.',
      'Keliru: pembelajaran sosial menuntut proses pengamatan dan peniruan terhadap figur atau influencer.',
      'Keliru: kebiasaan pengulangan terbentuk lewat praktik berulang, bukan reaksi seketika melihat iklan.',
      'Benar: melihat iklan makanan lalu muncul keinginan membeli adalah contoh langsung teori Stimulus–Respons (S–R).',
      'Keliru: pengkondisian klasik memerlukan asosiasi dua stimulus berulang (misalnya musik ceria dengan merek).',
    ],
  },

  // ===================== PPT 3: BERPIKIR KRITIS & PROBLEM SOLVING (5 SOAL) =====================
  {
    id: 'ilkom-l-011',
    deckId: 'kritis',
    topic: 'Berpikir Kritis & Problem Solving',
    slideRef: 'PPT 3 · Slide 14',
    bloom: 'C4',
    question:
      'Di sebuah kecamatan, tim gizi telah menyelesaikan dua langkah awal Problem Solving: (1) mengidentifikasi tingginya angka KEK pada ibu hamil, dan (2) menganalisis penyebab sosial, ekonomi, perilaku, serta medisnya. Rangkaian tiga langkah lanjutan yang benar secara berurutan adalah apa?',
    options: [
      'Evaluasi hasil program, menyusun rekomendasi penelitian, lalu langsung menghentikan distribusi PMT.',
      'Melaksanakan intervensi acak, meninjau kembali data awal, lalu memublikasikan kampanye media sosial.',
      'Menyusun alternatif solusi, langsung mengevaluasi biaya, lalu menyerahkan pelaksanaan kepada masyarakat saja.',
      'Mengubah identitas sasaran program, menyusun laporan akhir, lalu mengulang identifikasi masalah dari awal.',
      'Menentukan alternatif solusi, melaksanakan intervensi gizi, lalu mengevaluasi efektivitas hasil.',
    ],
    correct: 4,
    explanation:
      'Lima langkah Problem Solving dalam gizi secara berurutan: (1) Identifikasi masalah gizi, (2) Analisis penyebab masalah, (3) Menentukan alternatif solusi (edukasi, perbaikan pola makan, suplementasi), (4) Pelaksanaan program/intervensi, dan (5) Evaluasi hasil.',
    optionExplanations: [
      'Keliru: evaluasi hasil adalah langkah terakhir setelah alternatif solusi ditetapkan dan intervensi dilaksanakan.',
      'Keliru: intervensi harus didahului penentuan alternatif solusi berbasis analisis penyebab, bukan acak.',
      'Keliru: langkah evaluasi seharusnya dilakukan setelah pelaksanaan program, bukan sebelumnya.',
      'Keliru: mengulang identifikasi sebelum menyusun solusi dan melaksanakan program menyimpang dari 5 langkah sistematis.',
      'Benar: urutan langkah 3–5 adalah menentukan alternatif solusi → pelaksanaan program/intervensi → evaluasi hasil.',
    ],
  },
  {
    id: 'ilkom-l-012',
    deckId: 'kritis',
    topic: 'Berpikir Kritis & Problem Solving',
    slideRef: 'PPT 3 · Slide 15–16',
    bloom: 'C4',
    question:
      'Dalam penerapan Problem Solving pada komunikasi gizi, kegiatan diskusi kelompok ibu-ibu PKK mencari solusi mengatasi stunting di desa dan kampanye nasional "Isi Piringku" melalui TV serta media sosial berturut-turut merupakan contoh konteks apa?',
    options: [
      'Komunikasi interpersonal dan komunikasi kelompok',
      'Komunikasi kelompok dan komunikasi massa',
      'Komunikasi massa dan komunikasi interpersonal',
      'Komunikasi organisasi dan komunikasi publik',
      'Komunikasi kelompok dan komunikasi interpersonal',
    ],
    correct: 1,
    explanation:
      'Slide 15–16 membagi Problem Solving dalam komunikasi gizi menjadi 3 konteks: Interpersonal (konseling pasien obesitas kontrol porsi), Kelompok (diskusi kelompok ibu-ibu PKK atasi stunting desa), dan Massa (kampanye nasional "Isi Piringku" via TV/radio/medsos).',
    optionExplanations: [
      'Keliru: konseling individu pasien obesitas adalah contoh interpersonal, sedangkan PKK adalah kelompok dan Isi Piringku adalah massa.',
      'Benar: diskusi ibu-ibu PKK tergolong Komunikasi Kelompok dan kampanye nasional "Isi Piringku" tergolong Komunikasi Massa.',
      'Keliru: urutan kedua konteks tersebut tidak sesuai dengan contoh dalam soal.',
      'Keliru: slide problem solving komunikasi gizi membagi tiga konteks: interpersonal, kelompok, dan massa.',
      'Keliru: kampanye nasional "Isi Piringku" lewat TV/medsos adalah komunikasi massa, bukan interpersonal.',
    ],
  },
  {
    id: 'ilkom-l-013',
    deckId: 'kritis',
    topic: 'Berpikir Kritis & Problem Solving',
    slideRef: 'PPT 3 · Slide 4 & 12',
    bloom: 'C5',
    question:
      'Seorang pasien membawa iklan produk herbal daring yang mengklaim "menurunkan gula darah ke normal dalam 24 jam tanpa mengatur makan". Mahasiswa gizi tidak serta-merta percaya, meminta bukti uji klinis, dan tetap terbuka mendengarkan alasan pasien tertarik pada produk itu. Perpaduan sikap kritis yang ditunjukkan adalah apa?',
    options: [
      'Berpikir mekanis yang kaku serta menolak berdiskusi dengan pasien tentang produk luar rumah sakit.',
      'Berpikir impulsif yang segera melarang pasien membeli produk tanpa menelaah komposisi kandungannya.',
      'Berpikir konformis yang menyetujui klaim produk karena telah diulas ribuan pengguna media sosial.',
      'Sikap skeptis berbasis ingin tahu disertai kerendahan hati, reflektif, adil, dan terbuka.',
      'Sikap dogmatis yang hanya berpegang pada hafalan lama tanpa memeriksa kemungkinan bukti ilmiah baru.',
    ],
    correct: 3,
    explanation:
      'Sikap tidak langsung percaya (skeptis), ingin memeriksa bukti (keingintahuan tinggi & berpikir reflektif), sekaligus menghargai sudut pandang pasien (kerendahan hati, adil & terbuka) memadukan ciri dan tips mengasah berpikir kritis pada slide 4 dan 12.',
    optionExplanations: [
      'Keliru: menolak berdiskusi bertentangan dengan sikap terbuka dan kemampuan memahami sudut pandang orang lain.',
      'Keliru: melarang tanpa memeriksa data bertentangan dengan ciri berpikir reflektif.',
      'Keliru: ikut-ikutan tren ulasan medsos bertentangan dengan kemandirian berpikir dan sikap skeptis.',
      'Benar: kombinasi skeptis, ingin tahu/reflektif, serta kerendahan hati dan terbuka tepat menggambarkan perilaku kritis mahasiswa.',
      'Keliru: sikap dogmatis menutup ruang pengujian ilmiah dan tidak mencerminkan keterbukaan kritis.',
    ],
  },
  {
    id: 'ilkom-l-014',
    deckId: 'kritis',
    topic: 'Berpikir Kritis & Problem Solving',
    slideRef: 'PPT 3 · Slide 17',
    bloom: 'C4',
    question:
      'Merujuk pada tabel perbandingan Berpikir Kritis vs Problem Solving dalam Gizi, pasangan isi yang tepat pada baris aspek "PROSES" untuk kedua konsep tersebut adalah apa?',
    options: [
      'Menilai pesan gizi vs Mengubah pendekatan komunikasi',
      'Menilai informasi vs Menemukan solusi masalah',
      'Analisis data vs Identifikasi alternatif solusi',
      'Keputusan berbasis bukti vs Strategi komunikasi efektif',
      'Pengumpulan data gizi vs Edukasi masyarakat luas',
    ],
    correct: 2,
    explanation:
      'Pada tabel slide 17, baris Proses memuat: Berpikir Kritis = "Analisis dan evaluasi data", sedangkan Problem Solving = "Identifikasi, alternatif solusi, implementasi" (dengan hubungan: hasil berpikir kritis menjadi dasar pemecahan masalah).',
    optionExplanations: [
      'Keliru: pasangan "Menilai efektivitas pesan gizi vs Mengubah pendekatan komunikasi" berada pada baris Contoh.',
      'Keliru: pasangan "Menilai dan memahami informasi vs Menemukan solusi terhadap masalah" berada pada baris Tujuan.',
      'Benar: baris Proses secara tepat membandingkan "Analisis dan evaluasi data" dengan "Identifikasi, alternatif solusi, implementasi".',
      'Keliru: pasangan "Keputusan rasional berbasis bukti vs Tindakan/strategi efektif" berada pada baris Hasil.',
      'Keliru: rumusan tersebut bukan pasangan isi pada baris Proses di tabel perbandingan.',
    ],
  },
  {
    id: 'ilkom-l-015',
    deckId: 'kritis',
    topic: 'Berpikir Kritis & Problem Solving',
    slideRef: 'PPT 3 · Slide 13 & 17',
    bloom: 'C5',
    question:
      'Mengapa dalam praktik komunikasi gizi, hasil berpikir kritis sangat dibutuhkan sebagai fondasi sebelum ahli gizi melangkah ke tahap problem solving?',
    options: [
      'Karena analisis dan evaluasi data yang kritis memastikan solusi komunikasi gizi yang dipilih akurat, relevan, dan tepat sasaran.',
      'Karena berpikir kritis menghilangkan seluruh kebutuhan implementasi lapangan sehingga masalah selesai lewat kajian literatur.',
      'Karena problem solving hanya bekerja pada komunikasi massa sedangkan berpikir kritis hanya dipakai saat konseling pribadi.',
      'Karena berpikir kritis bertujuan mempercepat penyebaran pesan tanpa perlu mengevaluasi kebenaran informasi kesehatan.',
      'Karena problem solving menuntut pengabaian bukti ilmiah agar ide kreatif yang dihasilkan tidak dibatasi pedoman gizi.',
    ],
    correct: 0,
    explanation:
      'Tabel hubungan dalam komunikasi gizi (slide 17) menegaskan bahwa hasil berpikir kritis menjadi dasar pemecahan masalah agar solusi tepat sasaran, pesan gizi akurat, relevan, berdampak, dan meningkatkan keberhasilan intervensi.',
    optionExplanations: [
      'Benar: berpikir kritis menghasilkan analisis berbasis bukti sehingga strategi problem solving menjadi tepat sasaran, akurat, dan berdampak.',
      'Keliru: berpikir kritis tidak menggantikan implementasi; keduanya saling melengkapi dari analisis hingga tindakan.',
      'Keliru: baik berpikir kritis maupun problem solving diterapkan di tingkat interpersonal, kelompok, maupun massa.',
      'Keliru: berpikir kritis justru berfungsi mengevaluasi keabsahan dan akurasi informasi sebelum disebarkan.',
      'Keliru: kreativitas dalam problem solving gizi tetap harus berlandaskan bukti ilmiah (evidence-based).',
    ],
  },

  // ===================== PPT 4: PERSONAL BRANDING (5 SOAL) =====================
  {
    id: 'ilkom-l-016',
    deckId: 'branding',
    topic: 'Personal Branding',
    slideRef: 'PPT 4 · Slide 2–4',
    bloom: 'C4',
    question:
      'Seorang ahli gizi yang sering diundang media nasional selalu mengutip pedoman resmi secara berimbang, menolak bayaran terselubung dari produsen obat pelangsing, dan memiliki rekam jejak bersih tanpa manipulasi data. Pilar teori kredibilitas yang paling kuat tercermin adalah apa?',
    options: [
      'Goodwill (kepedulian publik)',
      'Expertise (keahlian teknis)',
      'Performance (gaya panggung)',
      'Trustworthiness (kejujuran)',
      'Popularity (ketenaran luas)',
    ],
    correct: 3,
    explanation:
      'Trustworthiness (kejujuran/dapat dipercaya) ditunjukkan oleh sikap jujur, transparan, tidak memanipulasi fakta, netral tanpa agenda pribadi, memiliki track record bersih, serta mengutip sumber kredibel secara seimbang.',
    optionExplanations: [
      'Keliru: Goodwill menekankan niat baik, empati, dan kepedulian membantu kepentingan publik.',
      'Keliru: Expertise menekankan penguasaan pengetahuan, pendidikan, pengalaman, dan kemampuan analitis.',
      'Keliru: Performance bukan nama pilar dalam tiga dimensi teori kredibilitas.',
      'Benar: transparansi, netralitas tanpa agenda tersembunyi, kutipan kredibel, dan rekam jejak bersih adalah inti Trustworthiness.',
      'Keliru: Popularity tidak termasuk tiga pilar kredibilitas (Expertise, Trustworthiness, Goodwill).',
    ],
  },
  {
    id: 'ilkom-l-017',
    deckId: 'branding',
    topic: 'Personal Branding',
    slideRef: 'PPT 4 · Slide 11 & 14',
    bloom: 'C4',
    question:
      'Seorang mahasiswa gizi memanfaatkan bakat desain grafis dan fotografi makanannya untuk rutin memproduksi infografis takaran porsi serta video edukasi resep sehat singkat di media sosial. Tipe personal branding yang paling tepat melekat padanya adalah apa?',
    options: [
      'The Connector',
      'The Service Brand',
      'The Creator Brand',
      'The Leader Brand',
      'The Adventurer',
    ],
    correct: 2,
    explanation:
      'The Creator adalah tipe personal branding bagi kreator konten nutrisi, food photographer, dan pembuat karya edukasi kreatif di media sosial—sekaligus salah satu dari empat tipe yang direkomendasikan bagi mahasiswa gizi.',
    optionExplanations: [
      'Keliru: The Connector berfokus pada keluwesan membangun relasi dan jaringan kolaborasi.',
      'Keliru: The Service Brand berfokus pada pelayanan langsung dan empati membantu pasien atau kader.',
      'Benar: memproduksi konten nutrisi visual, food photography, dan video edukasi singkat adalah ciri khas The Creator.',
      'Keliru: The Leader menonjol dalam memimpin organisasi atau mengoordinasi kepanitiaan.',
      'Keliru: The Adventurer menonjol sebagai problem solver yang menyukai tantangan di lapangan.',
    ],
  },
  {
    id: 'ilkom-l-018',
    deckId: 'branding',
    topic: 'Personal Branding',
    slideRef: 'PPT 4 · Slide 12 & 14',
    bloom: 'C4',
    question:
      'Di lingkungan kampus dan puskesmas binaan, seorang mahasiswa gizi dikenal sangat sabar mendampingi ibu hamil, ringan tangan membantu kader mencatat buku KMS, dan selalu peduli menolong rekan yang kesulitan. Tipe personal branding yang paling sesuai adalah apa?',
    options: [
      'The Service Brand',
      'The Performer',
      'The Style Brand',
      'The Expert Brand',
      'The Optimist',
    ],
    correct: 0,
    explanation:
      'The Service Brand (pelayan/helper) ditandai empati tinggi dan kerelaan melayani serta membantu pasien, kader, dan teman—merupakan salah satu dari empat tipe rekomendasi utama untuk mahasiswa gizi.',
    optionExplanations: [
      'Benar: peran helper berempati tinggi yang rajin membantu pasien, kader, dan teman adalah ciri utama The Service Brand.',
      'Keliru: The Performer menonjol pada ekspresivitas panggung, MC, dan public speaking.',
      'Keliru: The Style Brand berfokus pada ciri khas gaya berpakaian dan estetika visual.',
      'Keliru: The Expert menonjol pada kedalaman kepakaran akademik, riset, dan konsultasi teknis.',
      'Keliru: The Optimist menonjol sebagai motivator yang menebarkan energi positif.',
    ],
  },
  {
    id: 'ilkom-l-019',
    deckId: 'branding',
    topic: 'Personal Branding',
    slideRef: 'PPT 4 · Slide 16',
    bloom: 'C4',
    question:
      'Pada akhir semester, seorang mahasiswa gizi ingin melakukan evaluasi personal branding berdasarkan empat pertanyaan evaluasi pada materi kuliah. Manakah pertanyaan yang BUKAN termasuk empat pertanyaan evaluasi tersebut?',
    options: [
      'Apa citra atau hal utama yang paling diingat orang lain dari diri saya selama berinteraksi?',
      'Apakah perilaku sehari-hari dan gaya komunikasi saya sudah berjalan secara konsisten?',
      'Apakah konten yang saya bagikan sudah mencerminkan kompetensi bidang ilmu gizi yang benar?',
      'Apakah tindakan dan interaksi saya sudah menunjukkan nilai-nilai profesional calon tenaga kesehatan?',
      'Apakah jumlah pengikut media sosial saya sudah melampaui seluruh rekan satu angkatan di prodi?',
    ],
    correct: 4,
    explanation:
      'Empat pertanyaan evaluasi personal branding pada slide 16: (1) Apa yang orang ingat dari saya?, (2) Apakah perilaku konsisten?, (3) Apakah konten mencerminkan kompetensi gizi?, dan (4) Apakah menunjukkan nilai-nilai profesional?',
    optionExplanations: [
      'Keliru: "Apa yang orang ingat dari saya?" merupakan pertanyaan evaluasi pertama pada slide.',
      'Keliru: "Apakah perilaku konsisten?" merupakan pertanyaan evaluasi kedua pada slide.',
      'Keliru: "Apakah konten mencerminkan kompetensi gizi?" merupakan pertanyaan evaluasi ketiga pada slide.',
      'Keliru: "Apakah menunjukkan nilai-nilai profesional?" merupakan pertanyaan evaluasi keempat pada slide.',
      'Benar: membandingkan jumlah pengikut dengan rekan angkatan bukan indikator evaluasi personal branding yang profesional.',
    ],
  },
  {
    id: 'ilkom-l-020',
    deckId: 'branding',
    topic: 'Personal Branding',
    slideRef: 'PPT 4 · Slide 8 & 10',
    bloom: 'C5',
    question:
      'Saat penyuluhan gizi di balai desa, seorang mahasiswa mengenakan seragam rapi beridentitas kampus, menjaga postur tubuh tegak dan kontak mata ramah, lalu menjelaskan menu tinggi zat besi dengan bahasa sederhana berbasis fakta. Bagaimana analisis unsur personal branding pada praktik tersebut?',
    options: [
      'Mahasiswa tersebut keliru karena penampilan profesional wajib memakai jas formal lengkap meski di balai desa.',
      'Mahasiswa memadukan penampilan profesional, nonverbal positif, dan gaya bicara berbasis fakta.',
      'Mahasiswa seharusnya memakai istilah biokimia lengkap agar masyarakat desa mengakui keahliannya sebagai The Expert.',
      'Mahasiswa baru memenuhi unsur pencitraan luar karena tidak membagikan brosur berdesain mahal kepada warga.',
      'Mahasiswa belum memenuhi etika komunikasi karena terlalu banyak menjaga kontak mata dengan peserta penyuluhan.',
    ],
    correct: 1,
    explanation:
      'Penampilan profesional tidak harus selalu formal (cukup rapi, sopan, identitas kampus terlihat), dipadukan dengan elemen nonverbal positif (postur tegak, kontak mata ramah) dan cara bicara sederhana berbasis fakta bukan opini (slide 8 & 10).',
    optionExplanations: [
      'Keliru: slide secara tegas menyatakan penampilan profesional tidak harus formal, cukup rapi, sopan, dan sesuai konteks.',
      'Benar: praktik tersebut mengintegrasikan unsur penampilan profesional, nonverbal (postur & kontak mata), serta verbal sederhana berbasis fakta.',
      'Keliru: slide justru menganjurkan menghindari istilah medis rumit agar pesan gizi mudah dipahami awam.',
      'Keliru: keselarasan sikap, komunikasi, dan penampilan sesuai konteks merupakan personal branding autentik, bukan pencitraan.',
      'Keliru: kontak mata yang cukup dan ramah justru dianjurkan untuk menunjukkan perhatian dan membangun kepercayaan.',
    ],
  },

  // ===================== PPT 5: STRATEGI BELAJAR EFEKTIF (5 SOAL) =====================
  {
    id: 'ilkom-l-021',
    deckId: 'belajar',
    topic: 'Strategi Belajar Efektif',
    slideRef: 'PPT 5 · Slide 23–24',
    bloom: 'C4',
    question:
      'Seorang ahli gizi muda menetapkan jadwal tetap pukul 20.00–21.00 setiap malam khusus untuk membaca jurnal gizi klinis terbaru sambil menutup seluruh aplikasi obrolan dan tidak mengerjakan laporan lain pada jam tersebut. Kombinasi teknik manajemen waktu yang ia terapkan adalah apa?',
    options: [
      'Time-blocking dan menghindari multitasking',
      'Eisenhower Matrix dan to-do list mingguan',
      'Pomodoro singkat dan belajar berkelompok',
      'Self-reflection malam dan gaya belajar soliter',
      'Paedagogi terstruktur dan motivasi eksternal',
    ],
    correct: 0,
    explanation:
      'Menyisihkan blok waktu khusus (contoh persis slide: 1 jam malam baca jurnal) adalah teknik Time-blocking, sedangkan fokus pada satu tugas tanpa berpindah-pindah aplikasi adalah prinsip Menghindari Multitasking.',
    optionExplanations: [
      'Benar: memblok 1 jam malam khusus baca jurnal adalah Time-blocking dan fokus satu aktivitas adalah Menghindari Multitasking.',
      'Keliru: Eisenhower Matrix membagi tugas penting vs mendesak, sedangkan kasus menekankan blok jadwal tetap dan fokus tunggal.',
      'Keliru: Pomodoro berfokus pada interval 25 menit kerja + 5 menit istirahat, bukan jadwal 1 jam tunggal ini.',
      'Keliru: refleksi diri biasa dicontohkan 20 menit sebelum tidur untuk mengevaluasi apa yang telah dipelajari.',
      'Keliru: ahli gizi muda belajar mandiri secara dewasa (andragogi/lifelong learning), bukan paedagogi.',
    ],
  },
  {
    id: 'ilkom-l-022',
    deckId: 'belajar',
    topic: 'Strategi Belajar Efektif',
    slideRef: 'PPT 5 · Slide 16 & 24',
    bloom: 'C4',
    question:
      'Untuk mencegah kelelahan mental saat merangkum materi metabolisme zat gizi makro, seorang mahasiswa membagi waktu belajarnya ke dalam siklus fokus penuh selama 25 menit diikuti jeda istirahat singkat 5 menit secara bergantian. Teknik ini dikenal sebagai apa?',
    options: [
      'Eisenhower Matrix',
      'Time-blocking harian',
      'Self-Directed Cycle',
      'Teknik Pomodoro',
      'Active Listening',
    ],
    correct: 3,
    explanation:
      'Teknik Pomodoro pada slide 16 dan 24 mengatur ritme fokus 25 menit belajar diikuti 5 menit istirahat guna menjaga konsentrasi dan mencegah keletihan.',
    optionExplanations: [
      'Keliru: Eisenhower Matrix adalah metode memilah prioritas tugas penting dan mendesak.',
      'Keliru: Time-blocking adalah pengalokasian blok jam tertentu untuk aktivitas spesifik.',
      'Keliru: Self-Directed Learning adalah strategi belajar mandiri secara luas, bukan interval 25+5 menit.',
      'Benar: siklus 25 menit belajar fokus ditambah 5 menit istirahat adalah definisi tepat Teknik Pomodoro.',
      'Keliru: Active Listening adalah keterampilan menyimak aktif dalam komunikasi dua arah.',
    ],
  },
  {
    id: 'ilkom-l-023',
    deckId: 'belajar',
    topic: 'Strategi Belajar Efektif',
    slideRef: 'PPT 5 · Slide 12–13',
    bloom: 'C5',
    question:
      'Dalam pelatihan kader posyandu mengenai pengukuran lingkar lengan atas (LILA), peserta tampak pasif saat pemateri langsung memaparkan rumus statistik. Namun, begitu pemateri menjelaskan manfaat praktis LILA untuk mendeteksi dini ibu hamil risiko KEK di RW mereka, para kader langsung antusias berdiskusi. Prinsip Andragogi Malcolm Knowles yang paling kuat tampak di sini adalah apa?',
    options: [
      'Motivasi eksternal berbasis hadiah dan ketergantungan penuh pada instruksi guru.',
      'Need to Know (tahu alasan belajar) serta Readiness to Learn (relevan dengan peran hidup).',
      'Orientasi content-centered (hafalan materi) serta penolakan terhadap pengalaman lapangan.',
      'Gangguan belajar eksternal akibat keterbatasan fasilitas serta kebisingan ruang pelatihan.',
      'Gaya belajar soliter yang mengharuskan kader membaca modul secara terpisah dan hening.',
    ],
    correct: 1,
    explanation:
      'Orang dewasa akan bersemangat belajar ketika memahami mengapa materi penting dipelajari (Need to Know) dan merasa materi langsung relevan dengan peran serta tugas hidupnya (Readiness to Learn).',
    optionExplanations: [
      'Keliru: motivasi eksternal dan ketergantungan pada guru merupakan karakteristik Paedagogi anak, bukan Andragogi.',
      'Benar: penjelasan manfaat praktis (Need to Know) yang langsung terkait tugas kader di RW (Readiness to Learn) memicu antusiasme.',
      'Keliru: Andragogi justru berorientasi problem-centered dan memanfaatkan pengalaman peserta.',
      'Keliru: perubahan antusiasme kader dipicu relevansi materi, bukan perubahan kebisingan fasilitas.',
      'Keliru: kader justru berdiskusi aktif bersama, bukan belajar soliter secara terpisah.',
    ],
  },
  {
    id: 'ilkom-l-024',
    deckId: 'belajar',
    topic: 'Strategi Belajar Efektif',
    slideRef: 'PPT 5 · Slide 4',
    bloom: 'C4',
    question:
      'Saat mempelajari materi anemia defisiensi besi, seorang mahasiswa tidak sekadar menghafal angka cut-off Hb, melainkan mengaitkannya dengan pengalaman wawancara pasien anemia di puskesmas, lalu menuliskan ringkasan visual agar tersimpan di memori jangka panjang. Dua tahap proses belajar yang sedang berlangsung adalah apa?',
    options: [
      'Penerimaan informasi dan umpan balik',
      'Penerapan lapangan dan evaluasi akhir',
      'Motivasi awal dan refleksi mandiri',
      'Penerimaan informasi dan penerapan nyata',
      'Pemahaman informasi dan penyimpanan memori',
    ],
    correct: 4,
    explanation:
      'Pada lima tahap proses belajar (slide 4): tahap Pemahaman informasi menghubungkan info baru dengan pengalaman dan memberi makna; tahap Penyimpanan/memori memperkuat ingatan jangka panjang melalui pengulangan, catatan, latihan, dan visualisasi.',
    optionExplanations: [
      'Keliru: penerimaan berfokus membangun perhatian awal, sedangkan umpan balik mengukur ketercapaian tujuan akhir.',
      'Keliru: mahasiswa sedang mengolah dan mencatat materi belajar, bukan mempraktikkan langsung ke pasien baru.',
      'Keliru: motivasi dan refleksi bukan nama pasangan dua tahap dari lima tahap proses belajar pada slide 4.',
      'Keliru: kegiatan menghubungkan pengalaman dan membuat ringkasan visual berada di tahap ke-2 dan ke-3.',
      'Benar: mengaitkan info baru dengan pengalaman adalah tahap Pemahaman, dan membuat catatan visual adalah tahap Penyimpanan/memori.',
    ],
  },
  {
    id: 'ilkom-l-025',
    deckId: 'belajar',
    topic: 'Strategi Belajar Efektif',
    slideRef: 'PPT 5 · Slide 26–27',
    bloom: 'C5',
    question:
      'Pada bagian akhir materi Lifelong Learning, bagaimana keterkaitan langsung antara keterampilan "Manajemen Waktu" dan "Mendengar Aktif" dengan kualitas komunikasi gizi profesional di klinik maupun masyarakat?',
    options: [
      'Manajemen waktu menggantikan kebutuhan empati konselor, sedangkan mendengar aktif membatasi ruang bicara pasien.',
      'Manajemen waktu memperpanjang durasi ceramah satu arah, sedangkan mendengar aktif dipakai hanya saat ujian lisan.',
      'Manajemen waktu membuat pesan terstruktur padat, sedangkan mendengar aktif inti komunikasi dua arah.',
      'Manajemen waktu memastikan semua pasien menerima menu seragam, sedangkan mendengar aktif bertujuan menilai hafalan teori pasien.',
      'Manajemen waktu mencegah ahli gizi mengikuti webinar rutin, sedangkan mendengar aktif hanya relevan pada media massa cetak.',
    ],
    correct: 2,
    explanation:
      'Slide 26–27 menjelaskan bahwa Manajemen Waktu mendukung komunikasi gizi yang terstruktur (pesan penting disampaikan lebih dulu, padat, tidak bertele-tele), sedangkan Mendengar Aktif merupakan inti komunikasi dua arah pada konseling gizi, wawancara diet recall, dan edukasi kelompok.',
    optionExplanations: [
      'Keliru: empati tetap wajib dalam konseling, dan mendengar aktif justru membuka ruang bicara bagi klien.',
      'Keliru: manajemen waktu membuat komunikasi padat tidak bertele-tele, bukan memperpanjang ceramah satu arah.',
      'Benar: manajemen waktu menghasilkan pesan terstruktur-padat dan mendengar aktif menjadi inti komunikasi dua arah seperti diet recall.',
      'Keliru: diet pasien bersifat individual dan mendengar aktif bertujuan menggali informasi serta kebutuhan klien.',
      'Keliru: lifelong learning justru menganjurkan webinar berkala (mis. 2×/bulan) dan mendengar aktif berlaku pada interaksi langsung.',
    ],
  },

  // ===================== PPT 6: KOMUNIKASI ORGANISASI (5 SOAL) =====================
  {
    id: 'ilkom-l-026',
    deckId: 'organisasi',
    topic: 'Komunikasi Organisasi',
    slideRef: 'PPT 6 · Slide 17–18',
    bloom: 'C4',
    question:
      'Seorang ahli gizi pelaksana mengirim laporan kendala pasokan bahan diet rendah natrium yang tidak bisa diselesaikannya sendiri sekaligus mengajukan saran perbaikan jadwal pengadaan kepada Kepala Instalasi Gizi. Arus pesan organisasi yang terjadi adalah apa?',
    options: [
      'Downward communication',
      'Horizontal communication',
      'Diagonal communication',
      'Upward communication',
      'Informal communication',
    ],
    correct: 3,
    explanation:
      'Komunikasi Upward (bawahan ke atasan) mencakup informasi tugas yang sudah dikerjakan, persoalan tugas yang tak bisa diselesaikan bawahan, saran perbaikan, serta keluhan mengenai pekerjaan.',
    optionExplanations: [
      'Keliru: Downward mengalir dari manajemen/atasan ke bawahan berupa instruksi kerja, rasionalitas, dan aturan.',
      'Keliru: Horizontal berlangsung antarpegawai dengan kedudukan setara.',
      'Keliru: Diagonal menyilang antarbagian/departemen yang berbeda sekaligus berbeda jabatan.',
      'Benar: penyampaian kendala yang tak terselesaikan dan saran perbaikan dari staf ke atasan adalah Upward communication.',
      'Keliru: pelaporan kendala pengadaan diet kepada kepala instalasi merupakan saluran komunikasi formal.',
    ],
  },
  {
    id: 'ilkom-l-027',
    deckId: 'organisasi',
    topic: 'Komunikasi Organisasi',
    slideRef: 'PPT 6 · Slide 19',
    bloom: 'C4',
    question:
      'Dua orang ahli gizi pelaksana dari ruang rawat inap penyakit dalam dan ruang bedah yang memiliki jabatan setara berdiskusi untuk menyelaraskan koordinasi pembagian shift akhir pekan serta saling berbagi informasi kasus. Arus komunikasi organisasi ini disebut apa?',
    options: [
      'Upward communication',
      'Horizontal communication',
      'Downward communication',
      'Diagonal communication',
      'Controlling communication',
    ],
    correct: 1,
    explanation:
      'Komunikasi Horizontal berlangsung antaranggota dengan kedudukan setara untuk memperbaiki koordinasi tugas, pemecahan masalah, saling berbagi informasi, pemecahan konflik, dan membina hubungan.',
    optionExplanations: [
      'Keliru: Upward mengalir dari jenjang bawahan ke atasan.',
      'Benar: komunikasi antarkaryawan berkedudukan setara untuk koordinasi tugas dan berbagi informasi adalah Horizontal communication.',
      'Keliru: Downward mengalir dari pimpinan ke bawahan.',
      'Keliru: Diagonal terjadi bila kedua pihak berbeda kedudukan sekaligus berbeda bagian.',
      'Keliru: Controlling adalah gaya komunikasi satu arah, bukan jenis arus pesan organisasi.',
    ],
  },
  {
    id: 'ilkom-l-028',
    deckId: 'organisasi',
    topic: 'Komunikasi Organisasi',
    slideRef: 'PPT 6 · Slide 39',
    bloom: 'C4',
    question:
      'Dalam kepanitiaan bakti sosial gizi mahasiswa, dua divisi saling menyalahkan bukan karena perbedaan kepribadian maupun beda ide konten penyuluhan, melainkan karena sejak awal alur prosedur kerja dan pembagian tugas siapa mengurus izin lokasi tidak jelas. Jenis konflik kelompok ini disebut apa?',
    options: [
      'Konflik hubungan',
      'Konflik tugas tim',
      'Konflik nilai tim',
      'Konflik peran luar',
      'Konflik proses',
    ],
    correct: 4,
    explanation:
      'Slide 39 membagi tiga jenis konflik dalam kelompok: Konflik tugas (perbedaan ide/strategi kerja), Konflik hubungan (perbedaan kepribadian/emosi), dan Konflik proses (ketidakjelasan pembagian tugas atau prosedur kerja).',
    optionExplanations: [
      'Keliru: konflik hubungan bersumber dari perbedaan kepribadian atau ketegangan emosi personal.',
      'Keliru: konflik tugas bersumber dari perbedaan ide, pandangan, atau strategi penyelesaian substansi kerja.',
      'Keliru: konflik nilai bukan salah satu dari tiga kategori konflik kelompok pada slide 39.',
      'Keliru: konflik peran eksternal bukan klasifikasi yang tercantum pada materi manajemen konflik tersebut.',
      'Benar: ketidakjelasan pembagian tugas dan prosedur kerja secara spesifik diklasifikasikan sebagai Konflik Proses.',
    ],
  },
  {
    id: 'ilkom-l-029',
    deckId: 'organisasi',
    topic: 'Komunikasi Organisasi',
    slideRef: 'PPT 6 · Slide 40–41',
    bloom: 'C5',
    question:
      'Dua anggota tim proyek edukasi gizi terlibat adu argumen dengan emosi tinggi mengenai keterlambatan pengumpulan materi presentasi. Berdasarkan strategi komunikasi manajemen konflik, kalimat manakah yang paling tepat menerapkan teknik "I-Message" dan berfokus pada masalah?',
    options: [
      '"Saya khawatir jadwal mundur ketika draf belum terkumpul pagi ini; mari kita atur pembagiannya."',
      '"Kamu memang selalu tidak disiplin dan tidak peduli dengan kerja keras anggota lain di kelompok ini sejak awal semester!"',
      '"Sudah jelas seluruh keterlambatan ini kesalahan pribadimu, jadi kamu wajib mengerjakan semua bagian sisanya malam ini juga."',
      '"Kita lupakan saja konflik ini dan tidak perlu membahas keterlambatan draf lagi supaya suasana rapat tetap terlihat tenang."',
      '"Sebagai ketua, saya putuskan drafmu dihapus saja tanpa diskusi agar kita tidak membuang waktu mendengarkan alasanmu."',
    ],
    correct: 0,
    explanation:
      'Strategi komunikasi manajemen konflik pada slide 41 menganjurkan teknik I-Message ("Saya merasa… ketika…"), fokus pada masalah bukan menyerang pribadi, mendengarkan tanpa menginterupsi, dan mencari win–win solution.',
    optionExplanations: [
      'Benar: kalimat tersebut tepat memakai pola I-Message ("Saya merasa… ketika…"), fokus pada masalah keterlambatan, dan mengajak solusi bersama.',
      'Keliru: kalimat ini memakai "You-Message" yang menyerang karakter pribadi sehingga memperkeruh konflik hubungan.',
      'Keliru: menyalahkan pribadi secara sepihak bertentangan dengan prinsip fokus masalah dan win–win solution.',
      'Keliru: mengabaikan masalah substansial secara permanen (avoiding berkepanjangan) membuat target proyek tidak selesai.',
      'Keliru: memutus sepihak tanpa mendengarkan (competing) berisiko merusak hubungan dan melanggar prinsip tidak menginterupsi.',
    ],
  },
  {
    id: 'ilkom-l-030',
    deckId: 'organisasi',
    topic: 'Komunikasi Organisasi',
    slideRef: 'PPT 6 · Slide 26–29',
    bloom: 'C4',
    question:
      'Seorang koordinator dapur instalasi gizi dikenal berkomunikasi dengan gaya agresif untuk merangsang seluruh pramusaji bekerja jauh lebih cepat dan sigap mengatasi kendala distribusi, tetapi banyak staf akhirnya bingung karena tidak memahami maksud sebenarnya dari arahannya. Gaya komunikasi organisasi ini adalah apa?',
    options: [
      'The Controlling Style yang sepenuhnya satu arah tanpa membuka ruang tanggapan staf.',
      'The Structuring Style yang memantapkan perintah melalui pesan lisan maupun tertulis.',
      'The Dynamic Style yang agresif merangsang aksi namun penerima sering tak mengerti maksudnya.',
      'The Relinquishing Style yang lebih memilih menerima gagasan bawahan daripada memerintah.',
      'The Withdrawal Style yang muncul ketika komunikator melemah dan mengalihkan persoalan.',
    ],
    correct: 2,
    explanation:
      'Slide 28 menjelaskan The Dynamic Style berciri agresif, bertujuan merangsang penerima berbuat lebih baik, efektif mengatasi persoalan, tetapi memiliki kelemahan khas: penerima sering tidak mengerti maksud pemberi pesan.',
    optionExplanations: [
      'Keliru: The Controlling Style fokus pada pembatasan dan pemaksaan satu arah, bukan ciri agresif-merangsang yang tak dipahami maksudnya.',
      'Keliru: The Structuring Style berfokus pada ketertiban instruksi tertulis/lisan agar perintah kerja mantap.',
      'Benar: sifat agresif untuk merangsang kinerja namun sering membuat penerima tidak mengerti maksud pesan adalah definisi persis The Dynamic Style.',
      'Keliru: The Relinquishing Style justru menerima saran/pendapat orang lain dan cocok untuk organisasi besar.',
      'Keliru: The Withdrawal Style ditandai penghindaran dan melemahnya tindak komunikasi.',
    ],
  },
];
