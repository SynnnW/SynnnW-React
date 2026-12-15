import { slideRef } from './manifest.js';

// 25 Soal Latihan/Ujian HOTS Bagian 2 (sos-l-026 .. sos-l-050)
// Kunci seimbang: 5x A, 5x B, 5x C, 5x D, 5x E | Panjang opsi & polaritas terjaga ketat.

export const LATIHAN_PART_2 = [
  // ================= HOTS 3B: TEKNOLOGI PANGAN & BUDAYA (5 SOAL) =================
  {
    id: 'sos-l-026',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C4',
    question:
      'Sebuah aplikasi pengantaran bahan segar mengklaim promo "beli 2 gratis 1" berkemasan plastik satuan dan pengiriman rantai dingin 24 jam otomatis ramah lingkungan karena menekan susut gudang. Evaluasi keberlanjutan yang paling tajam terhadap klaim tersebut adalah?',
    options: [
      'Promo berlebih memicu food waste rumah tangga serta menambah limbah kemasan dan energi rantai dingin.',
      'Rantai dingin 24 jam merusak kestabilan protein dan mineral bahan segar hingga menurunkan mutu gizi.',
      'Konsumen kota cenderung menghindari promo diskon aplikasi karena mengutamakan belanja pasar tradisional.',
      'Sarana rantai dingin secara teknis dikhususkan bagi komoditas tepung kering seperti mocaf dan sagu.',
      'Dampak lingkungan sistem pangan terpusat pada tahap budidaya lahan di luar urusan kemasan dan konsumsi.',
    ],
    correct: 0,
    explanation:
      'Slide 10 & 13 menegaskan promo diskon memicu pembelian spontan/berlebih (risiko food waste rumah tangga), sementara kemasan sekali pakai dan kebutuhan energi rantai dingin menambah beban ekologis—sehingga distribusi digital tidak otomatis ramah lingkungan.',
    optionExplanations: [
      'Benar: risiko food waste konsumen, sampah kemasan sekali pakai, dan energi rantai dingin melemahkan klaim otomatis ramah lingkungan.',
      'Keliru: rantai dingin justru mempertahankan kesegaran dan mutu zat gizi bahan; isunya adalah kebutuhan energi dan kemasan.',
      'Keliru: konsumen modern justru sangat responsif terhadap promo dan diskon aplikasi pesan antar.',
      'Keliru: rantai dingin ditujukan bagi bahan mudah rusak seperti ikan, daging, susu, dan sayur segar.',
      'Keliru: keberlanjutan pangan mencakup seluruh siklus dari produksi, distribusi, kemasan, hingga konsumsi.',
    ],
    slideImg: slideRef('teknologi', 13, 'reference'),
  },
  {
    id: 'sos-l-027',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C4',
    question:
      'Di sebuah kota wisata, hidangan tradisional seperti rawon, coto Makassar, dan papeda gencar dipromosikan pada festival kuliner dan video wisata, tetapi survei rumah tangga menemukan generasi mudanya kian jarang menyantapnya sebagai menu harian. Pergeseran makna budaya pada fenomena ini adalah?',
    options: [
      'Terhentinya teknik pengolahan tradisional akibat pelarangan penggunaan rempah segar oleh industri.',
      'Bergesernya fungsi pangan lokal dari menu harian bergizi menjadi sekadar produk nostalgia wisata.',
      'Keberhasilan globalisasi menggantikan keunggulan serat karbohidrat lokal lewat menu cepat saji.',
      'Meningkatnya mekanisasi pertanian presisi yang menyebabkan kelangkaan bahan baku pangan daerah.',
      'Menguatnya literasi kritis remaja yang menilai masakan tradisional kurang memenuhi keamanan pangan.',
    ],
    correct: 1,
    explanation:
      'Slide 9 (Identitas & Globalisasi) menyoroti tantangan pangan lokal (Coto Makassar, rawon, rendang, papeda) yang rentan bergeser dari bagian pola makan harian menjadi sekadar produk nostalgia atau daya tarik wisata.',
    optionExplanations: [
      'Keliru: tidak ada pelarangan rempah segar; pergeseran ini dipicu gaya hidup modern dan globalisasi.',
      'Benar: pangan lokal berisiko terpinggirkan dari meja makan harian menjadi komoditas nostalgia/wisata.',
      'Keliru: menu cepat saji tidak menggantikan keunggulan gizi seimbang pangan lokal.',
      'Keliru: faktor utamanya adalah perubahan preferensi dan kepraktisan konsumsi, bukan pertanian presisi.',
      'Keliru: masakan tradisional yang diolah higienis aman dan bergizi, bukan ditinggalkan karena literasi kritis.',
    ],
    slideImg: slideRef('teknologi', 9, 'reference'),
  },
  {
    id: 'sos-l-028',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C4',
    question:
      'Setelah masuknya listrik stabil dan internet cepat di sebuah kecamatan, terjadi dua perubahan: (1) keluarga jarang belanja ke pasar setiap pagi karena menyimpan stok mingguan di kulkas, (2) remaja mempelajari resep camilan dari video pendek alih-alih dari neneknya. Keduanya merupakan transformasi budaya makan pada aspek?',
    options: [
      '(1) Memasak memakai peralatan modern siap olah dan (2) Pola makan bersama lintas generasi.',
      '(1) Distribusi rantai dingin skala pabrik dan (2) Mekanisasi produksi pertanian presisi.',
      '(1) Praktik penyimpanan bahan pangan dan (2) Transmisi pengetahuan kuliner masyarakat.',
      '(1) Pengolahan fermentasi terkontrol dan (2) Konsumsi convenience food pekerja perkotaan.',
      '(1) Adaptasi lokal makanan global dan (2) Kesenjangan digital pelaku usaha mikro daerah.',
    ],
    correct: 2,
    explanation:
      'Dalam transformasi 4 praktik budaya makan (slide 8): kulkas/freezer mengubah frekuensi belanja & pengelolaan sisa (Penyimpanan), sedangkan belajar resep dari video/medsos alih-alih keluarga mengubah Pengetahuan Kuliner.',
    optionExplanations: [
      'Keliru: keduanya bukan mengenai alat masak siap olah maupun jadwal makan bersama.',
      'Keliru: keduanya terjadi di ranah budaya makan rumah tangga, bukan pabrik atau lahan pertanian.',
      'Benar: penyimpanan berbasis kulkas dan pembelajaran resep via video tepat sesuai slide 8.',
      'Keliru: kasus tidak menyinggung fermentasi terkontrol maupun convenience food.',
      'Keliru: kedua fenomena tidak membahas makanan global maupun kesenjangan UMKM.',
    ],
    slideImg: slideRef('teknologi', 8, 'reference'),
  },
  {
    id: 'sos-l-029',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C5',
    question:
      'Program pemberdayaan petani singkong mengembangkan tepung mocaf sebagai substitusi sebagian terigu untuk jajanan sekolah. Agar adopsi inovasi memenuhi seluruh "Empat Peran Ahli Gizi" (menilai bukti, memahami konteks, merancang intervensi, memberdayakan komunitas), langkah paling utuh adalah?',
    options: [
      'Membagikan tepung mocaf gratis satu kali ke kantin sekolah sembari menunggu inisiatif pedagang.',
      'Menetapkan kewajiban penggantian seratus persen terigu dengan mocaf dalam satu pekan di sekolah.',
      'Memfokuskan riset pada analisis kadar pati mocaf di laboratorium terpisah dari selera siswa.',
      'Menguji mutu gizi-rasa olahan mocaf, memetakan kebiasaan jajan, serta melatih kader dan kantin.',
      'Mengarahkan seluruh produksi mocaf desa ke eksportir guna mendongkrak pendapatan tunai petani.',
    ],
    correct: 3,
    explanation:
      'Empat peran ahli gizi (slide 18) terwujud lewat menilai bukti (mutu gizi & rasa/organoleptik), memahami konteks (kebiasaan jajan setempat), merancang intervensi (substitusi realistis), dan memberdayakan komunitas (pelatihan kader & pedagang kantin).',
    optionExplanations: [
      'Keliru: pembagian satu kali tanpa uji daya terima dan pelatihan tidak membangun pemberdayaan berkelanjutan.',
      'Keliru: substitusi mendadak 100% tanpa uji organoleptik berisiko ditolak karena perubahan tekstur.',
      'Keliru: uji laboratorium semata mengabaikan konteks selera siswa dan pemberdayaan pedagang.',
      'Benar: rangkaian tindakan tersebut mengoperasionalkan keempat peran strategis ahli gizi secara lengkap.',
      'Keliru: mengekspor seluruh produksi tidak menjawab tujuan perbaikan kualitas jajanan sekolah lokal.',
    ],
    slideImg: slideRef('teknologi', 18, 'reference'),
  },
  {
    id: 'sos-l-030',
    topic: 'Teknologi Pangan & Budaya',
    deckId: 'teknologi',
    bloom: 'C4',
    question:
      'Mengapa pergeseran konsumen urban ke layanan pesan antar dan rekomendasi algoritma aplikasi dalam perspektif sosioantropologi gizi kurang tepat disederhanakan sebagai "lemahnya disiplin pribadi"?',
    options: [
      'Algoritma aplikasi secara teknis menyaring keluar seluruh gerai sayur dan buah segar lokal.',
      'Penduduk perkotaan mengalami penurunan kepekaan fisiologis terhadap hormon pengatur kenyang.',
      'Seluruh pedagang di platform daring fokus memasarkan makanan cepat saji tinggi gula dan garam.',
      'Rata-rata pendidikan formal masyarakat kota tercatat lebih rendah daripada wilayah agraris.',
      'Pilihan makan dibentuk interaksi kondisi ekonomi, lingkungan, gender, budaya, serta algoritma pasar.',
    ],
    correct: 4,
    explanation:
      'Slide 7 & 11 menegaskan bahwa pilihan makan individu dibentuk oleh 4 kondisi struktural (ekonomi, lingkungan, keluarga & gender, pengetahuan & budaya) ditambah pengaruh promosi dan algoritma aplikasi.',
    optionExplanations: [
      'Keliru: aplikasi tetap memuat menu sehat, namun promo dan algoritma cenderung menonjolkan menu populer.',
      'Keliru: perubahan perilaku ini berakar pada struktur sosial-pasar, bukan hilangnya sinyal kenyang biologis.',
      'Keliru: sebagian gerai daring menyediakan lauk bergizi dan sayur, meski kalah promosi dari fast food.',
      'Keliru: tingkat pendidikan formal perkotaan umumnya justru lebih tinggi; faktornya bersifat struktural.',
      'Benar: sosioantropologi membaca konsumsi sebagai hasil interaksi kondisi struktural dan desain pasar digital.',
    ],
    slideImg: slideRef('teknologi', 11, 'reference'),
  },

  // ================= HOTS 4: PERANAN KELUARGA & KEBIASAAN MAKAN (10 SOAL) =================
  {
    id: 'sos-l-031',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C5',
    question:
      'Balita usia 3 tahun menolak brokoli dan bayam setelah dua kali dicoba. Setiap jam makan, ibu memutar video ponsel lalu menyuapi sambil mengancam melarang bermain jika piring tersisa. Berdasarkan prinsip Responsive Feeding (slide 12), dua pelanggaran utama yang dilakukan ibu adalah?',
    options: [
      'Menggunakan distraksi layar gawai serta memaksa makan alih-alih pengenalan bertahap-berulang.',
      'Menyajikan porsi sesuai kebutuhan anak serta melibatkannya memilih potongan sayur sebelum dimasak.',
      'Menjaga jadwal makan keluarga teratur serta memberi pujian saat anak berani mencicipi menu baru.',
      'Membiasakan makan bersama di meja tanpa menyediakan minuman berpemanis kemasan di rumah.',
      'Merespons cepat isyarat kenyang anak serta mengakhiri sesi makan saat anak merasa cukup.',
    ],
    correct: 0,
    explanation:
      'Memutar video ponsel melanggar prinsip suasana makan tanpa distraksi berlebihan, sedangkan mengancam piring harus habis melanggar prinsip tidak memaksa dan pengenalan bertahap-berulang.',
    optionExplanations: [
      'Benar: distraksi gawai dan pemaksaan makan melanggar langsung prinsip inti responsive feeding.',
      'Keliru: porsi sesuai kebutuhan dan pelibatan anak menyiapkan sayur justru dianjurkan.',
      'Keliru: rutinitas konsisten dan pujian positif atas usaha mencoba adalah inti responsive feeding.',
      'Keliru: makan bersama tanpa minuman manis merupakan praktik sehat yang direkomendasikan.',
      'Keliru: merespons sinyal kenyang anak adalah prinsip kunci responsive feeding, bukan pelanggaran.',
    ],
    slideImg: slideRef('keluarga', 12, 'stimulus'),
  },
  {
    id: 'sos-l-032',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C4',
    question:
      'Anak usia 4 tahun melihat orang tuanya makan sayur dan ikan setiap malam (1), rutin disajikan variasi sayur (2), ikut mengambil sayur sendiri meniru ayahnya (3), lalu berkata pada temannya "sayur bikin badan kuat dan sehat" (4). Menurut 5 tahap pembentukan kebiasaan makan (slide 9), capaian nomor (4) dan tahap ke-5 berikutnya adalah?',
    options: [
      'Nomor (4) adalah tahap Pembiasaan; tahap berikutnya adalah Pengenalan variasi tekstur baru.',
      'Nomor (4) adalah tahap Internalisasi Nilai; tahap ke-5 adalah Pemeliharaan menjadi gaya hidup.',
      'Nomor (4) adalah tahap Peniruan aktif; tahap ke-5 adalah Pengawasan ketat teman sebaya.',
      'Nomor (4) adalah tahap Pengenalan dini; tahap ke-5 adalah Internalisasi Nilai di lingkungan TK.',
      'Nomor (4) adalah tahap Pemeliharaan awal; tahap ke-5 adalah Evaluasi antropometri berkala.',
    ],
    correct: 1,
    explanation:
      'Lima tahap pembentukan kebiasaan makan (slide 9): (1) Pengenalan -> (2) Pembiasaan -> (3) Peniruan -> (4) Internalisasi Nilai (terbentuk sikap, preferensi, dan makna baik/sehat/pantas) -> (5) Pemeliharaan (konsisten menjadi gaya hidup keluarga).',
    optionExplanations: [
      'Keliru: pengenalan dan pembiasaan merupakan tahap 1 dan 2, sebelum peniruan dan pemaknaan nilai.',
      'Benar: pernyataan "sayur bikin kuat dan sehat" menunjukkan Internalisasi Nilai (tahap 4), diikuti Pemeliharaan (tahap 5).',
      'Keliru: meniru ayah mengambil sayur berada pada nomor (3), yakni tahap Peniruan.',
      'Keliru: pengenalan adalah tahap pertama ketika anak mulai mengenal rasa dan tekstur.',
      'Keliru: pemeliharaan merupakan tahap kelima (terakhir), bukan tahap keempat.',
    ],
    slideImg: slideRef('keluarga', 9, 'reference'),
  },
  {
    id: 'sos-l-033',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C5',
    question:
      'Pada Studi Kasus anak perempuan usia 5 tahun (slide 13: suka nugget/sosis/mi instan, tolak sayur-buah, makan sambil nonton TV/HP, keluarga sendiri jarang makan sayur, teman bawa bekal instan), mengapa sekadar menasihati anak agar "rajin makan sayur" cenderung gagal memperbaiki perilakunya?',
    options: [
      'Anak usia 5 tahun secara biologis belum memiliki reseptor pengecap rasa alami sayuran hijau.',
      'Pengaruh teman sebaya sekolah merupakan faktor dominan tunggal pada masa prasekolah.',
      'Keteladanan orang tua, budaya makan rumah, aturan gawai, dan stok pangan sehat belum dibenahi.',
      'Kandungan natrium makanan instan memicu ketergantungan neurologis permanen sepanjang usia anak.',
      'Kebiasaan makan usia 5 tahun telah mencapai tahap pemeliharaan tetap yang sulit dimodifikasi.',
    ],
    correct: 2,
    explanation:
      'Slide 9 & 13 menegaskan keberhasilan kebiasaan makan anak bertumpu pada keteladanan orang tua, budaya makan keluarga, ketersediaan pangan sehat, dan suasana makan tanpa distraksi TV/HP—bukan nasihat verbal semata kepada anak.',
    optionExplanations: [
      'Keliru: reseptor pengecap anak sudah matang; penolakan sayur terutama disebabkan pola paparan dan pembiasaan.',
      'Keliru: selain teman sebaya, empat faktor keluarga dan media juga bekerja kuat pada kasus ini.',
      'Benar: tanpa perubahan keteladanan, budaya makan keluarga, aturan layar, dan stok rumah, nasihat verbal kurang efektif.',
      'Keliru: preferensi makanan instan dapat diperbaiki bertahap lewat pembiasaan keluarga dan responsive feeding.',
      'Keliru: usia 5 tahun justru merupakan fase emas yang sangat responsif terhadap perbaikan berbasis keluarga.',
    ],
    slideImg: slideRef('keluarga', 13, 'stimulus'),
  },
  {
    id: 'sos-l-034',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C4',
    question:
      'Sepasang orang tua pekerja rutin menasihati anaknya tentang manfaat sayur (peran Pendidik), tetapi setiap makan malam keduanya justru memesan ayam goreng cepat saji dan minuman manis karena lelah. Menurut enam peranan keluarga (slide 5), dua peran yang gagal dijalankan sehingga edukasi verbal kehilangan daya adalah?',
    options: [
      'Peran pendidik verbal keluarga dan peran perencana anggaran belanja bulanan.',
      'Peran pengawas paparan media daring dan peran pencatat kurva pertumbuhan.',
      'Peran pengatur jadwal istirahat anak dan peran penyedia suplemen harian.',
      'Peran pemberi contoh (keteladanan) serta peran penyedia makanan sehat rumah.',
      'Peran penghubung kader posyandu serta peran pengelola kebun sayur pekarangan.',
    ],
    correct: 3,
    explanation:
      'Enam peran keluarga (slide 5): Pendidik, Pemberi contoh, Penyedia makanan, Pengatur pola makan, Pengawas, dan Pembentuk budaya. Ketidakselarasan nasihat dengan perilaku makan orang tua membuat peran Pemberi Contoh dan Penyedia Makanan gagal.',
    optionExplanations: [
      'Keliru: peran pendidik verbal sudah dijalankan lewat nasihat, namun bertabrakan dengan praktik nyata.',
      'Keliru: pencatat kurva pertumbuhan bukan nama salah satu dari enam peranan keluarga pada slide 5.',
      'Keliru: pengatur istirahat dan penyedia suplemen bukan kategori enam peran pada materi.',
      'Benar: kurangnya keteladanan (pemberi contoh) dan tidak tersedianya menu sehat (penyedia) melumpuhkan nasihat verbal.',
      'Keliru: keduanya bukan kategori dalam enam peranan keluarga pada slide 5.',
    ],
    slideImg: slideRef('keluarga', 5, 'reference'),
  },
  {
    id: 'sos-l-035',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C4',
    question:
      'Sebuah keluarga menyusun menu sehat mingguan, mengajak anak memilih sayur musiman di pasar lokal, serta membiasakan makan malam bersama tanpa gawai. Merujuk slide 11 (Strategi Penguatan Kebiasaan Makan Sehat), paket "Dukungan Lingkungan" yang menopang strategi keluarga ini adalah?',
    options: [
      'Substitusi jajanan pasar lokal dengan camilan kemasan impor berlabel rendah kalori.',
      'Penghapusan jam makan siang di sekolah agar seluruh makan diawasi orang tua di rumah.',
      'Perluasan promosi aplikasi pengantaran makanan cepat saji di sekitar permukiman warga.',
      'Pemberian hadiah permen manis setiap kali anak menuntaskan porsi sayur makan malam.',
      'Akses pangan terjangkau, literasi sekolah-puskesmas, fasilitas rumah, dan budaya makan bersama.',
    ],
    correct: 4,
    explanation:
      'Slide 11 memerinci empat Dukungan Lingkungan bagi strategi keluarga: akses pangan sehat terjangkau, literasi gizi dari sekolah/puskesmas/media, lingkungan rumah mendukung (penyimpanan & ketersediaan), serta penguatan nilai budaya makan bersama.',
    optionExplanations: [
      'Keliru: strategi keluarga justru menguatkan pangan lokal musiman, bukan camilan kemasan impor.',
      'Keliru: sekolah justru berperan mendukung literasi gizi dan lingkungan pangan sehat anak.',
      'Keliru: promosi cepat saji merupakan faktor tantangan keluarga modern, bukan dukungan lingkungan.',
      'Keliru: hadiah permen manis membentuk preferensi rasa manis yang merugikan kebiasaan makan.',
      'Benar: keempat elemen tersebut tepat merangkum daftar Dukungan Lingkungan pada slide 11.',
    ],
    slideImg: slideRef('keluarga', 11, 'reference'),
  },
  {
    id: 'sos-l-036',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C5',
    question:
      'Tim gizi puskesmas bertugas menurunkan anemia dan picky eating balita di kecamatan nelayan. Tim langsung menggelar demo masak berbahan alpukat dan keju mozzarella tanpa pemetaan awal. Berdasarkan 5 Langkah Penerapan Sosioantropologi Gizi (slide 14), celah fatal program ini terletak pada?',
    options: [
      'Melewati Langkah 1 (Asesmen Konteks) sehingga perencanaan gagal memanfaatkan ikan lokal.',
      'Melewati Langkah 5 (Evaluasi) yang semestinya dilakukan sebelum analisis masalah gizi.',
      'Memilih metode demo masak pada Langkah 4 yang tergolong edukasi kurang partisipatif.',
      'Memasukkan data prevalensi anemia pada Langkah 2 yang semestinya hanya data budaya.',
      'Memilih bahan tinggi kalori seperti keju yang bertentangan dengan kebutuhan lemak balita.',
    ],
    correct: 0,
    explanation:
      'Melewati Langkah 1 (Asesmen Konteks Sosial Budaya: kebiasaan, pantangan, ekonomi, potensi lokal) membuat Langkah 3 (Perencanaan Intervensi) memilih bahan mahal/tidak lokal (alpukat & mozzarella) alih-alih potensi ikan melimpah di komunitas nelayan.',
    optionExplanations: [
      'Benar: ketiadaan asesmen konteks sosial budaya di awal membuat intervensi jauh dari potensi lokal nelayan.',
      'Keliru: evaluasi dan adaptasi adalah langkah kelima (akhir), bukan langkah pendahuluan.',
      'Keliru: demo masak justru metode partisipatif yang baik apabila bahannya kontekstual dan terjangkau.',
      'Keliru: langkah 2 memadukan analisis masalah gizi klinis/epidemiologi dengan faktor sosial budaya.',
      'Keliru: balita tetap membutuhkan lemak sehat; masalah utamanya adalah ketidaksesuaian konteks lokal dan harga.',
    ],
    slideImg: slideRef('keluarga', 14, 'reference'),
  },
  {
    id: 'sos-l-037',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C4',
    question:
      'Sebuah keluarga yang semula makan nasi, ikan, dan sayur bersama pukul 19.00 berubah menjadi setiap anggota membeli camilan instan dan makan terpisah di kamar pada jam acak hingga larut malam. Dari tujuh aspek kebiasaan makan (slide 3), rangkaian aspek yang berubah serentak adalah?',
    options: [
      'Proses pengolahan bahan baku di tingkat pabrik serta standar kemasan produk instan.',
      'Jenis makanan, waktu makan, frekuensi, serta kebiasaan makan bersama atau sendiri.',
      'Jumlah porsi karbohidrat harian sementara jadwal dan suasana makan relatif tetap.',
      'Tingkat pendidikan formal orang tua serta jarak rumah menuju pasar bahan segar.',
      'Akses fasilitas layanan kesehatan primer serta cakupan imunisasi dasar anggota rumah.',
    ],
    correct: 1,
    explanation:
      'Tujuh aspek kebiasaan makan meliputi jenis, jumlah/porsi, frekuensi, waktu makan, cara olah, cara saji, serta makan bersama/sendiri. Skenario ini serentak mengubah jenis makanan, waktu, frekuensi/keteraturan, dan pola makan bersama menjadi sendiri.',
    optionExplanations: [
      'Keliru: pengolahan pabrik bukan bagian dari tujuh aspek kebiasaan makan keluarga.',
      'Benar: keempat aspek kebiasaan makan tersebut berubah secara langsung dan bersamaan.',
      'Keliru: jadwal (pukul 19.00 -> larut malam acak) dan suasana (bersama -> sendiri) jelas berubah.',
      'Keliru: pendidikan dan jarak pasar adalah determinan, bukan 7 aspek kebiasaan makan.',
      'Keliru: layanan kesehatan dan imunisasi berada di luar 7 aspek kebiasaan makan.',
    ],
    slideImg: slideRef('keluarga', 3, 'reference'),
  },
  {
    id: 'sos-l-038',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C4',
    question:
      'Anak usia 2,5 tahun menolak wortel rebus potong besar saat pertama disajikan. Pekan berikutnya ibu memotongnya kecil di samping lauk favorit anak, ikut menyantap dengan antusias, tidak memaksa ketika anak baru menggigit sedikit, lalu memuji usahanya. Pendekatan ibu ini memadukan prinsip?',
    options: [
      'Pengawasan ketat jadwal makan dengan imbalan camilan manis setelah piring tuntas.',
      'Pembatasan porsi karbohidrat harian disertai pengalihan fokus melalui tayangan layar.',
      'Pengenalan bertahap-berulang, keteladanan, tanpa paksaan, serta pujian positif.',
      'Substitusi penuh sayuran segar menggunakan suplemen vitamin cair penambah selera.',
      'Penetapan standar tekstur seragam di meja makan tanpa menyesuaikan tahap usia anak.',
    ],
    correct: 2,
    explanation:
      'Tindakan ibu memadukan prinsip Responsive Feeding (slide 12) dan keteladanan (slide 9): pengenalan bertahap-berulang dengan modifikasi tekstur, keteladanan positif, tanpa paksaan, dan pujian atas usaha anak mencoba.',
    optionExplanations: [
      'Keliru: ibu tidak memberikan hadiah manis ataupun menerapkan pengawasan kaku.',
      'Keliru: tidak ada pembatasan karbohidrat ataupun distraksi tayangan layar.',
      'Benar: keempat unsur responsive feeding dan keteladanan tergambar presisi dalam kasus.',
      'Keliru: ibu tetap melatih anak menerima bahan pangan asli, bukan mengganti dengan suplemen.',
      'Keliru: ibu justru memodifikasi potongan wortel agar sesuai kesiapan anak.',
    ],
    slideImg: slideRef('keluarga', 12, 'reference'),
  },
  {
    id: 'sos-l-039',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C4',
    question:
      'Dalam lima mekanisme keluarga sebagai agen sosialisasi gizi (slide 4: pewarisan kebiasaan, pembelajaran, pembentukan nilai, pembiasaan, pengawasan), praktik manakah yang PALING tepat merepresentasikan mekanisme "Pembentukan Nilai"?',
    options: [
      'Ibu mengecek isi kotak bekal sepulang sekolah guna memastikan porsi sayur termakan.',
      'Orang tua menyajikan resep bubur kacang hijau turun-temurun dari nenek setiap pagi.',
      'Ayah melatih anak menakar ukuran porsi lauk memakai timbangan dapur setiap akhir pekan.',
      'Keluarga menanamkan makna bahwa makan bersama dan pangan lokal adalah wujud syukur dan sehat.',
      'Anak mengamati lalu meniru cara kakak mengunyah pelan dan memegang sendok secara rapi.',
    ],
    correct: 3,
    explanation:
      'Mekanisme Pembentukan Nilai berfokus pada penanaman makna, sikap, dan keyakinan mengenai apa yang baik, sehat, pantas, serta bernilai syukur dalam praktik makan keluarga.',
    optionExplanations: [
      'Keliru: memeriksa sisa kotak bekal sekolah merupakan wujud mekanisme Pengawasan.',
      'Keliru: menyajikan resep turun-temurun nenek merupakan wujud Pewarisan kebiasaan dan Pembiasaan.',
      'Keliru: melatih teknik menakar porsi lebih mencerminkan mekanisme Pembelajaran keterampilan.',
      'Benar: menanamkan makna syukur, penghargaan pangan lokal, dan standar sehat adalah Pembentukan Nilai.',
      'Keliru: meniru cara makan kakak merupakan proses peniruan/pembelajaran motorik.',
    ],
    slideImg: slideRef('keluarga', 4, 'reference'),
  },
  {
    id: 'sos-l-040',
    topic: 'Peranan Keluarga & Kebiasaan Makan',
    deckId: 'keluarga',
    bloom: 'C4',
    question:
      'Pada keluarga modern dengan kedua orang tua bekerja dan waktu memasak terbatas (slide 10), mengapa perubahan struktur rumah tangga ini kerap memicu "gangguan pencernaan, obesitas, sekaligus kekurangan mikronutrien" secara bersamaan?',
    options: [
      'Kesibukan kerja orang tua menghapus penguasaan pengetahuan dasar tentang kelompok gizi seimbang.',
      'Keterbatasan waktu mengarahkan menu keluarga pada dominasi buah dan sayur mentah rendah energi.',
      'Anak dari keluarga pekerja mengalami adaptasi fisiologis yang menurunkan absorpsi vitamin usus.',
      'Peningkatan pendapatan dua pencari nafkah mendorong pengurangan porsi lauk hewani di rumah.',
      'Keterbatasan waktu mendorong peralihan ke UPF tinggi GGL yang miskin serat, vitamin, dan mineral.',
    ],
    correct: 4,
    explanation:
      'Slide 10 memetakan rantai sebab-akibat keluarga modern: waktu memasak terbatas + kemudahan UPF/pesan antar -> konsumsi tinggi GGL naik, pangan segar turun -> memicu obesitas/PTM, gangguan pencernaan (rendah serat), dan malnutrisi mikronutrien.',
    optionExplanations: [
      'Keliru: kesibukan kerja tidak menghapus pengetahuan dasar; kendala utamanya adalah waktu dan lingkungan pangan praktis.',
      'Keliru: keluarga modern justru mengalami penurunan konsumsi sayur dan buah segar.',
      'Keliru: status kerja orang tua tidak mengubah fisiologi absorpsi vitamin usus anak.',
      'Keliru: masalah utamanya adalah pergeseran ke UPF tinggi GGL, bukan pengurangan lauk karena pendapatan naik.',
      'Benar: dominasi UPF tinggi GGL dan rendah serat/mikronutrien menjelaskan ketiga dampak tersebut serentak.',
    ],
    slideImg: slideRef('keluarga', 10, 'reference'),
  },

  // ================= HOTS 5: PERILAKU KONSUMSI, GIZI BUDAYA & INTEGRASI LINTAS MATERI (10 SOAL) =================
  {
    id: 'sos-l-041',
    topic: 'Perilaku Konsumsi & Gizi Budaya',
    deckId: 'materi5',
    bloom: 'C4',
    question:
      'Seorang remaja mampu mencari artikel gizi terpercaya (1), membaca gramasi gula pada label teh kemasan (2), dan menyadari 28 gram gula melebihi kebutuhannya sebagai pradiabetes (3). Namun ia tetap membelinya setiap hari karena seluruh temannya membeli merek itu di kantin yang minim pilihan minuman tawar. Mengapa edukasi literasi saja belum mengubah perilakunya?',
    options: [
      'Tahap Menerapkan terhambat faktor eksternal berupa norma teman sebaya dan lingkungan kantin.',
      'Remaja tersebut tertahan pada komponen Akses dan Memahami sehingga butuh ulangan baca label.',
      'Konsumsi teh manis harian pada kasus ini dipicu faktor emosi berupa emotional eating stres ujian.',
      'Literasi gizi individu bekerja terpisah dari kondisi sosial serta ketersediaan pangan sekolah.',
      'Komponen Menilai dalam literasi gizi dikhususkan bagi pasien klinis diabetes melitus tipe 1.',
    ],
    correct: 0,
    explanation:
      'Memadukan Slide 11 (4 Komponen Literasi Gizi) dan Slide 16 (Model Perilaku Konsumsi): remaja sudah menguasai Akses, Memahami, dan Menilai, namun tahap Menerapkan terhambat faktor eksternal (konformitas teman sebaya dan lingkungan pangan kantin).',
    optionExplanations: [
      'Benar: perilaku konsumsi lahir dari interaksi faktor internal (literasi) dan eksternal (sebaya & lingkungan pangan).',
      'Keliru: remaja justru telah melewati komponen Akses (1), Memahami (2), dan Menilai (3).',
      'Keliru: pemicu kasus adalah tekanan teman sebaya dan terbatasnya minuman tawar di kantin, bukan stres emosional.',
      'Keliru: model perilaku konsumsi justru menegaskan literasi internal saling berinteraksi erat dengan lingkungan eksternal.',
      'Keliru: komponen Menilai relevan bagi siapa saja untuk menyesuaikan pilihan pangan dengan kondisi kesehatannya.',
    ],
    slideImg: slideRef('materi5', 16, 'stimulus'),
  },
  {
    id: 'sos-l-042',
    topic: 'Perilaku Konsumsi & Gizi Budaya',
    deckId: 'materi5',
    bloom: 'C4',
    question:
      'Sebuah kelurahan memiliki banyak warung dan minimarket dalam jarak dekat, namun harga sayur-buah segar relatif mahal dibanding gorengan serta mi instan yang selalu mendominasi rak depan. Dalam klasifikasi empat faktor lingkungan (slide 12), hambatan paling spesifik pada kasus ini terletak pada?',
    options: [
      'Lingkungan Fisik karena terbatasnya jarak dan jumlah sarana toko di wilayah kelurahan tersebut.',
      'Lingkungan Pangan karena rendahnya keterjangkauan harga dan keragaman pangan bergizi setempat.',
      'Lingkungan Informasi karena rendahnya paparan warga terhadap iklan produk pangan di media massa.',
      'Lingkungan Sosial karena norma adat setempat membatasi konsumsi buah dan sayur segar harian.',
      'Faktor Psikologis karena warga memiliki persepsi negatif bawaan terhadap cita rasa pangan segar.',
    ],
    correct: 1,
    explanation:
      'Pada slide 12, keberadaan banyak toko berjarak dekat berarti Lingkungan Fisik tersedia, sementara harga mahal dan minimnya ketersediaan/keterjangkauan pangan bergizi dibanding pangan olahan murah adalah persoalan Lingkungan Pangan.',
    optionExplanations: [
      'Keliru: jarak dekat dan banyaknya warung menunjukkan Lingkungan Fisik justru memadai.',
      'Benar: ketersediaan, keragaman, harga, dan keterjangkauan pangan bergizi adalah definisi Lingkungan Pangan.',
      'Keliru: kasus menyoroti harga dan pajangan rak, bukan ketiadaan akses media informasi.',
      'Keliru: tidak ada norma adat pelarangan sayur/buah yang disebutkan pada kasus.',
      'Keliru: hambatan kasus bersifat struktural-ekonomi pangan, bukan persepsi psikologis bawaan.',
    ],
    slideImg: slideRef('materi5', 12, 'reference'),
  },
  {
    id: 'sos-l-043',
    topic: 'Perilaku Konsumsi & Gizi Budaya',
    deckId: 'materi5',
    bloom: 'C4',
    question:
      'Dalam konsep Gizi Budaya Indonesia (slide 15), mengapa praktik seperti Bubur Suro, teknik olah Pepes Ikan, pemanfaatan umbi/jagung lokal, dan sayur tradisional bernilai strategis dalam program kesehatan masyarakat modern?',
    options: [
      'Keempat hidangan tersebut memiliki daya simpan hingga dua tahun di suhu ruang tanpa rantai dingin.',
      'Praktik gizi budaya menggantikan penuh kebutuhan garam beriodium dan suplementasi besi ibu hamil.',
      'Kearifan budaya yang diterima warga bersinergi dengan serat, mikronutrien, dan teknik olah sehat.',
      'Keempat menu lokal tersebut bebas karbohidrat dan lemak sehingga ideal bagi diet penurun berat ekstrem.',
      'Pangan budaya beroperasi mandiri terlepas dari preferensi rasa maupun ketersediaan sumber daya lokal.',
    ],
    correct: 2,
    explanation:
      'Slide 15 menegaskan peran Gizi Budaya: memadukan nilai budaya yang sudah diterima masyarakat dengan keberagaman pangan, serat, mikronutrien, dan teknik olah tradisional (seperti pepes ikan) yang menjaga nilai gizi secara berkelanjutan.',
    optionExplanations: [
      'Keliru: pepes ikan dan sayur tradisional adalah pangan segar yang mudah rusak bila disimpan lama di suhu ruang.',
      'Keliru: gizi budaya melengkapi, bukan menggantikan program kesehatan masyarakat seperti garam beriodium dan TTD.',
      'Benar: sinergi penerimaan budaya, nilai gizi tinggi, dan teknik olah sehat menjadikan gizi budaya sangat strategis.',
      'Keliru: umbi, jagung, dan bubur suro merupakan sumber karbohidrat kompleks sehat, bukan menu nol karbohidrat.',
      'Keliru: preferensi rasa dan ketersediaan pangan lokal justru merupakan unsur penyusun gizi budaya.',
    ],
    slideImg: slideRef('materi5', 15, 'reference'),
  },
  {
    id: 'sos-l-044',
    topic: 'Perilaku Konsumsi & Gizi Budaya',
    deckId: 'materi5',
    bloom: 'C5',
    question:
      'Sebuah kabupaten menghadapi beban ganda obesitas remaja dan stunting balita di tengah maraknya iklan boba dekat sekolah, rendahnya pemahaman Isi Piringku, serta ditinggalkannya umbi dan ikan lokal. Paket kebijakan yang mencakup KEEMPAT Strategi Perbaikan Perilaku Konsumsi (slide 17) adalah?',
    options: [
      'Suplementasi vitamin C massal, lomba lari daerah, pembukaan pusat kuliner cepat saji, serta kupon diskon.',
      'Penyuluhan Isi Piringku satu arah di puskesmas dengan fokus utama pada pembagian poster cetak sekolah.',
      'Pengaturan jam buka pasar tradisional, pengadaan susu impor, serta penyeragaman menu sarapan roti putih.',
      'Edukasi Isi Piringku, penataan kantin sehat terjangkau, promosi umbi-ikan lokal, dan biasakan gizi seimbang.',
      'Penutupan seluruh kantin sekolah, larangan jajan siang siswa, serta penjatahan katering seragam daerah.',
    ],
    correct: 3,
    explanation:
      'Empat strategi perbaikan perilaku konsumsi pada slide 17: (1) Edukasi Gizi (Isi Piringku/literasi), (2) Perbaikan Lingkungan Pangan (akses & keterjangkauan), (3) Penguatan Pangan Lokal, dan (4) Penerapan Gizi Seimbang (beragam, bergizi, seimbang, aman).',
    optionExplanations: [
      'Keliru: pusat cepat saji dan kupon diskon justru memperburuk lingkungan pangan tidak sehat.',
      'Keliru: penyuluhan dan poster semata baru mencakup satu dari empat pilar strategis.',
      'Keliru: penyeragaman roti putih dan susu impor bertentangan dengan strategi penguatan pangan lokal.',
      'Benar: keempat komponen tersebut memetakan secara presisi seluruh empat strategi slide 17.',
      'Keliru: penutupan kantin dan penjatahan kaku bukan strategi perbaikan lingkungan pangan partisipatif.',
    ],
    slideImg: slideRef('materi5', 17, 'stimulus'),
  },
  {
    id: 'sos-l-045',
    topic: 'Perilaku Konsumsi & Gizi Budaya',
    deckId: 'materi5',
    bloom: 'C4',
    question:
      'Seorang pekerja muda rutin membeli salad impor mahal dan mengunggahnya ke media sosial karena menganggapnya "lebih sehat dan kekinian" dibanding urap sayur lokal di warung dekat kantor, padahal keduanya kaya serat. Dalam 5 bentuk pengaruh psikologis (slide 10), dua dimensi paling dominan di balik perilakunya adalah?',
    options: [
      'Faktor emosi berupa emotional eating akibat duka serta dorongan rasa lapar biologis kuat.',
      'Keterbatasan literasi membaca tabel gizi serta jauhnya jarak fisik menuju warung urap lokal.',
      'Pantangan religius terhadap sayur lokal serta rendahnya daya beli bulanan pekerja tersebut.',
      'Gastronomic function tradisional serta otoritas nenek dalam mengatur menu makan siang kantor.',
      'Persepsi atas citra pangan "sehat-modern" serta pengaruh sosial demi identitas dan penerimaan.',
    ],
    correct: 4,
    explanation:
      'Slide 10 (Pengaruh Psikologis): Persepsi adalah pandangan tentang makanan (sehat/praktis/modern), sedangkan Pengaruh Sosial dalam ranah psikologis adalah dorongan menyesuaikan diri sebagai identitas dan penerimaan sosial (tampak dari unggahan medsos).',
    optionExplanations: [
      'Keliru: tidak ada stres/duka (emotional eating) maupun kelaparan fisiologis ekstrem pada kasus.',
      'Keliru: warung urap justru berada dekat kantor sehingga bukan kendala jarak fisik.',
      'Keliru: pekerja mampu membeli salad mahal dan tidak ada pantangan agama terhadap urap sayur.',
      'Keliru: pilihan dipicu citra modern di media sosial, bukan tradisi nenek.',
      'Benar: kombinasi persepsi citra pangan dan dorongan identitas/penerimaan sosial sangat tepat.',
    ],
    slideImg: slideRef('materi5', 10, 'reference'),
  },
  {
    id: 'sos-l-046',
    topic: 'Perilaku Konsumsi & Gizi Budaya',
    deckId: 'materi5',
    bloom: 'C4',
    question:
      'Integrasi Materi 1 (Tabu Makanan) & Materi 5 (Budaya dan Kebiasaan Makan): Di komunitas pesisir, tradisi pepes ikan berbumbu rempah lestari sebagai hidangan keluarga, tetapi ibu hamil setempat dilarang menyantap ikan tertentu karena kepercayaan lokal. Pelajaran utama bagi calon ahli gizi dari dua sisi budaya ini adalah?',
    options: [
      'Budaya makan bermuka ganda: unsur gizi budaya sehat dilestarikan sementara pantangan berisiko dinegosiasikan sensitif.',
      'Tradisi kuliner pesisir perlu diperbarui menyeluruh menggunakan pola makan standar Barat agar bebas pantangan.',
      'Pantangan ikan ibu hamil dapat dibiarkan berjalan alami selama masyarakat masih memasak pepes ikan pada hari raya.',
      'Lestarinya tradisi pepes ikan membuktikan faktor budaya daerah pesisir bersifat netral bagi gizi ibu hamil.',
      'Masalah anemia ibu hamil pesisir paling efektif dituntaskan melalui distribusi pangan fortifikasi impor pengganti ikan.',
    ],
    correct: 0,
    explanation:
      'Materi 1 & Materi 5 (slide 9 & 15) menunjukkan budaya makan memiliki sisi positif (teknik olah pepes ikan yang mempertahankan nilai gizi) dan sisi negatif (pantangan yang membatasi zat gizi penting kelompok rentan)—keduanya dikelola secara seimbang dan sensitif budaya.',
    optionExplanations: [
      'Benar: ahli gizi memperkuat aset gizi budaya yang positif sambil menegosiasikan pantangan merugikan secara sensitif.',
      'Keliru: mengganti seluruh tradisi dengan pola Barat justru menghilangkan kearifan gizi budaya sehat seperti pepes ikan.',
      'Keliru: membiarkan pantangan ikan pada ibu hamil tanpa substitusi berisiko pada protein dan omega-3 janin.',
      'Keliru: keberadaan hidangan sehat untuk umum tidak meniadakan dampak pantangan khusus pada ibu hamil.',
      'Keliru: penguatan pangan lokal bergizi merupakan pilar utama solusi berkelanjutan di wilayah pesisir.',
    ],
    slideImg: slideRef('materi5', 9, 'reference'),
  },
  {
    id: 'sos-l-047',
    topic: 'Perilaku Konsumsi & Gizi Budaya',
    deckId: 'materi5',
    bloom: 'C4',
    question:
      'Integrasi Materi 2 (Nilai Sosial Pangan) & Materi 5 (Media Sosial): Dahulu di Eropa roti putih (white bread) menjadi simbol kelas ekonomi atas, sedangkan kini di media sosial tren sourdough gandum utuh dan menu plant-based dipopulerkan sebagai gaya hidup kelas menengah atas. Kesamaan sosiologis paling mendasar keduanya adalah?',
    options: [
      'Pangan berprestise sosial di setiap era selalu bercirikan rendah serat pangan dan tinggi gula sederhana.',
      'Pangan konsisten berfungsi sebagai penanda status sosial dan panutan kelompok referensi lintas zaman.',
      'Kedua jenis roti tersebut merepresentasikan fungsi religi dan magis dalam perjamuan upacara adat.',
      'Pergeseran tren roti utamanya disebabkan keterbatasan teknologi penyimpanan pendingin di perkotaan.',
      'Pengaruh media sosial modern membatasi berkembangnya preferensi konsumen terhadap pangan nabati.',
    ],
    correct: 1,
    explanation:
      'Baik white bread di Eropa masa lalu (Materi 2 slide 19) maupun tren sourdough/plant-based kekinian di medsos (Materi 5 slide 14) menunjukkan pola sosiologis sama: pangan berperan sebagai penanda status sosial dan aspirasi kelompok referensi meski komoditas simbolnya berubah mengikuti zaman.',
    optionExplanations: [
      'Keliru: tren modern seperti gandum utuh dan plant-based justru kaya serat, berbeda dengan white bread lampau.',
      'Benar: fungsi sosial pangan sebagai penanda status dan kelompok referensi bertahan lintas zaman.',
      'Keliru: keduanya adalah dinamika status sosial dan gaya hidup, bukan fungsi religi/magis.',
      'Keliru: teknologi pendingin abad ke-21 justru sudah sangat maju.',
      'Keliru: slide 14 mencatat media sosial justru ikut mengembangkan preferensi gaya hidup seperti plant-based.',
    ],
    slideImg: slideRef('materi5', 14, 'reference'),
  },
  {
    id: 'sos-l-048',
    topic: 'Perilaku Konsumsi & Gizi Budaya',
    deckId: 'materi5',
    bloom: 'C4',
    question:
      'Integrasi Materi 3 (Teknologi Pangan) & Materi 4 (Peranan Keluarga): Naiknya konsumsi UPF pada anak sekolah di perkotaan berkorelasi serentak dengan tiga kondisi: (a) promo harian aplikasi pesan antar, (b) orang tua pulang malam sehingga jarang makan bersama, dan (c) stok minuman manis kemasan di kulkas rumah. Pemetaan paling tepat menurut Model Perilaku Konsumsi Pangan adalah?',
    options: [
      'Ketiga kondisi merupakan determinan internal psikologis anak sehingga cukup ditangani konseling emosi.',
      'Ketiga kondisi mencerminkan tabu kultural tradisional yang diwariskan nenek dalam keluarga besar.',
      'Ketiganya adalah sinergi faktor eksternal: lingkungan digital, struktur keluarga, dan lingkungan pangan rumah.',
      'Promo aplikasi pesan antar merupakan determinan tunggal, sementara isi kulkas dan jadwal makan bersifat netral.',
      'Ketiga kondisi menunjukkan berlanjutnya Fase Ekstraksi dan Rehabilitasi pada masyarakat industri kota.',
    ],
    correct: 2,
    explanation:
      'Promo aplikasi adalah Lingkungan Informasi/Teknologi (Materi 3 & 5), orang tua pulang malam/jarang makan bersama adalah dinamika struktur keluarga modern (Materi 4), dan stok minuman manis di kulkas adalah Lingkungan Pangan rumah—ketiganya bersinergi sebagai faktor eksternal.',
    optionExplanations: [
      'Keliru: promo aplikasi, jadwal kerja orang tua, dan stok kulkas adalah faktor eksternal, bukan semata emosi internal.',
      'Keliru: ketiganya adalah fenomena modern perkotaan, bukan tabu kultural tradisional.',
      'Benar: sinergi lingkungan digital, struktur keluarga modern, dan lingkungan pangan rumah membentuk pola konsumsi UPF.',
      'Keliru: isi kulkas dan hilangnya rutinitas makan bersama sangat kuat memengaruhi konsumsi harian anak.',
      'Keliru: aplikasi pesan antar dan UPF merupakan fenomena era industri/digital, bukan Fase Ekstraksi-Rehabilitasi.',
    ],
    slideImg: slideRef('materi5', 16, 'reference'),
  },
  {
    id: 'sos-l-049',
    topic: 'Perilaku Konsumsi & Gizi Budaya',
    deckId: 'materi5',
    bloom: 'C5',
    question:
      'Integrasi Materi 2 (Kewenangan Keluarga), Materi 4 (Responsive Feeding), & Materi 5 (Pelayanan Gizi): Ibu muda tinggal serumah dengan ibu mertua (nenek) yang memaksa cucunya berusia 2 tahun menghabiskan porsi besar nasi-kecap agar cepat gemuk sembari melarang ikan karena takut cacingan. Strategi pelayanan gizi lintas generasi yang paling efektif adalah?',
    options: [
      'Menyarankan pasangan muda berpindah rumah terlebih dahulu agar konseling gizi balita lebih leluasa.',
      'Melakukan konseling tertutup bagi ibu muda lalu memintanya menolak langsung seluruh anjuran nenek.',
      'Membiarkan pola makan nasi-kecap berlanjut hingga usia sekolah demi menjaga keharmonisan rumah.',
      'Melibatkan ibu dan nenek secara empatik, menghargai niat nenek, lalu menyepakati porsi anak dan lauk hewani.',
      'Memberikan selebaran bahaya stunting serta meminta nenek menandatangani komitmen pemberian ikan harian.',
    ],
    correct: 3,
    explanation:
      'Strategi ini memadukan pengakuan otoritas nenek dalam keluarga serumah (Materi 2), prinsip Responsive Feeding sesuai sinyal porsi anak (Materi 4), serta konseling partisipatif sensitif budaya yang menghargai niat baik keluarga (Materi 4 & 5).',
    optionExplanations: [
      'Keliru: menyarankan pindah rumah tidak realistis dan mengabaikan realitas sosial ekonomi keluarga.',
      'Keliru: mendorong konfrontasi terbuka dengan nenek justru memicu konflik dan menghambat penerapan di rumah.',
      'Keliru: membiarkan diet miskin protein hingga usia sekolah menghilangkan periode emas tumbuh kembang balita.',
      'Benar: konseling lintas generasi yang empatik, partisipatif, dan menegosiasikan lauk hewani adalah solusi terbaik.',
      'Keliru: penandatanganan komitmen paksa bertentangan dengan komunikasi gizi yang komunikatif dan partisipatif.',
    ],
    slideImg: slideRef('keluarga', 14, 'reference'),
  },
  {
    id: 'sos-l-050',
    topic: 'Perilaku Konsumsi & Gizi Budaya',
    deckId: 'materi5',
    bloom: 'C5',
    question:
      'Sebagai sintesis lima materi Sosioantropologi Gizi (Tabu Makanan, Nilai Sosial Pangan, Teknologi Pangan, Peranan Keluarga, dan Transformasi Perilaku Konsumsi), rumusan yang PALING utuh menggambarkan kompetensi calon Ahli Gizi Klinik berperspektif sosioantropologi adalah?',
    options: [
      'Mengandalkan perhitungan angka kecukupan gizi klinis sebagai tolok ukur utama di luar konteks tradisi klien.',
      'Mengarahkan klien meninggalkan seluruh pangan olahan modern demi kembali ke pola makan Fase Ekstraksi.',
      'Menyetujui beragam pantangan dan tren diet viral klien demi kenyamanan hubungan konseling jangka panjang.',
      'Memfokuskan evaluasi kegagalan kepatuhan diet pada kedisiplinan individu klien terpisah dari lingkungan.',
      'Memadukan ketajaman bukti ilmiah gizi dengan pemahaman budaya, keluarga, lingkungan pangan, dan teknologi.',
    ],
    correct: 4,
    explanation:
      'Seluruh lima materi bermuara pada kompetensi ahli gizi yang unggul secara ilmiah sekaligus peka terhadap manusia, nilai budaya, struktur keluarga, lingkungan pangan, dan dinamika teknologi guna merancang intervensi gizi yang tepat, diterima, dan berkelanjutan.',
    optionExplanations: [
      'Keliru: pendekatan biomedis murni tanpa konteks sosial budaya sering sulit diterapkan secara berkelanjutan.',
      'Keliru: teknologi pangan memiliki peluang dan risiko sehingga dinilai kritis berbasis bukti, bukan ditolak total.',
      'Keliru: kepekaan budaya tetap harus diimbangi verifikasi bukti ilmiah demi keselamatan gizi klien.',
      'Keliru: perspektif sosioantropologi melihat perilaku makan sebagai interaksi individu, keluarga, dan lingkungan.',
      'Benar: perpaduan ketajaman ilmiah dan kepekaan sosioantropologi adalah tujuan akhir mata kuliah ini.',
    ],
    slideImg: slideRef('materi5', 3, 'reference'),
  },
];
