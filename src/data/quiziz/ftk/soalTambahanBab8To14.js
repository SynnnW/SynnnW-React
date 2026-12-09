// src/data/quiziz/ftk/soalTambahanBab8To14.js
// 105 Soal Tambahan Lengkap Buku Teori Keperawatan BAB 8–14 (TM 9–15, karena TM 8 = UTS).
// Mencakup:
// - Biografi tokoh, tahun lahir, pendidikan, karya/buku utama, dan instrumen ("Latar Belakang Kehidupan & Prestasi")
// - Sumber teoritis dalam pengembangan teori ("Sumber Teoretis")
// - Asumsi utama, sub-konsep spesifik, matriks taksonomi, peran perawat, dan mekanisme koping kelompok
// - Aplikasi klinis, agronursing, telehealth/digitalisasi, kritik teori, dan latihan soal buku BAB 8–14
// Format identik dengan bankSoal.js: { id, text, options (5 opsi), correct (0..4), answerText, explanation, chapter, tm, pack, type }

export const tambahanQuestionsByChapter = {
  "BAB 8": [
    {
      "id": 621,
      "text": "Dorothea E. Orem lahir di Baltimore pada tahun 1914, menempuh pendidikan diploma keperawatan di Providence Hospital (1934), serta meraih gelar S.N.Ed dan M.S.N.Ed di Catholic University of America. Pertanyaan reflektif utama yang memicu pengembangan teorinya ketika ia mengerjakan proyek pelatihan perawat di Indiana State Board of Health adalah...",
      "options": [
        "Apa kondisi pokok yang menentukan kapan bantuan keperawatan profesional dibutuhkan oleh manusia?",
        "Bagaimana cara mengklasifikasikan mikroorganisme penyebab infeksi nosokomial di ruang bedah?",
        "Mengapa rumah sakit harus menutup seluruh interaksi keluarga selama pasien dirawat di ruang akut?",
        "Bagaimana menggantikan seluruh peran dokter dengan algoritma komputerisasi di klinik primer?",
        "Mengapa hanya pasien dengan penyakit infeksi akut yang berhak mendapatkan edukasi kesehatan?"
      ],
      "correct": 0,
      "answerText": "Apa kondisi pokok yang menentukan kapan bantuan keperawatan profesional dibutuhkan oleh manusia?",
      "explanation": "Dalam latar belakang kehidupan dan prestasinya (BAB 8 / TM 9), Orem merumuskan gagasannya saat proyek Indiana State Board of Health untuk menjawab pertanyaan mendasar tentang pokok bahasan utama keperawatan dan kapan bantuan keperawatan profesional diperlukan, yakni saat terjadi defisit perawatan diri.",
      "chapter": "BAB 8",
      "tm": 9,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 622,
      "text": "Karya monumental Dorothea E. Orem yang pertama kali diterbitkan untuk memaparkan struktur Self-Care Deficit Nursing Theory secara sistematis kepada komunitas keperawatan berjudul...",
      "options": [
        "Interpersonal Relations in Nursing",
        "Nursing: Concepts of Practice",
        "Health Promotion in Nursing Practice",
        "Notes on Nursing: What It Is, and What It Is Not",
        "Adaptation-Level Theory in Clinical Systems"
      ],
      "correct": 1,
      "answerText": "Nursing: Concepts of Practice",
      "explanation": "Buku BAB 8 menjelaskan bahwa karya Orem berkembang melalui beberapa tahap dan diterbitkan dalam buku 'Nursing: Concepts of Practice' yang memuat Self-Care Deficit Nursing Theory.",
      "chapter": "BAB 8",
      "tm": 9,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 623,
      "text": "Dalam subbab Sumber Teoretis pengembangan teori Orem, manusia dipandang memiliki sifat dasar terkait tindakan perawatan diri, yaitu...",
      "options": [
        "Makhluk pasif yang hanya bergerak apabila diperintah oleh otoritas medis",
        "Sistem tertutup yang tidak dipengaruhi oleh perubahan usia, budaya, maupun sumber daya",
        "Agen yang mampu belajar, memilih, dan bertindak secara sengaja untuk merawat diri meskipun kemampuannya dapat berubah",
        "Organisme biologis yang kebutuhannya hanya terbatas pada refleks saraf otonom tanpa proses belajar",
        "Individu yang selalu memiliki kemampuan perawatan diri penuh sejak lahir hingga akhir hayat"
      ],
      "correct": 2,
      "answerText": "Agen yang mampu belajar, memilih, dan bertindak secara sengaja untuk merawat diri meskipun kemampuannya dapat berubah",
      "explanation": "Orem menggunakan pemikiran tentang tindakan manusia (human action), kebutuhan, perkembangan, dan tanggung jawab. Manusia dipandang sebagai agen yang mampu belajar, memilih, dan bertindak, namun kemampuan (agency) tersebut tidak selalu penuh dan dapat berubah.",
      "chapter": "BAB 8",
      "tm": 9,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 624,
      "text": "[Kasus] Seorang perawat puskesmas menyusun instrumen pengkajian berdasarkan delapan (8) Universal Self-Care Requisites dari Orem. Selain pemenuhan udara, air, makanan, proses eliminasi, serta keseimbangan aktivitas dan istirahat, tiga komponen universal lainnya yang wajib masuk dalam pengkajian tersebut adalah...",
      "options": [
        "Penggunaan ventilator mekanik, terapi dialisis rutin, dan rekonstruksi bedah plastik",
        "Penetapan kontrak telehealth, identifikasi proyeksi surrogate, dan resolusi hubungan",
        "Aktivasi mekanisme koping regulator, pengukuran stimulus residual, dan penguatan stabilizer",
        "Keseimbangan antara kesendirian dan interaksi sosial, pencegahan bahaya bagi kehidupan/kesejahteraan, serta promosi fungsi dan perkembangan normal",
        "Perhitungan skor General Comfort Questionnaire, intervensi comfort food for the soul, dan integritas institusi"
      ],
      "correct": 3,
      "answerText": "Keseimbangan antara kesendirian dan interaksi sosial, pencegahan bahaya bagi kehidupan/kesejahteraan, serta promosi fungsi dan perkembangan normal",
      "explanation": "Delapan Universal Self-Care Requisites Orem meliputi: (1) udara, (2) air, (3) makanan, (4) eliminasi, (5) keseimbangan aktivitas dan istirahat, (6) keseimbangan kesendirian (solitude) dan interaksi sosial, (7) pencegahan bahaya terhadap kehidupan, fungsi, dan kesejahteraan, serta (8) promosi fungsi dan perkembangan normal (normalcy).",
      "chapter": "BAB 8",
      "tm": 9,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 625,
      "text": "[Kasus] Seorang wanita muda mengalami perubahan peran besar ketika menjadi ibu baru sekaligus harus menyesuaikan diri dengan kepindahan tempat tinggal jauh dari keluarga besarnya. Dalam kerangka Orem, kebutuhan untuk menciptakan kondisi yang mendukung tahap tumbuh-kembang baru dan mengatasi dampak peristiwa hidup tersebut termasuk dalam...",
      "options": [
        "Universal self-care requisites semata",
        "Health deviation self-care requisites",
        "Wholly compensatory nursing system",
        "Flexible line of defense",
        "Developmental self-care requisites"
      ],
      "correct": 4,
      "answerText": "Developmental self-care requisites",
      "explanation": "Developmental self-care requisites berkaitan dengan proses tumbuh-kembang manusia, perubahan peran baru, atau peristiwa hidup (seperti kehamilan, menjadi orang tua, kehilangan, atau penuaan) serta upaya mencegah/mengatasi kondisi yang menghambat perkembangan.",
      "chapter": "BAB 8",
      "tm": 9,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 626,
      "text": "[Kasus] Seorang pasien diabetes melitus tipe 2 harus melakukan pemeriksaan glukosa darah mandiri, mengenali gejala hipoglikemia, merawat luka kaki secara aseptik, dan menyesuaikan dosis obat bersama tim kesehatan. Menurut buku BAB 8, rangkaian tuntutan tindakan yang muncul akibat penyakit dan pengobatannya ini diklasifikasikan sebagai...",
      "options": [
        "Health deviation self-care requisites (kebutuhan perawatan diri akibat penyimpangan kesehatan)",
        "Universal self-care requisites murni pada individu sehat",
        "Stimulus residual yang belum dapat dibuktikan pengaruhnya",
        "Competing preferences yang dapat dikendalikan sepenuhnya",
        "Peran stranger dalam fase orientasi awal"
      ],
      "correct": 0,
      "answerText": "Health deviation self-care requisites (kebutuhan perawatan diri akibat penyimpangan kesehatan)",
      "explanation": "Kebutuhan perawatan diri akibat penyimpangan kesehatan (health deviation self-care requisites) muncul karena adanya penyakit, cedera, disabilitas, prosedur diagnostik, maupun terapi medis beserta konsekuensinya yang harus dikelola pasien.",
      "chapter": "BAB 8",
      "tm": 9,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 627,
      "text": "[Kasus] Ketika mengkaji pasien hipertensi di desa pertanian, perawat mencatat usia pasien (64 tahun), jenis kelamin, tingkat literasi budaya setempat, jarak puskesmas, dukungan keluarga, pola kerja di sawah, serta keterbatasan biaya transportasi. Dalam teori Orem, kesepuluh faktor yang memodifikasi besarnya therapeutic self-care demand maupun kuatnya self-care agency tersebut dinamakan...",
      "options": [
        "Lines of resistance",
        "Basic conditioning factors",
        "Taxonomic structure of comfort",
        "Mechanisms of cognator and regulator",
        "Four interpersonal phases"
      ],
      "correct": 1,
      "answerText": "Basic conditioning factors",
      "explanation": "Basic conditioning factors (10 faktor pengondisi dasar) memengaruhi baik self-care agency maupun therapeutic self-care demand, meliputi: usia, jenis kelamin, tahap perkembangan, kondisi kesehatan, orientasi sosiokultural, sistem pelayanan kesehatan, sistem keluarga, pola hidup, lingkungan, dan ketersediaan sumber daya.",
      "chapter": "BAB 8",
      "tm": 9,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 628,
      "text": "[Kasus] Seorang anak berusia 4 tahun dengan penyakit jantung bawaan dirawat di rumah oleh ibunya. Ibu tersebut tampak sangat kelelahan, kurang tidur, dan bingung menghitung takaran obat cair anaknya. Berdasarkan konsep Dependent-Care Agent dalam buku BAB 8, fokus tindakan keperawatan yang paling tepat adalah...",
      "options": [
        "Menyalahkan ibu karena dianggap gagal menjalankan kewajiban orang tua",
        "Memisahkan anak dari ibunya secara permanen tanpa memberikan edukasi keluarga",
        "Memperkuat kemampuan perawatan ibu sebagai agen dependen sekaligus melindungi kesehatan dan kesejahteraan ibu",
        "Membiarkan ibu mencari informasi sendiri dari internet karena anak bukan tanggung jawab perawat komunitas",
        "Menghentikan seluruh pengobatan anak agar beban perawatan di rumah berkurang"
      ],
      "correct": 2,
      "answerText": "Memperkuat kemampuan perawatan ibu sebagai agen dependen sekaligus melindungi kesehatan dan kesejahteraan ibu",
      "explanation": "Agen dependen (dependent-care agent) adalah orang yang merawat individu lain yang belum mampu merawat dirinya sendiri, seperti orang tua yang merawat anak atau keluarga yang merawat lansia. Keperawatan bertugas memperkuat kemampuan agen dependen sekaligus melindungi kesejahteraannya dari kelelahan (dependent-care deficit).",
      "chapter": "BAB 8",
      "tm": 9,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 629,
      "text": "[Kasus] Pasien cedera kepala berat berada dalam kondisi koma di ruang ICU sehingga seluruh pemenuhan oksigenasi, nutrisi enteral, kebersihan diri, dan pencegahan luka tekan diambil alih oleh perawat. Meskipun menggunakan sistem kompensasi total (wholly compensatory), buku BAB 8 menegaskan bahwa perawat tetap wajib...",
      "options": [
        "Menganggap pasien sebagai objek biologis pasif yang tidak memerlukan komunikasi verbal",
        "Menolak kehadiran keluarga dan menghentikan seluruh stimulasi sensorik sampai pasien pulang",
        "Menunggu pasien sadar penuh sebelum melakukan tindakan pencegahan kontraktur dan luka tekan",
        "Menjaga komunikasi yang menghormati martabat pasien serta menstimulasi kemampuan fisiologis/respons yang tersisa",
        "Menyerahkan seluruh tindakan perawatan intensif kepada keluarga tanpa pengawasan profesional"
      ],
      "correct": 3,
      "answerText": "Menjaga komunikasi yang menghormati martabat pasien serta menstimulasi kemampuan fisiologis/respons yang tersisa",
      "explanation": "Pada sistem kompensasi total, perawat mengambil alih tindakan perawatan penting yang tidak mampu dilakukan pasien, tetapi tetap wajib menjaga komunikasi terapeutik, martabat manusiawi, dan menstimulasi kemampuan yang masih tersisa.",
      "chapter": "BAB 8",
      "tm": 9,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 630,
      "text": "[Kasus] Hari kedua pascaoperasi laparotomi, pasien sudah mampu menyikat gigi, makan dalam posisi duduk, dan menggerakkan ekstremitas di tempat tidur, tetapi masih memerlukan bantuan perawat untuk perawatan luka operasi, mobilisasi berdiri pertama kali, serta pemantauan nyeri. Sistem keperawatan Orem yang sedang diterapkan adalah...",
      "options": [
        "Wholly compensatory system (kompensasi total)",
        "Supportive-educative system murni tanpa bantuan fisik",
        "Unassisted self-care system",
        "Reconstitution tertiary system",
        "Partly compensatory system (kompensasi parsial)"
      ],
      "correct": 4,
      "answerText": "Partly compensatory system (kompensasi parsial)",
      "explanation": "Sistem kompensasi parsial (partly compensatory) digunakan ketika pasien dan perawat berbagi tindakan perawatan diri. Pembagian tugas disesuaikan dengan kemampuan pasien, tingkat risiko klinis, dan tujuan pemulihan pascaoperasi atau rehabilitasi.",
      "chapter": "BAB 8",
      "tm": 9,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 631,
      "text": "[Kasus] Seorang pasien diabetes melitus telah memahami informasi dasar tentang insulin dari brosur, tetapi sering lupa urutan rotasi lokasi suntikan dan merasa cemas setiap kali jarum akan disuntikkan. Berdasarkan aplikasi teori Orem pada buku BAB 8, intervensi suportif-edukatif yang paling tepat dilakukan perawat adalah...",
      "options": [
        "Melatih keterampilan secara langsung, menerapkan metode teach-back, menyusun tujuan kecil bertahap, dan memecahkan hambatan nyata bersama pasien",
        "Memberikan tumpukan brosur tambahan tanpa melakukan demonstrasi maupun evaluasi keterampilan",
        "Mengambil alih penyuntikan insulin seumur hidup di rumah sakit meskipun fungsi motorik dan kognitif pasien baik",
        "Menyalahkan pasien sebagai tidak patuh dan mengancam akan menghentikan layanan kontrol",
        "Meminta pasien menggunakan aplikasi berbahasa asing yang rumit tanpa menilai literasi digitalnya"
      ],
      "correct": 0,
      "answerText": "Melatih keterampilan secara langsung, menerapkan metode teach-back, menyusun tujuan kecil bertahap, dan memecahkan hambatan nyata bersama pasien",
      "explanation": "Buku BAB 8 menegaskan bahwa intervensi Orem tidak berhenti pada pemberian informasi. Perawat melatih keterampilan, menggunakan teach-back, menyusun tujuan kecil, memecahkan hambatan (biaya, literasi, depresi, kebiasaan kerja), dan menyesuaikan teknologi dengan literasi serta akses pasien.",
      "chapter": "BAB 8",
      "tm": 9,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 632,
      "text": "[Kasus] Dalam praktik agronursing, seorang petani dengan hipertensi dan diabetes mengeluh sering melewatkan jadwal obat siang hari karena harus bekerja di lahan yang panas sejak pagi, jauh dari rumah, dan takut obatnya rusak terkena basah atau lumpur. Penyesuaian asuhan keperawatan berbasis teori Orem yang paling realistis adalah...",
      "options": [
        "Memaksa petani berhenti bertani agar dapat minum obat di meja makan tepat pukul 12.00",
        "Menyesuaikan waktu pemberian obat dengan pola kerja petani, menyiapkan wadah obat kedap air yang mudah dibawa ke lahan, serta mengatur jadwal kontrol di luar jam panen",
        "Mengabaikan kondisi cuaca panas dan paparan kimia karena dianggap bukan urusan keperawatan",
        "Menyatakan bahwa petani tidak memiliki self-care agency sama sekali sehingga harus dirawat di ruang ICU",
        "Mengganti seluruh obat medis dengan minuman energi kemasan yang dijual di warung sekitar sawah"
      ],
      "correct": 1,
      "answerText": "Menyesuaikan waktu pemberian obat dengan pola kerja petani, menyiapkan wadah obat kedap air yang mudah dibawa ke lahan, serta mengatur jadwal kontrol di luar jam panen",
      "explanation": "Dalam agronursing (BAB 8), tuntutan perawatan diri dipengaruhi musim, panas, paparan kimia, dan waktu kerja. Rencana obat atau diet harus realistis dalam pola hidup petani, misalnya dengan menyesuaikan pengingat, wadah obat yang aman dibawa ke lahan, dan waktu kontrol.",
      "chapter": "BAB 8",
      "tm": 9,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 633,
      "text": "Buku BAB 8 mengemukakan kritik penting apabila teori perawatan diri Orem diterapkan secara sempit dan terlalu individualistik, yaitu...",
      "options": [
        "Teori Orem sama sekali tidak dapat digunakan untuk edukasi pasien penyakit kronis",
        "Teori Orem terlalu banyak membahas struktur ekonomi makro sehingga melupakan pengkajian fisik individu",
        "Ketidakmampuan merawat diri berisiko dianggap semata-mata kesalahan individu, padahal dapat berasal dari kemiskinan, jarak layanan, kebijakan kerja, atau diskriminasi",
        "Teori Orem melarang keterlibatan anggota keluarga sebagai agen perawatan dependen",
        "Teori Orem hanya berlaku untuk pasien koma di ruang perawatan intensif"
      ],
      "correct": 2,
      "answerText": "Ketidakmampuan merawat diri berisiko dianggap semata-mata kesalahan individu, padahal dapat berasal dari kemiskinan, jarak layanan, kebijakan kerja, atau diskriminasi",
      "explanation": "Kritik terhadap penerapan sempit teori Orem muncul jika perawatan diri dipahami sebagai tanggung jawab individu semata (menyalahkan korban). Ketidakmampuan dapat berakar dari kemiskinan, layanan yang jauh, kebijakan kerja, atau diskriminasi, sehingga perawat perlu menggabungkan dukungan individu dengan advokasi sistem.",
      "chapter": "BAB 8",
      "tm": 9,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 634,
      "text": "[Kasus] Seorang perawat mengkaji kemampuan pasien lansia pasca-artroplasti lutut dalam mandi, makan, berpakaian, mengenali tanda infeksi luka, serta mengambil keputusan terkait kesehatannya. Berdasarkan Latihan Soal Buku BAB 8, pengkajian komprehensif tersebut terutama bertujuan untuk menentukan...",
      "options": [
        "Tarif klaim asuransi tertinggi yang dapat diajukan oleh manajemen rumah sakit",
        "Diagnosis medis definitif untuk menggantikan pemeriksaan dokter spesialis ortopedi",
        "Tingkat kepopuleran teknologi kesehatan digital yang digunakan di ruang rawat",
        "Kemampuan perawatan diri (self-care agency), keterbatasan, dan tingkat bantuan sistem keperawatan yang dibutuhkan pasien",
        "Jumlah pengunjung maksimal yang diizinkan masuk ke ruang tunggu poliklinik"
      ],
      "correct": 3,
      "answerText": "Kemampuan perawatan diri (self-care agency), keterbatasan, dan tingkat bantuan sistem keperawatan yang dibutuhkan pasien",
      "explanation": "Sesuai Latihan Soal Buku BAB 8 (q10), pengkajian terhadap kemampuan mandi, makan, berpakaian, dan pengambilan keputusan kesehatan bertujuan menentukan kemampuan self-care pasien (self-care agency), mengidentifikasi defisit, dan memilih sistem bantuan keperawatan yang tepat.",
      "chapter": "BAB 8",
      "tm": 9,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 635,
      "text": "[Kasus] Seorang pasien gagal jantung masuk rumah sakit dengan sesak napas berat sehingga membutuhkan sistem kompensasi total. Setelah 4 hari terapi, sesak berkurang dan sistem beralih ke kompensasi parsial, lalu suportif-edukatif menjelang pulang. Indikator evaluasi utama yang menunjukkan keberhasilan asuhan keperawatan menurut Orem adalah...",
      "options": [
        "Pasien tetap bergantung penuh pada perawat untuk seluruh aktivitas harian setelah tiba di rumah",
        "Jumlah jenis obat yang diresepkan dokter bertambah menjadi dua kali lipat dari saat masuk",
        "Keluarga mengambil alih seluruh aktivitas yang sebenarnya sudah mampu dilakukan mandiri oleh pasien",
        "Waktu kunjungan edukasi dipangkas hingga pasien tidak sempat mengajukan pertanyaan",
        "Menurunnya kesenjangan defisit perawatan diri seiring meningkatnya self-care agency pasien dan agen dependen"
      ],
      "correct": 4,
      "answerText": "Menurunnya kesenjangan defisit perawatan diri seiring meningkatnya self-care agency pasien dan agen dependen",
      "explanation": "Buku BAB 8 menegaskan bahwa sistem keperawatan bersifat dinamis mengikuti perubahan kondisi pasien, dan evaluasi keberhasilan berfokus pada penurunan defisit perawatan diri serta peningkatan kemampuan (self-care agency) pasien atau agen dependennya.",
      "chapter": "BAB 8",
      "tm": 9,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    }
  ],

  "BAB 9": [
    {
      "id": 636,
      "text": "Sister Callista Roy lahir pada tahun 1939 dan berkarier sebagai perawat, biarawati, pendidik, peneliti, serta teoritikus. Berdasarkan bagian Latar Belakang Kehidupan dan Prestasi pada buku BAB 9 (TM 10), pengalaman awal saat studi pascasarjana yang menginspirasi lahirnya Roy Adaptation Model pada akhir 1960-an adalah...",
      "options": [
        "Pengamatannya terhadap ketangguhan (resilience) dan kemampuan luar biasa anak-anak dalam beradaptasi terhadap perubahan fisik dan psikologis yang besar",
        "Keterlibatannya dalam merancang algoritma perangkat lunak rekam medis elektronik di laboratorium teknik",
        "Pengalamannya memimpin kampanye sanitasi barak militer Inggris selama Perang Krimea pada abad ke-19",
        "Penemuannya terhadap vaksinasi massal untuk memberantas penyakit infeksi tropis di wilayah perkebunan",
        "Kajiannya tentang struktur birokrasi tertutup pada pabrik industri manufaktur tanpa melibatkan pasien"
      ],
      "correct": 0,
      "answerText": "Pengamatannya terhadap ketangguhan (resilience) dan kemampuan luar biasa anak-anak dalam beradaptasi terhadap perubahan fisik dan psikologis yang besar",
      "explanation": "Dalam buku BAB 9 (TM 10), dijelaskan bahwa gagasan awal Roy Adaptation Model muncul saat studi pascasarjana Roy (bersama mentornya Dorothy Johnson) dan sangat dipengaruhi oleh pengamatannya terhadap kemampuan anak-anak beradaptasi menghadapi perubahan besar.",
      "chapter": "BAB 9",
      "tm": 10,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 637,
      "text": "Dalam mengembangkan Roy Adaptation Model, Sister Callista Roy memadukan konsep Teori Sistem Umum (input, proses kontrol, efektor, output, umpan balik) dengan teori psikofisika mengenai tingkat adaptasi (adaptation-level theory) yang dikemukakan oleh...",
      "options": [
        "Harry Stack Sullivan",
        "Harry Helson",
        "Albert Bandura",
        "Gerald Caplan",
        "Norman Feather"
      ],
      "correct": 1,
      "answerText": "Harry Helson",
      "explanation": "Subbab Sumber Teoretis buku BAB 9 menjelaskan bahwa Roy dipengaruhi oleh teori sistem dan teori tingkat adaptasi (adaptation-level theory) dari Harry Helson, di mana tingkat adaptasi ditentukan oleh efek gabungan stimulus fokal, kontekstual, dan residual.",
      "chapter": "BAB 9",
      "tm": 10,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 638,
      "text": "[Kasus] Ketika Roy Adaptation Model diterapkan pada tingkat kelompok, organisasi, atau komunitas (seperti kelompok tani desa), buku BAB 9 menjelaskan adanya dua mekanisme proses koping kelompok yang sejajar dengan regulator dan cognator pada individu, yaitu...",
      "options": [
        "Relief dan transcendence",
        "Orientation dan exploitation",
        "Stabilizer (penjaga struktur/keteraturan sistem) dan innovator (penggerak perubahan serta pertumbuhan)",
        "Flexible line of defense dan lines of resistance",
        "Competing demands dan competing preferences"
      ],
      "correct": 2,
      "answerText": "Stabilizer (penjaga struktur/keteraturan sistem) dan innovator (penggerak perubahan serta pertumbuhan)",
      "explanation": "Pada buku BAB 9 (subbab Sumber Teoretis), dijelaskan bahwa pada individu mekanisme koping bekerja melalui regulator dan cognator, sedangkan pada kelompok proses koping berlangsung melalui stabilizer (menjaga struktur, nilai, dan stabilitas) serta innovator (memfasilitasi perubahan dan pertumbuhan).",
      "chapter": "BAB 9",
      "tm": 10,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 639,
      "text": "[Kasus] Seorang pasien mengalami peningkatan frekuensi napas, takikardia, dan pelepasan hormon kortisol saat mengalami nyeri hebat pascatrauma, sementara pada saat yang sama ia berusaha mengingat teknik napas dalam yang pernah diajarkan perawat dan menilai makna cederanya. Dalam model Roy, kedua proses koping ini menunjukkan kerja...",
      "options": [
        "Stabilizer saja tanpa keterlibatan sistem saraf maupun kognitif",
        "Garis pertahanan fleksibel yang gagal mengaktifkan garis resistensi",
        "Sistem kompensasi total yang mengambil alih seluruh fungsi kesadaran",
        "Subsistem regulator (proses fisiologis-kimia-neuroendokrin) dan subsistem cognator (persepsi, pembelajaran, penilaian, dan emosi) secara simultan",
        "Fase resolusi interpersonal yang menghapus kebutuhan adaptasi fisik"
      ],
      "correct": 3,
      "answerText": "Subsistem regulator (proses fisiologis-kimia-neuroendokrin) dan subsistem cognator (persepsi, pembelajaran, penilaian, dan emosi) secara simultan",
      "explanation": "Mekanisme koping regulator bekerja otomatis melalui proses fisiologis, saraf, kimia, dan endokrin; sedangkan mekanisme cognator bekerja melalui empat saluran kognitif-emosional: persepsi/pemrosesan informasi, pembelajaran, penilaian (judgment), dan emosi.",
      "chapter": "BAB 9",
      "tm": 10,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 640,
      "text": "[Kasus] Saat mengkaji mode interdependensi pada seorang pasien lansia dengan gagal ginjal kronis, perawat mendapati pasien tinggal bersama lima anggota keluarga di satu rumah, tetapi seluruh anggota keluarga sibuk bekerja dan jarang mendengarkan keluhan pasien. Berdasarkan buku BAB 9, hal krusial yang harus diperhatikan perawat dalam menilai mode interdependensi adalah...",
      "options": [
        "Dukungan sosial sudah pasti adekuat selama jumlah orang yang tinggal serumah lebih dari tiga orang",
        "Mode interdependensi hanya menilai kadar ureum dan kreatinin darah pasien",
        "Perawat cukup mencatat status pernikahan pasien di lembar administrasi tanpa menanyakan interaksi keluarga",
        "Pasien dengan keluarga besar tidak memerlukan pengkajian kemampuan memberi dan menerima perhatian",
        "Dukungan tidak hanya ditentukan oleh jumlah orang, melainkan kualitas, akses, dan kesesuaian dukungan dalam memberi serta menerima cinta, penghargaan, dan sumber daya"
      ],
      "correct": 4,
      "answerText": "Dukungan tidak hanya ditentukan oleh jumlah orang, melainkan kualitas, akses, dan kesesuaian dukungan dalam memberi serta menerima cinta, penghargaan, dan sumber daya",
      "explanation": "Buku BAB 9 menekankan bahwa mode interdependensi mencakup kemampuan memberi dan menerima cinta, penghargaan, serta sumber daya. Dukungan tidak hanya ditentukan jumlah orang; kualitas, akses, dan kesesuaian dukungan wajib dinilai.",
      "chapter": "BAB 9",
      "tm": 10,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 641,
      "text": "Berbeda dari proses keperawatan standar lima langkah, Sister Callista Roy merumuskan enam (6) langkah proses keperawatan. Urutan langkah pertama dan kedua yang tepat menurut buku BAB 9 adalah...",
      "options": [
        "Langkah pertama menilai perilaku pada empat mode adaptasi (adaptif atau tidak efektif), lalu langkah kedua menilai stimulus fokal, kontekstual, dan residual",
        "Langkah pertama menetapkan diagnosis medis, lalu langkah kedua langsung memberikan resep obat",
        "Langkah pertama melakukan evaluasi akhir, lalu langkah kedua menyusun kontrak terminasi",
        "Langkah pertama menghapus seluruh stimulus lingkungan, lalu langkah kedua menutup komunikasi keluarga",
        "Langkah pertama menghitung skor kenyamanan GCQ, lalu langkah kedua mengukur garis pertahanan fleksibel"
      ],
      "correct": 0,
      "answerText": "Langkah pertama menilai perilaku pada empat mode adaptasi (adaptif atau tidak efektif), lalu langkah kedua menilai stimulus fokal, kontekstual, dan residual",
      "explanation": "Enam langkah proses keperawatan Roy dimulai dari: (1) menilai perilaku pada empat mode adaptasi (diklasifikasikan adaptif atau tidak efektif), (2) menilai stimulus fokal, kontekstual, dan residual, (3) menetapkan diagnosis keperawatan, (4) menetapkan tujuan, (5) intervensi, dan (6) evaluasi.",
      "chapter": "BAB 9",
      "tm": 10,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 642,
      "text": "[Kasus] Seorang petani mengalami amputasi kaki bawah lutut akibat komplikasi luka traumatik. Berdasarkan contoh aplikasi pada buku BAB 9, pemetaan pengkajian empat mode adaptasi Roy yang paling tepat pada pasien tersebut adalah...",
      "options": [
        "Keempat mode hanya berfokus pada penggantian perban luka operasi setiap pagi",
        "Mode fisiologis menilai penyembuhan luka dan mobilitas; konsep diri menilai citra tubuh; fungsi peran menilai perubahan pekerjaan; interdependensi menilai dukungan keluarga",
        "Mode fisiologis menilai gaji bulanan; konsep diri menilai kadar hemoglobin; fungsi peran menilai suhu ruang; interdependensi menilai jenis antibiotik",
        "Mode konsep diri dan fungsi peran diabaikan karena amputasi adalah masalah bedah murni",
        "Seluruh pengkajian ditunda sampai pasien mampu berjalan tanpa protesa"
      ],
      "correct": 1,
      "answerText": "Mode fisiologis menilai penyembuhan luka dan mobilitas; konsep diri menilai citra tubuh; fungsi peran menilai perubahan pekerjaan; interdependensi menilai dukungan keluarga",
      "explanation": "Buku BAB 9 (Aplikasi Teori) secara eksplisit mencontohkan pasien amputasi: mode fisiologis mencakup luka dan mobilitas, konsep diri mencakup citra tubuh, fungsi peran mencakup pekerjaan, dan interdependensi mencakup dukungan keluarga. Intervensi yang hanya merawat luka belum cukup.",
      "chapter": "BAB 9",
      "tm": 10,
      "pack": "studi-kasus"
    },
    {
      "id": 643,
      "text": "[Kasus] Sebuah komunitas pertanian mengalami bencana banjir yang merendam lahan sawah dan permukiman warga. Berdasarkan analisis agronursing dengan model Roy pada buku BAB 9, pemetaan stimulus dan evaluasi adaptasi komunitas yang tepat adalah...",
      "options": [
        "Banjir merupakan stimulus residual yang tidak perlu ditangani oleh perawat komunitas",
        "Kehilangan tanaman dan rusaknya akses air bersih merupakan mekanisme koping cognator",
        "Banjir adalah stimulus fokal; kehilangan tanaman, akses air, penyakit, dan tempat tinggal adalah stimulus kontekstual; sedangkan adaptasi dinilai pada fungsi fisik, identitas komunitas, pembagian peran, dan dukungan",
        "Seluruh dampak banjir hanya dinilai pada mode fisiologis individu tanpa melihat pembagian peran komunitas",
        "Intervensi hanya berfokus pada pemberian obat penenang tanpa memulihkan sanitasi dan dukungan kelompok tani"
      ],
      "correct": 2,
      "answerText": "Banjir adalah stimulus fokal; kehilangan tanaman, akses air, penyakit, dan tempat tinggal adalah stimulus kontekstual; sedangkan adaptasi dinilai pada fungsi fisik, identitas komunitas, pembagian peran, dan dukungan",
      "explanation": "Sesuai paragraf aplikasi agronursing buku BAB 9: pada komunitas pertanian terdampak banjir, stimulus fokal adalah banjir; stimulus kontekstual mencakup kehilangan tanaman, akses air, penyakit, dan tempat tinggal; serta respons adaptif dinilai pada fungsi fisik, identitas komunitas, pembagian peran, dan dukungan.",
      "chapter": "BAB 9",
      "tm": 10,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 644,
      "text": "[Kasus] Seorang pasien pascastroke menolak mengikuti latihan fisioterapi. Perawat menduga penolakan tersebut dipengaruhi oleh keyakinan masa lalu bahwa penyakit stroke adalah kutukan yang tidak boleh dilawan, namun pasien belum pernah menyatakan hal itu secara langsung. Dalam model Roy, dugaan awal tersebut berstatus sebagai...",
      "options": [
        "Stimulus fokal utama yang sudah terverifikasi secara laboratorium",
        "Output perilaku adaptif pada mode fisiologis",
        "Mekanisme koping regulator neuroendokrin",
        "Stimulus residual yang pengaruhnya belum jelas sehingga harus digali dan diuji melalui wawancara tanpa berasumsi sepihak",
        "Garis resistensi internal yang sudah mencapai reconstitution"
      ],
      "correct": 3,
      "answerText": "Stimulus residual yang pengaruhnya belum jelas sehingga harus digali dan diuji melalui wawancara tanpa berasumsi sepihak",
      "explanation": "Stimulus residual adalah faktor internal atau eksternal (seperti pengalaman masa lalu atau keyakinan) yang pengaruhnya terhadap situasi saat ini belum jelas. Buku BAB 9 menegaskan bahwa perawat harus mengumpulkan data untuk menguji stimulus tersebut dan menghindari asumsi yang tidak diuji.",
      "chapter": "BAB 9",
      "tm": 10,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 645,
      "text": "[Kasus] Dua pasien di ruang rawat penyakit dalam sama-sama mengalami gejala sesak napas ringan dan edema tungkai akibat gagal jantung derajat yang sama. Pasien pertama aktif berdiskusi tentang pembatasan cairan, sedangkan pasien kedua menarik diri, menangis, dan menolak makan. Mengapa Roy Adaptation Model membantu mencegah intervensi yang dangkal pada situasi ini?",
      "options": [
        "Karena Roy mewajibkan perawat memberikan paket tindakan yang persis sama tanpa melihat respons emosional",
        "Karena Roy mengabaikan gejala fisik dan hanya mengobati pasien yang menangis",
        "Karena Roy memandang adaptasi sebagai keadaan statis yang tidak dapat diubah oleh intervensi keperawatan",
        "Karena Roy menyarankan perawat memulangkan pasien yang tidak kooperatif sejak hari pertama",
        "Karena dua pasien dengan gejala sama dapat memiliki stimulus fokal/kontekstual/residual serta kemampuan koping yang berbeda, sehingga perawat menilai perilaku sekaligus stimulusnya"
      ],
      "correct": 4,
      "answerText": "Karena dua pasien dengan gejala sama dapat memiliki stimulus fokal/kontekstual/residual serta kemampuan koping yang berbeda, sehingga perawat menilai perilaku sekaligus stimulusnya",
      "explanation": "Pada bagian Pendahuluan buku BAB 9 dijelaskan bahwa perawat tidak hanya menilai masalah/gejala, melainkan perilaku dan stimulus yang memengaruhinya. Fokus ini mencegah intervensi dangkal karena dua pasien dengan gejala sama dapat memiliki stimulus dan kemampuan koping yang berbeda.",
      "chapter": "BAB 9",
      "tm": 10,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 646,
      "text": "Berdasarkan Latihan Soal Buku BAB 9 (q09), ketika seorang pasien gagal ginjal kronis yang baru menjalani hemodialisis merasa malu dengan akses vaskular di lengannya dan mengatakan tidak sanggup menerima perubahan kondisi tubuhnya, aspek mode adaptasi Roy yang paling utama perlu dikaji adalah...",
      "options": [
        "Mode konsep diri (citra tubuh dan penerimaan diri pasien)",
        "Sistem ventilasi gedung rumah sakit semata",
        "Besaran tarif parkir kendaraan pengunjung",
        "Mode oksigenasi paru secara terisolasi",
        "Struktur organisasi bagian keuangan rumah sakit"
      ],
      "correct": 0,
      "answerText": "Mode konsep diri (citra tubuh dan penerimaan diri pasien)",
      "explanation": "Dalam model adaptasi Roy (Latihan Soal Buku BAB 9 nomor 9), perubahan persepsi terhadap diri, citra tubuh (body sensation & body image), serta penerimaan terhadap kondisi kesehatan termasuk dalam mode konsep diri.",
      "chapter": "BAB 9",
      "tm": 10,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 647,
      "text": "[Kasus] Seorang pasien pascastroke mengalami kesulitan menjalankan perannya sebagai kepala keluarga dan pencari nafkah utama sehingga merasa tidak berguna. Berdasarkan Latihan Soal Buku BAB 9 (q10), intervensi keperawatan yang paling tepat sesuai teori Roy adalah...",
      "options": [
        "Mengabaikan perubahan peran sosial pasien dan hanya mengukur tekanan darah setiap shift",
        "Membantu pasien dan keluarga beradaptasi dengan perubahan fungsi peran serta merancang pembagian peran baru yang realistis",
        "Mengambil alih seluruh keputusan rumah tangga pasien secara sepihak oleh perawat",
        "Membatasi komunikasi pasien dengan istri dan anak-anaknya agar pasien tidak memikirkan rumah",
        "Memaksa pasien langsung kembali bekerja berat di proyek konstruksi sebelum fungsi motoriknya pulih"
      ],
      "correct": 1,
      "answerText": "Membantu pasien dan keluarga beradaptasi dengan perubahan fungsi peran serta merancang pembagian peran baru yang realistis",
      "explanation": "Mode fungsi peran (role function mode) dalam teori Roy berhubungan dengan kemampuan individu menjalankan peran sosial primer, sekunder, dan tersier. Perawat membantu pasien mencapai adaptasi terhadap transisi atau perubahan peran tersebut.",
      "chapter": "BAB 9",
      "tm": 10,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 648,
      "text": "Buku BAB 9 menyebutkan salah satu kritik praktis terhadap penggunaan Roy Adaptation Model di tatanan klinis sekaligus keunggulan utamanya, yaitu...",
      "options": [
        "Konsepnya terlalu sederhana sehingga tidak dapat digunakan pada penyakit kronis",
        "Model ini hanya berlaku untuk bayi baru lahir dan tidak bisa dipakai pada orang dewasa",
        "Konsepnya cukup kompleks sehingga pengguna memerlukan pelatihan agar pengkajian tidak menjadi terlalu panjang, namun unggul dalam menghubungkan berbagai dimensi secara sistematis",
        "Model ini menolak penggunaan data pemeriksaan fisik dan laboratorium dalam pengkajian",
        "Model ini tidak memiliki komunitas ilmiah maupun publikasi penelitian pendukung"
      ],
      "correct": 2,
      "answerText": "Konsepnya cukup kompleks sehingga pengguna memerlukan pelatihan agar pengkajian tidak menjadi terlalu panjang, namun unggul dalam menghubungkan berbagai dimensi secara sistematis",
      "explanation": "Pada buku BAB 9 disebutkan bahwa kritik terhadap model Roy adalah konsepnya yang cukup kompleks sehingga pengguna perlu pelatihan agar pengkajian tidak menjadi terlalu panjang; sementara keunggulannya adalah kemampuan menghubungkan berbagai dimensi manusia secara sistematis.",
      "chapter": "BAB 9",
      "tm": 10,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 649,
      "text": "[Kasus] Setelah tiga hari pemberian intervensi manajemen nyeri dan konseling pada pasien pasca-amputasi, evaluasi menunjukkan pasien masih menolak melihat puntung amputasinya dan enggan berlatih duduk. Karena proses keperawatan Roy bersifat siklik, langkah tepat yang harus diambil perawat adalah...",
      "options": [
        "Menghentikan seluruh proses keperawatan dan menyatakan pasien gagal beradaptasi secara permanen",
        "Menyalin catatan evaluasi yang palsu agar indikator ruangan terlihat sudah tercapai",
        "Menambah dosis sedasi berat agar pasien tertidur sepanjang hari tanpa perlu berlatih",
        "Menilai ulang stimulus fokal, kontekstual, dan residual yang mungkin belum tertangani serta menyesuaikan intervensi sambil menghargai perubahan kecil sebagai kemajuan",
        "Memindahkan pasien ke ruang isolasi agar tidak berinteraksi dengan keluarga maupun perawat"
      ],
      "correct": 3,
      "answerText": "Menilai ulang stimulus fokal, kontekstual, dan residual yang mungkin belum tertangani serta menyesuaikan intervensi sambil menghargai perubahan kecil sebagai kemajuan",
      "explanation": "Buku BAB 9 menegaskan bahwa proses keperawatan Roy bersifat siklik: jika perilaku belum adaptif pada tahap evaluasi, stimulus dan intervensi dinilai ulang, serta perubahan kecil tetap dihargai sebagai kemajuan terutama pada kondisi kompleks/kronis.",
      "chapter": "BAB 9",
      "tm": 10,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 650,
      "text": "Menurut Roy Adaptation Model, klasifikasi apakah suatu perilaku pasien tergolong adaptif atau tidak efektif harus didasarkan pada...",
      "options": [
        "Preferensi pribadi dan suasana hati perawat yang sedang bertugas",
        "Kecepatan pasien dalam melunasi biaya administrasi rumah sakit",
        "Warna grafik pada lembar pemantauan elektronik semata",
        "Jumlah jenis antibiotik yang diberikan selama perawatan",
        "Tujuan integritas/pertumbuhan, norma yang relevan, tahap perkembangan, serta konteks situasi pasien"
      ],
      "correct": 4,
      "answerText": "Tujuan integritas/pertumbuhan, norma yang relevan, tahap perkembangan, serta konteks situasi pasien",
      "explanation": "Dalam buku BAB 9 (Proses Keperawatan Roy & Latihan Soal q06), perilaku diklasifikasikan sebagai adaptif atau tidak efektif berdasarkan tujuan, norma, tahap perkembangan, serta konteks pasien.",
      "chapter": "BAB 9",
      "tm": 10,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    }
  ],

  "BAB 10": [
    {
      "id": 651,
      "text": "Betty Neuman lahir pada tahun 1924 dan mengembangkan Neuman Systems Model yang awalnya dirancang untuk kebutuhan pendidikan keperawatan sebelum diperluas ke praktik dan penelitian. Berdasarkan bagian Latar Belakang Kehidupan dan Prestasi pada buku BAB 10 (TM 11), latar belakang pengalaman profesional multidisiplin Neuman yang membentuk model integratifnya meliputi...",
      "options": [
        "Keperawatan komunitas, keperawatan kesehatan mental/jiwa, pendidikan, serta konseling",
        "Bedah kardiovaskular invasif, anestesiologi veteriner, dan farmakokinetika industri",
        "Manajemen logistik militer Perang Krimea dan arsitektur drainase abad ke-19",
        "Administrasi perpajakan rumah sakit dan audit klaim asuransi komersial",
        "Mikrobiologi forensik dan rekayasa genetika tanaman pangan"
      ],
      "correct": 0,
      "answerText": "Keperawatan komunitas, keperawatan kesehatan mental/jiwa, pendidikan, serta konseling",
      "explanation": "Buku BAB 10 (TM 11) menjelaskan bahwa Betty Neuman lahir pada tahun 1924 dan memiliki latar belakang keperawatan komunitas, kesehatan mental, pendidikan, serta konseling yang memengaruhi pandangan holistik dan integratif modelnya.",
      "chapter": "BAB 10",
      "tm": 11,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 652,
      "text": "Dalam subbab Sumber Teoretis pengembangan Neuman Systems Model (buku BAB 10), empat landasan teoritis utama yang dipadukan oleh Betty Neuman untuk memandang klien sebagai satu kesatuan utuh dalam menghadapi stressor adalah...",
      "options": [
        "Teori belajar operan Skinner, teori birokrasi Weber, teori pemasaran sosial, dan teori gravitasi",
        "Teori sistem umum (General Systems Theory), teori stres (Selye), konsep tingkat pencegahan (Caplan), dan psikologi Gestalt",
        "Teori psikoseksual Freud, teori tahap berduka Kübler-Ross, teori self-care Orem, dan teori kenyamanan Kolcaba",
        "Teori evolusi Darwin, teori miasma abad ke-19, teori nilai-harapan Feather, dan teori kognitif Piaget",
        "Teori ekonomi klasik, teori kepemimpinan otokratis, teori difusi inovasi, dan teori komunikasi massa"
      ],
      "correct": 1,
      "answerText": "Teori sistem umum (General Systems Theory), teori stres (Selye), konsep tingkat pencegahan (Caplan), dan psikologi Gestalt",
      "explanation": "Buku BAB 10 menyatakan secara eksplisit bahwa Neuman dipengaruhi oleh teori sistem umum, teori stres, konsep tingkat pencegahan, dan psikologi Gestalt.",
      "chapter": "BAB 10",
      "tm": 11,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 653,
      "text": "[Kasus] Seorang perawat ruang rawat inap mengalami sindrom kelelahan kerja (burnout). Ketika dianalisis menggunakan Neuman Systems Model sesuai contoh pada buku BAB 10, kelelahan fisik dan emosional dalam diri perawat, konflik komunikasi dengan rekan satu tim, serta rasio jumlah staf dibanding pasien yang tidak seimbang di rumah sakit secara berurutan merupakan...",
      "options": [
        "Stressor ekstrapersonal, stressor intrapersonal, dan stressor interpersonal",
        "Garis pertahanan normal, garis pertahanan fleksibel, dan garis resistensi",
        "Stressor intrapersonal (kelelahan diri), stressor interpersonal (konflik tim), dan stressor ekstrapersonal (rasio staf/kebijakan organisasi)",
        "Pencegahan primer, pencegahan sekunder, dan pencegahan tersier",
        "Stimulus residual, mekanisme regulator, dan mode interdependensi"
      ],
      "correct": 2,
      "answerText": "Stressor intrapersonal (kelelahan diri), stressor interpersonal (konflik tim), dan stressor ekstrapersonal (rasio staf/kebijakan organisasi)",
      "explanation": "Buku BAB 10 (Aplikasi dan Pengaruh dalam Keperawatan) mencontohkan secara langsung: pada burnout perawat, stressor intrapersonal mencakup kelelahan, interpersonal mencakup konflik tim, dan ekstrapersonal mencakup rasio staf.",
      "chapter": "BAB 10",
      "tm": 11,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 654,
      "text": "[Kasus] Melanjutkan kasus burnout perawat di atas, manajemen rumah sakit berencana hanya mengadakan seminar meditasi 1 jam bagi perawat tanpa memperbaiki rasio jadwal jaga maupun alur beban kerja. Berdasarkan analisis buku BAB 10, mengapa pendekatan manajemen tersebut tidak memadai?",
      "options": [
        "Karena Neuman Systems Model melarang latihan relaksasi atau konseling bagi tenaga kesehatan",
        "Karena seluruh stressor dalam model Neuman hanya berasal dari faktor genetik bawaan individu",
        "Karena perawat tidak termasuk manusia yang memiliki lima variabel sistem klien",
        "Karena intervensi individual tidak cukup apabila sumber utama stressor berada pada tingkat ekstrapersonal atau struktur organisasi",
        "Karena pencegahan primer hanya boleh dilakukan setelah perawat mengundurkan diri dari rumah sakit"
      ],
      "correct": 3,
      "answerText": "Karena intervensi individual tidak cukup apabila sumber utama stressor berada pada tingkat ekstrapersonal atau struktur organisasi",
      "explanation": "Buku BAB 10 menegaskan bahwa pada burnout perawat (dan masalah sistemik lainnya), intervensi individual tidak cukup jika sumber utama stressor berada pada organisasi (stressor ekstrapersonal seperti rasio staf dan kondisi kerja).",
      "chapter": "BAB 10",
      "tm": 11,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 655,
      "text": "[Kasus] Seorang petani di wilayah agraris menghadapi paparan pestisida saat menyemprot, cuaca ekstrem yang menyebabkan gagal panen, beban utang pupuk, sengketa batas lahan, fluktuasi harga komoditas di pasar, dan jarak puskesmas yang jauh. Dalam buku BAB 10, paket intervensi tiga tingkat pencegahan Neuman yang paling tepat untuk komunitas petani tersebut adalah...",
      "options": [
        "Primer: amputasi ekstremitas; Sekunder: penutupan lahan pertanian; Tersier: penghentian layanan puskesmas",
        "Primer: rehabilitasi pascastroke; Sekunder: vaksinasi sebelum paparan; Tersier: skrining kolinesterase darah",
        "Primer: hanya memberi obat tidur; Sekunder: menyalahkan petani; Tersier: membiarkan konflik lahan berkembang",
        "Primer: menunggu petani keracunan berat; Sekunder: edukasi APD pertama kali; Tersier: isolasi sosial",
        "Primer: kebijakan keselamatan kerja & edukasi APD sebelum paparan; Sekunder: skrining dini gejala/paparan & penanganan akut; Tersier: rehabilitasi serta penguatan kelompok dukungan sosial petani"
      ],
      "correct": 4,
      "answerText": "Primer: kebijakan keselamatan kerja & edukasi APD sebelum paparan; Sekunder: skrining dini gejala/paparan & penanganan akut; Tersier: rehabilitasi serta penguatan kelompok dukungan sosial petani",
      "explanation": "Sesuai paragraf agronursing pada buku BAB 10: stressor petani mencakup paparan kimia, cuaca, utang, konflik lahan, perubahan harga, dan akses layanan. Pencegahan primer berupa kebijakan dan edukasi; pencegahan sekunder berupa skrining dan penanganan gejala; pencegahan tersier berupa rehabilitasi serta dukungan sosial.",
      "chapter": "BAB 10",
      "tm": 11,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 656,
      "text": "Dalam struktur konsentris Neuman Systems Model, urutan lapisan pelindung dari bagian paling luar menuju struktur dasar (basic structure / central core) di bagian terdalam adalah...",
      "options": [
        "Garis pertahanan fleksibel → garis pertahanan normal → garis resistensi → struktur dasar",
        "Garis resistensi → garis pertahanan normal → garis pertahanan fleksibel → struktur dasar",
        "Struktur dasar → garis pertahanan fleksibel → garis resistensi → garis pertahanan normal",
        "Garis pertahanan normal → struktur dasar → garis pertahanan fleksibel → garis resistensi",
        "Garis resistensi → struktur dasar → garis pertahanan normal → garis pertahanan fleksibel"
      ],
      "correct": 0,
      "answerText": "Garis pertahanan fleksibel → garis pertahanan normal → garis resistensi → struktur dasar",
      "explanation": "Struktur dasar (faktor kelangsungan hidup dasar) berada di pusat, dikelilingi oleh garis resistensi (aktif saat stressor menembus garis normal), lalu garis pertahanan normal (kondisi stabil yang biasa), dan di lapisan terluar dilindungi oleh garis pertahanan fleksibel sebagai penyangga dinamis.",
      "chapter": "BAB 10",
      "tm": 11,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 657,
      "text": "[Kasus] Dua orang pekerja mengalami pemutusan hubungan kerja pada hari yang sama. Pekerja pertama mengalami insomnia berat, palpitasi, dan keputusasaan karena memandang peristiwa tersebut sebagai kehancuran hidup, sedangkan pekerja kedua tetap tenang dan memandangnya sebagai peluang memulai usaha keluarga. Dalam teori Neuman, perbedaan respons ini membuktikan bahwa...",
      "options": [
        "Stressor ekstrapersonal tidak pernah menimbulkan reaksi fisiologis maupun psikologis",
        "Persepsi klien menentukan makna stressor, dan derajat reaksi dipengaruhi kekuatan pertahanan serta sumber daya masing-masing sistem klien",
        "Perawat cukup menetapkan stressor hanya dari sudut pandang profesional tanpa menanyakan persepsi klien",
        "Garis pertahanan normal kedua pekerja tersebut sudah hancur secara permanen sejak sebelum bekerja",
        "Kehilangan pekerjaan merupakan stressor intrapersonal murni yang tidak berkaitan dengan lingkungan"
      ],
      "correct": 1,
      "answerText": "Persepsi klien menentukan makna stressor, dan derajat reaksi dipengaruhi kekuatan pertahanan serta sumber daya masing-masing sistem klien",
      "explanation": "Buku BAB 10 menjelaskan bahwa persepsi klien menentukan makna suatu stressor (kehilangan pekerjaan dapat menjadi ancaman berat bagi satu orang dan peluang perubahan bagi orang lain), serta dampak stressor dipengaruhi kekuatan pertahanan dan sumber daya.",
      "chapter": "BAB 10",
      "tm": 11,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 658,
      "text": "[Kasus] Ketika melakukan kunjungan rumah pada satu keluarga, perawat memberikan terapi inhalasi dan penanganan akut pada anak yang sedang mengalami serangan asma (reaksi aktual), mengedukasi orang tua tentang pengendalian debu rumah agar adik pasien yang masih sehat tidak ikut terpapar, serta mendampingi kakek pasien dalam latihan rehabilitasi pascastroke agar tidak mengalami kekambuhan. Kasus dalam buku BAB 10 ini menggambarkan bahwa...",
      "options": [
        "Hanya satu tingkat pencegahan yang boleh dipilih untuk satu keluarga dalam satu waktu",
        "Pencegahan tersier harus diselesaikan terlebih dahulu sebelum pencegahan primer boleh dimulai",
        "Tiga tingkat pencegahan (sekunder, primer, dan tersier) dapat berlangsung secara simultan dan berdekatan dalam satu sistem keluarga",
        "Penanganan serangan asma akut termasuk dalam pencegahan primer karena dilakukan di rumah",
        "Pengendalian debu pada anggota keluarga yang belum bergejala termasuk dalam pencegahan tersier"
      ],
      "correct": 2,
      "answerText": "Tiga tingkat pencegahan (sekunder, primer, dan tersier) dapat berlangsung secara simultan dan berdekatan dalam satu sistem keluarga",
      "explanation": "Buku BAB 10 menyatakan bahwa tiga tingkat pencegahan dapat berlangsung berdekatan: pada satu keluarga, perawat menangani anggota yang sakit secara sekunder, mencegah anggota lain secara primer, dan mendukung rehabilitasi anggota lain secara tersier.",
      "chapter": "BAB 10",
      "tm": 11,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 659,
      "text": "Setelah stressor menembus garis pertahanan normal dan menimbulkan reaksi gejala, intervensi pencegahan sekunder dan tersier membantu sistem klien kembali menuju stabilitas. Pernyataan yang paling akurat mengenai proses reconstitution menurut buku BAB 10 adalah...",
      "options": [
        "Reconstitution selalu mengembalikan tingkat stabilitas klien persis sama dengan titik awal sebelum sakit",
        "Reconstitution adalah fase masuknya stressor pertama kali ke dalam garis pertahanan fleksibel",
        "Reconstitution hanya dapat terjadi apabila seluruh variabel spiritual dan sosiokultural diabaikan",
        "Reconstitution adalah proses kembali menuju stabilitas setelah reaksi, yang tingkatnya mungkin lebih tinggi, sama, atau lebih rendah dari kondisi normal sebelumnya",
        "Reconstitution berarti penghentian seluruh mekanisme koping dan penutupan batas sistem klien"
      ],
      "correct": 3,
      "answerText": "Reconstitution adalah proses kembali menuju stabilitas setelah reaksi, yang tingkatnya mungkin lebih tinggi, sama, atau lebih rendah dari kondisi normal sebelumnya",
      "explanation": "Buku BAB 10 mendefinisikan reconstitution sebagai proses kembali menuju stabilitas setelah reaksi terhadap stressor, yang mungkin mencapai tingkat stabilitas lebih tinggi, sama, atau lebih rendah dari garis pertahanan normal sebelumnya.",
      "chapter": "BAB 10",
      "tm": 11,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 660,
      "text": "[Kasus] Berdasarkan Latihan Soal Buku BAB 10 (q10), seorang perawat melakukan konseling terstruktur, latihan relaksasi progresif, dan penguatan dukungan psikologis keluarga setelah kondisi akut pasien berhasil distabilkan pasca-respons stres berat akibat penyakit kronis, dengan tujuan membantu pemulihan dan mencegah komplikasi/kekambuhan. Tindakan tersebut termasuk pencegahan...",
      "options": [
        "Pencegahan primer pra-paparan",
        "Pengkajian diagnostik laboratorium awal",
        "Aktivasi stressor ekstrapersonal",
        "Penutupan sistem terbuka",
        "Pencegahan tersier"
      ],
      "correct": 4,
      "answerText": "Pencegahan tersier",
      "explanation": "Sesuai kunci dan penjelasan Lampiran 1 pada Buku BAB 10 (q10), intervensi konseling, latihan relaksasi, dan dukungan psikologis setelah stabilisasi respons stres bertujuan mendukung pemulihan, mempertahankan reconstitution/stabilitas, dan mencegah komplikasi lebih lanjut sehingga termasuk pencegahan tersier.",
      "chapter": "BAB 10",
      "tm": 11,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 661,
      "text": "Dalam setiap lapisan pertahanan Neuman Systems Model, perawat wajib mengkaji lima variabel klien yang saling berinteraksi secara holistik. Kelima variabel tersebut adalah...",
      "options": [
        "Fisiologis, psikologis, sosiokultural, perkembangan, dan spiritual",
        "Udara, air, makanan, eliminasi, dan kesendirian",
        "Orientasi, identifikasi, eksploitasi, resolusi, dan terminasi",
        "Input, proses, output, outcome, dan jeda waktu",
        "Relief, ease, transcendence, coaching, dan integritas institusi"
      ],
      "correct": 0,
      "answerText": "Fisiologis, psikologis, sosiokultural, perkembangan, dan spiritual",
      "explanation": "Neuman memandang klien sebagai sistem terbuka yang utuh dengan lima variabel yang selalu berinteraksi: fisiologis, psikologis, sosiokultural, perkembangan, dan spiritual.",
      "chapter": "BAB 10",
      "tm": 11,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 662,
      "text": "[Kasus] Seorang pasien gagal jantung mengalami infeksi saluran napas akut (stressor menembus garis pertahanan normal). Di dalam tubuh pasien terjadi peningkatan produksi leukosit dan respons imun, sementara perawat segera melakukan skrining oksimetri dan kolaborasi pemberian terapi akut untuk membatasi kerusakan. Lapisan pertahanan yang sedang diaktifkan dan diperkuat melalui pencegahan sekunder tersebut adalah...",
      "options": [
        "Garis pertahanan fleksibel sebelum paparan terjadi",
        "Garis resistensi (lines of resistance) yang melindungi struktur dasar kelangsungan hidup",
        "Lingkungan ekstrapersonal di luar rumah sakit",
        "Fase orientasi hubungan sosial",
        "Competing preferences dalam rencana olahraga"
      ],
      "correct": 1,
      "answerText": "Garis resistensi (lines of resistance) yang melindungi struktur dasar kelangsungan hidup",
      "explanation": "Garis resistensi diaktifkan ketika stressor menembus garis pertahanan normal. Pencegahan sekunder dilakukan setelah reaksi/gejala muncul dengan tujuan mendeteksi dan menangani gejala, memperkuat garis resistensi, serta membatasi kerusakan terhadap struktur dasar.",
      "chapter": "BAB 10",
      "tm": 11,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 663,
      "text": "Mengapa buku BAB 10 menekankan bahwa pengkajian dalam Neuman Systems Model harus dilakukan bersama-sama antara perawat dan klien?",
      "options": [
        "Agar perawat dapat menyerahkan seluruh penulisan dokumentasi medis kepada pasien",
        "Agar waktu wawancara dapat dipersingkat menjadi kurang dari satu menit",
        "Agar perawat memahami persepsi klien terhadap stressor dan tidak menentukan stressor hanya dari sudut pandang profesional sepihak",
        "Agar pasien tidak perlu diperiksa tanda-tanda vital maupun faktor fisiologisnya",
        "Agar keluarga dilarang memberikan informasi tambahan mengenai sumber daya di rumah"
      ],
      "correct": 2,
      "answerText": "Agar perawat memahami persepsi klien terhadap stressor dan tidak menentukan stressor hanya dari sudut pandang profesional sepihak",
      "explanation": "Buku BAB 10 menjelaskan bahwa pengkajian Neuman mengidentifikasi lima variabel, stressor, persepsi klien, pertahanan, reaksi, dan sumber daya; pengkajian dilakukan bersama agar perawat tidak menentukan stressor hanya dari sudut pandang profesional.",
      "chapter": "BAB 10",
      "tm": 11,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 664,
      "text": "[Kasus] Seorang mahasiswa keperawatan mencoba menerapkan Neuman Systems Model pada kasus komunitas, namun merasa bingung karena daftar stressor dan variabel yang dikumpulkannya terlalu banyak serta saling tumpang tindih. Berdasarkan bagian kritik pada buku BAB 10, strategi terbaik untuk mengatasi keterbatasan tersebut adalah...",
      "options": [
        "Menghapus seluruh variabel psikologis, sosiokultural, dan spiritual dari pengkajian",
        "Mengganti model Neuman dengan pendekatan biomedis yang hanya melihat satu organ tubuh",
        "Mencatat seluruh stressor tanpa menyusun prioritas maupun rencana intervensi",
        "Memfokuskan analisis pada stressor yang paling bermakna bagi klien serta tindakan pencegahan yang paling nyata dapat mengubah stabilitas sistem",
        "Menganggap semua stressor memiliki bobot yang sama dan tidak perlu dievaluasi"
      ],
      "correct": 3,
      "answerText": "Memfokuskan analisis pada stressor yang paling bermakna bagi klien serta tindakan pencegahan yang paling nyata dapat mengubah stabilitas sistem",
      "explanation": "Buku BAB 10 menyebutkan bahwa kritik terhadap model Neuman adalah banyaknya konsep dan kemungkinan tumpang tindih, sehingga pengguna perlu fokus pada stressor paling bermakna dan tindakan yang dapat mengubah stabilitas sistem.",
      "chapter": "BAB 10",
      "tm": 11,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 665,
      "text": "[Kasus] Ketika stressor berat menembus garis pertahanan fleksibel dan garis pertahanan normal seorang pasien, besarnya derajat reaksi yang muncul pada sistem klien menurut buku BAB 10 ditentukan oleh interaksi antara...",
      "options": [
        "Nama ruangan rawat inap, warna seragam perawat, dan merek tempat tidur",
        "Jumlah halaman rekam medis dan lama pendidikan dokter penanggung jawab",
        "Kecepatan internet rumah sakit dan desain logo fasilitas kesehatan",
        "Urutan abjad nama pasien dan bulan kelahiran kepala ruangan",
        "Intensitas stressor, jumlah stressor yang terjadi bersamaan, waktu/durasi paparan, kondisi pertahanan, dan sumber daya yang tersedia"
      ],
      "correct": 4,
      "answerText": "Intensitas stressor, jumlah stressor yang terjadi bersamaan, waktu/durasi paparan, kondisi pertahanan, dan sumber daya yang tersedia",
      "explanation": "Buku BAB 10 menyatakan bahwa reaksi terjadi ketika stressor menembus pertahanan, dan derajat reaksi dipengaruhi oleh intensitas, jumlah stressor, waktu, kondisi pertahanan, serta sumber daya.",
      "chapter": "BAB 10",
      "tm": 11,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    }
  ],

  "BAB 11": [
    {
      "id": 666,
      "text": "Katharine Kolcaba lahir pada 28 Desember 1944 di Cleveland, Ohio, menyelesaikan diploma keperawatan di St. Luke's Hospital, serta meraih gelar sarjana (BSN) dan doktoral (PhD) di Case Western Reserve University. Dalam hierarki teori keperawatan dan pengembangan risetnya (BAB 11 / TM 12), kontribusi metodologis Kolcaba yang menjadikan Comfort Theory mudah diukur secara klinis adalah...",
      "options": [
        "Merumuskan Comfort Theory sebagai middle-range theory lengkap dengan struktur taksonomi 3×4 serta instrumen seperti General Comfort Questionnaire (GCQ), Comfort Behaviors Checklist, dan Kolcaba's Comfort Scale",
        "Menciptakan klasifikasi 14 kebutuhan dasar manusia yang hanya dapat dinilai melalui observasi kualitatif tanpa kuesioner",
        "Mengembangkan model matematika tertutup untuk menghitung dosis sedasi anestesi umum tanpa melibatkan persepsi pasien",
        "Menyusun pedoman bahwa kenyamanan hanya boleh diukur setelah pasien dinyatakan sembuh total dan pulang dari rumah sakit",
        "Membatasi konsep kenyamanan hanya pada pengurangan nyeri fisik pascaoperasi menggunakan skala numerik tunggal"
      ],
      "correct": 0,
      "answerText": "Merumuskan Comfort Theory sebagai middle-range theory lengkap dengan struktur taksonomi 3×4 serta instrumen seperti General Comfort Questionnaire (GCQ), Comfort Behaviors Checklist, dan Kolcaba's Comfort Scale",
      "explanation": "Berdasarkan buku BAB 11 dan ringkasan PPT TM 12, Kolcaba (lahir 28 Desember 1944 di Cleveland, Ohio; alumni St. Luke's Hospital & Case Western Reserve University) mengembangkan Comfort Theory sebagai middle-range theory dengan struktur taksonomi 3×4 dan instrumen seperti General Comfort Questionnaire (GCQ), Comfort Behaviors Checklist, serta Kolcaba's Comfort Scale.",
      "chapter": "BAB 11",
      "tm": 12,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 667,
      "text": "Dalam Taxonomic Structure of Comfort yang dirancang oleh Katharine Kolcaba, persilangan antara tiga (3) bentuk kenyamanan dan empat (4) konteks pengalaman manusia menghasilkan matriks pengkajian yang terdiri atas...",
      "options": [
        "6 sel kombinasi antara regulator-cognator dan tiga jenis stimulus",
        "12 sel kombinasi dari 3 bentuk kenyamanan (relief, ease, transcendence) × 4 konteks (fisik, psikospiritual, sosiokultural, lingkungan)",
        "14 sel kebutuhan dasar biologis, psikologis, dan rekreasional",
        "8 sel kebutuhan perawatan diri universal pada tiga sistem kompensasi",
        "15 sel pencegahan primer, sekunder, dan tersier pada lima variabel klien"
      ],
      "correct": 1,
      "answerText": "12 sel kombinasi dari 3 bentuk kenyamanan (relief, ease, transcendence) × 4 konteks (fisik, psikospiritual, sosiokultural, lingkungan)",
      "explanation": "Kombinasi tiga bentuk kenyamanan (relief, ease, transcendence) dan empat konteks kenyamanan (fisik, psikospiritual, sosiokultural/sosial, dan lingkungan) membentuk struktur taksonomi matriks 3×4 = 12 sel untuk memetakan pengkajian dan intervensi kenyamanan.",
      "chapter": "BAB 11",
      "tm": 12,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 668,
      "text": "[Kasus] Seorang pasien kanker stadium lanjut yang dirawat di ruang paliatif tampak gelisah dan merindukan suasana tenang. Selain memberikan analgesik sesuai jadwal (tindakan teknis) dan memberikan informasi jujur serta dukungan harapan (coaching), perawat menggenggam tangan pasien dengan hangat, memfasilitasi doa sesuai keyakinan pasien, dan memutar lantunan musik lembut yang disukai pasien. Dalam teori Kolcaba (buku BAB 11), tindakan holistik terakhir tersebut dikategorikan sebagai...",
      "options": [
        "Technical comfort measures murni untuk mempertahankan homeostasis cairan",
        "Wholly compensatory medical substitution",
        "Comfort food for the soul (intervensi kenyamanan yang menyentuh jiwa dan memperkuat transcendence sesuai preferensi pasien)",
        "Reinforcing feedback loop yang meningkatkan beban kerja ruangan",
        "Competing preferences yang mengganggu rencana terapi medis"
      ],
      "correct": 2,
      "answerText": "Comfort food for the soul (intervensi kenyamanan yang menyentuh jiwa dan memperkuat transcendence sesuai preferensi pasien)",
      "explanation": "Buku BAB 11 menjelaskan tiga jenis intervensi kenyamanan Kolcaba: (1) tindakan teknis (mengatasi kebutuhan fisik/fisiologis), (2) coaching (memberi informasi, dukungan, harapan, dan rencana), serta (3) comfort food for the soul (sentuhan, musik, doa, humor, atau kehadiran penuh perhatian sesuai preferensi pasien).",
      "chapter": "BAB 11",
      "tm": 12,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 669,
      "text": "Menurut Comfort Theory Kolcaba pada buku BAB 11, peningkatan kenyamanan pasien akan memperkuat keterlibatan pasien dalam perilaku pencarian kesehatan (Health-Seeking Behaviors / HSBs). Tiga kategori HSBs yang diidentifikasi oleh Kolcaba adalah...",
      "options": [
        "Perilaku fokal, perilaku kontekstual, dan perilaku residual",
        "Perilaku intrapersonal, perilaku interpersonal, dan perilaku ekstrapersonal",
        "Perilaku orientasi, perilaku eksploitasi, dan perilaku resolusi",
        "Perilaku internal (penyembuhan/fungsi fisiologis-imun), perilaku eksternal (aktivitas kesehatan/rehabilitasi), atau kematian yang damai (peaceful death)",
        "Perilaku kompensasi total, perilaku kompensasi parsial, dan perilaku suportif"
      ],
      "correct": 3,
      "answerText": "Perilaku internal (penyembuhan/fungsi fisiologis-imun), perilaku eksternal (aktivitas kesehatan/rehabilitasi), atau kematian yang damai (peaceful death)",
      "explanation": "Buku BAB 11 menyatakan bahwa peningkatan kenyamanan memperkuat perilaku pencarian kesehatan (health-seeking behaviors): perilaku internal mencakup proses penyembuhan atau fungsi fisiologis, perilaku eksternal mencakup aktivitas kesehatan/kepatuhan rehabilitasi, dan kematian damai (peaceful death) juga dapat menjadi hasil yang bermakna.",
      "chapter": "BAB 11",
      "tm": 12,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 670,
      "text": "[Kasus] Dua pasien pascaoperasi ortopedi sama-sama melaporkan skor nyeri 6 dari 10 pada skala numerik. Ketika perawat melakukan dialog naratif, pasien A ternyata sangat takut operasinya gagal dan membuatnya cacat permanen, sedangkan pasien B sangat cemas karena selama dirawat ia tidak bisa mengirim uang makan untuk keluarganya di desa. Pelajaran penting dari kasus buku BAB 11 ini adalah...",
      "options": [
        "Skor skala nyeri numerik sudah cukup mewakili seluruh konteks kenyamanan sehingga perawat tidak perlu mengajak pasien berbicara",
        "Nyeri dengan skor yang sama wajib diberikan intervensi psikososial yang seragam tanpa memperhatikan latar belakang keluarga",
        "Pasien B tidak memerlukan analgesik karena kecemasannya hanya berkaitan dengan masalah ekonomi keluarga",
        "Dialog dengan pasien hanya membuang waktu kerja perawat dan harus digantikan sepenuhnya oleh kuesioner elektronik",
        "Skala gejala penting untuk memantau perubahan, tetapi narasi dan dialog membantu perawat memahami perbedaan makna ketidaknyamanan pada konteks psikospiritual maupun sosiokultural"
      ],
      "correct": 4,
      "answerText": "Skala gejala penting untuk memantau perubahan, tetapi narasi dan dialog membantu perawat memahami perbedaan makna ketidaknyamanan pada konteks psikospiritual maupun sosiokultural",
      "explanation": "Buku BAB 11 menjelaskan bahwa pengkajian dimulai dengan pertanyaan tentang ketidaknyamanan paling bermakna: skala gejala penting, tetapi narasi pasien membantu memahami konteks karena nyeri yang sama dapat bermakna berbeda bagi orang yang takut operasi dan orang yang khawatir tidak dapat bekerja.",
      "chapter": "BAB 11",
      "tm": 12,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 671,
      "text": "[Kasus] Seorang pasien di ruang rawat tampak gelisah akibat nyeri dan kebisingan ruangan. Agar pasien tidak terus memencet bel panggilan, seorang petugas mengusulkan pemberian sedasi dosis tinggi hingga pasien tertidur pulas sepanjang hari meskipun pasien menjadi tidak mampu berkomunikasi dan berisiko mengalami depresi napas. Berdasarkan kritik dalam buku BAB 11, mengapa usulan tersebut bertentangan dengan Comfort Theory?",
      "options": [
        "Karena kenyamanan tidak identik dengan membuat pasien pasif, serta tidak boleh mengalahkan keselamatan dan otonomi partisipasi pasien",
        "Karena Comfort Theory melarang penggunaan obat analgesik atau sedatif dalam dosis berapa pun",
        "Karena Kolcaba memandang kebisingan ruangan sebagai stimulus yang harus dipertahankan agar pasien tetap terjaga",
        "Karena sedasi dosis tinggi hanya boleh diberikan tanpa persetujuan pasien maupun keluarga",
        "Karena kenyamanan fisik selalu lebih rendah nilainya dibandingkan penghematan listrik bel panggilan"
      ],
      "correct": 0,
      "answerText": "Karena kenyamanan tidak identik dengan membuat pasien pasif, serta tidak boleh mengalahkan keselamatan dan otonomi partisipasi pasien",
      "explanation": "Buku BAB 11 menegaskan bahwa intervensi kenyamanan tidak identik dengan membuat pasien pasif, dan kritik muncul jika kenyamanan dipahami sebagai tujuan yang mengalahkan keselamatan atau otonomi. Sedasi berlebihan dapat membuat pasien tampak tenang, tetapi mengurangi partisipasi dan membahayakan keselamatan.",
      "chapter": "BAB 11",
      "tm": 12,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 672,
      "text": "[Kasus] Di sebuah puskesmas pedesaan, angka kunjungan skrining infeksi menular dan kesehatan reproduksi sangat rendah karena warga merasa malu ruang periksanya terdengar dari ruang tunggu, petugas menggunakan istilah medis yang sulit dipahami, dan jam buka layanan bertepatan dengan jam kerja petani di ladang. Berdasarkan aplikasi komunitas Comfort Theory pada buku BAB 11, langkah perbaikan yang paling tepat adalah...",
      "options": [
        "Menutup layanan skrining karena masyarakat dianggap tidak peduli pada kesehatan",
        "Menata ruang pelayanan yang menghormati privasi (konteks lingkungan), menggunakan bahasa yang ramah budaya/bebas stigma (sosiokultural), dan menyesuaikan jadwal layanan dengan jam kerja warga",
        "Mewajibkan warga membayar denda apabila tidak hadir pada jam kerja pagi hari",
        "Memasang pengeras suara di ruang tunggu untuk memanggil diagnosis pasien secara terbuka",
        "Mengganti seluruh sesi konsultasi dengan pembagian selebaran teks medis tanpa tatap muka"
      ],
      "correct": 1,
      "answerText": "Menata ruang pelayanan yang menghormati privasi (konteks lingkungan), menggunakan bahasa yang ramah budaya/bebas stigma (sosiokultural), dan menyesuaikan jadwal layanan dengan jam kerja warga",
      "explanation": "Dalam buku BAB 11 dijelaskan bahwa di komunitas, kenyamanan berkaitan erat dengan akses, stigma, bahasa, dan lingkungan layanan. Ruang pelayanan yang menghormati privasi serta jadwal yang sesuai pekerjaan dapat meningkatkan kenyamanan dan keterlibatan masyarakat.",
      "chapter": "BAB 11",
      "tm": 12,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 673,
      "text": "Dalam kerangka konseptual Kolcaba, konsep 'Integritas Institusi' (Institutional Integrity) dan 'Kenyamanan Perawat' saling berkaitan erat karena...",
      "options": [
        "Integritas institusi hanya diukur dari kemewahan gedung depan dan warna logo rumah sakit",
        "Perawat dituntut memberikan kenyamanan tanpa peduli apakah lingkungan kerjanya aman atau memiliki sumber daya",
        "Organisasi yang mempertahankan praktik bermutu, etis, dan menciptakan lingkungan kerja yang aman/manusiawi bagi perawat akan memampukan perawat memberikan asuhan penuh perhatian yang meningkatkan hasil pasien",
        "Kenyamanan perawat berarti perawat bebas meninggalkan ruang rawat kapan saja tanpa serah terima tugas",
        "Integritas institusi mengharuskan pemotongan waktu komunikasi perawat-pasien demi menekan biaya operasional"
      ],
      "correct": 2,
      "answerText": "Organisasi yang mempertahankan praktik bermutu, etis, dan menciptakan lingkungan kerja yang aman/manusiawi bagi perawat akan memampukan perawat memberikan asuhan penuh perhatian yang meningkatkan hasil pasien",
      "explanation": "Buku BAB 11 menjelaskan bahwa integritas institusi berarti organisasi mempertahankan praktik yang bermutu, etis, dan berkelanjutan. Kenyamanan perawat juga perlu diperhatikan karena lingkungan kerja yang tidak aman menyulitkan pemberian perawatan penuh perhatian.",
      "chapter": "BAB 11",
      "tm": 12,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 674,
      "text": "[Kasus] Seorang pasien pascaoperasi merasa tenang dan puas setelah keluarga diizinkan mendampinginya sesuai budaya kekeluargaan setempat serta perawat menjelaskan prosedur perawatan dalam bahasa daerah yang mudah dimengerti. Jika dipetakan ke dalam matriks taksonomi 3×4 Kolcaba, kondisi tersebut paling tepat berada pada sel...",
      "options": [
        "Relief pada konteks fisik",
        "Transcendence pada konteks lingkungan fisik",
        "Relief pada konteks oksigenasi",
        "Ease pada konteks sosiokultural (sosial)",
        "Stressor residual pada mode fungsi peran"
      ],
      "correct": 3,
      "answerText": "Ease pada konteks sosiokultural (sosial)",
      "explanation": "Ease adalah kondisi tenang dan puas secara umum, sedangkan dukungan keluarga, bahasa, dan tradisi berada pada konteks sosiokultural/sosial. Dengan demikian, perasaan tenang setelah didampingi keluarga dan dihargai budayanya merupakan Ease pada konteks Sosiokultural.",
      "chapter": "BAB 11",
      "tm": 12,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 675,
      "text": "[Kasus] Berdasarkan Latihan Soal Buku BAB 11 (q10), seorang pasien gagal jantung kronis merasa lebih mampu dan berdaya menjalani pengobatan jangka panjangnya setelah mendapatkan pendampingan spiritual, menemukan makna serta tujuan hidup baru, dan mampu bangkit melampaui keterbatasan fisiknya. Pencapaian kenyamanan pada kasus ini disebut...",
      "options": [
        "Relief fisik sesaat",
        "Ease lingkungan",
        "Adaptasi regulator otonom",
        "Reconstitution garis fleksibel",
        "Transcendence"
      ],
      "correct": 4,
      "answerText": "Transcendence",
      "explanation": "Sesuai Latihan Soal Buku BAB 11 (q03 & q10), transcendence adalah kemampuan individu untuk bangkit dan melampaui masalah, ketidaknyamanan, atau kondisi sulit ketika masalah tersebut tidak dapat sepenuhnya dihilangkan, dengan menemukan makna, harapan, dan kekuatan.",
      "chapter": "BAB 11",
      "tm": 12,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 676,
      "text": "Berikut ini yang merupakan salah satu dari lima (5) asumsi utama Comfort Theory Katharine Kolcaba sesuai materi TM 12 dan buku BAB 11 adalah...",
      "options": [
        "Manusia memberikan respons holistik terhadap rangsangan yang kompleks, dan kenyamanan merupakan hasil holistik bernilai tambah yang relevan bagi disiplin keperawatan",
        "Kenyamanan hanya dibutuhkan oleh pasien paliatif menjelang akhir kehidupan dan tidak relevan bagi pasien bedah akut",
        "Manusia bersikap pasif terhadap ketidaknyamanan sehingga tidak pernah berupaya mencari kenyamanan secara aktif",
        "Peningkatan kenyamanan akan membuat pasien menolak terlibat dalam perilaku pencarian kesehatan (health-seeking behavior)",
        "Pemberdayaan pasien untuk aktif memilih intervensi kenyamanan akan menurunkan tingkat kepuasan terhadap institusi"
      ],
      "correct": 0,
      "answerText": "Manusia memberikan respons holistik terhadap rangsangan yang kompleks, dan kenyamanan merupakan hasil holistik bernilai tambah yang relevan bagi disiplin keperawatan",
      "explanation": "Lima asumsi utama teori Kolcaba menegaskan bahwa: (1) manusia memberi respons holistik terhadap rangsangan kompleks, (2) kenyamanan adalah hasil holistik bernilai tambah dalam disiplin keperawatan, (3) kenyamanan adalah kebutuhan dasar yang diupayakan secara aktif, (4) peningkatan kenyamanan memperkuat health-seeking behavior, dan (5) pasien yang diberdayakan aktif lebih puas terhadap layanan institusi.",
      "chapter": "BAB 11",
      "tm": 12,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 677,
      "text": "[Kasus] Seorang perawat memberikan penjelasan langkah demi langkah mengenai tahapan latihan jalan pascaoperasi, mendengarkan kekhawatiran pasien dengan penuh empati, memberikan penguatan harapan yang realistis, dan menyusun jadwal pemulihan bersama pasien. Dalam tiga kategori intervensi kenyamanan Kolcaba, tindakan perawat tersebut merupakan...",
      "options": [
        "Tindakan teknis medis invasif semata",
        "Coaching (pemberian informasi, dukungan, harapan, dan perencanaan)",
        "Pengaturan suhu dan pencahayaan ruang rawat",
        "Pemberian sedasi farmakologis dosis tinggi",
        "Audit keuangan integritas institusi"
      ],
      "correct": 1,
      "answerText": "Coaching (pemberian informasi, dukungan, harapan, dan perencanaan)",
      "explanation": "Dalam buku BAB 11 (dan Latihan Soal q07), coaching dalam Comfort Theory mencakup pemberian informasi, dukungan emosional, penguatan harapan, pendampingan, dan penyusunan rencana bersama pasien.",
      "chapter": "BAB 11",
      "tm": 12,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 678,
      "text": "[Kasus] Pada gambar dan uraian 'Teori Keseimbangan Kenyamanan Katharine Kolcaba' di buku BAB 11, kenyamanan digambarkan sebagai keadaan seimbang yang menghubungkan empat konteks pengalaman (pengalaman hidup, lingkungan, status kesehatan, nilai dan budaya) dengan hasil akhir berupa...",
      "options": [
        "Hilangnya seluruh peran keluarga dalam perawatan pasien di rumah sakit",
        "Ketergantungan total pasien terhadap penggunaan alat bantu medis seumur hidup",
        "Pencapaian kenyamanan, pertumbuhan, kesehatan, dan peningkatan kualitas hidup melalui intervensi keperawatan",
        "Penyeragaman prosedur perawatan tanpa mempertimbangkan nilai maupun budaya pasien",
        "Penghentian evaluasi subjektif setelah skor laboratorium dinyatakan normal"
      ],
      "correct": 2,
      "answerText": "Pencapaian kenyamanan, pertumbuhan, kesehatan, dan peningkatan kualitas hidup melalui intervensi keperawatan",
      "explanation": "Paragraf penjelasan Gambar Teori Keseimbangan Kenyamanan Katharine Kolcaba pada buku BAB 11 merangkum konteks kenyamanan (pengalaman hidup, lingkungan, status kesehatan, nilai dan budaya), kenyamanan sebagai keadaan seimbang, hasil (pencapaian kenyamanan, pertumbuhan, kesehatan, dan kualitas hidup), serta intervensi keperawatan.",
      "chapter": "BAB 11",
      "tm": 12,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 679,
      "text": "[Kasus] Seorang pasien pascaoperasi mengeluh mual hebat dan nyeri luka insisi. Setelah perawat berkolaborasi memberikan antiemetik dan analgesik serta mengatur posisi semi-Fowler yang menyangga area insisi, pasien mengatakan rasa mual dan nyerinya mereda. Dalam taksonomi Kolcaba, perubahan dari ketidaknyamanan spesifik yang teratasi ini merupakan...",
      "options": [
        "Transcendence pada konteks sosiokultural",
        "Ease pada konteks lingkungan eksternal",
        "Institutional integrity pada konteks organisasi",
        "Relief pada konteks fisik",
        "Coaching pada konteks spiritual"
      ],
      "correct": 3,
      "answerText": "Relief pada konteks fisik",
      "explanation": "Relief adalah kondisi ketika kebutuhan kenyamanan spesifik (seperti nyeri akut atau mual pascaoperasi) telah terpenuhi/teratasi, dan karena berkaitan dengan sensasi tubuh serta fungsi fisiologis, maka berada pada konteks fisik.",
      "chapter": "BAB 11",
      "tm": 12,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 680,
      "text": "[Kasus] Pada pasien penyakit terminal yang sudah tidak memungkinkan lagi mencapai kesembuhan biologis, perawat bersama keluarga memastikan nyeri terkendali, suasana kamar tenang, ritual keagamaan yang diinginkan pasien terpenuhi, dan keputusan akhir hayat pasien dihormati. Menurut buku BAB 11, pencapaian kenyamanan pada situasi ini mengarah pada hasil perilaku pencarian kesehatan (HSB) berupa...",
      "options": [
        "Perilaku eksternal kembali bekerja penuh waktu di pabrik",
        "Penolakan terhadap seluruh bentuk dukungan spiritual dan keluarga",
        "Peningkatan agresivitas tindakan invasif yang tidak diinginkan pasien",
        "Penghapusan otonomi pasien dalam memilih pendamping keluarga",
        "Kematian yang damai dan bermartabat (peaceful death)"
      ],
      "correct": 4,
      "answerText": "Kematian yang damai dan bermartabat (peaceful death)",
      "explanation": "Buku BAB 11 menjelaskan bahwa pada kondisi paliatif/akhir kehidupan ketika penyembuhan tidak lagi mungkin, transcendence dan intervensi kenyamanan mendukung hasil bermakna berupa kematian yang damai (peaceful death) dengan tetap menjaga makna, hubungan, pilihan, dan martabat.",
      "chapter": "BAB 11",
      "tm": 12,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    }
  ],

  "BAB 12": [
    {
      "id": 681,
      "text": "Nola J. Pender lahir pada tahun 1941, memperkenalkan Health Promotion Model (HPM) pada awal 1980-an, dan menulis buku rujukan utama 'Health Promotion in Nursing Practice'. Berdasarkan subbab Sumber Teoretis pada buku BAB 12 (TM 13), dua teori psikologi perilaku yang menjadi fondasi utama pengembangan Health Promotion Model adalah...",
      "options": [
        "Teori Pembelajaran Sosial (Social Learning/Cognitive Theory) dari Albert Bandura dan Teori Nilai-Harapan (Expectancy-Value Theory) dari Norman Feather",
        "Teori Tingkat Adaptasi (Adaptation-Level Theory) dari Harry Helson dan Psikologi Gestalt",
        "Teori Interpersonal Psikodinamika dari Harry Stack Sullivan dan Teori Stres Hans Selye",
        "Teori Hierarki Kebutuhan Fisiologis dan Teori Miasma Sanitasi Lingkungan Abad ke-19",
        "Teori Sistem Tertutup Mekanistik dan Teori Kepatuhan Otoriter Birokrasi"
      ],
      "correct": 0,
      "answerText": "Teori Pembelajaran Sosial (Social Learning/Cognitive Theory) dari Albert Bandura dan Teori Nilai-Harapan (Expectancy-Value Theory) dari Norman Feather",
      "explanation": "Buku BAB 12 (TM 13) menyatakan secara eksplisit bahwa Nola Pender (lahir 1941, penulis 'Health Promotion in Nursing Practice') dipengaruhi oleh teori pembelajaran sosial (Bandura) dan teori nilai-harapan (expectancy-value theory).",
      "chapter": "BAB 12",
      "tm": 13,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 682,
      "text": "Dalam buku BAB 12 (subbab Asumsi Utama Health Promotion Model), dijelaskan bahwa perceived self-efficacy (keyakinan seseorang bahwa ia mampu melakukan tindakan sehat) dapat ditingkatkan melalui empat sumber utama, yaitu...",
      "options": [
        "Ancaman hukuman finansial, isolasi sosial, pembatasan informasi, dan paksaan sepihak",
        "Pengalaman berhasil (mastery), contoh keberhasilan dari orang sebaya (modeling), dukungan verbal, serta pengelolaan respons fisik dan emosi",
        "Pemberian sedasi, pengambilalihan seluruh aktivitas oleh keluarga, penutupan akses digital, dan penghapusan target",
        "Peningkatan biaya layanan, penambahan jarak fasilitas kesehatan, penggandaan jam kerja, dan pengurangan waktu tidur",
        "Penetapan target yang sangat tinggi sekaligus pada minggu pertama tanpa pemantauan maupun umpan balik"
      ],
      "correct": 1,
      "answerText": "Pengalaman berhasil (mastery), contoh keberhasilan dari orang sebaya (modeling), dukungan verbal, serta pengelolaan respons fisik dan emosi",
      "explanation": "Paragraf Asumsi Utama pada buku BAB 12 merinci empat sumber peningkatan efikasi diri menurut Pender: (1) pengalaman berhasil, (2) contoh dari orang sebaya, (3) dukungan verbal, serta (4) pengelolaan respons fisik dan emosi.",
      "chapter": "BAB 12",
      "tm": 13,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 683,
      "text": "[Kasus] Seorang perawat komunitas di wilayah pertanian mendapati banyak petani tidak memakai alat pelindung diri (APD) saat menyemprot pestisida meskipun sudah pernah diberi penyuluhan tentang bahaya keracunan. Berdasarkan aplikasi agronursing Health Promotion Model pada buku BAB 12, faktor-faktor yang wajib dikaji dan dipecahkan oleh perawat agar perubahan perilaku berhasil adalah...",
      "options": [
        "Mengulang ceramah bahaya racun dengan istilah kimia yang lebih rumit tanpa menanyakan keluhan petani",
        "Menyimpulkan bahwa petani tidak memiliki motivasi hidup dan menghentikan program kesehatan kerja",
        "Menilai hambatan nyata (rasa panas/gerah, kenyamanan gerak, biaya, ketersediaan APD di desa) serta norma rekan kerja di kelompok tani, lalu mencari solusi APD yang sejuk dan terjangkau bersama petani",
        "Melaporkan petani ke aparat desa agar dikenai sanksi tanpa menyediakan akses APD yang layak",
        "Meminta petani berhenti bercocok tanam secara permanen selama musim kemarau"
      ],
      "correct": 2,
      "answerText": "Menilai hambatan nyata (rasa panas/gerah, kenyamanan gerak, biaya, ketersediaan APD di desa) serta norma rekan kerja di kelompok tani, lalu mencari solusi APD yang sejuk dan terjangkau bersama petani",
      "explanation": "Buku BAB 12 menjelaskan bahwa pada petani, promosi penggunaan alat pelindung perlu menilai panas, kenyamanan, biaya, ketersediaan, dan norma rekan kerja. Edukasi risiko tanpa solusi terhadap hambatan nyata (perceived barriers) kemungkinan tidak efektif.",
      "chapter": "BAB 12",
      "tm": 13,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 684,
      "text": "[Kasus] Seorang pasien hipertensi telah berkomitmen melakukan jalan cepat setiap pukul 16.30 sepulang kerja. Namun pada minggu saat musim panen tiba, jadwal kerjanya di lapangan berlangsung dari pagi hingga petang sehingga rencana olahraganya terhenti. Dalam kerangka Health Promotion Model Pender (dan Latihan Soal Buku BAB 12 q05), faktor yang mengganggu komitmen rencana tindakan tersebut dinamakan...",
      "options": [
        "Perceived benefits yang meningkat tajam",
        "Activity-related affect yang positif",
        "Prior related behavior yang mendukung kebiasaan",
        "Immediate competing demands (tuntutan bersaing dengan kendali rendah yang mengganggu komitmen rencana)",
        "Self-efficacy yang telah mencapai tingkat tertinggi"
      ],
      "correct": 3,
      "answerText": "Immediate competing demands (tuntutan bersaing dengan kendali rendah yang mengganggu komitmen rencana)",
      "explanation": "Sesuai buku BAB 12 dan Latihan Soal q05 ('Rencana olahraga gagal saat musim panen'), komitmen terhadap rencana tindakan dapat terganggu oleh tuntutan bersaing (competing demands) seperti kewajiban kerja musim panen atau tanggung jawab darurat keluarga.",
      "chapter": "BAB 12",
      "tm": 13,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 685,
      "text": "[Kasus] Saat melakukan pengkajian promosi kesehatan, perawat mendapati seorang pasien perokok merasa bimbang: di satu sisi ia ingin napasnya lebih bugar dan menghemat uang, namun di sisi lain ia takut stres dan cemas jika berhenti merokok. Berdasarkan buku BAB 12 (subbab Aplikasi dalam Keperawatan), pendekatan komunikasi yang paling tepat digunakan perawat untuk membantu menggali dan mengurai ambivalensi pasien tersebut adalah...",
      "options": [
        "Menggurui pasien dengan nada marah dan menakut-nakuti bahwa ia pasti segera meninggal",
        "Memaksa pasien menandatangani surat perjanjian sepihak tanpa mendengarkan hambatannya",
        "Mengabaikan keraguan pasien dan langsung menutup sesi konsultasi",
        "Memberikan target ekstrem yang tidak realistis tanpa rencana dukungan",
        "Menggunakan percakapan motivasional (motivational interviewing) untuk menggali manfaat yang bermakna, hambatan, rasa mampu, dan menyusun langkah realistis"
      ],
      "correct": 4,
      "answerText": "Menggunakan percakapan motivasional (motivational interviewing) untuk menggali manfaat yang bermakna, hambatan, rasa mampu, dan menyusun langkah realistis",
      "explanation": "Buku BAB 12 menyatakan bahwa pengkajian promosi kesehatan dimulai dari perilaku sebelumnya dan tujuan pasien; perawat menanyakan manfaat yang diharapkan, hambatan, rasa mampu, dukungan, dan kondisi lingkungan, serta menggunakan percakapan motivasional (motivational interviewing) untuk membantu menggali ambivalensi.",
      "chapter": "BAB 12",
      "tm": 13,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 686,
      "text": "Buku BAB 12 memberikan catatan kritis mengenai pengembangan dan penerapan Health Promotion Model agar tidak jatuh pada ketidakadilan kesehatan, yaitu...",
      "options": [
        "Model Pender berfokus pada pilihan dan motivasi, sehingga jika digunakan secara sempit berisiko mengabaikan struktur sosial (kemiskinan, kebijakan kerja, akses lingkungan); pendekatan yang adil harus menggabungkan intervensi individu dengan perubahan lingkungan dan kebijakan",
        "Model Pender hanya boleh diterapkan pada masyarakat berpenghasilan tinggi di perkotaan yang memiliki keanggotaan pusat kebugaran",
        "Perawat tidak boleh bekerja sama dengan pemimpin lokal maupun kelompok masyarakat karena promosi kesehatan adalah urusan pribadi semata",
        "Pengetahuan teoritis pasien sudah pasti cukup untuk mengubah perilaku meskipun lingkungan tempat tinggalnya berbahaya dan miskin sumber daya",
        "Teknologi aplikasi digital wajib dipaksakan kepada seluruh lansia tanpa mempertimbangkan literasi maupun akses perangkat"
      ],
      "correct": 0,
      "answerText": "Model Pender berfokus pada pilihan dan motivasi, sehingga jika digunakan secara sempit berisiko mengabaikan struktur sosial (kemiskinan, kebijakan kerja, akses lingkungan); pendekatan yang adil harus menggabungkan intervensi individu dengan perubahan lingkungan dan kebijakan",
      "explanation": "Pada subbab Pengembangan Teori buku BAB 12 (serta Latihan Soal q08), ditegaskan bahwa perilaku tidak selalu bebas: kemiskinan, kebijakan kerja, dan akses lingkungan dapat membatasi pilihan. Pendekatan yang adil menggabungkan intervensi individu dengan perubahan lingkungan dan advokasi kebijakan keselamatan.",
      "chapter": "BAB 12",
      "tm": 13,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 687,
      "text": "Dalam struktur Health Promotion Model Nola J. Pender, kelompok komponen 'Karakteristik dan Pengalaman Individu' (Individual Characteristics and Experiences) terdiri atas...",
      "options": [
        "Manfaat yang dirasakan (perceived benefits) dan hambatan yang dirasakan (perceived barriers)",
        "Perilaku sebelumnya (prior related behavior) serta faktor personal yang mencakup faktor biologis, psikologis, dan sosiokultural",
        "Tuntutan bersaing (competing demands) dan preferensi bersaing (competing preferences)",
        "Umpan balik penguat (reinforcing loop) dan umpan balik penyeimbang (balancing loop)",
        "Fase orientasi, fase identifikasi, fase eksploitasi, dan fase resolusi"
      ],
      "correct": 1,
      "answerText": "Perilaku sebelumnya (prior related behavior) serta faktor personal yang mencakup faktor biologis, psikologis, dan sosiokultural",
      "explanation": "Buku BAB 12 menjelaskan bahwa karakteristik serta pengalaman individu meliputi perilaku sebelumnya (prior related behavior, yang membentuk kebiasaan, efikasi diri, dan harapan) serta faktor personal biologis, psikologis, dan sosiokultural.",
      "chapter": "BAB 12",
      "tm": 13,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 688,
      "text": "[Kasus] Seorang ibu rumah tangga mencoba dua jenis latihan fisik untuk menurunkan risiko metabolik. Saat dipaksa berlari di atas treadmill sendirian, ia merasa bosan, tertekan, dan enggan mengulanginya; namun saat mengikuti senam irama bersama tetangga di balai desa, ia merasa gembira, bugar, dan selalu menantikan jadwal berikutnya. Dalam teori Pender, perasaan sebelum, selama, dan setelah aktivitas yang menentukan keberlanjutan perilaku tersebut disebut...",
      "options": [
        "Perceived barriers struktural",
        "Biological personal factors",
        "Activity-related affect (afek yang berkaitan dengan aktivitas)",
        "Wholly compensatory demand",
        "Extrinsically forced compliance"
      ],
      "correct": 2,
      "answerText": "Activity-related affect (afek yang berkaitan dengan aktivitas)",
      "explanation": "Buku BAB 12 mendefinisikan activity-related affect sebagai perasaan subjektif sebelum, selama, dan setelah tindakan. Aktivitas yang menimbulkan perasaan menyenangkan (afek positif) jauh lebih mungkin dipertahankan dalam jangka panjang.",
      "chapter": "BAB 12",
      "tm": 13,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 689,
      "text": "[Kasus] Ketika merancang intervensi promosi nutrisi sehat bagi keluarga buruh tani, perawat tidak hanya menjelaskan kandungan gizi sayuran dan protein, tetapi juga memetakan harga bahan pangan di pasar lokal, ketersediaan bahan di kebun pekarangan, kebiasaan rasa masakan keluarga, serta keterbatasan waktu memasak sebelum berangkat ke sawah. Langkah perawat ini sesuai dengan prinsip buku BAB 12 yaitu...",
      "options": [
        "Mengabaikan faktor sosiokultural dan ekonomi agar materi penyuluhan tetap seragam",
        "Menyalahkan keluarga karena tidak membeli bahan makanan impor yang mahal",
        "Menggantikan seluruh proses memasak keluarga dengan pemberian nutrisi parenteral",
        "Menurunkan hambatan nyata (perceived barriers) dan menyelaraskan rencana dengan pengaruh interpersonal serta situasional kehidupan sehari-hari pasien",
        "Menghapus komitmen rencana tindakan agar keluarga tidak memiliki target perubahan"
      ],
      "correct": 3,
      "answerText": "Menurunkan hambatan nyata (perceived barriers) dan menyelaraskan rencana dengan pengaruh interpersonal serta situasional kehidupan sehari-hari pasien",
      "explanation": "Pada buku BAB 12 dijelaskan bahwa pada intervensi nutrisi, perawat wajib mempertimbangkan harga, ketersediaan, kebiasaan keluarga, serta waktu memasak agar rencana spesifik, fleksibel, menurunkan hambatan nyata, dan sesuai kehidupan nyata.",
      "chapter": "BAB 12",
      "tm": 13,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 690,
      "text": "[Kasus] Sebuah puskesmas ingin meluncurkan aplikasi pengingat minum tablet tambah darah dan pemantau aktivitas fisik pada ponsel remaja desa. Berdasarkan panduan pemanfaatan teknologi dalam buku BAB 12, prinsip yang wajib dipenuhi agar teknologi tersebut efektif mendukung promosi kesehatan adalah...",
      "options": [
        "Menjadikan kecanggihan fitur aplikasi sebagai tujuan akhir meskipun tidak ada remaja yang memakainya",
        "Mengirimkan puluhan notifikasi setiap jam tanpa memperhatikan beban pengguna",
        "Mengabaikan aspek privasi data kesehatan remaja demi kemudahan publikasi",
        "Mewajibkan pemakaian aplikasi berbayar bagi keluarga yang tidak memiliki akses internet",
        "Mempertimbangkan akses, literasi digital, privasi, dan beban pengguna karena teknologi adalah sarana pendukung, bukan tujuan"
      ],
      "correct": 4,
      "answerText": "Mempertimbangkan akses, literasi digital, privasi, dan beban pengguna karena teknologi adalah sarana pendukung, bukan tujuan",
      "explanation": "Buku BAB 12 menegaskan bahwa teknologi dapat mendukung pengingat dan pemantauan, namun desainnya harus mempertimbangkan akses, literasi, privasi, dan beban pengguna; teknologi adalah sarana, bukan tujuan.",
      "chapter": "BAB 12",
      "tm": 13,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 691,
      "text": "[Kasus] Berdasarkan Latihan Soal Buku BAB 12 (q03 & q04), dukungan dan norma dari teman sesama anggota kelompok tani untuk memakai masker saat menyemprot pestisida, dibanding ketersediaan jalur berjalan kaki yang aman dan fasilitas cuci tangan di ladang, secara berurutan merupakan contoh dari...",
      "options": [
        "Pengaruh interpersonal (interpersonal influences) dan pengaruh situasional (situational influences)",
        "Pengaruh situasional dan faktor biologis genetik",
        "Tuntutan bersaing dan garis resistensi internal",
        "Stimulus residual dan mekanisme regulator",
        "Fase resolusi dan peran surrogate"
      ],
      "correct": 0,
      "answerText": "Pengaruh interpersonal (interpersonal influences) dan pengaruh situasional (situational influences)",
      "explanation": "Sesuai Latihan Soal Buku BAB 12 (q03 & q04), norma dan dukungan teman kelompok tani merupakan pengaruh interpersonal (dari keluarga, teman sebaya, tenaga kesehatan), sedangkan kondisi lingkungan fisik seperti ketersediaan jalur berjalan yang aman merupakan pengaruh situasional.",
      "chapter": "BAB 12",
      "tm": 13,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 692,
      "text": "[Kasus] Seorang mahasiswa sudah menyusun jadwal tidur pukul 22.00 agar bugar saat praktik klinik pagi, namun pada pukul 21.50 ia melihat notifikasi permainan daring di ponselnya dan memilih bermain hingga pukul 01.00 dini hari. Dalam model Pender, faktor yang mengalahkan komitmen rencana tindakan meskipun berada di bawah kendali penuh individu tersebut disebut...",
      "options": [
        "Immediate competing demands yang tidak dapat dikendalikan",
        "Immediate competing preferences (preferensi bersaing yang dapat dikendalikan namun dipilih karena terasa lebih menarik sesaat)",
        "Prior related behavior yang positif",
        "Perceived self-efficacy terhadap kebersihan tidur",
        "Institutional integrity rumah sakit"
      ],
      "correct": 1,
      "answerText": "Immediate competing preferences (preferensi bersaing yang dapat dikendalikan namun dipilih karena terasa lebih menarik sesaat)",
      "explanation": "Dalam Health Promotion Model Pender, competing preferences adalah perilaku alternatif dengan tingkat kendali pribadi yang tinggi (seperti memilih menonton/bermain gawai atau mengonsumsi makanan cepat saji) yang menggagalkan rencana tindakan sehat pada saat terakhir.",
      "chapter": "BAB 12",
      "tm": 13,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 693,
      "text": "Mengapa dalam Health Promotion Model Pender (Latihan Soal Buku BAB 12 q07), pengkajian terhadap 'perilaku terkait kesehatan sebelumnya' (prior related behavior) sangat penting dilakukan pada awal perencanaan asuhan?",
      "options": [
        "Karena perilaku masa lalu sama sekali tidak pernah bisa diubah oleh intervensi keperawatan",
        "Karena perilaku sebelumnya hanya dibutuhkan untuk mengisi kolom administrasi klaim asuransi",
        "Karena pengalaman dan perilaku masa lalu membentuk kekuatan kebiasaan, persepsi hambatan, efikasi diri awal, serta harapan pasien terhadap perilaku berikutnya",
        "Karena perilaku masa lalu secara otomatis menentukan diagnosis medis laboratorium tanpa pemeriksaan fisik",
        "Karena pasien yang pernah gagal berolahraga di masa lalu dilarang diberikan edukasi promosi kesehatan"
      ],
      "correct": 2,
      "answerText": "Karena pengalaman dan perilaku masa lalu membentuk kekuatan kebiasaan, persepsi hambatan, efikasi diri awal, serta harapan pasien terhadap perilaku berikutnya",
      "explanation": "Buku BAB 12 menjelaskan bahwa perilaku masa lalu (prior related behavior) berdampak langsung maupun tidak langsung pada perilaku promosi kesehatan karena membentuk kebiasaan, efikasi diri, persepsi hambatan, dan harapan.",
      "chapter": "BAB 12",
      "tm": 13,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 694,
      "text": "[Kasus] Seorang perawat memberikan edukasi aktivitas fisik kepada pasien diabetes melitus sambil membantu menetapkan target bertahap yang realistis (mulai 10 menit jalan pagi 3 kali seminggu), mendampingi latihan awal, dan memuji kemajuan pasien. Berdasarkan Latihan Soal Buku BAB 12 (q09), tindakan perawat tersebut terutama bertujuan untuk meningkatkan...",
      "options": [
        "Perceived barriers (hambatan yang dirasakan)",
        "Stressor interpersonal dalam keluarga",
        "Defisit perawatan diri total",
        "Perceived self-efficacy (keyakinan diri pasien mampu menjalankan perilaku sehat secara berkelanjutan)",
        "Ketergantungan jangka panjang pasien kepada perawat"
      ],
      "correct": 3,
      "answerText": "Perceived self-efficacy (keyakinan diri pasien mampu menjalankan perilaku sehat secara berkelanjutan)",
      "explanation": "Sesuai Latihan Soal Buku BAB 12 (q09), penetapan tujuan bertahap yang realistis dan pendampingan keberhasilan bertujuan meningkatkan perceived self-efficacy, yakni keyakinan individu terhadap kemampuannya melakukan perilaku promosi kesehatan.",
      "chapter": "BAB 12",
      "tm": 13,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 695,
      "text": "Perbedaan mendasar antara paradigma Health Promotion Model Nola J. Pender dengan model pencegahan penyakit yang semata-mata mengandalkan ancaman rasa takut (fear/threat-based disease avoidance) adalah...",
      "options": [
        "Model Pender hanya dapat digunakan setelah pasien mengalami komplikasi organ stadium akhir",
        "Model Pender mewajibkan adanya rasa takut terhadap kematian akut agar seseorang mau berolahraga",
        "Model Pender menolak peran dukungan keluarga dan lingkungan dalam perubahan perilaku",
        "Model Pender hanya berfokus pada kepatuhan minum obat antibiotik di ruang intensif",
        "Model Pender tidak menunggu munculnya penyakit atau ketakutan spesifik, melainkan berfokus pada motivasi positif untuk mengaktualisasikan potensi kesehatan dan kesejahteraan sepanjang rentang kehidupan"
      ],
      "correct": 4,
      "answerText": "Model Pender tidak menunggu munculnya penyakit atau ketakutan spesifik, melainkan berfokus pada motivasi positif untuk mengaktualisasikan potensi kesehatan dan kesejahteraan sepanjang rentang kehidupan",
      "explanation": "Pada Pendahuluan buku BAB 12 dijelaskan bahwa Health Promotion Model tidak menunggu munculnya penyakit, melainkan berfokus pada proses positif yang mendorong seseorang memilih dan mempertahankan tindakan yang meningkatkan kesejahteraan (well-being).",
      "chapter": "BAB 12",
      "tm": 13,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    }
  ],

  "BAB 13": [
    {
      "id": 696,
      "text": "Hildegard E. Peplau lahir pada tahun 1909, memiliki latar belakang keperawatan, psikologi, serta pendidikan, dan pengalamannya pada pelayanan kesehatan jiwa serta Perang Dunia II sangat memengaruhi pemikirannya. Tonggak sejarah kontribusi Peplau yang diterbitkan pada tahun 1952 dan memperkuat penggunaan hubungan interpersonal sebagai proses profesional mandiri perawat adalah buku berjudul...",
      "options": [
        "Interpersonal Relations in Nursing",
        "Nursing: Concepts of Practice",
        "Health Promotion in Nursing Practice",
        "The Nature of Nursing: A Definition and Its Implications",
        "Theory of Comfort and Institutional Integrity"
      ],
      "correct": 0,
      "answerText": "Interpersonal Relations in Nursing",
      "explanation": "Buku BAB 13 (TM 14) menjelaskan bahwa Hildegard Peplau lahir pada tahun 1909 dan menerbitkan buku 'Interpersonal Relations in Nursing' pada tahun 1952 yang menjadi fondasi keperawatan psikiatri dan hubungan terapeutik modern.",
      "chapter": "BAB 13",
      "tm": 14,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 697,
      "text": "Dalam subbab Sumber Teoretis buku BAB 13, Peplau dipengaruhi oleh teori interpersonal, psikodinamika, pembelajaran, dan perkembangan. Bagaimana teori Peplau memandang hubungan antara tingkat kecemasan pasien dengan persepsi dan kemampuan belajarnya?",
      "options": [
        "Kecemasan sama sekali tidak memengaruhi fokus persepsi maupun daya tangkap pasien terhadap edukasi",
        "Kecemasan memengaruhi luas-sempitnya persepsi dan kemampuan belajar pasien, sehingga perawat perlu membantu pasien mengenali serta mengelola kecemasan agar pembelajaran dan pertumbuhan dapat terjadi",
        "Semakin panik dan berat tingkat kecemasan pasien, semakin luas dan tajam kemampuan pasien memahami penjelasan medis yang rumit",
        "Perawat harus mengabaikan kecemasan pasien dan langsung memaksakan materi edukasi tertulis",
        "Kecemasan hanya dapat diatasi dengan memutus komunikasi interpersonal antara perawat dan pasien"
      ],
      "correct": 1,
      "answerText": "Kecemasan memengaruhi luas-sempitnya persepsi dan kemampuan belajar pasien, sehingga perawat perlu membantu pasien mengenali serta mengelola kecemasan agar pembelajaran dan pertumbuhan dapat terjadi",
      "explanation": "Buku BAB 13 menyatakan bahwa kecemasan dipandang memengaruhi persepsi dan kemampuan belajar; melalui hubungan terapeutik, perawat membantu pasien mengenali serta mengelola kecemasan sehingga pembelajaran dan pertumbuhan dapat berlangsung.",
      "chapter": "BAB 13",
      "tm": 14,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 698,
      "text": "Hildegard E. Peplau menguraikan enam (6) peran perawat yang dapat berganti sesuai dinamika fase hubungan terapeutik. Pasangan peran dan deskripsi tindakan yang paling akurat berdasarkan buku BAB 13 adalah...",
      "options": [
        "Stranger: memaksa pasien membuka seluruh rahasia pribadi sejak detik pertama tanpa perkenalan",
        "Surrogate: mengambil alih wewenang direktur rumah sakit dalam menyusun anggaran tahunan",
        "Stranger (menerima pasien dengan kesopanan tanpa prasangka), Resource person (memberi informasi spesifik), Teacher (membantu belajar), Leader (memfasilitasi partisipasi demokratis), Surrogate (menyadari proyeksi hubungan masa lalu), dan Counselor (membantu memahami makna pengalaman)",
        "Counselor: melakukan psikoterapi psikoanalisis mendalam di luar batas kewenangan kompetensi keperawatan tanpa rujukan",
        "Leader: mendikte seluruh keputusan hidup pasien secara otoriter tanpa melibatkan persetujuan pasien"
      ],
      "correct": 2,
      "answerText": "Stranger (menerima pasien dengan kesopanan tanpa prasangka), Resource person (memberi informasi spesifik), Teacher (membantu belajar), Leader (memfasilitasi partisipasi demokratis), Surrogate (menyadari proyeksi hubungan masa lalu), dan Counselor (membantu memahami makna pengalaman)",
      "explanation": "Pada subbab Peran Perawat menurut Peplau (buku BAB 13), diuraikan keenam peran: stranger (penerimaan dan kesopanan), resource person (memberi informasi), teacher (membantu belajar), leader (memfasilitasi partisipasi), surrogate (ketika pasien memproyeksikan hubungan masa lalu), dan counselor (membantu memahami pengalaman).",
      "chapter": "BAB 13",
      "tm": 14,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 699,
      "text": "[Kasus] Seorang perawat merasa sangat tersentuh oleh kisah seorang pasien lansia yang mirip dengan mendiang kakeknya, sehingga perawat mulai memberikan nomor telepon pribadinya, memperpanjang waktu kunjungan di luar jam dinas, dan merasa marah kepada keluarga pasien secara emosional. Berdasarkan buku BAB 13, fenomena psikologis yang sedang dialami perawat dan langkah profesional untuk mengelolanya adalah...",
      "options": [
        "Fase resolusi yang berhasil; perawat harus melanjutkan hubungan sosial tersebut tanpa batas",
        "Peran resource person yang optimal; perawat wajib mengambil alih hak perwalian hukum pasien",
        "Komunikasi terapeutik terbuka; perawat dianjurkan menceritakan seluruh kesedihan pribadinya kepada pasien",
        "Countertransference dan kekaburan batas profesional; perawat perlu menggunakan kesadaran diri (therapeutic use of self), melakukan refleksi, serta memanfaatkan supervisi klinis",
        "Adaptasi regulator fisiologis; perawat cukup menambah jam lembur di ruangan yang sama"
      ],
      "correct": 3,
      "answerText": "Countertransference dan kekaburan batas profesional; perawat perlu menggunakan kesadaran diri (therapeutic use of self), melakukan refleksi, serta memanfaatkan supervisi klinis",
      "explanation": "Buku BAB 13 menjelaskan bahwa penggunaan diri terapeutik mencakup kesadaran emosi, nilai, kekuatan, dan kerentanan; supervisi dan refleksi membantu perawat mengelola countertransference, kelelahan empati, serta konflik batas profesional.",
      "chapter": "BAB 13",
      "tm": 14,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 700,
      "text": "[Kasus] Seorang perawat puskesmas bekerja di desa pertanian kecil tempat ia tumbuh besar, sehingga banyak pasien yang datang berobat adalah tetangga, kerabat, atau anggota kelompok tani yang ia kenal secara sosial. Berdasarkan panduan buku BAB 13 mengenai batas ganda (dual relationships) di komunitas kecil, tindakan perawat yang paling tepat adalah...",
      "options": [
        "Menceritakan kondisi penyakit tetangga yang dirawatnya saat berkumpul di acara arisan desa",
        "Memberikan antrean prioritas dan obat tambahan khusus bagi kerabat dekatnya",
        "Menolak merawat seluruh warga desa yang pernah ia kenal secara sosial",
        "Menghapus seluruh dokumentasi rekam medis warga desa agar terlihat akrab",
        "Mengelola batas ganda secara sadar dengan menjaga privasi/kerahasiaan pasien, menjelaskan peran profesional saat pelayanan, menghindari favoritisme, dan berkonsultasi jika muncul konflik kepentingan"
      ],
      "correct": 4,
      "answerText": "Mengelola batas ganda secara sadar dengan menjaga privasi/kerahasiaan pasien, menjelaskan peran profesional saat pelayanan, menghindari favoritisme, dan berkonsultasi jika muncul konflik kepentingan",
      "explanation": "Pada buku BAB 13 (Aplikasi, Teknologi, dan Penerapan) dijelaskan bahwa dalam komunitas kecil, perawat mungkin mengenal pasien secara sosial sehingga batas ganda perlu dikelola: perawat menjaga privasi, menghindari favoritisme, dan berkonsultasi jika konflik muncul.",
      "chapter": "BAB 13",
      "tm": 14,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 701,
      "text": "[Kasus] Seorang pasien yang sedang berada pada fase kerja (eksploitasi) tiba-tiba mengalami perburukan klinis akut dan harus dipindahkan ke unit rawat lain dengan tim perawat yang baru. Berdasarkan prinsip non-linearitas fase hubungan Peplau dalam buku BAB 13, hal yang harus disadari dan dilakukan oleh perawat adalah...",
      "options": [
        "Fase hubungan tidak selalu linear; krisis atau pergantian perawat dapat mengembalikan kebutuhan fase orientasi, sehingga diperlukan penjelasan, serah terima, dan kesinambungan agar pasien tidak merasa ditinggalkan",
        "Pasien yang sudah pernah melewati fase orientasi di unit sebelumnya dilarang diberikan perkenalan atau penjelasan kontrak lagi",
        "Pergantian perawat secara otomatis mengakhiri seluruh proses keperawatan tanpa perlu rencana tindak lanjut",
        "Krisis klinis merupakan tanda bahwa hubungan terapeutik gagal total dan tidak perlu dilanjutkan",
        "Perawat lama harus menyembunyikan rencana kepindahan shift/unit agar pasien tidak bertanya"
      ],
      "correct": 0,
      "answerText": "Fase hubungan tidak selalu linear; krisis atau pergantian perawat dapat mengembalikan kebutuhan fase orientasi, sehingga diperlukan penjelasan, serah terima, dan kesinambungan agar pasien tidak merasa ditinggalkan",
      "explanation": "Buku BAB 13 menegaskan bahwa fase hubungan tidak selalu linear: krisis dapat mengembalikan kebutuhan orientasi, dan pergantian perawat memerlukan penjelasan serta kesinambungan agar pasien tidak merasa ditinggalkan.",
      "chapter": "BAB 13",
      "tm": 14,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 702,
      "text": "[Kasus] Ketika membuka sesi konsultasi keperawatan melalui layanan telehealth (video call), perawat langsung menanyakan riwayat gejala sensitif tanpa memeriksa siapa saja yang berada di ruangan pasien dan tanpa menjelaskan aturan komunikasi digital. Berdasarkan buku BAB 13, komponen fase orientasi telehealth yang terlewat dan wajib dilakukan sejak awal adalah...",
      "options": [
        "Meminta kata sandi akun media sosial pribadi dan rekening bank pasien",
        "Melakukan verifikasi identitas, memastikan privasi ruang komunikasi, menjelaskan keamanan platform, menyepakati rencana bila terjadi gangguan koneksi, serta menjelaskan batas waktu pesan",
        "Mengirimkan foto pribadi perawat untuk membangun pertemanan sosial di luar jam kerja",
        "Menjamin bahwa koneksi internet tidak akan pernah terputus tanpa menyiapkan nomor kontak darurat",
        "Merekam dan menyiarkan percakapan konsultasi ke publik tanpa persetujuan pasien"
      ],
      "correct": 1,
      "answerText": "Melakukan verifikasi identitas, memastikan privasi ruang komunikasi, menjelaskan keamanan platform, menyepakati rencana bila terjadi gangguan koneksi, serta menjelaskan batas waktu pesan",
      "explanation": "Buku BAB 13 (serta Latihan Soal q06) menyatakan bahwa dalam telehealth, fase orientasi memerlukan verifikasi identitas, kepastian privasi, penjelasan platform, rencana penanganan gangguan koneksi, dan batas pengiriman pesan.",
      "chapter": "BAB 13",
      "tm": 14,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 703,
      "text": "[Kasus] Saat pasien mengungkapkan rasa takut bahwa hasil biopsinya akan menunjukkan keganasan, seorang petugas berkata, 'Ibu tidak usah dipikirkan, semuanya pasti baik-baik saja kok, ayo kita bicarakan acara televisi saja.' Berdasarkan buku BAB 13, mengapa respons tersebut bersifat non-terapeutik?",
      "options": [
        "Karena menggunakan pertanyaan terbuka dan refleksi perasaan yang terlalu mendalam",
        "Karena membantu pasien memvalidasi makna kecemasannya secara objektif",
        "Karena memberikan harapan palsu (false reassurance) dan mengalihkan topik pembicaraan sehingga menutup ruang komunikasi terapeutik pasien",
        "Karena menerapkan diam terapeutik yang memberi waktu pasien menata emosinya",
        "Karena merangkum poin-poin kekhawatiran pasien sebelum merencanakan edukasi"
      ],
      "correct": 2,
      "answerText": "Karena memberikan harapan palsu (false reassurance) dan mengalihkan topik pembicaraan sehingga menutup ruang komunikasi terapeutik pasien",
      "explanation": "Buku BAB 13 menjelaskan bahwa komunikasi terapeutik menggunakan pertanyaan terbuka, refleksi, klarifikasi, fokus, diam, dan rangkuman; sedangkan respons seperti menggurui, memberi harapan palsu, atau mengubah topik dapat menutup komunikasi.",
      "chapter": "BAB 13",
      "tm": 14,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 704,
      "text": "Buku BAB 13 menekankan bahwa dalam menjalankan peran sebagai counselor (konselor keperawatan), perawat wajib memahami batas kompetensi profesionalnya, yang berarti...",
      "options": [
        "Perawat dilarang mendengarkan keluhan emosional atau kecemasan pasien di ruang rawat medikal-bedah",
        "Perawat umum bebas melakukan psikoterapi psikiatri mendalam tanpa pelatihan maupun kolaborasi",
        "Konseling keperawatan hanya bertujuan memberi nasihat moral sepihak kepada keluarga pasien",
        "Konseling keperawatan membantu pasien memahami dan mengintegrasikan pengalaman kesehatannya saat ini, namun bukan terapi psikologis mendalam jika berada di luar kewenangan sehingga perlu kolaborasi/rujukan",
        "Peran counselor hanya boleh dijalankan pada lima menit terakhir sebelum pasien pulang"
      ],
      "correct": 3,
      "answerText": "Konseling keperawatan membantu pasien memahami dan mengintegrasikan pengalaman kesehatannya saat ini, namun bukan terapi psikologis mendalam jika berada di luar kewenangan sehingga perlu kolaborasi/rujukan",
      "explanation": "Pada subbab Peran Perawat menurut Peplau (buku BAB 13), ditegaskan bahwa peran counselor membantu pasien memahami pengalaman kesehatannya, namun perawat perlu menyadari batas dan kompetensi karena konseling keperawatan bukan terapi psikologis mendalam jika berada di luar kewenangan.",
      "chapter": "BAB 13",
      "tm": 14,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 705,
      "text": "[Kasus] Seorang pasien remaja yang dirawat karena cedera berkata kepada perawat, 'Saya mau bercerita bahwa saya berniat menyakiti diri saya malam ini, tetapi Kakak harus berjanji tidak memberitahu siapa pun termasuk dokter.' Berdasarkan prinsip kerahasiaan dan dokumentasi pada buku BAB 13, sikap profesional perawat yang paling tepat adalah...",
      "options": [
        "Berjanji menyimpan rahasia tersebut sepenuhnya dan membiarkan pasien tanpa pengawasan keselamatan",
        "Memarahi pasien di depan pasien lain karena membuat perawat berada dalam posisi sulit",
        "Mengunggah cerita pasien ke grup media sosial untuk meminta pendapat teman",
        "Menulis opini yang menghakimi karakter moral pasien di dalam lembar rekam medis",
        "Menjelaskan secara jujur dan empatik bahwa kerahasiaan memiliki batas ketika ada risiko keselamatan serius, melaporkan melalui jalur tim klinis untuk perlindungan pasien, serta mendokumentasikan secara relevan, objektif, dan tidak menghakimi"
      ],
      "correct": 4,
      "answerText": "Menjelaskan secara jujur dan empatik bahwa kerahasiaan memiliki batas ketika ada risiko keselamatan serius, melaporkan melalui jalur tim klinis untuk perlindungan pasien, serta mendokumentasikan secara relevan, objektif, dan tidak menghakimi",
      "explanation": "Buku BAB 13 menegaskan bahwa kerahasiaan memiliki batas ketika ada risiko serius. Perawat menjelaskan batas tersebut sejak awal dan menyampaikan informasi yang diperlukan demi keselamatan melalui jalur profesional, serta mendokumentasikan data secara relevan, objektif, dan tidak menghakimi.",
      "chapter": "BAB 13",
      "tm": 14,
      "pack": "studi-kasus"
    },
    {
      "id": 706,
      "text": "[Kasus] Berdasarkan Latihan Soal Buku BAB 13 (q08), seorang pasien dewasa berbicara kepada perawat dengan nada merajuk dan berkata, 'Perawat ini cerewet sekali mengatur jadwal makan saya, persis seperti ibu saya di rumah.' Peran dalam teori Peplau yang harus disadari perawat sedang aktif diproyeksikan oleh pasien serta respons terapeutiknya adalah...",
      "options": [
        "Peran surrogate (pengganti figur masa lalu); perawat menyadari proyeksi tersebut dan membantu pasien membedakan perawat profesional dari figur ibunya",
        "Peran auditor keuangan; perawat segera menghentikan pemberian makanan pasien",
        "Peran stranger permanen; perawat menolak berbicara dengan pasien selama sisa masa rawat",
        "Peran teknisi laboratorium; perawat membalas dengan memposisikan diri sebagai ibu kandung pasien",
        "Peran peneliti statistik; perawat mengabaikan seluruh ucapan verbal pasien"
      ],
      "correct": 0,
      "answerText": "Peran surrogate (pengganti figur masa lalu); perawat menyadari proyeksi tersebut dan membantu pasien membedakan perawat profesional dari figur ibunya",
      "explanation": "Sesuai buku BAB 13 dan Latihan Soal q08, peran surrogate muncul ketika pasien memproyeksikan hubungan atau figur masa lalu (seperti orang tua) kepada perawat. Perawat perlu menyadari proyeksi ini dan membantu pasien mengenali perbedaan hubungan profesional saat ini.",
      "chapter": "BAB 13",
      "tm": 14,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 707,
      "text": "[Kasus] Pada fase kerja hubungan terapeutik, seorang pasien pasca-kolostomi mulai aktif mempraktikkan cara mengganti kantong stoma sendiri dengan bimbingan perawat, menanyakan daftar layanan home-care puskesmas terdekat, dan menyiapkan jadwal perawatan mandiri di rumah. Dalam uraian fase hubungan Peplau (buku BAB 13), perilaku pasien yang menggunakan sumber daya layanan secara konstruktif ini mencerminkan...",
      "options": [
        "Fase pra-orientasi sebelum pasien mencari bantuan",
        "Fase eksploitasi / pemanfaatan di dalam fase kerja, di mana pasien menggunakan layanan secara konstruktif menuju kemandirian",
        "Kegagalan pembentukan rasa percaya pada fase orientasi",
        "Ketergantungan patologis yang menghambat pemulangan",
        "Reaksi countertransference negatif dari perawat"
      ],
      "correct": 1,
      "answerText": "Fase eksploitasi / pemanfaatan di dalam fase kerja, di mana pasien menggunakan layanan secara konstruktif menuju kemandirian",
      "explanation": "Buku BAB 13 menjelaskan bahwa fase identifikasi atau kerja melibatkan pengenalan kebutuhan, penggunaan sumber daya, pembelajaran, dan perubahan; di dalamnya termasuk fase eksploitasi ketika pasien menggunakan layanan secara konstruktif.",
      "chapter": "BAB 13",
      "tm": 14,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 708,
      "text": "Menurut buku BAB 13 (Pendahuluan & Latihan Soal q07), perbedaan fundamental antara hubungan interpersonal terapeutik perawat-pasien dengan hubungan pertemanan sosial sehari-hari adalah...",
      "options": [
        "Hubungan terapeutik tidak memerlukan rasa empati maupun sopan santun",
        "Hubungan terapeutik hanya boleh berlangsung tanpa komunikasi verbal",
        "Hubungan terapeutik memiliki tujuan kesehatan yang jelas, kontrak, batas profesional, kerahasiaan, dan evaluasi, serta perawat menggunakan dirinya secara sadar",
        "Hubungan terapeutik mewajibkan perawat dan pasien saling bertukar curhat masalah pribadi secara seimbang",
        "Hubungan terapeutik bersifat permanen seumur hidup tanpa fase resolusi atau terminasi"
      ],
      "correct": 2,
      "answerText": "Hubungan terapeutik memiliki tujuan kesehatan yang jelas, kontrak, batas profesional, kerahasiaan, dan evaluasi, serta perawat menggunakan dirinya secara sadar",
      "explanation": "Buku BAB 13 menegaskan bahwa hubungan terapeutik berbeda dari hubungan sosial karena memiliki tujuan, kontrak, batas profesional, kerahasiaan, dan evaluasi; perawat menggunakan dirinya secara sadar, bukan membagikan semua pengalaman pribadi.",
      "chapter": "BAB 13",
      "tm": 14,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 709,
      "text": "[Kasus] Saat perawat menjelaskan rencana tindakan, pasien tiba-tiba terdiam dan menatap ke arah jendela. Berdasarkan prinsip komunikasi dalam subbab Sumber Teoretis buku BAB 13, tindakan perawat yang paling tepat adalah...",
      "options": [
        "Langsung menyimpulkan bahwa pasien setuju penuh dan segera meninggalkan ruangan",
        "Memarahi pasien karena dianggap tidak sopan saat perawat sedang berbicara",
        "Mengasumsikan bahwa pasien membenci perawat dan membatalkan seluruh rencana asuhan",
        "Tidak mengasumsikan makna secara sepihak, melainkan memberikan waktu diam sejenak lalu melakukan observasi, klarifikasi, dan validasi pemahaman bersama pasien",
        "Menuliskan di rekam medis bahwa pasien mengalami gangguan kognitif berat tanpa pemeriksaan"
      ],
      "correct": 3,
      "answerText": "Tidak mengasumsikan makna secara sepihak, melainkan memberikan waktu diam sejenak lalu melakukan observasi, klarifikasi, dan validasi pemahaman bersama pasien",
      "explanation": "Buku BAB 13 menekankan bahwa komunikasi terapeutik mencakup observasi, klarifikasi, validasi, interpretasi, dan kolaborasi; makna perilaku atau ucapan pasien tidak boleh diasumsikan sepihak, melainkan harus diperiksa/divalidasi bersama pasien.",
      "chapter": "BAB 13",
      "tm": 14,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 710,
      "text": "[Kasus] Menjelang pasien pulang dari rumah sakit setelah tujuan pemulihan tercapai, perawat duduk bersama pasien untuk meninjau kemajuan yang telah dicapai, mendiskusikan perasaan pasien maupun perawat terkait berakhirnya hubungan perawatan, mengurangi ketergantungan secara bertahap, dan memastikan rencana tindak lanjut di puskesmas. Kegiatan ini merupakan inti dari fase...",
      "options": [
        "Fase orientasi awal",
        "Fase identifikasi masalah",
        "Peran stranger",
        "Reaksi countertransference",
        "Fase resolusi (terminasi terencana)"
      ],
      "correct": 4,
      "answerText": "Fase resolusi (terminasi terencana)",
      "explanation": "Pada buku BAB 13 (serta Latihan Soal q04), fase resolusi terjadi ketika tujuan tercapai atau hubungan berakhir: ketergantungan berkurang, kemajuan ditinjau, perasaan tentang terminasi dibahas, dan rencana tindak lanjut dibuat secara terencana.",
      "chapter": "BAB 13",
      "tm": 14,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    }
  ],

  "BAB 14": [
    {
      "id": 711,
      "text": "Dalam subbab Pengertian Sistem dalam Keperawatan pada buku BAB 14 (TM 15), penulis membedakan secara tegas antara 'output' dan 'outcome' dari suatu proses pelayanan kesehatan. Perbedaan yang paling tepat di bawah ini adalah...",
      "options": [
        "Output adalah hasil langsung kegiatan (misalnya sesi edukasi atau tindakan selesai diberikan), sedangkan outcome adalah dampak yang lebih bermakna seperti keselamatan, fungsi, pengalaman pasien, dan kualitas hidup",
        "Output adalah jumlah tenaga perawat dan stok obat yang masuk, sedangkan outcome adalah batas gedung rumah sakit",
        "Output hanya terjadi pada sistem tertutup, sedangkan outcome hanya terjadi ketika tidak ada umpan balik",
        "Output adalah komplikasi yang tidak diinginkan, sedangkan outcome adalah jumlah formulir yang dicetak",
        "Output dan outcome memiliki arti yang sama persis dengan komponen input sumber daya"
      ],
      "correct": 0,
      "answerText": "Output adalah hasil langsung kegiatan (misalnya sesi edukasi atau tindakan selesai diberikan), sedangkan outcome adalah dampak yang lebih bermakna seperti keselamatan, fungsi, pengalaman pasien, dan kualitas hidup",
      "explanation": "Buku BAB 14 (TM 15) menjelaskan: input mencakup tenaga, obat, data, dan kebutuhan pasien; proses mencakup pengkajian, komunikasi, tindakan, dan koordinasi; output adalah hasil langsung (edukasi atau tindakan selesai); sedangkan outcome adalah dampak yang lebih bermakna mencakup keselamatan, fungsi, pengalaman, dan kualitas hidup.",
      "chapter": "BAB 14",
      "tm": 15,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 712,
      "text": "[Kasus] Di sebuah ruang rawat inap, beban kerja perawat yang terlalu tinggi meningkatkan kelelahan dan angka kesalahan pemberian obat. Setiap kesalahan yang terjadi menuntut penanganan komplikasi, penulisan laporan insiden tambahan, dan koordinasi ulang yang justru semakin menambah beban kerja perawat pada shift berikutnya. Berdasarkan buku BAB 14 (dan Latihan Soal q05), fenomena lingkaran sebab-akibat ini merupakan contoh dari...",
      "options": [
        "Umpan balik negatif (balancing feedback loop) yang menstabilkan mutu ruangan",
        "Umpan balik positif / lingkaran penguat (reinforcing feedback loop) yang berbahaya karena memperbesar penyimpangan",
        "Sistem tertutup murni yang kebal terhadap perubahan beban kerja",
        "Resiliensi organisasi yang ideal tanpa memerlukan perbaikan staffing",
        "Rekonsiliasi obat transisional yang berhasil menurunkan risiko"
      ],
      "correct": 1,
      "answerText": "Umpan balik positif / lingkaran penguat (reinforcing feedback loop) yang berbahaya karena memperbesar penyimpangan",
      "explanation": "Buku BAB 14 menjelaskan bahwa umpan balik negatif menstabilkan sistem dengan mengoreksi penyimpangan, sedangkan umpan balik positif memperkuat perubahan (istilah positif tidak selalu berarti baik). Lingkar 'beban kerja meningkat → kesalahan meningkat → pekerjaan tambahan makin meningkat' adalah lingkaran penguat (umpan balik positif) yang berbahaya.",
      "chapter": "BAB 14",
      "tm": 15,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 713,
      "text": "[Kasus] Sebuah puskesmas menerapkan program pendampingan gizi dan sanitasi baru untuk menurunkan angka kejadian kesakitan kronis di desa. Setelah baru berjalan 10 hari, angka kesakitan di laporan bulanan belum menurun sehingga pimpinan berencana langsung membatalkan program tersebut dan menggantinya setiap minggu. Berdasarkan konsep 'Keterlambatan / Jeda Waktu' (system delay) pada buku BAB 14, mengapa reaksi pimpinan tersebut keliru?",
      "options": [
        "Karena semua intervensi sistem kesehatan harus memberikan hasil akhir (outcome) dalam waktu kurang dari 24 jam",
        "Karena dalam sistem terbuka tidak boleh dilakukan pengukuran indikator apa pun",
        "Karena hasil intervensi sistem sering kali memiliki jeda waktu (baru terlihat setelah minggu atau bulan); keputusan tanpa memahami jeda membuat sistem bereaksi berlebihan, sehingga pemantauan harus memadukan indikator proses dan hasil",
        "Karena program gizi dan sanitasi merupakan sistem tertutup yang tidak berhubungan dengan lingkungan desa",
        "Karena perubahan besar tanpa uji coba selalu lebih aman daripada pemantauan bertahap"
      ],
      "correct": 2,
      "answerText": "Karena hasil intervensi sistem sering kali memiliki jeda waktu (baru terlihat setelah minggu atau bulan); keputusan tanpa memahami jeda membuat sistem bereaksi berlebihan, sehingga pemantauan harus memadukan indikator proses dan hasil",
      "explanation": "Buku BAB 14 menegaskan bahwa keterlambatan (delay) sangat penting dipahami: hasil intervensi mungkin baru terlihat setelah minggu atau bulan. Sistem dapat bereaksi berlebihan jika keputusan dibuat tanpa memahami jeda, sehingga pemantauan harus memilih indikator proses dan indikator hasil.",
      "chapter": "BAB 14",
      "tm": 15,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 714,
      "text": "Dalam subbab Jenis Sistem dan Kompleksitas (buku BAB 14), pelayanan kesehatan sering kali digolongkan sebagai Sistem Kompleks Adaptif (Complex Adaptive System) dan bukan sekadar sistem sederhana. Implikasi praktis dari sifat kompleks adaptif ini ketika perawat ingin menerapkan protokol baru adalah...",
      "options": [
        "Pedoman yang sama pasti menghasilkan luaran yang 100% identik di semua ruangan tanpa dipengaruhi budaya unit maupun kepemimpinan",
        "Perubahan berskala besar harus langsung dipaksakan ke seluruh rumah sakit dalam satu hari tanpa uji coba",
        "Evaluasi tidak diperlukan karena sistem kompleks adaptif tidak memiliki pola sama sekali",
        "Intervensi sebaiknya diuji dalam skala kecil terlebih dahulu, dipantau pembelajarannya, dan disesuaikan dengan budaya unit, beban kerja, serta konteks lokal",
        "Seluruh interaksi antarmanusia harus dihapus agar sistem berubah menjadi mesin mekanis tertutup"
      ],
      "correct": 3,
      "answerText": "Intervensi sebaiknya diuji dalam skala kecil terlebih dahulu, dipantau pembelajarannya, dan disesuaikan dengan budaya unit, beban kerja, serta konteks lokal",
      "explanation": "Buku BAB 14 menjelaskan bahwa sistem kompleks adaptif memiliki agen yang belajar dan berinteraksi (dipengaruhi budaya unit, kepemimpinan, beban kerja, teknologi, dan respons pasien). Karena itu, sistem adaptif memerlukan pembelajaran: intervensi diuji dalam skala kecil, dipantau, dan disesuaikan.",
      "chapter": "BAB 14",
      "tm": 15,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 715,
      "text": "Buku BAB 14 membahas konsep Resilience (resiliensi sistem), yakni kemampuan sistem menyesuaikan diri dan tetap berfungsi saat menghadapi gangguan. Namun, penulis memberikan peringatan penting mengenai penyalahgunaan konsep resiliensi dalam organisasi pelayanan kesehatan, yaitu...",
      "options": [
        "Resiliensi berarti perawat dilarang meminta bantuan ketika terjadi lonjakan pasien darurat",
        "Resiliensi mengharuskan rumah sakit menutup ruang pelaporan insiden keselamatan pasien",
        "Resiliensi hanya dapat dicapai dengan menghilangkan seluruh cadangan logistik dan obat",
        "Resiliensi sama artinya dengan membiarkan kondisi laten tetap ada tanpa perbaikan alur kerja",
        "Resiliensi bukan alasan bagi organisasi untuk menerima dan membiarkan kekurangan sumber daya; organisasi wajib menyediakan cadangan, komunikasi, pelatihan, dan ruang aman untuk melaporkan masalah"
      ],
      "correct": 4,
      "answerText": "Resiliensi bukan alasan bagi organisasi untuk menerima dan membiarkan kekurangan sumber daya; organisasi wajib menyediakan cadangan, komunikasi, pelatihan, dan ruang aman untuk melaporkan masalah",
      "explanation": "Pada buku BAB 14 ditegaskan: 'Resilience adalah kemampuan sistem menyesuaikan dan tetap berfungsi. Resilience bukan alasan menerima kekurangan. Organisasi perlu menyediakan cadangan, komunikasi, pelatihan, dan ruang untuk melaporkan masalah.'",
      "chapter": "BAB 14",
      "tm": 15,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 716,
      "text": "Buku BAB 14 merumuskan empat (4) tujuan utama pendekatan sistem dalam keperawatan. Keempat tujuan tersebut beserta fokus tindakannya yang tepat adalah...",
      "options": [
        "(1) Keselamatan (mencari kondisi laten), (2) Kontinuitas (rekonsiliasi obat & transisi jelas), (3) Keadilan (memisahkan data menurut kelompok agar ketimpangan terlihat), dan (4) Efisiensi tanpa mengorbankan manusia (mengurangi langkah tak bernilai agar ada waktu untuk hubungan terapeutik)",
        "(1) Mencari kambing hitam individu, (2) Memutus informasi saat rujukan, (3) Menyamakan data tanpa melihat kelompok rentan, dan (4) Memangkas waktu interaksi perawat-pasien",
        "(1) Menutup batas sistem, (2) Memperkuat umpan balik kesalahan, (3) Menghapus rekonsiliasi obat, dan (4) Mengganti seluruh perawat dengan formulir kertas",
        "(1) Memaksimalkan tarif layanan, (2) Membatasi akses warga miskin, (3) Mengabaikan jeda waktu sistem, dan (4) Menolak digitalisasi rekam medis",
        "(1) Sentralisasi birokrasi, (2) Fragmentasi antarunit, (3) Duplikasi dokumentasi, dan (4) Pengurangan jam edukasi pasien pulang"
      ],
      "correct": 0,
      "answerText": "(1) Keselamatan (mencari kondisi laten), (2) Kontinuitas (rekonsiliasi obat & transisi jelas), (3) Keadilan (memisahkan data menurut kelompok agar ketimpangan terlihat), dan (4) Efisiensi tanpa mengorbankan manusia (mengurangi langkah tak bernilai agar ada waktu untuk hubungan terapeutik)",
      "explanation": "Subbab 'Tujuan Pendekatan Sistem dalam Keperawatan' pada buku BAB 14 menguraikan empat tujuan utama secara berurutan: (1) keselamatan (analisis kondisi laten), (2) kontinuitas (transisi & rekonsiliasi obat), (3) keadilan (pemisahan data/disaggregated data untuk melihat ketimpangan akses), dan (4) efisiensi tanpa mengorbankan manusia.",
      "chapter": "BAB 14",
      "tm": 15,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 717,
      "text": "[Kasus] Sebuah rumah sakit melaporkan rata-rata kepatuhan kontrol pascarawat inap mencapai 82% sehingga manajemen menganggap akses layanan sudah adil bagi semua warga. Namun ketika perawat memisahkan data (disaggregated data) berdasarkan jarak tempat tinggal, status ekonomi, dan tingkat literasi, terlihat bahwa pasien buruh tani dari desa terpencil hanya memiliki angka kontrol 35%. Langkah perawat memisahkan data kelompok ini merupakan penerapan tujuan pendekatan sistem yaitu...",
      "options": [
        "Menutupi kegagalan unit rawat inap dengan menyalahkan pasien desa",
        "Keadilan (health equity), karena pemisahan data menurut kelompok membuat ketimpangan akses yang tersembunyi di balik angka rata-rata dapat terlihat dan diintervensi",
        "Sistem tertutup yang mengabaikan faktor sosial ekonomi di luar batas rumah sakit",
        "Efisiensi mekanis yang bertujuan menghapus layanan kontrol bagi warga yang tinggal jauh",
        "Umpan balik penguat untuk menaikkan biaya transportasi pasien pedesaan"
      ],
      "correct": 1,
      "answerText": "Keadilan (health equity), karena pemisahan data menurut kelompok membuat ketimpangan akses yang tersembunyi di balik angka rata-rata dapat terlihat dan diintervensi",
      "explanation": "Dalam buku BAB 14 (tujuan ketiga: keadilan), dijelaskan bahwa koordinasi dapat menghasilkan akses yang berbeda bagi kelompok yang jauh, miskin, atau memiliki literasi terbatas; oleh sebab itu data perlu dipisahkan menurut kelompok agar ketimpangan terlihat.",
      "chapter": "BAB 14",
      "tm": 15,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 718,
      "text": "[Kasus] Demi mengejar target efisiensi, sebuah klinik membatasi waktu interaksi tatap muka perawat dengan setiap pasien menjadi maksimal 2 menit, namun perawat tetap diwajibkan mengisi tiga formulir administrasi yang isinya sama secara berulang. Akibatnya, pasien merasa tidak didengarkan dan angka kesalahan pemahaman obat meningkat. Berdasarkan tujuan keempat pendekatan sistem pada buku BAB 14, bagaimana seharusnya efisiensi yang berpusat pada manusia dirancang?",
      "options": [
        "Memangkas waktu komunikasi terapeutik menjadi 30 detik agar jumlah formulir administrasi dapat ditambah menjadi lima lembar",
        "Menghapus seluruh proses edukasi obat dan menyerahkan tanggung jawab sepenuhnya kepada pasien",
        "Mengurangi langkah-langkah proses/birokrasi yang tidak bernilai tambah (seperti duplikasi formulir) agar perawat memiliki waktu yang cukup untuk membangun hubungan terapeutik dan menjaga mutu",
        "Melarang pasien mengajukan pertanyaan selama berada di ruang pemeriksaan klinik",
        "Mengukur efisiensi semata-mata dari kecepatan pasien keluar dari pintu klinik tanpa melihat keselamatan"
      ],
      "correct": 2,
      "answerText": "Mengurangi langkah-langkah proses/birokrasi yang tidak bernilai tambah (seperti duplikasi formulir) agar perawat memiliki waktu yang cukup untuk membangun hubungan terapeutik dan menjaga mutu",
      "explanation": "Buku BAB 14 menegaskan pada tujuan keempat: efisiensi harus dicapai tanpa mengorbankan manusia. Pengurangan langkah yang tidak bernilai dapat memberi waktu untuk hubungan terapeutik, sedangkan efisiensi yang hanya mengurangi waktu interaksi justru menurunkan mutu.",
      "chapter": "BAB 14",
      "tm": 15,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 719,
      "text": "Pada subbab 'Hubungan Sistem dengan Aplikasi Teori' di buku BAB 14, berbagai teori keperawatan yang telah dipelajari dari BAB 6 hingga BAB 13 dipetakan berdasarkan fokus dan tingkat sistemnya (microsystem hingga mesosystem/komunitas). Pemetaan yang paling tepat sesuai uraian buku adalah...",
      "options": [
        "Teori Peplau hanya berlaku untuk kebijakan makro kementerian, sedangkan teori Neuman hanya berlaku untuk sel jaringan mikroskopis",
        "Seluruh teori keperawatan bersifat saling bertentangan dan dilarang diintegrasikan dalam satu sistem pelayanan",
        "Nightingale menolak modifikasi lingkungan, sedangkan Orem menolak penilaian kemampuan perawatan diri",
        "Peplau bekerja sangat kuat pada microsystem hubungan interpersonal; Orem memetakan kemampuan-tuntutan; Kolcaba menilai kenyamanan; Pender menjelaskan perilaku promosi; sedangkan Neuman dan Roy dapat menjangkau mesosystem serta komunitas",
        "Hanya teori Henderson yang memiliki relevansi dengan sistem pelayanan modern, sedangkan teori lainnya sudah tidak berlaku"
      ],
      "correct": 3,
      "answerText": "Peplau bekerja sangat kuat pada microsystem hubungan interpersonal; Orem memetakan kemampuan-tuntutan; Kolcaba menilai kenyamanan; Pender menjelaskan perilaku promosi; sedangkan Neuman dan Roy dapat menjangkau mesosystem serta komunitas",
      "explanation": "Buku BAB 14 merangkum dengan sangat jelas: Nightingale mengarahkan perhatian pada lingkungan sistem; Henderson pada kebutuhan dan fungsi; Orem memetakan kemampuan dan tuntutan; Roy menganalisis adaptasi; Neuman menganalisis stressor dan pertahanan; Kolcaba menilai kenyamanan; Pender menjelaskan perilaku; dan Peplau memperkuat hubungan pada tingkat microsystem, sementara Neuman dan Roy menjangkau meso serta komunitas.",
      "chapter": "BAB 14",
      "tm": 15,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    },
    {
      "id": 720,
      "text": "[Kasus] Ketika melakukan analisis sistem terhadap tingginya risiko paparan pestisida pada petani (subbab Penerapan pada Agronursing buku BAB 14), perawat memetakan keterkaitan antara petani, keluarga, kelompok tani, penyuluh pertanian, puskesmas, pemerintah desa, pemilik lahan, pasar komoditas, serta kebijakan penjualan pestisida. Mengapa pendekatan sistem menyimpulkan bahwa solusi edukasi tunggal jarang cukup pada kasus agronursing ini?",
      "options": [
        "Karena petani tidak memiliki kemampuan belajar sehingga edukasi kesehatan harus dihentikan",
        "Karena puskesmas dilarang berkoordinasi dengan penyuluh pertanian maupun pemerintah desa",
        "Karena faktor ekonomi dan musim tanam tidak memiliki hubungan apa pun dengan perilaku kesehatan petani",
        "Karena masalah kesehatan pertanian hanya disebabkan oleh faktor genetik tertutup di dalam keluarga petani",
        "Karena keputusan kesehatan petani terkait erat dengan tekanan ekonomi, musim, harga dan ketersediaan APD, cuaca panas, desain alat, norma kelompok, serta regulasi penjualan pestisida yang saling memengaruhi lintas subsistem"
      ],
      "correct": 4,
      "answerText": "Karena keputusan kesehatan petani terkait erat dengan tekanan ekonomi, musim, harga dan ketersediaan APD, cuaca panas, desain alat, norma kelompok, serta regulasi penjualan pestisida yang saling memengaruhi lintas subsistem",
      "explanation": "Pada subbab Penerapan pada Agronursing (buku BAB 14), dijelaskan bahwa sistem kesehatan petani melibatkan individu, keluarga, kelompok tani, penyuluh, puskesmas, pemerintah desa, pemilik lahan, pasar, dan lingkungan. Harga, ketersediaan, panas, norma, desain APD, dan kebijakan penjualan pestisida saling berhubungan sehingga solusi edukasi tunggal jarang cukup.",
      "chapter": "BAB 14",
      "tm": 15,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 721,
      "text": "[Kasus] Sebuah rumah sakit mengimplementasikan sistem Rekam Medis Elektronik (RME) dan merencanakan integrasi data lintas fasilitas berbasis cloud yang berpusat pada pasien (seperti konsep Global Patient co-Owned Cloud / GPOC pada referensi BAB 14). Agar digitalisasi tersebut benar-benar memperkuat sistem dan tidak justru menambah kesalahan klinis, buku BAB 14 menekankan bahwa...",
      "options": [
        "Desain dan implementasi harus melibatkan pengguna (perawat/tenaga kesehatan) serta pasien, sekaligus dievaluasi alur kerjanya agar tidak menambah beban kognitif",
        "Perangkat lunak harus dipasang secara sepihak oleh vendor teknologi tanpa pelatihan maupun uji coba alur kerja perawat",
        "Seluruh komunikasi tatap muka perawat-pasien harus dihapus karena sudah digantikan oleh layar komputer",
        "Aspek keamanan data dan privasi pasien dapat diabaikan demi kecepatan pertukaran data publik",
        "Perawat tidak boleh memberikan masukan apabila tampilan antarmuka RME membingungkan dan memicu salah klik dosis obat"
      ],
      "correct": 0,
      "answerText": "Desain dan implementasi harus melibatkan pengguna (perawat/tenaga kesehatan) serta pasien, sekaligus dievaluasi alur kerjanya agar tidak menambah beban kognitif",
      "explanation": "Buku BAB 14 (serta Latihan Soal q08) menegaskan bahwa digitalisasi dapat memperkuat atau melemahkan sistem: rekam medis elektronik meningkatkan akses data, tetapi desain buruk dapat menambah beban dan kesalahan, sehingga implementasinya wajib melibatkan pengguna serta pasien dan dievaluasi alurnya.",
      "chapter": "BAB 14",
      "tm": 15,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 722,
      "text": "[Kasus] Saat pasien dipulangkan dari ruang rawat inap menuju perawatan lanjutan di rumah dan puskesmas, terjadi kesalahan dosis karena daftar obat pulang tidak dicocokkan dengan obat rutin yang masih disimpan pasien di rumah. Berdasarkan tujuan kedua pendekatan sistem pada buku BAB 14 (kontinuitas pelayanan), tindakan keperawatan yang paling krusial pada titik risiko transisi ini adalah...",
      "options": [
        "Membiarkan keluarga menebak sendiri obat mana yang harus dilanjutkan atau dihentikan",
        "Melakukan rekonsiliasi obat secara teliti, memberikan edukasi terstruktur dengan verifikasi pemahaman, serta menyerahkan rencana tindak lanjut yang jelas antarunit/fasilitas",
        "Menyalahkan apotek komunitas tanpa memperbaiki prosedur pemulangan di ruang rawat inap",
        "Menghentikan seluruh obat kronis pasien begitu pasien melewati pintu keluar rumah sakit",
        "Menolak memberikan ringkasan pulang kepada puskesmas karena dianggap di luar batas sistem rumah sakit"
      ],
      "correct": 1,
      "answerText": "Melakukan rekonsiliasi obat secara teliti, memberikan edukasi terstruktur dengan verifikasi pemahaman, serta menyerahkan rencana tindak lanjut yang jelas antarunit/fasilitas",
      "explanation": "Buku BAB 14 menjelaskan pada tujuan kedua (kontinuitas): informasi dan tanggung jawab harus berpindah dengan jelas karena transisi antarunit atau ke rumah merupakan titik risiko tinggi; perawat berperan langsung dalam rekonsiliasi obat, edukasi, dan perencanaan tindak lanjut.",
      "chapter": "BAB 14",
      "tm": 15,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 723,
      "text": "[Kasus] Tim mutu keperawatan ingin menganalisis mengapa keterlambatan penanganan pasien di IGD memicu lingkaran umpan balik yang memperburuk kepadatan ruang rawat dan meningkatkan kelelahan staf, sekaligus memetakan pihak-pihak yang memengaruhi keberhasilan perubahan alur. Berdasarkan buku BAB 14, rangkaian alat pendekatan sistem yang paling tepat digunakan oleh tim tersebut adalah...",
      "options": [
        "Hanya menggunakan kuesioner kenyamanan satu dimensi tanpa melihat alur proses",
        "Menghitung dosis tetesan infus secara manual tanpa memetakan interaksi antarunit",
        "Mengombinasikan pemetaan proses (process mapping), diagram sebab-akibat, diagram lingkar kausal (causal loop diagram), analisis pemangku kepentingan (stakeholder analysis), dan pengukuran indikator",
        "Mengadakan pemungutan suara tertutup untuk memilih satu perawat yang akan diberikan sanksi disiplin",
        "Menghapus seluruh indikator waktu tunggu dan kepuasan pasien dari laporan mutu"
      ],
      "correct": 2,
      "answerText": "Mengombinasikan pemetaan proses (process mapping), diagram sebab-akibat, diagram lingkar kausal (causal loop diagram), analisis pemangku kepentingan (stakeholder analysis), dan pengukuran indikator",
      "explanation": "Buku BAB 14 (subbab Komponen dan Pendekatan Sistem) menyebutkan secara spesifik bahwa pendekatan sistem menggunakan pemetaan proses, diagram sebab-akibat, diagram lingkar kausal, analisis pemangku kepentingan, dan pengukuran yang dipilih sesuai masalah serta kemampuan tim.",
      "chapter": "BAB 14",
      "tm": 15,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 724,
      "text": "[Kasus] Seorang perawat menemukan terjadinya hampir-cedera (near miss) akibat dua jenis obat injeksi memiliki kemasan dan penulisan nama yang sangat mirip serta diletakkan berdampingan di laci troli tindakan yang kurang pencahayaan. Dalam pendekatan sistem untuk keselamatan pasien (buku BAB 14), faktor desain formulir/kemasan, tata letak alur obat, pencahayaan, dan staffing yang tersembunyi di dalam sistem sebelum insiden terjadi disebut...",
      "options": [
        "Kejahatan disengaja dari perawat pelaksana",
        "Outcome positif dari efisiensi ruang rawat",
        "Batas sistem tertutup yang tidak dapat dimodifikasi",
        "Kondisi laten (latent conditions) yang harus diperbaiki secara sistemik agar kesalahan serupa tidak berulang",
        "Reconstitution tingkat tersier pada keluarga pasien"
      ],
      "correct": 3,
      "answerText": "Kondisi laten (latent conditions) yang harus diperbaiki secara sistemik agar kesalahan serupa tidak berulang",
      "explanation": "Pada buku BAB 14 (tujuan pertama: keselamatan), dijelaskan bahwa analisis sistem mencari kondisi laten (latent conditions) seperti desain formulir, alur obat, staffing, dan komunikasi; kesalahan individu tetap dinilai secara adil, tetapi perbaikan diarahkan pada pencegahan sistemik agar tidak berulang.",
      "chapter": "BAB 14",
      "tm": 15,
      "pack": "per-bab-tambahan",
      "type": "studi-kasus"
    },
    {
      "id": 725,
      "text": "Pada bagian Penutup Buku Teori Keperawatan (akhir BAB 14 / TM 15), penulis merangkum bagaimana seharusnya mahasiswa dan perawat memposisikan seluruh teori keperawatan (Nightingale, Henderson, Orem, Roy, Neuman, Kolcaba, Pender, Peplau, hingga Pendekatan Sistem) dalam praktik profesional kontemporer, yaitu...",
      "options": [
        "Teori keperawatan harus dihafalkan kata demi kata untuk menggantikan penilaian klinis (clinical judgment) dan mengabaikan preferensi budaya pasien",
        "Hanya satu teori favorit yang boleh digunakan untuk seluruh jenis masalah klinis, keluarga, maupun komunitas tanpa seleksi kritis",
        "Teori keperawatan klasik harus ditinggalkan sepenuhnya karena sudah tidak dapat diterjemahkan pada era teknologi digital dan perubahan iklim",
        "Teori keperawatan hanya berguna untuk penulisan tugas akademik di kampus dan tidak memiliki kaitan dengan keselamatan maupun keadilan pelayanan",
        "Teori tidak menggantikan penilaian klinis dan tidak berhenti sebagai hafalan, melainkan dipilih secara kritis sesuai masalah, bukti, budaya, dan sumber daya untuk membaca kasus nyata, merancang intervensi, serta memberi perawatan yang aman, manusiawi, adil, dan bermakna"
      ],
      "correct": 4,
      "answerText": "Teori tidak menggantikan penilaian klinis dan tidak berhenti sebagai hafalan, melainkan dipilih secara kritis sesuai masalah, bukti, budaya, dan sumber daya untuk membaca kasus nyata, merancang intervensi, serta memberi perawatan yang aman, manusiawi, adil, dan bermakna",
      "explanation": "Bagian Penutup buku BAB 14 menegaskan bahwa teori keperawatan tidak menggantikan penilaian klinis, melainkan menata perhatian agar keputusan konsisten, dapat dijelaskan, dan dapat dievaluasi. Perawat memilih teori secara kritis berdasarkan masalah, tujuan, bukti, budaya, dan sumber daya sehingga teori tidak berhenti sebagai hafalan, tetapi menjadi alat untuk memberi perawatan yang aman, manusiawi, adil, dan bermakna.",
      "chapter": "BAB 14",
      "tm": 15,
      "pack": "per-bab-tambahan",
      "type": "konsep-aplikasi"
    }
  ]
};

export const uasTambahanBab8To14Questions = [
  ...tambahanQuestionsByChapter["BAB 8"],
  ...tambahanQuestionsByChapter["BAB 9"],
  ...tambahanQuestionsByChapter["BAB 10"],
  ...tambahanQuestionsByChapter["BAB 11"],
  ...tambahanQuestionsByChapter["BAB 12"],
  ...tambahanQuestionsByChapter["BAB 13"],
  ...tambahanQuestionsByChapter["BAB 14"],
];

export default uasTambahanBab8To14Questions;
