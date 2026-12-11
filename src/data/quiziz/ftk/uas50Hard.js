/**
 * Bank 50 Soal UAS FTK Benar-Benar Sulit (HOTS C4–C5 · Opsi Seimbang)
 * Mencakup 7 Bab UAS (BAB 8–14 / TM 9–15):
 *   - BAB 8  (TM 9)  · Dorothea E. Orem (8 soal)
 *   - BAB 9  (TM 10) · Sister Callista Roy (7 soal)
 *   - BAB 10 (TM 11) · Betty Neuman (7 soal)
 *   - BAB 11 (TM 12) · Katharine Kolcaba (7 soal)
 *   - BAB 12 (TM 13) · Nola J. Pender (7 soal)
 *   - BAB 13 (TM 14) · Hildegard E. Peplau (7 soal)
 *   - BAB 14 (TM 15) · Konsep & Pendekatan Sistem (7 soal)
 *
 * Prinsip kualitas soal:
 *   1. Semua 5 opsi (A–E) memiliki panjang kalimat seimbang dan tone klinis-akademik setara.
 *   2. Tidak ada pola "1 opsi positif vs 4 opsi negatif" yang mudah ditebak.
 *   3. Memuat analisis kasus klinis dan jebakan diferensial lintas-teori (C4–C5).
 */

export const ftkUas50Hard = [
  // =========================================================================
  // BAB 8 (TM 9) · DOROTHEA E. OREM — SELF-CARE DEFICIT NURSING THEORY (1–8)
  // =========================================================================
  {
    id: 1,
    materiTag: 'BAB 8 · TM 9 · Dorothea E. Orem',
    materiSub: 'Klasifikasi Sistem Keperawatan (SCDNT)',
    text: 'Seorang pasien pasca-operasi laparotomi hari ke-2 dalam kondisi sadar penuh, mampu melakukan latihan napas dalam serta minum mandiri, namun masih membutuhkan bantuan perawat untuk mandi di tempat tidur, mengganti balutan luka abdomen, dan mobilisasi miring. Menurut teori sistem keperawatan Dorothea Orem, klasifikasi sistem yang paling tepat beserta rasionalnya adalah...',
    options: [
      'Wholly compensatory system karena pasien masih memiliki luka bedah aktif yang membatasi aktivitas mandiri penuh',
      'Supportive-educative system karena pasien sudah sadar penuh dan mampu mengambil keputusan perawatan dirinya',
      'Partly compensatory system karena perawat dan pasien berbagi peran aktif dalam pemenuhan kebutuhan self-care',
      'Dependent-care agency system karena tindakan perawatan luka sebagian besar dialihkan kepada tenaga kesehatan',
      'Universal self-care system karena fokus utama intervensi masih berada pada pemenuhan kebersihan dan mobilitas'
    ],
    correct: 2,
    explanation: 'Pada Partly Compensatory System, baik perawat maupun pasien sama-sama menjalankan peran pemenuhan self-care. Pasien sudah mampu napas dalam dan minum sendiri, sementara perawat mengompensasi tindakan yang belum mampu dilakukan pasien (ganti balutan, mandi di tempat tidur, mobilisasi).'
  },
  {
    id: 2,
    materiTag: 'BAB 8 · TM 9 · Dorothea E. Orem',
    materiSub: 'Perbedaan Developmental vs Health-Deviation Requisites',
    text: 'Seorang remaja putri usia 16 tahun baru didiagnosis diabetes melitus tipe 1 dan harus belajar menyuntik insulin basal-bolus, sekaligus mengalami kebingungan menata identitas diri dan jadwal belajar menjelang ujian masuk perguruan tinggi. Jika perawat menganalisis kebutuhan belajar menyuntik insulin dan adaptasi menghadapi transisi remaja secara terpisah menurut Orem, kategorisasi yang paling akurat adalah...',
    options: [
      'Menyuntik insulin adalah health-deviation requisite, sedangkan transisi identitas remaja adalah developmental requisite',
      'Menyuntik insulin adalah universal self-care requisite, sedangkan transisi identitas remaja adalah health-deviation requisite',
      'Menyuntik insulin adalah developmental self-care requisite, sedangkan transisi identitas remaja adalah universal requisite',
      'Kedua kebutuhan tersebut termasuk health-deviation requisite karena muncul bersamaan saat diagnosis kronis ditegakkan',
      'Kedua kebutuhan tersebut termasuk developmental requisite karena pasien berada pada fase pertumbuhan usia remaja'
    ],
    correct: 0,
    explanation: 'Health-deviation self-care requisites muncul akibat penyakit, cedera, atau terapi medis (belajar menyuntik insulin), sedangkan developmental self-care requisites berkaitan dengan proses perkembangan siklus kehidupan dan peristiwa transisi usia (identitas remaja dan persiapan kuliah).'
  },
  {
    id: 3,
    materiTag: 'BAB 8 · TM 9 · Dorothea E. Orem',
    materiSub: 'Relasi Self-Care Agency vs Therapeutic Self-Care Demand',
    text: 'Seorang lansia penderita gagal jantung kronis memiliki pengetahuan yang baik tentang diet rendah natrium dan jadwal obat, tetapi setelah istrinya meninggal dunia ia mengalami penurunan motivasi berat, kelelahan ekstrem, dan berulang kali lupa mengonsumsi diuretik hingga dirawat kembali karena edema paru. Dalam kerangka SCDNT Orem, kondisi yang memicu perlunya intervensi keperawatan profesional terjadi ketika...',
    options: [
      'Universal self-care requisite meningkat lebih tinggi daripada kemampuan nursing agency yang tersedia di ruang rawat',
      'Dependent-care agency keluarga melebihi total kebutuhan therapeutic self-care demand yang ditetapkan oleh dokter',
      'Basic conditioning factors pasien berubah drastis sehingga menghilangkan seluruh kebutuhan self-care hariannya',
      'Nursing agency perawat menggantikan seluruh peran health-deviation requisite meskipun pasien telah stabil kembali',
      'Therapeutic self-care demand pasien melampaui kapasitas self-care agency sehingga muncul defisit perawatan diri'
    ],
    correct: 4,
    explanation: 'Inti teori Self-Care Deficit Orem menyatakan bahwa keperawatan dibutuhkan saat Therapeutic Self-Care Demand (total tuntutan perawatan diri) lebih besar daripada Self-Care Agency (kemampuan aktual individu merawat dirinya sendiri), yang dipengaruhi Basic Conditioning Factors seperti kehilangan pasangan dan usia.'
  },
  {
    id: 4,
    materiTag: 'BAB 8 · TM 9 · Dorothea E. Orem',
    materiSub: 'Metode Bantuan (Helping Methods) & Supportive-Educative',
    text: 'Seorang ibu primipara pasca-persalinan normal dengan bayi sehat merasa cemas setiap kali mencoba memandikan bayinya dan belum memahami tanda bahaya neonatus, meskipun kondisi fisiknya bugar dan mampu bergerak bebas. Intervensi perawat melalui demonstrasi teknik memandikan bayi, pendampingan verbal, dan umpan balik terstruktur paling tepat diklasifikasikan sebagai...',
    options: [
      'Partly compensatory system dengan metode bantuan utama bertindak menggantikan peran perawatan fisik ibu',
      'Supportive-educative system dengan metode bantuan membimbing, mendukung, dan mengajar keterampilan ibu',
      'Wholly compensatory system dengan metode bantuan menyediakan lingkungan klinis yang serba dikendalikan',
      'Therapeutic self-care system dengan metode bantuan mengambil alih penuh tanggung jawab perawatan neonatus',
      'Developmental compensatory system dengan metode bantuan membatasi kemandirian ibu selama masa nifas awal'
    ],
    correct: 1,
    explanation: 'Ibu mampu secara fisik dan kognitif untuk melakukan tindakan perawatan diri/bayi (dependent-care), tetapi masih membutuhkan bimbingan, dukungan psikologis, dan edukasi keterampilan. Ini merupakan ciri khas Supportive-Educative System pada teori Orem.'
  },
  {
    id: 5,
    materiTag: 'BAB 8 · TM 9 · Dorothea E. Orem',
    materiSub: 'Basic Conditioning Factors dalam Pengkajian Orem',
    text: 'Dua pasien berusia sama-sama 58 tahun sama-sama didiagnosis hipertensi tahap 2 dengan regimen obat identik. Pasien A adalah pensiunan guru dengan dukungan keluarga kuat dan akses puskesmas dekat, sedangkan Pasien B adalah buruh tani yang tinggal sendiri dengan literasi kesehatan rendah serta penghasilan harian tidak tetap. Dalam model konseptual Orem, variabel pembeda yang memengaruhi kapasitas perawatan diri kedua pasien tersebut disebut...',
    options: [
      'Universal self-care requisites yang menentukan standar minimum kebutuhan biologis setiap individu dewasa',
      'Health-deviation requisites yang timbul secara otomatis akibat perubahan patologis pada sistem vaskular',
      'Therapeutic self-care demands yang merangkum daftar seluruh tindakan medis dalam protokol klinis harian',
      'Basic conditioning factors yang memodifikasi kapasitas self-care agency dan tuntutan perawatan individu',
      'Nursing agency determinants yang mengatur pembagian kewenangan antara perawat primer dan dokter spesialis'
    ],
    correct: 3,
    explanation: 'Basic Conditioning Factors (BCF) mencakup 10 faktor eksternal/internal seperti usia, jenis kelamin, status perkembangan, status kesehatan, orientasi sosiokultural, sistem layanan kesehatan, sistem keluarga, pola hidup, faktor lingkungan, dan ketersediaan sumber daya yang memengaruhi self-care agency dan demand.'
  },
  {
    id: 6,
    materiTag: 'BAB 8 · TM 9 · Dorothea E. Orem',
    materiSub: 'Dependent-Care Agency vs Self-Care Agency',
    text: 'Seorang anak usia 4 tahun dengan sindrom nefrotik memerlukan pemantauan berat badan harian, pembatasan cairan ketat, dan pemberian kortikosteroid sesuai jadwal di rumah. Karena anak belum mampu melakukan perawatan tersebut secara mandiri, ayahnya mengambil peran aktif melaksanakan seluruh rutinitas tersebut di bawah bimbingan perawat anak. Konsep spesifik Orem yang menggambarkan peran ayah dalam kasus ini adalah...',
    options: [
      'Dependent-care agency karena orang tua melaksanakan tindakan perawatan diri bagi anggota keluarga yang bergantung',
      'Nursing agency karena ayah menjalankan prosedur klinis terstruktur yang biasanya dilakukan tenaga keperawatan',
      'Self-care agency karena tindakan pemantauan tetap ditujukan untuk mempertahankan keseimbangan cairan tubuh anak',
      'Wholly compensatory agency karena seluruh aktivitas kehidupan harian anak diambil alih oleh fasilitas kesehatan',
      'Supportive-educative agency karena ayah menerima bimbingan teknis dari perawat sebelum anak dipulangkan ke rumah'
    ],
    correct: 0,
    explanation: 'Orem membedakan Self-Care Agency (kemampuan merawat diri sendiri) dengan Dependent-Care Agency (kemampuan individu dewasa yang bertanggung jawab untuk memenuhi kebutuhan perawatan diri anggota keluarga yang belum/tidak mampu mandiri, seperti balita atau lansia bergantung).'
  },
  {
    id: 7,
    materiTag: 'BAB 8 · TM 9 · Dorothea E. Orem',
    materiSub: 'Komponen Nursing Agency pada Wholly Compensatory',
    text: 'Seorang pasien cedera kepala berat dengan GCS 5 (E1V1M3) terpasang ventilator mekanik di ICU sehingga seluruh kebutuhan oksigenasi, nutrisi enteral, eliminasi, pencegahan dekubitus, dan keamanan saluran napas dijalankan sepenuhnya oleh tim keperawatan. Pernyataan analitis yang paling tepat menggambarkan dinamika peran dalam kasus ini menurut Orem adalah...',
    options: [
      'Pasien tetap menjalankan sebagian self-care agency melalui refleks fisiologis otomatis pada sistem pernapasan',
      'Perawat menerapkan supportive-educative system kepada pasien sembari mempertahankan ventilasi mekanik penuh',
      'Perawat berada pada partly compensatory system karena mesin ventilator ikut membantu fungsi fisiologis pasien',
      'Keluarga pasien bertindak sebagai nursing agency utama selama pasien mengalami penurunan kesadaran mendalam',
      'Perawat menjalankan wholly compensatory system karena self-care agency pasien tidak aktif secara keseluruhan'
    ],
    correct: 4,
    explanation: 'Pada pasien koma (GCS 5) dengan ventilator, self-care agency pasien sama sekali tidak mampu beroperasi secara sadar untuk memenuhi demand. Oleh sebab itu, perawat menerapkan Wholly Compensatory System (subtipe unable to engage in any form of deliberate action).'
  },
  {
    id: 8,
    materiTag: 'BAB 8 · TM 9 · Dorothea E. Orem',
    materiSub: 'Diferensial Lintas Teori: Orem vs Pender',
    text: 'Seorang perawat komunitas merancang program pendampingan pasien PPOK stabil di rumah agar mampu mengenali tanda eksaserbasi, menggunakan inhaler secara benar, dan menutup kesenjangan kemampuan perawatan harian akibat keterbatasan fisik. Jika dibandingkan dengan Health Promotion Model Nola Pender, fokus khas yang menjadikan pendekatan tersebut paling selaras dengan teori Orem adalah...',
    options: [
      'Penekanan pada perubahan afek terkait aktivitas dan hambatan situasional demi mencapai aktualisasi kebugaran optimal',
      'Penekanan pada manipulasi faktor interpersonal dan norma sosial agar pasien termotivasi mengikuti komunitas olahraga',
      'Penekanan pada identifikasi defisit antara tuntutan perawatan akibat penyakit dan kapasitas kemandirian harian pasien',
      'Penekanan pada penguatan efikasi diri semata untuk mencegah munculnya penyakit baru pada populasi dewasa yang sehat',
      'Penekanan pada eliminasi ancaman lingkungan ekstrinsik agar pasien menghindari perilaku merokok secara permanen'
    ],
    correct: 2,
    explanation: 'Pender (HPM) berfokus pada perilaku peningkatan kesejahteraan/aktualisasi kesehatan tanpa bertumpu pada defisit penyakit, sedangkan Orem (SCDNT) secara spesifik menganalisis kesenjangan (defisit) antara therapeutic self-care demand akibat deviasi kesehatan dan self-care agency pasien.'
  },

  // =========================================================================
  // BAB 9 (TM 10) · SISTER CALLISTA ROY — ROY ADAPTATION MODEL (9–15)
  // =========================================================================
  {
    id: 9,
    materiTag: 'BAB 9 · TM 10 · Sister Callista Roy',
    materiSub: 'Klasifikasi Stimulus: Focal, Contextual, Residual',
    text: 'Seorang pasien berusia 45 tahun dirawat dengan nyeri dada akut akibat infark miokard (skala 8/10). Ruang rawat yang bising serta suhu ruangan yang dingin memperberat ketidaknyamanannya, sementara ia juga menyimpan keyakinan lama yang samar sejak kecil bahwa penyakit jantung selalu berakhir dengan kematian mendadak. Pemetaan stimulus berdasarkan Roy Adaptation Model yang paling tepat adalah...',
    options: [
      'Nyeri dada sebagai contextual stimulus, ruang bising sebagai focal stimulus, dan keyakinan lama sebagai residual stimulus',
      'Nyeri dada sebagai focal stimulus, ruang bising-suhu dingin sebagai contextual stimulus, dan keyakinan lama sebagai residual',
      'Nyeri dada sebagai focal stimulus, keyakinan lama sebagai contextual stimulus, dan suasana ruang bising sebagai residual stimulus',
      'Keyakinan lama sebagai focal stimulus, nyeri dada akut sebagai contextual stimulus, dan suhu ruang dingin sebagai residual stimulus',
      'Ruang bising serta nyeri dada sebagai focal stimulus, sedangkan suhu ruang dingin dan keyakinan lama sebagai residual stimulus'
    ],
    correct: 1,
    explanation: 'Focal stimulus adalah rangsangan internal/eksternal yang paling langsung dan segera dihadapi individu (nyeri dada akut). Contextual stimuli adalah semua faktor lain yang hadir dan terukur yang memengaruhi situasi (kebisingan, suhu ruang). Residual stimuli adalah faktor lingkungan/keyakinan yang pengaruh pastinya terhadap situasi saat ini belum terukur jelas (keyakinan lama sejak kecil).'
  },
  {
    id: 10,
    materiTag: 'BAB 9 · TM 10 · Sister Callista Roy',
    materiSub: 'Subsistem Regulator vs Subsistem Cognator',
    text: 'Saat menerima kabar bahwa hasil biopsi payudaranya ganas, seorang pasien segera mengalami takikardia, dilatasi pupil, dan keringat dingin, lalu beberapa jam kemudian ia mulai mencari literatur medis, berdoa untuk menenangkan pikiran, dan mendiskusikan pilihan kemoterapi bersama keluarga. Pembagian subsistem koping Roy yang menjelaskan dua rangkaian respons tersebut secara berurutan adalah...',
    options: [
      'Respons awal berasal dari subsistem cognator, sedangkan respons lanjutan berasal dari subsistem regulator',
      'Respons awal berasal dari role function mode, sedangkan respons lanjutan berasal dari interdependence mode',
      'Kedua rangkaian respons berasal dari subsistem regulator karena dipicu oleh stresor emosional yang sama',
      'Respons awal berasal dari subsistem regulator, sedangkan respons lanjutan berasal dari subsistem cognator',
      'Kedua rangkaian respons berasal dari subsistem cognator karena diproses melalui kesadaran verbal pasien'
    ],
    correct: 3,
    explanation: 'Subsistem Regulator bekerja otomatis melalui jalur saraf, kimiawi, dan endokrin (takikardia, dilatasi pupil, keringat dingin). Subsistem Cognator bekerja melalui empat saluran kognitif-emosional: pengolahan informasi perseptual, belajar, penilaian (judgment), dan emosi (mencari informasi, berdoa, berdiskusi).'
  },
  {
    id: 11,
    materiTag: 'BAB 9 · TM 10 · Sister Callista Roy',
    materiSub: 'Empat Mode Adaptasi: Self-Concept vs Role Function',
    text: 'Seorang ayah kepala keluarga pasca-amputasi kaki bawah akibat kecelakaan kerja menyatakan bahwa ia merasa "tidak lagi utuh sebagai laki-laki dan malu melihat tubuhnya di cermin", sekaligus mengeluhkan kekhawatiran karena tidak bisa lagi bekerja sebagai sopir truk untuk menafkahi anak-anaknya. Analisis dua mode adaptasi Roy yang terganggu pada kasus tersebut adalah...',
    options: [
      'Rasa malu terhadap tubuh termasuk self-concept mode, sedangkan ketidakmampuan bekerja mencari nafkah termasuk role function mode',
      'Rasa malu terhadap tubuh termasuk physiological mode, sedangkan ketidakmampuan bekerja mencari nafkah termasuk interdependence mode',
      'Rasa malu terhadap tubuh termasuk interdependence mode, sedangkan ketidakmampuan bekerja mencari nafkah termasuk self-concept mode',
      'Rasa malu terhadap tubuh termasuk role function mode, sedangkan ketidakmampuan bekerja mencari nafkah termasuk self-concept mode',
      'Kedua keluhan tersebut termasuk interdependence mode karena keduanya memengaruhi hubungan harmonis pasien dengan keluarganya'
    ],
    correct: 0,
    explanation: 'Self-Concept Mode mencakup physical self (citra tubuh dan sensasi tubuh) serta personal self (harga diri, ideal diri). Role Function Mode berfokus pada peran sosial yang dijalankan individu dalam masyarakat/keluarga (peran pencari nafkah/pekerja).'
  },
  {
    id: 12,
    materiTag: 'BAB 9 · TM 10 · Sister Callista Roy',
    materiSub: 'Mode Adaptasi Interdependence',
    text: 'Seorang pasien wanita lansia yang dirawat lama di ruang isolasi menunjukkan tanda penarikan diri, enggan menerima panggilan video dari anak-anaknya, dan menyatakan merasa "tidak lagi dicintai maupun dibutuhkan oleh siapa pun di rumah". Dalam empat mode adaptasi Roy, gangguan perilaku yang paling dominan ditunjukkan pasien tersebut berada pada...',
    options: [
      'Physiological mode karena isolasi jangka panjang menurunkan stimulasi sensori dan irama tidur pasien',
      'Role function mode karena pasien kehilangan kemampuan menjalankan rutinitas pekerjaan domestik harian',
      'Self-concept mode karena fokus keluhan pasien semata pada perubahan penampilan fisik selama perawatan',
      'Regulator mode karena respons emosional pasien dipengaruhi langsung oleh perubahan hormon kortisol darah',
      'Interdependence mode karena kebutuhan dasar kecukupan afeksi dan relasi timbal balik tidak terpenuhi'
    ],
    correct: 4,
    explanation: 'Interdependence Mode berfokus pada interaksi memberi dan menerima kasih sayang, rasa hormat, serta nilai (affectional adequacy) dengan significant others dan support systems. Perasaan tidak dicintai dan penarikan diri dari keluarga merupakan indikator khas gangguan pada mode ini.'
  },
  {
    id: 13,
    materiTag: 'BAB 9 · TM 10 · Sister Callista Roy',
    materiSub: 'Tingkat Adaptasi: Integrated, Compensatory, Compromised',
    text: 'Seorang pasien asma bronkial mengalami peningkatan frekuensi napas menjadi 28x/menit dan menggunakan otot bantu napas ringan untuk mempertahankan saturasi oksigen tetap 95% sembari menunggu nebulisasi bronkodilator. Menurut klasifikasi tingkat adaptasi (adaptation level) dalam model Roy, kondisi mekanisme koping pasien pada saat tersebut paling tepat dikategorikan sebagai...',
    options: [
      'Integrated life process karena saturasi oksigen pasien masih terjaga stabil pada batas fisiologis normal hariannya',
      'Compromised life process karena pasien telah mengalami kegagalan total dalam mempertahankan kadar oksigenasi darahnya',
      'Compensatory life process karena subsistem regulator dan kognator sedang aktif mengimbangi tantangan lingkungan',
      'Residual adaptation level karena riwayat alergi masa kecil pasien belum terkonfirmasi objektif saat pengkajian awal',
      'Maladaptive equilibrium level karena setiap peningkatan frekuensi napas dikategorikan sebagai respons tidak efektif'
    ],
    correct: 2,
    explanation: 'Roy membagi tingkat adaptasi menjadi 3: Integrated (proses berjalan utuh normal tanpa tantangan berat), Compensatory (regulator dan cognator teraktivasi menghadapi tantangan, seperti takipnea kompensasi yang masih menjaga SpO2 95%), dan Compromised (proses terintegrasi dan kompensasi gagal sehingga muncul masalah adaptasi nyata seperti hipoksemia berat).'
  },
  {
    id: 14,
    materiTag: 'BAB 9 · TM 10 · Sister Callista Roy',
    materiSub: 'Proses Keperawatan 6 Langkah Roy (Pengkajian Tingkat 1 & 2)',
    text: 'Dalam proses keperawatan berbasis Roy Adaptation Model, seorang perawat terlebih dahulu mendokumentasikan keluhan mual, muntah 5 kali, turgor kulit menurun, dan rasa cemas pasien kemoterapi, kemudian pada langkah berikutnya ia menelusuri regimen sitostatika, bau ruang perawatan, dan riwayat mual siklus sebelumnya. Makna metodologis dari dua tahap pengkajian berurutan tersebut adalah...',
    options: [
      'Tahap pertama adalah pengkajian stimulus lingkungan, sedangkan tahap kedua adalah evaluasi respons fisiologis',
      'Tahap pertama adalah pengkajian perilaku pada mode adaptasi, sedangkan tahap kedua adalah pengkajian stimulus pemicunya',
      'Tahap pertama adalah penentuan diagnosis keperawatan, sedangkan tahap kedua adalah perumusan tujuan jangka pendek',
      'Tahap pertama adalah pengkajian subsistem cognator, sedangkan tahap kedua adalah pengkajian subsistem regulator',
      'Tahap pertama adalah pengkajian kebutuhan dasar universal, sedangkan tahap kedua adalah pengkajian faktor kondisional'
    ],
    correct: 1,
    explanation: 'Keunikan proses keperawatan Roy adalah pengkajian dua tingkat (two-level assessment): Level 1 mengkaji perilaku (behavior) pada keempat mode adaptasi (apakah adaptif/tidak efektif), dan Level 2 mengkaji stimulus (focal, contextual, residual) yang memengaruhi perilaku tersebut.'
  },
  {
    id: 15,
    materiTag: 'BAB 9 · TM 10 · Sister Callista Roy',
    materiSub: 'Diferensial Lintas Teori: Roy vs Neuman',
    text: 'Seorang mahasiswa keperawatan membandingkan cara Sister Callista Roy dan Betty Neuman memandang tujuan intervensi keperawatan pada pasien stres berat akibat rawat inap ICU. Pernyataan perbandingan konseptual yang paling presisi membedakan fokus kedua teori tersebut adalah...',
    options: [
      'Roy berfokus pada pemulihan garis pertahanan fleksibel klien, sedangkan Neuman berfokus pada penguatan subsistem cognator',
      'Roy memandang klien hanya sebagai sistem biologis tertutup, sedangkan Neuman memandang klien sebagai sistem terbuka holistik',
      'Roy membatasi intervensi pada pencegahan tersier pasca-penyakit, sedangkan Neuman membatasi intervensi pada pencegahan primer',
      'Roy memanipulasi stimulus agar respons pada empat mode menjadi adaptif, sedangkan Neuman memperkuat garis pertahanan terhadap stresor',
      'Roy menilai keberhasilan asuhan dari berkurangnya defisit perawatan diri, sedangkan Neuman menilainya dari tercapainya fase resolusi'
    ],
    correct: 3,
    explanation: 'Dalam Roy Adaptation Model, intervensi keperawatan diarahkan untuk mengelola/memanipulasi stimulus (focal, contextual, residual) guna mempromosikan respons adaptif pada 4 mode adaptasi. Dalam Neuman Systems Model, intervensi diarahkan melalui pencegahan primer, sekunder, dan tersier untuk melindungi serta memperkuat garis pertahanan sistem klien terhadap penetrasi stresor.'
  },

  // =========================================================================
  // BAB 10 (TM 11) · BETTY NEUMAN — NEUMAN SYSTEMS MODEL (16–22)
  // =========================================================================
  {
    id: 16,
    materiTag: 'BAB 10 · TM 11 · Betty Neuman',
    materiSub: 'Struktur Pertahanan: Flexible, Normal, dan Lines of Resistance',
    text: 'Seorang perawat shift malam mengalami kurang tidur selama tiga hari berturut-turut sehingga mudah lelah dan sulit berkonsentrasi, namun pemeriksaan tanda vital dan fungsi imun dasarnya belum terganggu secara klinis. Setelah akhirnya terpapar virus influenza, tubuhnya bereaksi cepat dengan demam 38,6°C dan leukositosis untuk melindungi struktur inti tubuh. Urutan lapisan pertahanan Neuman yang terlibat dari awal hingga muncul demam adalah...',
    options: [
      'Garis pertahanan normal melemah lebih dulu, kemudian garis fleksibel teraktivasi menghasilkan demam dan leukositosis akut',
      'Struktur energi dasar teraktivasi lebih dulu, lalu garis pertahanan normal dan fleksibel memicu respons imunologi tubuh',
      'Garis resistensi melemah akibat kurang tidur, kemudian garis pertahanan normal langsung melindungi tubuh dari paparan virus',
      'Garis pertahanan fleksibel langsung memicu leukositosis setelah struktur inti mengalami invasi virus influenza berat',
      'Garis fleksibel melemah, virus menembus garis normal, lalu garis resistensi teraktivasi untuk melawan infeksi'
    ],
    correct: 4,
    explanation: 'Flexible Line of Defense (penyangga dinamis yang cepat dipengaruhi kurang tidur/stres) melemah sehingga stresor virus menembus Normal Line of Defense (kondisi stabilitas kesehatan biasa). Saat garis normal tertembus, Lines of Resistance (mekanisme internal seperti leukositosis dan demam) otomatis aktif untuk melindungi Basic Structure (core).'
  },
  {
    id: 17,
    materiTag: 'BAB 10 · TM 11 · Betty Neuman',
    materiSub: 'Klasifikasi Stresor: Intrapersonal, Interpersonal, Extrapersonal',
    text: 'Seorang mahasiswa tingkat akhir mengalami gastritis berulang. Pengkajian menunjukkan tiga pemicu simultan: (1) perfeksionisme dan kecemasan internal terhadap nilai skripsi, (2) konflik berkepanjangan dengan rekan satu tim penelitian, serta (3) kebijakan kenaikan biaya UKT dan kemacetan transportasi kampus setiap hari. Pemetaan tiga stresor Neuman yang paling tepat secara berurutan adalah...',
    options: [
      'Intrapersonal stressor, interpersonal stressor, dan extrapersonal stressor',
      'Interpersonal stressor, intrapersonal stressor, dan extrapersonal stressor',
      'Intrapersonal stressor, extrapersonal stressor, dan interpersonal stressor',
      'Extrapersonal stressor, interpersonal stressor, dan intrapersonal stressor',
      'Contextual stressor, interpersonal stressor, dan focal environmental stressor'
    ],
    correct: 0,
    explanation: 'Dalam Neuman Systems Model: (1) Intrapersonal stressors terjadi di dalam diri individu (kecemasan, perfeksionisme, proses penyakit/autoimun); (2) Interpersonal stressors terjadi antarindividu pada jarak dekat (konflik dengan teman/keluarga); (3) Extrapersonal stressors terjadi di luar sistem klien pada skala lebih luas (kebijakan finansial/UKT, infrastruktur transportasi).'
  },
  {
    id: 18,
    materiTag: 'BAB 10 · TM 11 · Betty Neuman',
    materiSub: 'Pencegahan Primer, Sekunder, dan Tersier',
    text: 'Di sebuah bangsal penyakit dalam, perawat melaksanakan tiga program berbeda bagi pasien hipertensi dan keluarganya: (1) memberikan penyuluhan manajemen stres dan diet rendah garam bagi keluarga sehat yang berisiko, (2) memberikan obat antihipertensi serta memantau tekanan darah saat pasien masuk dengan krisis hipertensi, dan (3) melatih rehabilitasi gaya hidup pasca-pulang agar tidak terjadi kekambuhan. Pemetaan intervensi pencegahan Neuman yang paling tepat adalah...',
    options: [
      'Program 1 pencegahan sekunder, program 2 pencegahan tersier, dan program 3 pencegahan primer',
      'Program 1 pencegahan tersier, program 2 pencegahan primer, dan program 3 pencegahan sekunder',
      'Program 1 pencegahan primer, program 2 pencegahan sekunder, dan program 3 pencegahan tersier',
      'Program 1 dan 3 pencegahan primer, sedangkan program 2 termasuk pencegahan tersier akut',
      'Program 1 pencegahan primer, sedangkan program 2 dan 3 keduanya termasuk pencegahan sekunder'
    ],
    correct: 2,
    explanation: 'Pencegahan Primer dilakukan sebelum stresor menembus garis pertahanan normal (edukasi/proteksi faktor risiko). Pencegahan Sekunder dilakukan setelah gejala muncul untuk mengobati reaksi dan memperkuat garis resistensi (terapi krisis hipertensi). Pencegahan Tersier dilakukan setelah stabilisasi/rekonstitusi dimulai untuk mempertahankan stabilitas dan mencegah kekambuhan (rehabilitasi pasca-pulang).'
  },
  {
    id: 19,
    materiTag: 'BAB 10 · TM 11 · Betty Neuman',
    materiSub: 'Konsep Reconstitution dalam Neuman Systems Model',
    text: 'Seorang pasien stroke iskemik menjalani terapi trombolitik akut hingga kondisi neurologisnya stabil, lalu mengikuti program fisioterapi dan terapi wicara selama empat bulan. Hasil evaluasi menunjukkan ia mampu berjalan kembali dengan tongkat dan mandiri dalam aktivitas harian, namun kekuatan ekstremitas kanannya tidak kembali persis seperti sebelum sakit. Dalam terminologi Neuman, proses pemulihan stabilitas sistem klien tersebut disebut...',
    options: [
      'Primary prevention equilibrium karena garis pertahanan fleksibel telah menutup penuh seluruh potensi kekambuhan stroke',
      'Reconstitution karena sistem kembali stabil pada tingkat baru yang dapat lebih tinggi atau lebih rendah dari awal',
      'Negentropy reversal karena sistem kehilangan seluruh kapasitas mempertahankan struktur energi inti pasca-cedera otak',
      'Basic structure replacement karena fungsi fisiologis yang rusak digantikan sepenuhnya oleh variabel sosiokultural klien',
      'Created environment collapse karena klien tidak lagi mampu mempertahankan tingkat kebugaran identik seperti pra-sakit'
    ],
    correct: 1,
    explanation: 'Reconstitution dalam model Neuman adalah proses pengembalian dan pemeliharaan stabilitas sistem setelah terapi reaksi stresor (pencegahan sekunder). Tingkat kesejahteraan baru pasca-rekonstitusi tidak harus identik dengan kondisi pra-sakit; ia dapat berada lebih tinggi, setara, atau sedikit lebih rendah dari garis pertahanan normal sebelumnya.'
  },
  {
    id: 20,
    materiTag: 'BAB 10 · TM 11 · Betty Neuman',
    materiSub: 'Lima Variabel Holistik Sistem Klien Neuman',
    text: 'Saat menyusun asuhan keperawatan holistik untuk pasien kanker serviks stadium III, perawat tidak hanya mengkaji kadar hemoglobin dan tingkat kecemasan, tetapi juga menilai tahap perkembangan peran ibu di usia paruh baya, nilai budaya keluarga mengenai pengobatan medis, serta sumber makna hidup dan doa pasien. Kelima variabel sistem klien yang wajib dikaji secara simultan dalam model Neuman adalah...',
    options: [
      'Biologis, kognitif, emosional, sosial-ekonomi, dan ekologis lingkungan fisik',
      'Fisiologis, adaptasi konsep diri, fungsi peran, interdependensi, dan spiritual',
      'Fisiologis, psikospiritual, lingkungan fisik, sosiokultural, dan perkembangan',
      'Fisiologis, psikologis, sosiokultural, perkembangan, dan spiritual',
      'Fisik, intelektual, interpersonal, kultural, dan ekstrapersonal'
    ],
    correct: 3,
    explanation: 'Neuman secara spesifik menetapkan 5 variabel yang saling berinteraksi dalam setiap lapisan sistem klien (mulai dari core hingga flexible line): Physiological, Psychological, Sociocultural, Developmental, dan Spiritual. (Jangan tertukar dengan 4 konteks Kolcaba atau 4 mode Roy!)'
  },
  {
    id: 21,
    materiTag: 'BAB 10 · TM 11 · Betty Neuman',
    materiSub: 'Konsep Created Environment Neuman',
    text: 'Seorang pasien yang baru kehilangan pekerjaannya secara tidak sadar mengembangkan pola pikir optimisme berlebih dan menghindar dari percakapan mengenai tagihan rumah tangga sebagai mekanisme protektif sementara untuk menjaga kestabilan emosionalnya dari rasa hancur. Dalam Neuman Systems Model, konstruksi lingkungan simbolik yang dikembangkan secara tidak sadar oleh klien demi melindungi keutuhan sistem tersebut disebut...',
    options: [
      'Created environment yang berfungsi sebagai penyangga mobilisasi variabel klien guna menjaga integritas sistem',
      'Extrapersonal environment yang timbul akibat tekanan ekonomi makro dari luar sistem keluarga pasien',
      'Normal line of defense yang selalu terbentuk secara sadar melalui edukasi pencegahan primer di komunitas',
      'Lines of resistance yang hanya bekerja melalui respons fisiologis imunologis ketika patogen memasuki tubuh',
      'Basic energy structure yang bersifat genetik permanen dan tidak pernah dipengaruhi pengalaman psikologis'
    ],
    correct: 0,
    explanation: 'Created Environment adalah lingkungan yang dikembangkan secara tidak sadar (unconsciously) oleh klien sebagai ekspresi simbolik keutuhan sistem. Fungsinya bersifat protektif dan dapat membantu mobilisasi semua variabel sistem untuk mengatasi ancaman stresor.'
  },
  {
    id: 22,
    materiTag: 'BAB 10 · TM 11 · Betty Neuman',
    materiSub: 'Basic Structure (Core) & Ancaman Kematian Sistem',
    text: 'Seorang pasien syok septik berat di ICU mengalami hipotermia 34,8°C, asidosis metabolik refrakter, dan kegagalan multi-organ meskipun terapi antibiotik spektrum luas dan vasopresor dosis maksimal telah diberikan. Berdasarkan struktur lingkaran konsentris Betty Neuman, kondisi kritis yang terjadi ketika garis resistensi gagal membalikkan reaksi stresor berarti...',
    options: [
      'Stresor baru saja menyentuh garis pertahanan fleksibel sehingga pencegahan primer masih menjadi prioritas utama',
      'Garis pertahanan normal mengalami ekspansi protektif untuk menggantikan seluruh fungsi metabolisme dasar tubuh',
      'Variabel sosiokultural dan spiritual mengambil alih regulasi suhu tubuh dan keseimbangan asam-basa secara penuh',
      'Proses rekonstitusi telah tercapai pada tingkat kesejahteraan yang lebih tinggi dibandingkan kondisi pra-infeksi',
      'Stresor telah menembus basic structure (core) sehingga mengancam deplesi energi vital dan kelangsungan hidup'
    ],
    correct: 4,
    explanation: 'Basic Structure (Central Core) memuat faktor survival dasar (pengaturan suhu, struktur genetik, pola respons organ, kekuatan/kelemahan organ). Jika Lines of Resistance gagal melindungi core dari penetrasi stresor, terjadi deplesi energi vital yang dapat berujung pada kematian.'
  },

  // =========================================================================
  // BAB 11 (TM 12) · KATHARINE KOLCABA — COMFORT THEORY (23–29)
  // =========================================================================
  {
    id: 23,
    materiTag: 'BAB 11 · TM 12 · Katharine Kolcaba',
    materiSub: 'Tiga Tipe Kenyamanan: Relief, Ease, Transcendence',
    text: 'Seorang pasien pasca-operasi tulang belakang menerima analgesik intravena hingga nyeri akutnya turun dari skala 7 ke 2. Setelah nyeri mereda, perawat mengatur posisi bantal ergonomis dan pencahayaan hangat sehingga pasien merasa tenang tanpa rasa gelisah, lalu memotivasi pasien untuk tetap bersemangat menjalani latihan duduk pertama kali meski masih ada rasa kaku ringan. Urutan tipe kenyamanan Kolcaba yang tercapai adalah...',
    options: [
      'Ease pada penurunan nyeri akut, relief pada ketenangan posisi, dan transcendence pada keberhasilan latihan duduk',
      'Transcendence pada penurunan nyeri akut, relief pada ketenangan posisi, dan ease pada keberhasilan latihan duduk',
      'Relief pada penurunan nyeri, ease pada ketenangan posisi, dan transcendence pada kemampuan melampaui kaku',
      'Relief pada penurunan nyeri akut, transcendence pada ketenangan posisi, dan ease pada kemampuan melampaui rasa kaku',
      'Ease pada penurunan nyeri akut, transcendence pada ketenangan posisi, dan relief pada kemampuan melampaui rasa kaku'
    ],
    correct: 2,
    explanation: 'Relief = kebutuhan kenyamanan spesifik yang mengganggu terpenuhi (nyeri akut mereda). Ease = keadaan tenang, tenteram, dan puas tanpa kegelisahan (posisi nyaman, suasana tenang). Transcendence = kondisi ketika pasien mampu bangkit melampaui masalah atau keterbatasan/nyeri yang masih ada (bersemangat latihan duduk meski masih kaku).'
  },
  {
    id: 24,
    materiTag: 'BAB 11 · TM 12 · Katharine Kolcaba',
    materiSub: 'Struktur Taksonomi 12 Sel (4 Konteks Kenyamanan)',
    text: 'Seorang pasien rawat inap kanker stadium lanjut mengeluh suasana bangsal yang terlalu bising, lampu neon menyilaukan mata, dan bau antiseptik yang menyengat sehingga mengganggu istirahatnya, sementara di sisi lain ia merasa sangat lega setelah pemuka agama dan keluarga mendampinginya berdoa bersama. Pemetaan dua konteks kenyamanan Kolcaba yang paling tepat pada kasus tersebut adalah...',
    options: [
      'Gangguan bising dan lampu adalah konteks physical, sedangkan pendampingan doa keluarga adalah konteks sociocultural',
      'Gangguan bising dan lampu adalah konteks environmental, sedangkan ketenangan doa adalah konteks psychospiritual',
      'Gangguan bising dan lampu adalah konteks sociocultural, sedangkan ketenangan doa adalah konteks environmental',
      'Gangguan bising dan lampu adalah konteks physical, sedangkan ketenangan doa adalah konteks environmental',
      'Kedua situasi tersebut termasuk konteks psychospiritual karena sama-sama memengaruhi persepsi ketenangan batin pasien'
    ],
    correct: 1,
    explanation: 'Dalam 4 konteks kenyamanan Kolcaba: Physical (sensasi tubuh & homeostasis), Psychospiritual (kesadaran diri, harga diri, makna hidup, hubungan dengan kekuatan lebih tinggi/doa), Environmental (cahaya, suara, suhu, bau, perabot eksternal), dan Sociocultural (hubungan interpersonal, keluarga, tradisi, dukungan sosial).'
  },
  {
    id: 25,
    materiTag: 'BAB 11 · TM 12 · Katharine Kolcaba',
    materiSub: 'Konteks Sociocultural dalam Taksonomi Kolcaba',
    text: 'Seorang pasien lansia dari suku tertentu merasa terasing selama dirawat di rumah sakit rujukan kota besar karena tidak ada keluarga yang mendampingi, bahasa komunikasi yang kaku, dan menu makanan rumah sakit yang asing dengan tradisi keluarganya. Perawat kemudian memfasilitasi kunjungan keluarga terjadwal, menggunakan penerjemah bahasa daerah, serta berkonsultasi dengan ahli gizi terkait preferensi diet budaya yang aman. Konteks kenyamanan Kolcaba yang terutama diintervensi adalah...',
    options: [
      'Physical context karena intervensi melibatkan pengaturan menu makanan dan asupan nutrisi harian pasien',
      'Environmental context karena perawat memodifikasi fasilitas komunikasi dan jadwal kunjungan di ruang rawat',
      'Psychospiritual context karena pasien mengalami penurunan harga diri akibat dirawat jauh dari kampung halaman',
      'Sociocultural context karena intervensi menyentuh relasi keluarga, komunikasi kultural, dan tradisi sosial pasien',
      'Transcendental context karena seluruh intervensi diarahkan untuk mengatasi keterbatasan fisik lansia di rumah sakit'
    ],
    correct: 3,
    explanation: 'Sociocultural Comfort mencakup hubungan interpersonal, keluarga, komunitas, dukungan finansial/informasional, serta penghormatan terhadap bahasa, adat, dan tradisi budaya pasien.'
  },
  {
    id: 26,
    materiTag: 'BAB 11 · TM 12 · Katharine Kolcaba',
    materiSub: 'Health-Seeking Behaviors (HSBs) & Institutional Integrity',
    text: 'Dalam alur proposisi Comfort Theory Katharine Kolcaba, ketika intervensi keperawatan yang tepat berhasil meningkatkan kenyamanan holistik pasien secara bermakna, dampak lanjutan yang diharapkan terjadi pada diri pasien sekaligus pada tingkat rumah sakit adalah...',
    options: [
      'Pasien beralih ke wholly compensatory system, sementara rumah sakit mengurangi kebutuhan kolaborasi lintas profesi klinis',
      'Pasien mencapai keseimbangan subsistem regulator, sementara rumah sakit menurunkan variasi stresor ekstrapersonal ruang',
      'Pasien menyelesaikan fase eksploitasi hubungan terapeutik, sementara rumah sakit memperluas ruang isolasi klinis khusus',
      'Pasien menghilangkan seluruh faktor pengganggu eksternal, sementara rumah sakit hanya berfokus pada terapi farmakologis',
      'Pasien makin terlibat dalam health-seeking behaviors, sekaligus memperkuat institutional integrity dan mutu layanan'
    ],
    correct: 4,
    explanation: 'Proposisi utama Kolcaba: Intervensi kenyamanan → Peningkatan Comfort → Keterlibatan pasien/keluarga dalam Health-Seeking Behaviors (HSBs: internal, eksternal, atau peaceful death) → Peningkatan Institutional Integrity (kualitas layanan, kepuasan pasien, efisiensi biaya, penurunan lama rawat).'
  },
  {
    id: 27,
    materiTag: 'BAB 11 · TM 12 · Katharine Kolcaba',
    materiSub: 'Tiga Kategori Intervensi Kenyamanan (Technical, Coaching, Comfort Food)',
    text: 'Pada pasien anak yang akan menjalani kemoterapi, perawat melakukan tiga tindakan sekaligus: (1) memasang akses vena sentral secara aseptik dan memantau keseimbangan elektrolit, (2) memberikan edukasi relaksasi napas serta afirmasi keberanian sebelum prosedur, dan (3) memeluk anak dengan hangat serta mendengarkan cerita kesukaannya saat terapi berlangsung. Klasifikasi tiga jenis comfort interventions Kolcaba secara berurutan adalah...',
    options: [
      'Technical comfort measures, coaching, dan comfort food for the soul',
      'Coaching, technical comfort measures, dan comfort food for the soul',
      'Comfort food for the soul, coaching, dan technical comfort measures',
      'Technical comfort measures, comfort food for the soul, dan coaching',
      'Standard comfort measures, environmental care, dan spiritual coaching'
    ],
    correct: 0,
    explanation: 'Kolcaba mengklasifikasikan 3 tipe intervensi kenyamanan: (1) Technical/Standard comfort measures (menjaga homeostasis fisik seperti pemasangan infus, analgesik, pemantauan elektrolit); (2) Coaching (meredakan cemas, edukasi, harapan, mendengarkan aktif); (3) Comfort food for the soul (sentuhan hangat, pelukan, pijatan lembut, terapi musik, kehadiran penuh kasih untuk mencapai transcendence).'
  },
  {
    id: 28,
    materiTag: 'BAB 11 · TM 12 · Katharine Kolcaba',
    materiSub: 'Intervening Variables dalam Comfort Theory',
    text: 'Dua pasien menjalani prosedur operasi hernia yang sama dengan protokol analgesia identik, namun pasien pertama mengalami pemulihan kenyamanan yang jauh lebih cepat dibandingkan pasien kedua yang memiliki riwayat trauma operasi masa lalu, keterbatasan jaminan biaya perawatan, dan minimnya dukungan keluarga. Dalam kerangka teori Kolcaba, faktor-faktor yang memengaruhi efektivitas intervensi kenyamanan tetapi sulit diubah secara langsung oleh perawat tersebut disebut...',
    options: [
      'Health-seeking behaviors yang menjadi luaran akhir dari seluruh rangkaian intervensi keperawatan holistik',
      'Best practices institutional variables yang disusun oleh manajemen mutu untuk menetapkan standar ruang rawat',
      'Intervening variables yang memengaruhi keberhasilan pencapaian kenyamanan meski jarang bisa dikontrol penuh perawat',
      'Comfort food for the soul determinants yang menentukan seberapa cepat pasien mencapai fase transcendence fisik',
      'Taxonomic relief indicators yang digunakan untuk mengukur perbedaan intensitas nyeri akut pada skala numerik'
    ],
    correct: 2,
    explanation: 'Intervening Variables dalam Comfort Theory adalah faktor berinteraksi yang sulit diubah langsung oleh perawat (misalnya pengalaman masa lalu, usia, sikap, status emosi, dukungan sosial, prognosis, dan kondisi finansial) namun tetap memengaruhi tingkat kenyamanan yang dicapai.'
  },
  {
    id: 29,
    materiTag: 'BAB 11 · TM 12 · Katharine Kolcaba',
    materiSub: 'Peaceful Death sebagai Health-Seeking Behavior',
    text: 'Seorang pasien kanker pankreas stadium terminal memilih perawatan paliatif di rumah sakit tanpa resusitasi agresif agar dapat menghabiskan hari-hari terakhirnya bebas nyeri hebat dan dikelilingi doa keluarganya. Menurut pandangan konseptual Katharine Kolcaba mengenai Health-Seeking Behaviors (HSBs), keputusan dan proses yang dijalani pasien tersebut mencerminkan...',
    options: [
      'Kegagalan pencapaian health-seeking behaviors karena pasien tidak lagi menargetkan kesembuhan biologis penuh',
      'Salah satu bentuk sah dari health-seeking behaviors berupa pencapaian peaceful death melalui kenyamanan holistik',
      'Bentuk pencegahan tersier dalam sistem terbuka yang menuntut penguatan garis pertahanan normal secara fisiologis',
      'Transisi dari fase eksploitasi menuju fase resolusi karena pasien memutus ketergantungan pada intervensi medis',
      'Kondisi compromised adaptation karena mekanisme koping regulator pasien tidak mampu mempertahankan fungsi organ'
    ],
    correct: 1,
    explanation: 'Kolcaba menegaskan bahwa Health-Seeking Behaviors (HSBs) tidak hanya berupa perilaku internal (penyembuhan luka, fungsi imun) dan eksternal (kepatuhan terapi, aktivitas sehat), melainkan juga mencakup Peaceful Death (kematian yang damai dan bermartabat) pada pasien terminal.'
  },

  // =========================================================================
  // BAB 12 (TM 13) · NOLA J. PENDER — HEALTH PROMOTION MODEL (30–36)
  // =========================================================================
  {
    id: 30,
    materiTag: 'BAB 12 · TM 13 · Nola J. Pender',
    materiSub: 'Competing Demands vs Competing Preferences',
    text: 'Seorang perawat klinik berencana olahraga lari sore setelah pulang kerja. Pada hari Senin, ia terpaksa batal karena anaknya tiba-tiba demam tinggi sehingga harus segera dibawa ke dokter (situasi A). Pada hari Rabu, tidak ada urusan mendesak, tetapi ia memilih menonton serial televisi dan makan camilan daripada berlari (situasi B). Pembedaan konsep Nola Pender yang paling tepat untuk kedua situasi tersebut adalah...',
    options: [
      'Situasi A adalah competing preference dengan kontrol tinggi, sedangkan situasi B adalah competing demand dengan kontrol rendah',
      'Situasi A adalah perceived barrier internal, sedangkan situasi B adalah interpersonal influence dari lingkungan rumah',
      'Kedua situasi tersebut termasuk competing demands karena sama-sama menggagalkan jadwal olahraga yang direncanakan',
      'Situasi A adalah competing demand dengan kontrol rendah, sedangkan situasi B adalah competing preference dengan kontrol tinggi',
      'Situasi A adalah situational influence positif, sedangkan situasi B adalah prior related behavior yang bersifat adaptif'
    ],
    correct: 3,
    explanation: 'Pender membedakan keduanya berdasarkan tingkat kontrol individu: Immediate Competing Demands adalah perilaku alternatif di mana individu memiliki kontrol rendah karena tuntutan mendesak/tanggung jawab (anak demam tinggi). Immediate Competing Preferences adalah perilaku alternatif dengan kontrol tinggi yang dipilih sendiri demi kesenangan sesaat (nonton TV daripada lari).'
  },
  {
    id: 31,
    materiTag: 'BAB 12 · TM 13 · Nola J. Pender',
    materiSub: 'Perceived Self-Efficacy vs Activity-Related Affect',
    text: 'Seorang pekerja kantoran menyatakan bahwa ia sangat yakin mampu menjalankan program jalan cepat 30 menit setiap pagi di sekitar rumahnya, namun ia mengaku selalu merasa bosan, tidak nyaman, dan kesal setiap kali berjalan sendirian di pagi hari sehingga programnya sering terhenti. Dua variabel kognisi spesifik-perilaku dalam model Pender yang masing-masing tampak tinggi dan rendah pada individu tersebut adalah...',
    options: [
      'Perceived self-efficacy tinggi, sedangkan activity-related affect terhadap jalan pagi bersifat negatif/rendah',
      'Activity-related affect tinggi, sedangkan perceived self-efficacy terhadap jalan pagi bersifat rendah',
      'Perceived benefits of action tinggi, sedangkan prior related behavior terhadap olahraga bersifat permanen',
      'Interpersonal influences tinggi, sedangkan commitment to a plan of action tidak pernah terbentuk sama sekali',
      'Situational influences positif, sedangkan perceived barriers to action berada pada tingkat yang sangat rendah'
    ],
    correct: 0,
    explanation: 'Perceived Self-Efficacy adalah penilaian keyakinan diri atas kemampuan mengeksekusi perilaku kesehatan tertentu (di sini tinggi: yakin mampu jalan cepat 30 menit). Activity-Related Affect adalah perasaan subjektif positif/negatif yang muncul sebelum, selama, dan sesudah aktivitas (di sini negatif: bosan dan kesal).'
  },
  {
    id: 32,
    materiTag: 'BAB 12 · TM 13 · Nola J. Pender',
    materiSub: 'Perbedaan Mendasar Health Promotion vs Health Protection',
    text: 'Sebuah puskesmas menyelenggarakan dua kegiatan berbeda: (1) kampanye rutin senam kebugaran dan pola makan seimbang untuk meningkatkan vitalitas dan aktualisasi potensi kesehatan warga tanpa menakut-nakuti penyakit tertentu, serta (2) kampanye menayangkan gambar komplikasi kaki diabetik berat agar warga takut terkena diabetes. Berdasarkan revisi Health Promotion Model Nola Pender, posisi teoretis yang paling tepat terhadap kedua kegiatan tersebut adalah...',
    options: [
      'Kegiatan 2 paling mencerminkan inti HPM karena rasa takut terhadap ancaman penyakit menjadi pendorong motivasi utama',
      'Kedua kegiatan tersebut identik dalam HPM karena sama-sama menggunakan ancaman penyakit untuk mengubah perilaku warga',
      'Kegiatan 1 merupakan pendekatan health protection klasik, sedangkan kegiatan 2 merupakan health promotion sejati HPM',
      'HPM meniadakan peran edukasi gizi pada kegiatan 1 karena fokus utamanya adalah pencegahan sekunder komplikasi kronis',
      'Kegiatan 1 selaras dengan HPM karena fokus peningkatan kesejahteraan, bukan motivasi berbasis ketakutan penyakit'
    ],
    correct: 4,
    explanation: 'Ciri khas Health Promotion Model (HPM) Pender adalah memisahkan promosi kesehatan (approach-oriented, meningkatkan well-being dan aktualisasi potensi kesehatan) dari perlindungan kesehatan berbasis ancaman/ketakutan penyakit (fear/threat). Pender secara eksplisit menghapus konsep "ancaman/ketakutan" dari HPM karena kurang efektif untuk motivasi jangka panjang terutama pada kelompok sehat/muda.'
  },
  {
    id: 33,
    materiTag: 'BAB 12 · TM 13 · Nola J. Pender',
    materiSub: 'Interpersonal Influences vs Situational Influences',
    text: 'Seorang mahasiswa ingin membiasakan diri makan sayur dan buah setiap hari. Setelah bergabung dengan komunitas lari kampus yang rutin berbagi bekal sehat (faktor X) dan pihak kantin kampus mulai menyediakan paket salad segar dengan harga terjangkau di pintu masuk utama (faktor Y), kebiasaannya menjadi konsisten. Klasifikasi faktor X dan Y dalam Health Promotion Model Pender adalah...',
    options: [
      'Faktor X adalah situational influence, sedangkan faktor Y adalah interpersonal influence',
      'Faktor X adalah interpersonal influence, sedangkan faktor Y adalah situational influence',
      'Faktor X adalah personal sociocultural factor, sedangkan faktor Y adalah competing preference',
      'Faktor X adalah prior related behavior, sedangkan faktor Y adalah perceived self-efficacy',
      'Kedua faktor tersebut merupakan personal psychological factors yang tidak dipengaruhi lingkungan kampus'
    ],
    correct: 1,
    explanation: 'Interpersonal Influences mencakup norma, dukungan sosial, dan modeling dari orang lain (keluarga, teman sebaya/komunitas, penyedia layanan). Situational Influences mencakup persepsi terhadap pilihan lingkungan, karakteristik estetika/aksesibilitas, dan ketersediaan fasilitas (kantin menyediakan salad terjangkau di lokasi strategis).'
  },
  {
    id: 34,
    materiTag: 'BAB 12 · TM 13 · Nola J. Pender',
    materiSub: 'Prior Related Behavior dalam Struktur HPM',
    text: 'Seorang perawat komunitas mengkaji riwayat kebiasaan olahraga seorang klien dewasa selama 5 tahun terakhir sebelum menyusun program aktivitas fisik baru. Menurut diagram struktur Health Promotion Model Pender, mengapa variabel Prior Related Behavior memiliki pengaruh sangat besar terhadap keberhasilan perilaku promosi kesehatan saat ini?',
    options: [
      'Karena perilaku masa lalu bekerja secara otomatis sebagai refleks biologis tanpa memengaruhi persepsi efikasi diri klien',
      'Karena perilaku masa lalu secara langsung menggantikan seluruh peran commitment to a plan of action pada masa kini',
      'Karena perilaku masa lalu berpengaruh langsung melalui kekuatan kebiasaan sekaligus tidak langsung lewat efikasi diri dan afek',
      'Karena perilaku masa lalu hanya memengaruhi variabel faktor biologis dan tidak berhubungan dengan hambatan yang dirasakan',
      'Karena perilaku masa lalu meniadakan dampak competing demands dan competing preferences ketika klien sedang sibuk bekerja'
    ],
    correct: 2,
    explanation: 'Dalam model HPM Pender, Prior Related Behavior memiliki dua jalur pengaruh sekaligus: (1) jalur langsung membentuk kebiasaan (habit strength) menuju perilaku kesehatan, dan (2) jalur tidak langsung dengan membentuk persepsi manfaat, hambatan, efikasi diri, dan afek terkait aktivitas.'
  },
  {
    id: 35,
    materiTag: 'BAB 12 · TM 13 · Nola J. Pender',
    materiSub: 'Commitment to a Plan of Action',
    text: 'Seorang klien telah memiliki keyakinan manfaat diet seimbang, efikasi diri tinggi, dan dukungan penuh dari pasangannya, namun setelah tiga minggu berat badannya belum berubah karena ia belum menentukan jadwal belanja bahan makanan, menu mingguan, dan strategi menghadapi undangan makan malam kantor. Elemen krusial sebelum terwujudnya Health-Promoting Behavior pada model Pender yang belum optimal pada klien tersebut adalah...',
    options: [
      'Commitment to a plan of action yang mencakup niat sekaligus strategi konkret pelaksanaan perilaku',
      'Personal biological factors yang menentukan kecepatan metabolisme basal individu secara genetik',
      'Perceived benefits of action yang menggambarkan ekspektasi hasil positif dari pola makan seimbang',
      'Prior related behavior yang mencerminkan frekuensi kegagalan diet pada pengalaman bertahun-tahun lalu',
      'Immediate competing demands yang muncul mendadak di luar kendali individu saat menghadiri acara kantor'
    ],
    correct: 0,
    explanation: 'Commitment to a Plan of Action dalam HPM terdiri dari dua bagian: (1) komitmen/niat menjalankan tindakan tertentu pada waktu/tempat spesifik, dan (2) identifikasi strategi definitif untuk memicu, melaksanakan, dan memperkuat perilaku tersebut (termasuk antisipasi hambatan).'
  },
  {
    id: 36,
    materiTag: 'BAB 12 · TM 13 · Nola J. Pender',
    materiSub: 'Tiga Kategori Personal Factors dalam HPM',
    text: 'Dalam pengkajian berbasis Health Promotion Model Nola Pender, perawat mencatat data usia, indeks massa tubuh, kapasitas aerobik, harga diri, motivasi diri, tingkat pendidikan, serta latar belakang etnis dan status sosial-ekonomi klien. Pengelompokan ketiga subkategori Personal Factors dalam HPM yang secara akurat menampung seluruh data tersebut adalah...',
    options: [
      'Faktor genetik, faktor interpersonal, dan faktor lingkungan fisik tempat tinggal klien dewasa',
      'Faktor fisiologis, faktor perkembangan siklus hidup, dan faktor spiritual religius klien harian',
      'Faktor biologis, faktor kognitif-perseptual, dan faktor pemicu stresor situasional klien klinik',
      'Faktor biologis, faktor psikologis, dan faktor sosiokultural pembentuk karakteristik individu',
      'Faktor internal, faktor eksternal, dan faktor residual yang memengaruhi tingkat adaptasi klien'
    ],
    correct: 3,
    explanation: 'Personal Factors dalam HPM Pender dikelompokkan menjadi 3 kategori: (1) Biological (usia, jenis kelamin, IMT, status pubertas/menopause, kapasitas aerobik, kekuatan), (2) Psychological (harga diri, motivasi diri, definisi kesehatan, status kesehatan persepsi), dan (3) Sociocultural (ras, etnis, akulturasi, pendidikan, status sosial-ekonomi).'
  },

  // =========================================================================
  // BAB 13 (TM 14) · HILDEGARD E. PEPLAU — INTERPERSONAL RELATIONS (37–43)
  // =========================================================================
  {
    id: 37,
    materiTag: 'BAB 13 · TM 14 · Hildegard E. Peplau',
    materiSub: 'Empat Fase Hubungan Perawat–Klien Peplau',
    text: 'Seorang pasien depresi berat yang awalnya curiga dan tertutup kini mulai aktif bertanya mengenai jadwal terapi kelompok, memanfaatkan waktu konseling untuk melatih teknik komunikasi asertif, dan mulai berinisiatif meminta umpan balik perawat demi merancang rutinitas harian mandiri menjelang kepulangan. Berdasarkan teori Hildegard Peplau, fase hubungan interpersonal yang sedang berlangsung pada kondisi tersebut adalah...',
    options: [
      'Orientation phase karena pasien baru mulai mengenali kebutuhan bantuan dan menguji tingkat kepercayaan terhadap perawat',
      'Identification phase karena pasien baru mulai merasakan ikatan awal serta menentukan tingkat ketergantungan pada perawat',
      'Resolution phase karena pasien telah memutus seluruh ikatan terapeutik dan menetapkan tujuan hidup di luar rumah sakit',
      'Pre-interaction phase karena perawat sedang mengevaluasi perasaan pribadi sebelum bertemu langsung dengan pasien di bangsal',
      'Exploitation phase karena pasien secara aktif memanfaatkan seluruh layanan dan sumber keperawatan untuk pertumbuhan diri'
    ],
    correct: 4,
    explanation: 'Pada fase Exploitation (Eksploitasi/Working), pasien mulai memanfaatkan secara maksimal seluruh layanan, informasi, dan sumber daya yang ditawarkan dalam hubungan perawat-klien untuk mencapai pemulihan dan kemandirian menjelang fase terminasi/resolusi.'
  },
  {
    id: 38,
    materiTag: 'BAB 13 · TM 14 · Hildegard E. Peplau',
    materiSub: 'Enam Peran Perawat Peplau: Surrogate vs Counselor',
    text: 'Seorang pasien muda rawat inap psikiatri tiba-tiba bersikap sangat manja sekaligus mudah tersinggung kepada perawat seniornya, lalu berkata, "Ibu persis seperti ibu saya di rumah yang selalu mengatur hidup saya!" Perawat tetap tenang, tidak bereaksi defensif, lalu membantu pasien membedakan sosok perawat dari figur ibunya serta mengeksplorasi perasaannya terhadap situasi saat ini. Dua peran Peplau yang secara tepat mencerminkan dinamika awal proyeksi pasien dan respon terapeutik perawat tersebut adalah...',
    options: [
      'Peran stranger pada proyeksi pasien, dilanjutkan peran resource person saat mengeksplorasi perasaan klien',
      'Peran surrogate pada proyeksi pasien, dilanjutkan peran counselor guna membantu memahami realitas emosi',
      'Peran leader pada proyeksi pasien, dilanjutkan peran teacher untuk mengoreksi persepsi pasien secara kognitif',
      'Peran technical expert pada proyeksi pasien, dilanjutkan peran stranger untuk menjaga jarak profesional yang kaku',
      'Peran counselor pada proyeksi pasien, dilanjutkan peran surrogate agar pasien merasa lebih aman seperti di rumah'
    ],
    correct: 1,
    explanation: 'Peran Surrogate muncul ketika pasien secara tidak sadar menempatkan perawat sebagai figur pengganti orang penting di masa lalu (ibu, ayah, saudara), dan tugas perawat adalah membantu pasien melihat perbedaan realitasnya. Peran Counselor (peran terpenting dalam keperawatan jiwa menurut Peplau) digunakan perawat untuk membantu pasien memahami dan mengintegrasikan pengalaman emosionalnya saat ini.'
  },
  {
    id: 39,
    materiTag: 'BAB 13 · TM 14 · Hildegard E. Peplau',
    materiSub: 'Empat Tingkat Kecemasan Peplau (Mild, Moderate, Severe, Panic)',
    text: 'Seorang pasien menjelang tindakan operasi jantung mengalami penyempitan lapang persepsi yang sangat drastis sehingga hanya terpaku pada satu detail suara monitor, gagal menangkap kalimat penjelasan panjang dari dokter, berbicara terputus-putus, serta mengeluh sakit kepala hebat dan mual, namun masih mampu mengikuti instruksi singkat satu langkah seperti "tarik napas perlahan sekarang". Tingkat kecemasan Peplau yang dialami pasien tersebut adalah...',
    options: [
      'Mild anxiety karena peningkatan kewaspadaan sensori masih membantu pasien menyelesaikan masalah secara mandiri penuh',
      'Moderate anxiety karena lapang persepsi pasien baru sedikit menyempit dan masih mampu fokus pada arahan cukup kompleks',
      'Severe anxiety karena lapang persepsi menyempit tajam pada satu detail, namun masih merespons arahan sederhana',
      'Panic anxiety karena pasien mengalami disorganisasi kepribadian total dan tidak lagi mampu mengikuti instruksi apa pun',
      'Residual anxiety karena rasa cemas berasal dari pengalaman bawah sadar yang tidak menimbulkan keluhan somatik akut'
    ],
    correct: 2,
    explanation: 'Pada Severe Anxiety (kecemasan berat), lapang persepsi sangat menyempit hingga individu hanya fokus pada detail spesifik/terpecah, muncul gejala somatik nyata (mual, pusing, gemetar), dan tidak bisa menyelesaikan masalah sendiri tetapi MASIH dapat merespons instruksi singkat/sederhana. Jika sudah tidak bisa mengikuti arahan apa pun dan disorganisasi total, barulah masuk Panic.'
  },
  {
    id: 40,
    materiTag: 'BAB 13 · TM 14 · Hildegard E. Peplau',
    materiSub: 'Tiga Pola Respons pada Fase Identification',
    text: 'Setelah melewati fase orientasi, tiga pasien berbeda menunjukkan respons yang berlainan saat memasuki fase identifikasi bersama perawatnya: Pasien 1 berpartisipasi aktif dan sejajar, Pasien 2 bersikap menjaga jarak dan menolak keterlibatan emosional, sementara Pasien 3 menunjukkan ketergantungan penuh dan pasif menyerahkan semua keputusan kepada perawat. Menurut teori Peplau, variasi respons pada fase identifikasi tersebut menunjukkan bahwa...',
    options: [
      'Pasien dapat merespons secara partisipatif, terisolasi mandiri, atau dependen pasif sesuai persepsinya',
      'Hanya Pasien 1 yang benar-benar berada pada fase identifikasi, sedangkan Pasien 2 dan 3 mengalami kegagalan fase resolusi',
      'Ketiga pasien masih terjebak pada fase orientasi awal karena belum terjadi kesamaan perilaku dependen yang seragam',
      'Perawat harus langsung mengakhiri kontrak terapeutik pada Pasien 2 dan 3 sebelum memasuki tahap eksploitasi layanan',
      'Pasien 3 menunjukkan respons paling ideal pada fase identifikasi karena menandakan kepercayaan penuh terhadap peran leader'
    ],
    correct: 0,
    explanation: 'Peplau menjelaskan bahwa pada Fase Identification, pasien mulai merespons secara selektif terhadap orang yang dirasa dapat membantunya melalui 3 kemungkinan pola: (1) berpartisipasi interdependen/aktif bersama perawat, (2) mandiri dan terisolasi dari perawat, atau (3) pasif/tidak berdaya dan bergantung pada perawat.'
  },
  {
    id: 41,
    materiTag: 'BAB 13 · TM 14 · Hildegard E. Peplau',
    materiSub: 'Peran Resource Person vs Peran Teacher dalam Peplau',
    text: 'Seorang pasien pasca-diagnosis hipertensi mengajukan pertanyaan spesifik, "Berapa ambang batas normal tekanan darah saya dan jam berapa jadwal kontrol poliklinik jantung?" Lalu pada pertemuan berikutnya, perawat merancang sesi latihan terstruktur berdasarkan pengalaman pola makan pasien sehari-hari agar ia mampu menyusun sendiri menu rendah garam. Perbedaan peran Peplau yang dijalankan perawat pada dua momen tersebut adalah...',
    options: [
      'Momen pertama adalah peran teacher yang melatih keterampilan, sedangkan momen kedua adalah peran surrogate',
      'Momen pertama adalah peran counselor, sedangkan momen kedua adalah peran resource person untuk pemecahan masalah',
      'Momen pertama adalah peran stranger, sedangkan momen kedua adalah peran leader dalam proses pengambilan keputusan',
      'Momen pertama peran resource person pemberi fakta spesifik, sedangkan momen kedua peran teacher berbasis pengalaman',
      'Kedua momen tersebut sepenuhnya merupakan peran technical expert karena berkaitan langsung dengan manajemen medis'
    ],
    correct: 3,
    explanation: 'Resource Person berperan memberikan jawaban informasi faktual/spesifik atas pertanyaan klien (jadwal, prosedur, nilai rujukan). Teacher (pendidik) melampaui pemberian fakta semata: menggabungkan pengetahuan dan pengalaman klien untuk memfasilitasi pembelajaran aktif yang menghasilkan perubahan keterampilan.'
  },
  {
    id: 42,
    materiTag: 'BAB 13 · TM 14 · Hildegard E. Peplau',
    materiSub: 'Fase Resolution (Terminasi) & Risiko Ketergantungan Psikologis',
    text: 'Seorang pasien yang telah pulih secara klinis dan siap dipulangkan tiba-tiba kembali mengeluhkan insomnia ringan dan meminta perpanjangan rawat inap agar tetap bisa berbicara dengan perawatnya setiap sore. Dari sudut pandang teori Peplau mengenai fase Resolution (terminasi), makna fenomena tersebut serta langkah terapeutik yang paling tepat adalah...',
    options: [
      'Menandakan kegagalan terapi farmakologis sehingga seluruh proses harus dikembalikan ke fase orientasi dari awal',
      'Menandakan perlunya perawat mempertahankan kontak pribadi di luar rumah sakit agar ikatan emosional tetap terjaga',
      'Menandakan pasien mengalami kecemasan panik sehingga perawat perlu membatalkan rencana pemulangan tanpa diskusi',
      'Menandakan fase eksploitasi belum selesai sehingga perawat sebaiknya mengambil alih kembali seluruh keputusan pasien',
      'Menandakan ikatan psikologis masih tertinggal sehingga perlu pelepasan bertahap menuju tujuan baru mandiri'
    ],
    correct: 4,
    explanation: 'Peplau mengingatkan bahwa meski gejala fisik sudah pulih, ikatan ketergantungan psikologis (psychological dependence) dapat tetap bertahan saat mendekati terminasi. Pada fase Resolution, perawat membantu pasien melepas ikatan ketergantungan secara bertahap dan mengalihkan energinya pada tujuan sosial baru yang mandiri.'
  },
  {
    id: 43,
    materiTag: 'BAB 13 · TM 14 · Hildegard E. Peplau',
    materiSub: 'Peran Stranger & Prinsip Penerimaan Tanpa Prasangka',
    text: 'Pada pertemuan pertama dengan pasien baru penderita HIV yang tampak defensif dan menunduk, perawat memperkenalkan diri secara jujur, mendengarkan tanpa menghakimi, dan memperlakukan pasien dengan kesopanan serta penghargaan yang setara sebagaimana mestinya seorang individu bermartabat. Menurut Hildegard Peplau, peran awal yang sedang diwujudkan perawat tersebut adalah...',
    options: [
      'Peran surrogate karena perawat menggantikan figur keluarga yang mungkin menjauhi pasien akibat stigma',
      'Peran stranger karena perawat menerima klien secara objektif tanpa prasangka sebagai dasar kepercayaan awal',
      'Peran counselor karena perawat langsung menganalisis konflik psikodinamik bawah sadar pada pertemuan pertama',
      'Peran leader karena perawat mengambil kendali penuh atas arah percakapan agar pasien merasa dilindungi',
      'Peran resource person karena perawat memulai pertemuan dengan menyampaikan seluruh protokol terapi antiretroviral'
    ],
    correct: 1,
    explanation: 'Peran Stranger (orang asing) terjadi pada awal fase orientasi: perawat dan klien bertemu sebagai dua orang asing. Perawat wajib menerima klien sebagaimana adanya secara objektif, hormat, dan bebas prasangka (non-judgmental) hingga klien membuktikan kemampuannya dan kepercayaan mulai terbangun.'
  },

  // =========================================================================
  // BAB 14 (TM 15) · KONSEP & PENDEKATAN SISTEM (44–50)
  // =========================================================================
  {
    id: 44,
    materiTag: 'BAB 14 · TM 15 · Konsep & Pendekatan Sistem',
    materiSub: 'Input, Throughput (Process), Output, dan Feedback Loop',
    text: 'Sebuah rumah sakit pendidikan mengevaluasi program pencegahan infeksi saluran kemih terkait kateter (CAUTI). Data awal meliputi jumlah perawat terlatih, ketersediaan set kateter steril, dan SPO (unsur 1); pelaksanaan pemasangan aseptik serta perawatan harian kateter di bangsal (unsur 2); penurunan angka kejadian CAUTI sebesar 45% (unsur 3); serta laporan audit bulanan yang digunakan merevisi pelatihan perawat baru (unsur 4). Pemetaan unsur pendekatan sistem yang paling akurat adalah...',
    options: [
      'Unsur 1 throughput, unsur 2 input, unsur 3 feedback, dan unsur 4 output klinis',
      'Unsur 1 input, unsur 2 output, unsur 3 throughput, dan unsur 4 boundary sistem',
      'Unsur 1 input, unsur 2 throughput, unsur 3 output, dan unsur 4 feedback',
      'Unsur 1 suprasystem, unsur 2 subsystem, unsur 3 entropy, dan unsur 4 equifinality',
      'Unsur 1 input, unsur 2 feedback, unsur 3 throughput, dan unsur 4 output mutu'
    ],
    correct: 2,
    explanation: 'Dalam Teori Sistem Umum (General Systems Theory): Input adalah sumber daya/informasi yang masuk (SDM, alat, SPO); Throughput/Process adalah transformasi/aktivitas operasional (pemasangan & perawatan aseptik); Output adalah hasil/luaran (penurunan CAUTI 45%); dan Feedback adalah informasi hasil yang dikembalikan ke sistem untuk evaluasi serta koreksi (audit bulanan untuk revisi pelatihan).'
  },
  {
    id: 45,
    materiTag: 'BAB 14 · TM 15 · Konsep & Pendekatan Sistem',
    materiSub: 'Negative Feedback vs Positive Feedback dalam Sistem',
    text: 'Pada sistem fisiologis tubuh manusia, kenaikan suhu inti tubuh memicu vasodilatasi perifer dan keringat agar suhu kembali turun ke kisaran normal 36,5–37,2°C (mekanisme A). Sebaliknya, pada proses persalinan normal, peregangan serviks merangsang pelepasan oksitosin yang semakin memperkuat kontraksi uterus hingga bayi lahir (mekanisme B). Klasifikasi kedua jenis umpan balik dalam teori sistem tersebut adalah...',
    options: [
      'Mekanisme A adalah negative feedback penjaga homeostasis, sedangkan mekanisme B adalah positive feedback penguat perubahan',
      'Mekanisme A adalah positive feedback karena berdampak menguntungkan bagi tubuh, sedangkan mekanisme B adalah negative feedback',
      'Mekanisme A adalah closed-system entropy yang menahan panas, sedangkan mekanisme B adalah open-system negentropy tubuh',
      'Mekanisme A adalah positive feedback yang mengembalikan keseimbangan, sedangkan mekanisme B adalah negative feedback cepat',
      'Kedua mekanisme tersebut merupakan negative feedback karena keduanya berakhir pada kondisi fisiologis yang aman bagi pasien'
    ],
    correct: 0,
    explanation: 'Jangan terjebak arti kata "positif/negatif" secara moral! Dalam teori sistem: Negative Feedback menghambat penyimpangan untuk mempertahankan keseimbangan/stabilitas (termoregulasi). Positive Feedback justru memperkuat/memperbesar arah perubahan menjauhi kondisi awal sampai tercapai titik akhir baru (kontraksi oksitosin saat persalinan, atau pembekuan darah).'
  },
  {
    id: 46,
    materiTag: 'BAB 14 · TM 15 · Konsep & Pendekatan Sistem',
    materiSub: 'Prinsip Equifinality dalam Sistem Terbuka',
    text: 'Dua puskesmas di kabupaten berbeda sama-sama berhasil mencapai target cakupan imunisasi dasar lengkap di atas 95%. Puskesmas pertama mencapainya melalui layanan posyandu keliling berbasis kader desa, sedangkan puskesmas kedua mencapainya melalui integrasi sistem pengingat pesan singkat dan layanan sore di klinik utama. Dalam General Systems Theory von Bertalanffy, prinsip sistem terbuka yang tergambar dari keberhasilan dua jalur berbeda tersebut adalah...',
    options: [
      'Entropy karena kedua puskesmas menggunakan energi operasional yang berbeda dalam mencapai layanan masyarakat',
      'Homeostasis statis karena kedua puskesmas mempertahankan prosedur kerja yang identik dari tahun ke tahun',
      'Closed boundary rigidity karena setiap puskesmas membatasi pertukaran informasi dengan lingkungan luarnya',
      'Equifinality karena tujuan akhir yang sama dapat dicapai melalui kondisi awal dan jalur proses yang berbeda',
      'Linear causality karena satu masukan tunggal selalu menghasilkan satu keluaran yang seragam di semua tempat'
    ],
    correct: 3,
    explanation: 'Equifinality adalah karakteristik khas sistem terbuka (open systems) menurut Ludwig von Bertalanffy: suatu keadaan akhir atau tujuan yang sama dapat dicapai dari titik awal yang berbeda dan melalui berbagai cara/jalur proses yang berlainan.'
  },
  {
    id: 47,
    materiTag: 'BAB 14 · TM 15 · Konsep & Pendekatan Sistem',
    materiSub: 'Entropy vs Negentropy (Negative Entropy)',
    text: 'Sebuah unit gawat darurat tidak pernah melakukan pembaruan protokol klinis, menolak masukan dari hasil audit insiden keselamatan pasien, dan membiarkan komunikasi antar-shift terputus selama dua tahun sehingga terjadi penurunan mutu layanan dan kekacauan alur triase. Dalam konsep teori sistem, kecenderungan sistem yang terisolasi menuju disorganisasi dan hilangnya energi fungsional tersebut disebut...',
    options: [
      'Negentropy karena unit tetap bertahan dengan sumber daya internal tanpa memasukkan informasi eksternal baru',
      'Synergy karena setiap elemen unit bekerja secara terpisah menghasilkan luaran yang lebih besar daripada jumlah bagiannya',
      'Equifinality karena kekacauan triase dapat terjadi akibat berbagai variabel masukan yang berbeda-beda',
      'Dynamic equilibrium karena sistem berhasil menjaga kestabilan lama dengan menolak perubahan dari lingkungan',
      'Entropy karena minimnya pertukaran energi dan informasi mendorong sistem menuju disorganisasi dan kemunduran'
    ],
    correct: 4,
    explanation: 'Entropy adalah kecenderungan alami suatu sistem (terutama sistem tertutup atau yang menutup diri dari feedback/energi) menuju kekacauan, keausan, disorganisasi, dan akhirnya mati. Sebaliknya, Negentropy (negative entropy) adalah kemampuan sistem terbuka mengimpor energi/informasi baru untuk bertahan, bertumbuh, dan meningkatkan keteraturan.'
  },
  {
    id: 48,
    materiTag: 'BAB 14 · TM 15 · Konsep & Pendekatan Sistem',
    materiSub: 'Hierarki Sistem: Subsystem, Focal System, dan Suprasystem',
    text: 'Seorang manajer keperawatan sedang menganalisis kinerja Ruang Rawat Inap Penyakit Dalam (fokus analisis utama). Di dalamnya terdapat tim perawat shift, unit farmasi ruangan, dan sistem dokumentasi rekam medis elektronik, sementara di atasnya ruang tersebut berada di bawah naungan manajemen rumah sakit dan regulasi Kementerian Kesehatan. Pemetaan hierarki sistem yang paling tepat pada analisis tersebut adalah...',
    options: [
      'Tim perawat adalah suprasystem, ruang rawat inap adalah subsystem, dan rumah sakit adalah focal system utama',
      'Tim perawat sebagai subsystem, ruang rawat inap sebagai focal system, dan rumah sakit sebagai suprasystem',
      'Rumah sakit adalah subsystem, tim perawat adalah focal system, dan ruang rawat inap adalah boundary system',
      'Dokumentasi elektronik adalah suprasystem, ruang rawat inap adalah input, dan regulasi adalah throughput',
      'Tim perawat dan rumah sakit keduanya adalah suprasystem yang bekerja terpisah di luar batas ruang rawat inap'
    ],
    correct: 1,
    explanation: 'Dalam hierarki sistem: Focal System adalah unit yang menjadi pusat analisis (Ruang Rawat Inap); Subsystem adalah komponen-komponen internal penyusunnya (tim perawat shift, dokumentasi, farmasi ruangan); Suprasystem adalah sistem yang lebih besar yang melingkupi dan memengaruhi focal system (rumah sakit, Kemenkes).'
  },
  {
    id: 49,
    materiTag: 'BAB 14 · TM 15 · Konsep & Pendekatan Sistem',
    materiSub: 'Konsep Boundary (Batas Sistem) & Permeabilitas Selektif',
    text: 'Sebuah keluarga dengan seorang anak penderita leukemia bersikap sangat terbuka terhadap informasi medis dari dokter dan perawat onkologi serta dukungan kerabat dekat, namun secara tegas menyaring saran pengobatan alternatif yang tidak terbukti aman serta membatasi kunjungan tamu yang sedang sakit flu. Dalam perspektif teori sistem terbuka, karakter batas (boundary) keluarga tersebut paling tepat dijelaskan sebagai...',
    options: [
      'Rigid closed boundary karena keluarga membatasi interaksi dengan sejumlah tamu dan informasi dari luar rumah',
      'Diffuse unstructured boundary karena seluruh informasi dari lingkungan luar dapat masuk tanpa penyaringan apa pun',
      'Semi-permeable boundary karena keluarga mengatur secara selektif aliran informasi dan interaksi demi keamanan sistem',
      'Entropic boundary karena pembatasan kunjungan tamu akan memutus pertukaran energi vital yang dibutuhkan anak',
      'Non-existent boundary karena keputusan keluarga sepenuhnya dikendalikan oleh suprasystem rumah sakit rujukan'
    ],
    correct: 2,
    explanation: 'Sistem terbuka yang sehat memiliki batas (boundary) yang bersifat semi-permeable (semipermeabel/selektif): cukup terbuka untuk menerima input yang bermanfaat (informasi medis, dukungan sosial) sekaligus cukup selektif untuk menyaring input yang membahayakan keutuhan sistem (penularan infeksi, terapi tidak aman).'
  },
  {
    id: 50,
    materiTag: 'BAB 14 · TM 15 · Konsep & Pendekatan Sistem',
    materiSub: 'Sifat Holisme & Interdependensi dalam Pendekatan Sistem',
    text: 'Ketika kebijakan pengurangan jumlah perawat jaga malam diterapkan di ruang ICU untuk menghemat anggaran, dampaknya tidak hanya berupa kelelahan perawat, melainkan juga meningkatnya kejadian kesalahan pemberian obat, lambatnya respons alarm ventilator, menurunnya kepuasan keluarga, dan memanjangnya lama rawat pasien. Prinsip dasar General Systems Theory yang paling tepat menjelaskan fenomena berantai tersebut adalah...',
    options: [
      'Prinsip reduksionisme mekanistik karena setiap komponen pelayanan ICU dapat diperbaiki secara terpisah satu per satu',
      'Prinsip sistem tertutup karena perubahan kebijakan anggaran tidak dipengaruhi oleh beban kerja maupun kondisi pasien',
      'Prinsip linear independence karena luaran keselamatan pasien berdiri sendiri dan tidak terkait dengan kondisi subsistem SDM',
      'Prinsip holisme dan interdependensi karena perubahan pada satu subsistem memengaruhi subsistem lain dan keseluruhan sistem',
      'Prinsip equifinality negatif karena pengurangan tenaga selalu menghasilkan tingkat efisiensi mutu yang identik di setiap ruang'
    ],
    correct: 3,
    explanation: 'Prinsip utama General Systems Theory adalah Holisme ("keseluruhan lebih besar daripada sekadar penjumlahan bagian-bagiannya") dan Interdependensi/Wholeness: seluruh subsistem saling terhubung sehingga perubahan pada satu subsistem (rasio perawat) akan merambat dan memengaruhi subsistem lainnya serta kinerja sistem secara keseluruhan.'
  }
];
