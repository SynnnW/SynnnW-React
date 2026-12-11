/*
 * BANK SOAL FALSAFAH DAN TEORI KEPERAWATAN (FTK)
 * Terintegrasi penuh dengan Buku Teori Keperawatan (BAB 1–14) & PPT Dosen (TM 2–15).
 *
 * CONTENTS
 * - Per chapter: BAB 1–7 x 30 (210) + BAB 8–14 x 45 (315) = 525 soal
 * - UAS study (Bahan Belajar): 150 soal unik cakupan BAB 8–14 (TM 9–15)
 * - UAS practice (Mode Ujian Sulit HOTS C4–C5): 50 soal unik cakupan BAB 8–14 (TM 9–15)
 * - TOTAL: 725 soal (tanpa duplikasi antarpaket, pembahasan beragam & bahasa non-formal)
 */

export const questionBankMeta = {
  "title": "Bank Soal Falsafah dan Teori Keperawatan (FTK)",
  "totalQuestions": 725,
  "chapterQuestions": 525,
  "questionsPerChapterUts": 30,
  "questionsPerChapterUas": 45,
  "uasStudyQuestions": 150,
  "uasPracticeQuestions": 50,
  "uasCoverage": "TM 9–15; dipetakan ke BAB 8–14 pada buku FTK (karena TM 1–7 = BAB 1–7 UTS, dan TM 8 = Minggu Ujian UTS)",
  "sourceBook": "Buku Teori Keperawatan (FTK BAB 1–14) & Materi PPT Dosen FTK TM 2–15",
  "questionStyleSource": "Rekonstruksi bank soal berbasis Buku FTK & PPT Dosen (bahasa non-formal, pembahasan variatif, simulasi HOTS C4–C5)",
  "answerIndex": "0-based (0=A, 1=B, 2=C, 3=D, 4=E)",
  "notes": [
    "Setiap soal memiliki lima opsi, satu kunci jawaban teracak seimbang, dan pembahasan tersendiri.",
    "TM 1–7 dipetakan ke BAB 1–7 (30 soal/bab), TM 8 adalah UTS, dan TM 9–15 dipetakan ke BAB 8–14 (45 soal/bab terintegrasi antara buku dan PPT dosen).",
    "Paket 150 Soal Bahan Belajar UAS dan 50 Soal Mode Ujian Sulit (HOTS C4–C5) berfokus penuh pada BAB 8–14 (TM 9–15) tanpa duplikasi antarpaket."
  ]
};

export const chapterQuestionsByChapter = {
  "BAB 1": [
    {
      "id": 1,
      "text": "[Kasus] Seorang mahasiswa mencari bukti apakah edukasi perawatan kaki dapat menurunkan luka pada pasien diabetes. Ia langsung mengetik satu kalimat panjang ke mesin pencari tanpa menentukan kelompok pasien, tindakan, pembanding, atau hasil yang ingin dinilai. Langkah awal yang paling tepat adalah...",
      "options": [
        "Mengumpulkan semua artikel diabetes tanpa membatasi fokus",
        "Memilih artikel dengan jumlah halaman paling banyak",
        "Merumuskan pertanyaan terstruktur menggunakan PICO",
        "Mencari nama penulis yang paling sering muncul",
        "Menyaring artikel berdasarkan tahun terlebih dahulu tanpa pertanyaan"
      ],
      "correct": 2,
      "answerText": "Merumuskan pertanyaan terstruktur menggunakan PICO",
      "explanation": "PICO membantu memecah pertanyaan intervensi menjadi Population, Intervention, Comparison, dan Outcome. Dengan pertanyaan yang jelas, pencarian menjadi terarah dan hasil penelitian lebih mudah dibandingkan.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 2,
      "text": "Sebuah artikel memuat data yang dikumpulkan langsung oleh peneliti melalui wawancara pasien dan observasi di ruang rawat. Berdasarkan jenis publikasi, artikel tersebut paling tepat digolongkan sebagai...",
      "options": [
        "Pedoman praktik klinis",
        "Tinjauan sistematis",
        "Editorial",
        "Artikel penelitian primer",
        "Artikel opini konseptual"
      ],
      "correct": 3,
      "answerText": "Artikel penelitian primer",
      "explanation": "Artikel primer menyajikan data yang diperoleh langsung oleh peneliti. Tinjauan sistematis merangkum penelitian yang sudah ada, sedangkan editorial dan opini terutama menyampaikan argumen atau pandangan.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 3,
      "text": "[Kasus] Perawat menemukan artikel dengan desain yang sesuai pertanyaannya, tetapi metode pengambilan sampel tidak dijelaskan dan banyak peserta tidak menyelesaikan penelitian. Perawat ingin menggunakan hasilnya sebagai dasar perubahan prosedur. Tindakan paling bertanggung jawab adalah...",
      "options": [
        "Mengabaikan kehilangan peserta karena tidak memengaruhi hasil",
        "Menggunakan kesimpulan abstrak tanpa membaca metode",
        "Melakukan penilaian kritis terhadap validitas dan risiko bias sebelum mempertimbangkan penerapan",
        "Menerapkan hasil pada semua pasien tanpa melihat konteks",
        "Menganggap hasil pasti benar karena diterbitkan dalam jurnal"
      ],
      "correct": 2,
      "answerText": "Melakukan penilaian kritis terhadap validitas dan risiko bias sebelum mempertimbangkan penerapan",
      "explanation": "Status publikasi saja tidak menjamin mutu. Validitas, metode, kehilangan subjek, ukuran efek, dan keterterapan harus dinilai sebelum hasil digunakan untuk keputusan klinis.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 4,
      "text": "Dalam pencarian artikel, mahasiswa ingin memasukkan semua istilah yang memiliki makna serupa, misalnya 'older adult' OR 'elderly'. Fungsi operator OR dalam strategi tersebut adalah...",
      "options": [
        "Membatasi hasil pada satu jurnal tertentu",
        "Mempersempit hasil agar hanya memuat dua istilah sekaligus",
        "Mengurutkan artikel berdasarkan tingkat bukti",
        "Memperluas hasil dengan memasukkan salah satu atau beberapa sinonim",
        "Menghapus artikel yang memakai istilah berbeda"
      ],
      "correct": 3,
      "answerText": "Memperluas hasil dengan memasukkan salah satu atau beberapa sinonim",
      "explanation": "OR memperluas pencarian karena artikel dapat memuat salah satu istilah sinonim. Sebaliknya, AND biasanya mempersempit hasil dengan mewajibkan beberapa konsep muncul bersama.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 5,
      "text": "[Kasus] Seorang mahasiswa meneliti pengalaman pasien menjalani hemodialisis. Ia tidak sedang membandingkan efektivitas dua intervensi, melainkan ingin memahami pengalaman, persepsi, dan makna yang dirasakan pasien. Kerangka pencarian yang lebih sesuai adalah...",
      "options": [
        "Skala penilaian risiko klinis",
        "Analisis biaya-minimal",
        "PICO saja karena semua pertanyaan harus berupa uji intervensi",
        "PICo atau SPIDER",
        "Tabel karakteristik jurnal"
      ],
      "correct": 3,
      "answerText": "PICo atau SPIDER",
      "explanation": "PICo dan SPIDER dapat membantu menyusun pertanyaan tentang pengalaman atau fenomena kualitatif. PICO lebih sering digunakan untuk pertanyaan intervensi yang membandingkan tindakan dan hasil.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 6,
      "text": "Apa fungsi utama proses telaah sejawat (peer review) pada jurnal ilmiah?",
      "options": [
        "Menentukan apakah semua artikel dapat digunakan untuk setiap pasien",
        "Menggantikan kebutuhan pembaca untuk menilai metode",
        "Mengubah artikel konseptual menjadi penelitian primer",
        "Menjamin bahwa seluruh hasil penelitian pasti benar",
        "Memberi penilaian akademik terhadap naskah sebelum diputuskan untuk diterbitkan"
      ],
      "correct": 4,
      "answerText": "Memberi penilaian akademik terhadap naskah sebelum diputuskan untuk diterbitkan",
      "explanation": "Peer review merupakan bagian dari proses penilaian naskah oleh pakar sebidang. Proses ini membantu mutu editorial, tetapi bukan jaminan mutlak bahwa metode dan kesimpulan tidak memiliki kelemahan.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 7,
      "text": "[Kasus] Perawat melihat sebuah jurnal tercantum dalam indeks ilmiah yang dikenal. Ia kemudian menyimpulkan bahwa semua artikel di jurnal tersebut otomatis bermutu tinggi. Koreksi paling tepat terhadap kesimpulan itu adalah...",
      "options": [
        "Mutu artikel hanya ditentukan oleh jumlah sitasi",
        "Artikel dari jurnal yang tidak terindeks selalu tidak valid",
        "Indeksasi membantu penelusuran, tetapi mutu setiap artikel tetap harus dinilai",
        "Indeksasi hanya diperlukan untuk artikel kualitatif",
        "Jurnal terindeks tidak pernah memuat penelitian lemah"
      ],
      "correct": 2,
      "answerText": "Indeksasi membantu penelusuran, tetapi mutu setiap artikel tetap harus dinilai",
      "explanation": "Buku menegaskan bahwa indeksasi bukan jaminan tunggal mutu. Pembaca tetap perlu memeriksa kesesuaian desain, transparansi metode, dan konsistensi pelaporan setiap artikel.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 8,
      "text": "Dalam artikel penelitian kuantitatif, aspek yang paling langsung membantu pembaca menilai ketepatan estimasi hasil adalah...",
      "options": [
        "Warna grafik dan tata letak halaman",
        "Jumlah kata pada bagian pendahuluan",
        "Urutan nama penulis berdasarkan abjad",
        "Ukuran efek dan presisi hasil",
        "Banyaknya istilah asing dalam abstrak"
      ],
      "correct": 3,
      "answerText": "Ukuran efek dan presisi hasil",
      "explanation": "Penilaian kritis penelitian kuantitatif memperhatikan ukuran efek dan presisi, selain randomisasi, kesetaraan kelompok, serta kehilangan subjek. Hal tersebut membantu menilai makna dan ketidakpastian hasil.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 9,
      "text": "[Kasus] Hasil penelitian tentang edukasi diet terbukti efektif di rumah sakit perkotaan. Perawat di puskesmas desa ingin menerapkannya kepada pasien dengan tingkat literasi, pendapatan, dan akses pangan yang berbeda. Pertimbangan paling penting sebelum adaptasi adalah...",
      "options": [
        "Apakah penulis berasal dari rumah sakit besar",
        "Jumlah tabel dalam artikel sumber",
        "Kesamaan nama diagnosis saja",
        "Keinginan mempercepat penerapan tanpa evaluasi",
        "Kesamaan karakteristik pasien, sumber daya, budaya, risiko, dan preferensi"
      ],
      "correct": 4,
      "answerText": "Kesamaan karakteristik pasien, sumber daya, budaya, risiko, dan preferensi",
      "explanation": "Temuan penelitian tidak boleh dipindahkan langsung tanpa menilai keterterapan. Karakteristik populasi, sumber daya, konteks pelayanan, nilai budaya, risiko, biaya, dan preferensi pasien ikut menentukan keputusan.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 10,
      "text": "Mahasiswa menemukan artikel yang meneliti fenomena pengalaman pasien dengan wawancara mendalam. Unsur penilaian yang paling relevan untuk studi kualitatif adalah...",
      "options": [
        "Kecukupan kedalaman data, refleksivitas, dan keterhubungan interpretasi dengan data",
        "Jumlah kelompok kontrol dan eksperimen",
        "Nilai p sebagai satu-satunya penentu kualitas",
        "Randomisasi dan penyamaran kelompok intervensi",
        "Kesetaraan dosis obat antarkelompok"
      ],
      "correct": 0,
      "answerText": "Kecukupan kedalaman data, refleksivitas, dan keterhubungan interpretasi dengan data",
      "explanation": "Studi kualitatif dinilai melalui kedalaman data, refleksivitas peneliti, kecukupan analisis, dan apakah interpretasi didukung data partisipan. Randomisasi lebih relevan bagi desain uji intervensi tertentu.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 11,
      "text": "[Kasus] Mahasiswa menggunakan kalimat penulis artikel dengan susunan kata yang diubah beberapa bagian, tetapi tidak mencantumkan sumber. Tindakan itu tetap bermasalah karena...",
      "options": [
        "Nama penulis tidak perlu ditulis jika DOI tersedia",
        "Sumber hanya perlu dicantumkan jika artikel berbayar",
        "Sitasi hanya dibutuhkan pada kutipan langsung",
        "Parafrasa tidak boleh digunakan dalam tulisan ilmiah",
        "Parafrasa gagasan orang lain tetap wajib disertai sitasi"
      ],
      "correct": 4,
      "answerText": "Parafrasa gagasan orang lain tetap wajib disertai sitasi",
      "explanation": "Mengubah susunan kata tidak mengubah kepemilikan gagasan. Parafrasa tetap membutuhkan sitasi agar pembaca dapat menelusuri sumber dan penulis asli memperoleh pengakuan.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 12,
      "text": "Apa perbedaan paling tepat antara pedoman praktik klinis dan artikel penelitian primer?",
      "options": [
        "Artikel primer hanya berisi pendapat, pedoman selalu eksperimen",
        "Pedoman tidak boleh menggunakan hasil penelitian",
        "Keduanya identik karena sama-sama diterbitkan berkala",
        "Pedoman selalu memuat data pasien baru, artikel primer tidak",
        "Pedoman merumuskan rekomendasi berdasarkan bukti dan konsensus, sedangkan artikel primer melaporkan data yang dikumpulkan peneliti"
      ],
      "correct": 4,
      "answerText": "Pedoman merumuskan rekomendasi berdasarkan bukti dan konsensus, sedangkan artikel primer melaporkan data yang dikumpulkan peneliti",
      "explanation": "Pedoman praktik menyusun rekomendasi untuk membantu keputusan klinis dengan mempertimbangkan bukti serta konsensus. Penelitian primer melaporkan data langsung dari suatu studi.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 13,
      "text": "[Kasus] Sebuah tim ingin mengetahui pengaruh intervensi terhadap pasien anak, tetapi artikel yang ditemukan hanya melibatkan orang dewasa. Cara menilai keterterapan yang paling tepat adalah...",
      "options": [
        "Menghapus kriteria usia dari pertanyaan penelitian",
        "Memeriksa perbedaan populasi dan menilai apakah hasil dapat ditransfer dengan aman",
        "Menganggap hasil berlaku karena diagnosisnya sama",
        "Mengganti outcome agar hasil penelitian tampak sesuai",
        "Menggunakan artikel tersebut tanpa modifikasi"
      ],
      "correct": 1,
      "answerText": "Memeriksa perbedaan populasi dan menilai apakah hasil dapat ditransfer dengan aman",
      "explanation": "Keterterapan bergantung pada kesesuaian populasi dan konteks. Perbedaan usia dapat memengaruhi kebutuhan, respons, dan keselamatan sehingga perlu dinilai, bukan diabaikan.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 14,
      "text": "Dalam strategi pencarian, mahasiswa menulis frasa 'pressure injury' di antara tanda kutip. Tujuan penggunaan tanda kutip adalah...",
      "options": [
        "Mengurutkan hasil berdasarkan tanggal",
        "Mencari istilah sebagai frasa yang berurutan",
        "Membatasi hasil hanya pada artikel tinjauan",
        "Membuang kata pertama dalam frasa",
        "Mencari seluruh sinonim secara otomatis"
      ],
      "correct": 1,
      "answerText": "Mencari istilah sebagai frasa yang berurutan",
      "explanation": "Tanda kutip membantu mesin pencari memperlakukan kata sebagai satu frasa. Ini berguna ketika urutan istilah memiliki makna khusus.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 15,
      "text": "[Kasus] Perawat hendak mencari literatur tentang hipertensi pada pekerja pertanian. Ia ingin mencakup istilah awam, istilah ilmiah, sinonim, dan istilah indeks. Mengapa strategi ini lebih baik daripada satu kata kunci saja?",
      "options": [
        "Istilah yang berbeda dapat digunakan penulis dan pengindeks untuk menggambarkan konsep yang sama",
        "Istilah indeks hanya digunakan pada penelitian lama",
        "Pencarian luas menjamin semua artikel memiliki mutu setara",
        "Satu kata kunci selalu menghasilkan terlalu banyak artikel berkualitas",
        "Sinonim menghilangkan kebutuhan membaca abstrak"
      ],
      "correct": 0,
      "answerText": "Istilah yang berbeda dapat digunakan penulis dan pengindeks untuk menggambarkan konsep yang sama",
      "explanation": "Menggabungkan istilah awam, ilmiah, sinonim, dan istilah indeks seperti MeSH meningkatkan peluang menemukan artikel relevan. Hasilnya tetap harus disaring dan dinilai secara kritis.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 16,
      "text": "Apa yang paling tepat dilakukan setelah artikel relevan ditemukan dan dinilai mutunya?",
      "options": [
        "Memilih hasil yang paling mudah dilakukan meskipun berisiko",
        "Mengabaikan preferensi pasien karena bukti sudah tersedia",
        "Mengintegrasikan bukti dengan keahlian klinis, kebutuhan dan nilai pasien, serta konteks pelayanan",
        "Menerapkan hasil tanpa diskusi agar lebih cepat",
        "Mengganti pertimbangan klinis dengan kesimpulan artikel"
      ],
      "correct": 2,
      "answerText": "Mengintegrasikan bukti dengan keahlian klinis, kebutuhan dan nilai pasien, serta konteks pelayanan",
      "explanation": "Praktik berbasis bukti menggabungkan bukti terbaik, keahlian klinis, kebutuhan atau preferensi pasien, dan konteks pelayanan. Artikel tidak berdiri sendiri sebagai perintah tindakan.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 17,
      "text": "[Kasus] Seorang mahasiswa memakai alat kecerdasan buatan untuk menemukan referensi jurnal. Sistem menghasilkan judul dan DOI yang terlihat meyakinkan, tetapi tautannya tidak menuju artikel tersebut. Tindakan yang tepat adalah...",
      "options": [
        "Memverifikasi DOI, nama jurnal, penulis, dan metadata pada sumber asli",
        "Mengganti DOI secara acak sampai ditemukan tautan",
        "Mengutip referensi karena formatnya sudah benar",
        "Menganggap referensi benar selama abstraknya masuk akal",
        "Mencantumkan AI sebagai penulis artikel"
      ],
      "correct": 0,
      "answerText": "Memverifikasi DOI, nama jurnal, penulis, dan metadata pada sumber asli",
      "explanation": "Buku memperingatkan bahwa AI dapat menghasilkan referensi yang tampak ilmiah tetapi tidak ada. Metadata dan DOI harus diperiksa di sumber asli sebelum sitasi digunakan.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 18,
      "text": "Dalam PICO, komponen yang menjelaskan hasil yang ingin diukur disebut...",
      "options": [
        "Comparison",
        "Population",
        "Intervention",
        "Indexing",
        "Outcome"
      ],
      "correct": 4,
      "answerText": "Outcome",
      "explanation": "Outcome adalah hasil yang ingin dinilai, misalnya penurunan nyeri, perubahan tekanan darah, atau penurunan kejadian luka. Komponen lain menjelaskan populasi, intervensi, dan pembanding.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 19,
      "text": "[Kasus] Sebuah studi intervensi menggunakan randomisasi untuk membagi peserta ke kelompok perlakuan dan pembanding. Fungsi utama randomisasi adalah...",
      "options": [
        "Menggantikan proses penilaian risiko bias lainnya",
        "Mengurangi kemungkinan perbedaan karakteristik awal antarkelompok yang mengganggu penilaian efek",
        "Menjamin tidak ada peserta yang keluar dari penelitian",
        "Memastikan seluruh peserta menerima intervensi yang sama",
        "Menghilangkan kebutuhan pengukuran outcome"
      ],
      "correct": 1,
      "answerText": "Mengurangi kemungkinan perbedaan karakteristik awal antarkelompok yang mengganggu penilaian efek",
      "explanation": "Randomisasi membantu menyeimbangkan faktor yang diketahui maupun tidak diketahui antarkelompok. Namun, kualitas penelitian tetap perlu dinilai, termasuk kehilangan subjek dan cara analisis.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 20,
      "text": "Apa tujuan utama penggunaan filter tahun, bahasa, jenis studi, atau kelompok usia dalam pencarian literatur?",
      "options": [
        "Mengubah desain penelitian asli",
        "Menentukan apakah artikel pasti valid",
        "Menggantikan perumusan pertanyaan klinis",
        "Membuktikan bahwa artikel terbaru selalu paling baik",
        "Menyaring hasil setelah strategi pencarian dasar dibangun"
      ],
      "correct": 4,
      "answerText": "Menyaring hasil setelah strategi pencarian dasar dibangun",
      "explanation": "Filter membantu mempersempit hasil sesuai kebutuhan, tetapi penerapannya setelah strategi dasar dibuat mengurangi risiko artikel penting terlewat. Tahun publikasi saja tidak menentukan kualitas.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 21,
      "text": "[Kasus] Dalam tugas kelompok, mahasiswa memasukkan nama pasien, alamat, dan nomor rekam medis pada lampiran analisis artikel. Masalah etis yang paling jelas adalah...",
      "options": [
        "Lampiran terlalu singkat",
        "Identitas pasien harus selalu dicantumkan agar kasus dipercaya",
        "Data pasien belum dianonimkan sehingga kerahasiaan dapat terancam",
        "Artikel tidak memakai desain eksperimen",
        "Mahasiswa belum menggunakan tabel"
      ],
      "correct": 2,
      "answerText": "Data pasien belum dianonimkan sehingga kerahasiaan dapat terancam",
      "explanation": "Buku menegaskan data pasien dalam tugas harus dianonimkan. Informasi yang dapat mengidentifikasi pasien tidak boleh dibagikan tanpa dasar dan perlindungan yang sesuai.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 22,
      "text": "Apa makna validitas dalam penilaian kritis penelitian?",
      "options": [
        "Seberapa banyak jurnal mengutip artikel tersebut",
        "Sejauh mana metode penelitian mendukung ketepatan hasil dan kesimpulannya",
        "Seberapa menarik judul artikel bagi pembaca",
        "Seberapa cepat penelitian dipublikasikan",
        "Seberapa panjang daftar pustaka yang digunakan"
      ],
      "correct": 1,
      "answerText": "Sejauh mana metode penelitian mendukung ketepatan hasil dan kesimpulannya",
      "explanation": "Validitas berhubungan dengan ketepatan rancangan, pelaksanaan, dan analisis sehingga hasil dapat dipercaya untuk pertanyaan yang diajukan. Popularitas atau panjang artikel bukan pengganti penilaian metode.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 23,
      "text": "[Kasus] Sebuah tim menemukan hasil penelitian yang menjanjikan, tetapi unit belum memiliki peralatan dan tenaga untuk melaksanakannya. Langkah paling bijak adalah...",
      "options": [
        "Mengubah outcome penelitian agar sesuai kemampuan unit",
        "Membuang bukti karena tidak langsung dapat diterapkan",
        "Meminta pasien menanggung seluruh biaya alat",
        "Menguji adaptasi melalui proyek perbaikan mutu dengan sumber daya dan indikator yang realistis",
        "Memaksakan penerapan penuh karena hasil penelitian positif"
      ],
      "correct": 3,
      "answerText": "Menguji adaptasi melalui proyek perbaikan mutu dengan sumber daya dan indikator yang realistis",
      "explanation": "Buku menyebut hasil penelitian dapat diadaptasi dan diuji melalui proyek perbaikan mutu sebelum diadopsi luas. Sumber daya dan konteks perlu dipertimbangkan agar perubahan aman serta berkelanjutan.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 24,
      "text": "Apa fungsi DOI pada artikel ilmiah?",
      "options": [
        "Menjadi pengenal digital yang membantu menemukan dan mengidentifikasi publikasi secara konsisten",
        "Menjadi skor kualitas penelitian",
        "Menunjukkan bahwa artikel selalu gratis",
        "Menggantikan nama penulis dan judul",
        "Menjamin bahwa seluruh data penelitian benar"
      ],
      "correct": 0,
      "answerText": "Menjadi pengenal digital yang membantu menemukan dan mengidentifikasi publikasi secara konsisten",
      "explanation": "DOI merupakan pengenal digital publikasi, bukan peringkat mutu. Keberadaan DOI tetap perlu diverifikasi kesesuaiannya dengan judul dan metadata artikel.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 25,
      "text": "[Kasus] Dua artikel menjawab pertanyaan yang sama. Artikel pertama memiliki sampel besar tetapi metode tidak transparan; artikel kedua sampelnya lebih kecil namun rancangan, analisis, dan keterbatasannya dijelaskan dengan baik. Kesimpulan paling tepat adalah...",
      "options": [
        "Artikel dengan sampel besar selalu lebih valid",
        "Jumlah sampel tidak boleh menjadi satu-satunya dasar; mutu metode dan kesesuaian pertanyaan juga dinilai",
        "Kedua artikel harus diberi bobot sama tanpa telaah",
        "Artikel dengan sampel kecil selalu tidak dapat digunakan",
        "Artikel pertama otomatis menjadi pedoman praktik"
      ],
      "correct": 1,
      "answerText": "Jumlah sampel tidak boleh menjadi satu-satunya dasar; mutu metode dan kesesuaian pertanyaan juga dinilai",
      "explanation": "Penilaian kritis menilai desain dan transparansi, bukan hanya ukuran sampel. Sampel besar tidak otomatis menghapus bias, sedangkan sampel kecil perlu dinilai sesuai tujuan dan desain penelitian.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 26,
      "text": "Pernyataan yang paling tepat tentang editorial atau artikel konseptual adalah...",
      "options": [
        "Selalu merupakan uji klinis acak",
        "Tidak boleh digunakan untuk memahami perkembangan gagasan",
        "Dapat mengembangkan argumen dan gagasan, tetapi tidak selalu menyajikan data penelitian baru",
        "Selalu merangkum semua uji klinis yang pernah dilakukan",
        "Pasti memiliki data primer dari pasien"
      ],
      "correct": 2,
      "answerText": "Dapat mengembangkan argumen dan gagasan, tetapi tidak selalu menyajikan data penelitian baru",
      "explanation": "Editorial dan artikel konseptual dapat membantu memahami perdebatan atau pengembangan gagasan. Namun, jenis publikasi ini tidak selalu menghasilkan data primer.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 27,
      "text": "[Kasus] Perawat mengadaptasi panduan edukasi dari penelitian luar negeri untuk pasien di komunitas dengan kebiasaan makan dan sumber pangan berbeda. Sikap yang paling sesuai dengan evidence-based practice adalah...",
      "options": [
        "Menggunakan kebiasaan lokal saja tanpa menilai risiko",
        "Mempertahankan inti bukti sambil menyesuaikan pelaksanaan dengan nilai dan konteks pasien",
        "Mengabaikan penelitian karena berasal dari negara lain",
        "Menerapkan seluruh rekomendasi tanpa dialog",
        "Menghapus semua komponen yang sulit tanpa mengevaluasi hasil"
      ],
      "correct": 1,
      "answerText": "Mempertahankan inti bukti sambil menyesuaikan pelaksanaan dengan nilai dan konteks pasien",
      "explanation": "Bukti ilmiah harus dipadukan dengan keahlian klinis serta nilai pasien dan konteks pelayanan. Adaptasi yang transparan dapat menjaga relevansi tanpa mengabaikan keamanan.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 28,
      "text": "Ketika NOT digunakan dalam pencarian literatur, fungsi yang paling tepat adalah...",
      "options": [
        "Mengecualikan istilah tertentu dari hasil pencarian dan digunakan secara hati-hati",
        "Menilai kualitas metodologi artikel",
        "Menambahkan semua sinonim yang berkaitan",
        "Mewajibkan dua kata muncul bersamaan",
        "Mencari kata sebagai satu frasa"
      ],
      "correct": 0,
      "answerText": "Mengecualikan istilah tertentu dari hasil pencarian dan digunakan secara hati-hati",
      "explanation": "NOT mengecualikan istilah tertentu. Penggunaannya perlu hati-hati karena dapat menghilangkan artikel relevan yang kebetulan menyebut istilah tersebut.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 29,
      "text": "[Kasus] Mahasiswa menyimpulkan bahwa intervensi pasti efektif untuk semua pasien karena satu uji menunjukkan hasil signifikan secara statistik. Apa langkah analitis yang paling tepat?",
      "options": [
        "Menilai besar efek, presisi, risiko bias, dan makna klinis hasil sebelum menyimpulkan",
        "Mengabaikan karakteristik sampel penelitian",
        "Menggunakan hasil tanpa membandingkan dengan pilihan lain",
        "Menganggap nilai signifikansi statistik cukup untuk semua keputusan",
        "Menyamakan signifikansi statistik dengan manfaat yang pasti dirasakan pasien"
      ],
      "correct": 0,
      "answerText": "Menilai besar efek, presisi, risiko bias, dan makna klinis hasil sebelum menyimpulkan",
      "explanation": "Hasil signifikan tidak otomatis bermakna klinis atau berlaku untuk semua pasien. Ukuran efek, presisi, validitas, dan keterterapan perlu diperiksa.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 30,
      "text": "Sikap akademik yang paling tepat ketika memakai kutipan langsung dari sebuah artikel adalah...",
      "options": [
        "Mengutip tanpa menyebut halaman atau sumber",
        "Mengubah beberapa kata agar tidak perlu sitasi",
        "Menyatakan kutipan sebagai hasil pemikiran sendiri",
        "Menyalin secara akurat, memberi tanda kutip, dan mencantumkan sumber",
        "Mencantumkan hanya nama jurnal tanpa penulis"
      ],
      "correct": 3,
      "answerText": "Menyalin secara akurat, memberi tanda kutip, dan mencantumkan sumber",
      "explanation": "Kutipan langsung harus akurat dan dibedakan dari tulisan sendiri, disertai sitasi yang memungkinkan sumber ditelusuri. Penggunaan kutipan juga sebaiknya terbatas dan relevan.",
      "chapter": "BAB 1",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    }
  ],
  "BAB 2": [
    {
      "id": 31,
      "text": "[Kasus] Seorang pasien sadar penuh dan memahami risiko, tetapi menolak tindakan yang direkomendasikan karena alasan pribadi. Perawat memastikan pasien memahami informasi dan mengajak berdiskusi tanpa memaksa. Dasar filosofis yang paling tampak adalah...",
      "options": [
        "Pengutamaan kenyamanan tenaga kesehatan",
        "Penyerahan semua keputusan kepada keluarga",
        "Penghormatan terhadap otonomi dan martabat manusia",
        "Penghapusan tanggung jawab profesional",
        "Paternalisme sebagai prinsip utama"
      ],
      "correct": 2,
      "answerText": "Penghormatan terhadap otonomi dan martabat manusia",
      "explanation": "Falsafah keperawatan menuntun perawat menghormati pasien sebagai pribadi yang memiliki nilai dan pilihan. Otonomi tidak berarti perawat berhenti memberi informasi; perawat tetap menjelaskan manfaat, risiko, dan pilihan yang aman.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 32,
      "text": "Pertanyaan 'apa hakikat manusia yang menjadi perhatian keperawatan?' terutama termasuk ranah...",
      "options": [
        "Aksiologi",
        "Teleologi",
        "Metodologi",
        "Ontologi",
        "Epistemologi"
      ],
      "correct": 3,
      "answerText": "Ontologi",
      "explanation": "Ontologi membahas apa yang dianggap nyata atau hakikat sesuatu. Dalam keperawatan, ranah ini memengaruhi apakah manusia dipahami hanya sebagai organisme biologis atau juga sebagai pribadi, anggota keluarga, dan sistem adaptif.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 33,
      "text": "[Kasus] Dalam rapat, perawat membahas apakah pengalaman pasien, hasil penelitian, refleksi etik, dan pengetahuan budaya dapat menjadi sumber pengetahuan keperawatan. Pembahasan tersebut berada pada ranah...",
      "options": [
        "Anatomi",
        "Ontologi",
        "Administrasi",
        "Aksiologi",
        "Epistemologi"
      ],
      "correct": 4,
      "answerText": "Epistemologi",
      "explanation": "Epistemologi membahas bagaimana pengetahuan diperoleh dan dibenarkan. Keperawatan dapat menggunakan bukti kuantitatif, pengalaman klinis, data kualitatif, refleksi etik, pengetahuan pasien, dan konteks budaya.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 34,
      "text": "Prinsip yang berkaitan dengan nilai dan tujuan tindakan profesional, termasuk keadilan dan tidak merugikan, disebut...",
      "options": [
        "Ontologi",
        "Metaparadigma",
        "Epistemologi",
        "Paradigma",
        "Aksiologi"
      ],
      "correct": 4,
      "answerText": "Aksiologi",
      "explanation": "Aksiologi membahas nilai dan tujuan tindakan. Prinsip menghormati martabat, berbuat baik, tidak merugikan, adil, jujur, dan setia pada tanggung jawab profesional menjadi dasar keputusan.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 35,
      "text": "[Kasus] Dua pasien membutuhkan sumber daya yang terbatas. Perawat menilai urgensi dan kebutuhan klinis dengan kriteria yang transparan serta tidak membedakan status sosial. Pertimbangan ini terutama memperlihatkan...",
      "options": [
        "Penerapan nilai keadilan dalam aksiologi",
        "Penggunaan ontologi untuk menentukan anatomi",
        "Penggunaan epistemologi untuk menghitung usia",
        "Pengabaian tanggung jawab etis",
        "Penerapan teori tanpa mempertimbangkan nilai"
      ],
      "correct": 0,
      "answerText": "Penerapan nilai keadilan dalam aksiologi",
      "explanation": "Aksiologi membantu menentukan nilai yang seharusnya mengarahkan tindakan. Pembagian sumber daya secara adil merupakan pertimbangan moral, bukan sekadar keputusan teknis.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 36,
      "text": "Falsafah keperawatan dapat dipahami paling tepat sebagai...",
      "options": [
        "Kumpulan diagnosis medis yang harus dihafal",
        "Pernyataan mendasar tentang keyakinan profesi mengenai manusia, kesehatan, lingkungan, dan tanggung jawab perawat",
        "Daftar prosedur yang wajib dilakukan pada semua pasien",
        "Pengganti seluruh ilmu biomedis",
        "Teknik pengukuran tanda vital"
      ],
      "correct": 1,
      "answerText": "Pernyataan mendasar tentang keyakinan profesi mengenai manusia, kesehatan, lingkungan, dan tanggung jawab perawat",
      "explanation": "Falsafah keperawatan memuat asumsi, alasan, makna, dan nilai yang memberi arah kepada profesi. Falsafah tidak menggantikan keterampilan klinis, tetapi memastikan keterampilan digunakan secara bertanggung jawab.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 37,
      "text": "[Kasus] Seorang perawat hanya mencatat tekanan darah dan hasil laboratorium, lalu menyimpulkan bahwa seluruh kebutuhan pasien sudah terkaji. Kritik filosofis paling tepat adalah...",
      "options": [
        "Lingkungan tidak termasuk perhatian keperawatan",
        "Pengkajian harus hanya menggunakan wawancara",
        "Ontologi hanya membahas cara mengutip jurnal",
        "Data biologis tidak pernah dibutuhkan dalam keperawatan",
        "Pandangan ontologisnya terlalu sempit karena pengalaman, relasi, dan lingkungan belum diperhatikan"
      ],
      "correct": 4,
      "answerText": "Pandangan ontologisnya terlalu sempit karena pengalaman, relasi, dan lingkungan belum diperhatikan",
      "explanation": "Pandangan tentang hakikat manusia memengaruhi data yang dianggap penting. Data biologis tetap penting, tetapi tidak cukup untuk memahami pasien sebagai pribadi yang memiliki pengalaman, relasi, dan konteks hidup.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 38,
      "text": "Pengetahuan kuantitatif dan kualitatif memiliki kegunaan berbeda dalam keperawatan. Pernyataan yang paling tepat adalah...",
      "options": [
        "Data kuantitatif tidak dapat digunakan dalam keperawatan",
        "Bukti kuantitatif dapat mengukur besaran efek, sedangkan data kualitatif membantu memahami pengalaman dan makna",
        "Keduanya tidak dapat saling melengkapi",
        "Data kualitatif hanya digunakan untuk mencatat tanda vital",
        "Data kualitatif selalu lebih benar daripada data kuantitatif"
      ],
      "correct": 1,
      "answerText": "Bukti kuantitatif dapat mengukur besaran efek, sedangkan data kualitatif membantu memahami pengalaman dan makna",
      "explanation": "Epistemologi mengakui beragam cara memperoleh pengetahuan. Metode dipilih sesuai pertanyaan: besaran efek dapat dinilai secara kuantitatif, sedangkan pengalaman dan makna dapat dipahami melalui pendekatan kualitatif.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 39,
      "text": "[Kasus] Mahasiswa berpendapat bahwa keterampilan prosedural yang tepat sudah cukup untuk disebut profesional, meskipun pasien merasa dipermalukan dan tidak diberi penjelasan. Tanggapan filosofis paling tepat adalah...",
      "options": [
        "Perasaan pasien tidak termasuk domain keperawatan",
        "Ketepatan prosedur selalu membenarkan cara apa pun",
        "Komunikasi boleh diabaikan selama tindakan selesai",
        "Keterampilan perlu diarahkan oleh nilai humanistik dan etis agar tindakan tetap bermakna",
        "Falsafah hanya diperlukan saat penelitian"
      ],
      "correct": 3,
      "answerText": "Keterampilan perlu diarahkan oleh nilai humanistik dan etis agar tindakan tetap bermakna",
      "explanation": "Falsafah memberi arah moral agar keterampilan digunakan secara manusiawi. Keberhasilan teknis tidak menghapus kewajiban menghormati martabat, memberi penjelasan, dan melibatkan pasien.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 40,
      "text": "Falsafah pada tingkat disipliner terutama berfungsi untuk...",
      "options": [
        "Menyeragamkan seluruh pengalaman pasien",
        "Menggantikan seluruh kebijakan rumah sakit",
        "Menentukan satu metode penelitian untuk semua pertanyaan",
        "Menjaga identitas dan landasan konseptual profesi keperawatan",
        "Membatasi perkembangan teori baru"
      ],
      "correct": 3,
      "answerText": "Menjaga identitas dan landasan konseptual profesi keperawatan",
      "explanation": "Falsafah membantu keperawatan menjelaskan apa yang diyakini profesi tentang manusia, kesehatan, lingkungan, dan tanggung jawab perawat. Landasan ini membedakan kontribusi keperawatan dari disiplin lain tanpa menutup kerja sama.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 41,
      "text": "[Kasus] Pasien dengan penyakit kronis menyatakan bahwa ia masih merasa hidupnya bermakna karena dapat menjalankan peran keluarga meskipun penyakitnya belum sembuh. Cara pandang yang paling sejalan dengan falsafah keperawatan adalah...",
      "options": [
        "Makna hidup tidak relevan terhadap pengalaman sakit",
        "Pasien tidak dapat disebut sehat karena masih memiliki diagnosis",
        "Kesehatan dan kesejahteraan tidak selalu identik dengan ketiadaan penyakit",
        "Penyakit kronis selalu meniadakan kemampuan pasien",
        "Keberhasilan keperawatan hanya ditentukan hasil laboratorium"
      ],
      "correct": 2,
      "answerText": "Kesehatan dan kesejahteraan tidak selalu identik dengan ketiadaan penyakit",
      "explanation": "Falsafah keperawatan memperhatikan pengalaman manusia secara luas. Kondisi kesehatan dapat berkaitan dengan fungsi, makna, relasi, harapan, dan kemampuan menjalankan peran, bukan hanya status diagnosis.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 42,
      "text": "Dalam pendidikan keperawatan, pendekatan humanistik menambahkan penekanan pada...",
      "options": [
        "Kecepatan menyelesaikan prosedur tanpa komunikasi",
        "Kepatuhan terhadap instruksi tanpa pertimbangan",
        "Penguasaan alat tanpa hubungan dengan pasien",
        "Dialog, refleksi, kehadiran terapeutik, dan tanggung jawab sosial",
        "Penghapusan pembelajaran ilmu klinis"
      ],
      "correct": 3,
      "answerText": "Dialog, refleksi, kehadiran terapeutik, dan tanggung jawab sosial",
      "explanation": "Program pendidikan perlu memadukan kompetensi teknis dan orientasi humanistik. Keterampilan prosedural tetap penting, tetapi harus disertai dialog, refleksi, serta tanggung jawab sosial.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 43,
      "text": "[Kasus] Rumah sakit ingin membuat kebijakan yang hanya berfokus pada angka kesembuhan, sementara kebutuhan pencegahan dan kontinuitas perawatan di rumah tidak dipertimbangkan. Analisis filosofis yang paling tepat adalah...",
      "options": [
        "Kontinuitas tidak berhubungan dengan hasil kesehatan",
        "Kebijakan tidak memiliki hubungan dengan falsafah",
        "Pencegahan selalu berada di luar keperawatan",
        "Nilai hanya relevan pada hubungan pribadi",
        "Kebijakan mencerminkan pilihan nilai dan dapat terlalu menyempitkan tujuan pelayanan"
      ],
      "correct": 4,
      "answerText": "Kebijakan mencerminkan pilihan nilai dan dapat terlalu menyempitkan tujuan pelayanan",
      "explanation": "Falsafah memengaruhi kebijakan dan pembagian sumber daya. Pilihan antara fokus pada penyakit atau memperhatikan pencegahan, keluarga, kontinuitas, dan determinan sosial merupakan pilihan nilai sekaligus keputusan sistem.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 44,
      "text": "Apa hubungan paling tepat antara falsafah dan teori keperawatan?",
      "options": [
        "Falsafah hanya digunakan setelah teori terbukti",
        "Teori merupakan prosedur klinis tanpa asumsi",
        "Falsafah memberi dasar asumsi dan nilai, sedangkan teori mengorganisasi konsep untuk menjelaskan fenomena dan memandu praktik",
        "Teori menggantikan falsafah sehingga keduanya tidak terkait",
        "Falsafah dan teori selalu memiliki arti yang sama"
      ],
      "correct": 2,
      "answerText": "Falsafah memberi dasar asumsi dan nilai, sedangkan teori mengorganisasi konsep untuk menjelaskan fenomena dan memandu praktik",
      "explanation": "Falsafah menyediakan landasan mengenai manusia, kesehatan, lingkungan, dan nilai. Teori kemudian menyusun konsep dan hubungan yang lebih terarah untuk memahami fenomena keperawatan.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 45,
      "text": "[Kasus] Perawat mengetahui pasien mengalami kecemasan sebelum operasi. Ia hanya berfokus pada hasil pemeriksaan fisik dan tidak menanyakan sumber ketakutan pasien. Dimensi filosofis yang paling kurang diperhatikan adalah...",
      "options": [
        "Kebutuhan organisasi untuk mencatat prosedur",
        "Prinsip menghapus semua data psikologis",
        "Manusia sebagai objek pengukuran semata",
        "Manusia sebagai pribadi yang mengalami dunia dan memiliki makna subjektif",
        "Kepentingan mengumpulkan statistik tanpa konteks"
      ],
      "correct": 3,
      "answerText": "Manusia sebagai pribadi yang mengalami dunia dan memiliki makna subjektif",
      "explanation": "Pengalaman sakit mencakup ketakutan, harapan, dan makna yang tidak selalu terlihat pada hasil pemeriksaan. Falsafah keperawatan mendorong pengkajian terhadap manusia secara lebih utuh.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 46,
      "text": "Mengapa refleksi filosofis dibutuhkan ketika perawat menghadapi konflik klinis?",
      "options": [
        "Karena refleksi membantu menilai asumsi, nilai, alasan, dan dampak moral dari pilihan tindakan",
        "Karena refleksi menghapus kebutuhan komunikasi",
        "Karena semua konflik dapat diselesaikan dengan satu teori",
        "Karena keputusan moral tidak memerlukan informasi pasien",
        "Karena refleksi menggantikan pemeriksaan klinis"
      ],
      "correct": 0,
      "answerText": "Karena refleksi membantu menilai asumsi, nilai, alasan, dan dampak moral dari pilihan tindakan",
      "explanation": "Refleksi filosofis tidak menggantikan keterampilan klinis, melainkan memberi arah agar tindakan dipilih secara manusiawi. Refleksi penting ketika terdapat ketegangan antara manfaat, risiko, pilihan pasien, dan keadilan.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 47,
      "text": "[Kasus] Perawat ingin mengetahui apakah program edukasi benar-benar meningkatkan kemampuan pasien mengelola penyakitnya. Ia menggabungkan data hasil pengukuran dan wawancara tentang pengalaman peserta. Pendekatan epistemologis tersebut menunjukkan...",
      "options": [
        "Anggapan bahwa data pengalaman tidak memiliki nilai",
        "Penggunaan satu jenis bukti untuk semua masalah",
        "Penggantian pengetahuan pasien oleh pengetahuan perawat",
        "Penggunaan lebih dari satu sumber pengetahuan sesuai jenis pertanyaan",
        "Penolakan terhadap metode ilmiah"
      ],
      "correct": 3,
      "answerText": "Penggunaan lebih dari satu sumber pengetahuan sesuai jenis pertanyaan",
      "explanation": "Pengetahuan keperawatan dapat berasal dari penelitian, pengalaman klinis, refleksi etik, pola hubungan, dan pengetahuan pasien. Pendekatan yang beragam dapat melengkapi pemahaman ketika setiap metode digunakan sesuai pertanyaan.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 48,
      "text": "Pernyataan yang paling tepat mengenai hubungan etika dan aksiologi adalah...",
      "options": [
        "Etika hanya membahas cara memperoleh data",
        "Etika sama dengan ontologi",
        "Etika membantu menilai tindakan berdasarkan nilai dan prinsip moral yang dianggap penting",
        "Etika hanya berlaku ketika tidak ada aturan tertulis",
        "Etika tidak berhubungan dengan keputusan klinis"
      ],
      "correct": 2,
      "answerText": "Etika membantu menilai tindakan berdasarkan nilai dan prinsip moral yang dianggap penting",
      "explanation": "Aksiologi membahas nilai dan tujuan tindakan. Prinsip etis seperti berbuat baik, tidak merugikan, keadilan, kejujuran, dan penghormatan martabat membantu menentukan tindakan yang dapat dipertanggungjawabkan.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 49,
      "text": "[Kasus] Pasien meminta waktu untuk berdiskusi dengan keluarga sebelum menentukan pilihan terapi. Perawat memberi kesempatan tersebut selama kondisi memungkinkan dan tetap memastikan pasien menjadi pusat pengambilan keputusan. Tindakan ini paling mencerminkan...",
      "options": [
        "Pengalihan tanggung jawab keputusan kepada keluarga",
        "Pengabaian hak pasien",
        "Penghargaan terhadap otonomi pasien yang dipahami dalam konteks relasi sosial",
        "Penerapan keputusan sepihak oleh perawat",
        "Penolakan terhadap nilai budaya pasien"
      ],
      "correct": 2,
      "answerText": "Penghargaan terhadap otonomi pasien yang dipahami dalam konteks relasi sosial",
      "explanation": "Falsafah keperawatan menempatkan pasien sebagai pribadi yang memiliki pilihan. Konteks keluarga dapat dihormati, tetapi keputusan pasien yang kompeten tetap perlu diperhatikan.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 50,
      "text": "Dalam konteks pelayanan, pendekatan paternalistik cenderung...",
      "options": [
        "Memastikan pasien memimpin seluruh proses tanpa informasi",
        "Menempatkan tenaga kesehatan sebagai pihak yang menentukan pilihan pasien demi kebaikan menurut penilaiannya",
        "Menghilangkan hubungan antara perawat dan pasien",
        "Mengutamakan pilihan pasien setelah informasi dijelaskan",
        "Mendorong dialog dua arah dan keputusan bersama"
      ],
      "correct": 1,
      "answerText": "Menempatkan tenaga kesehatan sebagai pihak yang menentukan pilihan pasien demi kebaikan menurut penilaiannya",
      "explanation": "Pendekatan paternalistik berisiko mengabaikan otonomi karena keputusan lebih banyak ditentukan tenaga kesehatan. Pendekatan yang menghormati pasien memastikan kapasitas, memberi informasi, mendengar alasan, dan merundingkan pilihan aman.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 51,
      "text": "[Kasus] Dalam evaluasi praktik, perawat menyadari bahwa ia lebih mempercayai pasien yang latar belakangnya mirip dengan dirinya. Refleksi ini paling berhubungan dengan kewajiban untuk...",
      "options": [
        "Menghindari pasien yang berbeda budaya",
        "Menyamakan semua pasien tanpa menilai kebutuhan",
        "Mengenali asumsi pribadi agar tidak menghasilkan perlakuan tidak adil",
        "Menggunakan intuisi tanpa pemeriksaan ulang",
        "Menyerahkan seluruh keputusan pada rekan kerja"
      ],
      "correct": 2,
      "answerText": "Mengenali asumsi pribadi agar tidak menghasilkan perlakuan tidak adil",
      "explanation": "Aksiologi menuntut keadilan dan pemahaman terhadap kekuasaan dalam relasi klinis. Refleksi terhadap bias membantu mencegah diskriminasi dan menjaga martabat setiap pasien.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 52,
      "text": "Apa perbedaan paling tepat antara keyakinan pribadi perawat dan falsafah disiplin keperawatan?",
      "options": [
        "Keyakinan pribadi berasal dari individu, sedangkan falsafah disiplin menyatakan landasan bersama yang membentuk identitas profesi",
        "Falsafah disiplin tidak dapat berkembang",
        "Falsafah disiplin hanya berisi aturan teknis",
        "Keduanya selalu identik",
        "Keyakinan pribadi selalu lebih tinggi daripada nilai profesi"
      ],
      "correct": 0,
      "answerText": "Keyakinan pribadi berasal dari individu, sedangkan falsafah disiplin menyatakan landasan bersama yang membentuk identitas profesi",
      "explanation": "Falsafah dapat berada pada tingkat pribadi, institusional, dan disipliner. Keyakinan pribadi perlu direfleksikan agar tidak bertentangan dengan tanggung jawab profesional dan nilai keperawatan.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 53,
      "text": "[Kasus] Dalam penelitian, tim menggunakan skala angka untuk mengetahui perubahan intensitas nyeri dan wawancara untuk memahami bagaimana pasien memaknai nyeri. Kesimpulan yang paling tepat adalah...",
      "options": [
        "Makna subjektif tidak dapat dipertimbangkan dalam keperawatan",
        "Pertanyaan yang berbeda dapat memerlukan cara memperoleh pengetahuan yang saling melengkapi",
        "Penelitian harus memilih satu jenis data tanpa alasan",
        "Skala angka selalu menggantikan pengalaman pasien",
        "Penggunaan wawancara membuat data angka tidak sah"
      ],
      "correct": 1,
      "answerText": "Pertanyaan yang berbeda dapat memerlukan cara memperoleh pengetahuan yang saling melengkapi",
      "explanation": "Epistemologi menjelaskan bagaimana pengetahuan diperoleh dan dibenarkan. Mengukur intensitas dan memahami makna merupakan tujuan berbeda yang dapat saling melengkapi.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 54,
      "text": "Nilai 'tidak merugikan' paling tepat diterapkan ketika perawat...",
      "options": [
        "Menunda seluruh intervensi sampai pasien sembuh sendiri",
        "Mempertimbangkan kemungkinan dampak buruk dan menghindari tindakan yang risikonya tidak sebanding dengan manfaat",
        "Memilih tindakan paling cepat tanpa menilai risiko",
        "Mengutamakan keinginan institusi dibanding keselamatan pasien",
        "Menghindari semua tindakan klinis tanpa pengecualian"
      ],
      "correct": 1,
      "answerText": "Mempertimbangkan kemungkinan dampak buruk dan menghindari tindakan yang risikonya tidak sebanding dengan manfaat",
      "explanation": "Tidak merugikan bukan berarti tidak pernah melakukan tindakan. Prinsip ini menuntut penilaian risiko dan manfaat serta pemilihan tindakan yang aman dan proporsional.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 55,
      "text": "[Kasus] Seorang pasien meminta penjelasan ulang karena istilah medis yang digunakan perawat terlalu sulit dipahami. Respons yang paling mencerminkan nilai penghormatan adalah...",
      "options": [
        "Menjelaskan kembali dengan bahasa yang dapat dipahami dan memastikan pemahaman pasien",
        "Meminta keluarga menjawab tanpa melibatkan pasien",
        "Menganggap pasien tidak kooperatif",
        "Mengulang istilah teknis dengan suara lebih keras",
        "Mengakhiri komunikasi karena informasi sudah diberikan"
      ],
      "correct": 0,
      "answerText": "Menjelaskan kembali dengan bahasa yang dapat dipahami dan memastikan pemahaman pasien",
      "explanation": "Penghormatan terhadap martabat mencakup komunikasi yang dapat dipahami. Informasi hanya bermakna bagi otonomi apabila pasien memiliki kesempatan untuk memahami dan bertanya.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 56,
      "text": "Dalam perkembangan ilmu, falsafah membantu peneliti sebelum mengukur kualitas hidup karena...",
      "options": [
        "Angka selalu dapat digunakan tanpa definisi",
        "Makna konsep dan asumsi yang digunakan perlu dijelaskan agar pengukuran memiliki dasar",
        "Kualitas hidup hanya merupakan masalah ekonomi",
        "Falsafah menentukan hasil penelitian sebelum data dikumpulkan",
        "Pengukuran tidak boleh dilakukan dalam keperawatan"
      ],
      "correct": 1,
      "answerText": "Makna konsep dan asumsi yang digunakan perlu dijelaskan agar pengukuran memiliki dasar",
      "explanation": "Falsafah mendasari konsep yang digunakan dalam penelitian. Sebelum mengukur kualitas hidup, peneliti perlu menjelaskan makna kualitas hidup yang dimaksud agar indikator dan interpretasi lebih konsisten.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 57,
      "text": "[Kasus] Seorang perawat menolak membagikan informasi pasien kepada teman yang tidak terlibat dalam perawatan, meskipun teman tersebut meminta karena penasaran. Nilai yang paling langsung mendasari tindakan itu adalah...",
      "options": [
        "Menyembunyikan informasi klinis dari tim yang berwenang",
        "Menghindari semua dokumentasi",
        "Menganggap privasi hanya urusan administratif",
        "Mengutamakan hubungan pertemanan",
        "Menjaga martabat, kepercayaan, dan tanggung jawab profesional"
      ],
      "correct": 4,
      "answerText": "Menjaga martabat, kepercayaan, dan tanggung jawab profesional",
      "explanation": "Aksiologi mencakup nilai kejujuran, kesetiaan profesional, penghormatan martabat, dan perlindungan pasien. Informasi hanya dibagikan sesuai kebutuhan dan kewenangan.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 58,
      "text": "Perbedaan paling tepat antara ontologi dan epistemologi adalah...",
      "options": [
        "Ontologi membahas apa yang dianggap nyata, sedangkan epistemologi membahas bagaimana pengetahuan tentangnya diperoleh dan dibenarkan",
        "Epistemologi membahas hakikat manusia, ontologi membahas bukti penelitian",
        "Ontologi membahas nilai tindakan, epistemologi membahas prosedur",
        "Ontologi dan epistemologi sama-sama hanya membahas etika",
        "Ontologi membahas metode statistik, epistemologi membahas anatomi"
      ],
      "correct": 0,
      "answerText": "Ontologi membahas apa yang dianggap nyata, sedangkan epistemologi membahas bagaimana pengetahuan tentangnya diperoleh dan dibenarkan",
      "explanation": "Ontologi bertanya tentang hakikat atau realitas yang menjadi perhatian. Epistemologi bertanya tentang sumber dan dasar pembenaran pengetahuan mengenai realitas tersebut.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 59,
      "text": "[Kasus] Sebuah rumah sakit menetapkan aturan bahwa pasien dengan kondisi serupa harus dinilai menggunakan kriteria klinis yang sama, tetapi kebutuhan khusus tetap diperiksa. Kebijakan ini terutama mengekspresikan...",
      "options": [
        "Pengutamaan status ekonomi",
        "Penghapusan pertimbangan moral dalam pelayanan",
        "Keseragaman tanpa mempertimbangkan kondisi",
        "Kebebasan institusi untuk memilih pasien",
        "Nilai keadilan yang mempertimbangkan kesetaraan dan kebutuhan"
      ],
      "correct": 4,
      "answerText": "Nilai keadilan yang mempertimbangkan kesetaraan dan kebutuhan",
      "explanation": "Aksiologi memengaruhi kebijakan pembagian sumber daya. Keadilan bukan berarti mengabaikan perbedaan kebutuhan, melainkan menggunakan kriteria yang dapat dipertanggungjawabkan dan tidak diskriminatif.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 60,
      "text": "Mengapa falsafah keperawatan tidak boleh dipakai untuk menggantikan ilmu klinis?",
      "options": [
        "Karena falsafah memberi arah nilai dan makna, sedangkan keputusan klinis tetap memerlukan pengetahuan dan keterampilan yang sesuai",
        "Karena ilmu klinis selalu bebas dari nilai",
        "Karena tindakan keperawatan hanya mengikuti teori abstrak",
        "Karena falsafah tidak berhubungan dengan praktik",
        "Karena keputusan moral tidak perlu mempertimbangkan kondisi pasien"
      ],
      "correct": 0,
      "answerText": "Karena falsafah memberi arah nilai dan makna, sedangkan keputusan klinis tetap memerlukan pengetahuan dan keterampilan yang sesuai",
      "explanation": "Refleksi filosofis memberi arah agar keterampilan digunakan secara manusiawi, tetapi tidak menggantikan keterampilan klinis. Praktik yang bertanggung jawab memadukan keduanya.",
      "chapter": "BAB 2",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    }
  ],
  "BAB 3": [
    {
      "id": 61,
      "text": "[Kasus] Dua perawat mengkaji pasien yang sama. Perawat pertama berfokus pada gejala dan fungsi organ, sedangkan perawat kedua juga mengkaji pengalaman sakit, keluarga, pekerjaan, budaya, dan lingkungan. Perbedaan fokus tersebut terutama dipengaruhi oleh...",
      "options": [
        "Jumlah alat yang tersedia di ruangan",
        "Jenis seragam perawat",
        "Paradigma yang membentuk data apa yang dianggap penting",
        "Lama waktu pasien dirawat",
        "Urutan nama dalam rekam medis"
      ],
      "correct": 2,
      "answerText": "Paradigma yang membentuk data apa yang dianggap penting",
      "explanation": "Paradigma bekerja seperti lensa yang mengarahkan pertanyaan, konsep, metode, dan interpretasi. Karena itu, cara pandang yang berbeda dapat membuat aspek pasien yang diperhatikan juga berbeda.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 62,
      "text": "Empat konsep utama dalam metaparadigma keperawatan adalah...",
      "options": [
        "Anatomi, fisiologi, patologi, dan farmakologi",
        "Penyakit, obat, rumah sakit, dan dokter",
        "Manusia, kesehatan, lingkungan, dan keperawatan",
        "Promosi, pencegahan, kuratif, dan rehabilitatif",
        "Individu, keluarga, diagnosis, dan tindakan"
      ],
      "correct": 2,
      "answerText": "Manusia, kesehatan, lingkungan, dan keperawatan",
      "explanation": "Metaparadigma memberi cakupan paling luas bagi disiplin keperawatan. Empat konsep ini menjadi kerangka untuk memahami manusia, kondisi kesehatannya, lingkungan yang memengaruhi, dan tindakan keperawatan.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 63,
      "text": "[Kasus] Peneliti ingin mengukur apakah edukasi terstruktur menurunkan tekanan darah dibanding edukasi biasa. Ia menggunakan instrumen terstandar dan membandingkan hasil numerik. Pendekatan paradigma yang paling sesuai adalah...",
      "options": [
        "Interpretif",
        "Positivistik",
        "Naratif",
        "Kritis",
        "Fenomenologis murni"
      ],
      "correct": 1,
      "answerText": "Positivistik",
      "explanation": "Paradigma positivistik menekankan pengukuran, hubungan sebab-akibat, dan generalisasi. Paradigma ini sesuai untuk pertanyaan yang ingin mengukur perubahan atau hubungan secara sistematis.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 64,
      "text": "Peneliti mewawancarai pasien untuk memahami bagaimana mereka memaknai hidup dengan penyakit kronis. Fokus utama penelitian tersebut sejalan dengan paradigma...",
      "options": [
        "Teknokratis",
        "Eksperimental",
        "Reduksionis",
        "Interpretif",
        "Positivistik"
      ],
      "correct": 3,
      "answerText": "Interpretif",
      "explanation": "Paradigma interpretif menekankan makna pengalaman manusia. Pendekatan ini sesuai ketika tujuan penelitian adalah memahami sudut pandang, makna, dan konteks hidup partisipan.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 65,
      "text": "[Kasus] Di suatu wilayah, pasien miskin lebih sering terlambat mendapat pelayanan karena transportasi dan pembiayaan. Peneliti menilai bagaimana struktur kebijakan dan relasi kekuasaan menghasilkan ketimpangan tersebut. Paradigma yang paling tepat adalah...",
      "options": [
        "Deskriptif sederhana",
        "Biomedis",
        "Positivistik",
        "Interpretif",
        "Kritis"
      ],
      "correct": 4,
      "answerText": "Kritis",
      "explanation": "Paradigma kritis memberi perhatian pada kekuasaan, struktur, dan ketidakadilan. Fokusnya bukan hanya menggambarkan keadaan, tetapi juga menganalisis faktor sosial yang membuat ketimpangan bertahan.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 66,
      "text": "Pendekatan yang memilih metode berdasarkan jenis masalah yang hendak diselesaikan paling dekat dengan paradigma...",
      "options": [
        "Pragmatis",
        "Positivistik saja",
        "Interpretif saja",
        "Kritis saja",
        "Biologis"
      ],
      "correct": 0,
      "answerText": "Pragmatis",
      "explanation": "Paradigma pragmatis memilih metode berdasarkan pertanyaan dan tujuan praktis. Pendekatan ini dapat menggabungkan cara kuantitatif maupun kualitatif bila keduanya relevan.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 67,
      "text": "[Kasus] Seorang pasien dengan penyakit kronis memiliki hasil laboratorium yang tidak normal, tetapi masih mampu menjalankan peran keluarga dan merasa hidupnya bermakna. Interpretasi metaparadigma kesehatan yang paling sesuai adalah...",
      "options": [
        "Kesehatan dapat dipahami sebagai proses, kemampuan berfungsi, adaptasi, dan kesejahteraan, bukan hanya bebas penyakit",
        "Kesehatan hanya berarti tidak pernah membutuhkan bantuan",
        "Kesehatan hanya ditentukan hasil laboratorium",
        "Kesehatan tidak berkaitan dengan pengalaman pasien",
        "Penyakit kronis selalu berarti tidak ada aspek kesehatan"
      ],
      "correct": 0,
      "answerText": "Kesehatan dapat dipahami sebagai proses, kemampuan berfungsi, adaptasi, dan kesejahteraan, bukan hanya bebas penyakit",
      "explanation": "Buku menjelaskan kesehatan sebagai keadaan maupun proses, termasuk fungsi, adaptasi, integrasi, kenyamanan, dan kesejahteraan. Oleh karena itu, pengalaman pasien tetap penting meskipun penyakit belum hilang.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 68,
      "text": "Metaparadigma manusia dalam keperawatan dapat mencakup...",
      "options": [
        "Hanya petugas kesehatan",
        "Hanya pasien yang dirawat inap",
        "Hanya orang yang memiliki diagnosis medis",
        "Hanya tubuh biologis",
        "Individu, keluarga, kelompok, maupun komunitas"
      ],
      "correct": 4,
      "answerText": "Individu, keluarga, kelompok, maupun komunitas",
      "explanation": "Konsep manusia tidak terbatas pada individu yang sedang dirawat. Keperawatan juga dapat memberi perhatian pada keluarga, kelompok, dan komunitas dengan kebutuhan biologis, psikologis, sosial, budaya, spiritual, serta perkembangan.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 69,
      "text": "[Kasus] Seorang petani mengalami pusing setelah bekerja di bawah panas, menggunakan pestisida tanpa alat pelindung, dan sulit mengakses air bersih. Dalam metaparadigma, panas, pestisida, dan akses air terutama dianalisis sebagai...",
      "options": [
        "Lingkungan",
        "Komponen teori yang tidak berkaitan dengan kesehatan",
        "Diagnosis medis",
        "Hanya karakter personal",
        "Hasil akhir keperawatan"
      ],
      "correct": 0,
      "answerText": "Lingkungan",
      "explanation": "Lingkungan mencakup faktor fisik, sosial, budaya, ekonomi, politik, dan teknologi. Dalam agronursing, paparan pestisida, panas, akses air, pola kerja, serta jaringan sosial merupakan bagian penting dari pengkajian.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 70,
      "text": "Fungsi paradigma dalam penelitian keperawatan yang paling tepat adalah...",
      "options": [
        "Membatasi penelitian hanya pada masalah biologis",
        "Mewajibkan semua penelitian memakai satu metode",
        "Menentukan hasil penelitian sebelum data dikumpulkan",
        "Memengaruhi pertanyaan penelitian, metode yang dipilih, dan cara menafsirkan data",
        "Menggantikan kebutuhan tinjauan pustaka"
      ],
      "correct": 3,
      "answerText": "Memengaruhi pertanyaan penelitian, metode yang dipilih, dan cara menafsirkan data",
      "explanation": "Paradigma membentuk cara peneliti memahami fenomena dan memilih cara mengetahuinya. Paradigma juga memengaruhi metode serta interpretasi sehingga alasan penelitian dapat dijelaskan secara konsisten.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 71,
      "text": "[Kasus] Seorang perawat mengevaluasi edukasi pasien hanya dari kenaikan nilai tes pengetahuan. Pasien ternyata masih takut melakukan perawatan di rumah dan tidak memiliki dukungan keluarga. Kelemahan evaluasi tersebut adalah...",
      "options": [
        "Tes pengetahuan tidak boleh digunakan dalam evaluasi",
        "Keluarga selalu harus mengambil alih perawatan",
        "Rasa takut tidak berkaitan dengan perilaku kesehatan",
        "Evaluasi tidak perlu mempertimbangkan tujuan pasien",
        "Hasil dinilai terlalu sempit karena pengalaman, kemampuan, dan konteks pasien belum dipertimbangkan"
      ],
      "correct": 4,
      "answerText": "Hasil dinilai terlalu sempit karena pengalaman, kemampuan, dan konteks pasien belum dipertimbangkan",
      "explanation": "Paradigma memengaruhi apa yang dianggap sebagai keberhasilan. Evaluasi person-centred dapat mempertimbangkan pengetahuan, keselamatan, pengalaman, kemampuan melanjutkan perawatan, dan dukungan yang tersedia.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 72,
      "text": "Perkembangan paradigma keperawatan memperluas fokus dari model yang dominan berorientasi penyakit menuju perhatian pada...",
      "options": [
        "Pengurangan peran perawat dalam pengkajian",
        "Kebutuhan, hubungan, kemandirian, adaptasi, sistem, kenyamanan, dan promosi kesehatan",
        "Prosedur teknis saja",
        "Diagnosis dokter sebagai satu-satunya dasar",
        "Penghapusan ilmu biomedis"
      ],
      "correct": 1,
      "answerText": "Kebutuhan, hubungan, kemandirian, adaptasi, sistem, kenyamanan, dan promosi kesehatan",
      "explanation": "Model biomedis tetap penting terutama pada kondisi akut, tetapi teori keperawatan memperluas fokus pada fenomena yang khas diperhatikan profesi. Perluasan ini tidak berarti menolak ilmu biomedis.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 73,
      "text": "[Kasus] Seorang perawat merencanakan intervensi bukan hanya untuk menurunkan gejala, tetapi juga meningkatkan rasa aman, kemandirian, dan kemampuan pasien menjalankan aktivitas bermakna. Hal ini menunjukkan pengaruh paradigma pada tahap...",
      "options": [
        "Diagnosis dan perencanaan tujuan asuhan",
        "Pemilihan seragam",
        "Pengarsipan dokumen saja",
        "Penentuan tarif pelayanan",
        "Pencatatan identitas administratif saja"
      ],
      "correct": 0,
      "answerText": "Diagnosis dan perencanaan tujuan asuhan",
      "explanation": "Paradigma membantu menghubungkan respons manusia dengan penyebab atau faktor yang berpengaruh, lalu menentukan hasil yang bermakna. Tujuan dapat melampaui normalisasi angka dan mencakup fungsi serta partisipasi pasien.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 74,
      "text": "Apa perbedaan paling tepat antara konsep manusia dalam metaparadigma dan konsep keperawatan?",
      "options": [
        "Manusia adalah pihak yang menjadi fokus perhatian, sedangkan keperawatan adalah tindakan profesional untuk membantu manusia",
        "Manusia dan keperawatan selalu berarti hal yang sama",
        "Manusia hanya berarti tenaga kesehatan",
        "Keperawatan hanya berarti penyakit",
        "Keperawatan merupakan lingkungan fisik pasien"
      ],
      "correct": 0,
      "answerText": "Manusia adalah pihak yang menjadi fokus perhatian, sedangkan keperawatan adalah tindakan profesional untuk membantu manusia",
      "explanation": "Metaparadigma membedakan empat konsep luas yang saling berkaitan. Manusia dapat berupa individu atau komunitas; keperawatan merupakan tindakan profesional untuk mempertahankan kesehatan, menghadapi penyakit, beradaptasi, atau meninggal dengan bermartabat.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 75,
      "text": "[Kasus] Sebuah tim mengkaji pasien pascastroke dengan data fungsi gerak, suasana hati, peran keluarga, akses rumah, dan dukungan sosial. Apa alasan utama pengkajian tersebut tidak sekadar mengumpulkan data sebanyak mungkin?",
      "options": [
        "Pengkajian luas bertujuan memperpanjang dokumentasi",
        "Semua data harus dikumpulkan tanpa prioritas",
        "Setiap dimensi harus selalu mendapat bobot yang sama",
        "Data dipilih untuk membangun hubungan yang relevan antara kondisi manusia dan konteksnya",
        "Data sosial menggantikan pemeriksaan fisik"
      ],
      "correct": 3,
      "answerText": "Data dipilih untuk membangun hubungan yang relevan antara kondisi manusia dan konteksnya",
      "explanation": "Paradigma holistik memperluas cakupan pengkajian, tetapi data tetap dipilih berdasarkan relevansi. Tujuannya memahami keterkaitan antarfenomena tanpa membebani pasien dengan pertanyaan yang tidak diperlukan.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 76,
      "text": "Kesehatan sebagai adaptasi paling tepat dipahami sebagai...",
      "options": [
        "Kepatuhan terhadap semua instruksi tanpa pilihan",
        "Ketiadaan seluruh stresor dalam kehidupan",
        "Kemampuan atau proses merespons perubahan dan mempertahankan integritas sesuai kondisi",
        "Keadaan ketika semua hasil pemeriksaan selalu normal",
        "Keadaan yang hanya dapat dicapai setelah rawat inap"
      ],
      "correct": 2,
      "answerText": "Kemampuan atau proses merespons perubahan dan mempertahankan integritas sesuai kondisi",
      "explanation": "Paradigma kontemporer dapat melihat kesehatan sebagai proses adaptasi. Seseorang dapat memiliki penyakit tetapi tetap berupaya mempertahankan fungsi, makna, relasi, dan kualitas hidup.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 77,
      "text": "[Kasus] Setelah pasien pulang, perawat menilai keberhasilan pelayanan dari keselamatan transisi, kemampuan keluarga merawat, pengalaman pasien, dan akses kontrol. Cara evaluasi tersebut paling mencerminkan...",
      "options": [
        "Pengukuran kepatuhan tanpa memperhatikan hambatan",
        "Penilaian hasil yang lebih luas dan berpusat pada manusia",
        "Penilaian administratif tanpa dampak klinis",
        "Penggantian outcome dengan jumlah formulir",
        "Evaluasi yang hanya mengutamakan jumlah prosedur"
      ],
      "correct": 1,
      "answerText": "Penilaian hasil yang lebih luas dan berpusat pada manusia",
      "explanation": "Evaluasi tidak hanya menilai hasil klinis. Pengalaman pasien, keselamatan, biaya, keadilan, dan kemampuan melanjutkan perawatan di rumah dapat menjadi hasil yang bermakna.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 78,
      "text": "Dalam paradigma kontemporer, manusia dipahami sebagai sistem terbuka yang hidup dalam hubungan dengan...",
      "options": [
        "Keluarga, komunitas, ekologi, dan sistem digital",
        "Satu prosedur yang sedang dilakukan",
        "Organ tubuh saja",
        "Ruang rawat saja",
        "Diagnosis yang ditetapkan dokter"
      ],
      "correct": 0,
      "answerText": "Keluarga, komunitas, ekologi, dan sistem digital",
      "explanation": "Buku menjelaskan bahwa manusia berinteraksi dengan lingkungan yang berlapis, termasuk keluarga, komunitas, ekologi, organisasi, dan teknologi. Karena itu, intervensi dapat berlangsung pada beberapa tingkat.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 79,
      "text": "[Kasus] Perawat komunitas ingin meneliti apakah rendahnya penggunaan alat pelindung di kalangan petani disebabkan hanya kurangnya pengetahuan. Ia juga menilai harga alat, panas, ketersediaan, norma kelompok, dan kebijakan kerja. Pendekatan ini menunjukkan...",
      "options": [
        "Penggunaan metode tanpa kerangka konsep",
        "Paradigma yang menganggap perilaku sepenuhnya biologis",
        "Paradigma sistemik yang melihat determinan lingkungan saling berinteraksi",
        "Pendekatan yang menghapus faktor sosial",
        "Paradigma yang menyalahkan individu"
      ],
      "correct": 2,
      "answerText": "Paradigma sistemik yang melihat determinan lingkungan saling berinteraksi",
      "explanation": "Lingkungan mencakup faktor ekonomi, sosial, budaya, dan kebijakan. Perilaku kesehatan tidak selalu dapat dijelaskan oleh pengetahuan individu karena berbagai faktor saling berhubungan.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 80,
      "text": "Mengapa paradigma dapat disebut sebagai 'lensa' dalam disiplin ilmu?",
      "options": [
        "Karena paradigma menyimpan data pasien",
        "Karena paradigma selalu tidak disadari dan tidak dapat diubah",
        "Karena paradigma menentukan aspek yang diperhatikan dan cara fenomena dipahami",
        "Karena paradigma hanya alat untuk melihat objek secara fisik",
        "Karena paradigma menggantikan metode pengumpulan data"
      ],
      "correct": 2,
      "answerText": "Karena paradigma menentukan aspek yang diperhatikan dan cara fenomena dipahami",
      "explanation": "Analogi lensa menunjukkan bahwa cara pandang memengaruhi apa yang tampak penting dan apa yang mungkin terabaikan. Paradigma memberi konsistensi dalam pertanyaan, konsep, metode, dan interpretasi.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 81,
      "text": "[Kasus] Dalam rapat mutu, satu anggota tim menyarankan semua pasien dinilai dengan indikator biologis yang sama. Anggota lain mengusulkan agar pengalaman pasien dan faktor lingkungan ikut dinilai sesuai relevansi. Perbedaan pendekatan ini terutama menyangkut...",
      "options": [
        "Perbedaan mengenai nama ruang perawatan",
        "Definisi dan penekanan yang diberikan terhadap konsep metaparadigma",
        "Perbedaan tentang jenis seragam tenaga kesehatan",
        "Perbedaan mengenai cara menyimpan obat",
        "Perbedaan tentang jadwal pergantian shift"
      ],
      "correct": 1,
      "answerText": "Definisi dan penekanan yang diberikan terhadap konsep metaparadigma",
      "explanation": "Teori dan paradigma dapat memberi definisi dan penekanan yang berbeda pada manusia, kesehatan, lingkungan, dan keperawatan. Perbedaan tersebut akan memengaruhi fokus pengkajian dan evaluasi.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 82,
      "text": "Peran perawat dalam metaparadigma keperawatan paling tepat digambarkan sebagai...",
      "options": [
        "Pelaksana instruksi tanpa penilaian",
        "Pengamat pasif terhadap perubahan kesehatan",
        "Pengganti seluruh keputusan pasien",
        "Profesional yang mengkaji, mengambil keputusan, mendidik, mengadvokasi, dan bermitra dengan pasien",
        "Pihak yang hanya mengurus administrasi"
      ],
      "correct": 3,
      "answerText": "Profesional yang mengkaji, mengambil keputusan, mendidik, mengadvokasi, dan bermitra dengan pasien",
      "explanation": "Keperawatan bukan sekadar pelaksanaan instruksi. Buku menegaskan perawat memiliki peran pengkaji, pengambil keputusan, pendidik, advokat, dan mitra pasien.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 83,
      "text": "[Kasus] Seorang pasien merasa tujuan perawatan yang ditetapkan tim tidak sesuai dengan hal yang ia anggap penting, yaitu kembali mengurus anak. Perawat kemudian menyesuaikan sasaran rehabilitasi dengan tujuan tersebut. Pendekatan ini paling kuat mencerminkan...",
      "options": [
        "Model yang menolak partisipasi pasien",
        "Keputusan sepihak demi efisiensi",
        "Paradigma person-centred yang mempertimbangkan tujuan pasien",
        "Evaluasi yang hanya menggunakan angka laboratorium",
        "Pendekatan berpusat pada prosedur"
      ],
      "correct": 2,
      "answerText": "Paradigma person-centred yang mempertimbangkan tujuan pasien",
      "explanation": "Tujuan asuhan sebaiknya bermakna bagi pasien. Paradigma person-centred memperhatikan pilihan, pengalaman, dan tujuan hidup, bukan hanya hasil klinis yang ditentukan tenaga kesehatan.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 84,
      "text": "Salah satu risiko pengkajian yang terlalu sempit menurut pembahasan paradigma adalah...",
      "options": [
        "Pasien otomatis lebih mandiri",
        "Hubungan antara konsep selalu menjadi lebih jelas",
        "Seluruh data menjadi lebih akurat",
        "Waktu pengkajian pasti lebih panjang",
        "Aspek penting seperti pengalaman, lingkungan, atau tujuan pasien dapat terlewat"
      ],
      "correct": 4,
      "answerText": "Aspek penting seperti pengalaman, lingkungan, atau tujuan pasien dapat terlewat",
      "explanation": "Paradigma yang terlalu sempit membuat sebagian fenomena tidak terlihat. Misalnya, hanya menilai tanda vital dapat mengabaikan ketakutan, relasi keluarga, pekerjaan, nilai, dan lingkungan.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 85,
      "text": "[Kasus] Peneliti menggunakan metode survei untuk mengukur kecenderungan perilaku, lalu wawancara untuk memahami alasan di balik hasil survei. Pilihan ini paling sesuai dengan pemahaman bahwa...",
      "options": [
        "Metode kuantitatif dan kualitatif tidak boleh digunakan bersama",
        "Survei tidak dapat memberikan informasi yang berguna",
        "Wawancara hanya digunakan untuk menguji angka",
        "Satu paradigma harus digunakan untuk semua masalah",
        "Metode dapat disesuaikan dengan tujuan pertanyaan dan dipadukan secara saling melengkapi"
      ],
      "correct": 4,
      "answerText": "Metode dapat disesuaikan dengan tujuan pertanyaan dan dipadukan secara saling melengkapi",
      "explanation": "Paradigma pragmatis memungkinkan metode dipilih berdasarkan masalah. Penggabungan data angka dan pengalaman dapat membantu menjelaskan aspek yang berbeda dari fenomena yang sama.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 86,
      "text": "Lingkungan dalam metaparadigma keperawatan sebaiknya dipahami sebagai...",
      "options": [
        "Kondisi yang tidak dapat diubah",
        "Faktor di luar perhatian perawat",
        "Bangunan rumah sakit saja",
        "Kondisi fisik dan sosial yang dapat menjadi sumber risiko maupun sumber daya",
        "Cuaca saja"
      ],
      "correct": 3,
      "answerText": "Kondisi fisik dan sosial yang dapat menjadi sumber risiko maupun sumber daya",
      "explanation": "Lingkungan meliputi kondisi fisik, sosial, budaya, ekonomi, politik, dan teknologi. Lingkungan dapat dimodifikasi atau diadvokasi agar lebih mendukung kesehatan.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 87,
      "text": "[Kasus] Tim puskesmas memetakan kebutuhan individu, kelompok tani, pemerintah desa, serta akses pelayanan untuk menyusun program kesehatan. Tingkat penerapan paradigma yang tampak adalah...",
      "options": [
        "Hanya tingkat biologis pasien",
        "Individu, kelompok, organisasi, dan komunitas",
        "Hanya penilaian laboratorium",
        "Hanya hubungan antara dua tenaga kesehatan",
        "Hanya kebijakan rumah sakit"
      ],
      "correct": 1,
      "answerText": "Individu, kelompok, organisasi, dan komunitas",
      "explanation": "Paradigma kontemporer memandang intervensi dapat terjadi pada individu, kelompok, organisasi, dan masyarakat. Masalah kesehatan sering dipengaruhi oleh hubungan antartingkat tersebut.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 88,
      "text": "Apa alasan paradigma membantu komunikasi dan evaluasi mutu dalam tim?",
      "options": [
        "Paradigma menggantikan standar dokumentasi",
        "Paradigma menghapus perbedaan peran profesi",
        "Paradigma menentukan hasil pasien tanpa intervensi",
        "Paradigma membuat alasan pengumpulan data, pemilihan tindakan, dan penilaian hasil lebih dapat dijelaskan",
        "Paradigma membuat semua anggota tim selalu memiliki pendapat sama"
      ],
      "correct": 3,
      "answerText": "Paradigma membuat alasan pengumpulan data, pemilihan tindakan, dan penilaian hasil lebih dapat dijelaskan",
      "explanation": "Paradigma memberi kerangka bersama untuk menjelaskan mengapa data dikumpulkan, tindakan dipilih, dan hasil dinilai. Kerangka ini mendukung konsistensi serta komunikasi tim.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 89,
      "text": "[Kasus] Seorang pasien dengan keterbatasan gerak tinggal di rumah yang memiliki tangga curam dan kamar mandi tanpa pegangan. Dalam pengkajian keperawatan, informasi tersebut penting karena...",
      "options": [
        "Masalah hanya dapat diselesaikan dengan obat",
        "Lingkungan rumah dapat memengaruhi keselamatan, fungsi, dan kemampuan pasien",
        "Lingkungan rumah tidak termasuk domain keperawatan",
        "Pengkajian lingkungan menggantikan pemeriksaan pasien",
        "Kondisi rumah selalu sama pentingnya dengan hasil laboratorium"
      ],
      "correct": 1,
      "answerText": "Lingkungan rumah dapat memengaruhi keselamatan, fungsi, dan kemampuan pasien",
      "explanation": "Lingkungan merupakan komponen metaparadigma yang dapat menjadi sumber risiko atau sumber daya. Data rumah membantu perawat merencanakan intervensi yang realistis dan aman.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 90,
      "text": "Pernyataan yang paling tepat mengenai hubungan empat konsep metaparadigma adalah...",
      "options": [
        "Keperawatan hanya merupakan hasil dari lingkungan",
        "Lingkungan hanya berpengaruh pada penyakit infeksi",
        "Manusia dan kesehatan memiliki arti yang sama",
        "Setiap konsep berdiri sendiri tanpa hubungan",
        "Keempatnya saling berkaitan dan menjadi kerangka untuk membaca fenomena keperawatan"
      ],
      "correct": 4,
      "answerText": "Keempatnya saling berkaitan dan menjadi kerangka untuk membaca fenomena keperawatan",
      "explanation": "Metaparadigma bukan empat kotak yang terpisah. Manusia, kesehatan, lingkungan, dan keperawatan saling memengaruhi dan bersama-sama membentuk cara memahami situasi pasien.",
      "chapter": "BAB 3",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    }
  ],
  "BAB 4": [
    {
      "id": 91,
      "text": "[Kasus] Pasien kanker mengeluh nyeri, sulit tidur, takut kehilangan pekerjaan, dan merasa jauh dari keluarga. Perawat hanya berencana memberi intervensi pada skala nyeri. Pendekatan yang lebih sesuai holistic care adalah...",
      "options": [
        "Menangani seluruh keluhan dengan terapi komplementer tanpa pengkajian",
        "Menganggap nyeri sebagai satu-satunya masalah",
        "Mengkaji keterkaitan fisik, psikologis, sosial, spiritual, dan lingkungan sebelum menetapkan prioritas",
        "Menyerahkan seluruh perawatan kepada keluarga",
        "Mengabaikan masalah yang tidak dapat diukur"
      ],
      "correct": 2,
      "answerText": "Mengkaji keterkaitan fisik, psikologis, sosial, spiritual, dan lingkungan sebelum menetapkan prioritas",
      "explanation": "Holistic care memandang manusia sebagai kesatuan yang saling terkait. Nyeri dapat memengaruhi kecemasan, tidur, pekerjaan, dan relasi sehingga pengkajian perlu melihat hubungan antardimensi serta tetap menentukan prioritas.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 92,
      "text": "Makna utama holisme dalam keperawatan adalah...",
      "options": [
        "Perawatan harus menggunakan semua terapi yang tersedia",
        "Masalah fisik tidak perlu diperiksa",
        "Setiap dimensi pasien selalu memiliki bobot sama",
        "Manusia dipahami sebagai keutuhan yang tidak cukup dijelaskan dengan memisahkan setiap bagiannya",
        "Pasien dipahami berdasarkan diagnosis saja"
      ],
      "correct": 3,
      "answerText": "Manusia dipahami sebagai keutuhan yang tidak cukup dijelaskan dengan memisahkan setiap bagiannya",
      "explanation": "Holisme menekankan bahwa keseluruhan memiliki sifat yang tidak cukup dijelaskan oleh bagian-bagian terpisah. Tubuh, pikiran, hubungan, budaya, spiritualitas, dan lingkungan dapat saling memengaruhi.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 93,
      "text": "[Kasus] Perawat akan melakukan tindakan yang dapat membuat pasien merasa rentan. Ia memperkenalkan diri, menjelaskan prosedur, meminta izin, menutup tirai, dan memberi kesempatan pasien bertanya. Sikap ini paling jelas mencerminkan...",
      "options": [
        "Paternalisme",
        "Reduksionisme",
        "Indiferensi",
        "Penghindaran komunikasi",
        "Humanisme"
      ],
      "correct": 4,
      "answerText": "Humanisme",
      "explanation": "Humanisme mengakui pasien sebagai pribadi yang memiliki martabat, pilihan, makna, dan potensi. Tindakan sederhana seperti meminta izin dan menjaga privasi membuat pasien diperlakukan sebagai subjek, bukan objek tindakan.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 94,
      "text": "Dimensi spiritual dalam holistic care terutama berkaitan dengan...",
      "options": [
        "Makna, harapan, hubungan dengan yang dianggap suci, dan sumber kekuatan",
        "Pekerjaan, pendapatan, dan jaringan sosial saja",
        "Kualitas udara dan suhu ruangan",
        "Hasil laboratorium dan fungsi organ",
        "Keterampilan motorik dan mobilitas"
      ],
      "correct": 0,
      "answerText": "Makna, harapan, hubungan dengan yang dianggap suci, dan sumber kekuatan",
      "explanation": "Dimensi spiritual tidak terbatas pada praktik agama formal. Perawat berupaya memahami makna, harapan, keyakinan, dan sumber kekuatan pasien tanpa menilai atau memaksakan keyakinan tertentu.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 95,
      "text": "[Kasus] Pasien meminta keluarga hadir ketika menerima edukasi karena merasa lebih tenang jika didampingi. Perawat mengakomodasi permintaan tersebut setelah memastikan persetujuan pasien. Prinsip yang paling tampak adalah...",
      "options": [
        "Pengalihan seluruh tanggung jawab kepada keluarga",
        "Pengabaian kerahasiaan tanpa persetujuan",
        "Pemaksaan budaya keluarga kepada pasien",
        "Kemitraan dan penghargaan terhadap pilihan pasien",
        "Ketergantungan yang harus selalu dihilangkan"
      ],
      "correct": 3,
      "answerText": "Kemitraan dan penghargaan terhadap pilihan pasien",
      "explanation": "Kemitraan berarti tujuan dan proses perawatan dibangun bersama. Keluarga dapat menjadi sumber dukungan jika kehadirannya sesuai preferensi pasien dan tidak mengurangi hak atau privasinya.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 96,
      "text": "Apa perbedaan paling tepat antara holistic care dan penggunaan terapi komplementer?",
      "options": [
        "Holistic care tidak boleh menggunakan obat",
        "Holistic care berarti semua pasien harus menerima pijat dan herbal",
        "Holistic care adalah cara pandang menyeluruh, sedangkan terapi komplementer hanyalah salah satu kemungkinan intervensi",
        "Keduanya memiliki arti yang sama",
        "Terapi komplementer selalu lebih utama daripada terapi klinis"
      ],
      "correct": 2,
      "answerText": "Holistic care adalah cara pandang menyeluruh, sedangkan terapi komplementer hanyalah salah satu kemungkinan intervensi",
      "explanation": "Holistic care lebih luas daripada terapi komplementer. Perawatan tetap dapat disebut holistik ketika tindakan utama berupa obat atau prosedur, asalkan kebutuhan dan pengalaman pasien dipertimbangkan.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 97,
      "text": "[Kasus] Keluarga meminta perawat memberikan ramuan herbal yang biasa digunakan di rumah. Perawat tidak langsung melarang maupun menyetujui, tetapi menilai bahan, dosis, interaksi obat, bukti, dan preferensi pasien. Sikap tersebut terutama menunjukkan...",
      "options": [
        "Keselamatan dan penilaian risiko intervensi komplementer",
        "Penggantian terapi medis tanpa konsultasi",
        "Penolakan semua praktik budaya",
        "Pengutamaan popularitas intervensi",
        "Penerimaan otomatis terhadap semua produk tradisional"
      ],
      "correct": 0,
      "answerText": "Keselamatan dan penilaian risiko intervensi komplementer",
      "explanation": "Intervensi komplementer harus dinilai berdasarkan bukti, kontraindikasi, interaksi, kompetensi, dan preferensi pasien. Penghormatan budaya tidak berarti mengabaikan risiko keselamatan.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 98,
      "text": "Dimensi sosial dalam pengkajian holistik paling tepat meliputi...",
      "options": [
        "Pola napas dan tekanan darah saja",
        "Keluarga, pekerjaan, ekonomi, jaringan dukungan, dan akses layanan",
        "Refleks dan fungsi saraf saja",
        "Keyakinan spiritual saja",
        "Suhu, cahaya, dan kebisingan saja"
      ],
      "correct": 1,
      "answerText": "Keluarga, pekerjaan, ekonomi, jaringan dukungan, dan akses layanan",
      "explanation": "Dimensi sosial memperhatikan hubungan pasien dengan keluarga dan masyarakat, peran kerja, kondisi ekonomi, dukungan, dan akses pelayanan. Faktor tersebut dapat memengaruhi kemampuan pasien menjalani rencana perawatan.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 99,
      "text": "[Kasus] Pasien menolak praktik spiritual yang ditawarkan oleh anggota keluarga. Perawat sebaiknya...",
      "options": [
        "Menghormati pilihan pasien dan tidak memaksakan praktik spiritual",
        "Menganggap pasien tidak memiliki kebutuhan spiritual",
        "Mengganti praktik dengan kegiatan yang dipilih perawat",
        "Mencatat pasien sebagai tidak kooperatif",
        "Meminta keluarga tetap menjalankannya demi kebaikan pasien"
      ],
      "correct": 0,
      "answerText": "Menghormati pilihan pasien dan tidak memaksakan praktik spiritual",
      "explanation": "Pengkajian spiritual bertujuan memahami kebutuhan dan sumber koping, bukan menilai keyakinan. Praktik spiritual tidak boleh dipaksakan; pilihan pasien tetap dihormati.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 100,
      "text": "Kehadiran terapeutik paling tepat diartikan sebagai...",
      "options": [
        "Perhatian yang utuh, responsif, dan tidak menghakimi terhadap pengalaman pasien",
        "Berada di ruangan tanpa memperhatikan pasien",
        "Menyelesaikan tugas tanpa membangun komunikasi",
        "Menyetujui semua permintaan tanpa menilai keselamatan",
        "Memberi nasihat sebanyak mungkin"
      ],
      "correct": 0,
      "answerText": "Perhatian yang utuh, responsif, dan tidak menghakimi terhadap pengalaman pasien",
      "explanation": "Kehadiran terapeutik tampak melalui perhatian, mendengarkan, respons yang sesuai, dan sikap tidak menghakimi. Kontak mata, nada suara, dan jeda dapat membantu pasien mengungkapkan masalah.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 101,
      "text": "[Kasus] Pasien mengalami nyeri yang sama dengan pasien lain, tetapi mengatakan nyeri membuatnya takut tidak bisa kembali bekerja. Perawat perlu menggali kekhawatiran tersebut karena...",
      "options": [
        "Semua pasien harus memiliki respons emosional yang sama",
        "Makna gejala dipengaruhi konteks kehidupan dan peran pasien",
        "Kekhawatiran pasien merupakan masalah di luar keperawatan",
        "Nyeri hanya dapat dinilai berdasarkan skala angka",
        "Pekerjaan tidak berpengaruh terhadap pengalaman sakit"
      ],
      "correct": 1,
      "answerText": "Makna gejala dipengaruhi konteks kehidupan dan peran pasien",
      "explanation": "Gejala yang sama dapat memiliki makna berbeda bagi setiap orang. Pengkajian holistik tidak hanya melihat intensitas gejala, tetapi juga pengaruhnya pada peran, harapan, relasi, dan kualitas hidup.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 102,
      "text": "Pendekatan humanistik memandang pasien sebagai...",
      "options": [
        "Sumber data yang tidak perlu diajak berdialog",
        "Subjek yang memiliki kebebasan, pilihan, makna, dan potensi",
        "Penerima pasif semua keputusan profesional",
        "Kumpulan organ yang dapat dipisahkan dari pengalaman",
        "Objek prosedur yang harus patuh"
      ],
      "correct": 1,
      "answerText": "Subjek yang memiliki kebebasan, pilihan, makna, dan potensi",
      "explanation": "Humanisme menegaskan nilai manusia dan mengakui pasien sebagai pihak yang mengetahui kehidupannya. Pengetahuan klinis perawat perlu dipertemukan dengan pengalaman pasien melalui dialog.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 103,
      "text": "[Kasus] Pasien mengeluhkan suara bising, cahaya yang terlalu terang, dan tidak memiliki ruang pribadi saat istirahat. Dalam holistic care, masalah tersebut termasuk dimensi...",
      "options": [
        "Kognitif",
        "Spiritual",
        "Lingkungan",
        "Peran sosial",
        "Perkembangan"
      ],
      "correct": 2,
      "answerText": "Lingkungan",
      "explanation": "Dimensi lingkungan mencakup udara, kebisingan, cahaya, suhu, kebersihan, ruang pribadi, serta kondisi rumah dan tempat kerja. Lingkungan dapat memengaruhi kenyamanan dan proses pemulihan.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 104,
      "text": "Mengapa perawat tidak perlu menggunakan semua intervensi holistik secara bersamaan?",
      "options": [
        "Intervensi hanya ditentukan oleh kebiasaan perawat",
        "Semakin banyak intervensi selalu semakin aman",
        "Pasien tidak perlu dilibatkan dalam pemilihan tindakan",
        "Intervensi harus dipilih secara terarah berdasarkan kebutuhan, prioritas, keselamatan, bukti, dan persetujuan",
        "Holistic care hanya berisi terapi nonfarmakologis"
      ],
      "correct": 3,
      "answerText": "Intervensi harus dipilih secara terarah berdasarkan kebutuhan, prioritas, keselamatan, bukti, dan persetujuan",
      "explanation": "Holistic care bukan penggunaan sebanyak mungkin intervensi. Pengkajian digunakan untuk menentukan prioritas, kemudian tindakan dipilih sesuai bukti, risiko, kompetensi, dan preferensi pasien.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 105,
      "text": "[Kasus] Pasien lanjut usia mengalami gangguan tidur karena lampu ruangan menyala sepanjang malam dan petugas sering masuk tanpa kebutuhan mendesak. Intervensi yang paling sesuai adalah...",
      "options": [
        "Menghentikan seluruh pemantauan malam",
        "Menata lingkungan dan alur perawatan agar istirahat terlindungi tanpa mengurangi pemantauan yang diperlukan",
        "Memberikan obat tidur kepada semua pasien tanpa pengkajian",
        "Mengabaikan keluhan karena tanda vital stabil",
        "Meminta pasien menyesuaikan diri dengan kebisingan"
      ],
      "correct": 1,
      "answerText": "Menata lingkungan dan alur perawatan agar istirahat terlindungi tanpa mengurangi pemantauan yang diperlukan",
      "explanation": "Lingkungan fisik dapat mengganggu atau mendukung tidur. Perawat dapat mengurangi cahaya dan kebisingan serta mengatur tindakan yang tidak mendesak, sambil tetap mempertahankan keselamatan pasien.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 106,
      "text": "Hubungan antara dimensi fisik dan psikologis paling tepat dicontohkan oleh...",
      "options": [
        "Pekerjaan yang memengaruhi pendapatan saja",
        "Keyakinan yang tidak berhubungan dengan pengalaman sakit",
        "Suhu ruangan yang tidak memengaruhi kenyamanan",
        "Akses layanan yang hanya memengaruhi administrasi",
        "Nyeri yang mengganggu tidur dan meningkatkan kecemasan"
      ],
      "correct": 4,
      "answerText": "Nyeri yang mengganggu tidur dan meningkatkan kecemasan",
      "explanation": "Dimensi holistik saling berkaitan. Nyeri dapat mengganggu tidur, memengaruhi suasana hati, menurunkan nafsu makan, dan mengubah peran sosial pasien.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 107,
      "text": "[Kasus] Perawat ingin menggunakan teknik relaksasi pada pasien yang cemas. Sebelum melakukannya, perawat sebaiknya memastikan...",
      "options": [
        "Semua pasien menyukai teknik yang sama",
        "Teknik tersebut menggantikan kebutuhan pengkajian",
        "Pasien tidak perlu diberi informasi karena risikonya kecil",
        "Teknik sesuai kondisi pasien, tidak menimbulkan risiko, berada dalam kompetensi, dan disetujui pasien",
        "Teknik sedang populer di media sosial"
      ],
      "correct": 3,
      "answerText": "Teknik sesuai kondisi pasien, tidak menimbulkan risiko, berada dalam kompetensi, dan disetujui pasien",
      "explanation": "Intervensi komplementer harus dinilai secara kritis, termasuk bukti, kontraindikasi, kompetensi, dan preferensi. Persetujuan pasien tetap diperlukan meskipun teknik dianggap sederhana.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 108,
      "text": "Dalam holistic care, pengetahuan pengalaman pasien berfungsi untuk...",
      "options": [
        "Menentukan diagnosis medis secara sepihak",
        "Menghilangkan kebutuhan evaluasi",
        "Membatalkan semua bukti ilmiah",
        "Menggantikan seluruh pertimbangan profesional",
        "Melengkapi pengetahuan klinis agar tujuan dan intervensi sesuai kehidupan pasien"
      ],
      "correct": 4,
      "answerText": "Melengkapi pengetahuan klinis agar tujuan dan intervensi sesuai kehidupan pasien",
      "explanation": "Perawat dan pasien membawa bentuk pengetahuan yang berbeda. Dialog membantu mempertemukan pengetahuan klinis dengan nilai, tujuan, dan keterbatasan yang dialami pasien.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 109,
      "text": "[Kasus] Pasien merasa malu membicarakan masalah eliminasi. Respons yang paling mendukung pendekatan holistik-humanistik adalah...",
      "options": [
        "Menanyakan masalah tersebut di depan pengunjung",
        "Meminta keluarga menjelaskan tanpa izin pasien",
        "Menganggap pasien terlalu sensitif",
        "Menjamin privasi, menggunakan bahasa tidak menghakimi, dan memberi ruang bagi pasien untuk menjelaskan",
        "Melewati pengkajian karena topiknya tidak nyaman"
      ],
      "correct": 3,
      "answerText": "Menjamin privasi, menggunakan bahasa tidak menghakimi, dan memberi ruang bagi pasien untuk menjelaskan",
      "explanation": "Dimensi fisik dan psikologis perlu dikaji dalam suasana aman. Menjaga privasi dan tidak menghakimi membantu pasien mengungkapkan masalah yang mungkin penting bagi asuhan.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 110,
      "text": "Prinsip kemitraan dalam holistic care menuntut perawat untuk...",
      "options": [
        "Menyerahkan rencana sepenuhnya kepada keluarga",
        "Membiarkan pasien mengambil keputusan tanpa informasi",
        "Mengutamakan target organisasi daripada kebutuhan pasien",
        "Menentukan semua target tanpa bertanya",
        "Menetapkan tujuan bersama dengan menggabungkan rekomendasi klinis dan nilai pasien"
      ],
      "correct": 4,
      "answerText": "Menetapkan tujuan bersama dengan menggabungkan rekomendasi klinis dan nilai pasien",
      "explanation": "Kemitraan bukan berarti perawat kehilangan peran profesional. Perawat memberi informasi dan rekomendasi, sedangkan pasien menyampaikan nilai, tujuan, serta keterbatasan agar rencana dapat dijalankan.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 111,
      "text": "[Kasus] Pasien menggunakan media sosial untuk memperoleh informasi tentang pengobatan yang belum terbukti dan menjadi cemas. Perawat sebaiknya...",
      "options": [
        "Menerima semua informasi sebagai benar",
        "Membahas sumber informasi secara hormat, memeriksa pemahaman, dan menjelaskan bukti serta ketidakpastian",
        "Mengejek pasien karena percaya media sosial",
        "Melarang seluruh penggunaan internet tanpa penjelasan",
        "Menghindari pembicaraan tentang informasi digital"
      ],
      "correct": 1,
      "answerText": "Membahas sumber informasi secara hormat, memeriksa pemahaman, dan menjelaskan bukti serta ketidakpastian",
      "explanation": "Lingkungan digital dapat memengaruhi keputusan dan kecemasan pasien. Perawat perlu membantu menciptakan lingkungan informasi yang aman dengan komunikasi yang tidak merendahkan.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 112,
      "text": "Apa yang membedakan pengkajian holistik dari pengkajian yang sekadar luas?",
      "options": [
        "Pengkajian holistik selalu lebih panjang",
        "Pengkajian holistik tidak memerlukan tujuan",
        "Pengkajian holistik mengutamakan spiritual daripada fisik",
        "Pengkajian holistik mencari keterkaitan dan relevansi antardimensi untuk menentukan prioritas",
        "Pengkajian holistik menanyakan semua hal tanpa batas"
      ],
      "correct": 3,
      "answerText": "Pengkajian holistik mencari keterkaitan dan relevansi antardimensi untuk menentukan prioritas",
      "explanation": "Keutuhan bukan berarti mengumpulkan seluruh informasi tanpa arah. Perawat menilai hubungan antardimensi dan memilih data yang relevan terhadap kebutuhan serta keselamatan pasien.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 113,
      "text": "[Kasus] Seorang pasien memilih tidak menggunakan terapi komplementer dan lebih nyaman menjalani perawatan standar. Pilihan perawat yang benar adalah...",
      "options": [
        "Menghormati preferensi pasien selama rencana tetap aman dan sesuai kebutuhan klinis",
        "Mengganti terapi utama tanpa persetujuan",
        "Meyakinkan pasien bahwa terapi komplementer wajib untuk disebut holistik",
        "Menilai pasien kurang terbuka terhadap perawatan",
        "Menunda seluruh perawatan sampai pasien berubah pikiran"
      ],
      "correct": 0,
      "answerText": "Menghormati preferensi pasien selama rencana tetap aman dan sesuai kebutuhan klinis",
      "explanation": "Holistic care tidak identik dengan terapi komplementer. Intervensi harus disesuaikan dengan kebutuhan dan preferensi pasien, tanpa memaksakan praktik tertentu.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 114,
      "text": "Dimensi budaya dalam holistic care paling tepat mencakup...",
      "options": [
        "Kadar glukosa dan elektrolit",
        "Jumlah tindakan yang telah diselesaikan",
        "Struktur tulang dan fungsi otot",
        "Suhu, cahaya, serta ventilasi",
        "Bahasa, kebiasaan, nilai, dan cara pasien memahami sakit"
      ],
      "correct": 4,
      "answerText": "Bahasa, kebiasaan, nilai, dan cara pasien memahami sakit",
      "explanation": "Budaya memengaruhi cara seseorang menafsirkan gejala, mengambil keputusan, dan menerima pelayanan. Perawat tidak boleh menganggap seluruh anggota kelompok budaya memiliki preferensi yang sama.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 115,
      "text": "[Kasus] Keluarga pasien meminta semua informasi kesehatan disampaikan hanya kepada anak tertua, tetapi pasien dewasa masih mampu mengambil keputusan. Perawat sebaiknya...",
      "options": [
        "Mengklarifikasi preferensi pasien tentang keterlibatan keluarga dan menjaga kendali informasi pada pasien",
        "Menganggap budaya keluarga selalu mengalahkan privasi pasien",
        "Menyampaikan seluruh data kepada semua anggota keluarga",
        "Menolak komunikasi dengan keluarga selamanya",
        "Langsung mengikuti permintaan keluarga"
      ],
      "correct": 0,
      "answerText": "Mengklarifikasi preferensi pasien tentang keterlibatan keluarga dan menjaga kendali informasi pada pasien",
      "explanation": "Kemitraan dan humanisme menghormati keluarga sebagai sumber dukungan, tetapi privasi dan pilihan pasien tetap menjadi dasar. Keterlibatan keluarga perlu sesuai persetujuan dan konteks pasien.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 116,
      "text": "Mengapa praktik spiritual tidak boleh dipaksakan dalam asuhan?",
      "options": [
        "Karena perawat tidak boleh mendengarkan keyakinan pasien",
        "Karena kebutuhan spiritual perlu dipahami dengan hormat sesuai keyakinan dan pilihan pasien",
        "Karena semua pasien memiliki keyakinan yang sama",
        "Karena praktik spiritual selalu bertentangan dengan keselamatan",
        "Karena spiritualitas tidak pernah memengaruhi koping"
      ],
      "correct": 1,
      "answerText": "Karena kebutuhan spiritual perlu dipahami dengan hormat sesuai keyakinan dan pilihan pasien",
      "explanation": "Pengkajian spiritual bertujuan memahami makna, harapan, dan sumber kekuatan pasien. Perawat tidak menilai keyakinan atau memaksakan praktik yang tidak dikehendaki.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 117,
      "text": "[Kasus] Perawat membantu pasien memilih jadwal kontrol yang tidak berbenturan dengan jam kerja dan mempertimbangkan biaya transportasi. Dimensi yang sedang diperhatikan terutama adalah...",
      "options": [
        "Fisik saja",
        "Spiritual saja",
        "Sosial dan lingkungan pelayanan",
        "Perkembangan motorik",
        "Anatomi"
      ],
      "correct": 2,
      "answerText": "Sosial dan lingkungan pelayanan",
      "explanation": "Akses layanan, ekonomi, pekerjaan, dan transportasi merupakan bagian konteks sosial serta lingkungan. Rencana yang realistis meningkatkan kemungkinan pasien dapat melanjutkan perawatan.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 118,
      "text": "Pendekatan humanistik yang baik tidak berarti...",
      "options": [
        "Menghormati pilihan dan martabat pasien",
        "Menjaga privasi dan meminta izin",
        "Menyetujui semua permintaan pasien meskipun tindakan berisiko atau di luar kewenangan",
        "Memberi penjelasan yang dapat dipahami",
        "Mendengarkan pengalaman pasien tanpa menghakimi"
      ],
      "correct": 2,
      "answerText": "Menyetujui semua permintaan pasien meskipun tindakan berisiko atau di luar kewenangan",
      "explanation": "Humanisme perlu berjalan bersama keselamatan, bukti, kompetensi, dan persetujuan. Menghormati pasien tidak berarti melakukan tindakan yang tidak aman atau melampaui kewenangan.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 119,
      "text": "[Kasus] Seorang pasien tidak mampu membeli makanan yang dianjurkan dalam rencana diet. Perawat menyesuaikan edukasi dengan bahan pangan yang tersedia dan berdiskusi dengan keluarga. Tindakan ini paling mencerminkan...",
      "options": [
        "Pengurangan standar perawatan tanpa dasar",
        "Pengabaian aspek nutrisi",
        "Pemaksaan pilihan makanan ideal",
        "Penyederhanaan masalah menjadi kurang motivasi",
        "Penerapan holistic care yang mempertimbangkan konteks sosial-ekonomi"
      ],
      "correct": 4,
      "answerText": "Penerapan holistic care yang mempertimbangkan konteks sosial-ekonomi",
      "explanation": "Dimensi sosial dan budaya memengaruhi kemampuan menjalankan rekomendasi. Rencana harus mempertimbangkan sumber daya nyata agar tujuan klinis tetap mungkin dicapai dan tidak menyalahkan pasien.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 120,
      "text": "Prinsip keselamatan pada intervensi komplementer menuntut perawat menilai...",
      "options": [
        "Lama tradisi tanpa menilai risiko",
        "Kesesuaian dengan kebiasaan perawat",
        "Bukti, risiko, kontraindikasi, interaksi, kompetensi, dan preferensi pasien",
        "Popularitas, harga, dan kemudahan promosi saja",
        "Pendapat satu anggota keluarga saja"
      ],
      "correct": 2,
      "answerText": "Bukti, risiko, kontraindikasi, interaksi, kompetensi, dan preferensi pasien",
      "explanation": "Holistic care tetap berlandaskan keselamatan. Intervensi komplementer perlu dinilai secara kritis, termasuk kemungkinan interaksi dengan obat dan kesesuaian dengan kondisi pasien.",
      "chapter": "BAB 4",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    }
  ],
  "BAB 5": [
    {
      "id": 121,
      "text": "Sebuah teori keperawatan paling tepat dipahami sebagai...",
      "options": [
        "Susunan konsep dan proposisi yang menjelaskan fenomena secara sistematis",
        "Pendapat pribadi yang tidak dapat diuji",
        "Kumpulan data mentah tanpa hubungan",
        "Aturan administrasi yang tidak berkaitan dengan praktik",
        "Daftar prosedur yang digunakan tanpa alasan"
      ],
      "correct": 0,
      "answerText": "Susunan konsep dan proposisi yang menjelaskan fenomena secara sistematis",
      "explanation": "Teori mengorganisasi gagasan tentang fenomena keperawatan. Teori membantu menjelaskan apa yang terjadi, mengapa terjadi, dan bagaimana perawat dapat bertindak.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 122,
      "text": "[Kasus] Peneliti menggunakan istilah 'kemandirian' dalam kerangka penelitian, tetapi belum menjelaskan arti dan indikator yang akan diamati. Langkah yang paling tepat adalah...",
      "options": [
        "Menjelaskan konsep dan melakukan operasionalisasi menjadi indikator yang dapat dinilai",
        "Menentukan hasil penelitian sebelum pengumpulan data",
        "Menghapus konsep agar analisis lebih mudah",
        "Menganggap semua pembaca memiliki definisi sama",
        "Mengganti teori tanpa alasan"
      ],
      "correct": 0,
      "answerText": "Menjelaskan konsep dan melakukan operasionalisasi menjadi indikator yang dapat dinilai",
      "explanation": "Konsep perlu didefinisikan dan dioperasionalkan agar dapat digunakan dalam pengkajian atau penelitian. Operasionalisasi menghubungkan gagasan abstrak dengan indikator yang dapat diamati.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 123,
      "text": "Pernyataan yang menjelaskan hubungan logis antara dua konsep atau lebih dalam suatu teori disebut...",
      "options": [
        "Prosedur",
        "Asumsi",
        "Variabel kontrol",
        "Proposisi",
        "Instrumen"
      ],
      "correct": 3,
      "answerText": "Proposisi",
      "explanation": "Proposisi menyatakan hubungan antarkonsep. Proposisi membantu menjelaskan bagaimana konsep saling berhubungan dan memberi dasar bagi penjelasan atau pengujian teori.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 124,
      "text": "[Kasus] Sebuah kerangka teori berangkat dari keyakinan bahwa manusia mampu melakukan tindakan untuk mempertahankan kesehatannya. Keyakinan dasar tersebut paling tepat disebut...",
      "options": [
        "Temuan statistik",
        "Indikator",
        "Asumsi",
        "Outcome",
        "Instrumen ukur"
      ],
      "correct": 2,
      "answerText": "Asumsi",
      "explanation": "Asumsi merupakan pernyataan dasar yang diterima sebagai landasan pengembangan teori. Asumsi tidak sama dengan hasil pengukuran atau temuan empiris.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 125,
      "text": "Teori dengan cakupan luas dan tingkat abstraksi tinggi paling tepat digolongkan sebagai...",
      "options": [
        "Prosedur klinis",
        "Grand theory",
        "Middle-range theory",
        "Practice theory",
        "Model dokumentasi"
      ],
      "correct": 1,
      "answerText": "Grand theory",
      "explanation": "Grand theory memiliki cakupan luas dan abstraksi tinggi. Teori ini memberi orientasi umum, tetapi mungkin perlu diterjemahkan menjadi konsep yang lebih konkret untuk situasi klinis tertentu.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 126,
      "text": "[Kasus] Perawat meneliti kenyamanan pasien pascaoperasi dengan konsep yang terarah dan dapat diukur melalui bentuk serta konteks kenyamanan. Tingkatan teori yang paling sesuai dengan karakter tersebut adalah...",
      "options": [
        "Middle-range theory",
        "Paradigma biomedis",
        "Falsafah disiplin",
        "Grand theory",
        "Practice theory yang sangat spesifik"
      ],
      "correct": 0,
      "answerText": "Middle-range theory",
      "explanation": "Middle-range theory memiliki cakupan menengah dan konsep yang lebih dekat pada pengukuran. Comfort Theory Kolcaba merupakan contoh yang dibahas dalam buku.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 127,
      "text": "Teori yang dikembangkan untuk populasi, masalah, atau situasi sangat spesifik disebut...",
      "options": [
        "Metaparadigma",
        "Grand theory",
        "Middle-range theory",
        "Falsafah pribadi",
        "Practice theory"
      ],
      "correct": 4,
      "answerText": "Practice theory",
      "explanation": "Practice theory berfokus pada situasi atau masalah yang spesifik. Cakupannya lebih sempit dan dekat dengan praktik dibanding teori besar atau teori rentang menengah.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 128,
      "text": "[Kasus] Perawat memilih teori adaptasi untuk pasien yang mengalami perubahan citra tubuh, peran keluarga, dan kemampuan menjalani aktivitas setelah stroke. Dasar pemilihan teori yang paling kuat adalah...",
      "options": [
        "Kesesuaian konsep teori dengan masalah, kondisi pasien, dan tujuan asuhan",
        "Jumlah halaman teori dalam buku",
        "Popularitas nama tokoh",
        "Asal negara pengembang teori",
        "Kemudahan menghafal istilah"
      ],
      "correct": 0,
      "answerText": "Kesesuaian konsep teori dengan masalah, kondisi pasien, dan tujuan asuhan",
      "explanation": "Teori dipilih berdasarkan masalah dan tujuan, bukan karena terkenal atau mudah dihafal. Kerangka yang tepat membantu perawat memperhatikan data penting dan memilih intervensi relevan.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 129,
      "text": "Apa fungsi utama teori keperawatan dalam praktik?",
      "options": [
        "Menggantikan penilaian klinis dalam semua keadaan",
        "Menata perhatian perawat agar pengkajian, tujuan, intervensi, dan evaluasi lebih konsisten",
        "Membatasi praktik pada satu model saja",
        "Memastikan setiap pasien mendapat tindakan yang sama",
        "Menghapus kebutuhan bukti ilmiah"
      ],
      "correct": 1,
      "answerText": "Menata perhatian perawat agar pengkajian, tujuan, intervensi, dan evaluasi lebih konsisten",
      "explanation": "Teori adalah alat berpikir, bukan resep kaku. Nilainya tampak saat teori membantu mengorganisasi data, memilih tindakan, dan mengevaluasi hasil secara sistematis.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 130,
      "text": "[Kasus] Perawat menggunakan konsep dari dua teori yang berbeda dalam satu rencana asuhan, tetapi tidak dapat menjelaskan bagaimana konsep tersebut saling berhubungan. Kelemahan utama pendekatan itu adalah...",
      "options": [
        "Semua konsep teori harus memiliki nama identik",
        "Penggunaan lebih dari satu teori selalu dilarang",
        "Teori tidak boleh digunakan dalam perencanaan",
        "Integrasi teori tidak memiliki logika hubungan yang jelas",
        "Setiap teori harus berasal dari tokoh yang sama"
      ],
      "correct": 3,
      "answerText": "Integrasi teori tidak memiliki logika hubungan yang jelas",
      "explanation": "Menggabungkan teori memerlukan penjelasan logis mengenai hubungan antarkonsep. Tanpa koherensi, kombinasi dapat menjadi daftar istilah yang tidak membimbing keputusan.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 131,
      "text": "Konsep dalam teori paling tepat diartikan sebagai...",
      "options": [
        "Gagasan atau abstraksi yang mewakili fenomena yang menjadi perhatian",
        "Hasil akhir yang selalu berupa angka",
        "Daftar referensi pada akhir bab",
        "Langkah prosedur yang harus diikuti",
        "Kesimpulan yang tidak memerlukan definisi"
      ],
      "correct": 0,
      "answerText": "Gagasan atau abstraksi yang mewakili fenomena yang menjadi perhatian",
      "explanation": "Konsep memberi bahasa untuk menggambarkan fenomena seperti kenyamanan, adaptasi, perawatan diri, atau hubungan terapeutik. Konsep perlu didefinisikan sebelum digunakan.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 132,
      "text": "[Kasus] Teori yang dipilih seorang perawat tidak sesuai dengan kebutuhan pasien dan justru membuat pengkajian terlalu panjang tanpa menghasilkan keputusan yang berguna. Evaluasi paling tepat adalah...",
      "options": [
        "Seluruh teori keperawatan harus digunakan sekaligus",
        "Pasien harus mengikuti teori yang sudah dipilih",
        "Teori perlu dipilih ulang atau disesuaikan dengan masalah dan konteks pasien",
        "Jumlah data yang banyak membuktikan teori berhasil",
        "Teori selalu benar tanpa memperhatikan konteks"
      ],
      "correct": 2,
      "answerText": "Teori perlu dipilih ulang atau disesuaikan dengan masalah dan konteks pasien",
      "explanation": "Satu teori tidak menjawab semua masalah. Pemilihan teori harus sesuai masalah, populasi, tujuan, dan konteks agar teori benar-benar membantu praktik.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 133,
      "text": "Apa yang membedakan model konseptual dari prosedur klinis?",
      "options": [
        "Model konseptual hanya dipakai untuk administrasi",
        "Keduanya identik dan tidak memiliki tujuan berbeda",
        "Model selalu berupa angka, prosedur selalu berupa teori",
        "Prosedur menjelaskan semua asumsi profesi",
        "Model konseptual mengorganisasi gagasan dan hubungan konsep, sedangkan prosedur memberi urutan tindakan tertentu"
      ],
      "correct": 4,
      "answerText": "Model konseptual mengorganisasi gagasan dan hubungan konsep, sedangkan prosedur memberi urutan tindakan tertentu",
      "explanation": "Model konseptual memberi kerangka untuk memahami fenomena. Prosedur adalah arahan operasional yang lebih konkret, sehingga model dapat membantu menjelaskan dasar pemikiran suatu tindakan.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 134,
      "text": "[Kasus] Peneliti menemukan bahwa suatu teori menjelaskan hubungan dukungan keluarga dengan kemampuan pasien melakukan perawatan diri. Pernyataan hubungan tersebut termasuk...",
      "options": [
        "Batas populasi penelitian",
        "Proposisi teori",
        "Daftar instrumen",
        "Asumsi yang tidak terkait konsep",
        "Catatan administratif"
      ],
      "correct": 1,
      "answerText": "Proposisi teori",
      "explanation": "Proposisi menguraikan hubungan antara konsep. Dalam contoh ini, dukungan keluarga dan kemampuan perawatan diri dihubungkan dalam suatu penjelasan teoritis.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 135,
      "text": "Keterujian teori paling tepat berarti...",
      "options": [
        "Teori tidak boleh dikritik",
        "Teori hanya benar bila dikembangkan tokoh terkenal",
        "Teori tidak memerlukan bukti",
        "Gagasan atau hubungan dalam teori dapat dinilai melalui observasi atau penelitian",
        "Teori harus selalu menghasilkan hasil yang sama"
      ],
      "correct": 3,
      "answerText": "Gagasan atau hubungan dalam teori dapat dinilai melalui observasi atau penelitian",
      "explanation": "Keterujian memungkinkan teori dinilai secara empiris. Pengujian dapat mendukung, memperluas, atau menunjukkan keterbatasan teori, bukan sekadar membenarkan semua asumsi.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 136,
      "text": "[Kasus] Pasien memiliki masalah berupa ketidaknyamanan fisik dan psikospiritual. Perawat mempertimbangkan teori yang memang mengorganisasi kenyamanan dalam beberapa bentuk dan konteks. Cara memilih teori tersebut menunjukkan...",
      "options": [
        "Pemilihan teori berdasarkan urutan bab",
        "Pemilihan berdasarkan nama teori yang paling pendek",
        "Kesesuaian fokus teori dengan fenomena utama pasien",
        "Pemilihan berdasarkan asal institusi",
        "Penggunaan teori tanpa mengkaji kebutuhan"
      ],
      "correct": 2,
      "answerText": "Kesesuaian fokus teori dengan fenomena utama pasien",
      "explanation": "Pemilihan teori perlu didasarkan pada fenomena yang hendak dipahami. Comfort Theory cocok ketika kenyamanan menjadi fokus karena menyediakan konsep yang terarah untuk menilai kebutuhan dan hasil.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 137,
      "text": "Mengapa teori tidak boleh dipakai sebagai resep yang kaku?",
      "options": [
        "Karena teori tidak memiliki kegunaan dalam praktik",
        "Karena semua teori hanya berlaku dalam penelitian",
        "Karena tindakan harus selalu spontan",
        "Karena bukti ilmiah tidak stabil",
        "Karena pasien, masalah, sumber daya, dan konteks pelayanan berbeda sehingga penilaian klinis tetap diperlukan"
      ],
      "correct": 4,
      "answerText": "Karena pasien, masalah, sumber daya, dan konteks pelayanan berbeda sehingga penilaian klinis tetap diperlukan",
      "explanation": "Buku menekankan bahwa teori adalah alat berpikir. Penerapannya fleksibel dan harus mempertimbangkan masalah, populasi, konteks, serta tujuan pasien.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 138,
      "text": "[Kasus] Sebuah teori menyebut 'dukungan sosial' sebagai faktor yang mungkin memengaruhi adaptasi. Peneliti kemudian menentukan indikator berupa ketersediaan bantuan keluarga dan dukungan teman. Langkah ini disebut...",
      "options": [
        "Randomisasi",
        "Generalisasi otomatis",
        "Triangulasi sumber",
        "Operasionalisasi konsep",
        "Penghapusan asumsi"
      ],
      "correct": 3,
      "answerText": "Operasionalisasi konsep",
      "explanation": "Operasionalisasi menghubungkan konsep abstrak dengan indikator yang dapat diamati. Dengan cara ini, konsep dapat dinilai dalam pengkajian atau penelitian.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 139,
      "text": "Pernyataan yang paling tepat mengenai hubungan teori dan bukti ilmiah adalah...",
      "options": [
        "Penelitian hanya diperlukan jika teori gagal",
        "Bukti ilmiah selalu harus mengikuti teori lama",
        "Teori menggantikan hasil penelitian",
        "Teori dan penelitian tidak boleh saling memengaruhi",
        "Teori membantu menjelaskan mekanisme atau fenomena, sedangkan bukti digunakan untuk menilai temuan dan penerapannya"
      ],
      "correct": 4,
      "answerText": "Teori membantu menjelaskan mekanisme atau fenomena, sedangkan bukti digunakan untuk menilai temuan dan penerapannya",
      "explanation": "Praktik berbasis teori dan bukti saling melengkapi. Teori menata cara memahami masalah, sedangkan penelitian membantu menilai apakah intervensi atau hubungan yang diperkirakan didukung data.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 140,
      "text": "[Kasus] Mahasiswa menyusun penelitian tentang kenyamanan tetapi tidak menjelaskan apakah yang dimaksud adalah pengurangan nyeri, ketenangan, atau kemampuan melampaui kesulitan. Masalah paling mendasar dalam rancangan tersebut adalah...",
      "options": [
        "Topik tidak berhubungan dengan keperawatan",
        "Konsep utama belum didefinisikan secara jelas",
        "Semua bentuk kenyamanan tidak dapat diteliti",
        "Ukuran sampel terlalu besar",
        "Peneliti sudah menggunakan terlalu banyak sumber"
      ],
      "correct": 1,
      "answerText": "Konsep utama belum didefinisikan secara jelas",
      "explanation": "Konsep kenyamanan dapat memiliki makna yang berbeda. Definisi yang jelas diperlukan agar pengkajian, intervensi, dan evaluasi diarahkan pada fenomena yang sama.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 141,
      "text": "Dalam pengembangan teori, asumsi berfungsi untuk...",
      "options": [
        "Menentukan hasil penelitian secara langsung",
        "Mengukur outcome tanpa indikator",
        "Menggambarkan jumlah partisipan",
        "Menjadi landasan dasar yang mendasari cara teori memandang manusia atau fenomena",
        "Menggantikan seluruh proposisi"
      ],
      "correct": 3,
      "answerText": "Menjadi landasan dasar yang mendasari cara teori memandang manusia atau fenomena",
      "explanation": "Asumsi menjadi titik berangkat suatu teori. Asumsi memengaruhi bagaimana konsep didefinisikan dan bagaimana hubungan antarkonsep dibangun.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 142,
      "text": "[Kasus] Sebuah unit menerapkan teori yang digunakan di rumah sakit besar ke puskesmas kecil tanpa menilai jumlah tenaga, fasilitas, budaya, dan akses pasien. Risiko utama pendekatan tersebut adalah...",
      "options": [
        "Pasien otomatis memiliki kebutuhan sama",
        "Penerapan teori tidak sesuai konteks sehingga rencana sulit dijalankan atau tidak aman",
        "Teori yang digunakan di kota selalu lebih ilmiah",
        "Semua teori akan kehilangan makna",
        "Konteks pelayanan tidak pernah berpengaruh"
      ],
      "correct": 1,
      "answerText": "Penerapan teori tidak sesuai konteks sehingga rencana sulit dijalankan atau tidak aman",
      "explanation": "Teori perlu diterapkan secara kontekstual. Sumber daya, budaya, karakteristik populasi, dan kapasitas pelayanan memengaruhi apakah suatu intervensi dapat dilakukan dan bermanfaat.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 143,
      "text": "Tingkatan teori yang paling dekat dengan situasi dan populasi spesifik adalah...",
      "options": [
        "Falsafah",
        "Grand theory",
        "Paradigma",
        "Metaparadigma",
        "Practice theory"
      ],
      "correct": 4,
      "answerText": "Practice theory",
      "explanation": "Practice theory lebih spesifik pada masalah, populasi, atau situasi tertentu. Karena itu, konsep dan petunjuknya cenderung lebih dekat dengan pelaksanaan tindakan.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 144,
      "text": "[Kasus] Perawat membuat rencana asuhan berdasarkan satu teori, tetapi hasil pasien tidak berubah. Langkah evaluasi yang paling sesuai adalah...",
      "options": [
        "Menghentikan dokumentasi agar tidak terlihat gagal",
        "Mengulang tindakan yang sama tanpa evaluasi",
        "Menyimpulkan teori tersebut selalu salah",
        "Menilai kembali ketepatan pengkajian, kesesuaian teori, intervensi, konteks, dan indikator hasil",
        "Menyalahkan pasien tanpa menilai hambatan"
      ],
      "correct": 3,
      "answerText": "Menilai kembali ketepatan pengkajian, kesesuaian teori, intervensi, konteks, dan indikator hasil",
      "explanation": "Teori tidak menjamin hasil otomatis. Perawat perlu melihat apakah konsep dan intervensi sesuai, data cukup, konteks mendukung, dan indikator yang digunakan tepat.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 145,
      "text": "Pernyataan 'teori dapat membantu mengorganisasi fenomena yang kompleks' berarti teori...",
      "options": [
        "Menyederhanakan pasien menjadi satu diagnosis",
        "Menggantikan komunikasi antarprofesi",
        "Memberikan struktur untuk menghubungkan data dan menjelaskan pola",
        "Menentukan semua jawaban tanpa pertimbangan",
        "Menghapus variasi kondisi pasien"
      ],
      "correct": 2,
      "answerText": "Memberikan struktur untuk menghubungkan data dan menjelaskan pola",
      "explanation": "Teori menyediakan bahasa dan hubungan konsep untuk memahami apa yang terjadi. Struktur ini membantu perawat memilih data penting tanpa menganggap seluruh pasien sama.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 146,
      "text": "[Kasus] Seorang dosen meminta mahasiswa membandingkan teori Orem dan Henderson untuk pasien pascaoperasi. Perbandingan yang paling bermakna adalah...",
      "options": [
        "Memilih teori yang pertama kali dipelajari",
        "Menentukan teori berdasarkan panjang penjelasan",
        "Menganalisis fokus konsep masing-masing teori serta bagaimana fokus itu mengarahkan bantuan keperawatan",
        "Mencari istilah yang paling mirip tanpa melihat makna",
        "Menghafal tahun lahir tokoh saja"
      ],
      "correct": 2,
      "answerText": "Menganalisis fokus konsep masing-masing teori serta bagaimana fokus itu mengarahkan bantuan keperawatan",
      "explanation": "Perbandingan teori perlu melihat konsep dan fokusnya. Henderson menekankan bantuan untuk memenuhi kebutuhan dan meningkatkan kemandirian, sedangkan Orem menilai kemampuan serta tuntutan perawatan diri.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 147,
      "text": "Kegunaan teori dalam pendidikan keperawatan terutama adalah...",
      "options": [
        "Menentukan bahwa semua masalah memiliki solusi yang sama",
        "Menggantikan pengalaman pasien dengan definisi",
        "Mengurangi kebutuhan praktik klinik",
        "Membuat mahasiswa hanya menghafal nama tokoh",
        "Membantu mahasiswa menghubungkan konsep, alasan tindakan, dan evaluasi praktik"
      ],
      "correct": 4,
      "answerText": "Membantu mahasiswa menghubungkan konsep, alasan tindakan, dan evaluasi praktik",
      "explanation": "Teori memberi kerangka untuk memahami alasan di balik tindakan. Pendidikan menjadi lebih bermakna ketika mahasiswa menghubungkan konsep dengan situasi dan hasil asuhan.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 148,
      "text": "[Kasus] Dalam dokumentasi, perawat menuliskan konsep yang dikaji, diagnosis, tujuan, intervensi, dan hasil berdasarkan kerangka teori yang digunakan. Manfaat utama transparansi tersebut adalah...",
      "options": [
        "Menjamin semua hasil selalu positif",
        "Menghilangkan kebutuhan komunikasi tim",
        "Memudahkan evaluasi, pendidikan, dan penelitian lanjutan",
        "Menyembunyikan dasar keputusan dari pembaca",
        "Membuat dokumentasi lebih panjang tanpa nilai"
      ],
      "correct": 2,
      "answerText": "Memudahkan evaluasi, pendidikan, dan penelitian lanjutan",
      "explanation": "Dokumentasi yang menyebut konsep, diagnosis, tujuan, tindakan, dan hasil membuat penggunaan teori dapat ditelusuri. Transparansi mendukung evaluasi serta pembelajaran praktik.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 149,
      "text": "Apa alasan utama satu teori tidak dapat menjawab semua masalah keperawatan?",
      "options": [
        "Karena teori tidak berkaitan dengan pasien",
        "Setiap teori memiliki fokus, tingkat abstraksi, kekuatan, dan keterbatasan yang berbeda",
        "Karena semua teori mengandung kesalahan",
        "Karena masalah keperawatan tidak dapat dijelaskan",
        "Karena teori hanya berguna untuk ujian"
      ],
      "correct": 1,
      "answerText": "Setiap teori memiliki fokus, tingkat abstraksi, kekuatan, dan keterbatasan yang berbeda",
      "explanation": "Teori berbeda dalam cakupan dan fenomena yang dijelaskan. Perawat memilih secara kritis sesuai masalah, bukti, budaya, sumber daya, dan tujuan pasien.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 150,
      "text": "[Kasus] Perawat mempertimbangkan teori sebelum menentukan indikator keberhasilan edukasi pasien. Ia ingin memastikan indikator benar-benar menggambarkan kemampuan yang menjadi fokus teori. Tujuan langkah tersebut adalah...",
      "options": [
        "Menjaga keselarasan antara konsep, pengukuran, intervensi, dan evaluasi",
        "Menggunakan sebanyak mungkin indikator",
        "Memastikan semua konsep dapat diukur dengan satu angka",
        "Mengurangi kebutuhan definisi konsep",
        "Membuat hasil penelitian selalu signifikan"
      ],
      "correct": 0,
      "answerText": "Menjaga keselarasan antara konsep, pengukuran, intervensi, dan evaluasi",
      "explanation": "Keselarasan konsep dan indikator penting agar evaluasi benar-benar mengukur hal yang hendak dicapai. Operasionalisasi yang tidak sesuai dapat menghasilkan kesimpulan yang menyesatkan.",
      "chapter": "BAB 5",
      "pack": "per-bab",
      "type": "studi-kasus"
    }
  ],
  "BAB 6": [
    {
      "id": 151,
      "text": "[Kasus] Seorang pasien pascaoperasi sulit tidur karena suara troli dan percakapan petugas berlangsung sepanjang malam. Perawat mengatur ulang aktivitas yang tidak mendesak, tetapi tetap mempertahankan pemantauan keselamatan. Tindakan ini paling sesuai dengan teori...",
      "options": [
        "Promosi kesehatan Pender",
        "Adaptasi Roy",
        "Lingkungan Florence Nightingale",
        "Hubungan interpersonal Peplau",
        "Perawatan diri Orem"
      ],
      "correct": 2,
      "answerText": "Lingkungan Florence Nightingale",
      "explanation": "Nightingale menekankan pengelolaan lingkungan agar mendukung proses pemulihan. Kebisingan dan gangguan istirahat dapat dimodifikasi, tetapi penataan lingkungan tetap harus mempertahankan keselamatan.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 152,
      "text": "Fokus utama teori Florence Nightingale dalam keperawatan adalah...",
      "options": [
        "Memodifikasi lingkungan agar kemampuan pemulihan pasien dapat bekerja sebaik mungkin",
        "Mengutamakan komunikasi sebagai satu-satunya intervensi",
        "Membagi kebutuhan dasar menjadi empat belas kategori",
        "Meningkatkan motivasi melalui persepsi manfaat",
        "Membuat pasien selalu bergantung kepada perawat"
      ],
      "correct": 0,
      "answerText": "Memodifikasi lingkungan agar kemampuan pemulihan pasien dapat bekerja sebaik mungkin",
      "explanation": "Teori lingkungan menempatkan keadaan sekitar sebagai faktor yang dapat membantu atau menghambat pemulihan. Perawat mengamati dan mengubah lingkungan agar proses penyembuhan tidak terganggu.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 153,
      "text": "[Kasus] Di ruang perawatan, pasien mengeluhkan udara pengap dan bau limbah. Perawat memeriksa ventilasi, kebersihan, serta pengelolaan limbah dan melaporkan masalah fasilitas. Faktor yang paling langsung diperhatikan adalah...",
      "options": [
        "Kemampuan pasien melakukan perawatan diri",
        "Fase hubungan terapeutik",
        "Kualitas lingkungan fisik dan sanitasi",
        "Kognisi pasien tentang penyakit",
        "Persepsi manfaat olahraga"
      ],
      "correct": 2,
      "answerText": "Kualitas lingkungan fisik dan sanitasi",
      "explanation": "Nightingale menekankan udara bersih, kebersihan, drainase, dan pengelolaan limbah. Unsur tersebut merupakan bagian lingkungan yang dapat dimodifikasi untuk mendukung kesehatan.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 154,
      "text": "Salah satu kontribusi penting Nightingale selain pelayanan langsung adalah...",
      "options": [
        "Menghubungkan observasi, pencatatan data, pendidikan, dan reformasi sosial",
        "Mengembangkan Health Promotion Model",
        "Menciptakan teori defisit perawatan diri",
        "Merumuskan fase orientasi dan resolusi",
        "Mengembangkan empat belas kebutuhan dasar"
      ],
      "correct": 0,
      "answerText": "Menghubungkan observasi, pencatatan data, pendidikan, dan reformasi sosial",
      "explanation": "Buku menyoroti bahwa kontribusi Nightingale bukan hanya kisah pelayanan saat perang. Ia menghubungkan data, observasi, organisasi perawatan, pendidikan, serta advokasi perubahan lingkungan dan sistem.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 155,
      "text": "[Kasus] Seorang pasien demam merasa terlalu dingin saat ruangan menggunakan pengaturan suhu yang sama seperti ruang pasien lain. Menurut prinsip lingkungan Nightingale, perawat sebaiknya...",
      "options": [
        "Mempertahankan suhu yang sama untuk semua pasien",
        "Meminta pasien menyesuaikan diri tanpa pengkajian",
        "Mengabaikan keluhan karena suhu ruangan sudah sesuai standar",
        "Menyesuaikan suhu dan kehangatan dengan kondisi serta respons pasien",
        "Menutup semua ventilasi tanpa menilai kondisi"
      ],
      "correct": 3,
      "answerText": "Menyesuaikan suhu dan kehangatan dengan kondisi serta respons pasien",
      "explanation": "Lingkungan sehat harus disesuaikan dengan kebutuhan individu. Pasien demam, lansia, bayi, dan pasien dengan gangguan sensorik dapat memiliki kebutuhan lingkungan yang berbeda.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 156,
      "text": "Prinsip lingkungan sehat dalam teori Nightingale mencakup kombinasi...",
      "options": [
        "Kemandirian, kebutuhan dasar, dan kemampuan belajar",
        "Udara bersih, air aman, drainase, kebersihan, cahaya, nutrisi, dan ketenangan",
        "Motivasi, dukungan interpersonal, dan efikasi diri",
        "Stressor, garis pertahanan, dan mekanisme koping",
        "Obat, tindakan invasif, dan pemeriksaan laboratorium saja"
      ],
      "correct": 1,
      "answerText": "Udara bersih, air aman, drainase, kebersihan, cahaya, nutrisi, dan ketenangan",
      "explanation": "Teori Nightingale memberi perhatian pada faktor lingkungan yang dapat dimodifikasi. Unsur seperti udara, air, drainase, cahaya, makanan, kebersihan, dan ketenangan mendukung kondisi pemulihan.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 157,
      "text": "[Kasus] Di puskesmas, petugas menemukan air bersih keluarga pasien sering tercemar karena saluran pembuangan tidak memadai. Perawat mengedukasi keluarga dan mengadvokasi perbaikan sanitasi. Tindakan tersebut menunjukkan bahwa teori Nightingale dapat diterapkan pada...",
      "options": [
        "Pengakhiran hubungan perawat-pasien",
        "Pengukuran self-efficacy saja",
        "Ruang operasi saja",
        "Hubungan terapeutik individual saja",
        "Lingkungan rumah dan komunitas"
      ],
      "correct": 4,
      "answerText": "Lingkungan rumah dan komunitas",
      "explanation": "Lingkungan menurut Nightingale tidak terbatas pada bangsal rumah sakit. Rumah dan komunitas juga perlu dikaji, termasuk air, sanitasi, kepadatan, asap, ventilasi, dan keamanan.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 158,
      "text": "Dalam teori Nightingale, observasi yang baik berarti...",
      "options": [
        "Mencatat sebanyak mungkin angka tanpa interpretasi",
        "Mencatat hasil pemeriksaan tanpa mempertimbangkan respons",
        "Mengandalkan ingatan tanpa dokumentasi",
        "Mengamati perubahan, memahami pola, membandingkan data, dan bertindak tepat waktu",
        "Melihat pasien hanya ketika ada keluhan"
      ],
      "correct": 3,
      "answerText": "Mengamati perubahan, memahami pola, membandingkan data, dan bertindak tepat waktu",
      "explanation": "Observasi bukan sekadar mengumpulkan data. Perawat perlu memahami perubahan dan pola, lalu menghubungkannya dengan keputusan serta dokumentasi yang dapat dipertanggungjawabkan.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 159,
      "text": "[Kasus] Petani mengalami iritasi setelah bekerja di area dengan debu dan paparan pestisida. Intervensi yang paling sesuai dengan penerapan teori Nightingale adalah...",
      "options": [
        "Menganggap paparan sebagai faktor yang tidak dapat diubah",
        "Hanya meminta petani meningkatkan motivasi",
        "Menilai paparan lingkungan kerja dan mengusulkan pengendalian risiko yang realistis",
        "Membatasi pengkajian pada tanda vital setelah bekerja",
        "Mengabaikan alat pelindung karena masalah terjadi di luar rumah sakit"
      ],
      "correct": 2,
      "answerText": "Menilai paparan lingkungan kerja dan mengusulkan pengendalian risiko yang realistis",
      "explanation": "Lingkungan kerja merupakan bagian lingkungan yang memengaruhi kesehatan. Perawat dapat mengkaji panas, debu, pestisida, posisi kerja, akses air, dan membantu merencanakan perlindungan serta advokasi.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 160,
      "text": "[Kasus] Sistem alarm monitor di bangsal terlalu sering berbunyi sehingga petugas mulai mengabaikannya. Dalam perluasan konsep lingkungan pada era digital, masalah ini paling tepat dipahami sebagai...",
      "options": [
        "Masalah kebutuhan spiritual pasien",
        "Perubahan stimulus residual",
        "Kelemahan self-care agency",
        "Masalah fungsi peran pasien",
        "Lingkungan informasi yang tidak aman karena kelelahan alarm"
      ],
      "correct": 4,
      "answerText": "Lingkungan informasi yang tidak aman karena kelelahan alarm",
      "explanation": "Buku mengembangkan lingkungan hingga mencakup paparan digital dan sistem alarm. Alarm berlebihan dapat menimbulkan kelelahan alarm sehingga informasi penting berisiko terlewat.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 161,
      "text": "Apa tujuan utama pengelolaan ventilasi menurut teori lingkungan?",
      "options": [
        "Mengupayakan kualitas udara yang mendukung kesehatan dan tidak menghambat pemulihan",
        "Menghilangkan kebutuhan kebersihan",
        "Menggantikan semua terapi medis",
        "Menutup seluruh akses udara dari luar",
        "Membuat suhu selalu rendah"
      ],
      "correct": 0,
      "answerText": "Mengupayakan kualitas udara yang mendukung kesehatan dan tidak menghambat pemulihan",
      "explanation": "Ventilasi dan udara bersih merupakan unsur penting lingkungan sehat. Pengaturannya harus mempertimbangkan kondisi pasien, suhu, dan keselamatan, bukan dilakukan secara kaku.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 162,
      "text": "[Kasus] Pasien tidak nafsu makan karena makanan datang dalam keadaan dingin dan tidak sesuai toleransinya. Perawat mengkaji waktu penyajian dan kondisi makanan. Hal ini sejalan dengan perhatian Nightingale pada...",
      "options": [
        "Kemandirian dalam berpakaian",
        "Pengaruh interpersonal terhadap aktivitas fisik",
        "Komitmen terhadap rencana promosi kesehatan",
        "Peran surrogate dalam hubungan terapeutik",
        "Nutrisi dan pengelolaan lingkungan yang mendukung pemenuhan kebutuhan"
      ],
      "correct": 4,
      "answerText": "Nutrisi dan pengelolaan lingkungan yang mendukung pemenuhan kebutuhan",
      "explanation": "Nightingale memperhatikan makanan sebagai unsur lingkungan dan pemulihan. Cara penyajian, kecukupan, serta kesesuaian makanan perlu diamati bersama respons pasien.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 163,
      "text": "Kritik terhadap teori Nightingale yang perlu diingat dalam penerapan modern adalah...",
      "options": [
        "Observasi tidak diperlukan dalam keperawatan",
        "Perawat tidak boleh mengubah kondisi ruang",
        "Fokus lingkungan perlu dipadukan dengan faktor biologis, pilihan pasien, dan determinan sosial",
        "Teori hanya dapat diterapkan pada perang",
        "Lingkungan tidak pernah memengaruhi kesehatan"
      ],
      "correct": 2,
      "answerText": "Fokus lingkungan perlu dipadukan dengan faktor biologis, pilihan pasien, dan determinan sosial",
      "explanation": "Buku menyebut teori dapat terlalu menekankan lingkungan jika faktor biologis dan pilihan pasien diabaikan. Penerapan kontemporer perlu diintegrasikan dengan ilmu klinis dan pendekatan person-centred.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 164,
      "text": "[Kasus] Pasien dengan gangguan sensorik tidak menyadari perubahan suhu ruangan dan mulai menggigil. Tindakan pertama yang paling sesuai dengan pemikiran Nightingale adalah...",
      "options": [
        "Menggunakan pengaturan suhu untuk seluruh ruangan tanpa penilaian",
        "Mengamati respons pasien dan menyesuaikan kondisi lingkungan dengan kebutuhannya",
        "Mendokumentasikan suhu tanpa intervensi",
        "Menunggu pasien menyampaikan keluhan verbal",
        "Menganggap menggigil selalu berasal dari kecemasan"
      ],
      "correct": 1,
      "answerText": "Mengamati respons pasien dan menyesuaikan kondisi lingkungan dengan kebutuhannya",
      "explanation": "Nightingale menekankan observasi respons pasien dan penyesuaian lingkungan. Gangguan sensorik membuat perawat perlu lebih aktif mengamati tanda yang mungkin tidak disampaikan pasien.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 165,
      "text": "Mengapa pencatatan data menjadi bagian penting dalam warisan Nightingale?",
      "options": [
        "Data mendukung pengenalan pola, pertanggungjawaban tindakan, dan advokasi perbaikan",
        "Pencatatan menghilangkan kebutuhan observasi",
        "Data hanya digunakan untuk urusan administratif",
        "Data menggantikan hubungan dengan pasien",
        "Data memastikan semua pasien memiliki respons yang sama"
      ],
      "correct": 0,
      "answerText": "Data mendukung pengenalan pola, pertanggungjawaban tindakan, dan advokasi perbaikan",
      "explanation": "Observasi dan pencatatan membantu perawat memahami perubahan serta menunjukkan dampak kondisi lingkungan. Data juga dapat menjadi dasar reformasi organisasi dan advokasi.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 166,
      "text": "[Kasus] Keluarga tinggal di rumah padat dengan asap rokok dan ventilasi dapur buruk. Perawat menyarankan perubahan yang dapat dilakukan tanpa renovasi besar. Prinsip yang mendasari pendekatan tersebut adalah...",
      "options": [
        "Keluarga harus mengikuti standar rumah sakit secara utuh",
        "Rekomendasi lingkungan harus realistis sesuai sumber daya keluarga",
        "Perawat tidak boleh membahas kondisi tempat tinggal",
        "Sanitasi tidak berkaitan dengan kesehatan keluarga",
        "Masalah lingkungan hanya dapat diselesaikan dengan pembangunan ulang"
      ],
      "correct": 1,
      "answerText": "Rekomendasi lingkungan harus realistis sesuai sumber daya keluarga",
      "explanation": "Buku menekankan rekomendasi lingkungan di rumah harus realistis. Perawat dapat membantu keluarga mengatur aliran udara, area tidur, kebersihan air, atau langkah sederhana lain sesuai sumber daya.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 167,
      "text": "Dalam pemikiran Nightingale, 'alam memiliki proses reparatif' paling tepat berarti...",
      "options": [
        "Penyembuhan tidak dipengaruhi keadaan sekitar",
        "Perawat tidak perlu melakukan intervensi",
        "Tubuh memiliki kapasitas untuk pulih dan perawat berupaya mengurangi gangguan yang menghambat proses tersebut",
        "Semua penyakit disebabkan oleh lingkungan saja",
        "Pasien akan sembuh tanpa bantuan dalam semua kondisi"
      ],
      "correct": 2,
      "answerText": "Tubuh memiliki kapasitas untuk pulih dan perawat berupaya mengurangi gangguan yang menghambat proses tersebut",
      "explanation": "Nightingale memandang manusia memiliki kapasitas untuk pulih, tetapi keadaan sekitar dapat membantu atau menghambatnya. Tugas perawat adalah menciptakan kondisi yang mendukung proses pemulihan.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 168,
      "text": "[Kasus] Pasien mengeluh cemas karena petugas berbicara keras tentang kemungkinan komplikasi di dekat tempat tidurnya. Dalam pandangan Nightingale, hal tersebut menunjukkan bahwa...",
      "options": [
        "Komunikasi hanya termasuk teori Peplau dan tidak berkaitan dengan lingkungan",
        "Kecemasan tidak berkaitan dengan suasana ruangan",
        "Lingkungan hanya terdiri dari benda fisik",
        "Perawat tidak perlu menjaga percakapan di sekitar pasien",
        "Cara berkomunikasi juga dapat menjadi bagian lingkungan yang memengaruhi pasien"
      ],
      "correct": 4,
      "answerText": "Cara berkomunikasi juga dapat menjadi bagian lingkungan yang memengaruhi pasien",
      "explanation": "Buku menjelaskan bahwa hubungan manusia dan kata-kata dapat menjadi stimulus yang mendukung atau mengganggu. Menjaga privasi dan mengurangi percakapan yang menimbulkan kecemasan juga merupakan pengelolaan lingkungan.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 169,
      "text": "Lingkungan tempat tidur dan perlengkapan pasien menjadi perhatian Nightingale karena...",
      "options": [
        "Kebersihan, kenyamanan, dan kondisi tempat tidur dapat memengaruhi pemulihan",
        "Tempat tidur hanya berpengaruh pada administrasi",
        "Tempat tidur menentukan fase adaptasi",
        "Perlengkapan pasien menggambarkan self-efficacy",
        "Kondisi kasur merupakan faktor personal sosiokultural"
      ],
      "correct": 0,
      "answerText": "Kebersihan, kenyamanan, dan kondisi tempat tidur dapat memengaruhi pemulihan",
      "explanation": "Tempat tidur dan bedding merupakan bagian lingkungan yang diperhatikan. Kebersihan dan kondisi perlengkapan dapat mendukung istirahat, kebersihan, dan keselamatan pasien.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 170,
      "text": "[Kasus] Dalam audit, perawat membandingkan jumlah kejadian infeksi sebelum dan sesudah perbaikan kebersihan ruangan. Fungsi data tersebut terutama adalah...",
      "options": [
        "Membuktikan semua infeksi pasti disebabkan oleh ruangan",
        "Menentukan siapa yang harus disalahkan tanpa analisis",
        "Menggantikan pemeriksaan klinis pasien",
        "Menilai pola dan membantu menentukan apakah perubahan lingkungan berkaitan dengan hasil",
        "Menghilangkan kebutuhan evaluasi lanjutan"
      ],
      "correct": 3,
      "answerText": "Menilai pola dan membantu menentukan apakah perubahan lingkungan berkaitan dengan hasil",
      "explanation": "Penggunaan data merupakan bagian penting dari pendekatan Nightingale. Data dapat membantu melihat pola dan mengevaluasi perbaikan, tetapi tetap perlu diinterpretasikan dengan mempertimbangkan faktor lain.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 171,
      "text": "Dalam konteks perubahan iklim, penerapan pemikiran Nightingale paling tepat mencakup...",
      "options": [
        "Mengutamakan tindakan individual tanpa kerja komunitas",
        "Mengabaikan faktor lingkungan karena tidak dapat dikendalikan perawat",
        "Menganggap perubahan iklim hanya masalah administrasi",
        "Pengkajian panas, polusi udara, bencana, dan perubahan lingkungan yang memengaruhi kesehatan",
        "Membatasi perhatian pada kebersihan tempat tidur"
      ],
      "correct": 3,
      "answerText": "Pengkajian panas, polusi udara, bencana, dan perubahan lingkungan yang memengaruhi kesehatan",
      "explanation": "Buku menegaskan relevansi lingkungan pada panas, polusi udara, bencana, dan pola penyakit. Perawat dapat berperan sebagai pengamat, pendidik, pengelola risiko, dan advokat lingkungan sehat.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 172,
      "text": "[Kasus] Ruang rawat memiliki pencahayaan yang terlalu kuat pada malam hari sehingga pasien sulit tidur. Intervensi yang paling tepat adalah...",
      "options": [
        "Mengabaikan keluhan karena pencahayaan membantu petugas",
        "Menyesuaikan cahaya sesuai kebutuhan dan waktu istirahat pasien",
        "Mematikan semua penerangan termasuk yang dibutuhkan untuk keselamatan",
        "Memberikan sedatif tanpa menilai lingkungan",
        "Memindahkan pasien tanpa alasan"
      ],
      "correct": 1,
      "answerText": "Menyesuaikan cahaya sesuai kebutuhan dan waktu istirahat pasien",
      "explanation": "Cahaya merupakan unsur lingkungan yang harus diatur sesuai kebutuhan. Perawat menyeimbangkan kenyamanan dan ritme istirahat dengan penerangan yang diperlukan untuk keselamatan.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 173,
      "text": "Apa perbedaan paling tepat antara observasi dan pencatatan dalam teori Nightingale?",
      "options": [
        "Observasi hanya dilakukan pasien, pencatatan hanya keluarga",
        "Observasi mengenali perubahan dan pola, sedangkan pencatatan mendokumentasikan informasi untuk evaluasi dan pertanggungjawaban",
        "Observasi dilakukan hanya setelah pasien pulang",
        "Keduanya tidak berkaitan dalam praktik",
        "Pencatatan dapat menggantikan semua pengamatan"
      ],
      "correct": 1,
      "answerText": "Observasi mengenali perubahan dan pola, sedangkan pencatatan mendokumentasikan informasi untuk evaluasi dan pertanggungjawaban",
      "explanation": "Observasi dan dokumentasi saling berkaitan. Perawat mengamati respons, menafsirkan pola, bertindak tepat waktu, lalu mencatatnya sebagai dasar evaluasi dan komunikasi.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 174,
      "text": "[Kasus] Seorang pasien lansia memiliki risiko jatuh karena pencahayaan kamar mandi buruk dan lantai licin. Intervensi yang paling konsisten dengan teori Nightingale adalah...",
      "options": [
        "Memodifikasi faktor lingkungan untuk mengurangi bahaya dan mendukung keselamatan",
        "Meminta pasien lebih berhati-hati tanpa mengubah lingkungan",
        "Melarang pasien melakukan aktivitas selamanya",
        "Memberikan edukasi tanpa menilai kondisi fisik ruangan",
        "Menganggap risiko jatuh hanya masalah usia"
      ],
      "correct": 0,
      "answerText": "Memodifikasi faktor lingkungan untuk mengurangi bahaya dan mendukung keselamatan",
      "explanation": "Lingkungan dapat menjadi sumber risiko. Penataan pencahayaan dan lantai merupakan tindakan yang mengurangi bahaya sekaligus mendukung kemampuan pasien beraktivitas.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 175,
      "text": "Nightingale menghubungkan kondisi lingkungan dengan pemulihan karena...",
      "options": [
        "Lingkungan lebih penting daripada seluruh keputusan pasien",
        "Semua penyakit disebabkan oleh faktor psikologis",
        "Kondisi sekitar tidak pernah berubah",
        "Perawatan hanya bertujuan membersihkan ruangan",
        "Kondisi sekitar dapat membantu atau menghambat kapasitas alami manusia untuk pulih"
      ],
      "correct": 4,
      "answerText": "Kondisi sekitar dapat membantu atau menghambat kapasitas alami manusia untuk pulih",
      "explanation": "Lingkungan bukan satu-satunya faktor kesehatan, tetapi dapat memengaruhi proses pemulihan. Perawat berupaya mengurangi gangguan yang dapat dicegah dan menyediakan kondisi yang mendukung.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 176,
      "text": "[Kasus] Unit rawat mengurangi gangguan malam, memperbaiki ventilasi, memastikan air aman, dan memperjelas pengelolaan sampah. Perubahan ini merupakan contoh...",
      "options": [
        "Peningkatan manfaat yang dirasakan Pender",
        "Penggunaan sistem kompensasi total Orem",
        "Penerapan fase identifikasi Peplau",
        "Penerapan prinsip lingkungan pada tata kelola pelayanan modern",
        "Penggunaan stimulus residual Roy"
      ],
      "correct": 3,
      "answerText": "Penerapan prinsip lingkungan pada tata kelola pelayanan modern",
      "explanation": "Prinsip Nightingale dapat diterapkan pada pencegahan infeksi, ventilasi, kebersihan, pengelolaan limbah, kebisingan, cahaya, dan desain ruang. Penerapan modern juga melibatkan perbaikan organisasi.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 177,
      "text": "Mengapa penyesuaian lingkungan harus memperhatikan kondisi khusus pasien?",
      "options": [
        "Kondisi individu tidak memengaruhi respons lingkungan",
        "Perawat tidak boleh menggunakan pertimbangan klinis",
        "Semua pasien mempunyai toleransi suhu yang sama",
        "Standar lingkungan tidak berlaku pada pasien tertentu",
        "Kebutuhan pasien berbeda menurut usia, penyakit, dan kemampuan sensorik atau fungsional"
      ],
      "correct": 4,
      "answerText": "Kebutuhan pasien berbeda menurut usia, penyakit, dan kemampuan sensorik atau fungsional",
      "explanation": "Lingkungan sehat tidak dapat ditetapkan secara kaku untuk semua orang. Nightingale menekankan pengamatan dan penyesuaian berdasarkan respons pasien.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 178,
      "text": "[Kasus] Di area pertanian, pekerja sulit menggunakan alat pelindung karena panas, mahal, dan tidak tersedia di sekitar lokasi. Perawat komunitas perlu menggabungkan edukasi dengan...",
      "options": [
        "Pernyataan bahwa pekerja kurang disiplin",
        "Advokasi ketersediaan dan pengaturan lingkungan kerja yang lebih aman",
        "Larangan bekerja tanpa rencana penghidupan",
        "Pengalihan masalah kepada pasien sendiri",
        "Pemberian materi tanpa menilai hambatan nyata"
      ],
      "correct": 1,
      "answerText": "Advokasi ketersediaan dan pengaturan lingkungan kerja yang lebih aman",
      "explanation": "Masalah lingkungan kerja tidak cukup diselesaikan dengan edukasi individu. Faktor harga, ketersediaan, panas, dan kebijakan perlu dipetakan sehingga advokasi dapat mengurangi hambatan nyata.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 179,
      "text": "Bagaimana hubungan antara teori Nightingale dan pencegahan infeksi modern?",
      "options": [
        "Lingkungan tidak berhubungan dengan infeksi",
        "Teori Nightingale menolak kebersihan tangan",
        "Keduanya menempatkan kebersihan, ventilasi, air, dan pengelolaan lingkungan sebagai faktor penting dalam keselamatan",
        "Pencegahan infeksi hanya tanggung jawab petugas kebersihan",
        "Pencegahan infeksi modern hanya menggunakan obat"
      ],
      "correct": 2,
      "answerText": "Keduanya menempatkan kebersihan, ventilasi, air, dan pengelolaan lingkungan sebagai faktor penting dalam keselamatan",
      "explanation": "Buku menghubungkan teori lingkungan dengan pencegahan infeksi dan keselamatan modern. Pengelolaan kebersihan, ventilasi, limbah, dan kondisi ruang menjadi bagian dari praktik keperawatan.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 180,
      "text": "[Kasus] Perawat menemukan pasien sering terganggu karena layar televisi dan notifikasi telepon menyala hingga larut. Saran yang paling sesuai dengan perluasan konsep lingkungan adalah...",
      "options": [
        "Mengabaikan karena perangkat bukan bagian lingkungan",
        "Mengganti semua tindakan klinis dengan aplikasi",
        "Melarang seluruh teknologi sepanjang masa perawatan",
        "Membantu mengatur paparan digital agar tidak mengganggu tidur dan ketenangan",
        "Menganggap tidur tidak terkait paparan informasi"
      ],
      "correct": 3,
      "answerText": "Membantu mengatur paparan digital agar tidak mengganggu tidur dan ketenangan",
      "explanation": "Lingkungan digital juga memengaruhi pasien. Layar, notifikasi, dan informasi yang berlebihan dapat mengganggu tidur atau menimbulkan kecemasan, sehingga perlu dikelola sesuai kebutuhan.",
      "chapter": "BAB 6",
      "pack": "per-bab",
      "type": "studi-kasus"
    }
  ],
  "BAB 7": [
    {
      "id": 181,
      "text": "[Kasus] Pasien stroke mampu makan sendiri dengan tangan kiri, tetapi membutuhkan bantuan untuk berpindah dari tempat tidur ke kursi. Berdasarkan Henderson, rencana bantuan yang paling tepat adalah...",
      "options": [
        "Mengutamakan kenyamanan petugas daripada tujuan pasien",
        "Mendorong kemampuan yang masih dimiliki dan memberi bantuan hanya pada aktivitas yang belum mampu dilakukan",
        "Menunda latihan sampai seluruh fungsi pulih",
        "Meminta pasien melakukan semua aktivitas tanpa bantuan",
        "Mengambil alih seluruh aktivitas agar lebih cepat"
      ],
      "correct": 1,
      "answerText": "Mendorong kemampuan yang masih dimiliki dan memberi bantuan hanya pada aktivitas yang belum mampu dilakukan",
      "explanation": "Henderson menekankan kemandirian sesuai kekuatan, kemauan, dan pengetahuan. Kemampuan dapat berbeda pada setiap kebutuhan, sehingga bantuan sebaiknya spesifik dan tidak berlebihan.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 182,
      "text": "Pusat teori keperawatan Virginia Henderson adalah...",
      "options": [
        "Meningkatkan kenyamanan dalam empat konteks",
        "Meningkatkan perilaku promosi kesehatan",
        "Mengurangi stressor melalui pencegahan berlapis",
        "Membangun hubungan terapeutik dalam fase orientasi",
        "Membantu individu melakukan aktivitas yang mendukung kesehatan, pemulihan, atau kematian damai sampai ia mampu sesuai kekuatannya"
      ],
      "correct": 4,
      "answerText": "Membantu individu melakukan aktivitas yang mendukung kesehatan, pemulihan, atau kematian damai sampai ia mampu sesuai kekuatannya",
      "explanation": "Definisi Henderson menempatkan bantuan perawat pada aktivitas yang akan dilakukan individu sendiri jika memiliki kekuatan, kemauan, dan pengetahuan. Tujuannya mendukung kesehatan, pemulihan, atau kematian damai.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 183,
      "text": "[Kasus] Pasien mampu berpakaian sendiri tetapi belum memahami cara mencegah luka tekan saat tirah baring. Kebutuhan yang paling relevan untuk pengkajian dan edukasi adalah...",
      "options": [
        "Beribadah sesuai keyakinan saja",
        "Belajar serta menjaga kebersihan dan integritas kulit",
        "Berekreasi",
        "Bekerja dengan rasa pencapaian",
        "Memilih pakaian"
      ],
      "correct": 1,
      "answerText": "Belajar serta menjaga kebersihan dan integritas kulit",
      "explanation": "Henderson mencakup kebutuhan belajar dan menjaga kebersihan serta integritas kulit. Perawat perlu mengidentifikasi kebutuhan yang belum terpenuhi dan memberi bantuan sesuai kemampuan pasien.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 184,
      "text": "Empat belas kebutuhan dasar menurut Henderson digunakan terutama untuk...",
      "options": [
        "Memberi struktur pengkajian terhadap kebutuhan yang saling berkaitan",
        "Menentukan obat yang harus diberikan",
        "Menilai kualitas jurnal ilmiah",
        "Menggantikan diagnosis keperawatan",
        "Membuat daftar centang yang sama bagi semua pasien"
      ],
      "correct": 0,
      "answerText": "Memberi struktur pengkajian terhadap kebutuhan yang saling berkaitan",
      "explanation": "Empat belas kebutuhan memberi kerangka pengkajian yang praktis, tetapi tidak boleh digunakan secara mekanis. Perawat tetap perlu menilai hubungan, prioritas, dan tujuan pasien.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 185,
      "text": "[Kasus] Pasien tidak mampu berbicara setelah tindakan operasi dan memerlukan bantuan penuh dalam aktivitas dasar. Peran perawat yang lebih dominan menurut Henderson adalah...",
      "options": [
        "Mitra yang hanya memberi saran",
        "Pemimpin kelompok komunitas",
        "Konselor yang berfokus pada hubungan sosial",
        "Pengganti sementara pada aktivitas yang belum dapat dilakukan pasien",
        "Pengamat yang tidak melakukan bantuan"
      ],
      "correct": 3,
      "answerText": "Pengganti sementara pada aktivitas yang belum dapat dilakukan pasien",
      "explanation": "Henderson menggambarkan perawat dapat menjadi pengganti, penolong, atau mitra. Ketika pasien tidak mampu melakukan aktivitas penting, perawat mengambil peran pengganti sambil menjaga martabat dan kemampuan yang tersisa.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 186,
      "text": "Kebutuhan 'memilih pakaian, berpakaian, dan menanggalkan pakaian' dalam Henderson termasuk...",
      "options": [
        "Kebutuhan untuk menghindari bahaya",
        "Kebutuhan untuk berkomunikasi",
        "Salah satu kebutuhan dasar yang berkaitan dengan aktivitas sehari-hari",
        "Kebutuhan untuk melakukan ibadah",
        "Kebutuhan untuk belajar"
      ],
      "correct": 2,
      "answerText": "Salah satu kebutuhan dasar yang berkaitan dengan aktivitas sehari-hari",
      "explanation": "Henderson memasukkan memilih pakaian dan berpakaian sebagai salah satu dari empat belas kebutuhan dasar. Kebutuhan ini dapat dipengaruhi fungsi motorik, kognitif, budaya, dan kenyamanan.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 187,
      "text": "[Kasus] Pasien lansia ingin tetap mengikuti kegiatan ibadah, tetapi jadwal tindakan rutin sering bertepatan dengan waktu ibadah. Perawat sebaiknya...",
      "options": [
        "Menyesuaikan jadwal bila aman dan memungkinkan untuk mendukung kebutuhan spiritual pasien",
        "Menentukan praktik ibadah sesuai keyakinan perawat",
        "Meminta pasien menghentikan ibadah selama dirawat",
        "Menganggap ibadah bukan bagian pengkajian keperawatan",
        "Mengalihkan kebutuhan tersebut kepada keluarga tanpa izin"
      ],
      "correct": 0,
      "answerText": "Menyesuaikan jadwal bila aman dan memungkinkan untuk mendukung kebutuhan spiritual pasien",
      "explanation": "Henderson memasukkan kebutuhan beribadah sesuai keyakinan. Perawat dapat menyesuaikan pelayanan dengan pilihan pasien selama tidak mengganggu keselamatan dan kebutuhan klinis.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 188,
      "text": "Tiga unsur yang menentukan kebutuhan bantuan menurut Henderson adalah...",
      "options": [
        "Usia, status ekonomi, dan pekerjaan",
        "Relief, ease, dan transcendence",
        "Kekuatan, kemauan, dan pengetahuan",
        "Diagnosis, obat, dan lama rawat",
        "Stressor, stimulus, dan koping"
      ],
      "correct": 2,
      "answerText": "Kekuatan, kemauan, dan pengetahuan",
      "explanation": "Henderson menilai apakah pasien memiliki kekuatan, kemauan, dan pengetahuan untuk melakukan aktivitas. Kekurangan pada salah satu unsur dapat menjadi alasan bantuan keperawatan.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 189,
      "text": "[Kasus] Pasien menolak latihan mobilisasi karena takut jatuh, padahal secara fisik ia cukup kuat. Faktor yang paling perlu ditangani terlebih dahulu adalah...",
      "options": [
        "Kebutuhan eliminasi",
        "Kebutuhan berpakaian",
        "Pengetahuan perawat tentang teori",
        "Kemauan yang terhambat oleh ketakutan",
        "Kekuatan fisik yang sudah memadai"
      ],
      "correct": 3,
      "answerText": "Kemauan yang terhambat oleh ketakutan",
      "explanation": "Henderson menjelaskan bahwa kemampuan melakukan aktivitas dipengaruhi kekuatan, kemauan, dan pengetahuan. Pada kasus ini ketakutan menghambat kemauan sehingga perlu komunikasi, penjelasan, dan latihan aman.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 190,
      "text": "Kebutuhan untuk menghindari bahaya dalam teori Henderson mencakup...",
      "options": [
        "Melindungi diri dari ancaman lingkungan dan mencegah cedera",
        "Mengembangkan hubungan terapeutik",
        "Meningkatkan rasa pencapaian dalam pekerjaan",
        "Memenuhi kebutuhan rekreasi",
        "Memilih makanan sesuai selera saja"
      ],
      "correct": 0,
      "answerText": "Melindungi diri dari ancaman lingkungan dan mencegah cedera",
      "explanation": "Menghindari bahaya merupakan salah satu kebutuhan dasar. Perawat mengkaji risiko jatuh, cedera, infeksi, dan bahaya lain sesuai kondisi pasien serta lingkungannya.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 191,
      "text": "[Kasus] Setelah operasi, pasien dapat mandi sebagian tetapi membutuhkan bantuan untuk membersihkan bagian tubuh tertentu dan menjaga luka tetap kering. Rencana berdasarkan Henderson paling tepat adalah...",
      "options": [
        "Menunda kebersihan sampai luka sembuh",
        "Mengabaikan aktivitas karena bukan tindakan medis",
        "Memaksa pasien mandi sendiri karena tujuan utama adalah kemandirian",
        "Membagi aktivitas mandi sesuai kemampuan dan memberi bantuan pada bagian yang belum mampu dilakukan",
        "Melakukan seluruh aktivitas tanpa memberi kesempatan pasien"
      ],
      "correct": 3,
      "answerText": "Membagi aktivitas mandi sesuai kemampuan dan memberi bantuan pada bagian yang belum mampu dilakukan",
      "explanation": "Kemandirian bersifat dinamis dan dapat berbeda pada setiap kebutuhan. Bantuan yang tepat memungkinkan pasien tetap berpartisipasi tanpa membahayakan keselamatan atau kebersihan.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 192,
      "text": "Apa makna kemandirian dalam teori Henderson?",
      "options": [
        "Tidak pernah menerima bantuan dari keluarga atau perawat",
        "Menolak semua bentuk dukungan sosial",
        "Mampu melakukan semua aktivitas tanpa alat bantu",
        "Kemampuan mengambil bagian dalam aktivitas sesuai kapasitas, pilihan, dan bantuan yang dibutuhkan",
        "Harus pulih sepenuhnya sebelum dapat disebut mandiri"
      ],
      "correct": 3,
      "answerText": "Kemampuan mengambil bagian dalam aktivitas sesuai kapasitas, pilihan, dan bantuan yang dibutuhkan",
      "explanation": "Henderson tidak mengartikan kemandirian sebagai harus melakukan semua hal sendirian. Kemandirian berarti kemampuan berpartisipasi dan menentukan pilihan sesuai kemampuan serta dukungan yang tepat.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 193,
      "text": "[Kasus] Pasien dengan penyakit terminal tidak mungkin pulih, tetapi ingin tetap nyaman, bertemu keluarga, dan menjalankan ibadah. Tujuan keperawatan menurut Henderson yang paling relevan adalah...",
      "options": [
        "Menghentikan seluruh komunikasi",
        "Mengukur kemandirian hanya dari mobilitas",
        "Mendukung kematian damai dengan kenyamanan, pilihan, hubungan, dan martabat",
        "Memaksa pemulihan fungsi penuh",
        "Memindahkan semua keputusan kepada petugas"
      ],
      "correct": 2,
      "answerText": "Mendukung kematian damai dengan kenyamanan, pilihan, hubungan, dan martabat",
      "explanation": "Henderson memasukkan kematian damai sebagai salah satu tujuan bantuan keperawatan. Ketika pemulihan tidak mungkin, perawat tetap mendukung kenyamanan, pilihan, relasi, spiritualitas, dan martabat.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 194,
      "text": "Kebutuhan untuk berkomunikasi menurut Henderson meliputi kemampuan...",
      "options": [
        "Mempertahankan suhu tubuh",
        "Mengeluarkan sisa metabolisme",
        "Menyampaikan emosi, kebutuhan, ketakutan, dan pendapat kepada orang lain",
        "Menjaga lingkungan fisik",
        "Memilih pakaian"
      ],
      "correct": 2,
      "answerText": "Menyampaikan emosi, kebutuhan, ketakutan, dan pendapat kepada orang lain",
      "explanation": "Komunikasi merupakan salah satu kebutuhan dasar, bukan sekadar alat perawat menyampaikan instruksi. Pasien perlu dapat mengungkapkan perasaan, kebutuhan, ketakutan, dan pilihannya.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 195,
      "text": "[Kasus] Pasien merasa tidak berguna karena selama dirawat tidak dapat menjalankan pekerjaan yang biasa ia lakukan. Kebutuhan Henderson yang paling langsung berkaitan adalah...",
      "options": [
        "Bernapas normal",
        "Eliminasi",
        "Mempertahankan suhu tubuh",
        "Menjaga kebersihan kulit",
        "Bekerja dengan rasa pencapaian"
      ],
      "correct": 4,
      "answerText": "Bekerja dengan rasa pencapaian",
      "explanation": "Henderson memasukkan kebutuhan bekerja dengan rasa pencapaian. Peran dan produktivitas dapat memengaruhi identitas serta kesejahteraan sehingga perlu dipertimbangkan dalam perencanaan pemulihan.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 196,
      "text": "Kebutuhan rekreasi dalam teori Henderson penting karena...",
      "options": [
        "Rekreasi tidak terkait dengan pemulihan",
        "Rekreasi hanya diperlukan pada pasien anak",
        "Aktivitas menyenangkan dapat mendukung kesejahteraan dan kualitas hidup",
        "Semua pasien harus mengikuti kegiatan yang sama",
        "Rekreasi menggantikan kebutuhan fisiologis"
      ],
      "correct": 2,
      "answerText": "Aktivitas menyenangkan dapat mendukung kesejahteraan dan kualitas hidup",
      "explanation": "Berekreasi termasuk dalam empat belas kebutuhan. Bentuk kegiatan disesuaikan dengan usia, kondisi, minat, dan kemampuan pasien untuk mendukung kesejahteraan.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 197,
      "text": "[Kasus] Pasien hipertensi mengerti instruksi obat tetapi tidak memahami tanda bahaya dan kapan harus mencari pertolongan. Kebutuhan Henderson yang paling perlu diperkuat adalah...",
      "options": [
        "Menghindari semua interaksi sosial",
        "Belajar dan menggunakan fasilitas kesehatan yang tersedia",
        "Berekreasi",
        "Memilih pakaian",
        "Mempertahankan suhu tubuh"
      ],
      "correct": 1,
      "answerText": "Belajar dan menggunakan fasilitas kesehatan yang tersedia",
      "explanation": "Henderson mencakup kebutuhan belajar, mencari pengetahuan, perkembangan kesehatan, dan menggunakan fasilitas kesehatan. Edukasi perlu memastikan pasien tahu cara mengelola kondisi serta kapan harus meminta bantuan.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 198,
      "text": "Kebutuhan untuk makan dan minum secara adekuat terutama mengharuskan perawat menilai...",
      "options": [
        "Hanya jumlah makanan yang disediakan rumah sakit",
        "Pilihan pakaian dan aktivitas rekreasi",
        "Kemampuan menjalankan peran kerja",
        "Hanya berat badan tanpa pengkajian lain",
        "Asupan, kemampuan makan, preferensi, dan hambatan pemenuhan nutrisi serta cairan"
      ],
      "correct": 4,
      "answerText": "Asupan, kemampuan makan, preferensi, dan hambatan pemenuhan nutrisi serta cairan",
      "explanation": "Kebutuhan nutrisi dan cairan bukan hanya terkait ketersediaan makanan. Kemampuan menelan, nafsu makan, kondisi klinis, kebiasaan, dan dukungan perlu dipahami.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 199,
      "text": "[Kasus] Pasien pascastroke dapat menelan dengan aman tetapi makan sangat lambat dan cepat lelah. Perawat ingin meningkatkan partisipasi pasien. Tindakan yang paling sesuai adalah...",
      "options": [
        "Memberi waktu, alat bantu, dan bantuan bertahap agar pasien menyelesaikan bagian yang mampu dilakukan",
        "Menghentikan latihan makan mandiri",
        "Mengabaikan kelelahan karena kemampuan menelan aman",
        "Menyuapi seluruh makanan agar cepat selesai",
        "Memaksa pasien makan tanpa istirahat"
      ],
      "correct": 0,
      "answerText": "Memberi waktu, alat bantu, dan bantuan bertahap agar pasien menyelesaikan bagian yang mampu dilakukan",
      "explanation": "Bantuan Henderson disesuaikan dengan kemampuan. Perawat dapat menggunakan alat bantu, mengatur waktu, dan mendampingi sehingga pasien tetap berpartisipasi dengan aman.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 200,
      "text": "Empat belas kebutuhan dasar Henderson menunjukkan bahwa pengkajian perlu mencakup...",
      "options": [
        "Kebutuhan administrasi dan pembiayaan saja",
        "Aspek fisiologis, psikologis, sosial, spiritual, dan pembelajaran",
        "Masalah medis yang ditetapkan dokter saja",
        "Pengalaman perawat tanpa tujuan pasien",
        "Aspek fisiologis saja"
      ],
      "correct": 1,
      "answerText": "Aspek fisiologis, psikologis, sosial, spiritual, dan pembelajaran",
      "explanation": "Henderson memadukan kebutuhan biologis dengan komunikasi, ibadah, pekerjaan, rekreasi, dan pembelajaran. Kerangka ini menunjukkan pandangan holistik terhadap manusia.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 201,
      "text": "[Kasus] Keluarga pasien ingin membantu pasien mandi dan berpakaian, sementara pasien masih dapat melakukan sebagian aktivitas. Sikap perawat paling tepat adalah...",
      "options": [
        "Menganggap ketergantungan selalu buruk",
        "Meminta keluarga melakukan seluruh aktivitas",
        "Menetapkan target kemandirian tanpa mempertimbangkan budaya",
        "Mengajarkan keluarga memberi bantuan secukupnya tanpa mengambil alih kemampuan pasien",
        "Melarang keluarga terlibat"
      ],
      "correct": 3,
      "answerText": "Mengajarkan keluarga memberi bantuan secukupnya tanpa mengambil alih kemampuan pasien",
      "explanation": "Bantuan yang berlebihan dapat menurunkan kapasitas pasien, sedangkan bantuan yang kurang dapat membahayakan. Perawat mengoptimalkan kemampuan dan pilihan pasien dalam hubungan keluarga yang sehat.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 202,
      "text": "Apa peran perawat sebagai mitra menurut Henderson?",
      "options": [
        "Membiarkan pasien tanpa dukungan",
        "Bekerja bersama pasien untuk meningkatkan kemampuan dan mengambil bagian dalam perawatan",
        "Menentukan semua pilihan tanpa diskusi",
        "Mengambil alih seluruh aktivitas pasien",
        "Membatasi edukasi agar pasien tetap bergantung"
      ],
      "correct": 1,
      "answerText": "Bekerja bersama pasien untuk meningkatkan kemampuan dan mengambil bagian dalam perawatan",
      "explanation": "Peran perawat berubah sesuai kondisi. Dalam promosi kesehatan dan rehabilitasi, perawat dapat menjadi mitra yang melatih, memberi informasi, dan mendukung keputusan pasien.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 203,
      "text": "[Kasus] Seorang pasien dapat berjalan mandiri tetapi tidak dapat memahami jadwal obat karena informasi terlalu rumit. Kebutuhan bantuan yang paling tepat berada pada aspek...",
      "options": [
        "Pengetahuan",
        "Suhu tubuh",
        "Kemauan",
        "Mobilitas",
        "Kekuatan fisik"
      ],
      "correct": 0,
      "answerText": "Pengetahuan",
      "explanation": "Tiga unsur Henderson adalah kekuatan, kemauan, dan pengetahuan. Pasien pada kasus ini memiliki kekuatan untuk berjalan, tetapi memerlukan dukungan pengetahuan agar dapat mengelola obat.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 204,
      "text": "Kebutuhan mempertahankan suhu tubuh menurut Henderson dapat dipenuhi melalui...",
      "options": [
        "Penguatan dukungan interpersonal",
        "Perubahan peran keluarga",
        "Pemberian edukasi spiritual",
        "Penyesuaian pakaian dan lingkungan sesuai kondisi tubuh",
        "Latihan komunikasi terapeutik"
      ],
      "correct": 3,
      "answerText": "Penyesuaian pakaian dan lingkungan sesuai kondisi tubuh",
      "explanation": "Salah satu kebutuhan dasar Henderson adalah menjaga suhu tubuh dalam batas normal. Pakaian dan lingkungan dapat disesuaikan untuk mendukung termoregulasi.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 205,
      "text": "[Kasus] Perawat menulis 'pasien dibantu mandi' tanpa menjelaskan kemampuan pasien. Dokumentasi yang lebih berguna menurut prinsip Henderson sebaiknya...",
      "options": [
        "Menyatakan pasien mandiri jika tidak menolak",
        "Mencatat hanya waktu mandi",
        "Mencatat bahwa pasien sepenuhnya tergantung tanpa rincian",
        "Menghapus catatan kegiatan harian",
        "Menjelaskan bagian yang dapat dilakukan pasien, bantuan yang diperlukan, alat bantu, toleransi, dan rencana peningkatan"
      ],
      "correct": 4,
      "answerText": "Menjelaskan bagian yang dapat dilakukan pasien, bantuan yang diperlukan, alat bantu, toleransi, dan rencana peningkatan",
      "explanation": "Buku menekankan dokumentasi harus menunjukkan perubahan tingkat bantuan. Rincian kemampuan dan bantuan membuat perkembangan kemandirian lebih mudah dievaluasi.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 206,
      "text": "Kebutuhan eliminasi dalam Henderson paling tepat meliputi...",
      "options": [
        "Kemampuan belajar tentang penyakit saja",
        "Kebutuhan untuk bermain dan berekreasi",
        "Kemampuan mengeluarkan sisa tubuh serta hambatan atau bantuan yang diperlukan",
        "Kebutuhan menjalankan ibadah",
        "Kebutuhan untuk menghindari bahaya sosial"
      ],
      "correct": 2,
      "answerText": "Kemampuan mengeluarkan sisa tubuh serta hambatan atau bantuan yang diperlukan",
      "explanation": "Eliminasi merupakan salah satu kebutuhan dasar. Perawat mengkaji pola, kemampuan, kenyamanan, privasi, serta faktor yang menghambat pemenuhan kebutuhan tersebut.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 207,
      "text": "[Kasus] Pasien merasa kehilangan harga diri karena membutuhkan bantuan berpakaian di depan orang lain. Tindakan perawat yang paling sesuai adalah...",
      "options": [
        "Menghindari bantuan meskipun pasien membutuhkannya",
        "Menjaga privasi, meminta persetujuan, dan membiarkan pasien melakukan bagian yang mampu",
        "Meminta pasien menerima bantuan tanpa pilihan",
        "Menganggap rasa malu tidak penting",
        "Melakukan tindakan cepat tanpa menjelaskan"
      ],
      "correct": 1,
      "answerText": "Menjaga privasi, meminta persetujuan, dan membiarkan pasien melakukan bagian yang mampu",
      "explanation": "Henderson menekankan bantuan untuk memenuhi kebutuhan dasar sekaligus menjaga martabat. Menjaga privasi dan memberi kesempatan berpartisipasi mendukung kemandirian yang realistis.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 208,
      "text": "Kritik penerapan teori Henderson yang perlu diperhatikan pada konteks budaya adalah...",
      "options": [
        "Kebutuhan spiritual tidak termasuk teori",
        "Keluarga tidak boleh membantu pasien",
        "Semua pasien harus membuat keputusan tanpa dukungan",
        "Kebutuhan dasar hanya berlaku pada pasien rumah sakit",
        "Kemandirian tidak boleh ditafsirkan semata-mata sebagai tidak bergantung pada keluarga"
      ],
      "correct": 4,
      "answerText": "Kemandirian tidak boleh ditafsirkan semata-mata sebagai tidak bergantung pada keluarga",
      "explanation": "Buku mengingatkan bahwa konsep kemandirian dapat dibaca terlalu individualistik. Dalam budaya kekeluargaan, saling bergantung dapat menjadi kekuatan; tujuan asuhan adalah mengoptimalkan kemampuan dan pilihan dalam relasi sehat.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 209,
      "text": "[Kasus] Pasien dengan keterbatasan penglihatan perlu belajar menggunakan alat bantu dan menghindari bahaya di rumah. Kebutuhan yang paling relevan adalah...",
      "options": [
        "Belajar dan menghindari bahaya",
        "Memilih pakaian saja",
        "Beribadah saja",
        "Bekerja dengan rasa pencapaian saja",
        "Tidur dan istirahat saja"
      ],
      "correct": 0,
      "answerText": "Belajar dan menghindari bahaya",
      "explanation": "Henderson memasukkan belajar dan menghindari bahaya sebagai kebutuhan dasar. Pada pasien dengan keterbatasan penglihatan, edukasi dan modifikasi lingkungan membantu keselamatan serta fungsi.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 210,
      "text": "Apa alasan bantuan yang berlebihan dapat menjadi masalah dalam teori Henderson?",
      "options": [
        "Kemandirian tidak relevan setelah pasien dirawat",
        "Bantuan selalu dilarang",
        "Perawat harus membiarkan pasien melakukan semua aktivitas",
        "Bantuan hanya boleh diberikan jika pasien tidak sadar",
        "Bantuan yang tidak diperlukan dapat mengurangi kesempatan pasien mempertahankan atau meningkatkan kemampuan"
      ],
      "correct": 4,
      "answerText": "Bantuan yang tidak diperlukan dapat mengurangi kesempatan pasien mempertahankan atau meningkatkan kemampuan",
      "explanation": "Tujuan bantuan bukan mengambil alih semua aktivitas, tetapi membantu pasien melakukan hal yang belum mampu dilakukan. Bantuan perlu ditakar agar tidak menghambat kemampuan yang masih ada.",
      "chapter": "BAB 7",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    }
  ],
  "BAB 8": [
    {
      "id": 211,
      "text": "[Kasus] Pak Budi pasca-apendektomi hari ke-2 udah bisa minum sendiri dan cuci muka di tempat tidur, tapi masih butuh bantuan perawat pas mau ganti balutan luka dan bangun ke kamar mandi. Kalau pakai kacamata Orem, sistem keperawatan yang lagi jalan di sini adalah...",
      "options": [
        "Dependent-care system karena keluarga otomatis mengambil alih seluruh perawatan",
        "Self-care agency penuh karena pasien sudah bisa minum tanpa disuapi",
        "Partly compensatory system karena tindakan perawatan diri dibagi antara perawat dan pasien",
        "Supportive-educative system karena pasien sudah paham tujuan mobilisasi bertahap",
        "Wholly compensatory system karena pasien belum sanggup keluar dari tempat tidur sendiri"
      ],
      "correct": 2,
      "answerText": "Partly compensatory system karena tindakan perawatan diri dibagi antara perawat dan pasien",
      "explanation": "Di partly compensatory, perawat dan pasien sama-sama aktif berbagi peran sesuai kemampuan dan batas risiko. Bukan wholly karena Pak Budi masih punya sebagian agency (minum/cuci muka), dan bukan supportive-educative murni karena dia masih butuh bantuan tindakan fisik.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 212,
      "text": "Pertanyaan legendaris apa sih yang kepikiran di kepala Dorothea Orem waktu lagi kerja di Indiana State Board of Health (1949–1957) sampai akhirnya melahirkan teori SCDNT?",
      "options": [
        "Apakah pokok bahasan utama keperawatan dan kapan orang benar-benar butuh perawat?",
        "Apa indikator statistik paling akurat untuk mengukur kenyamanan ruang tunggu?",
        "Gimana cara bikin dokter mau nyerahin kewenangan resep obat ke perawat RS?",
        "Kenapa pasien selalu lupa jadwal kontrol setelah pulang dari rumah sakit?",
        "Berapa rasio ideal jumlah tempat tidur per satu perawat di ruang bedah?"
      ],
      "correct": 0,
      "answerText": "Apakah pokok bahasan utama keperawatan dan kapan orang benar-benar butuh perawat?",
      "explanation": "Slide PPT TM 9 ngingetin banget momen di Indiana (1949–1957) saat Orem bertanya 'What is the domain/main subject of nursing?'. Pertanyaan filosofis itu yang memicu konsep Self-Care Deficit sebagai batas tegas kapan keperawatan dibutuhkan.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 213,
      "text": "Orem bikin SCDNT bukan cuma satu teori tunggal, melainkan payung buat empat teori yang saling nyambung. Mana yang BUKAN bagian dari empat sub-teori SCDNT?",
      "options": [
        "Theory of Dependent-Care",
        "Theory of Self-Care Deficit",
        "Theory of Self-Care",
        "Theory of Nursing Systems",
        "Theory of Health-Promoting Lifestyle"
      ],
      "correct": 4,
      "answerText": "Theory of Health-Promoting Lifestyle",
      "explanation": "Empat sub-teori resmi SCDNT di slide PPT dosen adalah Self-Care, Dependent-Care, Self-Care Deficit, dan Nursing Systems. Health-Promoting Lifestyle itu ranahnya Nola J. Pender, bukan Orem.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 214,
      "text": "[Kasus] Seorang balita 3 tahun sakit diare akut dan ibunya kewalahan menakar cairan rehidrasi oral karena sibuk merawat dua adiknya sekaligus dan minim pengetahuan tanda dehidrasi. Kondisi sang ibu menurut Orem paling tepat disebut...",
      "options": [
        "Basic conditioning demand karena usia balita tidak bisa dipengaruhi oleh faktor ibu",
        "Dependent-care deficit karena kapasitas agen dependen kalah oleh kebutuhan perawatan anak",
        "Speculatively practical knowledge karena hanya menyentuh teori di atas kertas",
        "Wholly compensatory nursing action karena balita otomatis jadi tanggung jawab RS selamanya",
        "Universal self-care agency karena semua orang tua pasti paham cara melarutkan oralit"
      ],
      "correct": 1,
      "answerText": "Dependent-care deficit karena kapasitas agen dependen kalah oleh kebutuhan perawatan anak",
      "explanation": "Kalau pasiennya nggak bisa merawat diri sendiri (kayak anak kecil), fokusnya pindah ke agen dependen (sang ibu). Saat tuntutan merawat anak melebihi kemampuan si ibu, muncul dependent-care deficit.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 215,
      "text": "Dalam landasan ontologis realisme moderat ala Orem, manusia nggak cuma dilihat sebagai tubuh biologis, tapi lewat lima cara pandang 'person-as-agent'. Lima unsur tersebut yang paling tepat adalah...",
      "options": [
        "Relief, ease, transcendence, organism, dan spirit",
        "Input, proses, output, outcome, dan feedback",
        "Regulator, cognator, stabilizer, innovator, dan person",
        "Person, agent, user of symbols, organism, dan object",
        "Fisiologis, psikologis, sosiokultural, perkembangan, dan spiritual"
      ],
      "correct": 3,
      "answerText": "Person, agent, user of symbols, organism, dan object",
      "explanation": "Slide 8 PPT Orem merinci 5 pandangan manusia sebagai agen: person, agent, user of symbols, organism, dan object. Pilihan lain itu punyanya Roy, Kolcaba, Neuman, dan konsep sistem.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 216,
      "text": "Di antara tiga kategori Self-Care Requisites, manakah contoh yang masuk kelompok 'Health Deviation Self-Care Requisites'?",
      "options": [
        "Membiasakan makan sayur tiga kali sehari saat tubuh dalam kondisi sehat bugar",
        "Menemani mahasiswa perantau beradaptasi dengan peran barunya tinggal di asrama",
        "Memastikan ventilasi kamar tidur cukup segar serta bebas dari asap rokok harian",
        "Menjaga keseimbangan jam kerja shift malam dengan waktu istirahat yang cukup",
        "Mengajari pasien baru gagal ginjal mengenali pembatasan cairan dan merawat akses AV-shunt"
      ],
      "correct": 4,
      "answerText": "Mengajari pasien baru gagal ginjal mengenali pembatasan cairan dan merawat akses AV-shunt",
      "explanation": "Health deviation requisite muncul gara-gara adanya penyakit, cedera, pemeriksaan medis, atau efek pengobatan—kayak perawatan AV-shunt gagal ginjal. Keseimbangan aktivitas-istirahat, udara, & makanan itu universal; adaptasi fase hidup baru itu developmental.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 217,
      "text": "[Kasus] Pak Cahyo masuk IGD karena fraktur panggul total akibat jatuh dari atap, nyeri hebat skala 8, dan terpasang traksi sehingga dilarang miring-miring tanpa tim medis. Perawat memandikan, memasang kateter, dan menyuapi makan sambil tetap mengajak bicara dengan hormat. Metode bantuan (helping method) Orem mana yang paling dominan dipakai perawat saat itu?",
      "options": [
        "Providing psychological support semata tanpa tindakan fisik",
        "Membiarkan pasien berlatih toileting sendiri demi kemandirian cepat",
        "Acting for or doing for another",
        "Teaching keterampilan perawatan luka mandiri",
        "Guiding and directing keputusan diet jangka panjang"
      ],
      "correct": 2,
      "answerText": "Acting for or doing for another",
      "explanation": "Pak Cahyo lagi butuh sistem kompensasi total karena nggak aman gerak sendiri; helping method paling dominan ya 'acting for/doing for another'. Meski begitu, komunikasi penuh hormat tetap wajib dijaga.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 218,
      "text": "Orem ngebagi pengetahuan keperawatan ala Arnold, Maritain, dan Wallace jadi dua cabang pengetahuan praktis. Apa beda 'speculatively practical knowledge' sama 'practically practical knowledge'?",
      "options": [
        "Speculatively practical cuma melihat kondisi fisik pasien, sedangkan practically practical melihat aspek sosial saja",
        "Speculatively practical membahas prinsip umum disiplin keperawatan, sedangkan practically practical langsung mengarahkan tindakan klinis nyata pada kasus pasien tertentu",
        "Speculatively practical selalu butuh alat canggih, sedangkan practically practical mengandalkan intuisi tanpa dasar ilmiah",
        "Speculatively practical dipakai dokter bedah, sedangkan practically practical hanya untuk kader posyandu",
        "Keduanya sama-sama melarang perawat melakukan refleksi sebelum memberi asuhan keperawatan"
      ],
      "correct": 1,
      "answerText": "Speculatively practical membahas prinsip umum disiplin keperawatan, sedangkan practically practical langsung mengarahkan tindakan klinis nyata pada kasus pasien tertentu",
      "explanation": "Di slide PPT Orem, speculatively practical itu pengetahuan teoretis-umum tentang sifat keperawatan, sementara practically practical adalah ketangkasan mengeksekusi tindakan konkret sesuai situasi klinis spesifik saat ini.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 219,
      "text": "[Kasus] Petani tembakau penderita hipertensi sering lupa minum obat pagi karena berangkat ke ladang sebelum subuh dan malas bawa botol air ke tengah sawah. Dalam kerangka Orem, faktor musim kerja ladang dan akses air minum di sawah ini termasuk bagian dari...",
      "options": [
        "Wholly Compensatory System yang mewajibkan pasien dirawat inap sepanjang musim tanam",
        "Developmental Requisite khusus lansia yang tinggal di kota besar",
        "Nursing Agency yang hanya bisa dilakukan oleh dokter spesialis penyakit dalam",
        "Basic Conditioning Factors yang ikut menggeser tuntutan dan cara mewujudkan self-care",
        "Health Deviation yang membuat pasien otomatis terbebas dari kebutuhan universal"
      ],
      "correct": 3,
      "answerText": "Basic Conditioning Factors yang ikut menggeser tuntutan dan cara mewujudkan self-care",
      "explanation": "Pola hidup, lingkungan kerja, dan ketersediaan sumber daya adalah bagian dari 10 Basic Conditioning Factors (BCF). Dalam agronursing, rencana jadwal obat harus menyesuaikan kondisi kerja ladang si petani biar realistis.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 220,
      "text": "Ada 8 Universal Self-Care Requisites menurut Orem. Manakah pasangan yang SEMUANYA termasuk dalam daftar 8 kebutuhan universal itu?",
      "options": [
        "Pemeliharaan asupan udara, air, makanan, eliminasi, serta keseimbangan kesendirian dan interaksi sosial",
        "Perawatan luka pascabedah, pemberian edukasi teach-back, dan penggunaan OIS",
        "Pencegahan bahaya, manajemen akses dialisis, dan pengawasan efek samping kemoterapi",
        "Penilaian status sosiokultural, manajemen kasus bangsal, dan promosi fungsi normal saja",
        "Penyesuaian masa pensiun, kehamilan pertama, dan kemampuan menyuntik insulin mandiri"
      ],
      "correct": 0,
      "answerText": "Pemeliharaan asupan udara, air, makanan, eliminasi, serta keseimbangan kesendirian dan interaksi sosial",
      "explanation": "8 kebutuhan universal itu milik semua manusia sehat maupun sakit: udara, air, makanan, eliminasi, aktivitas vs istirahat, kesendirian vs interaksi sosial, pencegahan bahaya, dan promosi fungsi normal. Dialisis & luka bedah masuk health deviation; kehamilan/pensiun masuk developmental.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 221,
      "text": "Buku babon Orem yang jadi rujukan klasik SCDNT mengalami berkali-kali revisi sejak 1971 sampai edisi keenam tahun 2001. Judul buku tersebut adalah...",
      "options": [
        "Essentials of the Self-Care Model",
        "Nursing: Concepts of Practice",
        "Concept Formalization in Community Health",
        "Notes on Nursing: What It Is and What It Is Not",
        "Interpersonal Relations in Nursing"
      ],
      "correct": 1,
      "answerText": "Nursing: Concepts of Practice",
      "explanation": "Nursing: Concepts of Practice adalah buku utama Dorothea Orem (1971, 1980, 1985, 1991, 1995, 2001). Kalau Concept Formalization in Nursing itu karya kolektif Nursing Development Conference Group (NDCG) yang disunting Orem.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 222,
      "text": "[Kasus] Saat mengedukasi pasien DM soal cek gula darah mandiri, perawat nggak cuma kasih brosur, tapi minta pasien memperagakan ulang langkah menyalakan glukometer dan menafsirkan angkanya ('teach-back'). Menurut Orem, langkah klinis ini termasuk kombinasi...",
      "options": [
        "Operasi manajemen kasus tanpa fase pengkajian diagnostik",
        "Developmental deficit tanpa unsur promosi kesehatan",
        "Wholly compensatory system dengan metode bantuan acting for another",
        "Supportive-educative system dengan metode bantuan guiding dan teaching",
        "Dependent-care system dengan penghapusan peran aktif pasien"
      ],
      "correct": 3,
      "answerText": "Supportive-educative system dengan metode bantuan guiding dan teaching",
      "explanation": "Pasien mampu bertindak secara fisik tapi belum terampil/yakin mengambil keputusan—ini ranahnya supportive-educative, dijalankan pakai helping method teaching + guiding & directing (termasuk teknik teach-back).",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 223,
      "text": "Dalam praktik klinik Orem, perawat menempuh empat operasi berurutan dari pengumpulan data sampai integrasi menyeluruh. Urutan yang paling sesuai adalah...",
      "options": [
        "Operasi Diagnostik → Operasi Preskriptif → Operasi Regulatori/Penanganan → Manajemen Kasus",
        "Operasi Regulatori → Operasi Diagnostik → Dependent-Care → Evaluasi Budaya",
        "Orientasi → Identifikasi → Eksploitasi → Resolusi",
        "Coaching → Comfort Food → Operasi Diagnostik → Stabilizer",
        "Manajemen Kasus → Operasi Preskriptif → Evaluasi Akhir → Operasi Diagnostik"
      ],
      "correct": 0,
      "answerText": "Operasi Diagnostik → Operasi Preskriptif → Operasi Regulatori/Penanganan → Manajemen Kasus",
      "explanation": "Empat operasi klinik Orem: Diagnostic operations (hitung agency & demand) → Prescriptive operations (rancang sistem keperawatan) → Regulatory/Treatment operations (eksekusi asuhan) → Case management (pantau & koordinasi berkesinambungan).",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 224,
      "text": "[Kasus] Seorang lansia pasca-stroke ringan sudah bisa jalan ke kamar mandi pakai tongkat, tapi gampang pusing kalau berdiri lama di kamar mandi yang licin dan gelap. Selain melatih pasien, perawat memanggil keluarga buat memasang pegangan dinding (handrail) dan lampu yang terang. Tindakan perawat memasang handrail itu cerminan helping method Orem yaitu...",
      "options": [
        "Psychological manipulation untuk menakut-nakuti risiko jatuh",
        "Acting for and doing everything completely for another",
        "Mengubah health deviation menjadi universal isolation",
        "Mengganti self-care agency dengan dependent-care total",
        "Providing and maintaining a supportive environment for development"
      ],
      "correct": 4,
      "answerText": "Providing and maintaining a supportive environment for development",
      "explanation": "Salah satu dari 5 helping methods Orem yang sering dilupain adalah 'providing and maintaining an environment that supports personal development'—termasuk bikin lingkungan fisik kamar mandi aman biar pasien tetap mandiri.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 225,
      "text": "Kapan sih seorang pasien dianggap NGGAK punya *Self-Care Deficit* menurut teori Orem?",
      "options": [
        "Saat pasien dirawat di ruang ICU selama lebih dari satu minggu",
        "Saat keluarga pasien bersedia membayar seluruh biaya administrasi rumah sakit",
        "Saat Self-Care Agency miliknya sama besar atau lebih besar daripada Therapeutic Self-Care Demand yang dibutuhkan",
        "Saat perawat tidak menemukan keluhan nyeri fisik pada pemeriksaan awal",
        "Saat dokter sudah menghentikan obat antibiotik oral dan menggantinya dengan vitamin"
      ],
      "correct": 2,
      "answerText": "Saat Self-Care Agency miliknya sama besar atau lebih besar daripada Therapeutic Self-Care Demand yang dibutuhkan",
      "explanation": "Defisit terjadi hanya kalau Demand > Agency. Jadi kalau Agency >= Demand (artinya kemampuan merawat diri cukup untuk memenuhi semua tuntutan hariannya), nggak ada defisit yang menuntut intervensi keperawatan.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 226,
      "text": "Apa sih bedanya *Self-Care Agency* dengan *Nursing Agency* dalam model Dorothea Orem?",
      "options": [
        "Self-Care Agency cuma dimiliki pasien dewasa sehat, sedangkan Nursing Agency otomatis dimiliki semua anggota keluarga",
        "Nursing Agency bertugas mengambil alih seluruh aktivitas pasien walau pasien sudah sembuh total",
        "Self-Care Agency selalu diukur lewat nilai lab darah, sedangkan Nursing Agency lewat tarif kamar",
        "Self-Care Agency adalah kapasitas individu merawat dirinya sendiri, sedangkan Nursing Agency adalah kapasitas terdidik perawat untuk merancang dan memberi sistem bantuan bagi orang yang mengalami defisit",
        "Keduanya mengacu pada organisasi internasional tempat perawat mendaftar izin kerja"
      ],
      "correct": 3,
      "answerText": "Self-Care Agency adalah kapasitas individu merawat dirinya sendiri, sedangkan Nursing Agency adalah kapasitas terdidik perawat untuk merancang dan memberi sistem bantuan bagi orang yang mengalami defisit",
      "explanation": "Agency = kapabilitas bertindak. Self-care agency milik individu terhadap dirinya sendiri; Dependent-care agency milik wali bagi tanggungan; Nursing agency adalah kompetensi profesional perawat membuat sistem keperawatan.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 227,
      "text": "[Kasus] Di sebuah puskesmas daerah perkebunan, perawat menolak pendekatan Orem yang kaku karena buruh harian lepas sebenarnya tahu cara pola makan hipertensi, tapi upah hariannya cuma cukup buat beli nasi dan garam tanpa akses sayur murah atau waktu istirahat. Kritik akademik apa yang persis menggambarkan situasi ini?",
      "options": [
        "Teori Orem hanya berlaku di kamar operasi rumah sakit militer dan tidak cocok untuk penyakit kronis",
        "Penerapan sempit teori Orem berisiko memandang kegagalan perawatan diri semata-mata salah individu sambil mengabaikan hambatan struktural seperti kemiskinan dan kebijakan kerja",
        "Konsep Orem terlalu mengutamakan subsidi pemerintah hingga melupakan peran edukasi kesehatan",
        "Teori Orem sama sekali melarang perawat bekerja sama dengan keluarga petani di desa",
        "Orem berasumsi seluruh manusia tidak pernah mampu belajar keterampilan baru setelah dewasa"
      ],
      "correct": 1,
      "answerText": "Penerapan sempit teori Orem berisiko memandang kegagalan perawatan diri semata-mata salah individu sambil mengabaikan hambatan struktural seperti kemiskinan dan kebijakan kerja",
      "explanation": "Di buku ajar BAB 8 dibahas jelas kritik terhadap Orem: kalau dipakai kaku, teori ini bisa jatuh ke individual-blaming padahal kendalanya struktural (upah, jam kerja, akses faskes). Makanya perawat wajib gabungin edukasi + advokasi sistem!",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 228,
      "text": "Penelitian empiris tentang penerapan teori Orem juga dibahas di PPT dosen. Salah satu temuan dari studi Malekzadeh (2018) terhadap mahasiswa atau praktik klinis adalah...",
      "options": [
        "Model Orem menurunkan motivasi mahasiswa sebesar 40% saat dipakai di IGD",
        "Instrumen Orem Implementation Scale hanya dipakai untuk riset anak usia di bawah 1 tahun",
        "Penerapan model Orem mampu meningkatkan performa klinis mahasiswa sebesar sekitar 23%",
        "Teori Orem terbukti hanya valid jika tidak memakai alat ukur kuantitatif sama sekali",
        "Lebih dari 80% pasien menolak belajar menyuntik insulin karena metode teach-back"
      ],
      "correct": 2,
      "answerText": "Penerapan model Orem mampu meningkatkan performa klinis mahasiswa sebesar sekitar 23%",
      "explanation": "Slide riset PPT TM 9 menyoroti beberapa bukti mutakhir: Biggs (2008 >800 sitasi), Malekzadeh (performa klinis naik +23%), Yip (2021 perawatan kaki DM), hingga scoping review Maximiano (2026) pada HIV.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 229,
      "text": "[Kasus] Ibu Rina baru melahirkan anak pertamanya secara normal. Fisiknya sehat, nggak ada komplikasi medis, tapi ia bingung merawat tali pusat bayi dan cemas peran barunya sebagai ibu menyusui di rumah tanpa nenek. Tuntutan perawatan diri baru akibat perubahan fase kehidupan ini masuk kategori...",
      "options": [
        "Developmental Self-Care Requisites",
        "Wholly Compensatory Deficit",
        "Nursing Systems Failure",
        "Universal Air & Eliminasi Requisite",
        "Health Deviation Self-Care Requisites"
      ],
      "correct": 0,
      "answerText": "Developmental Self-Care Requisites",
      "explanation": "Kehamilan, persalinan fisiologis, perubahan menjadi orang tua baru, masa remaja, atau pensiun adalah transisi perkembangan hidup → Developmental Self-Care Requisites (bukan health deviation karena kondisi fisiknya sehat!).",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 230,
      "text": "Dari daftar panjang 10 Basic Conditioning Factors (BCF) Orem, manakah yang termasuk faktor internal maupun eksternal yang sering dipakai nakes saat mengkaji pasien agronursing?",
      "options": [
        "Tingkat kepuasan manajer RS, nilai akreditasi bangunan, dan jumlah tempat parkir",
        "Skor GCS saja tanpa melihat keluarga, ekonomi, dan budaya setempat",
        "Jenis asuransi komersial saja tanpa menilai usia maupun tahap perkembangan",
        "Jumlah artikel jurnal yang pernah dibaca oleh keluarga pasien selama satu tahun",
        "Usia, jenis kelamin, status kesehatan, orientasi sosiokultural, pola hidup, lingkungan, dan kecukupan sumber daya"
      ],
      "correct": 4,
      "answerText": "Usia, jenis kelamin, status kesehatan, orientasi sosiokultural, pola hidup, lingkungan, dan kecukupan sumber daya",
      "explanation": "10 BCF Orem meliputi: usia, gender, tahap perkembangan, kondisi kesehatan, orientasi sosiokultural, sistem layanan kesehatan, sistem keluarga, pola hidup, lingkungan, dan ketersediaan sumber daya.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 231,
      "text": "[Kasus] Pak Joko (58 th) pasien DM tipe 2 baru pulang opname. Hari pertama pulang, kakinya masih bengkak jadi istrinya membantu membasuh kaki dan menyiapkan menu diet, sedangkan Pak Joko sendiri yang mengecek glukometer dan mencatat angkanya. Dalam sistem Orem di rumah, posisi istrinya paling pas disebut...",
      "options": [
        "Dependent-care agent yang membantu memenuhi sebagian demand Pak Joko sekaligus bisa dibimbing perawat",
        "Pengganti penuh nursing agency sehingga perawat komunitas tidak perlu lagi melakukan evaluasi",
        "Bagian dari delapan kebutuhan universal yang tidak dipengaruhi faktor budaya keluarga",
        "Contoh pasien wholly compensatory yang dilarang menyentuh alat kesehatan apa pun",
        "Sumber stressor interpersonal yang pasti menghambat proses penyembuhan luka kaki"
      ],
      "correct": 0,
      "answerText": "Dependent-care agent yang membantu memenuhi sebagian demand Pak Joko sekaligus bisa dibimbing perawat",
      "explanation": "Istri Pak Joko bertindak sebagai dependent-care agent karena menolong anggota keluarga yang kapasitasnya lagi terbatas sementara. Perawat tetap menjaga kesejahteraan dan keterampilan si istri biar nggak ikut kewalahan.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 232,
      "text": "Orem menerima gelar doktor kehormatan dari berbagai universitas serta penghargaan prestisius dari National League for Nursing (NLN) pada tahun 1991 berupa...",
      "options": [
        "Martha E. Rogers Scholarly Award",
        "Living Legend Award dari American Academy of Nursing",
        "Elizabeth McWilliams Miller Comfort Award",
        "Lady with the Lamp Medal",
        "Linda Richards Award"
      ],
      "correct": 4,
      "answerText": "Linda Richards Award",
      "explanation": "Ingat bedanya penghargaan para tokoh: Linda Richards Award (1991) itu punya Dorothea Orem! Living Legend AAN (2007) & Martha E. Rogers Award (1991) punya Sister Callista Roy; Elizabeth McWilliams Miller Award punya Kolcaba.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 233,
      "text": "[Kasus] Seorang mahasiswa keperawatan menyusun skenario edukasi perawatan luka kaki DM berbasis aplikasi pengingat WhatsApp, tapi pas dicoba di desa, setengah pasien lansia cuma punya HP jadul tanpa kuota internet dan sulit membaca huruf kecil. Kenapa rencana intervensi supportive-educative ini gagal?",
      "options": [
        "Kebutuhan perawatan kaki DM tidak termasuk kategori health deviation requisites",
        "Teori Orem melarang keras penggunaan media komunikasi modern dalam edukasi pasien",
        "Pasien DM seharusnya langsung masuk kategori wholly compensatory dan dirawat di IGD",
        "Perawat mengabaikan Basic Conditioning Factors (literasi, usia, akses teknologi & sumber daya) saat merancang desain keperawatan",
        "Sistem supportive-educative hanya berlaku jika pasien tinggal serumah dengan perawat"
      ],
      "correct": 3,
      "answerText": "Perawat mengabaikan Basic Conditioning Factors (literasi, usia, akses teknologi & sumber daya) saat merancang desain keperawatan",
      "explanation": "Buku BAB 8 nekenin banget: teknologi cuma sarana, harus disesuaikan sama literasi, usia, dan akses (Basic Conditioning Factors). Kalau nggak nyambung sama sumber daya pasien, desain sistem keperawatannya bakal gagal.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 234,
      "text": "Manakah di antara pernyataan berikut yang paling tepat menggambarkan sifat dinamis dari tiga Sistem Keperawatan Orem?",
      "options": [
        "Semua pasien penyakit kronis wajib melewati sistem kompensasi total minimal dua minggu",
        "Perubahan sistem hanya ditentukan oleh keinginan administrasi rumah sakit bukan agency pasien",
        "Pasien dapat berpindah dari kompensasi total ke parsial lalu suportif-edukatif seiring membaiknya agency atau sebaliknya jika kondisinya memburuk",
        "Sistem suportif-edukatif selalu diberikan lebih dulu sebelum kompensasi total pada pasien koma",
        "Sekali pasien ditetapkan masuk kompensasi parsial, statusnya dikunci hingga pulang dari RS"
      ],
      "correct": 2,
      "answerText": "Pasien dapat berpindah dari kompensasi total ke parsial lalu suportif-edukatif seiring membaiknya agency atau sebaliknya jika kondisinya memburuk",
      "explanation": "Kebutuhan dan agency manusia berubah terus. Pasien stroke berat bisa mulai dari wholly compensatory di hari pertama, turun ke partly compensatory saat rehabilitasi, lalu supportive-educative menjelang pulang.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 235,
      "text": "Dalam proses pendidikan keperawatan di Providence Hospital Detroit (1940–1949) dan gelar B.S.N.Ed / M.S.N.Ed, kampus tempat Dorothea Orem menimba sarjana dan magister pendidikan keperawatannya adalah...",
      "options": [
        "Case Western Reserve University (CWRU)",
        "Catholic University of America (CUA)",
        "Teachers College, Columbia University",
        "University of California, Los Angeles (UCLA)",
        "Northwestern University"
      ],
      "correct": 1,
      "answerText": "Catholic University of America (CUA)",
      "explanation": "Jejak kampus para tokoh sering keluar buat ngecoh: Orem itu B.S.N.Ed (1939) & M.S.N.Ed (1946) dari Catholic University of America (CUA)! Columbia itu Henderson & Peplau; UCLA itu Roy; CWRU itu Kolcaba; Northwestern itu Pender.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 236,
      "text": "[Kasus] Pasien post-op amputasi jari kaki akibat ulkus diabetik menolak membersihkan lukanya sendiri di rumah karena takut melihat bekas luka dan merasa jijik, padahal kekuatan tangannya normal dan ia sudah diajari langkahnya di RS. Masalah utama pasien saat ini berada pada komponen...",
      "options": [
        "Ketidakmampuan sistem keluarga menerima bantuan finansial puskesmas",
        "Hilangnya seluruh delapan universal self-care requisites akibat amputasi jari",
        "Aspek psikologis-emosional yang menurunkan self-care agency dalam memenuhi health deviation requisite",
        "Kerusakan garis pertahanan lingkungan kerja rumah sakit",
        "Gangguan fungsi cognator karena dosis obat bius operasi dua bulan lalu"
      ],
      "correct": 2,
      "answerText": "Aspek psikologis-emosional yang menurunkan self-care agency dalam memenuhi health deviation requisite",
      "explanation": "Self-care agency bukan cuma tenaga fisik atau tahu teori, tapi juga kemauan, pengambilan keputusan, dan kesiapan emosional! Ketakutan/jijik bikin agency-nya nggak terealisasi—butuh helping method psychological support.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 237,
      "text": "Orem menyebut tindakan manusia dalam merawat diri sebagai *deliberate action*. Apa maksud istilah itu?",
      "options": [
        "Tindakan yang disadari, dipelajari, dipilih secara sengaja, dan diarahkan pada tujuan menjaga kehidupan serta kesejahteraan",
        "Refleks fisiologis otomatis jantung dan napas yang bekerja saat manusia tidur pulas",
        "Kebiasaan turun-temurun yang tidak bisa diubah lewat pendidikan kesehatan",
        "Tindakan darurat yang dilakukan orang lain tanpa persetujuan pasien",
        "Kepatuhan terpaksa karena takut dimarahi perawat bangsal saat ronde pagi"
      ],
      "correct": 0,
      "answerText": "Tindakan yang disadari, dipelajari, dipilih secara sengaja, dan diarahkan pada tujuan menjaga kehidupan serta kesejahteraan",
      "explanation": "Menurut Orem, self-care bukan refleks biologis dan bukan sekadar ikut-ikutan patuh, melainkan deliberate action—dipelajari lewat komunikasi & budaya serta diputuskan sadar untuk tujuan hidup/sehat.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 238,
      "text": "Dalam studi riset terkini yang tercantum di slide dosen TM 9 (seperti scoping review Maximiano 2026 atau studi Kalkan & Karadag 2025), arah perkembangan riset SCDNT masa kini berfokus pada...",
      "options": [
        "Penolakan penggunaan kuesioner terstandar seperti Orem Implementation Scale",
        "Penggantian sistem supportive-educative dengan isolasi total pasien kronis",
        "Pembuktian bahwa teori Orem hanya berlaku di klinik dokter gigi swasta",
        "Penghapusan peran edukasi perawat dan penyerahan seluruh asuhan ke aplikasi bot",
        "Integrasi self-care pada penyakit kronis jangka panjang seperti HIV, penyakit arteri perifer, osteoartritis lutut, serta perawatan perinatal berbasis bukti"
      ],
      "correct": 4,
      "answerText": "Integrasi self-care pada penyakit kronis jangka panjang seperti HIV, penyakit arteri perifer, osteoartritis lutut, serta perawatan perinatal berbasis bukti",
      "explanation": "Slide penelitian PPT Orem menunjukkan teori ini sangat hidup di riset modern: HIV (Maximiano 2026), PAD (Kalkan & Karadag 2025), osteoartritis lutut (Behnammoghadam), diabetes foot (Yip 2021), dan perinatal (Tmkaya).",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 239,
      "text": "[Kasus] Seorang pasien asma persisten sudah hafal jenis inhalernya, tapi tiap serangan malam datang dia sering panik karena tinggal sendirian di kontrakan dan salah pencet dosis spacer. Untuk menutup celah tersebut, intervensi nursing design yang paling tepat ala Orem adalah...",
      "options": [
        "Mengganti obat inhaler dengan jamu tradisional tanpa latihan teknik napas",
        "Melatih simulasi pemakaian inhaler saat kondisi tenang, menyusun kartu rencana aksi asma tertulis di dinding kamar, dan melibatkan tetangga/kontak darurat sebagai sistem pendukung",
        "Membacakan definisi delapan universal requisites sebelum pasien tidur malam",
        "Menyuruh pasien pindah rumah ke dekat IGD agar masuk sistem kompensasi total selamanya",
        "Meminta pasien berhenti bekerja supaya tidak mengalami sesak napas malam"
      ],
      "correct": 1,
      "answerText": "Melatih simulasi pemakaian inhaler saat kondisi tenang, menyusun kartu rencana aksi asma tertulis di dinding kamar, dan melibatkan tetangga/kontak darurat sebagai sistem pendukung",
      "explanation": "Desain sistem suportif-edukatif nggak cukup ceramah! Harus bikin latihan keterampilan nyata + panduan tertulis saat panik + rekayasa lingkungan & support system biar saat serangan datang, demand nggak melebihi agency.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 240,
      "text": "Manakah urutan yang paling pas menggambarkan hubungan sebab-akibat munculnya asuhan keperawatan di teori Orem?",
      "options": [
        "Diagnosa medis dokter menentukan 10 BCF → Lingkungan pasien diabaikan → Pasien masuk kompensasi parsial",
        "Evaluasi hasil akhir dikerjakan sebelum pengkajian diagnostik dan penetapan sistem bantuan",
        "Nursing System memaksa pasien meninggalkan keluarga → Self-Care Agency hilang → Muncullah Health Deviation Requisites",
        "Basic Conditioning Factors memengaruhi Agency & Demand → Bila Demand > Agency muncul Self-Care Deficit → Nursing Agency merancang Nursing System lewat Helping Methods",
        "Universal Requisites dihapus → Pasien kehilangan kesadaran → Dependent-Care dihentikan oleh RS"
      ],
      "correct": 3,
      "answerText": "Basic Conditioning Factors memengaruhi Agency & Demand → Bila Demand > Agency muncul Self-Care Deficit → Nursing Agency merancang Nursing System lewat Helping Methods",
      "explanation": "Ini kerangka logika inti SCDNT dari atas ke bawah: BCF membentuk kapasitas (Agency) dan kebutuhan (Demand). Saat Demand melampaui Agency (Deficit), barulah Nursing Agency masuk menata Nursing Systems & Helping Methods.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 241,
      "text": "[Kasus] Ibu Ani merawat suaminya yang demensia berat di rumah selama 2 tahun terakhir. Baru-baru ini Ibu Ani sendiri kena hipertensi tak terkontrol dan mengeluh kurang tidur kronis. Jika memakai kacamata teori Dependent-Care Orem, prioritas perawat komunitas adalah...",
      "options": [
        "Menyarankan Ibu Ani menghentikan perawatan suaminya selama enam bulan penuh",
        "Mengambil paksa suami Ibu Ani dari rumah tanpa berdiskusi dengan keluarga",
        "Melatih pasien demensia berat agar membaca sendiri jadwal obat hipertensi istrinya",
        "Mengabaikan keluhan Ibu Ani karena fokus teori Orem hanya tertuju pada pasien demensia saja",
        "Memperkuat kemampuan sekaligus melindungi kesejahteraan Ibu Ani sebagai agen dependen, termasuk mengatur jadwal istirahat dan mencari dukungan anggota keluarga lain"
      ],
      "correct": 4,
      "answerText": "Memperkuat kemampuan sekaligus melindungi kesejahteraan Ibu Ani sebagai agen dependen, termasuk mengatur jadwal istirahat dan mencari dukungan anggota keluarga lain",
      "explanation": "Buku ajar BAB 8 ngasih catatan penting: agen dependen (caregiver keluarga) juga manusia punya self-care agency & batas energi! Merawat pasien kronis menuntut perawat ikut melindungi kesehatan dan beban kerja caregiver-nya.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 242,
      "text": "Pengalaman kerja Dorothea Orem di masa awal sebelum merumuskan teorinya cukup lengkap dan lintas bidang, KECUALI...",
      "options": [
        "Melakukan praktik keperawatan privat di rumah dan rumah sakit",
        "Menjadi perawat kamar operasi dan supervisor IGD",
        "Menjabat sebagai komandan kepala unit perawat militer di garis depan Perang Dunia II",
        "Mengajar biologi dan menjadi direktur sekolah keperawatan Providence di Detroit",
        "Bertugas sebagai konsultan kurikulum di U.S. Department of Health, Education, and Welfare"
      ],
      "correct": 2,
      "answerText": "Menjabat sebagai komandan kepala unit perawat militer di garis depan Perang Dunia II",
      "explanation": "Yang jadi perawat Army Nurse Corps saat Perang Dunia II itu Hildegard Peplau, bukan Orem! Orem pengalamannya OR, private duty, peds/med-surg, ER supervisor, guru biologi, direktur Detroit, Indiana Board of Health, dan konsultan HEW.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 243,
      "text": "[Kasus] Saat melakukan Operasi Preskriptif pada pasien gagal jantung kronis, perawat menentukan bagian mana yang masih bisa dikerjakan pasien (minum obat pagi, timbang berat badan tiap pagi) dan bagian mana yang harus dibantu keluarga/perawat (memasak menu rendah garam, mengantar kontrol bulanan). Tujuan utama pemetaan tugas tersebut dalam SCDNT adalah...",
      "options": [
        "Menghindari kewajiban evaluasi jangka panjang oleh tim kesehatan puskesmas",
        "Menjaga bagian self-care agency pasien yang masih utuh tetap aktif agar ketergantungan tidak melebar dan defisit berangsur turun",
        "Mengubah sistem suportif-edukatif menjadi isolasi fisik jangka panjang",
        "Memastikan seluruh pekerjaan rumah sakit dipindahkan ke rumah pasien tanpa pengawasan",
        "Membuktikan bahwa pasien gagal jantung tidak membutuhkan dukungan lingkungan sama sekali"
      ],
      "correct": 1,
      "answerText": "Menjaga bagian self-care agency pasien yang masih utuh tetap aktif agar ketergantungan tidak melebar dan defisit berangsur turun",
      "explanation": "Dalam Orem, walau pasien sakit, kemampuan tersisa yang aman harus tetap dipelihara! Pembagian peran di partly compensatory menjaga martabat & agency pasien tetap hidup sambil menutup celah defisitnya.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 244,
      "text": "Dalam asumsi dasar teori Orem (5 Basic Assumptions), bagaimana pandangan Orem tentang tanggung jawab manusia dewasa terhadap kesehatan dirinya?",
      "options": [
        "Komunikasi antaranggota keluarga tidak memiliki pengaruh terhadap kemampuan perawatan diri",
        "Keinginan merawat diri hanya muncul setelah pasien mengalami koma atau cedera berat",
        "Manusia hanya mampu merawat diri jika diawasi perawat setiap hari selama seumur hidup",
        "Manusia dewasa yang matang secara alami memikul tanggung jawab untuk merawat diri sendiri serta memberi perawatan bagi tanggungan yang membutuhkan, dengan dukungan komunikasi dan pengetahuan",
        "Tanggung jawab kesehatan sepenuhnya berada di tangan pemerintah dan tenaga medis"
      ],
      "correct": 3,
      "answerText": "Manusia dewasa yang matang secara alami memikul tanggung jawab untuk merawat diri sendiri serta memberi perawatan bagi tanggungan yang membutuhkan, dengan dukungan komunikasi dan pengetahuan",
      "explanation": "Salah satu dari 5 asumsi dasar Orem (slide 14 PPT) menegaskan bahwa manusia dewasa matang punya hak sekaligus tanggung jawab merawat diri dan anggota keluarganya yang dependen, yang diasah lewat komunikasi budaya.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 245,
      "text": "[Kasus] Seorang pasien pasca-operasi katarak di mata kanan dibantu meneteskan obat mata oleh perawat karena tangannya bergetar, tapi tetap diberi kesempatan mencuci wajah bagian non-operasi dan makan sendiri. Mengapa memilih sistem *wholly compensatory* di sini dianggap keliru?",
      "options": [
        "Karena pasien masih sadar dan memiliki sebagian self-care agency yang aman dilakukan mandiri, sehingga pemberian bantuan total justru mengerdilkan kemandiriannya",
        "Karena pasca-operasi katarak tidak pernah membutuhkan bantuan siapa pun dalam hal apa pun",
        "Karena meneteskan obat mata bukanlah bentuk kebutuhan health deviation",
        "Karena perawat dilarang melakukan tindakan fisik pada pasien rawat inap",
        "Karena sistem wholly compensatory hanya berlaku bagi pasien yang beragama atau berbudaya tertentu"
      ],
      "correct": 0,
      "answerText": "Karena pasien masih sadar dan memiliki sebagian self-care agency yang aman dilakukan mandiri, sehingga pemberian bantuan total justru mengerdilkan kemandiriannya",
      "explanation": "Prinsip emas Orem: jangan kasih bantuan melebihi kebutuhan! Pasien katarak tangan bergetar cuma perlu dibantu tetes mata (partly compensatory), sisanya biarkan ia lakukan sendiri biar kemandiriannya terjaga.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 246,
      "text": "Manakah dari pernyataan berikut yang PALING tepat membedakan *Self-Care* dengan *Therapeutic Self-Care Demand*?",
      "options": [
        "Therapeutic Self-Care Demand berarti kemampuan otot fisik pasien, sedangkan Self-Care berarti daftar resep dokter",
        "Self-Care adalah tindakan nyata yang dilakukan individu, sedangkan Therapeutic Self-Care Demand adalah total keseluruhan tindakan yang SEHARUSNYA dilakukan agar kebutuhan terpenuhi",
        "Keduanya bermakna sama persis dan tidak perlu dibedakan saat menegakkan diagnosis defisit",
        "Self-Care hanya dilakukan di rumah, sedangkan Therapeutic Self-Care Demand hanya di ruang IGD",
        "Self-Care selalu berbiaya mahal, sedangkan Therapeutic Self-Care Demand gratis dari BPJS"
      ],
      "correct": 1,
      "answerText": "Self-Care adalah tindakan nyata yang dilakukan individu, sedangkan Therapeutic Self-Care Demand adalah total keseluruhan tindakan yang SEHARUSNYA dilakukan agar kebutuhan terpenuhi",
      "explanation": "Beda istilah kunci Orem: Self-Care = aksi nyatanya; Self-Care Agency = kapasitas/kemampuannya; Therapeutic Self-Care Demand = total tuntutan tindakan yang dibutuhkan dalam kurun waktu tertentu.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 247,
      "text": "[Kasus] Di sebuah desa agraris, petani sering menyimpan pestisida dekat bahan dapur agar mudah dijangkau saat pagi hari, padahal itu berisiko keracunan sekeluarga. Dalam daftar 8 Universal Self-Care Requisites Orem, masalah ini langsung menabrak poin...",
      "options": [
        "Maintenance of a balance between solitude and social interaction",
        "Promotion of human functioning within social groups alone",
        "Provision of care associated with elimination processes",
        "Prevention of hazards to human life, human functioning, and human well-being",
        "Maintenance of a sufficient intake of air and elimination"
      ],
      "correct": 3,
      "answerText": "Prevention of hazards to human life, human functioning, and human well-being",
      "explanation": "Menyimpan racun/pestisida dekat makanan mengancam keselamatan hidup dan fungsi normal manusia → masuk poin 'Prevention of hazards to human life, functioning, and well-being' di 8 Universal Requisites.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 248,
      "text": "Siapakah kelompok kerja kolaboratif yang bersama Orem menyusun buku *Concept Formalization in Nursing: Process and Product* untuk memantapkan konsep SCDNT?",
      "options": [
        "Nursing Development Conference Group (NDCG)",
        "American Academy of Comfort Theorists (AACT)",
        "Boston-Based Adaptation Research in Nursing Society (BBARNS)",
        "International Council of Nurses Ethics Taskforce (ICN)",
        "Midwest Nursing Research Society (MNRS)"
      ],
      "correct": 0,
      "answerText": "Nursing Development Conference Group (NDCG)",
      "explanation": "NDCG = Orem & kolega. Jangan tertukar sama BBARNS/RAA (punyanya Callista Roy) atau MNRS (sering dikaitkan dengan Pender & Kolcaba).",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 249,
      "text": "[Kasus] Pasien dengan tuberkulosis paru sudah masuk bulan ke-3 terapi OAT dan mulai malas minum obat karena keluhan batuknya sudah hilang, merasa dirinya sembuh total. Perawat lalu memakai sesi konseling terstruktur untuk meluruskan pemahaman risiko resistensi obat dan menyusun target harian bareng pasien. Sistem dan helping method yang dominan dipakai adalah...",
      "options": [
        "Kompensasi lingkungan fisik tanpa komunikasi verbal sama sekali",
        "Wholly compensatory system lewat metode acting for the patient",
        "Dependent-care total dengan penghentian partisipasi pasien",
        "Partly compensatory system lewat pemasangan infus cairan harian",
        "Supportive-educative system lewat metode guiding, directing, dan teaching"
      ],
      "correct": 4,
      "answerText": "Supportive-educative system lewat metode guiding, directing, dan teaching",
      "explanation": "Pasien TB rawat jalan fisiknya kuat menelan obat sendiri—masalahnya ada pada keputusan dan pemahaman kesehatan. Perawat cukup memakai supportive-educative + metode guiding/directing & teaching.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 250,
      "text": "Kenapa Orem memandang *keseimbangan antara kesendirian (solitude) dan interaksi sosial* sebagai kebutuhan perawatan diri yang UNIVERSAL (sama wajibnya dengan udara dan air)?",
      "options": [
        "Karena interaksi sosial hanya dibutuhkan oleh pekerja kantoran di wilayah perkotaan",
        "Karena pasien yang sakit wajib diasingkan dari keluarga agar perawat mudah mencatat data",
        "Karena manusia butuh relasi sosial untuk dukungan sekaligus waktu menyendiri untuk refleksi, pengaturan emosi, dan pemulihan energi",
        "Karena kesendirian otomatis menyembuhkan seluruh infeksi bakteri tanpa antibiotik",
        "Karena kebutuhan tersebut hanya muncul sesaat sebelum pasien pulang dari RS"
      ],
      "correct": 2,
      "answerText": "Karena manusia butuh relasi sosial untuk dukungan sekaligus waktu menyendiri untuk refleksi, pengaturan emosi, dan pemulihan energi",
      "explanation": "Terlalu kesepian bikin stres/isolasi, tapi nggak punya privasi sama sekali di bangsal ramai juga bikin pasien kelelahan mental. Keduanya harus seimbang di semua usia dan budaya.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 251,
      "text": "[Kasus] Seorang perawat di klinik rawat jalan memetakan kesenjangan perawatan kaki pasien DM, menentukan tujuan bahwa dalam 2 minggu pasien bisa memeriksa telapak kaki pakai cermin, lalu mengevaluasi penurunan risiko luka setiap kontrol. Tahap yang menilai keberhasilan sistem keperawatan lewat turunnya defisit pasien itu merupakan bagian akhir dari...",
      "options": [
        "Fase orientasi awal sebelum kontrak terapeutik dibuat",
        "Integritas institusi tanpa keterlibatan pasien",
        "Penentuan stimulus residual masa lalu",
        "Case Management dan evaluasi dalam operasi praktik klinik Orem",
        "Pencegahan primer sebelum faktor risiko muncul"
      ],
      "correct": 3,
      "answerText": "Case Management dan evaluasi dalam operasi praktik klinik Orem",
      "explanation": "Evaluasi di Orem fokusnya satu: apakah Self-Care Deficit mengecil dan Self-Care Agency pasien meningkat? Proses pemantauan berkesinambungan itu masuk ke Case Management dalam 4 operasi kliniknya.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 252,
      "text": "Dalam model Orem, seorang pasien yang mengalami cedera tulang belakang baru dan butuh modifikasi kursi roda serta latihan kateterisasi mandiri di rumah menunjukkan keterkaitan antara...",
      "options": [
        "Penolakan lingkungan fisik rumah demi menjaga kebersihan bangsal RS",
        "Health deviation requisites dengan penyusunan rencana rehabilitasi pada partly compensatory menuju supportive-educative",
        "Dependent-care total seumur hidup walau fungsi tangan bagian atas masih normal",
        "Penggantian seluruh peran perawat oleh pihak asuransi kesehatan",
        "Universal requisites semata tanpa keterlibatan teknologi atau keterampilan baru"
      ],
      "correct": 1,
      "answerText": "Health deviation requisites dengan penyusunan rencana rehabilitasi pada partly compensatory menuju supportive-educative",
      "explanation": "Cedera saraf memunculkan health deviation requisite (kateterisasi & adaptasi kursi roda). Awalnya perawat/keluarga membantu (partly), lalu melatih sampai pasien menguasai teknisnya (supportive-educative).",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 253,
      "text": "Manakah di antara hal berikut yang PALING tepat disebut sebagai *Nursing Design* (Desain Keperawatan) dalam teori Orem?",
      "options": [
        "Desain arsitektur tata letak gedung rumah sakit dan warna cat ruang rawat anak",
        "Pembuatan brosur promosi rumah sakit untuk menarik pasien baru di media sosial",
        "Proses perawat merancang pembagian siapa mengerjakan apa (pasien, keluarga, atau perawat) dan memilih sistem serta helping methods yang paling cocok untuk menutup defisit spesifik",
        "Penyusunan jadwal piket jaga satpam dan bagian administrasi pendaftaran",
        "Penentuan tarif layanan kamar kelas I, II, dan III oleh manajemen RS"
      ],
      "correct": 2,
      "answerText": "Proses perawat merancang pembagian siapa mengerjakan apa (pasien, keluarga, atau perawat) dan memilih sistem serta helping methods yang paling cocok untuk menutup defisit spesifik",
      "explanation": "Nursing design di SCDNT bukan desain grafis bangunan! Itu rancangan operasional profesional perawat yang memetakan peran perawat vs peran pasien/keluarga demi mencapai target self-care yang realistis.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 254,
      "text": "[Kasus] Saat mewawancarai pasien baru gagal jantung di poliklinik, perawat memeriksa tingkat pendidikan, kebiasaan merokok, pekerjaan buruh bangunan, serta apakah tinggal bareng anak atau sendirian sebelum menentukan program edukasi. Langkah ini penting di teori Orem karena...",
      "options": [
        "Basic Conditioning Factors menentukan seberapa realistis intervensi edukasi dan besarnya self-care agency yang bisa diandalkan",
        "Orem melarang pemberian obat jantung jika pasien tidak tamat sekolah menengah",
        "Hal tersebut hanya dilakukan sebagai syarat laporan administrasi BPJS bulanan",
        "Data pekerjaan menentukan kelas ruangan VIP yang wajib dipilih pasien",
        "Faktor keluarga dianggap tidak pernah relevan dalam pemulihan gagal jantung"
      ],
      "correct": 0,
      "answerText": "Basic Conditioning Factors menentukan seberapa realistis intervensi edukasi dan besarnya self-care agency yang bisa diandalkan",
      "explanation": "Nggak mungkin kasih modul bacaan tebal ke pasien buta huruf atau jadwal olahraga siang ke buruh bangunan. Mengkaji 10 BCF bikin rencana perawatan diri benar-benar membumi.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 255,
      "text": "Kalau kita merangkum inti paling dasar dari kontribusi Dorothea E. Orem bagi profesi keperawatan modern, kalimat yang paling pas adalah...",
      "options": [
        "Kenyamanan batin pasien jauh lebih utama daripada keselamatan prosedur klinis",
        "Hubungan perawat dan pasien murni bersifat sosial persahabatan tanpa kontrak profesional",
        "Penyakit hanya bisa sembuh lewat manipulasi udara segar dan cahaya matahari tanpa edukasi pasien",
        "Perawat bertugas mengerjakan semua aktivitas harian pasien sejak hari masuk hingga bertahun-tahun setelah pulang",
        "Keperawatan hadir bukan untuk membuat pasien bergantung selamanya, melainkan menutup defisit perawatan diri sambil memulihkan dan mengoptimalkan agency pasien atau keluarganya"
      ],
      "correct": 4,
      "answerText": "Keperawatan hadir bukan untuk membuat pasien bergantung selamanya, melainkan menutup defisit perawatan diri sambil memulihkan dan mengoptimalkan agency pasien atau keluarganya",
      "explanation": "Roh SCDNT itu kemandirian bermartabat: intervensi keperawatan hadir hanya sebatas menutup gap (defisit), lalu mendorong agency pasien/keluarga kembali bertumbuh seoptimal mungkin.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    }
  ],
  "BAB 9": [
    {
      "id": 256,
      "text": "Waktu jadi perawat anak di rumah sakit, Sister Callista Roy sering kagum melihat sesuatu yang akhirnya memantik ide *Roy Adaptation Model (RAM)*. Apa yang bikin dia terpukau?",
      "options": [
        "Kemampuan anak memanipulasi dosis infus dan ventilator ruang ICU secara mandiri",
        "Keterampilan anak-anak menghitung diagram statistik Coxcomb di ruang perawatan",
        "Ketidakmampuan sistem tubuh anak merespons suhu ruangan tanpa selimut listrik",
        "Kebiasaan anak-anak menolak segala bentuk kehadiran orang tua saat dirawat inap",
        "Ketahanan (resiliency) luar biasa anak-anak dalam beradaptasi menghadapi perubahan fisik dan psikologis akibat sakit berat"
      ],
      "correct": 4,
      "answerText": "Ketahanan (resiliency) luar biasa anak-anak dalam beradaptasi menghadapi perubahan fisik dan psikologis akibat sakit berat",
      "explanation": "Di slide PPT TM 10 diceritakan langsung pengalaman awal Roy saat dinas di ruang anak: daya tahan & kemampuan adaptasi anak-anak di tengah perubahan drastis itu bikin dia penasaran meneliti konsep adaptasi manusia.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 257,
      "text": "Siapakah dosen pembimbing di UCLA tahun 1964 yang tantangannya memaksa Callista Roy merumuskan 'apa sih tujuan unik keperawatan itu?'",
      "options": [
        "Florence Nightingale",
        "Ida Jean Orlando",
        "Dorothy E. Johnson",
        "Virginia A. Henderson",
        "Hildegard E. Peplau"
      ],
      "correct": 2,
      "answerText": "Dorothy E. Johnson",
      "explanation": "Saat kuliah MSN di UCLA (1964), Dorothy E. Johnson menantang mahasiswanya mendefinisikan tujuan unik keperawatan. Dari tantangan itulah Callista Roy menyusun model adaptasi!",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 258,
      "text": "[Kasus] Pak Joko baru dua hari menjalani amputasi bawah lutut kanan akibat komplikasi DM. Saat ini luka operasinya agak merah dan bengkak, ia tampak murung memandangi selimut yang menutup kakinya, khawatir tidak bisa lagi menarik becak, tapi untung istrinya setia mendampingi menyeka keringatnya. Dalam langkah pertama proses keperawatan Roy, aspek murung karena perubahan bentuk kakinya dikaji pada mode...",
      "options": [
        "Subsistem Stabilizer Kelompok",
        "Mode Konsep Diri (Self-Concept Mode)",
        "Mode Fungsi Peran (Role Function Mode)",
        "Mode Fisiologis-Fisik (Physiologic-Physical Mode)",
        "Mode Interdependensi (Interdependence Mode)"
      ],
      "correct": 1,
      "answerText": "Mode Konsep Diri (Self-Concept Mode)",
      "explanation": "Jangan ketukar! Kemerahan luka = Fisiologis; nggak bisa narik becak = Fungsi Peran; istri setia mendampingi = Interdependensi; sedangkan perasaan murung atas citra tubuh kaki yang hilang masuk Mode Konsep Diri (physical self).",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 259,
      "text": "Ada tiga jenis stimulus yang jadi 'input' sistem adaptif di teori Roy (berakar dari psikofisika Harry Helson). Apa perbedaan **Stimulus Fokal**, **Kontekstual**, dan **Residual**?",
      "options": [
        "Fokal berasal dari luar negeri; Kontekstual berasal dari dokter jaga; Residual berasal dari apotek",
        "Fokal hanya muncul pada lansia; Kontekstual pada dewasa; Residual khusus bayi baru lahir",
        "Ketiganya merupakan nama tiga jenis obat penenang dalam protokol kedaruratan Roy",
        "Fokal adalah pemicu paling langsung yang dihadapi saat ini; Kontekstual adalah faktor penyerta yang ikut memengaruhi situasi; Residual adalah faktor laten seperti keyakinan atau pengalaman lalu yang pengaruhnya belum pasti",
        "Fokal selalu bersifat psikologis; Kontekstual selalu bersifat infeksi bakteri; Residual selalu berupa gaji pasien"
      ],
      "correct": 3,
      "answerText": "Fokal adalah pemicu paling langsung yang dihadapi saat ini; Kontekstual adalah faktor penyerta yang ikut memengaruhi situasi; Residual adalah faktor laten seperti keyakinan atau pengalaman lalu yang pengaruhnya belum pasti",
      "explanation": "Rumus gampangnya gini: Fokal = biang kerok utama detik ini (nyeri pascaop/banjir), Kontekstual = faktor penguat di sekitar (cuaca panas, kurang dukungan, utang), Residual = pengalaman masa lalu/trauma/keyakinan yang efeknya belum kelihatan pasti tapi perlu dicurigai.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 260,
      "text": "[Kasus] Saat melihat jarum suntik mau dimasukkan, denyut jantung mahasiswa tiba-tiba ngebut (112x/menit) dan telapak tangannya dingin berkeringat, padahal di kepalanya dia berusaha meyakinkan diri 'ini cuma sebentar buat kebaikan tubuhku'. Dua jalur koping yang lagi bekerja bareng di contoh itu adalah...",
      "options": [
        "Regulator (respons saraf-hormon/jantung ngebut & keringat) dan Cognator (persepsi & penilaian kognitif menenangkan diri)",
        "Acting for another (membantu pasien) dan Teaching (mengajari teknik suntik)",
        "Stabilizer (mengatur jam buka klinik) dan Innovator (membuat jarum suntik baru)",
        "Lines of resistance dan Flexible line of defense",
        "Relief (nyeri hilang) dan Transcendence (menemukan makna hidup)"
      ],
      "correct": 0,
      "answerText": "Regulator (respons saraf-hormon/jantung ngebut & keringat) dan Cognator (persepsi & penilaian kognitif menenangkan diri)",
      "explanation": "Jantung deg-degan dan keringat dingin jalan lewat sistem saraf-endokrin otomatis = Regulator. Sedangkan memaknai pengalaman dan mengatur emosi lewat pikiran sadar = Cognator.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 261,
      "text": "Selain membahas individu, Roy memperluas modelnya ke level kelompok/komunitas lewat dua mekanisme koping organisasi. Apa nama kedua subsistem koping kelompok itu?",
      "options": [
        "Orientation dan Exploitation",
        "Stabilizer dan Innovator",
        "Cognator dan Self-Care Agency",
        "Relief dan Dependent-Care",
        "Regulator dan Transcendence"
      ],
      "correct": 1,
      "answerText": "Stabilizer dan Innovator",
      "explanation": "Di slide PPT TM 10, pasangan Regulator–Cognator itu buat level individu, sedangkan pasangannya di level kelompok/komunitas adalah **Stabilizer** (menjaga struktur & rutinitas) dan **Innovator** (menciptakan strategi perubahan baru).",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 262,
      "text": "[Kasus] Banjir bandang merendam tiga dusun petani padi. Air bah yang merendam rumah jadi ancaman utama, ditambah sawah gagal panen, sumur tercemar lumpur, serta trauma warga atas banjir besar 15 tahun lalu yang bikin sebagian lansia panik nggak mau dievakuasi. Jika memakai kategori stimulus Roy pada komunitas dusun tersebut, yang masuk **Stimulus Kontekstual** adalah...",
      "options": [
        "Prosedur triase warna merah-kuning di posko pengungsian bencana",
        "Struktur organisasi BNPB di tingkat ibu kota negara",
        "Trauma masa lalu banjir 15 tahun lalu yang efeknya bervariasi dan belum terukur jelas pada tiap warga",
        "Kehilangan tanaman padi yang gagal panen, tercemarnya air sumur, dan putusnya akses jalan menuju puskesmas",
        "Air bah banjir bandang yang saat ini langsung menerjang pemukiman warga"
      ],
      "correct": 3,
      "answerText": "Kehilangan tanaman padi yang gagal panen, tercemarnya air sumur, dan putusnya akses jalan menuju puskesmas",
      "explanation": "Air banjirnya sendiri yang langsung dihadapi detik ini = Fokal. Gagal panen, sumur kotor, akses terputus yang memperberat situasi = Kontekstual. Trauma banjir 15 tahun silam yang pengaruhnya samar per orang = Residual.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 263,
      "text": "Roy membagi kondisi **Tingkat Adaptasi (Adaptation Levels)** sistem manusia ke dalam tiga level. Pasangan yang tepat adalah...",
      "options": [
        "Integrated, Compensatory, dan Compromised",
        "Orientasi, Identifikasi, dan Resolusi",
        "Primer, Sekunder, dan Tersier",
        "Kompensasi Total, Parsial, dan Suportif-Edukasi",
        "Relief, Ease, dan Transcendence"
      ],
      "correct": 0,
      "answerText": "Integrated, Compensatory, dan Compromised",
      "explanation": "Jangan ketukar antar-tokoh! Integrated–Compensatory–Compromised itu 3 Level Adaptasi di Callista Roy. Primer-Sekunder-Tersier itu Neuman; Orientasi-Identifikasi-Resolusi itu Peplau; Relief-Ease-Transcendence itu Kolcaba.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 264,
      "text": "[Kasus] Seorang pasien asma bronkial sedang mengalami serangan sesak napas berat, saturasi turun ke 89%, dan penggunaan otot bantu napas aktif habis-habisan namun tubuhnya mulai kelelahan sehingga berisiko gagal napas. Level adaptasi pasien detik ini menurut kategorisasi Roy berada pada tahap...",
      "options": [
        "Integrated level karena proses pernapasan dan pertukaran gas masih berjalan harmonis tanpa hambatan",
        "Cosmic unity level yang menandakan pasien tidak butuh oksigen tambahan",
        "Veritivity level karena pasien tetap beriman di tengah sesak napas berat",
        "Supportive-educative level karena pasien dapat diajari senam asma saat saturasi 89%",
        "Compromised level karena mekanisme kompensasi tidak lagi memadai untuk mempertahankan keutuhan fungsi tubuh"
      ],
      "correct": 4,
      "answerText": "Compromised level karena mekanisme kompensasi tidak lagi memadai untuk mempertahankan keutuhan fungsi tubuh",
      "explanation": "Di tiga Adaptation Levels Roy: Integrated = semua sistem selaras; Compensatory = koping lagi berjuang keras melawan tantangan (masih ketutup); Compromised = kompensasi jebol/nggak memadai sehingga mengancam kehidupan/keutuhan (saturasi drop + otot napas capek).",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 265,
      "text": "Salah satu konsep filosofis paling khas di teori Callista Roy yang jarang ada di teori lain adalah **Veritivity**. Apa sih arti *Veritivity* menurut Roy?",
      "options": [
        "Metode statistik untuk menguji validitas kuesioner nyeri pascaoperasi ortopedi",
        "Teknik verifikasi identitas pasien telehealth sebelum menyalakan kamera video",
        "Keyakinan pada prinsip sifat manusia yang punya tujuan keberadaan bersama, keterhubungan antarmanusia, nilai kreativitas, dan kebaikan bersama (common good)",
        "Ketergantungan penuh pasien tidak sadar kepada tindakan teknis perawat IGD",
        "Keadaan ketika tubuh manusia bebas 100% dari segala mikroorganisme patogen"
      ],
      "correct": 2,
      "answerText": "Keyakinan pada prinsip sifat manusia yang punya tujuan keberadaan bersama, keterhubungan antarmanusia, nilai kreativitas, dan kebaikan bersama (common good)",
      "explanation": "Veritivity = kata ciptaan Roy dari bahasa Latin *veritas*! Intinya manusia hidup bukan kebetulan acak, tapi punya tujuan (purposefulness), makna bersama, nilai, dan tanggung jawab terhadap common good.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 266,
      "text": "Bagaimana definisi **Kesehatan** dalam metaparadigma *Roy Adaptation Model* yang bikin pendekatan ini tetap relevan bahkan untuk pasien penyakit kronis atau paliatif?",
      "options": [
        "Kesehatan hanya diukur dari tingkat pendapatan keluarga dan kualitas tempat tidur RS",
        "Orang yang menyandang diabetes atau gagal ginjal otomatis dinyatakan tidak mungkin sehat menurut Roy",
        "Kesehatan hanya dicapai apabila nilai laboratorium pasien kembali normal seperti remaja usia 18 tahun",
        "Kesehatan adalah status dan proses menjadi manusia yang terintegrasi dan utuh (being and becoming integrated and whole), bukan sekadar bebas dari diagnosis penyakit",
        "Kesehatan identik dengan bebas total dari segala bentuk stimulus kontekstual dan fokal"
      ],
      "correct": 3,
      "answerText": "Kesehatan adalah status dan proses menjadi manusia yang terintegrasi dan utuh (being and becoming integrated and whole), bukan sekadar bebas dari diagnosis penyakit",
      "explanation": "Definisi kesehatan Roy inklusif banget: *being and becoming integrated and whole*! Jadi pasien kanker kronis atau pasien menjelang ajal pun bisa dibilang 'sehat' selama proses adaptasinya utuh dan bermartabat.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 267,
      "text": "[Kasus] Di sebuah desa, angka DB melonjak saat musim hujan. Mahasiswa keperawatan melihat bahwa jadwal kerja bakti yang kaku di balai desa dipegang oleh tokoh sepuh RT (*stabilizer*), sedangkan kelompok karang taruna mengusulkan gerakan pemantauan jentik pakai grup WhatsApp warga (*innovator*). Pada konteks komunitas menurut RAM, ketidaksinkronan antara dua unsur itu berarti...",
      "options": [
        "Mode fungsi peran primer individu otomatis berubah menjadi peran tersier",
        "Proses koping kelompok (stabilizer vs innovator) belum selaras untuk menghasilkan adaptasi komunitas yang efektif melawan wabah",
        "Peran perawat komunitas adalah membubarkan seluruh kelompok karang taruna desa",
        "Individu di desa tidak memiliki mekanisme regulator fisiologis untuk melawan virus dengue",
        "Wabah DBD merupakan stimulus residual yang tidak dapat diintervensi dengan pencegahan"
      ],
      "correct": 1,
      "answerText": "Proses koping kelompok (stabilizer vs innovator) belum selaras untuk menghasilkan adaptasi komunitas yang efektif melawan wabah",
      "explanation": "Stabilizer (jaga keteraturan & tradisi warga) harus jalan bareng Innovator (ide segar WhatsApp jentik). Kalau tabrakan dan nggak ketemu titik tengah, adaptasi kelompoknya macet!",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 268,
      "text": "Enam langkah **Proses Keperawatan Roy** punya urutan yang unik dibanding proses keperawatan umum (ADPIE) karena pengkajiannya dipecah jadi dua tahap wajib. Kedua tahap pengkajian itu berurutan adalah...",
      "options": [
        "Pengkajian Budaya Organisasi → lalu Pembagian Tugas Keluarga",
        "Pengkajian Biaya Perawatan → lalu Pengkajian Diagnosis Medis Dokter",
        "Pengkajian Perilaku (Behavior) di 4 mode → lalu Pengkajian Stimulus (Fokal, Kontekstual, Residual)",
        "Pengkajian Stimulus Residual dulu → lalu langsung Evaluasi tanpa Intervensi",
        "Pengkajian Obat Farmasi → lalu Penetapan Tujuan Keperawatan"
      ],
      "correct": 2,
      "answerText": "Pengkajian Perilaku (Behavior) di 4 mode → lalu Pengkajian Stimulus (Fokal, Kontekstual, Residual)",
      "explanation": "Jangan kebalik urutan pengkajian Roy! Langkah 1 selalu cek **Perilaku** dulu di keempat mode (mana yang adaptif, mana yang tidak efektif), baru Langkah 2 menelusuri **Stimulus** (fokal/kontekstual/residual) yang memicu perilaku itu.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 269,
      "text": "[Kasus] Ibu Siti (49 th) penderita kanker payudara sering menolak bertemu tetangganya dan merasa canggung datang arisan karena rambutnya rontok akibat kemoterapi, padahal keluarganya di rumah sangat mendukungnya. Mode adaptasi manakah yang saat ini menunjukkan perilaku *tidak efektif*?",
      "options": [
        "Mode Konsep Diri (perasaan malu/penarikan diri akibat citra tubuh) dan Mode Fungsi Peran sosialnya di masyarakat",
        "Mode Fisiologis saja karena rambut rontok tidak memengaruhi emosi maupun interaksi arisan",
        "Subsistem Stabilizer rumah sakit karena jadwal kemoterapi selalu tepat waktu",
        "Mode Interdependensi keluarga karena suaminya tidak mau membelikan obat kemoterapi",
        "Tidak ada perilaku tidak efektif karena menghindari arisan menandakan pasien istirahat"
      ],
      "correct": 0,
      "answerText": "Mode Konsep Diri (perasaan malu/penarikan diri akibat citra tubuh) dan Mode Fungsi Peran sosialnya di masyarakat",
      "explanation": "Dukungan keluarganya oke (interdependensi internal aman), tapi citra tubuh rambut rontok (konsep diri) bikin Ibu Siti mundur dari peran sosial tetangga/arisan (fungsi peran sekunder/tersier). Perawat bantu pakai konseling koping cognator atau opsi penutup kepala yang bikin nyaman.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 270,
      "text": "Organisasi ilmiah resmi yang didirikan Roy tahun 1989 (sebelum berganti nama pada 2001) dan sudah merangkum 163 studi pengujian 265 proposisi dengan dukungan empiris ~82% adalah...",
      "options": [
        "ANA (American Nurses Association) cabang Boston",
        "NDCG (Nursing Development Conference Group)",
        "Comfort Theory Global Research Consortium",
        "NANDA-International Adaptation Task Force",
        "BBARNS (Boston-Based Adaptation Research in Nursing Society) yang kini menjadi RAA (Roy Adaptation Association)"
      ],
      "correct": 4,
      "answerText": "BBARNS (Boston-Based Adaptation Research in Nursing Society) yang kini menjadi RAA (Roy Adaptation Association)",
      "explanation": "Catatan slide PPT TM 10: BBARNS (1989) -> Roy Adaptation Association / RAA (2001), punya jejak pengujian 163 studi & 265 proposisi (82% terdukung).",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 271,
      "text": "Selain dari Harry Helson dan Dorothy Johnson, siapa tokoh penggagas *General Systems Theory (GST)* yang dikutip Roy sebagai sumber konsep manusia sebagai sistem terbuka?",
      "options": [
        "Anatol Rapoport (bersama teori sistem umum)",
        "Sigmund Freud (teori psikodinamika bawah sadar)",
        "Ida Jean Orlando (teori proses keperawatan refleksif)",
        "Abraham Maslow (teori kebutuhan dasar lima tingkat)",
        "Nola J. Pender (teori nilai harapan)"
      ],
      "correct": 0,
      "answerText": "Anatol Rapoport (bersama teori sistem umum)",
      "explanation": "Di slide sumber teoretis TM 10 tertulis tegas dua nama utama: **Harry Helson** (Adaptation Level Theory / Psychophysics) dan **Anatol Rapoport** (General System Theory), plus teori stres-koping (Selye, Lazarus, Mechanic) dan Dorothy Johnson.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 272,
      "text": "[Kasus] Seorang pria usia 38 tahun dirawat dengan diabetes baru dan harus menyuntik insulin harian. Di minggu pertama ia marah, menolak baca jadwal suntik, tapi minggu kedua ia mau mendiskusikan efek samping dan cara penyimpanan insulin sambil bertanya kapan boleh kembali bekerja sebagai sopir truk. Perubahan perilaku di minggu kedua mencerminkan penguatan pada subsistem...",
      "options": [
        "Compromised adaptation level karena pasien mulai memikirkan pekerjaannya lagi",
        "Dependent-care total yang mengambil alih kewenangan mengemudi",
        "Regulator saja tanpa melibatkan kemampuan berpikir maupun pengambilan keputusan",
        "Stimulus residual yang menghilangkan seluruh efek hormon insulin",
        "Cognator melalui proses pembelajaran, persepsi realistis, dan penilaian masalah baru"
      ],
      "correct": 4,
      "answerText": "Cognator melalui proses pembelajaran, persepsi realistis, dan penilaian masalah baru",
      "explanation": "Kemampuan mengelola emosi marah, menyerap informasi dosis, dan merencanakan kapan balik nyupir truk itu kerja nyata jalur **Cognator** (persepsi, learning, judgment, emotion).",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 273,
      "text": "Dalam asumsi ilmiah Roy Adaptation Model, terdapat empat prinsip inti mulai dari *Self-Organization*, kesadaran dan makna, berpikir dan merasa, hingga *Cosmic Unity*. Apa arti **Cosmic Unity**?",
      "options": [
        "Kewajiban perawat mempelajari ilmu astronomi sebelum memeriksa tanda vital pasien",
        "Pemisahan tegas antara tubuh fisik manusia dengan ekosistem lingkungan sekitarnya",
        "Protokol sterilisasi alat bedah menggunakan sinar ultraviolet dari luar angkasa",
        "Keyakinan bahwa manusia dan bumi/semesta memiliki pola keterhubungan yang saling terkait dalam kesatuan yang bermakna",
        "Penolakan seluruh faktor lingkungan fisik rumah sakit demi mengutamakan obat farmasi"
      ],
      "correct": 3,
      "answerText": "Keyakinan bahwa manusia dan bumi/semesta memiliki pola keterhubungan yang saling terkait dalam kesatuan yang bermakna",
      "explanation": "Cosmic Unity di RAM menekankan bahwa manusia bukan sistem terpisah yang mengambang sendiri, melainkan terhubung dalam kesatuan ekosistem dengan sesama dan bumi—sejalan banget sama isu *planetary health*!",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 274,
      "text": "[Kasus] Pasien lansia pasca-operasi tulang panggul kelihatan gelisah di ruang rawat, tekanan darah naik jadi 160/95 mmHg, dan berulang kali memanggil perawat minta ditemani anaknya yang masih di perjalanan dari luar kota. Stimulus fokal dan intervensi paling langsung ala Roy pada malam itu adalah...",
      "options": [
        "Memberikan obat tidur dosis tinggi agar pasien tidak bisa memanggil perawat sepanjang malam",
        "Mengabaikan kenaikan tekanan darah karena dianggap faktor residual usia tua",
        "Memfasilitasi video call singkat dengan anaknya dan mengelola nyeri/kecemasan untuk menurunkan stimulus fokal kesepian & nyeri serta menenangkan sistem regulator-cognator",
        "Meminta pasien menandatangani surat penolakan perawatan karena terlalu sering memanggil",
        "Menunda seluruh pengkajian mode adaptasi sampai anak pasien tiba esok siang di rumah sakit"
      ],
      "correct": 2,
      "answerText": "Memfasilitasi video call singkat dengan anaknya dan mengelola nyeri/kecemasan untuk menurunkan stimulus fokal kesepian & nyeri serta menenangkan sistem regulator-cognator",
      "explanation": "Intervensi Roy bekerja lewat dua jalur: ubah stimulus (nyeri & terpisah dari anak lewat video call) atau perkuat koping (cognator tenang → tekanan darah regulator ikut turun). Obat tidur dosis tinggi malah melanggar keselamatan!",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 275,
      "text": "Manakah di antara kategori berikut yang masuk ke dalam **5 Kebutuhan Dasar Mode Fisiologis-Fisik** menurut penjabaran Roy Adaptation Model?",
      "options": [
        "Hubungan kasih dengan pasangan, dukungan komunitas tani, dan akses BPJS",
        "Oksigenasi, nutrisi, eliminasi, aktivitas & istirahat, serta proteksi",
        "Peran primer sebagai orang dewasa, peran sekunder ayah, dan peran tersier ketua RT",
        "Citra tubuh, ideal diri, nilai moral, kesadaran diri, dan spiritualitas",
        "Sensasi, cairan-elektrolit, fungsi neurologis, dan endokrin saja (tanpa oksigenasi)"
      ],
      "correct": 1,
      "answerText": "Oksigenasi, nutrisi, eliminasi, aktivitas & istirahat, serta proteksi",
      "explanation": "Mode fisiologis Roy punya **5 kebutuhan dasar** (Oksigenasi, Nutrisi, Eliminasi, Aktivitas & Istirahat, Proteksi) ditambah **4 proses kompleks regulasi** (Indera/Sensasi, Cairan-Elektrolit & Asam-Basa, Fungsi Neurologis, Fungsi Endokrin).",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 276,
      "text": "Kurikulum pendidikan keperawatan berbasis Roy Adaptation Model sudah dipakai terus-menerus sejak 1970 di almamater tempat Roy mengawali ide besarnya dan telah mendidik lebih dari 100.000 mahasiswa. Kampus tersebut adalah...",
      "options": [
        "Michigan State University (MSU)",
        "Providence Hospital School of Nursing (Detroit)",
        "Mount Saint Mary’s College (Los Angeles)",
        "Rutgers University (New Jersey)",
        "Frances Payne Bolton School of Nursing (CWRU)"
      ],
      "correct": 2,
      "answerText": "Mount Saint Mary’s College (Los Angeles)",
      "explanation": "Ingat jejak akademik Roy: BA/BS & Ketua Jurusan di Mount Saint Mary’s College (kurikulum RAM jalan sejak 1970), MSN/MA/PhD di UCLA, dan Profesor/Teoritikus di Boston College sejak 1987!",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 277,
      "text": "[Kasus] Dua orang petani sama-sama kehilangan separuh sawahnya akibat hama wereng. Petani A langsung depresi berat, susah tidur, dan bertengkar dengan istrinya; Petani B mengajak kelompok tani mengecek sumber air dan mengajukan bantuan bibit tahan hama ke penyuluh. Mengapa respons dua orang terhadap pemicu yang sama bisa beda menurut RAM?",
      "options": [
        "Karena efek stimulus fokal bergantung pada kombinasi stimulus kontekstual, residual, tingkat adaptasi, serta ketangguhan subsistem regulator dan cognator masing-masing individu",
        "Karena Petani B tidak mengalami perubahan mode fungsi peran sama sekali",
        "Karena teori Roy menyatakan hanya petani yang berpendidikan tinggi yang punya mode interdependensi",
        "Karena respons manusia di depan bencana bersifat seragam dan tidak bisa diprediksi",
        "Karena hama wereng bukanlah stressor lingkungan melainkan stimulus internal fisiologis"
      ],
      "correct": 0,
      "answerText": "Karena efek stimulus fokal bergantung pada kombinasi stimulus kontekstual, residual, tingkat adaptasi, serta ketangguhan subsistem regulator dan cognator masing-masing individu",
      "explanation": "Ini pelajaran penting di buku BAB 9: dua orang dengan stimulus fokal sama belum tentu reaksinya sama! Kontekstual (cadangan uang, dukungan istri), residual, dan kapasitas cognator membuat hasil adaptasinya bisa adaptif (Petani B) atau tidak efektif (Petani A).",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 278,
      "text": "Dalam model adaptasi Roy, aspek *Self-Concept Mode* dibagi lagi menjadi dua sub-komponen utama pada level individu, yaitu...",
      "options": [
        "Regulator fisik dan Stabilizer sosial masyarakat desa",
        "Memberi dukungan finansial dan Menerima kasih sayang keluarga",
        "Fokal internal dan Kontekstual eksternal",
        "Peran primer usia dan Peran tersier hobi sukarela",
        "Physical self (sensasi tubuh & citra tubuh) dan Personal self (konsistensi diri, ideal diri, dan diri moral-etik-spiritual)"
      ],
      "correct": 4,
      "answerText": "Physical self (sensasi tubuh & citra tubuh) dan Personal self (konsistensi diri, ideal diri, dan diri moral-etik-spiritual)",
      "explanation": "Pada mode Konsep Diri individu: *Physical self* ngurusin body sensation & body image (citra tubuh), sedangkan *Personal self* ngurusin self-consistency, self-ideal, serta moral-ethical-spiritual self.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 279,
      "text": "[Kasus] Seorang ayah berusia 42 tahun sebelumnya sehat dan jadi pencari nafkah tunggal keluarga sekaligus ketua karang taruna desa. Setelah stroke ringan ia harus istirahat kerja 3 bulan. Dalam klasifikasi *Mode Fungsi Peran (Role Function)* Roy, posisi sebagai pria dewasa 42 tahun, pencari nafkah ayah keluarga, dan ketua karang taruna berturut-turut mencerminkan...",
      "options": [
        "Peran Tersier untuk ketiga jabatan sekaligus karena pasien sedang sakit",
        "Peran Primer (usia/tahap perkembangan pria dewasa), Peran Sekunder (ayah/pencari nafkah keluarga), dan Peran Tersier (ketua karang taruna)",
        "Peran Sekunder, Peran Tersier, dan Stimulus Residual",
        "Mode Fisiologis, Mode Interdependensi, dan Mode Konsep Diri",
        "Subsistem Regulator, Cognator, dan Stabilizer"
      ],
      "correct": 1,
      "answerText": "Peran Primer (usia/tahap perkembangan pria dewasa), Peran Sekunder (ayah/pencari nafkah keluarga), dan Peran Tersier (ketua karang taruna)",
      "explanation": "Klasifikasi peran di RAM mantap buat bahan ujian: Primer = ditentukan usia, gender, tahap perkembangan (pria dewasa); Sekunder = tugas yang melekat sebagai komitmen permanen/jangka panjang (ayah, perawat, suami); Tersier = pilihan sementara/sukarela (ketua karang taruna, anggota klub).",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 280,
      "text": "Pada kelompok/komunitas, padanan dari *Mode Konsep Diri* (individu) menurut revisi terbaru Roy Adaptation Model disebut...",
      "options": [
        "Mode Integritas Institusi (Institutional Integrity Mode)",
        "Mode Keseimbangan Kenyamanan Sosial",
        "Mode Stabilizer Fisiologis",
        "Mode Identitas Kelompok (Group Identity Mode)",
        "Mode Transcendence Komunitas"
      ],
      "correct": 3,
      "answerText": "Mode Identitas Kelompok (Group Identity Mode)",
      "explanation": "Pasangan 4 Mode di RAM individu vs kelompok: Fisiologis ↔ Fisik; Konsep Diri ↔ Identitas Kelompok (Group Identity); Fungsi Peran ↔ Fungsi Peran Kelompok; Interdependensi ↔ Interdependensi Kelompok.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 281,
      "text": "[Kasus] Setelah intervensi memanipulasi stimulus nyeri dan melatih relaksasi cognator pada pasien pasca-operasi hernia, pasien masih saja gelisah saat diajak bicara dan tensinya tetap 150/90 mmHg. Apa langkah yang WAJIB dilakukan perawat menurut sifat siklik proses keperawatan Roy?",
      "options": [
        "Mengubah teori rujukan dari Roy ke teori Florence Nightingale di tengah jam evaluasi",
        "Meminta pasien keluar dari rumah sakit tanpa rencana tindak lanjut apa pun",
        "Menghentikan semua terapi karena perilaku adaptif harus selalu muncul dalam 30 menit",
        "Menganggap pasien tidak kooperatif dan langsung menutup dokumentasi keperawatan selamanya",
        "Mengevaluasi ulang apakah tujuan adaptasi belum tercapai lalu kembali mengkaji perilaku serta menelusuri apakah ada stimulus kontekstual atau residual yang terlewat"
      ],
      "correct": 4,
      "answerText": "Mengevaluasi ulang apakah tujuan adaptasi belum tercapai lalu kembali mengkaji perilaku serta menelusuri apakah ada stimulus kontekstual atau residual yang terlewat",
      "explanation": "Proses Roy nggak kaku satu arah (linear), tapi **siklik**: pas evaluasi ketahuan perilaku masih belum adaptif, mundur lagi cek stimulus mana yang kelewat (misal cemas biaya RS atau ketakutan sisa operasi masa lalu).",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 282,
      "text": "Salah satu kritik metodologis yang sering diarahkan pada *Roy Adaptation Model* di buku ajar BAB 9 dan langkah solusinya adalah...",
      "options": [
        "RAM hanya cocok untuk rumah sakit swasta berbayar mahal di Eropa",
        "Model Roy melarang perawat menggunakan data wawancara keluarga dalam pengkajian",
        "Konsep dan langkah pengkajian RAM cukup kompleks dan berisiko memakan waktu terlalu panjang sehingga pengguna butuh pelatihan fokus pada stimulus yang paling bermakna",
        "Teori Roy belum pernah diuji pada penelitian keperawatan anak maupun komunitas",
        "RAM terlalu pendek dan tidak membahas sama sekali aspek biologis tubuh manusia"
      ],
      "correct": 2,
      "answerText": "Konsep dan langkah pengkajian RAM cukup kompleks dan berisiko memakan waktu terlalu panjang sehingga pengguna butuh pelatihan fokus pada stimulus yang paling bermakna",
      "explanation": "Kelebihan RAM (komprehensif mengaitkan 4 mode & 3 stimulus) sekaligus jadi tantangannya: pengkajian bisa melebar kepanjangan kalau perawat nggak terlatih memfilter perilaku/stimulus prioritas!",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 283,
      "text": "[Kasus] Seorang lansia 72 tahun yang dirawat di panti wreda terlihat menolak ikut senam pagi dan selalu menyendiri di pojok taman. Setelah dikaji, bukan otot kakinya yang sakit, melainkan ia merasa 'tidak dianggap berguna lagi sejak dititipkan anak' dan tidak akrab dengan sesama penghuni baru. Menurut RAM, intervensi paling tepat untuk memulihkan keutuhan adaptasinya harus menyasar...",
      "options": [
        "Kompensasi total Orem dengan melarang lansia berjalan ke taman sendirian",
        "Mode Konsep Diri (memvalidasi nilai keberhargaan diri) dan Mode Interdependensi (membangun rasa memiliki dan koneksi sosial di panti)",
        "Mode Fungsi Peran tersier dengan menunjuknya sebagai kepala panti wreda keesokan harinya",
        "Pencegahan primer Neuman dengan menutup taman panti agar lansia tidak menyendiri",
        "Mode Fisiologis saja dengan memberi vitamin otot tanpa mengajak berbicara"
      ],
      "correct": 1,
      "answerText": "Mode Konsep Diri (memvalidasi nilai keberhargaan diri) dan Mode Interdependensi (membangun rasa memiliki dan koneksi sosial di panti)",
      "explanation": "Datanya jelas: otot aman, akarnya ada di perasaan 'nggak berguna' (konsep diri) + nggak punya koneksi pertemanan (interdependensi). Intervensinya harus nyentuh dua mode itu, bukan cuma nyuntik vitamin!",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 284,
      "text": "Manakah penghargaan bergengsi yang diterima Sister Callista Roy atas kiprah luar biasa seumur hidupnya di dunia teori keperawatan pada tahun 2007?",
      "options": [
        "Nobel Prize for Preventive Epidemiology and Military Sanitation",
        "Linda Richards Award dari National League for Nursing (1991)",
        "Distinguished Contributions to Health Promotion Award dari APA",
        "Living Legend Award dari American Academy of Nursing (AAN)",
        "Founder of Modern Comfort Scale Award dari CWRU"
      ],
      "correct": 3,
      "answerText": "Living Legend Award dari American Academy of Nursing (AAN)",
      "explanation": "Roy dinobatkan sebagai *Living Legend* oleh AAN tahun **2007**, dan sebelumnya meraih **Martha E. Rogers Award (1991)** serta *AJN Book of the Year* untuk *Essentials of the Roy Adaptation Model*.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 285,
      "text": "[Kasus] Seorang mahasiswa keperawatan sedang menyusun *goal setting* (Langkah 4 Proses Roy) untuk pasien PPOK yang mengalami sesak napas ringan saat berjalan 10 meter. Rumusan tujuan yang paling tepat sesuai kriteria RAM adalah...",
      "options": [
        "Dalam 3 hari perawatan, pasien mampu berjalan 25 meter menuju kamar mandi dengan teknik pernapasan bibir mencucu tanpa peningkatan RR > 24x/menit atau kelelahan berat",
        "Perawat harus membersihkan seluruh debu rumah pasien di desa sebelum jam pulang besok pagi",
        "Perawat memahami enam langkah proses keperawatan Roy Adaptation Model dengan baik",
        "Pasien berjanji berhenti memiliki faktor keturunan penyakit paru dalam waktu satu minggu",
        "Tekanan darah pasien dan seluruh anggota keluarganya normal tanpa perlu minum obat"
      ],
      "correct": 0,
      "answerText": "Dalam 3 hari perawatan, pasien mampu berjalan 25 meter menuju kamar mandi dengan teknik pernapasan bibir mencucu tanpa peningkatan RR > 24x/menit atau kelelahan berat",
      "explanation": "Tujuan (Goal) di Roy harus berfokus pada **perubahan perilaku adaptif pasien** yang spesifik, terukur, realistis, dan terikat waktu—bukan perilaku perawat atau janji mustahil meniadakan genetik!",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 286,
      "text": "Dalam pengkajian *Mode Interdependensi* di teori Roy, apa kesalahan paling sering dilakukan perawat pemula saat mengevaluasi dukungan keluarga?",
      "options": [
        "Menanyakan siapa yang membiayai pengobatan pasien selama berada di ICU",
        "Hanya menghitung jumlah anggota keluarga yang datang menjenguk tanpa menilai kualitas, rasa aman, dan kesesuaian dukungan bagi pasien",
        "Mencatat status pernikahan dan jumlah anak pada lembar pengkajian awal",
        "Menilai keseimbangan antara memberi dan menerima kasih sayang pada lansia",
        "Memperbolehkan anggota keluarga ikut mendengarkan edukasi perawatan luka"
      ],
      "correct": 1,
      "answerText": "Hanya menghitung jumlah anggota keluarga yang datang menjenguk tanpa menilai kualitas, rasa aman, dan kesesuaian dukungan bagi pasien",
      "explanation": "Buku BAB 9 mengingatkan hal penting: di mode interdependensi, yang diukur bukan sekadar 'ramai nggak yang jenguk', tapi apakah dukungan itu beneran memberi rasa aman, dihargai, dan akses sumber daya (ada juga orang yang malah tertekan saat dikerubungi keluarga!).",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 287,
      "text": "[Kasus] Seorang ibu hamil trimester II pekerja pabrik garmen mengalami edema tungkai, sering pusing berdiri lama 8 jam/hari, dan tetap kerja lembur takut dipotong kontrak, walau suaminya sudah menyuruh kurangi lembur. Dalam pengkajian stimulus Roy, tuntutan aturan kontrak kerja lembur pabrik tersebut termasuk...",
      "options": [
        "Stimulus Fokal utama yang langsung menyebabkan kontraksi persalinan prematur",
        "Mekanisme Regulator hormonal yang melindungi pembuluh darah kaki ibu hamil",
        "Perilaku Adaptif pada mode fungsi peran sekunder sebagai ibu rumah tangga",
        "Stimulus Kontekstual eksternal yang memperberat kelelahan fisik dan membatasi istirahat pasien",
        "Intervensi Cognator yang sukses menstabilkan kondisi edema kaki"
      ],
      "correct": 3,
      "answerText": "Stimulus Kontekstual eksternal yang memperberat kelelahan fisik dan membatasi istirahat pasien",
      "explanation": "Pemicu langsung edemanya berdiri lama 8 jam + perubahan hamil (fokal), sementara aturan takut dipotong kontrak & jam lembur pabrik jadi faktor penyerta kuat yang membebani = Stimulus Kontekstual.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 288,
      "text": "Selain UCLA dan Boston College, pengalaman pelatihan posdoktoral Callista Roy (1983–1985) yang makin mempertajam pemahaman jalur *Regulator* saraf-otak dalam model adaptasinya berlangsung di...",
      "options": [
        "Robert Wood Johnson Postdoctoral Fellow dalam bidang Neuroscience Nursing di UCSF",
        "Program PhD Psikologi Pendidikan di Northwestern University",
        "Pelatihan Kebidanan Lapangan di Kaiserswerth, Jerman",
        "Program Penelitian Kenyamanan Paliatif di University of Akron",
        "Magister Keperawatan Jiwa bersama Sullivan di Teachers College Columbia"
      ],
      "correct": 0,
      "answerText": "Robert Wood Johnson Postdoctoral Fellow dalam bidang Neuroscience Nursing di UCSF",
      "explanation": "PPT TM 10 mencatat posdoktoral Robert Wood Johnson di *neuroscience nursing* di **UCSF (1983–1985)**! Itu yang ngejelasin kenapa tulisan Roy matang banget ngebahas proses saraf, kognisi, & otak di *regulator-cognator*.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 289,
      "text": "[Kasus] Saat melakukan pengkajian di desa endemis leptospirosis, perawat mengamati kelompok peternak sapi terbiasa berjalan tanpa alas kaki di kandang becek karena percaya kulit kaki yang tebal sudah kebal sejak kakek-neneknya dulu. Kepercayaan turun-temurun yang pengaruhnya mendasari perilaku berisiko tersebut dalam sistem Roy bisa dikaji sebagai...",
      "options": [
        "Stimulus Fokal berupa gigitan bakteri leptospira saat pasien sedang tidur di rumah",
        "Respons Adaptif mode fisiologis proteksi kulit kaki yang tidak butuh alas kaki",
        "Level Adaptasi Integrated yang menjamin peternak bebas dari risiko infeksi",
        "Mekanisme Innovator yang sukses memperbarui protokol kesehatan kandang sapi",
        "Stimulus Residual/Kontekstual berupa keyakinan budaya yang memengaruhi penilaian kognitif (cognator) terhadap bahaya lingkungan"
      ],
      "correct": 4,
      "answerText": "Stimulus Residual/Kontekstual berupa keyakinan budaya yang memengaruhi penilaian kognitif (cognator) terhadap bahaya lingkungan",
      "explanation": "Keyakinan turun-temurun masa lalu yang sulit diukur langsung porsinya tapi jelas ikut menggerakkan keputusan = **Stimulus Residual** (atau jadi kontekstual setelah terbukti pengaruhnya).",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 290,
      "text": "Pada langkah kelima proses keperawatan Roy (Intervensi), dua jalur strategis yang bisa dipilih perawat untuk membantu pasien keluar dari perilaku tidak efektif adalah...",
      "options": [
        "Menghapus tahap evaluasi supaya perilaku awal dianggap langsung adaptif",
        "Menyalahkan cognator pasien atau membatasi informasi penyakit demi ketenangan sementara",
        "Memanipulasi stimulus (mengurangi/mengubah/menyingkirkan stimulus fokal & kontekstual) atau memperkuat proses koping (regulator dan cognator)",
        "Menambah dosis stimulus residual atau menghentikan fungsi mode interdependensi",
        "Mengubah diagnosis medis dokter atau memindahkan pasien ke panti sosial"
      ],
      "correct": 2,
      "answerText": "Memanipulasi stimulus (mengurangi/mengubah/menyingkirkan stimulus fokal & kontekstual) atau memperkuat proses koping (regulator dan cognator)",
      "explanation": "Inti intervensi RAM simpel tapi tajam: ubah stimulus penyebabnya (fokus pada fokal/kontekstual yang bisa dimodifikasi) ATAU perkuat subsistem koping pasiennya (regulator-cognator)!",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 291,
      "text": "[Kasus] Seorang atlet muda mengalami cedera ligamen lutut berat sebelum seleksi nasional. Secara fisik nyeri lutut mulai terkontrol obat (*compensatory*), tetapi ia mengalami insomnia hebat karena terus membayangkan kariernya tamat di usia 21 tahun. Mode dan subsistem koping mana yang paling butuh penguatan saat ini?",
      "options": [
        "Subsistem Stabilizer melalui pelarangan diskusi tentang masa depan atlet",
        "Mode Fisiologis eliminasi melalui pembatasan asupan cairan malam hari",
        "Level Adaptasi Compromised yang mewajibkan penghentian seluruh obat nyeri",
        "Mode Konsep Diri & Fungsi Peran melalui penguatan mekanisme Cognator (rekonstruksi kognitif dan makna diri di luar kompetisi terdekat)",
        "Mode Interdependensi melalui penghentian kunjungan pelatih dan rekan satu tim"
      ],
      "correct": 3,
      "answerText": "Mode Konsep Diri & Fungsi Peran melalui penguatan mekanisme Cognator (rekonstruksi kognitif dan makna diri di luar kompetisi terdekat)",
      "explanation": "Nyerinya udah ke-handle obat (regulator aman), masalahnya ada di pikiran malam yang takut karier tamat (cognator) → memukul konsep diri (self-ideal) & fungsi peran atlet → bikin insomnia!",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 292,
      "text": "Dalam asumsi *Philosophical Assumptions* Callista Roy, selain prinsip *Veritivity*, pandangan filosofis kedua yang menjadi penyangga perlakuan manusiawi perawat kepada klien adalah...",
      "options": [
        "Behaviorisme kaku (menolak perasaan dan kesadaran batin dalam pengkajian)",
        "Humanisme (menghargai manusia, nilai pengalaman subjektif, kreativitas, dan martabat unik setiap individu)",
        "Dualisme ekstrem (memisahkan total kebutuhan tubuh fisik dari kesehatan jiwa)",
        "Utilitarianisme murni (mengorbankan pasien lemah demi efisiensi anggaran bangsal)",
        "Determinisme mekanistik (menganggap manusia sekadar mesin kimia yang rusak lalu diperbaiki)"
      ],
      "correct": 1,
      "answerText": "Humanisme (menghargai manusia, nilai pengalaman subjektif, kreativitas, dan martabat unik setiap individu)",
      "explanation": "Dua pilar Asumsi Filosofis di slide PPT TM 10: **Humanisme** + **Veritivity**!",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 293,
      "text": "[Kasus] Pada pasien kritis di ruang ICU yang terpasang ventilator, bunyi alarm monitor yang terus-menerus memicu peningkatan kecemasan dan lonjakan nadi meski sedasi ringan diberikan. Bila memanipulasi lingkungan menurut pendekatan Roy, yang sedang perawat kurangi sebenarnya adalah...",
      "options": [
        "Subsistem stabilizer organisasi komite keperawatan rumah sakit",
        "Empat kebutuhan dasar fisiologis oksigenasi akibat pelepasan ventilator",
        "Stimulus kontekstual kebisingan alarm yang terus membebani sistem regulator dan cognator pasien",
        "Stimulus residual pengalaman masa kecil pasien saat dirawat di klinik desa",
        "Mode fungsi peran pasien sebagai anggota masyarakat di luar rumah sakit"
      ],
      "correct": 2,
      "answerText": "Stimulus kontekstual kebisingan alarm yang terus membebani sistem regulator dan cognator pasien",
      "explanation": "Fokal utamanya gagal napas/ventilator, sedangkan suara alarm berisik terus-menerus itu **stimulus kontekstual** yang memperparah aktivasi stres (regulator naik nadi). Mengecilkan kebisingan langsung ngurangin beban stimulus kontekstual!",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 294,
      "text": "Roy menekankan bahwa klasifikasi 'perilaku adaptif' vs 'perilaku tidak efektif' tidak boleh dinilai asal-asalan berdasarkan selera perawat. Tolok ukur objektif yang dipakai di Langkah 1 RAM adalah...",
      "options": [
        "Keselarasan perilaku tersebut dengan tujuan kelangsungan hidup/pertumbuhan, norma sosial-budaya, tahap perkembangan, serta konteks situasi klien",
        "Kemiripan respons emosional pasien dengan pengalaman pribadi perawat di rumah",
        "Nilai rata-rata skor tes IQ dan latar belakang pendidikan formal pasien",
        "Jumlah keluarga yang hadir mendampingi pasien selama tiga hari pertama",
        "Kecepatan pasien menyetujui semua saran perawat tanpa pernah bertanya balik"
      ],
      "correct": 0,
      "answerText": "Keselarasan perilaku tersebut dengan tujuan kelangsungan hidup/pertumbuhan, norma sosial-budaya, tahap perkembangan, serta konteks situasi klien",
      "explanation": "Buku BAB 9 menegaskan: kriteria perilaku adaptif bersifat kontekstual! Misalnya menangis saat kehilangan orang terkasih itu normal/adaptif sementara—baru jadi tidak efektif kalau berlarut melumpuhkan fungsi makan, tidur, dan keselamatan diri.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 295,
      "text": "[Kasus] Seorang pasien gagal ginjal kronis yang rutin cuci darah (HD) 3x seminggu mampu mengatur jadwal kerjanya secara *remote* dari laptop di sela terapi, punya kelompok dukungan sesama pasien HD, dan hasil lab elektrolitnya stabil. Menurut *Roy Adaptation Model*, status kesehatan pasien tersebut adalah...",
      "options": [
        "Tidak memenuhi definisi sehat karena belum bebas dari seluruh tindakan medis",
        "Otomatis sakit parah tidak adaptif selamanya karena ginjalnya tidak dapat berfungsi normal tanpa mesin HD",
        "Gagal menjalankan mode fungsi peran karena mengganti sistem kerja menjadi remote",
        "Masuk level compromised karena ia masih membawa laptop bekerja saat proses terapi",
        "Sehat secara adaptif (integrated/compensatory adaptation) karena ia berproses menjadi pribadi yang utuh di tengah penyakit kronisnya"
      ],
      "correct": 4,
      "answerText": "Sehat secara adaptif (integrated/compensatory adaptation) karena ia berproses menjadi pribadi yang utuh di tengah penyakit kronisnya",
      "explanation": "Inilah kekuatan metaparadigma Roy: sakit kronis bukan vonis 'nggak sehat'! Karena 4 modenya terkelola harmonis (fisiologis stabil, peran kerja jalan, dukungan sosial kuat, diri tetap utuh), dia mencapai kesehatan adaptif.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 296,
      "text": "Manakah dari empat proses kompleks pengatur pada **Mode Fisiologis** Roy yang paling tepat?",
      "options": [
        "Indera/sensasi, cairan-elektrolit & keseimbangan asam-basa, fungsi neurologis, dan fungsi endokrin",
        "Input sistem, throughput organisasi, output klinis, dan feedback negatif",
        "Konsep diri fisik, konsep diri personal, fungsi peran primer, dan peran tersier",
        "Oksigenasi, nutrisi, eliminasi, dan tidur (tanpa melibatkan endokrin maupun saraf)",
        "Memberi kasih sayang, menerima dukungan, koordinasi finansial, dan literasi"
      ],
      "correct": 0,
      "answerText": "Indera/sensasi, cairan-elektrolit & keseimbangan asam-basa, fungsi neurologis, dan fungsi endokrin",
      "explanation": "Ingat paket lengkap Mode Fisiologis RAM: 5 kebutuhan dasar (O2, nutrisi, eliminasi, aktivitas-istirahat, proteksi) + 4 proses regulasi kompleks (Indera/Sensasi, Cairan-Elektrolit & Asam-Basa, Fungsi Neurologis, Fungsi Endokrin).",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 297,
      "text": "[Kasus] Seorang mahasiswi perantau semester 1 mengalami insomnia dan sering bolos kuliah karena tidak cocok makan masakan kantin kampus, cemas jauh dari orang tua, serta bingung mengatur jadwal tugas. Di antara langkah berikut, mana **urutan tindakan Proses Roy yang benar** dilakukan konselor keperawatan kampus?",
      "options": [
        "Langsung diagnosa 'defisit motivasi belajar' → beri obat tidur → suruh pindah ke kampus dekat rumah orang tua tanpa evaluasi",
        "Fokus hanya memperbaiki menu makanan kantin tanpa pernah membahas peran mahasiswa dan dukungan teman asrama",
        "Kaji trauma masa kecil 10 tahun lalu terlebih dahulu sebelum melihat jadwal makan dan pola tidurnya saat ini",
        "Evaluasi nilai IPK akhir semester sebelum menentukan perilaku apa yang terganggu di minggu ini",
        "Petakan dulu perilaku tidak efektifnya di 4 mode (tidur, nafsu makan, peran mahasiswa, rindu keluarga) → identifikasi stimulus fokal/kontekstual → rumuskan diagnosis & tujuan bersama → intervensi jadwal/adaptasi makan → evaluasi ulang"
      ],
      "correct": 4,
      "answerText": "Petakan dulu perilaku tidak efektifnya di 4 mode (tidur, nafsu makan, peran mahasiswa, rindu keluarga) → identifikasi stimulus fokal/kontekstual → rumuskan diagnosis & tujuan bersama → intervensi jadwal/adaptasi makan → evaluasi ulang",
      "explanation": "Urutan wajib 6 langkah Roy nggak boleh lompat: (1) Perilaku 4 mode → (2) Stimulus → (3) Diagnosis → (4) Tujuan → (5) Intervensi → (6) Evaluasi siklik!",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 298,
      "text": "Apakah peran kolaborator awal seperti **Driever, Martinez & Sato, Poush-Tedrow & Van Landingham, dan Randell** yang tercantum dalam PPT dosen TM 10?",
      "options": [
        "Mereka menciptakan instrumen General Comfort Questionnaire untuk mengukur tingkat ease pasien",
        "Mereka merupakan penentang utama yang membubarkan Boston-Based Adaptation Research Society",
        "Mereka mengembangkan 14 kebutuhan dasar manusia pada pasien koma tahun 1955",
        "Mereka bersama Callista Roy mengembangkan, memperhalus, dan mengoperasionalkan konsep empat mode adaptasi (konsep diri, fisiologis, fungsi peran, dan interdependensi)",
        "Mereka merancang teori Self-Care Deficit sebagai pengganti penuh mekanisme cognator"
      ],
      "correct": 3,
      "answerText": "Mereka bersama Callista Roy mengembangkan, memperhalus, dan mengoperasionalkan konsep empat mode adaptasi (konsep diri, fisiologis, fungsi peran, dan interdependensi)",
      "explanation": "Slide sumber & kolaborator TM 10 nyebutin nama-nama perawat perintis bareng Roy tersebut yang ikut mematangkan konsep mode konsep diri (Driever), fisiologis/peran, interdependensi, hingga riset BBARNS.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 299,
      "text": "[Kasus] Saat terjadi wabah panas ekstrem di wilayah kerja perkebunan kopi, perawat puskesmas bekerja sama dengan koperasi petani menggeser jam kerja kebun jadi pukul 05.30–10.00 WIB serta menyediakan tenda minum dingin di tiap blok kebun. Dalam terminologi RAM tingkat kelompok, intervensi ini memperkuat subsistem...",
      "options": [
        "Mode konsep diri individual perawat puskesmas yang menyukai kerja pagi hari",
        "Surrogate role dalam proses terminasi hubungan perawat-pasien Peplau",
        "Innovator dan mekanisme adaptasi fisik lingkungan kelompok agar panas ekstrem tidak menjatuhkan warga ke tingkat compromised",
        "Stimulus fokal panas matahari agar intensitas radiasi UV semakin meningkat pada siang hari",
        "Dependent-care deficit antara mandor kebun dan dokter rumah sakit rujukan"
      ],
      "correct": 2,
      "answerText": "Innovator dan mekanisme adaptasi fisik lingkungan kelompok agar panas ekstrem tidak menjatuhkan warga ke tingkat compromised",
      "explanation": "Mengubah pola jam kerja tradisional jadi sistem jadwal baru + tenda hidrasi demi bertahan di tengah ancaman iklim = langkah kreatif **Innovator** dalam adaptasi kelompok Roy!",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 300,
      "text": "Kalimat ringkasan mana yang PALING pas menangkap keunggulan unik *Roy Adaptation Model* jika dipakai perawat di tatanan layanan modern?",
      "options": [
        "RAM membatasi peran keperawatan pada kepatuhan minum obat tanpa melihat fungsi peran dan dukungan keluarga",
        "RAM menghubungkan respons tubuh otomatis (regulator) dan pola pikir-emosi (cognator) di 4 mode kehidupan dengan akar stimulusnya, sehingga intervensi tidak berhenti pada gejala permukaan saja",
        "RAM menyatakan hanya stimulus fokal biologis yang perlu dicatat dalam rekam medis elektronik",
        "RAM mengutamakan penghapusan seluruh stimulus lingkungan eksternal dengan mengisolasi pasien di kamar steril selamanya",
        "RAM lebih mengutamakan pembangunan gedung institusi dibandingkan proses pemulihan adaptif manusia"
      ],
      "correct": 1,
      "answerText": "RAM menghubungkan respons tubuh otomatis (regulator) dan pola pikir-emosi (cognator) di 4 mode kehidupan dengan akar stimulusnya, sehingga intervensi tidak berhenti pada gejala permukaan saja",
      "explanation": "Keunggulan RAM di buku BAB 9 persis ini: menghindari intervensi dangkal! Dua pasien demam atau sesak yang sama bisa punya stimulus kontekstual dan kapasitas koping beda total, jadi penanganannya sistematis menyentuh perilaku + stimulus.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    }
  ],
  "BAB 10": [
    {
      "id": 301,
      "text": "Tahun 1970 di UCLA, Betty Neuman awalnya bikin skema lingkaran konsentris *Neuman Systems Model* buat keperluan apa sih?",
      "options": [
        "Menilai kelayakan bangunan ruang isolasi wabah kolera di barak militer",
        "Ngebantu mahasiswa pascasarjana memahami berbagai dimensi keperawatan secara utuh dalam satu peta visual",
        "Menghitung tarif premi asuransi kesehatan bagi lansia di rumah sakit kota",
        "Menentukan dosis antibiotik harian pasien pascabedah ortopedi",
        "Menggantikan buku anatomi fisiologi mahasiswa tingkat satu keperawatan"
      ],
      "correct": 1,
      "answerText": "Ngebantu mahasiswa pascasarjana memahami berbagai dimensi keperawatan secara utuh dalam satu peta visual",
      "explanation": "Awal mula model Neuman tahun 1970 di UCLA memang lahir sebagai alat bantu visual biar mahasiswa pascasarjana nggak melihat keperawatan secara terpotong-potong, melainkan sebagai satu sistem terbuka yang utuh.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 302,
      "text": "Neuman meracik modelnya dari beberapa teori besar sekaligus. Kombinasi empat tokoh sumber teoretis yang paling klop membentuk *Neuman Systems Model* adalah...",
      "options": [
        "Dorothea Orem, Jacques Maritain, Arnold, dan William Wallace",
        "Meyer & O'Brien-Pallas, Elias M. Awad, Dan Voich, dan UU No. 38 Tahun 2014",
        "Albert Bandura (Self-Efficacy), Nola Pender, Sigmund Freud, dan Abraham Maslow",
        "Ludwig von Bertalanffy (General System Theory), Hans Selye (Stres), Psikologi Gestalt, dan Gerald Caplan (3 tingkat pencegahan)",
        "Harry Stack Sullivan, Ida Jean Orlando, Paterson & Zderad, dan Florence Nightingale"
      ],
      "correct": 3,
      "answerText": "Ludwig von Bertalanffy (General System Theory), Hans Selye (Stres), Psikologi Gestalt, dan Gerald Caplan (3 tingkat pencegahan)",
      "explanation": "Fondasi teori Neuman itu perpaduan dari Bertalanffy (sistem terbuka), Selye (reaksi stres), Gestalt (keseimbangan dinamis/homeostasis), dan Caplan (pencegahan primer-sekunder-tersier).",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 303,
      "text": "Dalam model Neuman, manusia atau kelompok klien dilihat secara bersamaan lewat lima variabel yang saling nyambung. Mana kombinasi 5 variabel yang bener?",
      "options": [
        "Fisiologis, psikologis, sosiokultural, perkembangan, dan spiritual",
        "Fisik, lingkungan, interpersonal, konsep diri, dan interdependensi",
        "Input, proses, output, outcome, dan feedback",
        "Relief, ease, transcendence, fisik, dan psikospiritual",
        "Person, agent, organism, object, dan user of symbols"
      ],
      "correct": 0,
      "answerText": "Fisiologis, psikologis, sosiokultural, perkembangan, dan spiritual",
      "explanation": "Lima variabel klien Neuman selalu serempak berinteraksi: fisiologis, psikologis, sosiokultural, perkembangan, plus spiritual. Jangan ketukar sama 4 mode adaptasi Roy atau 4 konteks Kolcaba!",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 304,
      "text": "Bagian paling tengah di gambar lingkaran Neuman yang nyimpen faktor kelangsungan hidup inti seperti genetika, mekanisme suhu tubuh, dan kekuatan ego disebut...",
      "options": [
        "Flexible Line of Defense",
        "Reconstitution Boundary",
        "Lines of Resistance",
        "Normal Line of Defense",
        "Basic Structure (Core)"
      ],
      "correct": 4,
      "answerText": "Basic Structure (Core)",
      "explanation": "Core atau Basic Structure ada di pusat lingkaran—isilah faktor-faktor dasar penopang nyawa & keutuhan klien. Kalau ini tembus tanpa tertahan, sistem bisa kolaps.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 305,
      "text": "Lapisan terluar di model Neuman sering dibilang punya 'efek akordeon' karena gampang mekar atau menciut dalam hitungan hari gara-gara kurang tidur atau hidrasi. Lapisan itu namanya...",
      "options": [
        "Normal Line of Defense (Garis Pertahanan Normal)",
        "Basic Core Energy Structure",
        "Flexible Line of Defense (Garis Pertahanan Fleksibel)",
        "Lines of Resistance (Garis Perlawanan)",
        "Primary Reconstitution Shield"
      ],
      "correct": 2,
      "answerText": "Flexible Line of Defense (Garis Pertahanan Fleksibel)",
      "explanation": "Flexible line of defense itu bumper terluar yang sifatnya dinamis bak akordeon: kalau lagi fit, cukup tidur, & pakai APD, jaraknya melebar jauh dari garis normal; kalau begadang & dehidrasi, dia langsung mengerut tipis.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 306,
      "text": "Apa fungsi utama *Normal Line of Defense* saat kita mengkaji status kesehatan pasien menurut Betty Neuman?",
      "options": [
        "Menjadi tempat penyimpanan faktor genetik dan struktur anatomi jantung-paru",
        "Menentukan jenis kontrak waktu terminasi hubungan perawat dengan pasien",
        "Jadi garis pertahanan darurat yang baru aktif setelah sel darah putih naik drastis",
        "Jadi tolok ukur keseimbangan stabil (kondisi sehat biasa) yang udah tercapai pasien sepanjang waktu",
        "Menghalangi masuknya komunikasi keluarga saat pasien berada di ruang IGD"
      ],
      "correct": 3,
      "answerText": "Jadi tolok ukur keseimbangan stabil (kondisi sehat biasa) yang udah tercapai pasien sepanjang waktu",
      "explanation": "Normal line of defense menggambarkan kondisi sehat/keseimbangan rutin yang biasa dijalani klien dari waktu ke waktu—ini patokan buat tahu apakah pasien lagi turun kondisi atau udah balik stabil.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 307,
      "text": "[Kasus] Pak Joko kena infeksi bakteri, terus pertahanan hariannya udah tembus sehingga muncul demam tinggi dan peningkatan leukosit buat ngelawan kuman. Bagian mana dari lingkaran Neuman yang lagi bekerja keras di situasi ini?",
      "options": [
        "Mode adaptasi interdependensi dari teori Roy",
        "Lines of Resistance (Garis Perlawanan) yang melindungi Core",
        "Stressor ekstrapersonal dari sistem kebijakan rumah sakit",
        "Flexible Line of Defense yang masih melebar sempurna",
        "Reconstitution pascaterminasi sebelum paparan terjadi"
      ],
      "correct": 1,
      "answerText": "Lines of Resistance (Garis Perlawanan) yang melindungi Core",
      "explanation": "Begitu stressor berhasil menembus normal line of defense, langsung muncul gejala reaksi dan aktiflah Lines of Resistance (faktor internal seperti imun, leukosit, dan koping) buat ngelindungi Core agar nggak anjlok.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 308,
      "text": "Istilah *Reconstitution* dalam teori Neuman paling tepat dimaknai sebagai...",
      "options": [
        "Upaya mencegah stressor masuk sebelum mengenai garis fleksibel sama sekali",
        "Kegagalan total seluruh lima variabel klien hingga terjadi henti napas",
        "Proses pulih dan kembalinya stabilitas sistem setelah mengalami reaksi terhadap stressor",
        "Pengumpulan data rekam medis sebelum pasien diantar ke kamar operasi",
        "Kontrak awal antara perawat komunitas dengan tokoh adat setempat"
      ],
      "correct": 2,
      "answerText": "Proses pulih dan kembalinya stabilitas sistem setelah mengalami reaksi terhadap stressor",
      "explanation": "Reconstitution adalah fase pemulihan stabilitas sistem setelah sempat bereaksi terhadap stressor. Hasil akhirnya bisa balik persis sama kayak garis normal lama, lebih kuat, atau sedikit lebih rendah.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 309,
      "text": "[Kasus] Bu Ani baru didiagnosis kanker payudara dan terus-terusan nangis karena ngerasa takut sama nyeri operasi dan perubahan fisiknya. Menurut klasifikasi Neuman, rasa takut dan nyeri dari dalam diri Bu Ani ini tergolong stressor...",
      "options": [
        "Intrapersonal",
        "Organisasional struktural",
        "Interpersonal",
        "Ekstrapersonal",
        "Sosiokultural makro"
      ],
      "correct": 0,
      "answerText": "Intrapersonal",
      "explanation": "Karena sumber tegangannya berasal dari dalam batas sistem diri Bu Ani sendiri (cemas, takut, persepsi penyakit, nyeri), itu masuk stressor intrapersonal.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 310,
      "text": "[Kasus] Pasangan muda terus-terusan cekcok soal siapa yang jaga ibu mertua yang stroke sampai bikin keduanya stres berat dan tensinya naik. Dalam kacamata Neuman, konflik antaranggota keluarga ini termasuk stressor...",
      "options": [
        "Ekstrapersonal",
        "Fisiologis genetik",
        "Intrapersonal",
        "Spiritual intrinsik",
        "Interpersonal"
      ],
      "correct": 4,
      "answerText": "Interpersonal",
      "explanation": "Stressor interpersonal muncul di ruang interaksi antarindividu yang dekat—seperti cekcok suami-istri, ketegangan peran pengasuh keluarga, atau konflik antarperawat satu shift.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 311,
      "text": "[Kasus] Sebuah puskesmas kewalahan karena kebijakan BPJS berubah mendadak, akses jalan desa putus kena longsor, dan harga pupuk lagi melambung bikin warga tunda berobat. Semua faktor dari luar itu dikategorikan Neuman sebagai stressor...",
      "options": [
        "Ekstrapersonal",
        "Interpersonal",
        "Variabel perkembangan",
        "Garis resistensi internal",
        "Intrapersonal"
      ],
      "correct": 0,
      "answerText": "Ekstrapersonal",
      "explanation": "Faktor di luar lingkup individu maupun relasi langsung—kayak kebijakan pembiayaan, sistem asuransi, harga komoditas, atau bencana jalan—itu stressor ekstrapersonal.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 312,
      "text": "Kenapa pencegahan ala Gerald Caplan yang diadopsi Betty Neuman selalu dibagi menurut *waktu terjadinya reaksi*?",
      "options": [
        "Supaya pasien tidak perlu tahu jenis stressor yang sedang mengancam kesehatannya",
        "Agar dokter bisa menyerahkan semua tindakan pencegahan primer kepada keluarga pasien",
        "Karena stressor intrapersonal cuma bisa ditangani di fase tersier saja",
        "Supaya perawat cuma perlu melakukan pengkajian di tahap tersier tanpa perlu edukasi awal",
        "Karena tujuan dan bentuk intervensi keperawatan beda drastis antara pra-reaksi (primer), saat reaksi berlangsung (sekunder), dan pasca-stabilisasi (tersier)"
      ],
      "correct": 4,
      "answerText": "Karena tujuan dan bentuk intervensi keperawatan beda drastis antara pra-reaksi (primer), saat reaksi berlangsung (sekunder), dan pasca-stabilisasi (tersier)",
      "explanation": "Patokan Neuman jelas banget: Primer = sebelum reaksi (perkuat garis fleksibel); Sekunder = pas reaksi udah nongol (tangani gejala & bantu lines of resistance); Tersier = setelah stabil/reconstitution (cegah kambuh & rehabilitasi).",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 313,
      "text": "[Kasus] Sebelum musim semprot hama dimulai, perawat desa ngasih pelatihan teknik pakai masker respirator, sarung tangan karet, dan atur jam tidur cukup buat para petani. Langkah ini masuk level pencegahan...",
      "options": [
        "Pencegahan Tersier",
        "Triase krisis akut",
        "Reconstitution lanjutan",
        "Pencegahan Primer",
        "Pencegahan Sekunder"
      ],
      "correct": 3,
      "answerText": "Pencegahan Primer",
      "explanation": "Reaksi keracunan belum muncul; perawat lagi nebelin Flexible Line of Defense petani sebelum ketemu stressor pestisida. Jadi fix ini pencegahan primer!",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 314,
      "text": "[Kasus] Beberapa petani mulai datang ke posbindu dengan keluhan pusing, mual, dan pandangan kabur usai menyemprot lahan, lalu perawat melakukan skrining kadar kolinesterase dan penanganan keracunan awal. Ini termasuk...",
      "options": [
        "Pencegahan Primer",
        "Pencegahan Tersier",
        "Pencegahan Sekunder",
        "Promosi relaksasi prapaparan",
        "Discharge planning"
      ],
      "correct": 2,
      "answerText": "Pencegahan Sekunder",
      "explanation": "Gejala udah keburu muncul (normal line of defense tembus)! Skrining dini, deteksi cepat, dan penanganan gejala akut buat nyelametin Core itu ranahnya pencegahan sekunder.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 315,
      "text": "[Kasus] Setelah pasien stroke melewati masa kritis di RS dan kondisi klinisnya mulai stabil, perawat nyusun program fisioterapi lanjutan di rumah, modifikasi kamar mandi, dan gabungin dia ke kelompok dukungan penyintas biar nggak kambuh. Ini contoh...",
      "options": [
        "Pembentukan stressor interpersonal",
        "Pencegahan Tersier",
        "Pencegahan Sekunder",
        "Pencegahan Primer",
        "Pengabaian lines of resistance"
      ],
      "correct": 1,
      "answerText": "Pencegahan Tersier",
      "explanation": "Begitu sistem masuk fase stabilisasi/reconstitution, fokusnya geser ke pemeliharaan energi, rehabilitasi fungsi, dan cegah serangan ulang—itulah pencegahan tersier.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 316,
      "text": "Faktor apa aja sih yang nentuin besar-kecilnya *degree of reaction* waktu stressor nyerang sistem klien menurut Neuman?",
      "options": [
        "Hanya usia kronologis dan nilai laboratorium darah rutin pasien saat masuk IGD",
        "Sekadar tinggi badan pasien tanpa melihat dukungan keluarga maupun psikologis",
        "Jumlah stressor, intensitas, durasi paparan, persepsi klien, serta kondisi 5 variabel pertahanannya",
        "Warna seragam tenaga kesehatan dan luas bangunan ruang perawatan rumah sakit",
        "Jumlah artikel jurnal yang pernah dibaca oleh kepala ruangan bangsal"
      ],
      "correct": 2,
      "answerText": "Jumlah stressor, intensitas, durasi paparan, persepsi klien, serta kondisi 5 variabel pertahanannya",
      "explanation": "Dua orang kena stres yang sama belum tentu reaksinya kembar! Neuman ngejelasin degree of reaction tergantung akumulasi stressor, seberapa kuat & lama, gimana klien memaknainya, plus kondisi 5 variabelnya.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 317,
      "text": "Dalam model Neuman, siapa aja yang boleh dianggap sebagai 'klien' saat perawat menyusun asuhan?",
      "options": [
        "Bisa individu tunggal, keluarga, kelompok masyarakat, komunitas kerja, sampai organisasi layanan kesehatan",
        "Cuma pasien yang sedang dirawat inap di ruang ICU rumah sakit rujukan",
        "Terbatas pada individu sehat yang belum pernah punya riwayat sakit",
        "Hanya ibu hamil dan balita yang berkunjung ke posyandu tingkat RT",
        "Sekadar tenaga kesehatan yang mengalami konflik jadwal dinas malam"
      ],
      "correct": 0,
      "answerText": "Bisa individu tunggal, keluarga, kelompok masyarakat, komunitas kerja, sampai organisasi layanan kesehatan",
      "explanation": "Kelebihan Neuman Systems Model adalah fleksibilitas levelnya: lingkaran klien itu bisa mewakili satu pasien, satu keluarga petani, satu bangsal perawat yang burnout, sampai satu organisasi RS.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 318,
      "text": "Kenapa di kasus *burnout* perawat bangsal, Betty Neuman nggak setuju kalau solusi RS cuma nyuruh perawat 'rajin meditasi sendiri' tanpa ngecek jam kerja?",
      "options": [
        "Karena Neuman melarang penerapan pencegahan primer di lingkungan kerja",
        "Karena perawat tidak termasuk dalam kategori klien dalam teori sistem",
        "Karena meditasi terbukti menaikkan stressor intrapersonal pada semua tenaga kesehatan",
        "Karena faktor fisiologis manusia tidak terpengaruh oleh kelelahan shift malam",
        "Karena ada stressor ekstrapersonal (rasio staf tak aman, jadwal shift padat) yang butuh pembenahan kebijakan organisasi, bukan disalahin ke individu melulu"
      ],
      "correct": 4,
      "answerText": "Karena ada stressor ekstrapersonal (rasio staf tak aman, jadwal shift padat) yang butuh pembenahan kebijakan organisasi, bukan disalahin ke individu melulu",
      "explanation": "Kalau sumber masalahnya struktural/ekstrapersonal (understaffed, shift beruntun), nyuruh individu bertahan doang itu nggak adil dan pasti jebol lagi. Neuman menuntut intervensi tingkat sistem organisasi.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 319,
      "text": "Apa maksud konsep 'sistem terbuka' dari Ludwig von Bertalanffy yang dipakai Neuman untuk menjelaskan hubungan manusia dan lingkungan?",
      "options": [
        "Lingkungan cuma memengaruhi pasien kalau pasien tidak punya keluarga",
        "Ada pertukaran energi, informasi, dan materi terus-menerus antara klien dengan lingkungan internal maupun eksternal",
        "Perubahan pada satu variabel klien tidak akan pernah berdampak ke variabel lain",
        "Stressor selalu berhenti di luar tubuh tanpa pernah memengaruhi psikologis",
        "Klien mengunci rapat seluruh batas dirinya supaya tidak menerima masukan dari luar"
      ],
      "correct": 1,
      "answerText": "Ada pertukaran energi, informasi, dan materi terus-menerus antara klien dengan lingkungan internal maupun eksternal",
      "explanation": "Sistem terbuka artinya klien nggak hidup di ruang hampa—dia terus bertukar energi & info dengan lingkungannya. Kalau input luar berubah (misal udara panas/PHK), seluruh sistem ikut bergeser.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 320,
      "text": "Dalam skema *Created Environment* (lingkungan bentukan) di model Neuman, apa peran persepsi dan koping pasien sendiri?",
      "options": [
        "Pasien memaksa rumah sakit merombak seluruh arsitektur gedung ruang rawat inap",
        "Perawat menggantikan seluruh peran keluarga agar pasien tidak berinteraksi dengan siapa pun",
        "Stressor ekstrapersonal hilang seketika begitu pasien memejamkan mata",
        "Klien secara tidak sadar maupun sadar membentuk perisai persepsi untuk menjaga keutuhan sistem dari ancaman",
        "Lingkungan fisik otomatis berubah suhunya mengikuti suhu tubuh pasien"
      ],
      "correct": 3,
      "answerText": "Klien secara tidak sadar maupun sadar membentuk perisai persepsi untuk menjaga keutuhan sistem dari ancaman",
      "explanation": "Neuman membedakan lingkungan internal, eksternal, dan created environment (konstruksi bawah sadar/mobilisasi koping klien buat melindungi integritas sistem dan bikin rasa aman).",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 321,
      "text": "Mengapa variabel *spiritual* ikut dimasukkan Neuman sebagai bagian wajib yang selalu berinteraksi dengan 4 variabel lain?",
      "options": [
        "Karena spiritualitas terpisah total dari respons imun dan kecemasan individu",
        "Agar pasien yang berbeda keyakinan dikelompokkan ke garis pertahanan yang berlainan",
        "Supaya pengkajian keperawatan hanya fokus pada ibadah tanpa memeriksa tanda vital",
        "Karena semua perawat wajib menggantikan peran pemuka agama saat melakukan tindakan infus",
        "Karena keyakinan dan makna hidup bisa menguatkan atau melemahkan ketahanan fisik, psikologis, dan sosial klien saat menghadapi krisis"
      ],
      "correct": 4,
      "answerText": "Karena keyakinan dan makna hidup bisa menguatkan atau melemahkan ketahanan fisik, psikologis, dan sosial klien saat menghadapi krisis",
      "explanation": "Variabel spiritual memengaruhi cara seseorang memaknai stressor, ngasih harapan, sampai ngedorong ketahanan psikoneuroimunologis. Jadi nggak bisa dipisah dari fisiologis atau psikologis.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 322,
      "text": "[Kasus] Pak Slamet menderita hipertensi yang selama 3 tahun terakhir stabil di kisaran 125/80 mmHg berkat obat teratur dan makan rendah garam. Angka stabil selama bertahun-tahun ini dalam teori Neuman disebut...",
      "options": [
        "Lines of Resistance",
        "Pencegahan sekunder akut",
        "Normal Line of Defense",
        "Flexible Line of Defense",
        "Stressor interpersonal"
      ],
      "correct": 2,
      "answerText": "Normal Line of Defense",
      "explanation": "Stabilitas yang terbangun jangka panjang lewat adaptasi dan gaya hidup rutin itulah Normal Line of Defense-nya Pak Slamet saat ini.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 323,
      "text": "[Kasus] Tiba-tiba Pak Slamet harus lembur tiga malam berturut-turut dan lupa minum obat hipertensi, sehingga besoknya tengkuknya terasa berat dan tensi melonjak ke 165/100 mmHg. Urutan kejadiannya di peta Neuman adalah...",
      "options": [
        "Lines of resistance memicu stressor ekstrapersonal ke keluarga Pak Slamet",
        "Flexible line menyusut akibat kurang tidur -> stressor menembus Normal Line -> timbul gejala reaksi",
        "Reconstitution terjadi mendahului datangnya stressor kelelahan kerja",
        "Pencegahan tersier berhasil membesarkan flexible line of defense tanpa obat",
        "Core genetik langsung hancur sebelum menyentuh flexible line of defense"
      ],
      "correct": 1,
      "answerText": "Flexible line menyusut akibat kurang tidur -> stressor menembus Normal Line -> timbul gejala reaksi",
      "explanation": "Alurnya runtut: begadang bikin Flexible Line menyempit -> lupa obat & stres bikin stressor nembus Normal Line -> muncul gejala reaksi (tengkuk berat, tensi 165/100).",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 324,
      "text": "Kalau hasil *Reconstitution* pasien pasca-stroke ternyata berada *lebih rendah* daripada *Normal Line of Defense* sebelum sakit, artinya apa buat rencana keperawatan?",
      "options": [
        "Perawat harus memaksakan target aktivitas yang sama persis sebelum sakit tanpa modifikasi",
        "Lines of resistance sudah menghilang permanen dari sistem tubuh pasien",
        "Teori Neuman tidak berlaku lagi dan harus langsung diganti dengan model akut",
        "Keseimbangan stabil barunya berubah (misal ada keterbatasan gerak baru), sehingga perawat dan pasien perlu menyusun ulang target pencegahan tersier sesuai kapasitas baru",
        "Pasien dinyatakan gagal total dan tidak boleh menerima rehabilitasi lanjutan"
      ],
      "correct": 3,
      "answerText": "Keseimbangan stabil barunya berubah (misal ada keterbatasan gerak baru), sehingga perawat dan pasien perlu menyusun ulang target pencegahan tersier sesuai kapasitas baru",
      "explanation": "Neuman jujur secara klinis: reconstitution nggak selalu balik 100% ke level dulu; bisa lebih tinggi, sama, atau lebih rendah. Kalau lebih rendah (ada sisa disabilitas), pencegahan tersier menyesuaikan kapasitas baru agar tetap optimal!",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 325,
      "text": "Dari pengaruh *Psikologi Gestalt* di model Neuman, pelajaran praktis apa yang harus dipegang perawat saat merawat pasien?",
      "options": [
        "Interaksi dinamis antara bagian dan keseluruhan membentuk keseimbangan, jadi jangan pernah mereduksi pasien cuma jadi satu organ yang sakit",
        "Klien dianggap mesin pasif yang tidak punya persepsi terhadap lingkungan",
        "Perawat harus memberi hukuman psikologis bila pasien melanggar pantangan diet",
        "Setiap variabel klien harus diintervensi oleh profesi berbeda tanpa saling koordinasi",
        "Gangguan fisik harus sembuh total dulu sebelum emosi pasien boleh dikaji"
      ],
      "correct": 0,
      "answerText": "Interaksi dinamis antara bagian dan keseluruhan membentuk keseimbangan, jadi jangan pernah mereduksi pasien cuma jadi satu organ yang sakit",
      "explanation": "Psikologi Gestalt menekankan keutuhan persepsi dan keseimbangan medan individu-lingkungan. Di keperawatan, artinya kita melihat 'whole person' yang terus cari keseimbangan, bukan sekadar 'kasus ginjal di bed 4'.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 326,
      "text": "[Kasus] Di sebuah desa agraris, angka hipertensi petani tinggi bukan cuma karena doyan makanan asin, tapi juga karena musim paceklik bikin utang numpuk dan puskesmas pembantu jauh. Kalau pakai 3 jenis stressor Neuman, utang musim paceklik & jarak faskes itu ada di...",
      "options": [
        "Keduanya murni stressor intrapersonal karena petani sendiri yang berhutang",
        "Stressor ekstrapersonal, sedangkan kebiasaan makan asin & cemas memikirkan utang bersentuhan dengan level intrapersonal",
        "Semua masalah tersebut tergolong pencegahan tersier pada komunitas",
        "Utang panen merupakan variabel perkembangan manusia di teori sistem",
        "Jarak faskes termasuk lines of resistance karena memaksa warga berjalan kaki"
      ],
      "correct": 1,
      "answerText": "Stressor ekstrapersonal, sedangkan kebiasaan makan asin & cemas memikirkan utang bersentuhan dengan level intrapersonal",
      "explanation": "Jelas banget bedanya: struktur ekonomi desa (paceklik, akses faskes jauh) berada di luar kendali langsung individu -> ekstrapersonal. Rasa cemas pribadi & pola fisiologis garamnya -> intrapersonal.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 327,
      "text": "Apa sih bedanya fokus utama *Pencegahan Primer* di teori Neuman sama *Health Promotion* di teori Nola Pender?",
      "options": [
        "Neuman melarang edukasi pada orang sehat, sementara Pender melarang edukasi pada orang sakit",
        "Neuman baru bekerja sesudah pasien meninggal, sedangkan Pender sebelum lahir",
        "Keduanya persis sama dan memakai instrumen HPLP 52 item untuk mengukur garis resistensi",
        "Neuman berfokus melindungi keutuhan sistem dari ancaman stressor agar tidak menembus garis normal, sedangkan Pender fokus mengejar aktualisasi dan kesejahteraan positif bahkan tanpa ancaman sakit",
        "Neuman khusus pasien jiwa saja, sedangkan Pender khusus pasien bedah ortopedi"
      ],
      "correct": 3,
      "answerText": "Neuman berfokus melindungi keutuhan sistem dari ancaman stressor agar tidak menembus garis normal, sedangkan Pender fokus mengejar aktualisasi dan kesejahteraan positif bahkan tanpa ancaman sakit",
      "explanation": "Keduanya sama-sama bisa main di hulu (sebelum sakit), tapi kacamata konseptualnya beda: Neuman melihatnya sebagai *perisai penahan stressor* (prevention as intervention), Pender sebagai *dorongan positif bertumbuh* (approach motivation).",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 328,
      "text": "Di antara pilihan berikut, manakah yang termasuk *stressor potensial* (belum menghantam, tapi berisiko tinggi) sehingga pas banget dicegah secara primer?",
      "options": [
        "Mahasiswa perawat yang baru pertama kali masuk ruang isolasi dengan jadwal shift padat dan belum dapat orientasi APD lengkap",
        "Pasien yang sudah mengalami syok anafilaksis dan tekanan darahnya turun drastis",
        "Karyawan yang sudah dirawat di ICU akibat patah tulang multipel kecelakaan kerja",
        "Lansia yang sedang menjalani latihan berjalan bulan ketiga setelah operasi pinggul",
        "Pasien diabetes dengan luka gangren bau busuk dan kadar gula darah 420 mg/dL"
      ],
      "correct": 0,
      "answerText": "Mahasiswa perawat yang baru pertama kali masuk ruang isolasi dengan jadwal shift padat dan belum dapat orientasi APD lengkap",
      "explanation": "Stressor potensial itu ancamannya udah kelihatan di depan mata, tapi reaksinya belum meledak—pas banget buat intervensi primer (orientasi APD & atur pola istirahat).",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 329,
      "text": "Kenapa Neuman nyebut garis pertahanan normal bersifat *dinamis* walau terkesan 'stabil'?",
      "options": [
        "Karena setiap pasien bebas memilih ingin punya garis normal atau tidak",
        "Karena fungsi jantung dan ginjal manusia berhenti beradaptasi setelah usia 20 tahun",
        "Karena garis normal berubah warna tiap jam mengikuti jadwal pemberian makan RS",
        "Karena garis normal berada di sebelah luar dari garis pertahanan fleksibel",
        "Karena batas keseimbangan normal seseorang bisa naik atau turun bertahap seiring usia, keberhasilan koping, atau penyesuaian pasca-rekonstitusi"
      ],
      "correct": 4,
      "answerText": "Karena batas keseimbangan normal seseorang bisa naik atau turun bertahap seiring usia, keberhasilan koping, atau penyesuaian pasca-rekonstitusi",
      "explanation": "Stabil bukan berarti kaku beku selamanya! Seiring proses belajar koping, olahraga rutin, atau sebaliknya penuaan/penyakit kronis baru, Normal Line of Defense bergeser pelan-pelan membentuk baseline baru.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 330,
      "text": "Peran teori stres *Hans Selye* (General Adaptation Syndrome) di dalam kerangka kerja Betty Neuman paling terlihat saat menjelaskan...",
      "options": [
        "Bagaimana pasien menemukan makna spiritual di fase transcendence tanpa nyeri",
        "Bagaimana lima membantu method Orem dijalankan pada balita sehat",
        "Bagaimana respons alarm, resistensi, hingga kelelahan muncul ketika sistem klien bereaksi menghadapi stressor yang menembus pertahanan",
        "Bagaimana masyarakat menghitung indeks biaya operasional puskesmas tahunan",
        "Bagaimana perawat menegakkan kontrak terminasi hubungan di akhir masa rawat"
      ],
      "correct": 2,
      "answerText": "Bagaimana respons alarm, resistensi, hingga kelelahan muncul ketika sistem klien bereaksi menghadapi stressor yang menembus pertahanan",
      "explanation": "Hans Selye menjelaskan reaksi biologis-sistemik terhadap stressor (alarm -> resistance -> exhaustion), yang diadaptasi Neuman menjadi konsep reaksi sistem & aktivasi Lines of Resistance untuk menjaga Core.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 331,
      "text": "[Kasus] Seorang perawat di klinik desa nemuin kasus seorang buruh tani yang nggak cuma nyeri punggung (fisiologis), tapi juga ngerasa rendah diri nggak bisa nafkahin keluarga (psikologis) dan dikucilin tetangga karena dianggap malas (sosiokultural). Implikasi pengkajian Neuman yang tepat adalah...",
      "options": [
        "Fokus pada variabel perkembangan usia saja tanpa mengevaluasi beban punggung",
        "Menunggu stressor ekstrapersonal hilang sendiri tanpa melibatkan puskesmas",
        "Cukup memberi obat pereda nyeri punggung karena keluhan lain bukan tugas perawat",
        "Mengintegrasikan intervensi lintas variabel (ergonomi kerja + konseling psikologis + edukasi dukungan sosial desa) karena kelima variabel saling memengaruhi",
        "Memisahkan pasien dari keluarganya selama enam bulan agar sosiokulturalnya tidak aktif"
      ],
      "correct": 3,
      "answerText": "Mengintegrasikan intervensi lintas variabel (ergonomi kerja + konseling psikologis + edukasi dukungan sosial desa) karena kelima variabel saling memengaruhi",
      "explanation": "Lima variabel Neuman itu bukan laci terpisah yang dikunci! Nyeri punggung memicu minder & konflik sosial; sebaliknya stigma tetangga memperberat stres otot. Jadi intervensinya harus nyentuh jaringan variabel itu sekaligus.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 332,
      "text": "Kalau garis pertahanan fleksibel diibaratkan payung sebelum hujan, maka apa yang bikin payung itu mendadak sobek atau menciut sebelum stressor datang?",
      "options": [
        "Kebiasaan pasien minum air putih cukup dan tidur teratur selama seminggu",
        "Kombinasi kelelahan akut, kurang tidur, asupan nutrisi buruk, dehidrasi, dan paparan banyak stressor minor bersamaan",
        "Dukungan penuh dari keluarga dan rekan kerja saat menghadapi beban proyek",
        "Pemberian vaksinasi rutin yang dilakukan sebelum wabah menyebar di desa",
        "Penggunaan alat pelindung diri berstandar tinggi sebelum kontak bahan kimia"
      ],
      "correct": 1,
      "answerText": "Kombinasi kelelahan akut, kurang tidur, asupan nutrisi buruk, dehidrasi, dan paparan banyak stressor minor bersamaan",
      "explanation": "Hal-hal jangka pendek kayak kurang tidur, telat makan, dehidrasi, atau kelelahan langsung ngerapuhin Flexible Line of Defense—padahal stressor utamanya mungkin sama aja, tapi hari itu langsung tembus!",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 333,
      "text": "[Kasus] Saat pandemi melonjak, tim keperawatan IGD ngalami konflik antarsesama anggota karena alur pembagian pasien kritis nggak jelas dan stok APD menipis. Kalau kepala IGD pakai kaca mata Neuman untuk timnya sebagai 'klien organisasi', stok APD menipis itu tergolong...",
      "options": [
        "Keduanya murni stressor intrapersonal pada kepala ruangan IGD seorang diri",
        "Stok APD menipis merupakan garis pertahanan fleksibel yang membesar",
        "Stressor ekstrapersonal bagi sistem tim IGD, sedangkan cekcok internal antaranggota adalah stressor interpersonal",
        "Cekcok internal tim adalah bentuk pencegahan sekunder yang sukses",
        "Alur pembagian pasien yang kacau termasuk ke dalam basic core genetik tim"
      ],
      "correct": 2,
      "answerText": "Stressor ekstrapersonal bagi sistem tim IGD, sedangkan cekcok internal antaranggota adalah stressor interpersonal",
      "explanation": "Pintar banget petanya: pas tim IGD dijadikan sistem klien, suplai APD dari manajemen RS/negara datang dari luar tim (ekstrapersonal), sementara friksi antarperawat di dalam tim adalah stressor interpersonal!",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 334,
      "text": "Manakah pernyataan yang PALING akurat soal tujuan intervensi keperawatan di dalam *Neuman Systems Model*?",
      "options": [
        "Membantu klien memperoleh, memulihkan, dan mempertahankan stabilitas sistem maksimal lewat pencegahan primer, sekunder, dan tersier",
        "Menilai kesalahan pribadi pasien sebagai penyebab utama gagalnya pengobatan rumah sakit",
        "Menghilangkan seluruh stressor dari muka bumi agar manusia hidup tanpa tantangan apa pun",
        "Membatasi peran perawat hanya pada pemberian terapi injeksi di fasilitas tersier",
        "Menggantikan seluruh fungsi koping individu supaya pasien bergantung penuh pada perawat"
      ],
      "correct": 0,
      "answerText": "Membantu klien memperoleh, memulihkan, dan mempertahankan stabilitas sistem maksimal lewat pencegahan primer, sekunder, dan tersier",
      "explanation": "Hidup nggak pernah bebas dari stressor—stressor bahkan bisa berdampak positif bila terkendali. Tujuan Neuman adalah menjaga stabilitas optimal sistem klien lewat tiga tingkat pencegahan!",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 335,
      "text": "Kenapa di tingkat masyarakat agronursing, skrining tekanan darah massal di posbindu tani dikategorikan pencegahan *sekunder*, bukan primer?",
      "options": [
        "Karena alat tensimeter otomatis termasuk ke dalam komponen stressor intrapersonal",
        "Karena petani yang diperiksa di posbindu dilarang menerima edukasi gaya hidup sehat",
        "Karena pencegahan primer hanya berlaku untuk penyakit menular lewat udara saja",
        "Karena skrining hanya boleh dilakukan setelah pasien mengalami koma akibat stroke",
        "Karena skrining bertujuan mendeteksi dini tanda atau gejala reaksi hipertensi yang sudah mulai terjadi agar cepat ditangani sebelum merusak organ inti"
      ],
      "correct": 4,
      "answerText": "Karena skrining bertujuan mendeteksi dini tanda atau gejala reaksi hipertensi yang sudah mulai terjadi agar cepat ditangani sebelum merusak organ inti",
      "explanation": "Klasifikasi Caplan & Neuman tegas: deteksi dini kasus/gejala awal (skrining hipertensi, tes kolinesterase) supaya nggak makin parah melukai Core itu masuk Pencegahan Sekunder!",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 336,
      "text": "Apa risiko paling fatal jika sebuah sistem klien mengalami kegagalan beruntun pada *Flexible Line*, *Normal Line*, dan *Lines of Resistance* sekaligus?",
      "options": [
        "Stressor menghantam langsung Basic Structure (Core) sehingga energi penopang hidup habis dan berisiko kematian/kolaps total sistem",
        "Stressor ekstrapersonal berubah wujud menjadi dukungan interpersonal yang positif",
        "Garis pertahanan fleksibel langsung tumbuh dua kali lebih tebal secara otomatis",
        "Tingkat reconstitution pasien otomatis meningkat jauh melampaui kondisi sehat awal",
        "Pasien berpindah seketika ke fase pencegahan primer tanpa membutuhkan tindakan medis"
      ],
      "correct": 0,
      "answerText": "Stressor menghantam langsung Basic Structure (Core) sehingga energi penopang hidup habis dan berisiko kematian/kolaps total sistem",
      "explanation": "Core itu pertahanan nyawa terakhir! Kalau ketiga lingkaran pelindungnya jebol tanpa mampu menahannya, energi dasar kehidupan terancam—secara klinis bisa syok berat, gagal organ, hingga kematian.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 337,
      "text": "[Kasus] Ibu Dewi (56 tahun) baru didiagnosis diabetes dan panik mendengar cerita tetangga soal amputasi. Perawat memberikan penjelasan jernih, memastikan kadar gula terkontrol lewat obat, serta memfasilitasi konsultasi gizi. Upaya menenangkan gejala panik & menstabilkan gula darah yang sudah naik ini adalah...",
      "options": [
        "Pembentukan garis pertahanan fleksibel tanpa menyentuh garis resistensi",
        "Penambahan stressor intrapersonal agar Ibu Dewi lebih waspada setiap hari",
        "Pencegahan Primer karena Ibu Dewi belum pernah mendengar kata diabetes",
        "Pencegahan Tersier murni tanpa ada keterkaitan dengan kontrol gula darah saat ini",
        "Pencegahan Sekunder untuk meredakan reaksi stres & gejala metabolik yang sudah muncul"
      ],
      "correct": 4,
      "answerText": "Pencegahan Sekunder untuk meredakan reaksi stres & gejala metabolik yang sudah muncul",
      "explanation": "Reaksinya sudah terjadi (panik + gula darah terganggu). Menangani krisis gejala awal dan menstabilkan kondisi ini adalah inti dari pencegahan sekunder.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 338,
      "text": "Dalam proses pengkajian keperawatan berbasis Neuman, kenapa perawat wajib menanyakan *persepsi klien* terhadap stressor dan bukan cuma memercayai hasil observasi perawat sendiri?",
      "options": [
        "Supaya pasien bisa menuliskan sendiri resep obat yang ingin dibawa pulang",
        "Karena perawat tidak dibekali kompetensi membaca hasil pemeriksaan tanda vital",
        "Karena semua observasi objektif perawat bersifat sekunder dalam model sistem",
        "Karena makna suatu peristiwa bagi klien ikut menentukan apakah peristiwa itu menjadi stressor berat atau biasa saja bagi sistemnya",
        "Agar perawat tidak perlu menanyakan riwayat stressor interpersonal pasien"
      ],
      "correct": 3,
      "answerText": "Karena makna suatu peristiwa bagi klien ikut menentukan apakah peristiwa itu menjadi stressor berat atau biasa saja bagi sistemnya",
      "explanation": "Di Neuman ada prinsip membandingkan persepsi perawat & persepsi klien! Misalnya perawat mikir jadwal operasi itu biasa, tapi buat klien itu berarti ancaman nafkah keluarganya—persepsi inilah yang menentukan derajat reaksi.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 339,
      "text": "Jika dibandingkan dengan model Roy yang memakai istilah *stimuli fokal, kontekstual, residual*, bagaimana Betty Neuman mengelompokkan gangguan yang datang ke klien?",
      "options": [
        "Berdasarkan jumlah subsistem biologis: regulator dan cognator saja",
        "Berdasarkan tipe kenyamanan: relief, ease, dan transcendence",
        "Berdasarkan asal lokasinya terhadap batas sistem klien: intrapersonal, interpersonal, dan ekstrapersonal",
        "Berdasarkan warna pencahayaan ruangan: biru, kuning, dan merah",
        "Berdasarkan urutan fase wawancara: orientasi, identifikasi, dan eksploitasi"
      ],
      "correct": 2,
      "answerText": "Berdasarkan asal lokasinya terhadap batas sistem klien: intrapersonal, interpersonal, dan ekstrapersonal",
      "explanation": "Ciri khas Neuman itu klasifikasi arah/asal stressor (intra = dalam diri, inter = antarorang dekat, ekstra = luar struktur luas), beda dengan Roy yang mengklasifikasi kekuatan fokus rangsangnya (fokal-kontekstual-residual).",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 340,
      "text": "[Kasus] Sebuah kelompok tani membentuk pos cek kesehatan mandiri tiap bulan, saling ingatkan jadwal minum obat hipertensi, dan gotong royong bikin tempat cuci tangan plus gudang pestisida terpisah dari rumah. Dari kaca mata pencegahan Neuman, inisiatif gotong royong penguatan lingkungan aman sebelum paparan baru terjadi ini paling mencerminkan...",
      "options": [
        "Stressor ekstrapersonal yang merusak keharmonisan desa",
        "Pencegahan Primer kolektif berbasis penguatan garis fleksibel komunitas",
        "Pencegahan Sekunder di ruang perawatan intensif rumah sakit",
        "Pencegahan Tersier pascaoperasi jantung terbuka pada seluruh anggota",
        "Kegagalan reconstitusi akibat variabel sosiokultural yang lemah"
      ],
      "correct": 1,
      "answerText": "Pencegahan Primer kolektif berbasis penguatan garis fleksibel komunitas",
      "explanation": "Pisahin gudang pestisida & sediain tempat cuci tangan biar paparan racun nggak kejadian itu penguatan lingkungan hulu—tepat di kategori pencegahan primer kolektif!",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 341,
      "text": "Apakah sebuah stressor menurut Betty Neuman *selalu* bermakna negatif atau merusak bagi klien?",
      "options": [
        "Stressor intrapersonal selalu positif, sedangkan stressor ekstrapersonal selalu fatal",
        "Stressor hanya dianggap positif apabila pasien tidak memiliki garis normal",
        "Tidak selalu; stressor pada dasarnya netral dan dampaknya bisa positif (membangun/menantang tumbuh) atau negatif tergantung respons dan kekuatan pertahanan klien",
        "Semua stressor bersifat negatif kecuali yang berasal dari konflik interpersonal",
        "Ya, setiap stressor sekecil apa pun pasti langsung merobek Basic Structure pasien"
      ],
      "correct": 2,
      "answerText": "Tidak selalu; stressor pada dasarnya netral dan dampaknya bisa positif (membangun/menantang tumbuh) atau negatif tergantung respons dan kekuatan pertahanan klien",
      "explanation": "Penting diingat nih: secara konseptual, stressor di Neuman itu stimulus pemicu ketegangan yang netral. Kayak naik jabatan atau lahirnya bayi baru—kalau pertahanannya kuat bisa jadi pertumbuhan positif; kalau kewalahan baru jadi distres.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 342,
      "text": "Bagaimana hubungan variabel *perkembangan (developmental)* di dalam sistem Neuman memengaruhi cara perawat memilih edukasi?",
      "options": [
        "Tahap usia dan tugas perkembangan (balita, remaja, lansia) mengubah kepekaan terhadap stressor maupun cara penyampaian pencegahan yang paling nyambung",
        "Semua kelompok usia wajib menerima bentuk pencegahan sekunder yang persis identik",
        "Variabel perkembangan melarang keterlibatan keluarga saat edukasi kesehatan berlangsung",
        "Usia lanjut membuat stressor interpersonal tidak lagi memengaruhi tekanan darah",
        "Variabel perkembangan hanya berlaku untuk anak di bawah lima tahun dan otomatis berhenti saat dewasa"
      ],
      "correct": 0,
      "answerText": "Tahap usia dan tugas perkembangan (balita, remaja, lansia) mengubah kepekaan terhadap stressor maupun cara penyampaian pencegahan yang paling nyambung",
      "explanation": "Stressor yang dihadapi remaja SMA (identitas, pergaulan) beda jauh dari lansia (pensiun, penurunan fisik). Variabel perkembangan bikin perawat menyesuaikan level bahasa, media, dan sasaran intervensinya.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 343,
      "text": "[Kasus] Perawat bangsal sering menunda jam makan siang karena pasien membludak, lalu mulai gampang marah ke rekan kerja dan akhirnya salah mencatat jam pemberian obat. Dalam pengkajian Neuman pada diri perawat, urutan interaksinya yang paling tepat adalah...",
      "options": [
        "Pencegahan tersier otomatis selesai begitu perawat salah mencatat jam obat",
        "Stressor interpersonal menyebabkan pasien membludak dari luar rumah sakit",
        "Variabel spiritual perawat menghancurkan basic core pasien di ruang rawat",
        "Reconstitution berhasil menaikkan garis pertahanan normal seluruh tim bangsal",
        "Stressor ekstrapersonal (beban pasien tinggi) -> melemahkan variabel fisiologis (lapar/lelah) & garis fleksibel -> memicu reaksi stressor interpersonal (emosi ke rekan) dan insiden kerja"
      ],
      "correct": 4,
      "answerText": "Stressor ekstrapersonal (beban pasien tinggi) -> melemahkan variabel fisiologis (lapar/lelah) & garis fleksibel -> memicu reaksi stressor interpersonal (emosi ke rekan) dan insiden kerja",
      "explanation": "Kelihatan banget efek domino lintas variabel di sistem terbuka: beban struktural luar (ekstra) menggerus tubuh (fisio) & menipiskan bumper fleksibel, terus nular jadi konflik (interpersonal) dan rawan error!",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 344,
      "text": "Mana contoh intervensi keperawatan yang PALING tepat menggambarkan kombinasi *Pencegahan Primer, Sekunder, dan Tersier* secara utuh pada kasus pekerja las yang rentan trauma mata?",
      "options": [
        "Primer: salahkan pekerja; Sekunder: tutup bengkel las; Tersier: larang penggunaan pelindung wajah",
        "Primer: wajibkan kacamata pelindung sebelum kerja; Sekunder: irigasi mata darurat & periksa kornea saat kena percikan; Tersier: rehabilitasi penglihatan & penyesuaian ulang posisi kerja pascapulih",
        "Primer: rawat inap ICU; Sekunder: fisioterapi pulang; Tersier: ukur ketajaman penglihatan saat baru masuk kerja",
        "Primer: rehabilitasi pascaoperasi; Sekunder: wajibkan kacamata baru; Tersier: tunggu keluhan nyeri muncul lagi",
        "Primer: operasi kornea mendadak; Sekunder: bagi brosur selamat bekerja; Tersier: biarkan pekerja berhenti total tanpa dukungan"
      ],
      "correct": 1,
      "answerText": "Primer: wajibkan kacamata pelindung sebelum kerja; Sekunder: irigasi mata darurat & periksa kornea saat kena percikan; Tersier: rehabilitasi penglihatan & penyesuaian ulang posisi kerja pascapulih",
      "explanation": "Tiga-tiganya harus sesuai kronologi reaksi! Pra-kejadian (APD) = primer; pas udah kejadian percikan (irigasi/diagnostik) = sekunder; udah stabil & cegah cacat/ulang (rehab & atur ulang kerja) = tersier.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 345,
      "text": "Mengapa model Betty Neuman dianggap sangat ramah dipakai dalam praktik kolaborasi interprofesional (lintas profesi kesehatan)?",
      "options": [
        "Karena model Neuman berfokus penuh pada perbaikan alat laboratorium medis",
        "Karena Neuman mewajibkan dokter hanya bekerja di pencegahan tersier saja",
        "Karena teori ini meniadakan seluruh batas kewenangan hukum setiap profesi kesehatan",
        "Karena lima variabel klien dan tiga tingkat pencegahannya memberi kerangka bahasa bersama bagi dokter, perawat, psikolog, ahli gizi, hingga pekerja sosial",
        "Karena hanya tenaga perawat yang mampu melihat stressor ekstrapersonal di komunitas"
      ],
      "correct": 3,
      "answerText": "Karena lima variabel klien dan tiga tingkat pencegahannya memberi kerangka bahasa bersama bagi dokter, perawat, psikolog, ahli gizi, hingga pekerja sosial",
      "explanation": "Salah satu kekuatan Neuman yang disukai lintas profesi adalah petanya yang sistemik & universal—ahli gizi bisa pegang nutrisi variabel fisiologis, psikolog di psikologis, pekerja sosial di ekstrapersonal, perawat ngerangkai keseluruhannya!",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    }
  ],
  "BAB 11": [
    {
      "id": 346,
      "text": "Kenapa sih Katharine Kolcaba akhirnya terdorong merumuskan *Comfort Theory* sebagai teori rentang menengah (*middle-range theory*)?",
      "options": [
        "Karena hanya pasien perawatan paliatif yang berhak mendapatkan intervensi nonfarmakologis",
        "Karena Florence Nightingale melarang perawat memperhatikan rasa nyaman pasien di ruang bedah",
        "Karena obat analgesik modern dinilai tidak pernah efektif mengatasi nyeri akut pascaoperasi",
        "Karena istilah 'kenyamanan' sering banget diucapin perawat, tapi belum punya kerangka struktur dan alat ukur yang sistematis secara ilmiah",
        "Karena Kolcaba ingin menghapus konsep komunikasi terapeutik dari kurikulum keperawatan"
      ],
      "correct": 3,
      "answerText": "Karena istilah 'kenyamanan' sering banget diucapin perawat, tapi belum punya kerangka struktur dan alat ukur yang sistematis secara ilmiah",
      "explanation": "Di PPT dosen & buku dijelasin: kata 'comfort' itu sejatinya udah akrab banget di mulut perawat, tapi dulunya masih kabur dan nggak terukur. Kolcaba merapikannya biar bisa diasesmen, diintervensi, dan dievaluasi pakai instrumen jelas.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 347,
      "text": "Kolcaba ngerangkai tiga bentuk kenyamanan (*Relief, Ease, Transcendence*) dengan mensintesis pemikiran tiga pakar keperawatan terdahulu. Urutan pasangan yang paling tepat adalah...",
      "options": [
        "Relief <- Florence Nightingale; Ease <- Hildegard Peplau; Transcendence <- Dorothea Orem",
        "Relief <- Ida Jean Orlando; Ease <- Virginia Henderson; Transcendence <- Paterson & Zderad",
        "Relief <- Paterson & Zderad; Ease <- Ida Jean Orlando; Transcendence <- Virginia Henderson",
        "Relief <- Betty Neuman; Ease <- Sister Callista Roy; Transcendence <- Nola J. Pender",
        "Relief <- Gerald Caplan; Ease <- Hans Selye; Transcendence <- Albert Bandura"
      ],
      "correct": 1,
      "answerText": "Relief <- Ida Jean Orlando; Ease <- Virginia Henderson; Transcendence <- Paterson & Zderad",
      "explanation": "Ini detail emas di slide sumber teoretis Kolcaba! Relief (butuh spesifik terpenuhi) berakar dari Orlando; Ease (tenang puas) dari Henderson; Transcendence (melampaui masalah) dari teori humanistik Paterson & Zderad.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 348,
      "text": "Struktur taksonomi kenyamanan Kolcaba (*Taxonomic Structure of Comfort*) membentuk matriks berisi berapa sel, dan terdiri dari dimensi apa aja?",
      "options": [
        "9 sel: perkalian 3 tingkat pencegahan (Primer, Sekunder, Tersier) x 3 stressor Neuman",
        "14 sel: seluruh 14 kebutuhan dasar manusia yang diurutkan dari pernapasan sampai belajar",
        "12 sel: perkalian 3 bentuk kenyamanan (Relief, Ease, Transcendence) x 4 konteks pengalaman (Fisik, Psikospiritual, Lingkungan, Sosiokultural)",
        "10 sel: 5 cara pandang agen Orem x 2 jenis perilaku promosi kesehatan Pender",
        "8 sel: 4 fase interpersonal Peplau x 2 jenis lingkungan pelayanan rumah sakit"
      ],
      "correct": 2,
      "answerText": "12 sel: perkalian 3 bentuk kenyamanan (Relief, Ease, Transcendence) x 4 konteks pengalaman (Fisik, Psikospiritual, Lingkungan, Sosiokultural)",
      "explanation": "Matriks 3x4 = 12 sel Kolcaba itu jantung teorinya: barisnya 4 konteks (Fisik, Psikospiritual, Lingkungan, Sosiokultural), kolomnya 3 tipe (Relief, Ease, Transcendence).",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 349,
      "text": "[Kasus] Pak Darmo meringis hebat gara-gara nyeri luka operasi hernia (skala 7). Begitu perawat kasih suntikan analgesik sesuai program dan 20 menit kemudian nyerinya turun jadi skala 2, kenyamanan yang tercapai ini tergolong...",
      "options": [
        "Relief dalam konteks Fisik",
        "Transcendence dalam konteks Sosiokultural",
        "Institutional Integrity klinis",
        "Ease dalam konteks Lingkungan",
        "Health-Seeking Behavior eksternal"
      ],
      "correct": 0,
      "answerText": "Relief dalam konteks Fisik",
      "explanation": "Ada kebutuhan fisik spesifik yang mendesak (nyeri hebat skala 7), terus teratasi oleh intervensi analgesik -> itu Relief konteks Fisik!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 350,
      "text": "[Kasus] Sebelum operasi besok pagi, Mbak Sari gelisah nggak bisa merem karena bingung bakal diapain di ruang OK. Setelah perawat datang ngobrol tenang, ngejelasin alur anestesi pelan-pelan, dan mastiin kamarnya sejuk serta lampunya diredupin, Mbak Sari bilang 'Alhamdulillah sekarang jauh lebih tenang, Sus'. Kondisi tenang puas tanpa gangguan mendadak ini disebut...",
      "options": [
        "Stressor ekstrapersonal yang dipicu oleh cahaya ruangan yang redup",
        "Transcendence karena pasien sudah menerima sakit terminal seumur hidup",
        "Relief fisik karena nyeri pascaoperasi sudah menghilang total",
        "Over-sedasi farmakologis akibat kurangnya komunikasi terapeutik",
        "Ease (ketenangan & kepuasan) lintas konteks psikospiritual serta lingkungan"
      ],
      "correct": 4,
      "answerText": "Ease (ketenangan & kepuasan) lintas konteks psikospiritual serta lingkungan",
      "explanation": "Ease itu keadaan tenang, nyaman, bebas cemas/gelisah—bersifat proaktif & preventif biar pasien nggak tegang. Penjelasan menenangkan (psikospiritual) + atur kamar redup sejuk (lingkungan) sukses bawa ke Ease!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 351,
      "text": "[Kasus] Bu Lastri kena radang sendi berat yang bikin jarinya tetap ngilu meski udah minum obat dosis aman, tapi berkat bimbingan doa, hobi melukis bersama komunitas, dan rasa syukur, beliau bilang 'Nyerinya masih ada, tapi hidup saya tetap penuh warna dan bermakna'. Capaian tertinggi ini namanya...",
      "options": [
        "Transcendence",
        "Technical comfort",
        "Ease pasif",
        "Basic conditioning",
        "Relief reaktif"
      ],
      "correct": 0,
      "answerText": "Transcendence",
      "explanation": "Ketika sumber sakit atau keterbatasannya nggak bisa dihapus 100%, tapi pasien mampu bangkit melampaui keterbatasan itu lewat makna hidup & kekuatan batin -> itulah Transcendence!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 352,
      "text": "Dalam 4 konteks kenyamanan Kolcaba, pencahayaan kamar yang silau, bau disinfektan menyengat, suhu AC terlalu dingin, dan bunyi alarm monitor yang bising masuk ke konteks...",
      "options": [
        "Fisik (Physical)",
        "Psikospiritual (Psychospiritual)",
        "Sosiokultural (Sociocultural)",
        "Fisiologis-regulator",
        "Lingkungan (Environmental)"
      ],
      "correct": 4,
      "answerText": "Lingkungan (Environmental)",
      "explanation": "Segala sesuatu di luar diri yang menyangkut kondisi fisik sekitar pasien—suara, cahaya, suhu, bau, perabot, kebersihan—masuk ke konteks Lingkungan.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 353,
      "text": "Kalau pasien nggak ngerti bahasa medis di lembar persetujuan tindakan, kangen adat kampungnya, dan butuh pendampingan keluarga dekat saat dirawat, perawat lagi ngadepin kebutuhan kenyamanan di konteks...",
      "options": [
        "Teknis prosedural",
        "Fisik (Physical)",
        "Lingkungan (Environmental)",
        "Sosiokultural (Sociocultural)",
        "Psikospiritual (Psychospiritual)"
      ],
      "correct": 3,
      "answerText": "Sosiokultural (Sociocultural)",
      "explanation": "Bahasa, relasi keluarga, tradisi budaya, rasa dihargai secara sosial, hingga dukungan finansial/informasi berada pada konteks Sosiokultural.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 354,
      "text": "Apa sih yang masuk ke konteks *Psikospiritual* di dalam matriks Kolcaba?",
      "options": [
        "Ketersediaan penerjemah bahasa daerah dan jaminan asuransi keluarga pasien",
        "Suhu ruangan, ventilasi silang kamar perawatan, dan warna dinding bangsal",
        "Kesadaran diri, harga diri, makna hidup, seksualitas, serta hubungan dengan tatanan atau kekuatan yang lebih tinggi",
        "Rasio jumlah tempat tidur perawat di instalasi gawat darurat",
        "Kadar elektrolit natrium-kalium darah serta keseimbangan asam basa tubuh"
      ],
      "correct": 2,
      "answerText": "Kesadaran diri, harga diri, makna hidup, seksualitas, serta hubungan dengan tatanan atau kekuatan yang lebih tinggi",
      "explanation": "Psikospiritual itu gabungan dimensi internal batin: konsep diri, harga diri, ketakutan/harapan, arti hidup, sampai koneksi spiritual kepada Tuhan/kekuatan luhur.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 355,
      "text": "Dalam skema 6 langkah kerangka konseptual *Comfort Theory*, setelah *Enhanced Comfort* (kenyamanan meningkat) berhasil dicapai oleh pasien, hal ini langsung mendorong munculnya komponen ke-5 yang disebut...",
      "options": [
        "Basic Conditioning Factors",
        "Health-Seeking Behaviors (HSBs)",
        "Immediate Competing Demands",
        "Flexible Line of Defense",
        "Normal Line of Defense"
      ],
      "correct": 1,
      "answerText": "Health-Seeking Behaviors (HSBs)",
      "explanation": "Alur 6 konsep Kolcaba runtut: (1) Health Care Needs -> (2) Comforting Interventions -> dipengaruhi (3) Intervening Variables -> (4) Enhanced Comfort -> (5) Health-Seeking Behaviors (HSBs) -> (6) Institutional Integrity!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 356,
      "text": "Kolcaba membagi *Health-Seeking Behaviors (HSBs)* hasil dari meningkatnya kenyamanan jadi tiga wujud utama. Ketiganya adalah...",
      "options": [
        "Stimulus fokal, stimulus kontekstual, dan stimulus residual",
        "Wholly compensatory, partly compensatory, dan supportive-educative",
        "Perilaku internal (penyembuhan imun/fisiologis), perilaku eksternal (kepatuhan obat/aktivitas), dan kematian damai (peaceful death)",
        "Orientasi, identifikasi, dan eksploitasi",
        "Pencegahan primer, pencegahan sekunder, dan pencegahan tersier"
      ],
      "correct": 2,
      "answerText": "Perilaku internal (penyembuhan imun/fisiologis), perilaku eksternal (kepatuhan obat/aktivitas), dan kematian damai (peaceful death)",
      "explanation": "Ini uniknya Kolcaba! HSBs itu nggak cuma pasien rajin olahraga atau minum obat (eksternal), tapi juga pemulihan sel & fungsi organ di dalam tubuh (internal) serta peaceful death buat pasien menjelang ajal!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 357,
      "text": "Langkah keenam (puncak organisasi) di kerangka konseptual Kolcaba disebut *Institutional Integrity*, yang artinya...",
      "options": [
        "Layanan kesehatan memiliki nilai, kebijakan, dan praktik terbaik (best practices & best policies) yang bermutu tinggi, etis, dan berkelanjutan sehingga hasil pasien serta staf sama-sama baik",
        "Rumah sakit selalu menjaga gedung tetap terkunci agar pasien tidak pulang sebelum tagihan lunas",
        "Nilai akreditasi rumah sakit hanya dihitung dari seberapa mahal tarif kamar VIP",
        "Perawat wajib mengikuti jadwal tugas yang sama persis meski sarana medis rusak berat",
        "Seluruh keputusan klinis pasien diserahkan ke bagian pemasaran dan humas rumah sakit"
      ],
      "correct": 0,
      "answerText": "Layanan kesehatan memiliki nilai, kebijakan, dan praktik terbaik (best practices & best policies) yang bermutu tinggi, etis, dan berkelanjutan sehingga hasil pasien serta staf sama-sama baik",
      "explanation": "Institutional Integrity berarti institusi punya budaya mutu berbasis bukti, kebijakan beretika, kepuasan pasien tinggi, biaya terkendali, dan perawat juga sejahtera—semua pihak diuntungkan!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 358,
      "text": "Tindakan memberi analgesik tepat waktu, mengatur suhu ruangan, mengecek keseimbangan cairan, dan memosisikan tubuh pasien secara ergonomis tergolong jenis intervensi kenyamanan...",
      "options": [
        "Institutional Policy Auditing",
        "Surrogate Role Counseling",
        "Coaching (Pembinaan Komunikasi)",
        "Comfort Food for the Soul",
        "Technical Comfort Measures (Tindakan Kenyamanan Teknis)"
      ],
      "correct": 4,
      "answerText": "Technical Comfort Measures (Tindakan Kenyamanan Teknis)",
      "explanation": "Semua langkah menjaga homeostasis fisik dan fungsi tubuh secara teknis-klinis masuk golongan Technical Comfort Measures.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 359,
      "text": "Kalau perawat duduk nemenin pasien, ngasih informasi prosedural yang jujur, ngeredain kecemasan, dan ngebantu bikin harapan realistis saat mengambil keputusan medis, itu termasuk jenis intervensi Kolcaba yang mana?",
      "options": [
        "Negative Feedback Looping",
        "Coaching",
        "Wholly Compensatory Action",
        "Comfort Food for the Soul",
        "Technical Comfort Measures"
      ],
      "correct": 1,
      "answerText": "Coaching",
      "explanation": "Coaching di Comfort Theory berpusat pada komunikasi terapeutik edukatif: ngasih info biar jelas, mendengarkan kekhawatiran, membesarkan harapan realistis, dan ngebantu perencanaan pemulihan.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 360,
      "text": "Istilah unik *'Comfort Food for the Soul'* yang dipopulerkan Kolcaba menunjuk pada intervensi seperti...",
      "options": [
        "Pembagian kupon makan siang gratis bagi keluarga yang menunggu di luar IGD",
        "Penyuluhan gizi seimbang berbasis piring makan empat sehat lima sempurna",
        "Pemasangan infus nutrisi parenteral total bagi pasien pascabedah saluran cerna",
        "Sentuhan terapeutik penuh perhatian, pijat lembut, musik menenangkan, humor hangat yang wajar, pendampingan doa, dan kehadiran tulus",
        "Pemberian makanan tinggi kalori lewat selang nasogastrik tiap dua jam sekali"
      ],
      "correct": 3,
      "answerText": "Sentuhan terapeutik penuh perhatian, pijat lembut, musik menenangkan, humor hangat yang wajar, pendampingan doa, dan kehadiran tulus",
      "explanation": "Bukan makanan buat perut, melainkan 'makanan buat jiwa'! Contohnya genggaman tangan penuh empati, pijat ringan, memutarkan murotal/musik lembut kesukaan pasien, atau sekadar hadir tulus tanpa terburu-buru.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 361,
      "text": "Instrumen klasik paling terkenal rancangan Katharine Kolcaba untuk ngukur tingkat kenyamanan pasien secara kuantitatif adalah...",
      "options": [
        "Nursing Services Delivery Index",
        "Coxcomb Mortality Polar Area Chart",
        "Health-Promoting Lifestyle Profile (HPLP-II)",
        "Process Recording Interpersonal Scale",
        "General Comfort Questionnaire (GCQ)"
      ],
      "correct": 4,
      "answerText": "General Comfort Questionnaire (GCQ)",
      "explanation": "Kolcaba merancang General Comfort Questionnaire (GCQ) dan adaptasi pendeknya biar variabel 'nyaman' yang tadinya abstrak bisa terukur valid dalam riset maupun evaluasi bangsal.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 362,
      "text": "Bagaimana cara perawat menerapkan *Comfort Theory* kalau pasiennya nggak bisa ngomong atau punya demensia berat sehingga nggak mungkin ngisi kuesioner GCQ sendiri?",
      "options": [
        "Menunda seluruh intervensi kenyamanan sampai pasien bisa membaca kuesioner 48 item",
        "Memberikan obat tidur dosis maksimal terus-menerus agar pasien tidak bergerak",
        "Memakai instrumen observasi perilaku seperti Comfort Behaviors Checklist serta melibatkan pengamatan keluarga dekat",
        "Menganggap pasien tersebut tidak memiliki kebutuhan kenyamanan di keempat konteks",
        "Cukup menilai kenyamanan dari jenis kamar perawatan yang ditempati pasien"
      ],
      "correct": 2,
      "answerText": "Memakai instrumen observasi perilaku seperti Comfort Behaviors Checklist serta melibatkan pengamatan keluarga dekat",
      "explanation": "Kolcaba nyiapin Comfort Behaviors Checklist buat pasien non-verbal, bayi, koma ringan, atau demensia: kita amati ekspresi wajah rileks, napas teratur, tidak merintih/gelisah, dan konfirmasi ke keluarga.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 363,
      "text": "[Kasus] Seorang perawat berinisiatif menyarankan penambahan dosis sedatif ekstra biar pasien lansia yang gelisah langsung tertidur pulas sepanjang malam sehingga bangsal tenang. Dilihat dari etika *Comfort Theory* Kolcaba, kenapa tindakan ini berisiko salah kaprah?",
      "options": [
        "Karena pasien lansia tidak diizinkan tidur lebih dari dua jam di malam hari",
        "Karena kenyamanan nggak boleh mengorbankan keselamatan (risiko jatuh/depresi napas) dan otonomi sadar pasien; seharusnya dicari dulu akar ketidaknyamanannya (misal nyeri, takut gelap, atau pengen BAK)",
        "Karena skor kenyamanan Kolcaba mewajibkan pasien selalu dalam keadaan terjaga penuh",
        "Karena sedatif adalah bagian dari Comfort Food for the Soul yang dilarang di bangsal",
        "Karena rasa gelisah lansia otomatis merupakan tanda sudah tercapainya Transcendence"
      ],
      "correct": 1,
      "answerText": "Karena kenyamanan nggak boleh mengorbankan keselamatan (risiko jatuh/depresi napas) dan otonomi sadar pasien; seharusnya dicari dulu akar ketidaknyamanannya (misal nyeri, takut gelap, atau pengen BAK)",
      "explanation": "Catatan etika penting di buku FTK: 'Tenang diam karena sedasi berlebihan' bukan kenyamanan sejati! Keselamatan pasien, fungsi kognitif, dan otonomi nggak boleh dikorbankan demi kepraktisan shift malam.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 364,
      "text": "Dalam 6 konsep Kolcaba, apa peran *Intervening Variables* sebelum *Comforting Interventions* berubah jadi *Enhanced Comfort*?",
      "options": [
        "Hambatan fisik lingkungan berupa suara bising monitor di ruang perawatan intensif",
        "Kesalahan alat ukur rumah sakit yang wajib dibuang dari catatan rekam medis",
        "Perubahan jadwal dinas perawat yang terjadi di tengah semester akademik",
        "Faktor latar belakang yang ikut memengaruhi kuat-tidaknya hasil intervensi (seperti usia, dukungan sosial, sikap, pengalaman masa lalu, kondisi finansial, dan prognosis penyakit)",
        "Tindakan pembedahan tambahan yang diminta oleh dokter penanggung jawab pasien"
      ],
      "correct": 3,
      "answerText": "Faktor latar belakang yang ikut memengaruhi kuat-tidaknya hasil intervensi (seperti usia, dukungan sosial, sikap, pengalaman masa lalu, kondisi finansial, dan prognosis penyakit)",
      "explanation": "Intervening variables itu faktor penyela/pengaruh yang relatif sulit diubah perawat dalam sekejap (misal usia sepuh, kondisi ekonomi, prognosis berat, atau trauma medis masa lalu), tapi harus diperhitungkan supaya intervensi pas sasaran!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 365,
      "text": "Kenapa di soal refleksi & buku FTK ditekankan bahwa skor *Comfort Scale (0–10)* atau GCQ tetap perlu dipadukan dengan dialog makna bersama pasien?",
      "options": [
        "Karena angka skor 5 bisa berarti 'takut biaya nafkah keluarga' pada pasien A dan 'nyeri fisik pascaoperasi' pada pasien B—perawat perlu tahu makna personal di balik skornya",
        "Karena dialog lisan membuat perawat tidak perlu menulis dokumentasi keperawatan apa pun",
        "Karena semua pasien akan selalu memberi skor sepuluh jika ditanya langsung oleh perawat",
        "Karena pasien pada umumnya tidak memahami cara berhitung dari nol sampai sepuluh",
        "Karena kuesioner hanya dipakai di negara Barat dan tidak bisa diterjemahkan ke bahasa Indonesia"
      ],
      "correct": 0,
      "answerText": "Karena angka skor 5 bisa berarti 'takut biaya nafkah keluarga' pada pasien A dan 'nyeri fisik pascaoperasi' pada pasien B—perawat perlu tahu makna personal di balik skornya",
      "explanation": "Angka skor memberi ukuran cepat, tapi kata-kata pasien ngasih tahu *konteks* dan *akar* masalahnya! Dua pasien dengan skor nyaman sama-sama 4 bisa punya kebutuhan intervensi yang bertolak belakang.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 366,
      "text": "Dalam layanan perawatan paliatif pasien kanker stadium lanjut, bentuk kenyamanan mana yang paling menonjol menjadi tujuan utama saat kesembuhan fisik nggak lagi memungkinkan?",
      "options": [
        "Pemisahan total pasien dari anggota keluarganya supaya ruangan terasa lebih sepi",
        "Transcendence serta pencapaian peaceful death sebagai bagian bermakna dari Health-Seeking Behaviors",
        "Penghentian total seluruh intervensi Coaching dan Comfort Food for the Soul",
        "Pencapaian Relief fisik mutlak dengan cara membius pasien sampai tidak sadar penuh selama berminggu-minggu",
        "Penghapusan seluruh riwayat penyakit kronis melalui pembedahan ulang darurat"
      ],
      "correct": 1,
      "answerText": "Transcendence serta pencapaian peaceful death sebagai bagian bermakna dari Health-Seeking Behaviors",
      "explanation": "Di ranah paliatif, teori Kolcaba bersinar banget: ketika obat nggak mampu menghapus penyakitnya, perawat tetap bisa mendampingi pasien mencapai Transcendence—menemukan makna, kedamaian batin, dan peaceful death yang bermartabat.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 367,
      "text": "Apa hubungan antara kenyamanan pasien dengan kesejahteraan kerja perawat di konsep *Institutional Integrity*?",
      "options": [
        "Untuk membuat pasien nyaman, institusi harus menambah jam lembur perawat tanpa kompensasi",
        "Kenyamanan perawat sama sekali tidak memengaruhi kualitas Comfort Food for the Soul bagi pasien",
        "Perawat harus mengorbankan keselamatan dirinya sendiri sebagai syarat sah Coaching",
        "Kenyamanan pasien berjalan beriringan dengan lingkungan kerja perawat yang aman, sehat, dan didukung kebijakan terbaik—perawat yang kelelahan kronis sulit memberi kenyamanan holistik",
        "Institutional Integrity hanya mengukur tingkat kepuasan direktur utama dan pemegang saham RS"
      ],
      "correct": 3,
      "answerText": "Kenyamanan pasien berjalan beriringan dengan lingkungan kerja perawat yang aman, sehat, dan didukung kebijakan terbaik—perawat yang kelelahan kronis sulit memberi kenyamanan holistik",
      "explanation": "Kolcaba jeli banget melihat ekosistem RS: 'comfort-oriented care' nggak bakal langgeng kalau perawatnya sendiri stres dan tertekan. Institutional Integrity menyatukan kesejahteraan pasien sekaligus staf!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 368,
      "text": "Kenapa *Ease* yang berakar pada Virginia Henderson dianggap bersifat lebih proaktif/preventif ketimbang *Relief* yang berakar pada Ida Jean Orlando?",
      "options": [
        "Karena Relief bereaksi mengatasi kebutuhan spesifik yang sudah telanjur muncul menyiksa, sedangkan Ease menata kondisi tenang-nyaman agar kecemasan atau ketidaknyamanan baru tidak meledak",
        "Karena Ease hanya bisa dicapai oleh pasien setelah keluar dari rumah sakit selama enam bulan",
        "Karena Relief tidak memerlukan tindakan keperawatan teknis seperti obat maupun posisi tubuh",
        "Karena Henderson melarang perawat menolong pasien yang sedang mengalami nyeri akut",
        "Karena Orlando hanya bekerja di ruang rawat anak sedangkan Henderson bekerja di ruang bersalin"
      ],
      "correct": 0,
      "answerText": "Karena Relief bereaksi mengatasi kebutuhan spesifik yang sudah telanjur muncul menyiksa, sedangkan Ease menata kondisi tenang-nyaman agar kecemasan atau ketidaknyamanan baru tidak meledak",
      "explanation": "Cerdas banget pembedanya: Relief = respon reaktif pas masalah spesifik nongol (haus -> dikasih minum, nyeri -> dikasih obat); Ease = ngebangun kondisi santai, aman, & bebas khawatir supaya pasien nyaman berfungsi!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 369,
      "text": "Dua karya buku monumental Katharine Kolcaba yang memantapkan *Comfort Theory* dalam praktik & riset terbit pada tahun...",
      "options": [
        "1971 (Nursing: Concepts of Practice) dan 1979 (General System Theory)",
        "1944 (Basic Needs of Nursing) dan 1964 (Prevention in Psychiatry)",
        "1859 (Notes on Nursing) dan 1952 (Interpersonal Relations in Nursing)",
        "1996 (Health Promotion Model) dan 2014 (UU Keperawatan Indonesia)",
        "2003 (Comfort Theory and Practice) dan 2006 (Comfort Theory: A Unifying Framework)"
      ],
      "correct": 4,
      "answerText": "2003 (Comfort Theory and Practice) dan 2006 (Comfort Theory: A Unifying Framework)",
      "explanation": "Linimasa publikasi Kolcaba: artikel awal 1991 -> kerangka 1994 -> buku utama 2003 (*Comfort Theory and Practice: A Vision for Holistic Health Care and Research*) & 2006 (*Comfort Theory: A Unifying Framework*).",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 370,
      "text": "[Kasus] Pak Budi (52 tahun), seorang petani jagung yang dirawat karena patah tulang kaki, terus-terusan gelisah mikirin siapa yang bakal panen jagungnya minggu depan. Menurut Kolcaba, jika perawat cuma mengganjal kaki pakai bantal dan ngasih obat nyeri tanpa memediasi jadwal kunjungan pekerja sosial/keluarga soal panennya, maka kebutuhan konteks apa yang terlewat?",
      "options": [
        "Konteks Lingkungan fisik terkait suhu AC ruangan perawatan",
        "Konteks Transcendence pascakematian damai",
        "Konteks Sosiokultural (peran sosial-ekonomi keluarga) dan Psikospiritual (ketenangan batin)",
        "Konteks Teknis farmakologis mengenai dosis antibiotik intravena",
        "Konteks Fisiologis bagian otot jantung sebelah kiri"
      ],
      "correct": 2,
      "answerText": "Konteks Sosiokultural (peran sosial-ekonomi keluarga) dan Psikospiritual (ketenangan batin)",
      "explanation": "Kaki udah nggak nyeri (Fisik Relief beres), tapi pikirannya masih ribut sama urusan sosial-ekonomi keluarga (Sosiokultural) yang bikin batinnya nggak tenang (Psikospiritual). Holistik berarti nyentuh akar kecemasan nyatanya!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 371,
      "text": "Dalam riwayat hidupnya, di mana Katharine Kolcaba menyelesaikan pendidikan doktor (PhD) sekaligus menjadi *Associate Professor Emeritus* tempat *Comfort Theory* berkembang pesat?",
      "options": [
        "PhD di Columbia University dan guru besar di Bennington College Vermont",
        "Pendidikan keperawatan di Kaiserswerth Jerman dan St. Thomas Hospital London",
        "PhD di UCLA dan biarawati aktif di Mount St. Mary's College",
        "PhD di Case Western Reserve University (CWRU) dan Associate Professor Emeritus di University of Akron",
        "PhD di Northwestern University dan dosen selama 40 tahun di Michigan State University"
      ],
      "correct": 3,
      "answerText": "PhD di Case Western Reserve University (CWRU) dan Associate Professor Emeritus di University of Akron",
      "explanation": "Biografi di PPT & Buku: Kolcaba sekolah diploma di St. Luke's Hospital, MSN di University of Virginia, PhD di Case Western Reserve University (CWRU), dan ngajar di University of Akron sebagai Associate Professor Emeritus!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 372,
      "text": "Manakah yang termasuk pergeseran paradigma paling kentara ketika sebuah rumah sakit menerapkan *Comfort Theory* secara konsisten?",
      "options": [
        "Dari asuhan keperawatan mandiri menjadi ketergantungan penuh pada mesin otomatis ruangan",
        "Dari praktik rutinitas berorientasi tugas semata (task-oriented) menuju asuhan berorientasi kenyamanan holistik yang terukur dan berpusat pada pasien",
        "Dari pelayanan berbasis tim multidisiplin menjadi praktik individu tanpa koordinasi antarunit",
        "Dari dokumentasi sistematis berbasis instrumen menjadi penghapusan catatan perkembangan pasien",
        "Dari menghormati otonomi pasien menjadi penentuan seragam aturan kaku untuk semua pasien"
      ],
      "correct": 1,
      "answerText": "Dari praktik rutinitas berorientasi tugas semata (task-oriented) menuju asuhan berorientasi kenyamanan holistik yang terukur dan berpusat pada pasien",
      "explanation": "Slide PPT Kolcaba menyoroti pergeseran besar itu: perawat bukan cuma 'nyentang checklist tugas' (pasang infus beres, ganti balutan beres), tapi memastikan pasien beneran merasakan Relief, Ease, dan Transcendence secara utuh!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 373,
      "text": "[Kasus] Seorang ibu muda habis melahirkan secara sesar menggigil kedinginan dan ngerasa canggung karena nggak ada satu pun anggota keluarganya yang boleh masuk ruang pemulihan sesuai aturan kaku satpam ruangan, padahal ruangannya cukup luas. Intervensi Kolcaba yang paling menyentuh konteks *Lingkungan* sekaligus *Sosiokultural* di momen ini adalah...",
      "options": [
        "Meminta ibu langsung berjalan keliling bangsal dalam sepuluh menit pertama pascaoperasi",
        "Mengunci tirai tempat tidur dan menaikkan volume televisi ruangan sekeras mungkin",
        "Menyelimuti dengan penghangat tubuh/mengatur suhu ruang (Fisik-Lingkungan) sekaligus mengupayakan akses pendampingan pasangan sesuai tata ruang aman (Sosiokultural)",
        "Membacakan hasil statistik kelahiran tahunan rumah sakit di samping ranjang ibu",
        "Melarang perawat mengajak bicara agar ibu fokus pada rasa dinginnya sendiri"
      ],
      "correct": 2,
      "answerText": "Menyelimuti dengan penghangat tubuh/mengatur suhu ruang (Fisik-Lingkungan) sekaligus mengupayakan akses pendampingan pasangan sesuai tata ruang aman (Sosiokultural)",
      "explanation": "Mengatur suhu & selimut hangat nyelesain gangguan fisik-lingkungan (menggigil), sedangkan memperjuangkan kehadiran pendamping tercinta menjawab kebutuhan sosiokultural ibu pascamelahirkan!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 374,
      "text": "Kenapa tindakan kecil seperti merapikan seprai yang kusut, membawakan teh hangat (sesuai diet), dan memutar musik kesukaan pasien di sela-sela rutinitas bangsal dianggap penting banget oleh Kolcaba?",
      "options": [
        "Karena tindakan *Comfort Food for the Soul* dan tata lingkungan langsung memperkuat Enhanced Comfort, yang secara nyata memicu Health-Seeking Behaviors (seperti penyembuhan luka dan kepatuhan)",
        "Karena hanya aspek lingkungan dan selera musik yang tercantum dalam instrumen GCQ",
        "Karena hal itu semata-mata hiburan agar ruangan terlihat fotogenik bagi pengunjung",
        "Karena seprai yang rapi otomatis menggantikan kebutuhan pasien terhadap antibiotik intravena",
        "Karena tindakan tersebut membolehkan perawat melewatkan pemeriksaan tanda vital dan dosis obat"
      ],
      "correct": 0,
      "answerText": "Karena tindakan *Comfort Food for the Soul* dan tata lingkungan langsung memperkuat Enhanced Comfort, yang secara nyata memicu Health-Seeking Behaviors (seperti penyembuhan luka dan kepatuhan)",
      "explanation": "Ini kekuatan teori Kolcaba: hal yang sering dikira 'cuma keramahtamahan biasa' itu ternyata intervensi klinis berbasis bukti! Rasa nyaman memicu penurunan hormon stres, menaikkan imun (HSB internal), & bikin pasien semangat pulih!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 375,
      "text": "Jika pasien menunjukkan keberhasilan mengikuti latihan fisioterapi rutin pasca-pasang pen karena ia merasa nyaman dan yakin dengan penjelasan perawat, sikap aktif pasien ini dalam peta konsep Kolcaba diklasifikasikan sebagai...",
      "options": [
        "Intervening Variables yang menghambat keperawatan",
        "Relief dalam konteks lingkungan fisik",
        "Technical Comfort Measures dari dokter bedah",
        "Stressor intrapersonal pasca-rekonstitusi",
        "Health-Seeking Behaviors (HSBs) — perilaku eksternal"
      ],
      "correct": 4,
      "answerText": "Health-Seeking Behaviors (HSBs) — perilaku eksternal",
      "explanation": "Kepatuhan ikut latihan fisioterapi, minum obat teratur, atau aktif tanya soal gizi pas pulang itu wujud nyata Health-Seeking Behaviors (HSBs) tipe eksternal!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 376,
      "text": "Apa contoh *Health-Seeking Behaviors (HSBs) tipe internal* yang dapat teramati setelah kenyamanan pasien meningkat optimal?",
      "options": [
        "Proses penyembuhan luka lebih cepat, stabilisasi tekanan darah/nadi, atau penurunan respons kortisol stres dalam tubuh",
        "Keluarga melunasi seluruh biaya administrasi tepat sebelum jam pulang",
        "Rumah sakit memperoleh sertifikat akreditasi paripurna tingkat nasional",
        "Pasien rajin membagikan brosur kesehatan kepada tetangganya di kampung",
        "Perawat mendapatkan penghargaan pegawai teladan di akhir bulan"
      ],
      "correct": 0,
      "answerText": "Proses penyembuhan luka lebih cepat, stabilisasi tekanan darah/nadi, atau penurunan respons kortisol stres dalam tubuh",
      "explanation": "HSB internal bekerja di dalam sistem tubuh pasien itu sendiri (fungsi seluler/organ, pemulihan luka, efisiensi oksigenasi, pengendalian inflamasi) sebagai buah psikoneuroimunologis dari kenyamanan!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 377,
      "text": "Apa beda utama konteks *Fisik* dan konteks *Lingkungan* pada matriks 12 sel Kolcaba biar nggak sering ketuker waktu ngisi asuhan?",
      "options": [
        "Fisik hanya dinilai pada siang hari sedangkan Lingkungan dinilai pada malam hari",
        "Fisik selalu bersifat Transcendence sedangkan Lingkungan selalu bersifat Relief",
        "Tidak ada perbedaan; keduanya digabung menjadi satu sel tunggal di matriks Kolcaba",
        "Fisik dikerjakan oleh dokter sedangkan Lingkungan dikerjakan oleh satpam rumah sakit",
        "Fisik menyasar sensasi biologis dan mekanisme homeostasis dalam tubuh pasien (nyeri, sesak, mual, suhu tubuh); Lingkungan menyasar kondisi fisik eksternal sekitar pasien (cahaya, kebisingan, suhu kamar, privasi)"
      ],
      "correct": 4,
      "answerText": "Fisik menyasar sensasi biologis dan mekanisme homeostasis dalam tubuh pasien (nyeri, sesak, mual, suhu tubuh); Lingkungan menyasar kondisi fisik eksternal sekitar pasien (cahaya, kebisingan, suhu kamar, privasi)",
      "explanation": "Patokannya gampang: kalau sensasi atau ketidakseimbangannya ada *di dalam badan* pasien (nyeri, mual, menggigil, posisi sendi) = Fisik. Kalau sumbernya ada *di sekeliling kamar/suasana* pasien (lampu silau, brisik, AC, bau) = Lingkungan!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 378,
      "text": "Penghargaan ilmiah yang pernah diterima Katharine Kolcaba atas kontribusi riset dan pengembangan teorinya antara lain adalah...",
      "options": [
        "Penghargaan Nobel Perdamaian atas pembentukan teori General Systems tahun 1968",
        "Penghargaan Royal Statistical Society sebagai pelopor diagram Coxcomb di Perang Krimea",
        "Gelar Professor Emeritus di Universitas Michigan atas penyusunan instrumen HPLP 52 item",
        "Elizabeth McWilliams Miller Award dari Sigma Theta Tau, penghargaan MNRS, serta gelar Fellow of the American Academy of Nursing (FAAN)",
        "Presiden American Nurses Association dan gelar Mother of Psychiatric Nursing tahun 1952"
      ],
      "correct": 3,
      "answerText": "Elizabeth McWilliams Miller Award dari Sigma Theta Tau, penghargaan MNRS, serta gelar Fellow of the American Academy of Nursing (FAAN)",
      "explanation": "Di profil biografi Kolcaba tercatat lengkap: dia FAAN, penerima Elizabeth McWilliams Miller Award (Sigma Theta Tau) untuk keunggulan riset keperawatan, serta beberapa penghargaan dari Midwest Nursing Research Society (MNRS)!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 379,
      "text": "[Kasus] Seorang kakek di panti werdha menolak ikut senam pagi dan terus murung di pojok ruangan setelah istrinya meninggal dua bulan lalu. Perawat mengajak ngobrol hangat sambil mendengarkan kenangan beliau (Coaching & Comfort Food for the Soul), lalu perlahan mengarahkannya pada makna melayani cucu. Konteks kenyamanan apa yang paling menjadi titik masuk di sini?",
      "options": [
        "Institutional Integrity mengenai anggaran makan siang panti werdha",
        "Lingkungan semata tentang warna cat dinding aula panti werdha",
        "Psikospiritual dan Sosiokultural dengan target melangkah ke Ease hingga Transcendence",
        "Fisik murni berupa kebutuhan penggantian kateter urine berkala",
        "Relief fisik akibat nyeri patah tulang terbuka di kaki kanan"
      ],
      "correct": 2,
      "answerText": "Psikospiritual dan Sosiokultural dengan target melangkah ke Ease hingga Transcendence",
      "explanation": "Duka kehilangan pasangan mengguncang batin/makna hidup (Psikospiritual) serta relasi sosialnya (Sosiokultural). Pendampingan empatik membawa kakek dari kegelisahan menuju Ease dan pelan-pelan Transcendence.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 380,
      "text": "Kalau dilihat sebagai *middle-range theory*, apa keuntungan praktis *Comfort Theory* Kolcaba bagi mahasiswa dan perawat klinik dibanding *grand theory* abstrak?",
      "options": [
        "Teori rentang menengah tidak memerlukan bukti penelitian maupun landasan literatur ilmiah",
        "Konsepnya lebih konkret, punya matriks 12 sel yang gampang dipetakan jadi tindakan nyata di bangsal, dan bisa langsung diukur hasilnya lewat GCQ atau skala 0–10",
        "Middle-range theory hanya berlaku untuk pasien rawat jalan dan dilarang dipakai di rumah sakit",
        "Mahasiswa cukup menghafal satu definisi saja tanpa perlu mengkaji kebutuhan fisik-sosial pasien",
        "Teorinya sepenuhnya mengabaikan dimensi spiritual dan etika keselamatan klinis"
      ],
      "correct": 1,
      "answerText": "Konsepnya lebih konkret, punya matriks 12 sel yang gampang dipetakan jadi tindakan nyata di bangsal, dan bisa langsung diukur hasilnya lewat GCQ atau skala 0–10",
      "explanation": "Ciri khas middle-range theory kayak Kolcaba dan Pender adalah jembatannya yang pendek ke praktik: variabelnya spesifik, intervensinya kebayang jelas di kasur pasien, dan alat ukurnya langsung bisa dipakai riset!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 381,
      "text": "Mengapa *Comfort Theory* menganjurkan agar pengkajian kebutuhan kenyamanan (*Health Care Needs*) diulang secara dinamis dan bukan cuma sekali waktu masuk IGD?",
      "options": [
        "Karena kategori Relief akan otomatis hilang apabila tidak dicatat setiap sepuluh menit",
        "Supaya perawat punya alasan untuk terus mengisi lembaran kertas tanpa menyentuh pasien",
        "Karena tingkat kenyamanan bersifat situasional dan terus berubah mengikuti perkembangan prosedur medis, efek obat, perubahan suasana ruang, serta dinamika psikososial pasien",
        "Karena Comfort Scale tidak boleh digunakan lebih dari satu hari berturut-turut",
        "Karena pasien sering lupa dengan nomor ruang kamar perawatannya sendiri"
      ],
      "correct": 2,
      "answerText": "Karena tingkat kenyamanan bersifat situasional dan terus berubah mengikuti perkembangan prosedur medis, efek obat, perubahan suasana ruang, serta dinamika psikososial pasien",
      "explanation": "Pagi hari pasien mungkin butuh Relief nyeri luka; siang hari nyerinya hilang, eh sore malah muncul gelisah nunggu hasil biopsi (Psikospiritual) atau kamarnya berisik pengunjung sebelah (Lingkungan). Makanya asesmen kenyamanan terus dinamis!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 382,
      "text": "[Kasus] Dalam proyek perbaikan mutu unit hemodialisa, tim perawat memasang tirai akustik peredam suara alat, ngasih selimut hangat buat pasien yang gampang kedinginan saat dialisis, dan menyediakan panduan audio relaksasi. Jika hasilnya angka kepatuhan hadir cuci darah naik 25% dan survei kepuasan naik tajam, urutan alur Kolcaba yang terjadi adalah...",
      "options": [
        "Intervensi teknis-lingkungan-jiwa -> Enhanced Comfort -> Health-Seeking Behavior (patuh hadir dialisis) -> memperkuat Institutional Integrity unit",
        "Institutional Integrity -> menghambat Health Care Needs -> menurunkan kenyamanan pasien",
        "Transcendence pascakematian -> memicu kenaikan tarif layanan hemodialisa",
        "Intervening Variables -> menggagalkan seluruh proses Comforting Interventions di ruang dialisis",
        "Coaching negatif -> memaksa pasien mencari fasilitas kesehatan lain"
      ],
      "correct": 0,
      "answerText": "Intervensi teknis-lingkungan-jiwa -> Enhanced Comfort -> Health-Seeking Behavior (patuh hadir dialisis) -> memperkuat Institutional Integrity unit",
      "explanation": "Sempurna alurnya! Nyaman di kursi dialisis (Enhanced Comfort) bikin pasien betah datang tepat jadwal nggak bolos sesi (HSB eksternal), yang ujungnya mengangkat kinerja mutu & reputasi unit (Institutional Integrity)!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 383,
      "text": "Manakah pernyataan di bawah ini yang termasuk **kesalahpahaman** tentang *Comfort Theory* Katharine Kolcaba?",
      "options": [
        "Coaching mencakup pemberian informasi, mendengarkan kekhawatiran, dan merencanakan pemulihan bersama pasien",
        "Evaluasi kenyamanan dapat dilakukan dengan skala perilaku bagi pasien yang mengalami gangguan bicara",
        "Health-Seeking Behaviors mencakup dimensi internal fisiologis, eksternal perilaku, hingga kematian yang damai",
        "Tiga bentuk kenyamanan meliputi Relief, Ease, dan Transcendence pada empat konteks pengalaman",
        "Kenyamanan berarti membuat pasien pasif tanpa rasa sedikit pun bahkan jika harus menunda mobilisasi penting atau melebihi batas keselamatan obat"
      ],
      "correct": 4,
      "answerText": "Kenyamanan berarti membuat pasien pasif tanpa rasa sedikit pun bahkan jika harus menunda mobilisasi penting atau melebihi batas keselamatan obat",
      "explanation": "Jebakan klasik nih: nyaman ala Kolcaba BUKAN bikin pasien mati rasa atau manja diam di kasur! Justru rasa nyaman memberi tenaga agar pasien *aktif* melakukan perilaku sehat—termasuk berani latihan duduk/jalan sesuai batas aman!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 384,
      "text": "Bagaimana peran *Maslow* dan *ilmu biomedis-sosial* turut memperkaya sumber teoretis Kolcaba di samping Orlando, Henderson, dan Paterson & Zderad?",
      "options": [
        "Menyatakan bahwa faktor budaya dan lingkungan tidak berpengaruh terhadap penyembuhan",
        "Membantu memahami prioritas kebutuhan dasar hingga aktualisasi diri serta mekanisme fisiologis-psikologis di balik respons kenyamanan",
        "Membatasi lingkup kenyamanan hanya pada pemenuhan oksigen dan eliminasi urine saja",
        "Menghapus dimensi Transcendence karena dianggap tidak bisa diukur lewat tes darah",
        "Menggantikan seluruh taksonomi 12 sel kenyamanan dengan konsep garis pertahanan fleksibel"
      ],
      "correct": 1,
      "answerText": "Membantu memahami prioritas kebutuhan dasar hingga aktualisasi diri serta mekanisme fisiologis-psikologis di balik respons kenyamanan",
      "explanation": "Kolcaba memadukan keperawatan (Nightingale, Orlando, Henderson, Paterson & Zderad) dengan psikologi/Maslow serta biomedis-sosial sehingga 4 konteksnya seimbang: raga, jiwa, ruang, dan budaya!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 385,
      "text": "[Kasus] Pak Anton, pasien pascaoperasi ortopedi, sangat khawatir karena terbiasa berdoa menghadap arah tertentu namun posisi ranjang dan tiang infusnya menyulitkan orientasinya. Perawat menata ulang posisi tiang infus agar aman sekaligus memudahkan Pak Anton beribadah nyaman dari tempat tidur. Sel matriks Kolcaba yang paling tersentuh adalah...",
      "options": [
        "Fase terminasi dan resolusi hubungan terapeutik tanpa kontrak awal",
        "Relief pada konteks metabolisme karbohidrat dan fungsi ginjal",
        "Defisit perawatan diri tipe wholly compensatory menurut Dorothea Orem",
        "Ease / Transcendence pada konteks Psikospiritual dan Lingkungan sekaligus menjaga keamanan Teknis",
        "Stressor ekstrapersonal akibat peraturan desain tempat tidur pabrik"
      ],
      "correct": 3,
      "answerText": "Ease / Transcendence pada konteks Psikospiritual dan Lingkungan sekaligus menjaga keamanan Teknis",
      "explanation": "Inovasi kecil berdampak besar! Dengan menata posisi ruang/alat (Lingkungan & Teknis aman), kebutuhan ibadah Pak Anton terpenuhi sehingga batinnya tenang dan berdaya (Psikospiritual Ease/Transcendence).",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 386,
      "text": "Di antara situasi klinis berikut, manakah yang Paling Tepat memakai **Comfort Scale / GCQ** sebagai indikator keberhasilan intervensi utama?",
      "options": [
        "Menghitung jumlah beban lembur perawat IGD selama musim liburan nasional",
        "Menentukan nilai efektivitas iklan layanan masyarakat tentang vaksinasi anak di media sosial",
        "Menilai keterampilan mahasiswa merangkai kalimat pertanyaan terbuka dalam wawancara psikiatri",
        "Mengukur persentase kandungan oksigen terlarut pada air sumur di desa binaan puskesmas",
        "Evaluasi program pijat punggung, musik lembut, dan pengaturan cahaya ruang pada pasien pascabedah maupun paliatif selama 72 jam rawat inap"
      ],
      "correct": 4,
      "answerText": "Evaluasi program pijat punggung, musik lembut, dan pengaturan cahaya ruang pada pasien pascabedah maupun paliatif selama 72 jam rawat inap",
      "explanation": "GCQ dan Comfort Scale paling tajam dipakai mengevaluasi apakah paket Comforting Interventions (teknis + coaching + comfort food for the soul) beneran menaikkan skor kenyamanan pasien lintas konteks!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 387,
      "text": "Jika dibandingkan dengan *Roy Adaptation Model*, fokus penilaian keberhasilan asuhan menurut *Comfort Theory* Kolcaba lebih menyoroti...",
      "options": [
        "Tertutupnya gap antara Therapeutic Self-Care Demand dan Self-Care Agency di rumah pasien",
        "Terbentuknya fase resolusi tanpa adanya ketergantungan emosional pasien terhadap perawat",
        "Tercapainya Enhanced Comfort di 12 sel matriks yang secara bermakna memicu Health-Seeking Behaviors pasien dan Institutional Integrity",
        "Terjaganya Basic Structure dari serangan stressor intra, inter, dan ekstrapersonal",
        "Berubahnya respons inefektif menjadi respons adaptif pada 4 mode melalui pengendalian regulator-cognator"
      ],
      "correct": 2,
      "answerText": "Tercapainya Enhanced Comfort di 12 sel matriks yang secara bermakna memicu Health-Seeking Behaviors pasien dan Institutional Integrity",
      "explanation": "Setiap teori punya indikator golnya masing-masing: Roy mengecek respons adaptif 4 mode; Orem mengecek kesenjangan Self-Care; Neuman mengecek stabilitas garis pertahanan; Kolcaba mengecek Enhanced Comfort -> HSBs -> Institutional Integrity!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 388,
      "text": "Kenapa dukungan nutrisi hangat atau aroma terapi ringan sesuai preferensi pribadi pasien di ruang paliatif wajib dicek preferensi dan kontraindikasi medisnya dulu?",
      "options": [
        "Karena perawat tidak boleh bertanya langsung tentang selera atau kebiasaan pasien",
        "Karena 'nyaman' bersifat sangat subjektif/individual dan prinsip keselamatan pasien tetap nomor satu (misal aroma tertentu memicu mual/asma pada pasien sensitif)",
        "Karena preferensi pribadi pasien tidak diakui di dalam matriks 12 sel Kolcaba",
        "Karena semua pasien paliatif otomatis alergi terhadap sentuhan lembut maupun musik",
        "Karena seluruh intervensi kenyamanan non-obat wajib menunggu persetujuan tertulis dari direktur rumah sakit"
      ],
      "correct": 1,
      "answerText": "Karena 'nyaman' bersifat sangat subjektif/individual dan prinsip keselamatan pasien tetap nomor satu (misal aroma tertentu memicu mual/asma pada pasien sensitif)",
      "explanation": "Musik yang menenangkan buat pasien A bisa bikin pasien B pusing! Aroma terapi pun bisa memicu bronkospasme pada penderita asma. Di Kolcaba, *menanyakan preferensi* dan *cek risiko keamanan* itu harga mati.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 389,
      "text": "Dalam kajian kasus manajemen nyeri modern, bagaimana *Technical Comfort Measures* dan *Comfort Food for the Soul* bekerja paling efektif?",
      "options": [
        "Comfort Food for the Soul selalu menggantikan seluruh kebutuhan anestesi saat pasien akan dibedah",
        "Coaching hanya diberikan apabila tindakan teknis medis pasien mengalami kegagalan total",
        "Keduanya tidak boleh diberikan pada hari yang sama karena membingungkan instrumen GCQ",
        "Keduanya saling melengkapi sebagai paket holistik—analgesik memblokir sinyal nyeri fisik sementara sentuhan, napas rileks, & coaching menurunkan ketegangan cemas yang memperparah persepsi nyeri",
        "Technical Comfort Measures melarang kehadiran anggota keluarga atau doa di ruang rawat pasien"
      ],
      "correct": 3,
      "answerText": "Keduanya saling melengkapi sebagai paket holistik—analgesik memblokir sinyal nyeri fisik sementara sentuhan, napas rileks, & coaching menurunkan ketegangan cemas yang memperparah persepsi nyeri",
      "explanation": "Nyeri itu bukan sekadar saraf kejepit—kecemasan dan kesepian bisa melipatgandakan rasa sakit! Makanya mengombinasikan obat/teknis fisik bersama Coaching & Comfort Food for the Soul ngasih efek kenyamanan jauh lebih ampuh!",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 390,
      "text": "Manakah rangkuman paling pas tentang keunikan posisi *Transcendence* dalam matriks 12 sel Kolcaba?",
      "options": [
        "Transcendence memampukan pasien bangkit secara fisik, psikospiritual, lingkungan, maupun sosial mengatasi tantangan yang belum tentu hilang sepenuhnya",
        "Transcendence selalu mendahului munculnya kebutuhan dasar Relief pada pasien IGD",
        "Transcendence adalah bentuk sanksi institusional akibat rendahnya skor kepuasan pasien",
        "Transcendence berarti pasien menyangkal keberadaan penyakitnya dengan menolak semua pengobatan",
        "Transcendence hanya terjadi di dalam konteks psikospiritual dan mustahil dialami pada konteks fisik atau sosiokultural"
      ],
      "correct": 0,
      "answerText": "Transcendence memampukan pasien bangkit secara fisik, psikospiritual, lingkungan, maupun sosial mengatasi tantangan yang belum tentu hilang sepenuhnya",
      "explanation": "Hati-hati sering kepleset: Transcendence ada di *keempat konteks* matriks (12 sel!), nggak cuma psikospiritual! Contoh fisik: penyintas nyeri kronis atau pengguna kaki palsu yang melampaui batas fisiknya untuk tetap produktif berkarya.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    }
  ],
  "BAB 12": [
    {
      "id": 391,
      "text": "Nola J. Pender lahir 16 Agustus 1941 dan memelopori *Health Promotion Model (HPM)*. Apa yang bikin model Pender beda banget dibanding *Health Belief Model (HBM)* tradisional?",
      "options": [
        "HPM tidak menjadikan 'rasa takut kena penyakit' sebagai motor utama, melainkan dorongan positif meningkatkan kesejahteraan dan aktualisasi potensi kesehatan",
        "HPM hanya berlaku untuk balita yang belum bisa mengambil keputusan kesehatan sendiri",
        "HPM mewajibkan ancaman hukuman denda agar masyarakat mau berhenti merokok",
        "HPM cuma dipakai di ruang gawat darurat rumah sakit dan melarang penyuluhan di komunitas",
        "HPM menyatakan faktor lingkungan sama sekali tidak berpengaruh terhadap pilihan hidup seseorang"
      ],
      "correct": 0,
      "answerText": "HPM tidak menjadikan 'rasa takut kena penyakit' sebagai motor utama, melainkan dorongan positif meningkatkan kesejahteraan dan aktualisasi potensi kesehatan",
      "explanation": "Di PPT dosen TM 13 & buku FTK ditekankan kontras HPM vs HBM: HBM butuh 'perceived threat/ketakutan sakit', sedangkan HPM bergerak pakai *motivasi positif* mengejar hidup lebih bugar dan sejahtera, baik pada orang sehat maupun sakit kronis!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 392,
      "text": "Dua pilar teori psikologi perilaku yang dijadikan fondasi utama Nola J. Pender saat merumuskan *Health Promotion Model* adalah...",
      "options": [
        "Humanistic Nursing Theory (Paterson & Zderad) dan Comfort Taxonomy (Orlando)",
        "Teori Psikiatri Interpersonal (Harry Stack Sullivan) dan Psikoanalisis (Sigmund Freud)",
        "Teori Realisme Moderat (Jacques Maritain) dan Filsafat Ilmu (William Wallace)",
        "General System Theory (Ludwig von Bertalanffy) dan Tiga Tingkat Pencegahan (Gerald Caplan)",
        "Social Cognitive Theory (Albert Bandura) dan Expectancy-Value Theory (Feather)"
      ],
      "correct": 4,
      "answerText": "Social Cognitive Theory (Albert Bandura) dan Expectancy-Value Theory (Feather)",
      "explanation": "Slide sumber teoretis Nola Pender jelas menyebut dua pilar utamanya: Social Cognitive Theory-nya Albert Bandura (regulasi diri & self-efficacy) plus Expectancy-Value Theory-nya Feather (orang gerak kalau nilai manfaat & peluang suksesnya kerasa nyata).",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 393,
      "text": "Dalam *Expectancy-Value Theory* (Feather) yang diadopsi Pender, seseorang bakal lebih gampang berkomitmen mengubah pola makan atau olahraga kalau...",
      "options": [
        "Dia dipaksa menandatangani surat perjanjian bermeterai di depan kepala puskesmas",
        "Dia dijanjikan sembuh total dalam waktu dua puluh empat jam tanpa perlu mengubah kebiasaan",
        "Dia tidak pernah punya riwayat perilaku apa pun di masa lalu sebelum usia 20 tahun",
        "Dia memandang hasil perilaku sehat itu benar-benar bernilai positif buat hidupnya (value) DAN yakin usahanya bakal membuahkan hasil (expectancy)",
        "Dia tidak memiliki teman sebaya ataupun keluarga yang memberi dukungan"
      ],
      "correct": 3,
      "answerText": "Dia memandang hasil perilaku sehat itu benar-benar bernilai positif buat hidupnya (value) DAN yakin usahanya bakal membuahkan hasil (expectancy)",
      "explanation": "Inti teori Feather gampang banget diingat: 'Worth it nggak?' (Value) + 'Bisa berhasil nggak nih kalau kulakuin?' (Expectancy). Dua-duanya harus tinggi supaya orang tergerak!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 394,
      "text": "Variabel kognitif dari Albert Bandura yang berulang kali disebut dalam riset HPM sebagai salah satu prediktor terkuat munculnya perilaku promosi kesehatan adalah...",
      "options": [
        "Lines of Resistance (aktivasi sel darah putih melawan infeksi)",
        "Wholly Compensatory Dependency (ketergantungan penuh pada perawat)",
        "Perceived Self-Efficacy (keyakinan diri sanggup mengeksekusi tindakan tertentu)",
        "Perceived Susceptibility (ketakutan tertular wabah menular akut)",
        "Surrogate Projection (memproyeksikan figur ibu kepada perawat)"
      ],
      "correct": 2,
      "answerText": "Perceived Self-Efficacy (keyakinan diri sanggup mengeksekusi tindakan tertentu)",
      "explanation": "Self-efficacy itu 'rasa percaya diri bisa ngelakuin': orang yang paham manfaat olahraga belum tentu jalan kalau ngerasa nggak sanggup ngatur waktunya. Begitu self-efficacy naik, komitmen langsung ngikut!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 395,
      "text": "Dalam model revisi HPM Pender yang terdiri dari **3 blok besar**, urutan alur antarblok dari kiri ke kanan yang benar adalah...",
      "options": [
        "Blok 1: Hasil Perilaku -> Blok 2: Faktor Biologis Saja -> Blok 3: Immediate Competing Demands",
        "Blok 1: Karakteristik & Pengalaman Individu -> Blok 2: Kognisi & Afek Spesifik Perilaku -> Blok 3: Hasil Perilaku (Komitmen & Competing Demands -> Health-Promoting Behavior)",
        "Blok 1: Orientasi & Identifikasi -> Blok 2: Eksploitasi -> Blok 3: Resolusi",
        "Blok 1: Health Care Needs -> Blok 2: Enhanced Comfort -> Blok 3: Institutional Integrity",
        "Blok 1: Flexible Line of Defense -> Blok 2: Normal Line -> Blok 3: Basic Structure"
      ],
      "correct": 1,
      "answerText": "Blok 1: Karakteristik & Pengalaman Individu -> Blok 2: Kognisi & Afek Spesifik Perilaku -> Blok 3: Hasil Perilaku (Komitmen & Competing Demands -> Health-Promoting Behavior)",
      "explanation": "Peta 3 kolom HPM wajib hafal alurnya: (1) Karakteristik & Pengalaman Masa Lalu -> (2) 6 Kognisi & Afek Spesifik Perilaku -> (3) Komitmen Aksi (yang bisa dijegal Competing Demands/Preferences) -> Perilaku Promosi Kesehatan!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 396,
      "text": "Ada 6 variabel di Blok 2 (*Behavior-Specific Cognitions and Affect*) HPM yang paling strategis jadi sasaran intervensi langsung perawat. Keenam variabel itu adalah...",
      "options": [
        "Physiologic, Self-Concept, Role Function, Interdependence, Regulator, dan Cognator",
        "Relief, Ease, Transcendence, Fisik, Psikospiritual, dan Lingkungan",
        "Perceived Benefits, Perceived Barriers, Perceived Self-Efficacy, Activity-Related Affect, Interpersonal Influences, dan Situational Influences",
        "Input, Proses, Output, Outcome, Negative Feedback, dan Positive Feedback",
        "Stranger, Resource Person, Teacher, Leader, Surrogate, dan Counselor"
      ],
      "correct": 2,
      "answerText": "Perceived Benefits, Perceived Barriers, Perceived Self-Efficacy, Activity-Related Affect, Interpersonal Influences, dan Situational Influences",
      "explanation": "Enam variabel Blok 2 HPM ini wajib di luar kepala: Manfaat (Benefits), Hambatan (Barriers), Efikasi Diri (Self-Efficacy), Emosi Terkait Aktivitas (Activity-Related Affect), Pengaruh Sosial (Interpersonal), dan Pengaruh Situasi/Lingkungan (Situational)!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 397,
      "text": "[Kasus] Pak Budi tahu banget jalan pagi 30 menit bikin gulanya stabil, tapi tiap mau keluar rumah dia males duluan gara-gara jalan kampung gelap banyak anjing galak dan lututnya sering nyeri kalau jalan jauh. Menurut Blok 2 HPM, dua hal yang lagi mengganjal Pak Budi ini masuk ke...",
      "options": [
        "Perceived Barriers to Action dan Situational Influences yang kurang mendukung",
        "Personal Biological Factors yang tidak bisa diubah lewat latihan apa pun",
        "Activity-Related Affect yang penuh sukacita saat melihat anjing galak",
        "Prior Related Behavior yang otomatis menaikkan Self-Efficacy",
        "Perceived Benefits of Action dan Interpersonal Influences positif"
      ],
      "correct": 0,
      "answerText": "Perceived Barriers to Action dan Situational Influences yang kurang mendukung",
      "explanation": "Nyeri lutut/males gerak itu Perceived Barriers (hambatan yang dirasakan), sedangkan kondisi jalan gelap & nggak aman itu Situational Influences (konteks lingkungan). Perawat bisa bantu cari alternatif senam kursi di teras rumah!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 398,
      "text": "Apa maksud konsep **Activity-Related Affect** dalam Blok 2 *Health Promotion Model*?",
      "options": [
        "Jumlah langkah harian yang tercatat secara otomatis pada jam tangan pintar",
        "Harga sepatu olahraga dan biaya iuran keanggotaan pusat kebugaran setempat",
        "Riwayat penyakit keturunan jantung dan diabetes di dalam silsilah keluarga klien",
        "Kebijakan pemerintah daerah tentang kawasan dilarang merokok di fasilitas umum",
        "Perasaan emosional positif atau negatif yang muncul sebelum, selama, dan sesudah melakukan perilaku sehat (misalnya senang/segar vs bosan/malu saat senam)"
      ],
      "correct": 4,
      "answerText": "Perasaan emosional positif atau negatif yang muncul sebelum, selama, dan sesudah melakukan perilaku sehat (misalnya senang/segar vs bosan/malu saat senam)",
      "explanation": "Orang bakal ngulangin kebiasaan kalau rasanya *enak*! Kalau olahraga bikin napas segar & ceria bareng teman (afek positif), peluang diulang gede; kalau bikin malu diketawain atau pegal nyiksa (afek negatif), besoknya pasti mangkir.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 399,
      "text": "[Kasus] Sekelompok petani muda awalnya enggan pakai baju lengan panjang dan masker respirator pas nyemprot karena panas (barrier), tapi setelah ketua kelompok tani kasih contoh langsung dan bikin jadwal semprot pagi hari sebelum matahari terik, mayoritas anggota ikut patuh pakai APD. Variabel HPM yang paling sukses digerakkan adalah...",
      "options": [
        "Penambahan stressor ekstrapersonal agar petani takut dikeluarkan dari kelompok tani",
        "Interpersonal Influences (keteladanan & norma kelompok tani) serta penurunan Perceived Barriers lewat penyesuaian Situational Influences (jam semprot pagi)",
        "Peralihan sistem keperawatan dari partly compensatory ke wholly compensatory",
        "Pencapaian Transcendence paliatif tanpa melibatkan perubahan perilaku",
        "Peningkatan rasa takut terkena kanker mendadak ala Health Belief Model murni"
      ],
      "correct": 1,
      "answerText": "Interpersonal Influences (keteladanan & norma kelompok tani) serta penurunan Perceived Barriers lewat penyesuaian Situational Influences (jam semprot pagi)",
      "explanation": "Keren banget kombinasi HPM di agronursing ini: contoh dari ketua tani menggerakkan norma sosial (*Interpersonal Influences*), sementara geser waktu semprot jadi pagi yang adem langsung menurunkan rasa gerah (*Perceived Barriers* & *Situational*)!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 400,
      "text": "Dalam Blok 3 HPM, ada dua pengganggu yang sering bikin *Commitment to a Plan of Action* batal dieksekusi di detik terakhir: **Immediate Competing Demands** vs **Immediate Competing Preferences**. Bedanya apa sih?",
      "options": [
        "Keduanya hanya terjadi pada pasien koma yang dirawat di ruang ICU rumah sakit",
        "Competing Demands selalu berasal dari dalam pikiran sendiri, sedangkan Competing Preferences selalu datang dari peraturan presiden",
        "Competing Preferences memiliki kontrol individu paling rendah dibanding bencana alam mendadak",
        "Competing Demands punya kontrol individu rendah (tuntutan kerja/keluarga mendadak kayak panen raya atau lembur shift), sedangkan Competing Preferences punya kontrol tinggi tapi individu lebih milih hal menyenangkan lain (rebahan/scroll medsos/jajan gorengan)",
        "Competing Demands selalu mendukung olahraga, sedangkan Competing Preferences selalu mencegah pola makan sehat"
      ],
      "correct": 3,
      "answerText": "Competing Demands punya kontrol individu rendah (tuntutan kerja/keluarga mendadak kayak panen raya atau lembur shift), sedangkan Competing Preferences punya kontrol tinggi tapi individu lebih milih hal menyenangkan lain (rebahan/scroll medsos/jajan gorengan)",
      "explanation": "Pembeda wajib hafal di Blok 3 HPM! *Demands* = tanggung jawab/darurat di luar kontrol kita (anak tiba-tiba demam, musim panen raya). *Preferences* = godaan pilihan lain padahal kita bebas milih (pilih main game atau makan boba ketimbang lari sore).",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 401,
      "text": "[Kasus] Mahasiswa keperawatan udah niat banget bikin jadwal tidur jam 10 malam dan lari pagi jam 6, eh pas malam malah keasyikan nonton drama seri berjam-jam sampai subuh lalu batal olahraga. Pengganggu komitmen yang bekerja di kasus ini adalah...",
      "options": [
        "Interpersonal Influences dari tenaga kesehatan di klinik kampus",
        "Perceived Benefits yang terlalu tinggi terhadap aktivitas lari pagi",
        "Personal Biological Factors yang tidak dapat dimodifikasi seumur hidup",
        "Immediate Competing Demands (tuntutan darurat kerja yang tak terhindarkan)",
        "Immediate Competing Preferences (kontrol tinggi memilih kesenangan sesaat mengalahkan rencana sehat)"
      ],
      "correct": 4,
      "answerText": "Immediate Competing Preferences (kontrol tinggi memilih kesenangan sesaat mengalahkan rencana sehat)",
      "explanation": "Nonton drakor sampai lupa waktu padahal nggak ada tugas darurat itu pure *Immediate Competing Preferences*—individu punya kendali penuh untuk berhenti, tapi kalah oleh preferensi sesaat!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 402,
      "text": "[Kasus] Ibu Siti udah komitmen ikut kelas senam diabetes tiap Kamis sore, tapi minggu ini suaminya mendadak dibawa ke IGD karena sesak napas sehingga jadwal senamnya batal total. Ini contoh jelas dari...",
      "options": [
        "Immediate Competing Preferences karena Ibu Siti lebih suka rebahan di rumah",
        "Activity-Related Affect negatif terhadap instruktur senam puskesmas",
        "Immediate Competing Demands (tanggung jawab keluarga mendesak dengan kontrol rendah atas situasi)",
        "Prior Related Behavior buruk yang tidak pernah bisa diperbaiki",
        "Rendahnya pengetahuan manfaat senam diabetes di Blok 2 HPM"
      ],
      "correct": 2,
      "answerText": "Immediate Competing Demands (tanggung jawab keluarga mendesak dengan kontrol rendah atas situasi)",
      "explanation": "Suami mendadak masuk IGD itu di luar kendali Ibu Siti dan mendesak banget—jelas masuk *Immediate Competing Demands*! Di sini perawat nggak boleh nyalahin Ibu Siti kurang niat.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 403,
      "text": "Instrumen ukur populer buatan Nola J. Pender cs untuk menilai gaya hidup promosi kesehatan seseorang bernama *Health-Promoting Lifestyle Profile (HPLP)* yang berisi **52 item** dalam **6 subskala/dimensi**. Keenam dimensi tersebut adalah...",
      "options": [
        "Relief Fisik, Ease Fisik, Transcendence Fisik, Lingkungan, Psikospiritual, dan Sosiokultural",
        "Health Responsibility, Physical Activity, Nutrition, Spiritual Growth, Interpersonal Relations, dan Stress Management",
        "Input, Throughput, Output, Outcome, Balancing Feedback, dan Reinforcing Feedback",
        "Orientasi, Identifikasi, Eksploitasi, Resolusi, Terminasi, dan Rekonstitusi",
        "Fisiologis, Psikologis, Sosiokultural, Perkembangan, Spiritual, dan Genetik"
      ],
      "correct": 1,
      "answerText": "Health Responsibility, Physical Activity, Nutrition, Spiritual Growth, Interpersonal Relations, dan Stress Management",
      "explanation": "Di slide PPT TM 13 & buku FTK dirinci lengkap: HPLP punya 52 item yang terbagi dalam 6 dimensi gaya hidup: Tanggung Jawab Kesehatan, Aktivitas Fisik, Nutrisi, Pertumbuhan Spiritual, Hubungan Interpersonal, & Manajemen Stres!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 404,
      "text": "Apa peran **Prior Related Behavior** (Blok 1) di dalam alur *Health Promotion Model*?",
      "options": [
        "Perilaku masa lalu otomatis mengunci masa depan sehingga seseorang mustahil berubah lewat edukasi baru",
        "Perilaku masa lalu tidak memiliki hubungan statistik apa pun dengan Commitment to a Plan of Action",
        "Kebiasaan masa lalu langsung menghapus seluruh pengaruh keluarga dan lingkungan sekitar",
        "Kebiasaan perilaku di masa lalu memberi pengaruh langsung (membentuk habit otomatis) sekaligus pengaruh tidak langsung lewat perubahan persepsi manfaat, hambatan, dan efikasi diri",
        "Prior Related Behavior hanya dihitung apabila pasien pernah menjalani pembedahan mayor"
      ],
      "correct": 3,
      "answerText": "Kebiasaan perilaku di masa lalu memberi pengaruh langsung (membentuk habit otomatis) sekaligus pengaruh tidak langsung lewat perubahan persepsi manfaat, hambatan, dan efikasi diri",
      "explanation": "Kalau dulu pernah gagal diet ekstrem, sekarang orang gampang minder (*self-efficacy* turun) dan ngerasa ribet (*barriers* naik). Sebaliknya, kalau pernah rutin sepedaan waktu kuliah, kebiasaan itu ngebantu bangkit lagi!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 405,
      "text": "Dalam Blok 1 HPM, *Personal Factors* dibagi menjadi tiga kategori (biologis, psikologis, sosiokultural). Mana pernyataan paling akurat terkait peran perawat terhadap faktor-faktor ini?",
      "options": [
        "Sebagian Personal Factors tidak dapat dimodifikasi (misal usia, jenis kelamin, susunan genetik), sehingga perawat fokus menargetkan faktor kognisi-afek Blok 2 yang memang bisa diubah",
        "Personal Factors terletak di Blok 3 sebagai hasil akhir dari seluruh intervensi keperawatan",
        "Faktor sosiokultural dan status pendidikan pasien dilarang dikaji dalam pengkajian promosi kesehatan",
        "Perawat wajib memodifikasi usia kronologis dan genetika pasien terlebih dahulu sebelum menyentuh Blok 2",
        "Jika faktor biologis menunjukkan usia tua, seluruh program promosi kesehatan harus dihentikan"
      ],
      "correct": 0,
      "answerText": "Sebagian Personal Factors tidak dapat dimodifikasi (misal usia, jenis kelamin, susunan genetik), sehingga perawat fokus menargetkan faktor kognisi-afek Blok 2 yang memang bisa diubah",
      "explanation": "Kita nggak bisa ngubah umur atau DNA orang, jadi perawat cerdas nggak berhenti di Blok 1—dia pakai info Blok 1 buat nyesuain strategi di Blok 2 (kurangi hambatan, naikkan efikasi, rangkul dukungan sosial)!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 406,
      "text": "Di antara tujuh asumsi dasar yang dirumuskan Pender untuk HPM, bagaimana posisi **tenaga kesehatan (perawat)** dipandang?",
      "options": [
        "Tenaga kesehatan berada sepenuhnya di luar lingkungan sistem klien sehingga tidak memengaruhi perilaku",
        "Tenaga kesehatan merupakan bagian dari lingkungan interpersonal yang terus memberikan pengaruh kepada individu sepanjang rentang kehidupannya",
        "Perawat hanya bertugas memberi sanksi apabila klien gagal menjalankan jadwal lari pagi",
        "Tenaga kesehatan wajib mengambil alih seluruh kendali otonomi perilaku makan pasien di rumah",
        "Peran perawat dalam HPM otomatis selesai begitu brosur promosi kesehatan dicetak"
      ],
      "correct": 1,
      "answerText": "Tenaga kesehatan merupakan bagian dari lingkungan interpersonal yang terus memberikan pengaruh kepada individu sepanjang rentang kehidupannya",
      "explanation": "Salah satu dari 7 asumsi HPM menegaskan: perawat bukan pengamat dingin dari luar kaca—interaksi, sikap, dan cara kita berkomunikasi menjadikan kita bagian aktif dari lingkungan interpersonal pasien!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 407,
      "text": "Kenapa sih kritik ilmiah terhadap *Health Promotion Model* sering ngingetin perawat supaya nggak jatuh ke *'victim blaming'* (menyalahkan individu)?",
      "options": [
        "Karena seluruh warga berpenghasilan rendah dilarang mengikuti program promosi kesehatan masyarakat",
        "Karena faktor motivasi individu terbukti tidak pernah berhubungan dengan kebiasaan makan sayur",
        "Karena HPM mewajibkan perawat menyalahkan keluarga inti pasien setiap kali berat badan naik",
        "Karena kalau cuma fokus ke motivasi/komitmen pribadi lalu lupa kemiskinan, jam kerja kasar 12 jam, dan nggak adanya trotoar aman, orang miskin gampang dituduh 'malas hidup sehat'",
        "Karena Pender melarang kolaborasi antara puskesmas dan pemerintah desa dalam penyediaan fasilitas"
      ],
      "correct": 3,
      "answerText": "Karena kalau cuma fokus ke motivasi/komitmen pribadi lalu lupa kemiskinan, jam kerja kasar 12 jam, dan nggak adanya trotoar aman, orang miskin gampang dituduh 'malas hidup sehat'",
      "explanation": "Penting banget di etika kesehatan masyarakat! Promosi kesehatan yang adil (equity-oriented HPM) menggabungkan pemberdayaan individu PLUS pembenahan faktor situasional-struktural biar pilihan sehat beneran terjangkau semua orang!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 408,
      "text": "[Kasus] Sekelompok remaja SMA di kota padat mengeluh pengen olahraga basket tapi nggak ada lapangan umum gratis dan uang sakunya pas-pasan. Kalau perawat sekolah pakai lensa HPM, intervensi paling kena ke akar Blok 2 adalah...",
      "options": [
        "Melobi pihak sekolah membuka akses lapangan sekolah sore hari gratis + membentuk klub gerak bareng teman sebaya (mengubah Situational & Interpersonal Influences sekaligus memotong Perceived Barriers)",
        "Menyuruh setiap remaja mendaftar ke pusat kebugaran mewah agar termotivasi",
        "Menunda seluruh kegiatan fisik sampai seluruh siswa menyelesaikan ujian kelulusan",
        "Membagikan poster menakut-nakuti remaja tentang risiko stroke di usia 60 tahun",
        "Menilai remaja tersebut tidak memiliki kapasitas refleksi diri menurut asumsi HPM"
      ],
      "correct": 0,
      "answerText": "Melobi pihak sekolah membuka akses lapangan sekolah sore hari gratis + membentuk klub gerak bareng teman sebaya (mengubah Situational & Interpersonal Influences sekaligus memotong Perceived Barriers)",
      "explanation": "Nggak cukup cuma bilang 'ayo olahraga!' kalau hambatannya nyata (biaya & lapangan nggak ada). Membuka akses lapangan sekolah sore + komunitas sebaya langsung membereskan hambatan situasional & menggerakkan pengaruh interpersonal!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 409,
      "text": "Kenapa di PPT dosen ditekankan bahwa *Perceived Barriers* dapat memengaruhi perilaku sehat secara **langsung** maupun **tidak langsung**?",
      "options": [
        "Hambatan otomatis berubah menjadi manfaat positif bila didiamkan selama tiga hari",
        "Hambatan dirasakan hanya muncul pada pasien yang sudah berusia di atas tujuh puluh tahun",
        "Perceived Barriers hanya memengaruhi hasil laboratorium tanpa menyentuh keputusan pasien",
        "Perceived Barriers secara otomatis meningkatkan Activity-Related Affect positif",
        "Secara langsung menjadi rem langsung bagi niat/komitmen; secara tidak langsung menggerogoti kesiapan komitmen aksi sebelum perilaku sempat terwujud"
      ],
      "correct": 4,
      "answerText": "Secara langsung menjadi rem langsung bagi niat/komitmen; secara tidak langsung menggerogoti kesiapan komitmen aksi sebelum perilaku sempat terwujud",
      "explanation": "Dalam diagram panah HPM, Barriers bukan cuma menurunkan niat, tapi juga langsung menghambat eksekusi komitmen menjadi aksi nyata. Makanya menurunkan hambatan nyata itu kunci emas!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 410,
      "text": "Mana contoh penerapan paling akurat dari dimensi **Spiritual Growth** dan **Health Responsibility** dalam 6 subskala instrumen HPLP Pender?",
      "options": [
        "Spiritual Growth: mengukur kadar kolesterol total; Health Responsibility: membeli suplemen tanpa konsultasi",
        "Spiritual Growth: menghitung jumlah kalori protein setiap jam; Health Responsibility: menonton film horor tiap akhir pekan",
        "Spiritual Growth: merasakan tujuan hidup dan terbuka pada pertumbuhan positif harian; Health Responsibility: proaktif memantau perubahan tubuh & berdiskusi aktif saat kontrol kesehatan",
        "Spiritual Growth: tidur 14 jam sehari; Health Responsibility: menunda periksa meski ada benjolan nyeri",
        "Keduanya hanya mengukur seberapa sering seseorang mengunjungi ruang gawat darurat rumah sakit"
      ],
      "correct": 2,
      "answerText": "Spiritual Growth: merasakan tujuan hidup dan terbuka pada pertumbuhan positif harian; Health Responsibility: proaktif memantau perubahan tubuh & berdiskusi aktif saat kontrol kesehatan",
      "explanation": "Di HPLP, Spiritual Growth bukan sekadar ritual formal—tapi perasaan terhubung, punya makna, & bertumbuh penuh harapan. Sedangkan Health Responsibility mengukur keaktifan menjaga diri & melek info kesehatan!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 411,
      "text": "Kenapa Nola J. Pender menyatakan HPM bisa diterapkan bukan hanya pada orang bugar di sekolah/kantor, tapi juga pada **pasien penyakit kronis** (misal diabetes, hipertensi, pascastroke)?",
      "options": [
        "Karena pasien penyakit kronis dilarang menjalani pemeriksaan laboratorium rutin selama memakai HPM",
        "Karena penyakit kronis tergolong Immediate Competing Preferences yang bisa diabaikan",
        "Karena HPM otomatis menyembuhkan kerusakan pankreas diabetes tipe 1 dalam seminggu tanpa insulin",
        "Karena kesehatan bukan sekadar 'bebas dari diagnosis penyakit'; pasien penyakit kronis tetap punya potensi meningkatkan kualitas hidup, kebugaran, nutrisi, manajemen stres, dan interaksi sosial positif",
        "Karena HPM mewajibkan pasien kronis menghentikan seluruh obat dokter sebelum olahraga"
      ],
      "correct": 3,
      "answerText": "Karena kesehatan bukan sekadar 'bebas dari diagnosis penyakit'; pasien penyakit kronis tetap punya potensi meningkatkan kualitas hidup, kebugaran, nutrisi, manajemen stres, dan interaksi sosial positif",
      "explanation": "Ini filosofi inti Pender: 'Health is a positive dynamic state, not merely the absence of disease!' Orang dengan diabetes atau hipertensi tetap butuh promosi kesehatan biar fungsi hidupnya maksimal dan komplikasi tercegah.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 412,
      "text": "Jika mahasiswa keperawatan membuat aplikasi pengingat minum air dan jalan kaki berbasis HP yang ngasih badge apresiasi ringan + fitur grup teman kos, variabel HPM apa aja yang lagi disentuh aplikasi tersebut?",
      "options": [
        "Relief Fisik pasca-analgesik narkotik menurut Katharine Kolcaba",
        "Self-Efficacy (langkah kecil tercapai), Activity-Related Affect (rasa puas dapat badge/menyenangkan), dan Interpersonal Influences (grup teman kos)",
        "Basic Structure Core dan Garis Pertahanan Normal menurut Betty Neuman",
        "Wholly Compensatory Action dan Dependent-Care Deficit menurut Dorothea Orem",
        "Fase Surrogate dan Process Recording menurut Hildegard Peplau"
      ],
      "correct": 1,
      "answerText": "Self-Efficacy (langkah kecil tercapai), Activity-Related Affect (rasa puas dapat badge/menyenangkan), dan Interpersonal Influences (grup teman kos)",
      "explanation": "Keren nih buat aplikasi kesehatan digital berbasis HPM: target kecil bertahap dongkrak *Self-Efficacy*, fitur menyenangkan naikkan *Activity-Related Affect*, dan fitur komunitas teman mainin *Interpersonal Influences*!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 413,
      "text": "Di antara berikut ini, manakah yang termasuk **kesalahan strategi** kalau perawat lagi mau ningkatin *Perceived Self-Efficacy* pasien hipertensi untuk masak rendah garam di rumah?",
      "options": [
        "Memberikan apresiasi tulus saat pasien berhasil mengurangi setengah sendok garam dalam minggu pertama",
        "Membantu pasien melatih membaca label kandungan natrium pada kemasan saus yang biasa dibelinya",
        "Langsung menceramahi daftar panjang puluhan larangan makanan sekaligus tanpa memberi contoh bumbu pengganti yang enak atau praktik bertahap",
        "Mengajak pasien mencoba satu resep tumisan rendah garam pakai rempah lokal yang rasanya tetap gurih",
        "Menghadirkan penyintas hipertensi tetangga yang berhasil mengontrol tensinya lewat modifikasi dapur"
      ],
      "correct": 2,
      "answerText": "Langsung menceramahi daftar panjang puluhan larangan makanan sekaligus tanpa memberi contoh bumbu pengganti yang enak atau praktik bertahap",
      "explanation": "Bandura & Pender sama-sama sepakat: efikasi diri naik lewat *mastery experience* (sukses kecil bertahap), *vicarious experience* (lihat contoh teman berhasil), & *verbal persuasion* (apresiasi positif)—bukan ditakut-takutin daftar larangan panjang!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 414,
      "text": "Di biografi pendidikannya, Nola J. Pender punya latar kombinasi unik yang menjelaskan kenapa teorinya kental banget unsur psikologi belajar dan komunitasnya, yaitu...",
      "options": [
        "Diploma keperawatan -> MA Human Growth & Development (MSU) -> PhD Psikologi & Pendidikan (Northwestern University) -> studi keperawatan komunitas (Rush University)",
        "Sekolah militer Angkatan Darat AS -> EdD Kurikulum Psikiatri Columbia University",
        "Pendidikan di Kaiserswerth Jerman -> ahli statistik Royal Statistical Society Inggris",
        "Diploma RS St. Luke -> PhD Case Western Reserve University -> Associate Professor University of Akron",
        "Pendidikan kebidanan di Perancis -> PhD Teknik Sistem Industri di UCLA"
      ],
      "correct": 0,
      "answerText": "Diploma keperawatan -> MA Human Growth & Development (MSU) -> PhD Psikologi & Pendidikan (Northwestern University) -> studi keperawatan komunitas (Rush University)",
      "explanation": "Jejak akademik Pender nyambung mulus sama isi teorinya: MA Perkembangan Manusia di Michigan State University + PhD Psikologi & Pendidikan di Northwestern University + pengajar lebih dari 40 tahun di MSU!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 415,
      "text": "Di dalam HPM revisi 1996, ada dua variabel lama dari versi awal tahun 1980-an yang *dihapus* Pender dari diagram utama karena kurang kuat bukti empirisnya sebagai penggerak promosi kesehatan positif. Dua variabel tersebut terkait dengan konsep ketakutan/ancaman dari HBM, yaitu...",
      "options": [
        "Prior Related Behavior dan Activity-Related Affect",
        "Interpersonal Influences dan Situational Influences",
        "Perceived Self-Efficacy dan Perceived Benefits of Action",
        "Commitment to a Plan of Action dan Immediate Competing Demands",
        "Importance of Health, Perceived Control of Health, dan Perceived Threat / Cues to Action berbasis ketakutan sakit"
      ],
      "correct": 4,
      "answerText": "Importance of Health, Perceived Control of Health, dan Perceived Threat / Cues to Action berbasis ketakutan sakit",
      "explanation": "Fakta penting revisi HPM: Pender menghapus unsur ancaman/ketakutan penyakit (*perceived threat*) serta variabel redundant lama, lalu menambahkan *Activity-Related Affect*, *Commitment to a Plan of Action*, dan *Immediate Competing Demands/Preferences*!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 416,
      "text": "[Kasus] Seorang buruh pabrik garmen usia 35 tahun pengen banget bawa bekal sehat ke pabrik biar nggak jajan gorengan melulu, tapi jam istirahat pabrik cuma 25 menit dan kantin nggak punya kulkas/microwave, sedangkan warung gorengan persis di depan gerbang pabrik. Jika perawat perusahaan mau bantu lewat HPM, fokus intervensi mana yang paling realistis?",
      "options": [
        "Menata Situational Influences di pabrik (usulkan tempat simpan bekal aman/pantry kerja) + mencari menu bekal praktis tahan suhu ruang agar Perceived Barriers waktu singkat teratasi",
        "Membagikan kuesioner HPLP setiap hari tanpa memberi solusi praktis jam istirahat",
        "Mengubah Personal Biological Factors buruh agar tidak pernah merasa lapar saat siang hari",
        "Menutup warung gorengan di sekitar kampung dengan ancaman sanksi pidana",
        "Meminta buruh bangun jam 2 pagi untuk memasak lima menu rumit demi membuktikan tingginya Perceived Benefits"
      ],
      "correct": 0,
      "answerText": "Menata Situational Influences di pabrik (usulkan tempat simpan bekal aman/pantry kerja) + mencari menu bekal praktis tahan suhu ruang agar Perceived Barriers waktu singkat teratasi",
      "explanation": "Praktis & nyentuh realita kerja! Waktu mepet + akses warung gorengan depan pintu itu *Situational Influences* yang kuat. Solusinya harus bikin opsi sehat semudah opsi tidak sehat (pantry bekal + menu tahan suhu ruang).",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 417,
      "text": "Apa fungsi *Adolescent Lifestyle Profile (ALP)* yang muncul dalam pengembangan instrumen turunan HPM (Hendricks, 2006)?",
      "options": [
        "Mengukur tingkat pencapaian fase orientasi-resolusi dalam terapi psikiatri",
        "Menilai tingkat nyeri pascaoperasi pada pasien geriatri di ruang ICU",
        "Mengaudit kepatuhan rumah sakit terhadap standar akreditasi keselamatan pasien",
        "Mendeteksi jenis stressor ekstrapersonal pada tenaga kesehatan ruang gawat darurat",
        "Mengukur perilaku gaya hidup promosi kesehatan yang spesifik disesuaikan dengan bahasa, dunia, dan tugas perkembangan remaja"
      ],
      "correct": 4,
      "answerText": "Mengukur perilaku gaya hidup promosi kesehatan yang spesifik disesuaikan dengan bahasa, dunia, dan tugas perkembangan remaja",
      "explanation": "Karena HPLP-II dirancang untuk orang dewasa, Hendricks dkk. (2006) mengadaptasinya menjadi *Adolescent Lifestyle Profile (ALP)* supaya relevan buat ngecek gaya hidup sehat anak remaja!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 418,
      "text": "Dalam skema *Interpersonal Influences* Blok 2 HPM, ada tiga jalur utama bagaimana orang lain (keluarga, teman sebaya, nakes) memengaruhi seseorang. Ketiganya adalah...",
      "options": [
        "Regulator biologis, Cognator psikologis, dan Basic Conditioning Factors",
        "Ancaman fisik, sanksi finansial, dan pengucilan sosial dari komunitas desa",
        "Relief, Ease, dan Transcendence dalam relasi sosial pasien rawat inap",
        "Norma (harapan orang terdekat), dukungan sosial (dorongan emosional-instrumental), dan modeling (belajar dengan melihat contoh perilaku orang lain)",
        "Orientasi, Identifikasi, dan Eksploitasi dalam komunikasi terapeutik"
      ],
      "correct": 3,
      "answerText": "Norma (harapan orang terdekat), dukungan sosial (dorongan emosional-instrumental), dan modeling (belajar dengan melihat contoh perilaku orang lain)",
      "explanation": "Detail keren di slide PPT TM 13: pengaruh interpersonal bekerja lewat 3 jalur: *Norms* (apa yang dianggap wajar/diharapkan keluarga/geng), *Social Support* (bantuan/semangat), dan *Modeling* (lihat teman/role model ngelakuin langsung).",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 419,
      "text": "[Kasus] Pak Joko berhasil jalan santai 20 menit tiap sore selama 2 minggu karena ikut kelompok jalan kaki RT (Interpersonal), tapi di minggu ke-3 hujan deras tiap sore dan jalanan becek sehingga ia berhenti total. Agar kebiasaan baik nggak putus saat musim hujan, modifikasi HPM terbaik adalah...",
      "options": [
        "Mengganti rencana jalan kaki dengan konsumsi obat penurun kolesterol tanpa aktivitas gerak",
        "Menyalahkan Pak Joko karena tidak memiliki Perceived Benefits yang cukup kuat",
        "Siapkan rencana alternatif *Situational* di dalam rumah/teras (senam video/jalan di tempat bersama anggota keluarga) dalam *Commitment to a Plan of Action* agar tahan cuaca",
        "Menghapus seluruh grup jalan kaki RT agar tidak ada yang kecewa saat hujan turun",
        "Menunggu musim kemarau tiba enam bulan lagi baru memulai kembali aktivitas fisik"
      ],
      "correct": 2,
      "answerText": "Siapkan rencana alternatif *Situational* di dalam rumah/teras (senam video/jalan di tempat bersama anggota keluarga) dalam *Commitment to a Plan of Action* agar tahan cuaca",
      "explanation": "Komitmen aksi di HPM bukan cuma janji kaku, tapi disertai *strategi antisipasi hambatan*! Nyiapin Plan B indoor saat hujan menjaga kontinuitas kebiasaan sekaligus memelihara Self-Efficacy tetap tinggi.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 420,
      "text": "Kenapa *Perceived Benefits of Action* saja sering kali **belum cukup** bikin orang berubah perilaku (misal perokok paham 100% manfaat berhenti merokok tapi tetap ngerokok)?",
      "options": [
        "Karena manfaat kesehatan baru bisa bekerja apabila pasien memiliki skor Relief Fisik di atas delapan",
        "Karena niat sehat masih harus berhadapan dengan Perceived Barriers (stres kerja/gejala putus nikotin), Self-Efficacy rendah, norma lingkungan perokok (Interpersonal), dan Competing Preferences",
        "Karena perawat tidak diperbolehkan membahas topik berhenti merokok di fasilitas pelayanan primer",
        "Karena Perceived Benefits tidak termasuk dalam kerangka revisi Health Promotion Model Pender",
        "Karena hanya faktor genetik dari Blok 1 yang menentukan apakah seseorang merokok atau tidak"
      ],
      "correct": 1,
      "answerText": "Karena niat sehat masih harus berhadapan dengan Perceived Barriers (stres kerja/gejala putus nikotin), Self-Efficacy rendah, norma lingkungan perokok (Interpersonal), dan Competing Preferences",
      "explanation": "'Tahu manfaat tapi tetap nggak gerak' adalah fenomena klasik! Di HPM, Benefits cuma 1 dari 6 faktor di Blok 2; kalau Barriers tinggi, Efikasi rendah, & lingkungan tongkrongan penuh asap rokok, hasilnya tetap mentok.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 421,
      "text": "Bagaimana *Commitment to a Plan of Action* di Blok 3 HPM menjadi lebih kuat daripada sekadar niat samar-samar di mulut ('nanti deh kapan-kapan mau olahraga')?",
      "options": [
        "Komitmen tidak memerlukan rencana strategi karena perilaku akan muncul otomatis dari faktor biologis",
        "Komitmen dalam HPM hanya berlaku untuk satu hari dan langsung gugur keesokan paginya",
        "Komitmen di HPM mencakup niat jelas PLUS identifikasi strategi spesifik (kapan, di mana, dengan siapa, langkah konkret) untuk melaksanakan dan mempertahankan perilaku tersebut",
        "Komitmen hanya sah apabila ditandatangani oleh dokter spesialis penyakit dalam rumah sakit",
        "Komitmen berarti mengunci pintu kamar sampai perilaku selesai dilakukan dalam sekali duduk"
      ],
      "correct": 2,
      "answerText": "Komitmen di HPM mencakup niat jelas PLUS identifikasi strategi spesifik (kapan, di mana, dengan siapa, langkah konkret) untuk melaksanakan dan mempertahankan perilaku tersebut",
      "explanation": "Bedakan 'keinginan samar' dengan *Commitment to a Plan of Action* di Pender: komitmen memuat *rencana aksi konkret* lengkap dengan taktik menyingkirkan rintangan yang mungkin menghadang!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 422,
      "text": "Kalau kita lihat 7 asumsi dasar HPM tentang hubungan manusia dan lingkungannya, pernyataan mana yang PALING sesuai?",
      "options": [
        "Individu secara aktif berupaya menata lingkungan agar mendukung perilaku sehatnya, dan sebaliknya perubahan diri serta lingkungan sama-sama vital bagi perilaku berkelanjutan",
        "Pertumbuhan manusia terhenti sepenuhnya saat menghadapi keseimbangan antara stabilitas dan perubahan",
        "Perawat harus memisahkan interaksi antarpribadi dari proses pembelajaran perilaku sehat pasien",
        "Lingkungan selalu bersifat tetap seperti batu karang yang mustahil diubah oleh individu maupun perawat",
        "Manusia hanya bereaksi secara pasif terhadap rangsangan lingkungan tanpa kemampuan refleksi diri"
      ],
      "correct": 0,
      "answerText": "Individu secara aktif berupaya menata lingkungan agar mendukung perilaku sehatnya, dan sebaliknya perubahan diri serta lingkungan sama-sama vital bagi perilaku berkelanjutan",
      "explanation": "Dalam 7 asumsi HPM, manusia punya kapasitas *self-reflection*, aktif mengarahkan diri, dan *berinteraksi timbal balik* dengan lingkungannya—kita bukan korban pasif lingkungan, sekaligus bukan makhluk terisolasi dari lingkungan!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 423,
      "text": "Mana contoh pengkajian keperawatan komunitas berbasis HPM yang menunjukkan perbedaan tajam di subskala **Nutrition** vs **Stress Management** HPLP?",
      "options": [
        "Nutrition mengukur kadar leukosit darah; Stress Management mengukur suhu ruang IGD",
        "Nutrition hanya ditanyakan pada pasien malnutrisi berat di ruang intensif rumah sakit",
        "Keduanya merupakan dimensi dari General Comfort Questionnaire Katharine Kolcaba",
        "Nutrition berfokus pada posisi tidur ergonomis; Stress Management berfokus pada pemakaian APD pestisida",
        "Nutrition menanyakan frekuensi konsumsi serat/sayur-buah harian dan batas gula-garam; Stress Management menanyakan cara sehat merelaksasi diri, cukup tidur, dan mengendalikan ketegangan harian"
      ],
      "correct": 4,
      "answerText": "Nutrition menanyakan frekuensi konsumsi serat/sayur-buah harian dan batas gula-garam; Stress Management menanyakan cara sehat merelaksasi diri, cukup tidur, dan mengendalikan ketegangan harian",
      "explanation": "Jelas banget pemetaannya: 6 subskala HPLP langsung bisa dipakai bikin kuesioner/wawancara pengkajian gaya hidup holistik—mulai dari nutrisi makan harian sampai cara mengelola stres!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 424,
      "text": "Di antara pilihan berikut, situasi apa yang PALING cocok memakai kerangka **HPM Nola Pender** dibanding **Teori Adaptasi Roy**?",
      "options": [
        "Tim ICU menangani pasien syok septik akut yang mengalami penurunan kesadaran serta gangguan regulasi tekanan darah",
        "Puskesmas menyusun program pemberdayaan gaya hidup sehat remaja sekolah dan kelompok senam pekerja sebelum komplikasi penyakit kronis muncul",
        "Perawat jiwa memetakan proyeksi figur masa lalu pasien skizofrenia dalam proses wawancara interpersonal",
        "Tim paliatif mengukur skor kelegaan nyeri dan pencapaian peaceful death pasien kanker terminal",
        "Kepala ruangan merombak rasio staf dan alur gudang obat untuk menekan kejadian salah obat di bangsal bedah"
      ],
      "correct": 1,
      "answerText": "Puskesmas menyusun program pemberdayaan gaya hidup sehat remaja sekolah dan kelompok senam pekerja sebelum komplikasi penyakit kronis muncul",
      "explanation": "Pilih teori sesuai medan masalahnya! Syok septik ICU -> Roy/Orem; Proyeksi jiwa -> Peplau; Alur obat/staf RS -> Sistem/Neuman; Paliatif nyaman -> Kolcaba; Pemberdayaan gaya hidup sehat preventif-promotif di sekolah/kerja -> Nola Pender juara!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 425,
      "text": "Apa kontribusi paling berharga *buku Health Promotion in Nursing Practice* karya Nola Pender cs (edisi 1 hingga edisi ke-8 bersama Murdaugh & Parsons) bagi dunia keperawatan?",
      "options": [
        "Menghapus mata kuliah komunikasi terapeutik dan filosofi keperawatan dari universitas",
        "Menetapkan bahwa promosi kesehatan hanya tugas bagian humas rumah sakit, bukan perawat",
        "Menggantikan seluruh teori sistem dengan satu daftar larangan makanan bagi seluruh pasien",
        "Mengubah peran perawat dari sekadar perawat orang sakit di rumah sakit menjadi promotor kesehatan aktif berbasis bukti di sekolah, tempat kerja, keluarga, dan kebijakan publik",
        "Membatasi lingkup praktik perawat hanya pada tindakan penyuntikan dan perawatan luka pascaoperasi"
      ],
      "correct": 3,
      "answerText": "Mengubah peran perawat dari sekadar perawat orang sakit di rumah sakit menjadi promotor kesehatan aktif berbasis bukti di sekolah, tempat kerja, keluarga, dan kebijakan publik",
      "explanation": "Buku babon peraih *AJN Book of the Year* ini jadi rujukan global karena memperluas horizon perawat: bukan cuma menunggu pasien masuk UGD, tapi merancang promosi kesehatan berbasis bukti di semua tatanan hidup!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 426,
      "text": "Dalam merancang intervensi HPM untuk lansia di desa, mengapa perawat perlu membedakan *faktor biologis yang tak bisa diubah* dengan *Activity-Related Affect* yang bisa diolah?",
      "options": [
        "Supaya perawat tidak perlu menanyakan usia dan keluhan sendi lansia saat pengkajian awal",
        "Karena Activity-Related Affect hanya bekerja apabila lansia melakukan olahraga lari maraton",
        "Agar perawat dapat memaksa semua lansia mengikuti standar aktivitas fisik remaja sekolah",
        "Karena lansia berusia di atas 70 tahun sudah kehilangan kemampuan merasakan emosi positif maupun negatif",
        "Meskipun usia 70 tahun dan kelenturan sendi menurun tak bisa diputar balik, memilih jenis gerak yang bikin gembira (misal senam duduk diiringi lagu daerah) bikin lansia ketagihan bergerak aktif"
      ],
      "correct": 4,
      "answerText": "Meskipun usia 70 tahun dan kelenturan sendi menurun tak bisa diputar balik, memilih jenis gerak yang bikin gembira (misal senam duduk diiringi lagu daerah) bikin lansia ketagihan bergerak aktif",
      "explanation": "Pinter banget! Umur 70 nggak bisa disulap jadi 20, tapi *pengalaman emosi saat beraktivitas* (musik asyik, gerak ringan aman sendi, sambil ketawa bareng teman sebaya) bisa didesain perawat biar sehat kerasa menyenangkan!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 427,
      "text": "Bagaimana status posisi teori *Nola J. Pender* dalam hierarki teori keperawatan (*grand vs middle-range vs practice theory*)?",
      "options": [
        "Teori biokimia murni yang hanya meneliti reaksi enzim mitokondria di dalam sel otot",
        "Metaparadigma tunggal yang menggantikan konsep manusia, lingkungan, sehat, dan keperawatan",
        "Middle-range theory yang berfokus pada fenomena spesifik perilaku promosi kesehatan dan langsung bisa diuji empiris lewat variabel-variabel terukur seperti HPLP",
        "Grand theory yang membahas seluruh filosofi eksistensial alam semesta tanpa konsep terukur",
        "Aturan administratif kepegawaian khusus perawat di ruang gawat darurat rumah sakit tipe A"
      ],
      "correct": 2,
      "answerText": "Middle-range theory yang berfokus pada fenomena spesifik perilaku promosi kesehatan dan langsung bisa diuji empiris lewat variabel-variabel terukur seperti HPLP",
      "explanation": "HPM Pender adalah salah satu contoh klasik *middle-range theory* paling sukses di keperawatan: fokus spesifik (perilaku promosi kesehatan), konsep operasional jelas, dan puluhan riset empiris udah membuktikan relasi antarbloknya.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 428,
      "text": "[Kasus] Pak Amir (49 tahun) penyintas stroke ringan mulai rajin latihan jalan pagi bersama istrinya, tapi ia sering berhenti mendadak kalau melewati tanjakan karena takut jatuh lagi (Self-Efficacy rendah pada rute menanjak). Intervensi keperawatan paling tepat berdasarkan HPM adalah...",
      "options": [
        "Menghentikan seluruh latihan fisik dan menyuruh Pak Amir berbaring terus di tempat tidur",
        "Membantu Pak Amir dan istri memetakan rute jalan datar yang aman dulu (Situational + bertahap naikkan Self-Efficacy) serta melatih keseimbangan ringan di rumah",
        "Menakut-nakuti Pak Amir bahwa ia pasti kena stroke ulang minggu depan bila tidak naik tanjakan",
        "Menyuruh Pak Amir langsung menaklukkan tanjakan terjal sendirian demi membuang rasa takutnya",
        "Meminta istri Pak Amir berhenti menemani jalan pagi agar Pak Amir tidak bergantung"
      ],
      "correct": 1,
      "answerText": "Membantu Pak Amir dan istri memetakan rute jalan datar yang aman dulu (Situational + bertahap naikkan Self-Efficacy) serta melatih keseimbangan ringan di rumah",
      "explanation": "Rasa takut jatuh di tanjakan = hambatan efikasi spesifik situasi! Dengan memodifikasi rute ke jalan datar aman yang didampingi istri (Interpersonal + Situational + Mastery kecil), kepercayaan diri Pak Amir pulih bertahap!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 429,
      "text": "Apa peran penting *U.S. Preventive Services Task Force (USPSTF)* dan kepemimpinan Pender di MNRS & American Academy of Nursing (AAN) terhadap perkembangan ilmunya?",
      "options": [
        "Menjadikan HPM sebagai rahasia eksklusif yang tidak boleh digunakan di luar negara bagian Michigan",
        "Menghapus kewajiban uji validitas pada instrumen penelitian perilaku kesehatan",
        "Melarang perawat mempublikasikan penelitian tentang gizi, olahraga, dan berhenti merokok",
        "Menjembatani hasil riset HPM langsung ke rekomendasi kebijakan pencegahan klinis nasional berbasis bukti serta memperkuat tradisi riset promosi kesehatan oleh perawat",
        "Membubarkan organisasi profesi keperawatan di Amerika Serikat untuk digabung dengan teknik mesin"
      ],
      "correct": 3,
      "answerText": "Menjembatani hasil riset HPM langsung ke rekomendasi kebijakan pencegahan klinis nasional berbasis bukti serta memperkuat tradisi riset promosi kesehatan oleh perawat",
      "explanation": "Rekam jejak kepemimpinan Pender (Presiden MNRS, Presiden AAN, anggota USPSTF) memperlihatkan bahwa teori keperawatan nggak boleh mandek di rak buku—tapi harus masuk ke kebijakan preventif dan standar praktik berbasis bukti!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 430,
      "text": "Manakah hubungan sebab-akibat yang PALING tepat di dalam blok *Kognisi & Afek Spesifik Perilaku* HPM?",
      "options": [
        "Meningkatnya Activity-Related Affect positif akan ikut mendongkrak Perceived Self-Efficacy, yang selanjutnya menurunkan Perceived Barriers dan memperkuat Commitment to a Plan of Action",
        "Semakin tinggi Perceived Barriers, semakin kuat Commitment to a Plan of Action muncul secara otomatis",
        "Situational Influences yang buruk tidak pernah bisa mengganggu rencana perilaku sehat yang sudah ditulis",
        "Perceived Self-Efficacy yang tinggi membuat orang menolak seluruh dukungan Interpersonal Influences",
        "Prior Related Behavior tidak punya panah hubungan ke Perceived Benefits maupun Self-Efficacy"
      ],
      "correct": 0,
      "answerText": "Meningkatnya Activity-Related Affect positif akan ikut mendongkrak Perceived Self-Efficacy, yang selanjutnya menurunkan Perceived Barriers dan memperkuat Commitment to a Plan of Action",
      "explanation": "Perhatikan panah diagram HPM: perasaan enak pas beraktivitas (Afek) bikin makin yakin sanggup (Self-Efficacy), dan rasa yakin sanggup bikin hambatan terasa makin kecil (Barriers turun) -> Komitmen makin kokoh!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 431,
      "text": "[Kasus] Kader posyandu remaja mengeluh program minum tablet tambah darah (TTD) di sekolah gagal karena siswi malas minum pil yang rasanya amis dan bingung jadwal minumnya, padahal poster bahaya anemia udah ditempel di mana-mana. Lensa HPM menyarankan perbaikan strategi berupa...",
      "options": [
        "Mengganti program TTD dengan pengukuran kadar hemoglobin setiap hari tanpa edukasi",
        "Menurunkan Perceived Barriers (edukasi cara minum dengan jus jeruk/malam sebelum tidur kurangi mual + pengingat bareng tiap hari Jumat di kelas sebagai norma teman sebaya / Interpersonal-Situational)",
        "Menyerahkan seluruh tanggung jawab minum TTD kepada petugas kantin tanpa melibatkan teman sebaya",
        "Menempel lebih banyak foto seram pasien pingsan akibat anemia berat di papan pengumuman sekolah",
        "Menghukum siswi yang tidak minum TTD dengan pengurangan nilai rapor mata pelajaran olahraga"
      ],
      "correct": 1,
      "answerText": "Menurunkan Perceived Barriers (edukasi cara minum dengan jus jeruk/malam sebelum tidur kurangi mual + pengingat bareng tiap hari Jumat di kelas sebagai norma teman sebaya / Interpersonal-Situational)",
      "explanation": "Poster menakut-nakuti (ala HBM) mental melulu kalau hambatannya (mual, rasa amis, lupa) dan norma sosial nggak disentuh! Gerakan bareng Jumat di sekolah (Interpersonal + Situational) + trik minum kurangi mual (kurangi Barriers) bikin kepatuhan melejit.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 432,
      "text": "Bagaimana *Personal Psychological Factors* dalam Blok 1 HPM memengaruhi langkah klien selanjutnya di Blok 2?",
      "options": [
        "Persepsi status kesehatan berada di Blok 3 sesudah perilaku promosi kesehatan selesai",
        "Faktor psikologis langsung menggantikan kebutuhan terhadap nutrisi dan aktivitas fisik",
        "Faktor psikologis hanya ada di teori Peplau dan tidak tercantum pada model Pender",
        "Faktor seperti harga diri, motivasi diri, dan persepsi status kesehatan awal membentuk cara klien menilai seberapa besar manfaat, hambatan, dan rasa percaya dirinya terhadap perubahan perilaku",
        "Jika harga diri rendah, perawat dilarang mengukur tekanan darah maupun kolesterol pasien"
      ],
      "correct": 3,
      "answerText": "Faktor seperti harga diri, motivasi diri, dan persepsi status kesehatan awal membentuk cara klien menilai seberapa besar manfaat, hambatan, dan rasa percaya dirinya terhadap perubahan perilaku",
      "explanation": "Orang dengan konsep diri dan harga diri sehat lebih gampang percaya bahwa tubuhnya layak dirawat dan dia sanggup berubah (memengaruhi Blok 2), dibanding yang merasa dirinya nggak berharga atau sudah putus asa.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 433,
      "text": "Dalam evaluasi jangka panjang sebuah program promosi kesehatan kerja berbasis HPM, indikator hasil (*Behavioral Outcome*) yang paling valid adalah...",
      "options": [
        "Terjadinya perilaku promosi kesehatan nyata secara konsisten (misal peningkatan skor HPLP, rutinitas aktivitas fisik/gizi aman, penurunan stres kerja) serta peningkatan kualitas kesehatan berkelanjutan",
        "Penghapusan seluruh fasilitas klinik perusahaan karena dianggap tidak diperlukan lagi",
        "Jumlah karyawan yang hadir satu kali saja di seminar pembukaan demi mengambil suvenir",
        "Banyaknya keluhan nyeri otot akibat karyawan dipaksa olahraga tanpa pemanasan",
        "Sekadar jumlah spanduk promosi kesehatan yang terpasang di halaman parkir perusahaan"
      ],
      "correct": 0,
      "answerText": "Terjadinya perilaku promosi kesehatan nyata secara konsisten (misal peningkatan skor HPLP, rutinitas aktivitas fisik/gizi aman, penurunan stres kerja) serta peningkatan kualitas kesehatan berkelanjutan",
      "explanation": "Hasil akhir di ujung kanan diagram Pender adalah *Health-Promoting Behavior* yang nyata, terukur, dan berkelanjutan—bukan jumlah peserta yang cuma datang foto bareng di seminar sehari!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 434,
      "text": "Apa sih alasan paling mendasar kenapa perawat puskesmas yang menerapkan *HPM* perlu ngecek kondisi **rumah dan tempat kerja** pasien, bukan cuma ngobrol di ruang poli?",
      "options": [
        "Supaya perawat bisa mengambil alih fungsi kepala desa dalam pembagian bantuan langsung tunai",
        "Karena kuesioner HPLP hanya sah apabila diisi di luar gedung klinik atau rumah sakit",
        "Karena perawat dilarang melakukan edukasi kesehatan di dalam gedung puskesmas",
        "Karena teori Pender mewajibkan setiap rumah pasien dipasangi alat pengukur udara Nightingale",
        "Karena Situational Influences, Interpersonal Influences di keluarga/kerja, dan Immediate Competing Demands nyata berlangsung di sana—bukan di ruang tunggu poli puskesmas"
      ],
      "correct": 4,
      "answerText": "Karena Situational Influences, Interpersonal Influences di keluarga/kerja, dan Immediate Competing Demands nyata berlangsung di sana—bukan di ruang tunggu poli puskesmas",
      "explanation": "Keputusan makan apa, tidur jam berapa, gerak atau rebahan itu terjadinya 99% di rumah, sawah, sekolah, dan kantor pasien! Mengenal medan *Situational* & *Competing Demands* asli pasien bikin saran perawat membumi.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 435,
      "text": "Kalau dilihat secara keseluruhan, kalimat mana yang paling pas merangkum jiwa *Health Promotion Model* Nola J. Pender?",
      "options": [
        "Membatasi peran perawat hanya pada pengobatan gejala sesudah kerusakan organ menjadi permanen",
        "Menakut-nakuti masyarakat dengan ancaman kematian mendadak agar mau mengikuti perintah tenaga medis",
        "Membantu manusia mengubah pola pikir, afek, relasi, dan situasinya agar mengejar perilaku sehat secara positif dan bermartabat—bukan bergerak karena takut sakit semata",
        "Menggantikan seluruh tugas pasien dalam merawat diri sendiri ketika terjadi defisit akut di ruang bedah",
        "Menyerahkan sepenuhnya perubahan gaya hidup kepada nasib biologis tanpa intervensi lingkungan"
      ],
      "correct": 2,
      "answerText": "Membantu manusia mengubah pola pikir, afek, relasi, dan situasinya agar mengejar perilaku sehat secara positif dan bermartabat—bukan bergerak karena takut sakit semata",
      "explanation": "Itulah roh HPM Pender: positif, berdaya, menghargai pilihan & afek manusia, sambil cerdas menata hambatan, efikasi diri, dukungan interpersonal, dan situasi sekitar!",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    }
  ],
  "BAB 13": [
    {
      "id": 436,
      "text": "Hildegard E. Peplau (1909–1999) dijuluki sebagai *'Mother of Psychiatric Nursing'* lewat buku monumentalnya tahun 1952 yang berjudul...",
      "options": [
        "Health Promotion in Nursing Practice",
        "Comfort Theory and Practice",
        "Interpersonal Relations in Nursing",
        "Notes on Nursing: What It Is, and What It Is Not",
        "Nursing: Concepts of Practice"
      ],
      "correct": 2,
      "answerText": "Interpersonal Relations in Nursing",
      "explanation": "Buku klasik *Interpersonal Relations in Nursing* (1952) mengubah wajah keperawatan: hubungan perawat-pasien bukan cuma basa-basi sampingan sambil pasang infus, melainkan inti utama terapi itu sendiri!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 437,
      "text": "Siapa tokoh psikiatri interpersonal yang pemikirannya paling besar menginspirasi teori Hildegard E. Peplau bersama konsep kecemasan Freud dan hierarki kebutuhan Maslow?",
      "options": [
        "Harry Stack Sullivan",
        "Gerald Caplan",
        "Albert Bandura",
        "Hans Selye",
        "Ludwig von Bertalanffy"
      ],
      "correct": 0,
      "answerText": "Harry Stack Sullivan",
      "explanation": "Slide sumber teoretis PPT TM 14 jelas banget nyatet: Harry Stack Sullivan (Teori Interpersonal), Sigmund Freud (kecemasan & psikodinamika), Abraham Maslow (hierarki kebutuhan), plus fenomenologi/humanistik.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 438,
      "text": "Di antara empat sumber data empiris yang dipakai Peplau menyusun teorinya, metode pencatatan percakapan kata demi kata antara perawat dan pasien beserta refleksi perasaannya disebut...",
      "options": [
        "Health-Promoting Lifestyle Profile",
        "Problem Tree Analysis",
        "Coxcomb Diagrams",
        "General Comfort Questionnaire",
        "Process Recordings"
      ],
      "correct": 4,
      "answerText": "Process Recordings",
      "explanation": "Mahasiswa keperawatan jiwa pasti kenal *Process Recordings*—mencatat verbatim ucapan pasien & perawat, ekspresi non-verbal, serta analisis perasaan untuk melatih kesadaran diri terapeutik.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 439,
      "text": "Dalam *Theory of Interpersonal Relations* Peplau, urutan **4 fase hubungan perawat–pasien** yang benar dari awal bertemu hingga siap berpisah adalah...",
      "options": [
        "Input -> Process -> Output -> Outcome",
        "Orientation -> Identification -> Exploitation -> Resolution",
        "Relief -> Ease -> Transcendence -> Institutional Integrity",
        "Stranger -> Teacher -> Leader -> Surrogate",
        "Pre-interaction -> Normal Defense -> Reconstitution -> Termination"
      ],
      "correct": 1,
      "answerText": "Orientation -> Identification -> Exploitation -> Resolution",
      "explanation": "Urutan 4 fase wajib hafal di luar kepala: (1) Orientation (bangun trust & kontrak), (2) Identification (kenali masalah & respon selektif), (3) Exploitation/Kerja (manfaatkan penuh layanan), (4) Resolution (evaluasi & terminasi sehat).",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 440,
      "text": "[Kasus] Hari pertama Pak Budi masuk bangsal jiwa dengan cemas berat, perawat menyambutnya ramah, memperkenalkan nama, menjelaskan jam dinas serta aturan privasi ruang rawat, dan menyepakati tujuan pertemuan awal. Tahap yang sedang berlangsung adalah...",
      "options": [
        "Fase Identifikasi (Identification)",
        "Fase Rekonstitusi Tersier",
        "Fase Resolusi (Resolution)",
        "Fase Orientasi (Orientation)",
        "Fase Eksploitasi (Exploitation)"
      ],
      "correct": 3,
      "answerText": "Fase Orientasi (Orientation)",
      "explanation": "Perkenalan diri tanpa prasangka, klarifikasi peran, membangun rasa aman/trust, dan bikin kontrak awal tujuan itu ciri khas Fase Orientasi!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 441,
      "text": "[Kasus] Setelah beberapa kali bertemu, Mbak Rina mulai merasa nyaman dengan perawatnya, mulai paham apa aja pemicu paniknya, dan memilih berdiskusi aktif soal cara mengatasinya saat gejala cemas muncul. Ini tanda hubungan udah masuk ke fase...",
      "options": [
        "Fase Orientasi awal sebelum perkenalan",
        "Fase Penolakan Total tanpa batas profesional",
        "Fase Resolusi pascapulangan",
        "Fase Pra-kontrak administratif IGD",
        "Fase Identifikasi (Identification)"
      ],
      "correct": 4,
      "answerText": "Fase Identifikasi (Identification)",
      "explanation": "Di fase Identifikasi, pasien mulai mengenali masalahnya, memilih responnya terhadap perawat sebagai figur penolong (mandiri, bergantung, atau pasif), dan kecemasannya mulai menurun karena kebutuhan makin jelas.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 442,
      "text": "[Kasus] Memasuki minggu kedua rawat inap, Mas Doni aktif mengikuti latihan asertif harian, rajin nanya jadwal obat ke perawat, dan memanfaatkan fasilitas terapi kelompok di bangsal buat mengubah pola marahnya. Kondisi ini menggambarkan fase...",
      "options": [
        "Fase Stranger tanpa kontrak tujuan",
        "Fase Resolusi akhir masa rawat",
        "Fase Eksploitasi / Kerja (Exploitation)",
        "Fase Orientasi perkenalan awal",
        "Fase Surrogate proyeksi masa lalu"
      ],
      "correct": 2,
      "answerText": "Fase Eksploitasi / Kerja (Exploitation)",
      "explanation": "Kata 'eksploitasi' di sini bermakna positif banget: pasien *memanfaatkan semaksimal mungkin* seluruh sumber daya dan layanan keperawatan untuk bertumbuh dan mandiri!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 443,
      "text": "[Kasus] Menjelang pulang, gejala halusinasi Mas Doni terkendali, ia sudah punya jadwal kontrol poli, dan bersama perawat ia meninjau kemajuan yang udah dicapai sambil membahas perasaan perpisahan secara sehat tanpa ketergantungan lagi. Ini namanya fase...",
      "options": [
        "Fase Identifikasi",
        "Fase Resolusi (Resolution)",
        "Fase Eksploitasi awal",
        "Fase Orientasi",
        "Fase Ketergantungan Tak Terbatas"
      ],
      "correct": 1,
      "answerText": "Fase Resolusi (Resolution)",
      "explanation": "Di Fase Resolusi, tujuan klinis tercapai, ikatan ketergantungan dilepas bertahap secara sehat, kemajuan dirayakan, dan rencana tindak lanjut setelah pulang disusun rapi.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 444,
      "text": "Dalam dinamika 4 fase Peplau, peran perawat yang menerima pasien dengan hormat, ramah, dan bebas prasangka saat pertama kali bertemu (seperti menerima tamu baru) adalah peran...",
      "options": [
        "Counselor (Konselor)",
        "Surrogate (Figur Pengganti)",
        "Leader (Pemimpin Demokratis)",
        "Stranger (Orang Asing yang Bersahabat)",
        "Technical Expert (Ahli Teknis)"
      ],
      "correct": 3,
      "answerText": "Stranger (Orang Asing yang Bersahabat)",
      "explanation": "Pada pertemuan perdana di fase Orientasi, pasien dan perawat saling asing. Sebagai *Stranger*, perawat bersikap terbuka, hangat, dan tanpa menghakimi supaya pasien merasa aman seperti tamu terhormat.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 445,
      "text": "[Kasus] Saat pasien bertanya, 'Sus, besok operasi saya mulai jam berapa dan boleh nggak saya minum air putih jam 6 pagi nanti?', lalu perawat memberi jawaban faktual yang akurat dan singkat sesuai prosedur. Peran Peplau yang dijalankan di momen itu adalah...",
      "options": [
        "Resource Person (Narasumber Informasi Faktual)",
        "Pemutus hubungan terapeutik sepihak",
        "Stranger di pertemuan akhir",
        "Penentu hukuman pelanggaran aturan",
        "Surrogate (Pengganti Figur Orang Tua)"
      ],
      "correct": 0,
      "answerText": "Resource Person (Narasumber Informasi Faktual)",
      "explanation": "Menjawab pertanyaan spesifik pasien dengan info medis/prosedural yang akurat dan gampang dipahami itu peran *Resource Person*!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 446,
      "text": "Bedanya peran **Resource Person** vs **Teacher** di dalam daftar peran perawat Peplau terletak pada...",
      "options": [
        "Teacher dilarang memberi tahu jadwal prosedur rumah sakit kepada pasien rawat inap",
        "Resource Person memberi jawaban informasi faktual spesifik saat ditanya, sedangkan Teacher membimbing proses pembelajaran bertahap yang berangkat dari pengetahuan awal dan kesiapan pasien",
        "Resource Person bekerja pada fase Resolusi saja, sedangkan Teacher pada fase pra-interaksi",
        "Tidak ada perbedaan peran antara keduanya karena Peplau hanya memiliki dua peran perawat",
        "Resource Person hanya dilakukan oleh dokter spesialis, sedangkan Teacher oleh satpam ruang tunggu"
      ],
      "correct": 1,
      "answerText": "Resource Person memberi jawaban informasi faktual spesifik saat ditanya, sedangkan Teacher membimbing proses pembelajaran bertahap yang berangkat dari pengetahuan awal dan kesiapan pasien",
      "explanation": "Nuansanya halus tapi jelas: ngasih fakta singkat pas ditanya = *Resource Person*; ngedesain proses belajar bertahap (misal latih cara suntik insulin dari nol sampai bisa) = *Teacher*!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 447,
      "text": "Menurut Peplau sendiri, dari seluruh peran perawat yang ada, peran mana yang dianggap **paling penting dan sentral** dalam keperawatan jiwa/interpersonal karena membantu pasien memaknai perasaan dan pengalaman hidupnya?",
      "options": [
        "Pencatat Absensi Pengunjung",
        "Technical Expert (Ahli Teknis Alat)",
        "Administrator Ruang Rawat",
        "Counselor (Konselor)",
        "Stranger (Orang Asing)"
      ],
      "correct": 3,
      "answerText": "Counselor (Konselor)",
      "explanation": "Di slide & buku ditekankan tegas: *Counselor* adalah peran terpenting menurut Peplau, karena lewat konseling terapeutik perawat membantu pasien mengenali, memaknai, dan mengelola kecemasan serta pengalaman hidupnya sekarang!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 448,
      "text": "[Kasus] Seorang pasien lansia tiba-tiba manggil perawat muda dengan sebutan 'Nak' lalu menuntut perawat bersikap persis kayak anak kandungnya yang dulu merantau, bahkan marah kalau perawat nemenin pasien lain. Fenomena ini berkaitan erat dengan peran Peplau sebagai...",
      "options": [
        "Surrogate (Figur Pengganti) — perawat perlu sadar lalu dengan lembut bantu pasien membedakan realitas perawat profesional vs figur keluarganya",
        "Technical Expert — perawat langsung mengganti ukuran jarum infus pasien",
        "Teacher — perawat mengajar pasien sejarah biografi Hildegard Peplau",
        "Stranger — perawat tidak perlu memperkenalkan namanya sejak awal bertemu",
        "Resource Person — perawat langsung membelikan tiket kereta anak kandung pasien"
      ],
      "correct": 0,
      "answerText": "Surrogate (Figur Pengganti) — perawat perlu sadar lalu dengan lembut bantu pasien membedakan realitas perawat profesional vs figur keluarganya",
      "explanation": "Saat pasien memproyeksikan figur masa lalu (ibu, saudara, anak) ke diri kita, di situlah peran *Surrogate* muncul. Perawat nggak boleh baper atau malah ikut terbawa peran keluarga; bantu pasien sadar relasi profesionalnya sambil tetap hangat!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 449,
      "text": "Dalam peran **Leader** versi Peplau, bagaimana gaya kepemimpinan yang dijalankan perawat bersama pasien?",
      "options": [
        "Mengubah hubungan keperawatan menjadi hubungan atasan dan bawahan perusahaan",
        "Menyerahkan kepemimpinan ruang IGD kepada keluarga pasien yang paling vokal",
        "Membiarkan pasien tanpa arahan sama sekali meski berada dalam krisis keselamatan diri",
        "Kepemimpinan otoriter mutlak di mana pasien tidak boleh berpendapat tentang jadwal perawatannya",
        "Kepemimpinan demokratis dan partisipatif yang membantu pasien mengambil peran aktif menuju tujuan perawatan bersama, bukan memerintah otoriter"
      ],
      "correct": 4,
      "answerText": "Kepemimpinan demokratis dan partisipatif yang membantu pasien mengambil peran aktif menuju tujuan perawatan bersama, bukan memerintah otoriter",
      "explanation": "Peplau menolak gaya bossy-otoriter! Sebagai *Leader*, perawat membimbing jalannya kerja sama secara demokratis supaya pasien ikut pegang kemudi atas pemulihannya sendiri.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 450,
      "text": "Kenapa teknik **bertanya terbuka**, **refleksi**, **klarifikasi**, dan **validasi** lebih dijagokan Peplau dibanding nasihat cepat ('Sudah, jangan dipikirin, banyak berdoa aja!') saat pasien lagi cemas berat?",
      "options": [
        "Karena nasihat cepat merupakan tugas eksklusif dari dokter bedah ortopedi",
        "Karena validasi membuat perawat tidak perlu mencatat proses recording pasien",
        "Karena pertanyaan terbuka dan refleksi bikin pasien merasa didengar serta menggali makna kecemasannya sendiri untuk bertumbuh, sedangkan nasihat kilat sering menutup perasaan dan bikin pasien merasa diremehkan",
        "Karena perawat dilarang mengucapkan kalimat lebih dari tiga kata di dalam ruang wawancara",
        "Karena teori Peplau melarang pasien mengungkapkan rasa takut sebelum fase resolusi"
      ],
      "correct": 2,
      "answerText": "Karena pertanyaan terbuka dan refleksi bikin pasien merasa didengar serta menggali makna kecemasannya sendiri untuk bertumbuh, sedangkan nasihat kilat sering menutup perasaan dan bikin pasien merasa diremehkan",
      "explanation": "Kalimat klise 'udah sabar aja nggak usah takut' sering kali cuma bikin perawat lega sendiri, padahal pasien merasa nggak dipahami! Refleksi & pertanyaan terbuka membuka jalan bagi pasien mengenali sumber cemasnya.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 451,
      "text": "Salah satu hal unik di teori Peplau adalah cara dia memandang **kecemasan (*anxiety*)** dari pengaruh Sigmund Freud dan Sullivan. Menurut Peplau, kecemasan pada dasarnya adalah...",
      "options": [
        "Penyakit menular yang hanya dialami oleh pasien di bangsal psikiatri tertutup",
        "Tanda kegagalan total fase eksploitasi yang mengharuskan pasien dipulangkan paksa",
        "Kesalahan genetik di dalam Basic Structure yang tidak bisa dipengaruhi komunikasi",
        "Energi yang selalu muncul dalam hubungan manusia dan bisa dimanfaatkan sebagai tenaga pendorong belajar & perubahan kalau dikelola di tingkat ringan-sedang, tapi melumpuhkan kalau sudah berat/panik",
        "Sesuatu yang otomatis hilang hanya dengan mengatur pencahayaan kamar tidur"
      ],
      "correct": 3,
      "answerText": "Energi yang selalu muncul dalam hubungan manusia dan bisa dimanfaatkan sebagai tenaga pendorong belajar & perubahan kalau dikelola di tingkat ringan-sedang, tapi melumpuhkan kalau sudah berat/panik",
      "explanation": "Wawasan keren Peplau: cemas nggak selalu musuh! Cemas ringan-sedang itu justru bahan bakar kewaspadaan biar pasien mau belajar hal baru. Tugas perawat menenangkan cemas berat/panik turun ke level produktif biar pasien bisa mikir!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 452,
      "text": "Apa sih bedanya **hubungan terapeutik** versi Peplau dengan **pertemanan sosial biasa** di kafe atau kampus?",
      "options": [
        "Hubungan terapeutik melarang penggunaan empati, senyum hangat, dan kesopanan selama berbicara",
        "Hubungan terapeutik punya tujuan klinis berpusat pada kebutuhan pasien, kontrak waktu-peran yang jelas, kerahasiaan profesional bersyarat, dan evaluasi terukur—bukan saling curhat timbal balik dua arah demi kebutuhan pribadi perawat",
        "Pertemanan sosial memiliki batas waktu kontak yang dicatat dalam rekam medis resmi rumah sakit",
        "Dalam hubungan terapeutik, perawat wajib menceritakan seluruh masalah keuangan keluarganya kepada pasien",
        "Hubungan terapeutik hanya boleh berlangsung maksimal dua menit tanpa perkenalan nama"
      ],
      "correct": 1,
      "answerText": "Hubungan terapeutik punya tujuan klinis berpusat pada kebutuhan pasien, kontrak waktu-peran yang jelas, kerahasiaan profesional bersyarat, dan evaluasi terukur—bukan saling curhat timbal balik dua arah demi kebutuhan pribadi perawat",
      "explanation": "Jelas banget patokannya: di pertemanan sosial kita curhat gantian buat nyari nyaman dua belah pihak; di hubungan terapeutik, fokusnya 100% buat pemulihan dan kemandirian pasien dengan kontrak serta batas aman!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 453,
      "text": "Istilah **Therapeutic Use of Self** yang jadi ciri khas teori Hildegard Peplau berarti...",
      "options": [
        "Perawat menggunakan pengalaman sakit pribadinya sebagai pusat topik setiap sesi konseling",
        "Perawat berhak mengatur urusan pribadi keuangan dan warisan keluarga pasien",
        "Perawat memakai kepribadiannya secara sadar, empatik, jujur, dan terlatih lewat pengenalan diri untuk menjadi alat bantu penyembuhan dalam interaksi dengan pasien",
        "Perawat menggantikan peran seluruh obat medis dengan kekuatan sugesti pribadi semata",
        "Perawat membiarkan emosi marahnya meledak agar pasien belajar menghadapi kritik tajam"
      ],
      "correct": 2,
      "answerText": "Perawat memakai kepribadiannya secara sadar, empatik, jujur, dan terlatih lewat pengenalan diri untuk menjadi alat bantu penyembuhan dalam interaksi dengan pasien",
      "explanation": "Alat kerja paling mahal di keperawatan jiwa bukan cuma stetoskop, melainkan *diri perawat sendiri*! Lewat kesadaran diri tinggi, perawat tahu kapan perlu diam penuh hadir, kapan validasi, dan kapan menjaga batas.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 454,
      "text": "[Kasus] Seorang mahasiswa praktik merasa jengkel banget dan pengen ketus tiap kali ngerawat pasien yang cerewet nanya berulang-ulang, ternyata setelah direfleksikan cara bicara pasien itu ngingetin dia sama pamannya yang galak waktu kecil. Fenomena reaksi emosional perawat terhadap pasien ini dalam terapi interpersonal disebut...",
      "options": [
        "Countertransference — butuh kesadaran diri dan supervisi dosen/preseptor agar tidak merusak keobyektifan asuhan",
        "Transcendence — pencapaian kenyamanan maksimal melampaui batas lingkungan fisik",
        "Exploitation — pasien berhasil memanfaatkan layanan keperawatan untuk kemandirian",
        "Surrogate positif — perawat otomatis wajib menjadi anak angkat pasien tersebut",
        "Resolution — hubungan profesional telah berakhir dengan pencapaian semua target"
      ],
      "correct": 0,
      "answerText": "Countertransference — butuh kesadaran diri dan supervisi dosen/preseptor agar tidak merusak keobyektifan asuhan",
      "explanation": "Pasien memproyeksikan masa lalunya ke perawat = *transference / surrogate*. Sebaliknya, kalau perawat yang ke-trigger emosi masa lalunya ke pasien = *countertransference*! Itu sebabnya kesadaran diri (self-awareness) penting banget!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 455,
      "text": "Apakah empat fase Peplau (*Orientasi -> Identifikasi -> Eksploitasi -> Resolusi*) selalu berjalan kaku satu arah kayak rel kereta tanpa pernah bisa balik lagi?",
      "options": [
        "Hanya pasien psikiatri yang melewati empat fase sedangkan pasien bedah langsung loncat ke Resolusi",
        "Ya, setiap fase wajib berlangsung tepat tujuh hari berturut-turut di seluruh jenis bangsal",
        "Tidak, pasien selalu mulai dari fase Resolusi dulu lalu mundur ke Orientasi saat mau pulang",
        "Ya, sekali pasien masuk ke fase Eksploitasi maka mustahil kembali mengalami kecemasan fase Orientasi",
        "Tidak kaku linear; fase bisa berulang atau tumpang tindih secara dinamis kalau muncul krisis medis baru, kondisi memburuk, atau pergantian perawat penanggung jawab"
      ],
      "correct": 4,
      "answerText": "Tidak kaku linear; fase bisa berulang atau tumpang tindih secara dinamis kalau muncul krisis medis baru, kondisi memburuk, atau pergantian perawat penanggung jawab",
      "explanation": "Di praktik nyata manusia bukan robot! Pasien yang udah lancar latihan di fase Eksploitasi bisa tiba-tiba panik lagi (balik butuh penenangan Orientasi-Identifikasi) kalau besoknya hasil labnya memburuk atau perawatnya diganti.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 456,
      "text": "[Kasus] Saat pasien kanker berlinang air mata dan terdiam lama setelah mendengar kabar perlu kemoterapi lanjutan, tindakan komunikasi Peplau mana yang paling menunjukkan penggunaan **diam terapeutik (*therapeutic silence*)** yang tepat?",
      "options": [
        "Duduk tenang mendampingi tanpa buru-buru memotong dengan kata klise, memberi ruang aman agar pasien mencerna perasaannya sambil sesekali menjaga kontak mata hangat",
        "Mengisi keheningan dengan menceritakan kisah sedih keluarga perawat sendiri sepanjang sesi",
        "Langsung meninggalkan kamar dan mematikan lampu ruangan tanpa pamit agar tidak canggung",
        "Menyuruh pasien berhenti menangis seketika agar tidak mengganggu pasien ranjang sebelah",
        "Mengeluarkan ponsel untuk membalas pesan pribadi selama pasien menangis sepuluh menit"
      ],
      "correct": 0,
      "answerText": "Duduk tenang mendampingi tanpa buru-buru memotong dengan kata klise, memberi ruang aman agar pasien mencerna perasaannya sambil sesekali menjaga kontak mata hangat",
      "explanation": "Diam terapeutik bukan diam cuek atau main HP! Itu kehadiran penuh empati yang memberi ruang bernapas bagi emosi pasien tanpa memaksa mereka segera ceria demi kenyamanan perawat sendiri.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 457,
      "text": "Kenapa di layanan **telehealth / telenursing** modern, fase Orientasi versi Peplau tetap krusial dan bahkan punya syarat tambahan khusus?",
      "options": [
        "Karena pasien telehealth otomatis melewati fase Eksploitasi tanpa perlu membangun trust dulu",
        "Karena kontrak telehealth mewajibkan pasien membagikan kata sandi media sosialnya kepada perawat",
        "Karena di telehealth perawat dilarang menanyakan keluhan psikologis pasien melalui layar",
        "Karena batas profesional tidak berlaku apabila komunikasi dilakukan melalui panggilan video",
        "Karena selain perkenalan dan kontrak tujuan, perawat wajib memverifikasi identitas pasien, menjamin privasi ruang pasien, menjelaskan batas jam respons chat/video, dan menyepakati rencana darurat bila koneksi internet putus"
      ],
      "correct": 4,
      "answerText": "Karena selain perkenalan dan kontrak tujuan, perawat wajib memverifikasi identitas pasien, menjamin privasi ruang pasien, menjelaskan batas jam respons chat/video, dan menyepakati rencana darurat bila koneksi internet putus",
      "explanation": "Detail keren dari buku BAB 13! Di telehealth, ruang aman bukan cuma dinding kamar: cek apakah di belakang pasien ada orang lain yang nggak boleh dengar rahasia medisnya, jelasin jam balas chat biar batas jelas, dan bikin Plan B kalau sinyal hilang!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 458,
      "text": "Apa maksudnya **kerahasiaan bersyarat (*conditional confidentiality*)** yang wajib dijelaskan perawat kepada pasien di fase Orientasi?",
      "options": [
        "Kerahasiaan hanya berlaku selama pasien masih melunasi seluruh biaya administrasi klinik",
        "Rekam medis pasien dipajang secara terbuka di papan pengumuman ruang tunggu poli",
        "Perawat bebas menceritakan kondisi medis pasien kepada seluruh tetangga kampung demi edukasi",
        "Semua curhatan pasien dijaga ketat rahasianya, KECUALI bila ada risiko keselamatan serius (seperti niat bunuh diri, bahayakan orang lain, atau kewajiban lapor hukum keselamatan anak)",
        "Pasien hanya boleh bercerita kalau ada anggota keluarga yang ikut hadir mendengarkan"
      ],
      "correct": 3,
      "answerText": "Semua curhatan pasien dijaga ketat rahasianya, KECUALI bila ada risiko keselamatan serius (seperti niat bunuh diri, bahayakan orang lain, atau kewajiban lapor hukum keselamatan anak)",
      "explanation": "Jangan janji 'saya nggak akan bilang siapa-siapa 100% apapun yang terjadi!'—kalau tiba-tiba pasien ngaku siap bunuh diri malam ini, janji itu mengikat salah! Jelasin sejak awal bahwa rahasia dijaga ketat kecuali menyangkut bahaya keselamatan nyawa.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 459,
      "text": "Selain terkenal di keperawatan jiwa, riset klinis yang dicatat di PPT TM 14 menunjukkan teori Peplau ternyata juga efektif banget dipakai di unit non-jiwa seperti...",
      "options": [
        "Terbatas pada pengujian kualitas air minum sumur warga desa sebelum musim kemarau",
        "Dilarang digunakan di ruang medikal-bedah, maternitas, maupun puskesmas",
        "Pemulihan pascastroke (Jones 1995), pendampingan pasien kanker payudara (Price 1998), manajemen halusinasi (Reynolds 1998), hingga perawatan pasien gangguan berat jangka panjang (Thelander 1997)",
        "Khusus diterapkan pada pasien tidak sadar total di kamar jenazah rumah sakit",
        "Hanya berlaku untuk kalibrasi mesin anestesi di ruang operasi jantung terbuka"
      ],
      "correct": 2,
      "answerText": "Pemulihan pascastroke (Jones 1995), pendampingan pasien kanker payudara (Price 1998), manajemen halusinasi (Reynolds 1998), hingga perawatan pasien gangguan berat jangka panjang (Thelander 1997)",
      "explanation": "Slide PPT TM 14 nyantumin bukti riset lintas ruang: teori Peplau bukan eksklusif RSJ! Di mana pun ada manusia yang cemas, bingung hadapi stroke atau kanker payudara, hubungan terapeutik Peplau langsung relevan.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 460,
      "text": "Dalam riwayat hidupnya, pengalaman kerja apa yang memperkaya pandangan Peplau sebelum melahirkan buku tahun 1952?",
      "options": [
        "Mengabdi selama 40 tahun meneliti gaya hidup sehat di Michigan State University",
        "Pernah menjadi perawat sekolah, perawat privat, berdinas di U.S. Army Nurse Corps saat Perang Dunia II, lalu memelopori program pascasarjana psikiatri di Columbia dan mengajar 24 tahun di Rutgers University",
        "Menjadi peneliti kebijakan keselamatan pasien di Case Western Reserve University Ohio",
        "Menjadi ahli statistik pemerintah Inggris di rumah sakit militer Scutari pada Perang Krimea",
        "Bekerja sebagai biarawati pengajar sosiologi di Mount St. Mary's College Los Angeles"
      ],
      "correct": 1,
      "answerText": "Pernah menjadi perawat sekolah, perawat privat, berdinas di U.S. Army Nurse Corps saat Perang Dunia II, lalu memelopori program pascasarjana psikiatri di Columbia dan mengajar 24 tahun di Rutgers University",
      "explanation": "Karir Peplau lengkap banget: lulus diploma Pottstown, BA Bennington, MA-EdD Columbia, Army Nurse Corps PD II (neuropsikiatri militer!), dan 24 tahun membangun program keperawatan jiwa di Rutgers University!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 461,
      "text": "Di antara enam asumsi utama teori Hildegard Peplau, manakah yang paling pas menggambarkan peran keperawatan sebagai proses edukatif sekaligus pematangan diri?",
      "options": [
        "Hanya pasien yang belajar selama proses wawancara, sedangkan perawat sudah sempurna sejak lulus kuliah",
        "Keperawatan semata-mata merupakan seni membersihkan ruangan tanpa komponen ilmu perilaku",
        "Hubungan perawat-pasien bukan cuma bikin pasien pulih dari gejala, tapi menjadi pengalaman belajar interpersonal yang mematangkan kepribadian dan kompetensi koping keduanya (pasien maupun perawat)",
        "Perubahan perilaku pasien hanya dipicu oleh dosis obat penenang dan bukan hubungan antarmanusia",
        "Teori dan praktik keperawatan berjalan terpisah di jalur masing-masing tanpa saling memengaruhi"
      ],
      "correct": 2,
      "answerText": "Hubungan perawat-pasien bukan cuma bikin pasien pulih dari gejala, tapi menjadi pengalaman belajar interpersonal yang mematangkan kepribadian dan kompetensi koping keduanya (pasien maupun perawat)",
      "explanation": "Peplau menyebut hubungan interpersonal adalah proses *edukatif* dan *maturing force* (kekuatan yang mendewasakan) bagi kedua belah pihak—setiap interaksi tulus memperkaya kematangan klinis perawat sekaligus kemandirian pasien.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 462,
      "text": "Saat perawat bekerja di desa kecil tempat pasiennya kebetulan tetangga sendiri atau saudara jauh, dilema etik apa yang paling diingatkan dalam penerapan teori Peplau?",
      "options": [
        "Risiko *dual relationship* (batas ganda): perlu kejelasan ketat kapan berinteraksi sebagai tetangga dan kapan sebagai perawat profesional agar privasi klinis tidak bocor dan objektivitas terjaga",
        "Perawat dilarang menyapa tetangganya saat bertemu di pasar desa meskipun berada di luar jam kerja",
        "Pasien dari desa kecil tidak berhak mendapatkan fase Orientasi dan fase Resolusi",
        "Perawat wajib pindah rumah ke provinsi lain setiap kali ada tetangga yang sakit ringan",
        "Seluruh rahasia medis pasien otomatis menjadi milik seluruh warga rukun tetangga"
      ],
      "correct": 0,
      "answerText": "Risiko *dual relationship* (batas ganda): perlu kejelasan ketat kapan berinteraksi sebagai tetangga dan kapan sebagai perawat profesional agar privasi klinis tidak bocor dan objektivitas terjaga",
      "explanation": "Batas ganda (*dual relationship*) itu masalah nyata banget buat perawat puskesmas atau bidan desa! Solusinya bukan jadi sombong di kampung, tapi tegas memisah ruang konsultasi klinis, jaga kerahasiaan data rekam medis di luar jam kerja, dan rujuk bila konflik kepentingan terlalu dekat.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 463,
      "text": "Ketika perawat menjalankan peran **Technical Expert**, apa yang menjadi kunci agar peran ini tetap selaras dengan filosofi interpersonal Peplau?",
      "options": [
        "Melakukan seluruh prosedur teknis tanpa meminta persetujuan informasi pasien sebelumnya",
        "Menyelesaikan pemasangan infus secepat mungkin tanpa perlu menyapa atau melihat wajah pasien",
        "Memakai istilah teknis bahasa Latin paling rumit supaya pasien takut bertanya tentang kondisinya",
        "Menyerahkan peran teknis perawatan luka sepenuhnya kepada keluarga saat hari pertama rawat inap",
        "Keterampilan teknis (seperti pasang infus, rawat luka, atau atur alat medis) dilakukan secara aman sekaligus tetap diiringi komunikasi hormat yang menjaga martabat pasien, bukan memperlakukan pasien seperti benda"
      ],
      "correct": 4,
      "answerText": "Keterampilan teknis (seperti pasang infus, rawat luka, atau atur alat medis) dilakukan secara aman sekaligus tetap diiringi komunikasi hormat yang menjaga martabat pasien, bukan memperlakukan pasien seperti benda",
      "explanation": "Technical Expert bukan berarti jadi dingin kayak robot mekanik! Kompetensi klinis yang cekatan justru menumbuhkan rasa aman (*trust*) di fase Orientasi dan Eksploitasi bila dibungkus empati dan penghormatan.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 464,
      "text": "Kenapa di fase **Identifikasi**, respon pasien terhadap perawat bisa muncul dalam tiga pola berbeda (berpartisipasi mandiri, pasif bergantung, atau menolak/menarik diri)?",
      "options": [
        "Karena perawat melakukan kesalahan fatal dalam memperkenalkan nama lengkap di fase Orientasi",
        "Karena pengalaman interpersonal masa lalu, kecemasan, dan persepsi kemandirian tiap pasien menentukan cara mereka memosisikan diri terhadap tawaran bantuan perawat—dan perawat harus menyesuaikan pendampingan tanpa menghakimi",
        "Karena seluruh pasien yang pasif bergantung dipastikan tidak memiliki struktur dasar kehidupan",
        "Karena hanya pola menolak yang dianggap sehat secara psikologis oleh Hildegard Peplau",
        "Karena perawat tidak boleh melanjutkan ke fase Eksploitasi sebelum pasien berubah menjadi persis sama"
      ],
      "correct": 1,
      "answerText": "Karena pengalaman interpersonal masa lalu, kecemasan, dan persepsi kemandirian tiap pasien menentukan cara mereka memosisikan diri terhadap tawaran bantuan perawat—dan perawat harus menyesuaikan pendampingan tanpa menghakimi",
      "explanation": "Di fase Identifikasi, respon nggak seragam! Yang cenderung bergantung dibimbing pelan ke kemandirian; yang defensif/menarik diri diberi konsistensi aman tanpa dipaksa—inilah seni membaca dinamika relasi.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 465,
      "text": "Apa risiko paling serius jika sebuah bangsal atau klinik memutus hubungan perawatan mendadak tanpa melalui **Fase Resolusi** yang matang?",
      "options": [
        "Kecemasan pasien langsung berubah menjadi motivasi positif gaya hidup sehat ala HPM",
        "Pasien otomatis sembuh tiga kali lebih cepat karena terbiasa menghadapi kehilangan mendadak",
        "Fase Orientasi di kunjungan berikutnya otomatis tidak perlu dilakukan lagi oleh perawat",
        "Pasien merasa ditinggalkan/terabaikan (*abandonment*), kehilangan kepercayaan pada layanan kesehatan, rentan kambuh karena belum punya rencana tindak lanjut jelas, atau ketergantungan emosional tak terselesaikan",
        "Seluruh catatan Process Recording menjadi sah untuk dipublikasikan di media massa"
      ],
      "correct": 3,
      "answerText": "Pasien merasa ditinggalkan/terabaikan (*abandonment*), kehilangan kepercayaan pada layanan kesehatan, rentan kambuh karena belum punya rencana tindak lanjut jelas, atau ketergantungan emosional tak terselesaikan",
      "explanation": "Terminasi yang asal potong ('besok pulang ya, beres!') tanpa membahas perasaan berpisah, merekap capaian, & merangkai rencana setelah pulang bikin pasien kaget rapuh atau balik lagi masuk IGD!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 466,
      "text": "[Kasus] Pak Joko (55 tahun) marah-marah sambil teriak ke perawat IGD: 'Pelayanan sini lambat semua! Saya nggak mau dipegang sama kamu!' Respons komunikasi terapeutik Peplau mana yang paling aman dan profesional?",
      "options": [
        "Memeluk Pak Joko erat-erat secara mendadak agar ia merasa dicintai seperti anggota keluarga",
        "Membalas teriakan Pak Joko lebih keras supaya wibawa perawat tetap terjaga di depan pengunjung",
        "Mengancam akan menunda penanganan medis Pak Joko sampai ia meminta maaf di depan umum",
        "Menertawakan kemarahan Pak Joko supaya suasana ruang triase menjadi lebih santai",
        "Menjaga ketenangan suara dan jarak aman, memvalidasi rasa frustrasinya ('Saya lihat Bapak sangat kesal karena menunggu lama'), lalu mengklarifikasi apa yang paling membuatnya khawatir sekarang"
      ],
      "correct": 4,
      "answerText": "Menjaga ketenangan suara dan jarak aman, memvalidasi rasa frustrasinya ('Saya lihat Bapak sangat kesal karena menunggu lama'), lalu mengklarifikasi apa yang paling membuatnya khawatir sekarang",
      "explanation": "Hadapi kemarahan pasien dengan tenang (de-eskalasi): jangan ikut terpancing amarah, jaga jarak aman, validasi emosinya tanpa membenarkan agresi, dan fokus ke kebutuhan utamanya!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 467,
      "text": "Dalam 4 fase Peplau, kapan sih waktu yang paling tepat perawat pelan-pelan menggeser perannya dari lebih banyak memberi arah di awal menjadi pendorong kemandirian pasien mengambil alih?",
      "options": [
        "Mulai dari menit pertama di pintu IGD sebelum pasien menyebutkan keluhan utamanya",
        "Hanya dilakukan pada hari kepulangan pasien saat berkas kasir sudah ditandatangani",
        "Dari fase Orientasi-Identifikasi (membangun keamanan & kejelasan) bergeser menuju fase Eksploitasi (pasien aktif memegang kendali & memakai sumber daya) hingga Resolusi (lepas mandiri)",
        "Perawat harus mengambil alih penuh kemandirian pasien dari awal sampai akhir tanpa pernah melepaskannya",
        "Kemandirian pasien hanya berlaku pada teori Dorothea Orem dan dilarang di teori Peplau"
      ],
      "correct": 2,
      "answerText": "Dari fase Orientasi-Identifikasi (membangun keamanan & kejelasan) bergeser menuju fase Eksploitasi (pasien aktif memegang kendali & memakai sumber daya) hingga Resolusi (lepas mandiri)",
      "explanation": "Alur hubungan terapeutik Peplau itu bergerak dari *ketidakjelasan & butuh pegangan* di Orientasi menuju *pemberdayaan aktif* di Eksploitasi dan *kemandirian penuh* di Resolusi!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 468,
      "text": "Apa kontribusi **Hierarki Kebutuhan Abraham Maslow (1954)** terhadap teori hubungan interpersonal Peplau?",
      "options": [
        "Menyatakan bahwa kebutuhan fisik seperti oksigen dan nyeri bukan urusan keperawatan modern",
        "Mengingatkan perawat bahwa kebutuhan fisiologis dan rasa aman dasar pasien harus terpenuhi lebih dulu sebelum pasien sanggup terlibat optimal dalam refleksi emosional dan pertumbuhan interpersonal tingkat lanjut",
        "Membatasi komunikasi terapeutik hanya untuk pasien yang sudah mencapai puncak aktualisasi diri",
        "Menggantikan seluruh empat fase hubungan interpersonal dengan lima tingkat piramida makanan",
        "Menghapus peran Stranger dan Counselor dari seluruh tugas perawat bangsal"
      ],
      "correct": 1,
      "answerText": "Mengingatkan perawat bahwa kebutuhan fisiologis dan rasa aman dasar pasien harus terpenuhi lebih dulu sebelum pasien sanggup terlibat optimal dalam refleksi emosional dan pertumbuhan interpersonal tingkat lanjut",
      "explanation": "Maslow bikin perawat realistis: jangan ajak diskusi panjang soal makna hidup atau konflik keluarga kalau pasien masih sesak napas berat, kesakitan hebat, atau belum merasa aman!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 469,
      "text": "Bagaimana teknik **klarifikasi** dan **fokus** bekerja saat seorang pasien bercerita melantur ke mana-mana penuh kepanikan sehingga inti keluhannya kabur?",
      "options": [
        "Perawat menyuruh pasien menulis ringkasan seribu kata sebelum boleh melanjutkan sesi",
        "Perawat membiarkan pasien bicara non-stop tiga jam tanpa pernah mengecek maksud kalimatnya",
        "Perawat menyimpulkan sendiri isi pikiran pasien tanpa menanyakan kebenarannya kepada pasien",
        "Perawat dengan lembut mengembalikan arah pembicaraan pada poin penting ('Tadi Ibu sempat menyebut takut soal hasil lab besok—boleh ceritakan bagian mana yang paling bikin Ibu cemas?') dan mengecek ulang maksud perkataan pasien",
        "Perawat langsung menutup telinga dan mengganti topik ke cuaca di luar rumah sakit"
      ],
      "correct": 3,
      "answerText": "Perawat dengan lembut mengembalikan arah pembicaraan pada poin penting ('Tadi Ibu sempat menyebut takut soal hasil lab besok—boleh ceritakan bagian mana yang paling bikin Ibu cemas?') dan mengecek ulang maksud perkataan pasien",
      "explanation": "Teknik *focusing* & *clarifying* itu sangat membantu pasien yang pikirannya lagi kalut bercabang-cabang: perawat menolong dia menambatkan perhatian ke satu hal konkret tanpa merasa dipotong kasar.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 470,
      "text": "Mengapa perawat perlu mengenali tanda-tanda **Compassion Fatigue** (kelelahan empati) pada dirinya saat rutin menerapkan teori Peplau di unit paliatif atau psikiatri?",
      "options": [
        "Karena saat perawat sendiri kelelahan emosional dan tak sadar diri, empati berubah jadi sikap sinis, kaku, atau malah melampaui batas profesional demi mencari validasi dari pasien",
        "Karena satu-satunya obat kelelahan empati adalah menghapus fase Orientasi di bangsal",
        "Karena kelelahan empati hanya dialami oleh pasien dan tidak pernah terjadi pada tenaga kesehatan",
        "Karena Compassion Fatigue adalah tanda bahwa pasien sudah berhasil masuk ke fase Resolusi",
        "Karena perawat yang lelah emosional akan otomatis memperoleh gelar Master Keperawatan Jiwa"
      ],
      "correct": 0,
      "answerText": "Karena saat perawat sendiri kelelahan emosional dan tak sadar diri, empati berubah jadi sikap sinis, kaku, atau malah melampaui batas profesional demi mencari validasi dari pasien",
      "explanation": "Kalau 'alat ukur' utamanya adalah *diri kita sendiri* (Therapeutic Use of Self), maka merawat kesehatan mental perawat (supervisi klinis, refleksi diri, batas jam kerja) itu syarat wajib supaya tetap aman mendampingi pasien!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 471,
      "text": "[Kasus] Ibu Ratna baru pertama kali menjalani hemodialisa, tampak tegang menggenggam erat tasnya, dan berkata lirih 'Saya dengar dari tetangga kalau cuci darah sekali pasti keterusan sampai mati ya, Sus?'. Langkah pembuka terbaik perawat dalam fase Orientasi-Identifikasi adalah...",
      "options": [
        "Meninggalkan Ibu Ratna sendirian di ruang tunggu agar ia menenangkan dirinya sendiri dulu",
        "Memvalidasi rasa takutnya tanpa meremehkan ('Wajar sekali Ibu kepikiran setelah dengar cerita tetangga...'), lalu jalankan peran Resource Person menjelaskan fakta medis secara jujur & hangat sesuai kesiapan Ibu Ratna",
        "Memberi janji kosong 'Tenang Bu, sekali cuci darah pasti sembuh total besok tidak perlu datang lagi'",
        "Mengabaikan pertanyaannya dan langsung menusukkan jarum fistula tanpa kata pengantar",
        "Membentak halus 'Ibu jangan percaya omongan tetangga, ikuti saja kata dokter tanpa banyak tanya!'"
      ],
      "correct": 1,
      "answerText": "Memvalidasi rasa takutnya tanpa meremehkan ('Wajar sekali Ibu kepikiran setelah dengar cerita tetangga...'), lalu jalankan peran Resource Person menjelaskan fakta medis secara jujur & hangat sesuai kesiapan Ibu Ratna",
      "explanation": "Di satu momen singkat ini, perawat memadukan *Counselor* (validasi kecemasan), *Resource Person* (luruskan mitos dengan jujur tanpa janji palsu), dan bangun *trust* di fase Orientasi!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 472,
      "text": "Perbedaan mendasar antara **Virginia Henderson** dan **Hildegard Peplau** dalam memandang fokus utama keperawatan terletak pada...",
      "options": [
        "Keduanya merupakan penulis bersama buku Comfort Theory and Practice pada tahun 2003",
        "Henderson fokus di ruang jiwa tertutup, sedangkan Peplau hanya membahas sanitasi selokan kota",
        "Peplau merumuskan 14 kebutuhan dasar sedangkan Henderson merumuskan 4 fase interpersonal",
        "Henderson menyoroti kemandirian pasien memenuhi 14 kebutuhan dasar manusia, sedangkan Peplau menjadikan kualitas dinamika *hubungan interpersonal perawat–pasien* itu sendiri sebagai jantung intervensi terapeutik",
        "Henderson menolak empati perawat, sedangkan Peplau menolak pemenuhan kebutuhan makan dan napas pasien"
      ],
      "correct": 3,
      "answerText": "Henderson menyoroti kemandirian pasien memenuhi 14 kebutuhan dasar manusia, sedangkan Peplau menjadikan kualitas dinamika *hubungan interpersonal perawat–pasien* itu sendiri sebagai jantung intervensi terapeutik",
      "explanation": "Jangan tertukar! Henderson (14 kebutuhan dasar kemandirian) vs Peplau (4 fase & 7 peran dalam proses hubungan interpersonal terapeutik). Keduanya saling melengkapi banget di bangsal!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 473,
      "text": "Pada saat seorang perawat bertindak sebagai **Teacher** di fase Eksploitasi bagi pasien diabetes baru yang siap pulang, contoh tindakan paling tepat adalah...",
      "options": [
        "Melatih pasien secara bertahap menakar dosis pena insulin dan mengenali tanda hipoglikemia sambil menguji kembali pemahaman pasien dengan cara *teach-back*",
        "Memutuskan hubungan keperawatan detik itu juga sebelum pasien sempat memegang pena insulin",
        "Membiarkan pasien memproyeksikan figur ayahnya ke diri perawat tanpa klarifikasi realitas",
        "Memberikan daftar rumus biokimia pankreas dalam bahasa Inggris kepada pasien yang cemas",
        "Menjawab sepintas 'obatnya minum dua kali sehari ya' sambil berjalan keluar pintu ruangan"
      ],
      "correct": 0,
      "answerText": "Melatih pasien secara bertahap menakar dosis pena insulin dan mengenali tanda hipoglikemia sambil menguji kembali pemahaman pasien dengan cara *teach-back*",
      "explanation": "*Teacher* dalam kerangka Peplau membangun kompetensi pasien selangkah demi selangkah lewat partisipasi aktif dan pengecekan ulang (*teach-back*), bukan ceramah kilat sambil lalu!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 474,
      "text": "Kenapa di awal fase Orientasi, perawat nggak boleh langsung ngeborong ngasih solusi atau nasihat teknis panjang lebar sebelum *trust* terbentuk dan masalah diklarifikasi bersama?",
      "options": [
        "Karena peran Stranger mengharuskan perawat diam seribu bahasa selama satu minggu penuh",
        "Karena pasien di hari pertama selalu berada dalam kondisi koma dan tidak bisa mendengar suara",
        "Karena seluruh nasihat hanya boleh diberikan setelah pasien masuk ke fase Resolusi",
        "Karena di fase Orientasi perawat secara hukum dilarang berbicara tentang prosedur kesehatan",
        "Karena kalau pasien belum merasa aman dan didengar, nasihat cepat sering salah sasaran dari masalah aslinya, bikin pasien defensif, dan menghambat terbentuknya identifikasi masalah yang jujur"
      ],
      "correct": 4,
      "answerText": "Karena kalau pasien belum merasa aman dan didengar, nasihat cepat sering salah sasaran dari masalah aslinya, bikin pasien defensif, dan menghambat terbentuknya identifikasi masalah yang jujur",
      "explanation": "Banyak perawat muda buru-buru ngasih solusi padahal belum paham apa yang sebenarnya ditakutkan pasien! Bangun rasa aman dulu, dengerin keluhan aslinya, baru saran yang diberikan nyambung pas di hati.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 475,
      "text": "Manakah kalimat evaluasi yang paling membuktikan tercapainya tujuan teori **Hildegard E. Peplau** di akhir masa perawatan?",
      "options": [
        "Pasien hafal seluruh nama tujuh peran perawat dan tahun terbit buku Interpersonal Relations in Nursing",
        "Pasien menolak dipulangkan karena merasa hanya bisa tenang apabila terus berbicara dengan perawat tersebut setiap hari",
        "Pasien mengalami penurunan kecemasan destruktif, memahami pengalamannya, mampu memanfaatkan sumber daya kesehatan secara mandiri, dan siap melepas ketergantungan dengan rencana tindak lanjut yang matang",
        "Perawat berhasil membuat pasien patuh tanpa pernah mengajukan satu pertanyaan pun tentang penyakitnya",
        "Hubungan profesional berhasil berubah menjadi hubungan pertemanan pribadi di luar kendali kontrak klinis"
      ],
      "correct": 2,
      "answerText": "Pasien mengalami penurunan kecemasan destruktif, memahami pengalamannya, mampu memanfaatkan sumber daya kesehatan secara mandiri, dan siap melepas ketergantungan dengan rencana tindak lanjut yang matang",
      "explanation": "Suksesnya Peplau diukur dari *pertumbuhan & kemandirian* pasien saat berpisah di Resolusi—bukan pasien makin nempel nggak bisa lepas dari perawatnya!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 476,
      "text": "Apakah peran **Surrogate** hanya bermakna negatif (pasien keliru mengenali perawat) dalam praktik keperawatan?",
      "options": [
        "Tidak, peran Surrogate berarti perawat memang diwajibkan menggantikan posisi orang tua pasien di akta keluarga",
        "Ya, jika muncul fenomena Surrogate maka perawatan pasien wajib langsung dihentikan oleh pengadilan",
        "Surrogate merupakan sinonim dari tindakan pemberian obat penenang dosis tinggi",
        "Proyeksi pasien sering muncul alami tanpa disadari sebagai tanda kebutuhan afeksi/figur aman; peran perawat menjadi krusial secara positif ketika membantu pasien menyadari perbedaan realitas sehingga ia belajar relasi dewasa yang sehat",
        "Surrogate hanya muncul dalam layanan telehealth dan tidak pernah terjadi dalam pertemuan tatap muka"
      ],
      "correct": 3,
      "answerText": "Proyeksi pasien sering muncul alami tanpa disadari sebagai tanda kebutuhan afeksi/figur aman; peran perawat menjadi krusial secara positif ketika membantu pasien menyadari perbedaan realitas sehingga ia belajar relasi dewasa yang sehat",
      "explanation": "Proyeksi (*transference*) adalah bahan klinis yang wajar muncul di relasi intensif. Di tangan perawat yang sadar diri, momen Surrogate malah jadi jendela emas membantu pasien mengenali pola hubungannya sendiri!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 477,
      "text": "Saat pasien mengeluh 'Saya ngerasa nggak ada gunanya hidup lagi sejak dipecat dan istri minta cerai', respons **validasi & klarifikasi aman** mana yang paling tepat dipakai perawat sebelum melangkah lebih jauh?",
      "options": [
        "'Nanti saya panggilkan satpam kalau Bapak masih bicara soal perasaan sedih di ruangan ini'",
        "'Situasi yang Bapak hadapi berat sekali sampai bikin Bapak merasa putus asa begitu... Apakah belakangan ini sempat muncul pikiran untuk menyakiti diri sendiri?'",
        "'Mulai besok Bapak rajin olahraga pagi saja pasti langsung lupa masalah perceraiannya'",
        "'Ah jangan lebay Pak, di luar sana masih banyak orang yang jauh lebih menderita dari Bapak!'",
        "'Biar adil, saya juga pernah punya masalah berat waktu kuliah dulu tapi saya tahan saja'"
      ],
      "correct": 1,
      "answerText": "'Situasi yang Bapak hadapi berat sekali sampai bikin Bapak merasa putus asa begitu... Apakah belakangan ini sempat muncul pikiran untuk menyakiti diri sendiri?'",
      "explanation": "Validasi tulus tanpa menghakimi + skrining langsung risiko bunuh diri secara jelas dan penuh empati adalah standar keselamatan komunikasi terapeutik jiwa!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 478,
      "text": "Apa inti pelajaran dari penggabungan **penalaran deduktif dan induktif** yang dilakukan Peplau dalam menyusun teorinya?",
      "options": [
        "Penalaran induktif berarti memaksa pasien mengikuti satu kesimpulan tunggal buatan perawat",
        "Ia hanya memakai rumus matematika abstrak tanpa pernah berbicara dengan satu pun pasien rumah sakit",
        "Ia memadukan konsep teori besar (psikiatri Sullivan, Freud, Maslow secara deduktif) sekaligus temuan observasi nyata dari percakapan klinis harian lewat *process recordings* (secara induktif)",
        "Ia hanya melakukan survei kepuasan ruang parkir sebelum merumuskan empat fase komunikasi",
        "Ia menolak seluruh literatur psikologi sebelumnya dan hanya mengandalkan tebakan pribadi"
      ],
      "correct": 2,
      "answerText": "Ia memadukan konsep teori besar (psikiatri Sullivan, Freud, Maslow secara deduktif) sekaligus temuan observasi nyata dari percakapan klinis harian lewat *process recordings* (secara induktif)",
      "explanation": "Dua arah sekaligus bikin teori Peplau membumi: turun dari teori perilaku-kecemasan (deduktif) ketemu naik dari rekaman obrolan nyata ribuan pasien di bangsal (induktif)!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 479,
      "text": "Dalam proses *Process Recording* yang dibuat mahasiswa keperawatan, komponen penting apa yang wajib dianalisis di samping kata-kata lisan pasien?",
      "options": [
        "Isyarat non-verbal (ekspresi wajah, postur, kontak mata, jeda diam), pikiran/perasaan internal perawat sendiri, teknik komunikasi yang dipakai, dan evaluasi apakah tujuan terapeutik tercapai",
        "Nomor registrasi izin edar obat antibiotik yang disimpan di lemari farmasi ruangan",
        "Daftar menu makan siang bangsal beserta jumlah kalori setiap porsinya",
        "Hanya nama merek pulpen dan harga buku tulis yang dipakai mahasiswa saat praktik",
        "Rekaman suara rahasia keluarga pasien yang diunggah terbuka ke media sosial kampus"
      ],
      "correct": 0,
      "answerText": "Isyarat non-verbal (ekspresi wajah, postur, kontak mata, jeda diam), pikiran/perasaan internal perawat sendiri, teknik komunikasi yang dipakai, dan evaluasi apakah tujuan terapeutik tercapai",
      "explanation": "Di lembar Process Recording ada kolom verbal, non-verbal, refleksi perasaan perawat ('kok tadi aku deg-degan atau kesel ya?'), identifikasi teknik terapeutik vs non-terapeutik, dan rencana perbaikan!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 480,
      "text": "Mengapa Hildegard Peplau pernah dipercaya memimpin sebagai **Presiden dan Direktur Eksekutif American Nurses Association (ANA)** serta duduk di Dewan **ICN**?",
      "options": [
        "Karena ia menolak kewajiban sertifikasi pendidikan pascasarjana bagi perawat spesialis jiwa",
        "Karena teorinya hanya membahas masalah administrasi kepegawaian dan akuntansi rumah sakit",
        "Karena ia menentang seluruh organisasi profesi keperawatan agar dibubarkan di tingkat internasional",
        "Karena ia berprofesi sebagai dokter bedah saraf sebelum beralih menjadi administrator rumah sakit",
        "Karena visi kepemimpinannya memajukan profesionalisme, pendidikan tinggi keperawatan jiwa, otonomi profesi, dan standar mutu relasi asuhan pasien secara global"
      ],
      "correct": 4,
      "answerText": "Karena visi kepemimpinannya memajukan profesionalisme, pendidikan tinggi keperawatan jiwa, otonomi profesi, dan standar mutu relasi asuhan pasien secara global",
      "explanation": "Selain teoris besar, Peplau adalah organisator profesi ulung—satu-satunya tokoh yang pernah menjabat baik Presiden maupun Executive Director ANA sekaligus berkiprah di dewan ICN!",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    }
  ],
  "BAB 14": [
    {
      "id": 481,
      "text": "Secara etimologis, kata 'sistem' berasal dari bahasa Yunani *Systema* yang artinya...",
      "options": [
        "Aturan hukum tertulis yang hanya berlaku di instalasi gawat darurat rumah sakit",
        "Urutan angka statistik kematian tahunan di suatu wilayah geografis",
        "Proses pemberian analgesik intravena pada pasien pascabedah ortopedi",
        "Kumpulan benda terpisah yang bekerja masing-masing tanpa tujuan bersama",
        "Suatu keseluruhan yang tersusun dari sekian banyak bagian yang terikat dalam hubungan teratur dan saling berkaitan"
      ],
      "correct": 4,
      "answerText": "Suatu keseluruhan yang tersusun dari sekian banyak bagian yang terikat dalam hubungan teratur dan saling berkaitan",
      "explanation": "Slide awal PPT TM 15 menjelaskan etimologi *Systema* (Yunani): keseluruhan yang dibangun dari bagian-bagian yang saling terikat teratur menuju tujuan bersama.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 482,
      "text": "Menurut **Elias M. Awad (1979)** yang dikutip di PPT dosen TM 15, mana saja keempat ciri inti yang wajib dimiliki suatu sistem?",
      "options": [
        "Berorientasi pada hukuman individu, mengabaikan hierarki organisasi, bebas aturan, dan tanpa evaluasi",
        "Terdiri dari 14 kebutuhan dasar manusia, 4 mode adaptasi, dan 12 sel taksonomi kenyamanan",
        "Terbuka/relatif tertutup terhadap lingkungan, punya pengendalian & feedback, terdiri dari dua atau lebih subsistem, dan punya tujuan yang sama",
        "Hanya berbentuk wujud fisik mesin, tidak punya batas, dan terpisah dari sistem sosial masyarakat",
        "Tertutup rapat mutlak, tidak butuh masukan luar, hanya satu komponen tunggal, dan tanpa umpan balik"
      ],
      "correct": 2,
      "answerText": "Terbuka/relatif tertutup terhadap lingkungan, punya pengendalian & feedback, terdiri dari dua atau lebih subsistem, dan punya tujuan yang sama",
      "explanation": "Empat ciri sistem ala Elias M. Awad (1979): (1) terbuka/relatif tertutup, (2) ada kontrol & umpan balik, (3) tersusun atas >=2 subsistem yang berinteraksi, dan (4) punya satu arah tujuan bersama!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 483,
      "text": "Dalam sifat-sifat sistem menurut **A. Shode dan Dan Voich Jr. (1974)**, prinsip *holism* dalam sistem bermakna...",
      "options": [
        "Setiap bagian di dalam rumah sakit wajib bekerja sendirian tanpa mengenal unit lain",
        "Keseluruhan sistem punya sifat dan makna yang lebih utuh daripada sekadar penjumlahan bagian-bagiannya yang terpisah",
        "Bagian fisik bangunan rumah sakit jauh lebih penting daripada kerja sama tim klinis",
        "Sistem makhluk hidup tergolong sistem tertutup yang kebal terhadap pengaruh lingkungan",
        "Hasil keluaran sistem selalu identik persis dengan jumlah masukan yang masuk"
      ],
      "correct": 1,
      "answerText": "Keseluruhan sistem punya sifat dan makna yang lebih utuh daripada sekadar penjumlahan bagian-bagiannya yang terpisah",
      "explanation": "Sifat *holism* (whole > sum of parts): satu bangsal perawat-dokter-farmasi yang kompak menghasilkan keselamatan jauh lebih hebat daripada masing-masing kerja sendirian!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 484,
      "text": "Di PPT dosen, sistem dibedakan sebagai **Wujud** dan sebagai **Metode**. Contoh paling tepat dari *sistem sebagai wujud yang bersifat abstrak* adalah...",
      "options": [
        "Tempat tidur pasien, mesin ventilator ruang ICU, dan stetoskop perawat",
        "Kendaraan ambulans gawat darurat beserta tabung oksigen portabelnya",
        "Bangunan instalasi farmasi dan pipa saluran air bersih rumah sakit",
        "Nilai budaya kerja, etika profesi, dan norma komunikasi tim keperawatan dalam organisasi",
        "Langkah-langkah metode analisis sistem enam tahap untuk mengaudit antrean poli"
      ],
      "correct": 3,
      "answerText": "Nilai budaya kerja, etika profesi, dan norma komunikasi tim keperawatan dalam organisasi",
      "explanation": "Jangan ketukar! *Wujud Konkret* = fisik bisa disentuh (alat medis, tubuh manusia, gedung). *Wujud Abstrak* = gagasan, kebudayaan, norma, sistem nilai! Sedangkan *Metode* = cara kerja/pendekatan sistemik (misal tata kelola mutu).",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 485,
      "text": "Dalam hierarki sistem pelayanan kesehatan Indonesia (*Suprasistem -> Sistem -> Subsistem*), kalau kita memosisikan **Rumah Sakit Daerah** sebagai *Sistem*, maka pasangan *Suprasistem* dan *Subsistem*-nya adalah...",
      "options": [
        "Suprasistem: Sistem Kesehatan Nasional / Kemenkes & Pemda; Subsistem: Unit Gawat Darurat, Bangsal Rawat Inap, Farmasi, dan Unit Keperawatan RS",
        "Suprasistem: Satu botol cairan infus RL; Subsistem: Sistem Kesehatan Regional ASEAN",
        "Suprasistem: Bangsal Bedah RS; Subsistem: Dinas Kesehatan Provinsi",
        "Suprasistem: Jadwal shift seorang perawat jaga; Subsistem: Undang-Undang Keperawatan Nasional",
        "Suprasistem: Ruang Poli Gigi; Subsistem: Organisasi Kesehatan Dunia (WHO)"
      ],
      "correct": 0,
      "answerText": "Suprasistem: Sistem Kesehatan Nasional / Kemenkes & Pemda; Subsistem: Unit Gawat Darurat, Bangsal Rawat Inap, Farmasi, dan Unit Keperawatan RS",
      "explanation": "Hierarki itu relatif tergantung titik fokus kita! Kalau fokusnya *RS* (= Sistem), maka wadah di atasnya adalah Kemenkes/Sistem Kesehatan Daerah (= *Suprasistem*), dan unit-unit di dalamnya kayak IGD/Farmasi/Keperawatan adalah *Subsistem*-nya.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 486,
      "text": "Dalam komponen dasar sistem (*Input -> Proses -> Output -> Outcome -> Umpan Balik*), ketersediaan jumlah perawat jaga, data triase pasien masuk, stok obat, dan protokol keselamatan tergolong sebagai...",
      "options": [
        "Outcome (Dampak Bermakna)",
        "Input (Masukan)",
        "Negative Feedback (Umpan Balik Penyeimbang)",
        "Output (Keluaran Langsung)",
        "Proses (Throughput)"
      ],
      "correct": 1,
      "answerText": "Input (Masukan)",
      "explanation": "Semua sumber daya, tenaga manusia, informasi pasien masuk, alat, obat, dan pedoman yang masuk ke dalam mesin pelayanan adalah *Input*!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 487,
      "text": "[Kasus] Di sebuah poli diabetes, seluruh pasien pulang tercatat 100% sudah dikasih edukasi diet oleh perawat (selesai dilaksanakan), tapi 3 bulan kemudian angka pasien rawat ulang akibat komplikasi gula tak terkontrol ternyata tetap tinggi. Dalam istilah sistem, capaian '100% pasien diberi edukasi' vs 'angka rawat ulang tak turun' masing-masing adalah...",
      "options": [
        "100% edukasi selesai = Outcome; angka rawat ulang = Input sebelum pasien masuk rumah sakit",
        "Keduanya sama-sama tergolong Input yang tidak memerlukan evaluasi feedback",
        "Keduanya membuktikan bahwa proses throughput di poli diabetes tidak pernah melibatkan perawat",
        "100% edukasi selesai = Output (keluaran prosedural langsung); angka rawat ulang & kontrol gula = Outcome (dampak kesehatan jangka panjang)",
        "Angka rawat ulang adalah Output positif sedangkan edukasi adalah batas sistem tertutup"
      ],
      "correct": 3,
      "answerText": "100% edukasi selesai = Output (keluaran prosedural langsung); angka rawat ulang & kontrol gula = Outcome (dampak kesehatan jangka panjang)",
      "explanation": "Pembeda super penting di manajemen sistem kesehatan: *Output* itu sekadar hitungan produk/kegiatan beres dikerjakan (brosur terbagi, edukasi kelar). *Outcome* itu perubahan nyata yang bermakna pada kesehatan dan kualitas hidup pasien!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 488,
      "text": "Apa beda cara kerja **Umpan Balik Negatif (*Negative / Balancing Feedback*)** dengan **Umpan Balik Positif (*Positive / Reinforcing Feedback*)** dalam sistem bangsal RS?",
      "options": [
        "Umpan balik negatif mengoreksi penyimpangan agar sistem kembali stabil ke standar keselamatan; umpan balik positif memperkuat/mengeskalasi perubahan hingga bisa memicu lingkaran setan makin parah (atau pertumbuhan pesat)",
        "Umpan balik negatif selalu berbahaya dan dilarang di rumah sakit, sedangkan umpan balik positif selalu aman",
        "Keduanya bekerja hanya apabila sistem berada dalam keadaan tertutup rapat dari lingkungan luar",
        "Umpan balik negatif berarti komentar buruk yang merusak moral perawat, sedangkan umpan balik positif berarti pujian manajer",
        "Umpan balik positif berfungsi menstabilkan kesalahan dosis obat kembali ke jalur aman"
      ],
      "correct": 0,
      "answerText": "Umpan balik negatif mengoreksi penyimpangan agar sistem kembali stabil ke standar keselamatan; umpan balik positif memperkuat/mengeskalasi perubahan hingga bisa memicu lingkaran setan makin parah (atau pertumbuhan pesat)",
      "explanation": "Jebakan kata 'positif/negatif' di teori sistem! Bukan soal pujian atau omelan ya: *Negative/Balancing* = penyeimbang korektif (suhu panas -> AC nyala dinginin balik ke 24°C; ada near-miss obat -> perbaiki alur); *Positive/Reinforcing* = efek bola salju/eskalasi (lelah -> error -> lembur perbaikan -> makin lelah -> makin banyak error!).",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 489,
      "text": "[Kasus] Di ruang bedah yang kekurangan perawat, jam kerja lembur bikin staf kelelahan -> kelelahan memicu kesalahan input data obat -> kesalahan itu butuh waktu tambahan melapor & mengulang tindakan -> staf makin terbebani & makin kelelahan keesokan harinya. Dinamika sistem ini adalah contoh jelas dari...",
      "options": [
        "Negative / Balancing Feedback Loop yang otomatis menstabilkan beban kerja",
        "Sistem tertutup statis tanpa pertukaran energi dengan lingkungan",
        "Pencegahan primer organisasi sesuai standar WHO",
        "Keberhasilan Outcome klinis jangka panjang tanpa kondisi laten",
        "Positive / Reinforcing Feedback Loop (lingkar umpan balik penguat yang memperbesar krisis beban kerja–error)"
      ],
      "correct": 4,
      "answerText": "Positive / Reinforcing Feedback Loop (lingkar umpan balik penguat yang memperbesar krisis beban kerja–error)",
      "explanation": "Ini contoh klasik *lingkaran setan (reinforcing loop)* di layanan kesehatan! Kalau nggak diputus dengan intervensi input/proses (misal tambah rasio staf atau benahi alur), error dan burnout makin menggulung membesar.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 490,
      "text": "Kenapa di PPT & buku FTK ditegaskan pelayanan keperawatan Indonesia menurut **UU No. 38 Tahun 2014 tentang Keperawatan** punya 4 elemen khas? Elemen tersebut meliputi...",
      "options": [
        "Berorientasi pada keuntungan penjualan alat kesehatan semata tanpa pencegahan primer",
        "Menghapus seluruh kolaborasi lintas profesi karena keperawatan sistem tertutup",
        "Berbasis ilmu terapan (applied science), berorientasi pelayanan (service-oriented), menyasar individu hingga komunitas, dan mencakup 3 tingkat pencegahan (primer, sekunder, tersier)",
        "Hanya berbasis pengalaman empiris tanpa ilmu, fokus kamar operasi saja, dan hanya melayani individu kaya",
        "Membatasi kewenangan perawat hanya di fasilitas rumah sakit tersier tipe A di ibu kota"
      ],
      "correct": 2,
      "answerText": "Berbasis ilmu terapan (applied science), berorientasi pelayanan (service-oriented), menyasar individu hingga komunitas, dan mencakup 3 tingkat pencegahan (primer, sekunder, tersier)",
      "explanation": "Slide PPT TM 15 merujuk langsung ke sistem pelayanan keperawatan berdasar UU No. 38/2014: ilmu terapan, orientasi layanan, sasaran luas (individu-keluarga-kelompok-masyarakat), dan mencakup pencegahan primer-sekunder-tersier!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 491,
      "text": "Dalam model **The Nursing Services Delivery Theory (Meyer & O’Brien-Pallas, 2010)** yang dijelaskan di materi TM 15, bagaimana alur kerja organisasi memengaruhi hasil keperawatan?",
      "options": [
        "Model tersebut meniadakan umpan balik negatif supaya perawat tidak perlu melaporkan beban kerja",
        "Output organisasi hanya diukur dari jumlah brosur kesehatan yang dicetak per tahun",
        "Pasien langsung menghasilkan Output klinis sendiri tanpa pernah berinteraksi dengan faktor staf dan kebijakan RS",
        "Input (karakteristik pasien, staf, konteks RS) masuk ke Throughput (Suprasistem Organisasi & Subsistem Produksi Keperawatan) menghasilkan Output klinis, SDM, & organisasi yang terus disesuaikan lewat Negative Feedback & mekanisme pembaruan",
        "Throughput hanya berisi mesin laboratorium tanpa melibatkan aktivitas pengkajian perawat"
      ],
      "correct": 3,
      "answerText": "Input (karakteristik pasien, staf, konteks RS) masuk ke Throughput (Suprasistem Organisasi & Subsistem Produksi Keperawatan) menghasilkan Output klinis, SDM, & organisasi yang terus disesuaikan lewat Negative Feedback & mekanisme pembaruan",
      "explanation": "Teori Meyer & O'Brien-Pallas (2010) menjembatani sistem terbuka dengan manajemen keperawatan nyata: gimana kondisi organisasi (Suprasistem) & alur produksi bangsal (Subsistem) ngubah input jadi mutu klinis plus kesejahteraan SDM perawat!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 492,
      "text": "Dalam buku BAB 14 & PPT TM 15, disebutkan **6 langkah Analisis Sistem** untuk membedah masalah pelayanan. Langkah pertama dan terakhirnya secara berurutan adalah...",
      "options": [
        "Pertama: pecat seluruh staf yang melakukan kesalahan; Terakhir: tutup akses data laporan insiden",
        "Pertama: identifikasi masalah & tetapkan batas sistem; Terakhir (ke-6): uji coba perbaikan skala kecil dan evaluasi berkala",
        "Pertama: tentukan batas tertutup total; Terakhir: salahkan ketidakpatuhan pasien",
        "Pertama: beli perangkat lunak paling mahal; Terakhir: baru identifikasi masalah dua tahun kemudian",
        "Pertama: ubah semua SOP rumah sakit sekaligus secara permanen; Terakhir: lewati tahap pengumpulan data"
      ],
      "correct": 1,
      "answerText": "Pertama: identifikasi masalah & tetapkan batas sistem; Terakhir (ke-6): uji coba perbaikan skala kecil dan evaluasi berkala",
      "explanation": "Urutan logis 6 langkah analisis sistem: (1) identifikasi masalah & batas sistem -> (2) kumpulkan data komponen -> (3) petakan Input-Proses-Output-Feedback -> (4) cari kemacetan/kondisi laten -> (5) rancang intervensi -> (6) uji skala kecil & evaluasi berkala!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 493,
      "text": "WHO menegaskan rumah sakit dan layanan kesehatan adalah **Sistem Kompleks Adaptif (*Complex Adaptive System*)**, yang berarti...",
      "options": [
        "Manusia tidak mampu belajar dari pengalaman kesalahan sistem di masa lalu",
        "Setiap tindakan keperawatan memiliki satu hasil linear seragam layaknya tombol sakelar lampu di pabrik",
        "Banyak agen (pasien, keluarga, perawat, dokter, teknologi) terus belajar, beradaptasi, dan berinteraksi secara non-linear sehingga muncul pola baru yang tak selalu mudah diprediksi mekanis",
        "Semua aturan klinis bersifat kacau tanpa pedoman keselamatan maupun bukti ilmiah",
        "Rumah sakit harus menutup diri dari perubahan budaya masyarakat dan kebijakan pembiayaan"
      ],
      "correct": 2,
      "answerText": "Banyak agen (pasien, keluarga, perawat, dokter, teknologi) terus belajar, beradaptasi, dan berinteraksi secara non-linear sehingga muncul pola baru yang tak selalu mudah diprediksi mekanis",
      "explanation": "Beda sama mesin mobil (*complicated/rumit* tapi bisa diprediksi persis), rumah sakit itu *complex adaptive*: manusianya punya emosi, belajar dari pengalaman, dan perubahan kecil di satu sudut bisa berdampak besar non-linear di sudut lain!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 494,
      "text": "Istilah **Kondisi Laten (*Latent Conditions*)** dalam sistem keselamatan pasien paling tepat merujuk pada...",
      "options": [
        "Kelemahan tersembunyi di desain sistem (seperti tata letak kemasan obat mirip, rasio perawat tidak aman, alur formulir membingungkan, atau miskomunikasi serah terima) yang menunggu memicu insiden",
        "Kesengajaan jahat satu oknum perawat untuk mencelakai pasien di ruang rawat inap",
        "Penolakan pasien menandatangani surat persetujuan operasi di ruang poli bedah",
        "Penyakit menular yang sedang dalam masa inkubasi di tubuh pasien baru masuk IGD",
        "Keterlambatan pasien meminum vitamin harian setelah sudah pulang ke rumah"
      ],
      "correct": 0,
      "answerText": "Kelemahan tersembunyi di desain sistem (seperti tata letak kemasan obat mirip, rasio perawat tidak aman, alur formulir membingungkan, atau miskomunikasi serah terima) yang menunggu memicu insiden",
      "explanation": "Pendekatan sistem ngajarin budaya *just culture* (non-blaming): saat ada error, jangan berhenti di 'siapa salah?', tapi gali *kondisi laten*—kenapa sistem bikin manusia gampang kepeleset di titik itu?",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 495,
      "text": "[Kasus] Seorang pasien lansia gagal jantung diantar pulang ke rumah, tapi resep obat baru dari dokter spesialis di RS belum nyambung datanya dengan puskesmas setempat dan keluarga bingung dosis pil yang mirip warnanya. Dua minggu kemudian pasien masuk IGD lagi karena sesak berat. Celah sistem yang paling kentara adalah...",
      "options": [
        "Masalah biologis tunggal yang tidak ada kaitannya dengan alur rujukan layanan",
        "Kelebihan umpan balik penyeimbang di tingkat Kementerian Kesehatan pusat",
        "Tertutupnya sistem farmasi akibat pasien terlalu patuh minum obat di rumah",
        "Kegagalan teori Peplau membangun fase Stranger saat pasien baru lahir",
        "Terputusnya kontinuitas pelayanan dan komunikasi antar-subsistem saat transisi (RS -> puskesmas -> keluarga)"
      ],
      "correct": 4,
      "answerText": "Terputusnya kontinuitas pelayanan dan komunikasi antar-subsistem saat transisi (RS -> puskesmas -> keluarga)",
      "explanation": "Transisi perawatan (dari RS ke puskesmas/rumah) itu titik paling rawan di sistem! Kalau subsistem RS dan puskesmas nggak nyambung informasinya, pasien yang jatuh ke celah fragmen layanan.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 496,
      "text": "Kenapa di soal-soal sistem sering diingatkan bahaya **jeda waktu (*time delay*)** antara perubahan kebijakan/tindakan hari ini dan dampaknya di laporan?",
      "options": [
        "Karena dampak kebijakan (misal pengurangan perawat atau edukasi gizi baru) sering baru terlihat beberapa bulan kemudian; kalau manajer nggak sabar membaca jeda waktu, ia bisa salah menarik kesimpulan atau bereaksi berlebihan",
        "Karena umpan balik negatif hanya terjadi apabila jeda waktunya lebih dari sepuluh tahun",
        "Karena jam dinding di instalasi gawat darurat rumah sakit selalu bergerak lebih lambat",
        "Karena data medis pasien otomatis terhapus dari server setelah melewati jeda dua puluh empat jam",
        "Karena jeda waktu membuat komponen Input langsung berubah menjadi Basic Structure Core"
      ],
      "correct": 0,
      "answerText": "Karena dampak kebijakan (misal pengurangan perawat atau edukasi gizi baru) sering baru terlihat beberapa bulan kemudian; kalau manajer nggak sabar membaca jeda waktu, ia bisa salah menarik kesimpulan atau bereaksi berlebihan",
      "explanation": "Misal pemotongan jam pelatihan staf hari ini nggak langsung bikin insiden besok pagi, tapi 4 bulan lagi saat staf baru kewalahan! Membaca *time delay* mencegah pengambil keputusan salah baca situasi.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 497,
      "text": "Dalam skema **Batas Sistem (*System Boundary*)** yang sehat pada organisasi keperawatan, batas tersebut harus bersifat...",
      "options": [
        "Berubah menjadi sistem tertutup mutlak setiap kali terjadi wabah penyakit menular",
        "Tanpa batas sama sekali sehingga siapa saja dari luar bebas mengubah catatan dosis obat di ICU",
        "Tembok beton kedap komunikasi sehingga unit rawat inap tidak boleh tahu data dari instalasi IGD",
        "Menghalangi keluarga pasien berkomunikasi dengan perawat penanggung jawab",
        "Jelas peran dan kewenangannya namun tetap permeabel (terbuka selektif menerima input info/kebutuhan masyarakat dan berkoordinasi lintas batas)"
      ],
      "correct": 4,
      "answerText": "Jelas peran dan kewenangannya namun tetap permeabel (terbuka selektif menerima input info/kebutuhan masyarakat dan berkoordinasi lintas batas)",
      "explanation": "Batas sistem menandai mana 'dalam' dan mana 'luar' unit, tapi pada sistem terbuka kayak layanan kesehatan, batasnya harus tembus selektif: menerima masukan komunitas & koordinasi antarunit sambil tetap menjaga privasi & standar!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 498,
      "text": "Siapa saja tokoh teoretis keperawatan terkenal selain Betty Neuman dan Sister Callista Roy yang modelnya juga berakar langsung pada **cara pandang Sistem** di TM 15?",
      "options": [
        "Sigmund Freud, Albert Bandura, dan Gerald Caplan semata",
        "Florence Nightingale sebagai pencetus teori General Systems Ludwig von Bertalanffy tahun 1968",
        "Ida Jean Orlando dan Abraham Maslow sebagai pencetus teori fisika kuantum",
        "Imogene King (Goal Attainment), Martha Rogers (Unitary Human Beings), dan Dorothy Johnson (Behavioral System)",
        "Nola Pender dan Hildegard Peplau sebagai penyusun UU No. 38 Tahun 2014"
      ],
      "correct": 3,
      "answerText": "Imogene King (Goal Attainment), Martha Rogers (Unitary Human Beings), dan Dorothy Johnson (Behavioral System)",
      "explanation": "Di slide PPT TM 15 & buku BAB 14 dirinci deretan model keperawatan berbasis sistem: Neuman (Systems Model), Roy (Adaptation), Imogene King, Martha Rogers, Dorothy Johnson, plus Meyer & O'Brien-Pallas!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 499,
      "text": "[Kasus] Manajemen RS langsung membeli sistem Rekam Medis Elektronik (RME) super mahal tanpa pernah mengajak perawat bangsal berdiskusi soal alur kerja nyata, akibatnya perawat malah butuh waktu 2 kali lebih lama mengetik dan makin jarang ngobrol dengan pasien. Dalam evaluasi sistem BAB 14, akar kegagalan digitalisasi ini adalah...",
      "options": [
        "Perawat pada dasarnya tidak mampu mengoperasikan perangkat komputer modern di era digital",
        "RME selalu menurunkan kualitas keselamatan pasien di seluruh rumah sakit di dunia",
        "Teknologi tidak didesain secara human-centred (tidak melibatkan pengguna aktif dalam alur proses sehingga menambah beban kognitif & menyumbat throughput asuhan)",
        "Sistem kesehatan adalah sistem tertutup yang melarang penggunaan catatan elektronik",
        "Pasien di ruang rawat inap seharusnya mengisi sendiri seluruh catatan medis keperawatannya"
      ],
      "correct": 2,
      "answerText": "Teknologi tidak didesain secara human-centred (tidak melibatkan pengguna aktif dalam alur proses sehingga menambah beban kognitif & menyumbat throughput asuhan)",
      "explanation": "Pelajaran mahal digitalisasi klinis: teknologi bagus yang dipaksakan tanpa memetakan *alur throughput perawat* malah jadi stressor baru! Digitalisasi aman wajib *human-centred*, libatkan user sejak desain, dan uji skala kecil!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 500,
      "text": "Dalam penerapan **agronursing** (keperawatan pertanian), mengapa ketidakpatuhan petani hipertensi minum obat nggak boleh buru-buru disimpulkan sebagai 'petaninya bandel nggak peduli nyawa'?",
      "options": [
        "Karena pendekatan sistem melarang perawat menanyakan kepatuhan minum obat pasien",
        "Karena pendekatan sistem melihat keterkaitan utuh antara jarak faskes, stok obat puskesmas, jadwal musim tanam/panen, harga beli/ongkos transport, norma kelompok tani, dan cara komunikasi petugas poli",
        "Karena stok obat di apotek desa termasuk bagian dari variabel genetik petani",
        "Karena semua masalah kesehatan petani otomatis selesai cukup dengan memasang spanduk di sawah",
        "Karena petani secara biologis tidak memerlukan pengendalian tekanan darah di masa tua"
      ],
      "correct": 1,
      "answerText": "Karena pendekatan sistem melihat keterkaitan utuh antara jarak faskes, stok obat puskesmas, jadwal musim tanam/panen, harga beli/ongkos transport, norma kelompok tani, dan cara komunikasi petugas poli",
      "explanation": "Berpikir sistemik membuka mata kita: petani mungkin bukan 'bandel', tapi apotek puskesmas sering kosong pas musim tanam, ongkos ojek ke kota mahal, atau jam buka poli bentrok jam panen! Solusinya juga harus sistemik (posyandu tani sore/stok kader).",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 501,
      "text": "Apa maksud konsep **Transformasi** di dalam komponen *Proses / Throughput* sistem pelayanan keperawatan?",
      "options": [
        "Proses memindahkan pasien pulang paksa tanpa evaluasi keselamatan",
        "Perubahan nama gedung rumah sakit umum daerah menjadi rumah sakit khusus swasta",
        "Pengolahan nyata seluruh Input (tenaga, data asesmen, obat, alat, ilmu keperawatan) melalui pengkajian, intervensi klinis, komunikasi, dan koordinasi menjadi Output & Outcome kesehatan pasien",
        "Penghapusan umpan balik negatif dari laporan bulanan mutu ruangan",
        "Penggantian seluruh peran perawat dengan robot otomatis di bangsal bedah"
      ],
      "correct": 2,
      "answerText": "Pengolahan nyata seluruh Input (tenaga, data asesmen, obat, alat, ilmu keperawatan) melalui pengkajian, intervensi klinis, komunikasi, dan koordinasi menjadi Output & Outcome kesehatan pasien",
      "explanation": "Kalau *Input* cuma numpuk di gudang tanpa diolah, nggak jadi kesembuhan! *Proses/Throughput* adalah ruang mesin tempat perawat mentransformasi pengetahuan, obat, alat, & empati menjadi kesembuhan nyata.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 502,
      "text": "Di antara pilihan berikut, mana yang menggambarkan pembagian kerja lintas level **Mikro–Meso–Makro** paling rapi saat menggabungkan seluruh teori FTK dari BAB 6 hingga BAB 14?",
      "options": [
        "Level Mikro (relasi pasien): Peplau, Henderson, Orem, Kolcaba; Level Meso (unit/kelompok/promosi): Nightingale, Roy, Neuman, Pender; Level Makro/Integratif (organisasi & sistem lintas sektor): Pendekatan Sistem & UU Keperawatan",
        "Hanya Florence Nightingale yang boleh diterapkan pada masyarakat dan rumah sakit modern",
        "Peplau khusus mengurus kebijakan Kementerian Kesehatan pusat; Sistem khusus memasang infus",
        "Level Mikro hanya untuk membeli obat; Level Makro hanya untuk menenangkan bayi menangis",
        "Seluruh teori dari BAB 6 sampai BAB 13 dilarang berinteraksi dengan pendekatan sistem BAB 14"
      ],
      "correct": 0,
      "answerText": "Level Mikro (relasi pasien): Peplau, Henderson, Orem, Kolcaba; Level Meso (unit/kelompok/promosi): Nightingale, Roy, Neuman, Pender; Level Makro/Integratif (organisasi & sistem lintas sektor): Pendekatan Sistem & UU Keperawatan",
      "explanation": "Sintesis penutup buku FTK yang elegan banget: dari ranjang pasien (Mikro), unit/keluarga/komunitas (Meso), sampai jaringan kebijakan & manajemen RS (Makro), pendekatan sistem merangkai semua pakar jadi satu kesatuan harmonis!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 503,
      "text": "Apakah sebuah sistem dengan *Input* yang melimpah (misal dana banyak dan alat canggih lengkap) otomatis menjamin *Outcome* pelayanan pasien pasti tinggi?",
      "options": [
        "Outcome hanya ditentukan oleh letak geografis bangunan rumah sakit tanpa peran SDM",
        "Ya, jumlah alat canggih selalu berbanding lurus 100% dengan kepuasan dan kesembuhan pasien",
        "Jika input melimpah, sistem pelayanan kesehatan langsung berubah menjadi sistem tertutup",
        "Ya, karena komponen Proses tidak memengaruhi kualitas keluaran sistem terbuka",
        "Tidak otomatis; bila Proses (komunikasi tim, budaya keselamatan, alur kerja) macet atau penuh kondisi laten dan tanpa feedback korektif, input besar bisa tetap menghasilkan outcome buruk"
      ],
      "correct": 4,
      "answerText": "Tidak otomatis; bila Proses (komunikasi tim, budaya keselamatan, alur kerja) macet atau penuh kondisi laten dan tanpa feedback korektif, input besar bisa tetap menghasilkan outcome buruk",
      "explanation": "RS mahal alat lengkap pun bisa punya angka infeksi atau komplikasi tinggi kalau koordinasi shift kacau, perawat kelelahan, dan budaya lapor insiden penuh saling menyalahkan! *Process* dan *Feedback* sama krusialnya dengan *Input*.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 504,
      "text": "Dalam sifat sistem menurut Shode & Voich (1974), kemampuan **Self-Regulation (pengaturan diri)** sebuah bangsal keperawatan tercermin paling nyata lewat...",
      "options": [
        "Menghapus mekanisme timbang terima pasien antar-shift demi menghemat waktu kerja",
        "Mekanisme audit rutin, rapat refleksi tim, dan koreksi cepat alur kerja saat indikator mutu mulai melenceng tanpa harus menunggu bencana besar terjadi",
        "Menunggu sanksi hukum dari pengadilan negeri baru mengubah jadwal serah terima shift",
        "Menutup laporan angka kejadian jatuh pasien agar skor mutu tahunan terlihat 100% sempurna",
        "Membiarkan setiap perawat menentukan standar sterilisasi alat sesuka hati masing-masing"
      ],
      "correct": 1,
      "answerText": "Mekanisme audit rutin, rapat refleksi tim, dan koreksi cepat alur kerja saat indikator mutu mulai melenceng tanpa harus menunggu bencana besar terjadi",
      "explanation": "Sistem hidup yang sehat punya radar internal (*self-regulation*): begitu terlihat tanda antrean menumpuk atau angka salah etiket naik, unit langsung ngerem dan memperbaiki diri lewat umpan balik penyeimbang!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 505,
      "text": "Kenapa di dalam sistem kompleks adaptif, pendekatan **uji coba skala kecil (*small-scale pilot / PDSA*)** di langkah ke-6 analisis sistem jauh lebih aman daripada langsung merombak total seluruh RS dalam semalam?",
      "options": [
        "Karena sistem sederhana dan sistem kompleks sama-sama melarang perubahan SOP selama sepuluh tahun",
        "Agar anggaran pengadaan alat medis dapat dialihkan seluruhnya ke biaya rapat tertutup",
        "Karena langkah ke-6 analisis sistem melarang pengumpulan data evaluasi sesudah uji coba",
        "Karena sistem kompleks bisa memunculkan efek samping tak terduga akibat interaksi non-linear; uji skala kecil di satu bangsal memungkinkan perbaikan cepat dengan risiko terkendali sebelum diperluas",
        "Supaya perawat di bangsal lain tidak pernah tahu adanya program peningkatan mutu"
      ],
      "correct": 3,
      "answerText": "Karena sistem kompleks bisa memunculkan efek samping tak terduga akibat interaksi non-linear; uji skala kecil di satu bangsal memungkinkan perbaikan cepat dengan risiko terkendali sebelum diperluas",
      "explanation": "Prinsip emas perubahan sistem kompleks: jangan langsung ledakkan perubahan besar di 20 bangsal! Tes dulu di 1 bangsal selama 2 minggu, amati *feedback* & efek samping tak terduga, poles lagi, baru perluas!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 506,
      "text": "[Kasus] Seorang perawat di unit rawat inap memperhatikan bahwa jadwal makan pasien diabetes sering datang telat 45 menit setelah suntik insulin kerja cepat, sehingga beberapa pasien hampir pingsan hipoglikemia. Jika ia memetakan ini pakai **Analisis Sistem**, langkah perbaikan paling tepat adalah...",
      "options": [
        "Membiarkan jadwal tetap terpisah karena instalasi gizi berada di luar subsistem rumah sakit",
        "Memarahi perawat shift pagi lalu menghentikan seluruh pemberian insulin di bangsal tersebut",
        "Menyuruh pasien menyembunyikan kue manis di laci tanpa memberi tahu perawat maupun dokter",
        "Menilai kejadian hampir pingsan sebagai Outcome positif dari tingginya jumlah pasien",
        "Memperbaiki koordinasi proses lintas subsistem (keperawatan + instalasi gizi) dengan protokol cek kedatangan nampan sebelum suntik insulin serta jadwal pengantaran sinkron, bukan cuma menyalahkan kurir makanan"
      ],
      "correct": 4,
      "answerText": "Memperbaiki koordinasi proses lintas subsistem (keperawatan + instalasi gizi) dengan protokol cek kedatangan nampan sebelum suntik insulin serta jadwal pengantaran sinkron, bukan cuma menyalahkan kurir makanan",
      "explanation": "Masalah klasik antar-subsistem! Keperawatan sama Gizi sama-sama bekerja untuk pasien yang sama, tapi alurnya nggak sinkron. Solusi sistemik menyambungkan ulang alur koordinasi antarunitnya.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 507,
      "text": "Bagaimana konsep **Resilience (Ketangguhan Sistem)** bekerja ketika IGD tiba-tiba kedatangan gelombang korban kecelakaan beruntun melebihi kapasitas normal?",
      "options": [
        "Membiarkan seluruh pasien tanpa proses triase sampai seluruh dokter spesialis selesai rapat",
        "Menutup gerbang IGD rapat-rapat agar batas sistem tetap kaku persis seperti hari biasa",
        "Kemampuan sistem mengantisipasi, merespons lentur (redeploy staf cadangan, aktifkan triase cepat, alih ruang), memulihkan fungsi penting di tengah guncangan, dan belajar memperkuat diri setelah krisis lewat",
        "Menyerahkan penanganan gawat darurat kepada pengunjung yang kebetulan berada di ruang tunggu",
        "Menghapus protokol keselamatan identifikasi pasien selama 30 hari penuh pascakecelakaan"
      ],
      "correct": 2,
      "answerText": "Kemampuan sistem mengantisipasi, merespons lentur (redeploy staf cadangan, aktifkan triase cepat, alih ruang), memulihkan fungsi penting di tengah guncangan, dan belajar memperkuat diri setelah krisis lewat",
      "explanation": "Di dunia layanan kesehatan yang tak terduga, sistem tangguh (*resilient*) bukan yang kaku keras seperti kaca gampang pecah pas kena lonjakan, tapi lentur meredam kejut lalu cepat belajar pasca-insiden!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 508,
      "text": "Dalam hierarki sistem, mengapa perawat pelaksana di tingkat *subsistem* bangsal perlu peduli dan paham kebijakan *suprasistem* (seperti aturan BPJS, Kemenkes, atau UU Keperawatan)?",
      "options": [
        "Karena suprasistem sama sekali tidak berhubungan dengan output maupun outcome klinik",
        "Karena keputusan di suprasistem langsung menentukan input sumber daya, batas wewenang hukum, skema pembiayaan obat, serta alur rujukan yang berdampak langsung pada pasien di depan mata kita",
        "Karena UU Keperawatan melarang perawat melakukan pengkajian keperawatan tanpa izin menteri",
        "Supaya perawat bangsal bisa mengabaikan kebutuhan kenyamanan pasien demi membaca dokumen undang-undang",
        "Agar perawat dapat memindahkan seluruh pasien puskesmas langsung ke kantor kementerian"
      ],
      "correct": 1,
      "answerText": "Karena keputusan di suprasistem langsung menentukan input sumber daya, batas wewenang hukum, skema pembiayaan obat, serta alur rujukan yang berdampak langsung pada pasien di depan mata kita",
      "explanation": "Apa pun yang diputuskan di Suprasistem (tarif JKN, standar rasio akreditasi, UU 38/2014) turun langsung ke kasur pasien sebagai peluang maupun kendala input! Paham gambaran besar bikin perawat mampu mengadvokasi perbaikan nyata.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 509,
      "text": "Manakah perbandingan paling tepat antara **Sistem Sederhana**, **Sistem Rumit (*Complicated*)**, dan **Sistem Kompleks Adaptif (*Complex Adaptive*)** dalam layanan kesehatan?",
      "options": [
        "Sederhana dan Kompleks Adaptif bermakna sama persis dalam buku Elias M. Awad tahun 1979",
        "Alat MRI tergolong sistem kompleks adaptif karena mesinnya punya perasaan dan bisa belajar sendiri",
        "Komunitas masyarakat pedesaan tergolong sistem tertutup tanpa pengaruh faktor ekonomi maupun iklim",
        "Sederhana (resep teh hangat -> hasil pasti); Rumit (merakit alat MRI -> banyak komponen tapi aturan tetap/terprediksi); Kompleks Adaptif (bangsal RS/komunitas -> banyak pelaku bebas belajar, emosi, & budaya sehingga hasil non-linear)",
        "Bangsal RS adalah sistem sederhana karena semua pasien punya emosi dan respons tubuh yang persis sama"
      ],
      "correct": 3,
      "answerText": "Sederhana (resep teh hangat -> hasil pasti); Rumit (merakit alat MRI -> banyak komponen tapi aturan tetap/terprediksi); Kompleks Adaptif (bangsal RS/komunitas -> banyak pelaku bebas belajar, emosi, & budaya sehingga hasil non-linear)",
      "explanation": "Analogi paling populer di ilmu sistem: bikin kue = sederhana; ngirim roket ke bulan / rakit MRI = rumit (*complicated*, butuh ahli tapi kalau rumusnya pas hasilnya pasti); ngerawat manusia & menggerakkan tim RS = *complex adaptive*!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 510,
      "text": "Dalam **The Nursing Services Delivery Theory (Meyer & O’Brien-Pallas, 2010)**, mengapa kelelahan dan *turnover* (banyak perawat keluar kerja) dianggap sebagai **Output SDM negatif** yang balik merusak *Input* di siklus berikutnya?",
      "options": [
        "Karena bila perawat senior hengkang akibat beban produksi keperawatan tak seimbang, siklus berikutnya kehilangan Input staf berpengalaman sehingga mutu klinis dan keselamatan pasien ikut merosot tajam",
        "Karena keluarnya banyak perawat justru memperkuat Institutional Integrity secara otomatis",
        "Karena Output SDM negatif tidak pernah punya panah umpan balik kembali ke Input organisasi",
        "Karena teori tersebut menganggap perawat baru tidak membutuhkan orientasi sebelum masuk ruang ICU",
        "Karena pasien tidak memedulikan pengalaman maupun kelelahan perawat yang merawatnya"
      ],
      "correct": 0,
      "answerText": "Karena bila perawat senior hengkang akibat beban produksi keperawatan tak seimbang, siklus berikutnya kehilangan Input staf berpengalaman sehingga mutu klinis dan keselamatan pasien ikut merosot tajam",
      "explanation": "Keren banget model Meyer & O'Brien-Pallas! Output bukan cuma pasien sembuh (*Clinical Output*), tapi juga kondisi stafnya (*HR Output*) dan biaya organisasi! Kalau perawat kelelahan dan cabut, *Input* bulan depan anjlok dan keselamatan pasien kena imbas!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 511,
      "text": "Di antara berikut ini, mana contoh paling jelas dari **Sistem Terbuka** pada tingkat keluarga pasien yang sedang merawat anggota lansia pascastroke di rumah?",
      "options": [
        "Seluruh anggota keluarga memiliki sifat biologis yang tidak pernah berubah sejak lahir",
        "Keluarga terus berinteraksi menerima edukasi perawat puskesmas, dukungan tetangga, informasi obat, serta pengaruh biaya ekonomi-pekerjaan yang membentuk kondisi kesehatan lansia setiap hari",
        "Keluarga mengunci pintu dan memutus seluruh akses dengan kader posyandu serta klinik sekitar",
        "Lansia dirawat tanpa memerlukan asupan makanan, obat, maupun udara dari luar tubuhnya",
        "Kondisi kesehatan lansia murni ditentukan oleh warna dinding kamar tidurnya saja"
      ],
      "correct": 1,
      "answerText": "Keluarga terus berinteraksi menerima edukasi perawat puskesmas, dukungan tetangga, informasi obat, serta pengaruh biaya ekonomi-pekerjaan yang membentuk kondisi kesehatan lansia setiap hari",
      "explanation": "Keluarga itu sistem terbuka di tengah komunitas! Inputnya datang dari ekonomi kerja anak, informasi puskesmas, norma tetangga, hingga fasilitas jalan desa.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 512,
      "text": "Jika sebuah puskesmas cuma fokus mengejar target angka kunjungan poli yang banyak (**Output kuantitas**) sambil memangkas waktu konsultasi pasien jadi 2 menit per orang, risiko sistemik paling besar terhadap **Outcome** adalah...",
      "options": [
        "Kondisi laten puskesmas otomatis menghilang permanen karena antrean cepat habis",
        "Negative feedback loop berubah menjadi pengakuan akreditasi paripurna tanpa evaluasi klinis",
        "Input tenaga medis dan biaya operasional berkurang hingga nol rupiah per bulan",
        "Pasien pulang membawa obat tapi bingung cara minum, keluhan psikososial tak tersentuh, kepatuhan anjlok, dan angka komplikasi maupun kunjungan ulang membengkak",
        "Seluruh pasien langsung mencapai fase Transcendence maksimal dalam waktu dua menit"
      ],
      "correct": 3,
      "answerText": "Pasien pulang membawa obat tapi bingung cara minum, keluhan psikososial tak tersentuh, kepatuhan anjlok, dan angka komplikasi maupun kunjungan ulang membengkak",
      "explanation": "Sindrom klasik layanan yang salah sasaran: ngejar *Output* angka kunjungan doang, mengorbankan kualitas *Proses* (konsultasi buru-buru 2 menit) -> *Outcome* kesehatannya jeblok dan pasien bolak-balik sakit lagi!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 513,
      "text": "Bagaimana **efisiensi manusiawi** yang ditekankan di BAB 14 berbeda dari sekadar pemotongan biaya semena-mena ala korporasi?",
      "options": [
        "Efisiensi manusiawi memangkas alur birokrasi berbelit, pemborosan gerak, dan kondisi laten yang melelahkan staf agar energi perawat lebih utuh tercurah untuk merawat pasien—bukan memangkas jumlah perawat sampai membahayakan keselamatan",
        "Efisiensi manusiawi melarang pasien rawat inap bertanya lebih dari satu kali kepada dokter maupun perawat",
        "Efisiensi manusiawi berarti mengganti seluruh gaji perawat dengan mesin penyeduh kopi di ruang tunggu",
        "Efisiensi berarti menghapus proses timbang terima antar-shift karena dianggap membuang waktu 15 menit",
        "Pemotongan rasio perawat IGD hingga 1:25 merupakan bentuk efisiensi tertinggi sistem keperawatan"
      ],
      "correct": 0,
      "answerText": "Efisiensi manusiawi memangkas alur birokrasi berbelit, pemborosan gerak, dan kondisi laten yang melelahkan staf agar energi perawat lebih utuh tercurah untuk merawat pasien—bukan memangkas jumlah perawat sampai membahayakan keselamatan",
      "explanation": "Pemotongan biaya asal-asalan (*false economy*) motong jumlah staf -> error & pasien balik dirawat lagi (biaya malah bengkak!). Efisiensi manusiawi membuang *waste* (pencatatan ganda tak berguna, nyari alat jauh) biar perawat fokus ke *caring*!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 514,
      "text": "Di langkah analisis sistem ke-3 (*pemetaan Input–Proses–Output–Feedback*), mengapa penting memetakan **aliran informasi** sama telitinya dengan aliran barang/obat?",
      "options": [
        "Karena obat-obatan di rumah sakit modern tidak lagi membutuhkan pengawasan kedaluwarsa",
        "Karena pemetaan informasi menggantikan kebutuhan pemeriksaan fisik di ruang gawat darurat",
        "Karena aliran informasi termasuk ke dalam variabel genetik Basic Structure pasien",
        "Karena hanya bagian humas rumah sakit yang perlu mengetahui informasi alergi obat pasien",
        "Karena sebagian besar kesalahan klinis dan keterlambatan tindakan muncul dari informasi yang macet, ganda, atau hilang saat pergantian shift dan antarunit—bukan sekadar kekurangan botol obat"
      ],
      "correct": 4,
      "answerText": "Karena sebagian besar kesalahan klinis dan keterlambatan tindakan muncul dari informasi yang macet, ganda, atau hilang saat pergantian shift dan antarunit—bukan sekadar kekurangan botol obat",
      "explanation": "Di rumah sakit, *informasi adalah nyawa alur sistem*! Alergi obat tercatat di IGD tapi tak terbaca di bangsal bedah = bencana keselamatan, walaupun stok obatnya lengkap!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 515,
      "text": "Salah satu peran **Artificial Intelligence (AI) & sistem digitalisasi kesehatan** yang disinggung di referensi modern BAB 14 (Wei et al., 2025) hanya akan membantu sistem keperawatan apabila...",
      "options": [
        "Mengunggah seluruh data rekam medis pasien ke jaringan publik tanpa enkripsi keamanan",
        "Menghapus seluruh mata kuliah komunikasi terapeutik Peplau dan etika dari kurikulum keperawatan",
        "Membantu meringankan beban dokumentasi administratif rutin dan deteksi dini risiko klinis dengan pengawasan etis perawat, tanpa menggantikan empati serta penilaian klinis manusia",
        "Membuat keputusan penghentian terapi hidup secara otomatis tanpa persetujuan pasien maupun keluarga",
        "Menggantikan seluruh kehadiran perawat di samping tempat tidur pasien agar biaya SDM menjadi nol"
      ],
      "correct": 2,
      "answerText": "Membantu meringankan beban dokumentasi administratif rutin dan deteksi dini risiko klinis dengan pengawasan etis perawat, tanpa menggantikan empati serta penilaian klinis manusia",
      "explanation": "Prinsip sistem terhadap teknologi mutakhir kayak AI: teknologi jadi *alat bantu throughput* (kurangi kerja klerikal, bantu alarm dini sepsis/jatuh), sementara kompas etik, empati, & keputusan akhir tetap di tangan perawat + pasien!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 516,
      "text": "Kalimat mana yang PALING pas menggambarkan benang merah **Konsep Sistem (TM 15)** dengan **Teori Tokoh-Tokoh Sebelumnya (TM 9–14)** untuk bekal perawat S1?",
      "options": [
        "Sistem kesehatan bekerja terpisah dari hukum negara, budaya masyarakat, dan kesejahteraan perawat",
        "Konsep sistem menyatakan seluruh teori tokoh sebelumnya salah dan harus dibuang dari praktik keperawatan modern",
        "Pendekatan sistem hanya berlaku untuk manajer keuangan rumah sakit yang tidak pernah merawat pasien",
        "Setiap pakar menyorot dimensi penting klien (kemandirian Orem, adaptasi Roy, perisai stressor Neuman, kenyamanan Kolcaba, promosi HPM Pender, relasi Peplau), dan pendekatan sistem mengintegrasikan semuanya lintas ruang individu, tim, organisasi, dan masyarakat",
        "Setiap unit ruang rawat hanya diizinkan memilih satu kata kunci dari satu pakar seumur hidup"
      ],
      "correct": 3,
      "answerText": "Setiap pakar menyorot dimensi penting klien (kemandirian Orem, adaptasi Roy, perisai stressor Neuman, kenyamanan Kolcaba, promosi HPM Pender, relasi Peplau), dan pendekatan sistem mengintegrasikan semuanya lintas ruang individu, tim, organisasi, dan masyarakat",
      "explanation": "Itulah kunci besar UAS FTK! Dari Nightingale sampai Peplau, tiap teori adalah lensa tajam untuk sisi tertentu; pendekatan Sistem (BAB 14 / TM 15) adalah bingkai utuh yang merangkai semua lensa itu jadi tindakan nyata di dunia kesehatan yang kompleks!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 517,
      "text": "Para ahli seperti Ryan, Azwar, dan John McManama mendefinisikan sistem dengan penekanan pada satu benang merah utama, yaitu...",
      "options": [
        "Kumpulan aturan hukum tunggal yang terpisah dari faktor lingkungan maupun budaya lokal",
        "Jaringan bagian atau unsur yang saling bergantung dan bekerja terkoordinasi demi mencapai sasaran bersama",
        "Daftar aktivitas keperawatan individu yang dilakukan tanpa melibatkan profesi kesehatan lain",
        "Kewenangan mutlak kepala ruangan dalam mengatur jadwal libur tanpa evaluasi umpan balik",
        "Benda mekanis statis yang hanya berlaku pada mesin industri dan komputer kantor"
      ],
      "correct": 1,
      "answerText": "Jaringan bagian atau unsur yang saling bergantung dan bekerja terkoordinasi demi mencapai sasaran bersama",
      "explanation": "Tiga definisi tokoh di slide PPT TM 15 (Ryan, Azwar, John McManama) semuanya bertemu pada satu inti: unsur-unsur yang saling terikat, bergantung, dan bergerak bersama menuju tujuan yang sama.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 518,
      "text": "Kenapa dalam sistem pelayanan kesehatan nyaris tidak ada sistem yang benar-benar **sistem tertutup (*closed system*)** mutlak?",
      "options": [
        "Karena sistem terbuka berarti seluruh data privasi rekam medis boleh diakses bebas oleh publik",
        "Karena seluruh pintu ruang gawat darurat wajib terbuka dua puluh empat jam penuh tanpa kunci",
        "Karena pasien, perawat, logistik obat, pembiayaan, dan budaya masyarakat terus bertukar informasi serta energi dengan lingkungan luar; kalau menutup diri justru gagal beradaptasi",
        "Karena sistem tertutup hanya boleh digunakan di laboratorium kimia dan fisika murni tanpa manusia",
        "Karena teori Awad melarang adanya pembagian antara subsistem keperawatan dan subsistem farmasi"
      ],
      "correct": 2,
      "answerText": "Karena pasien, perawat, logistik obat, pembiayaan, dan budaya masyarakat terus bertukar informasi serta energi dengan lingkungan luar; kalau menutup diri justru gagal beradaptasi",
      "explanation": "Elias M. Awad memang menyebut sistem bisa terbuka atau *relatif tertutup* (misal ruang operasi steril yang dikontrol ketat), tapi secara keseluruhan pelayanan kesehatan selalu terbuka berinteraksi dengan perubahan lingkungan sosial, kebijakan, dan wabah!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 519,
      "text": "[Kasus] Di sebuah bangsal anak, tiap kali dokter ganti jadwal visit mendadak tanpa koordinasi ke ners primer, obat pulang sering telat disiapkan apotek sehingga keluarga menunggu hingga malam. Dilihat dari komponen sistem, titik masalahnya ada di...",
      "options": [
        "Proses koordinasi lintas subsistem (dokter–perawat–farmasi) di dalam Throughput yang tersendat",
        "Kelebihan mekanisme pengendalian Negative Feedback oleh kepala bidang keperawatan",
        "Kekurangan Input jumlah tempat tidur bayi di instalasi gawat darurat rumah sakit",
        "Sistem tertutup yang memisahkan instalasi gizi dengan pasien rawat jalan puskesmas",
        "Kegagalan Outcome jangka panjang karena anak mengalami alergi obat antibiotik"
      ],
      "correct": 0,
      "answerText": "Proses koordinasi lintas subsistem (dokter–perawat–farmasi) di dalam Throughput yang tersendat",
      "explanation": "Dokter, perawat, dan farmasi adalah tiga subsistem satu atap! Kalau sinkronisasi proses di *Throughput* macet (komunikasi jadwal pulang telat), pasien yang kena imbas antre sampai malam.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 520,
      "text": "Apa bedanya peran **Edukasi Keluarga** di level *mikro* vs **Advokasi Kebijakan Faskes** di level *makro* dalam pendekatan sistem keperawatan?",
      "options": [
        "Keduanya tidak saling terhubung karena perawat pelaksana hanya bertugas di dalam bangsal saja",
        "Edukasi keluarga termasuk ke dalam Outcome akhir, sedangkan advokasi kebijakan termasuk batas tertutup",
        "Advokasi kebijakan menggantikan seluruh kebutuhan komunikasi terapeutik individu perawat dengan pasien",
        "Edukasi keluarga dilarang memakai bahasa sehari-hari, sedangkan advokasi kebijakan hanya untuk apoteker",
        "Edukasi keluarga menata subsistem terdekat pasien di rumah; advokasi kebijakan memperbaiki suprasistem/input struktural (stok obat, jam layanan, pembiayaan JKN) agar ribuan keluarga terbantu sekaligus"
      ],
      "correct": 4,
      "answerText": "Edukasi keluarga menata subsistem terdekat pasien di rumah; advokasi kebijakan memperbaiki suprasistem/input struktural (stok obat, jam layanan, pembiayaan JKN) agar ribuan keluarga terbantu sekaligus",
      "explanation": "Kacamata sistem bikin perawat sadar dua tuas sekaligus: di samping ranjang berdayakan pasien-keluarga (*mikro*), di level tata kelola suarakan perbaikan stok/prosedur (*meso-makro*)!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 521,
      "text": "Dalam sifat sistem Shode & Voich (1974), maksud dari **Interaksi dengan Sistem Lain** dan **Menggeneralisasi Realitas Kompleks** adalah...",
      "options": [
        "Model sistem menyederhanakan jaringan persoalan dunia nyata yang rumit menjadi peta alur yang jelas dan melihat bagaimana satu sistem layanan bertaut dengan sistem sosial-ekonomi lain",
        "Membuktikan bahwa rumah sakit dapat beroperasi sempurna tanpa kerja sama dengan BPJS maupun dinas kesehatan",
        "Menyatakan bahwa seluruh perilaku manusia dapat diprediksi seratus persen lewat satu rumus tunggal",
        "Menghilangkan peran budaya lokal dan bahasa daerah saat melakukan penyuluhan masyarakat",
        "Memaksa seluruh pasien dengan diagnosis berbeda mengikuti satu resep obat yang persis sama"
      ],
      "correct": 0,
      "answerText": "Model sistem menyederhanakan jaringan persoalan dunia nyata yang rumit menjadi peta alur yang jelas dan melihat bagaimana satu sistem layanan bertaut dengan sistem sosial-ekonomi lain",
      "explanation": "Model sistem nggak mengklaim dunia itu gampang, tapi ngasih peta (*generalisasi realitas kompleks*) supaya perawat nggak tenggelam dalam lautan detail sambil tetap peka bagaimana unit kita nyambung dengan sistem lain.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 522,
      "text": "[Kasus] Sebuah puskesmas membuat grup koordinasi cepat antara bidan desa, perawat jiwa, dan kader posyandu agar setiap ibu hamil dengan gejala depresi ringan langsung terpantau sampai pascamelahirkan. Dalam konsep sistem, inisiatif ini memperkuat...",
      "options": [
        "Lingkar umpan balik penguat yang menaikkan jumlah kasus depresi berat di desa",
        "Penghapusan peran Input kader desa dalam sistem pelayanan kesehatan primer",
        "Pemisahan mutlak antara pelayanan kebidanan fisik dan pelayanan kesehatan jiwa",
        "Batas tertutup puskesmas supaya keluarga tidak ikut mengawasi kesehatan ibu hamil",
        "Jejaring kontinuitas pelayanan antar-subsistem dan deteksi umpan balik dini sebelum krisis berat terjadi"
      ],
      "correct": 4,
      "answerText": "Jejaring kontinuitas pelayanan antar-subsistem dan deteksi umpan balik dini sebelum krisis berat terjadi",
      "explanation": "Menjahit jejaring bidan desa–perawat jiwa–kader menutup celah fragmen (*fragmented care*) dan menghidupkan *feedback* dini yang menyelamatkan ibu dan bayi!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 523,
      "text": "Kenapa **UU No. 38 Tahun 2014** menegaskan keperawatan Indonesia menjangkau **tiga tingkat pencegahan (primer, sekunder, tersier)** di sistem pelayanannya?",
      "options": [
        "Agar mahasiswa S1 Keperawatan tidak perlu mempelajari ilmu dasar biomedis maupun komunikasi",
        "Karena pencegahan primer dilarang dikerjakan oleh puskesmas dan hanya milik dokter spesialis",
        "Supaya perawat hanya boleh bekerja di tiga rumah sakit pemerintah di setiap provinsi",
        "Supaya peran sistem keperawatan nggak melulu terkurung mengobati orang sakit parah di RS (kuratif/tersier), tapi juga aktif promosi-proteksi di hulu (primer) dan skrining-penanganan dini (sekunder)",
        "Untuk memastikan setiap pasien menerima tiga kali pengulangan prosedur yang sama saat masuk IGD"
      ],
      "correct": 3,
      "answerText": "Supaya peran sistem keperawatan nggak melulu terkurung mengobati orang sakit parah di RS (kuratif/tersier), tapi juga aktif promosi-proteksi di hulu (primer) dan skrining-penanganan dini (sekunder)",
      "explanation": "Mandat UU Keperawatan jelas menempatkan perawat di sepanjang kontinum sehat–sakit: dari jaga orang sehat tetap sehat (primer), tangkap & tangani cepat saat mulai sakit (sekunder), hingga rehabilitasi & cegah komplikasi (tersier)!",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 524,
      "text": "Kalau sebuah unit IGD menggunakan **Indikator Mutu Klinis** (seperti waktu tanggap triase < 5 menit dan angka identifikasi pasien benar 100%) lalu membahas hasilnya tiap minggu dalam rapat unit, dalam skema sistem hal itu berfungsi sebagai...",
      "options": [
        "Stressor ekstrapersonal yang merusak motivasi kerja perawat IGD setiap minggu",
        "Sistem sebagai wujud konkret berupa bangunan fisik ruang tunggu keluarga pasien",
        "Instrumen Umpan Balik Negatif (Negative Feedback) yang mengendalikan kualitas Throughput agar tetap di jalur standar keselamatan",
        "Outcome akhir yang tidak memerlukan perubahan proses apabila target meleset jauh",
        "Input logistik berupa persediaan obat darurat dan cairan infus intravena"
      ],
      "correct": 2,
      "answerText": "Instrumen Umpan Balik Negatif (Negative Feedback) yang mengendalikan kualitas Throughput agar tetap di jalur standar keselamatan",
      "explanation": "Indikator mutu + rapat evaluasi rutin itu mata & telinganya *Negative Feedback*! Begitu waktu triase molor jadi 9 menit, rapat unit mencari sumbatannya dan mengoreksi prosesnya balik ke < 5 menit.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 525,
      "text": "Dalam integrasi lintas teori FTK di BAB 14, manakah contoh pasangan **kebutuhan masalah** dan **teori utama paling klop** di dalam bingkai pendekatan sistem?",
      "options": [
        "Nightingale, Orem, Roy, Neuman, Kolcaba, Pender, dan Peplau hanya berlaku di luar Indonesia",
        "Sanitasi ruang isolasi = Nightingale; Defisit mandiri rawat luka = Orem; Respon adaptasi biopsikososial = Roy; Multi-stressor & pencegahan = Neuman; Kenyamanan holistik = Kolcaba; Gaya hidup positif = Pender; Relasi terapeutik = Peplau",
        "Sanitasi ruang isolasi = Peplau; Relasi terapeutik proyeksi = Nightingale; Gaya hidup positif = Orem",
        "Defisit mandiri rawat luka = Kolcaba; Kenyamanan 12 sel = Betty Neuman; 14 kebutuhan dasar = Pender",
        "Semua masalah di atas harus diselesaikan memakai satu rumus dari Elias M. Awad tanpa teori keperawatan"
      ],
      "correct": 1,
      "answerText": "Sanitasi ruang isolasi = Nightingale; Defisit mandiri rawat luka = Orem; Respon adaptasi biopsikososial = Roy; Multi-stressor & pencegahan = Neuman; Kenyamanan holistik = Kolcaba; Gaya hidup positif = Pender; Relasi terapeutik = Peplau",
      "explanation": "Ini ringkasan sakti buat dibawa masuk ruang UAS FTK! Hafal tepat siapa jago di mana lalu pakai pendekatan Sistem untuk mengorkestrasi semuanya sesuai kondisi unik pasien dan layanannya.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    }
  ]
};

export const chapterQuestions = Object.values(chapterQuestionsByChapter).flat();

export const uasStudyQuestions = [
  {
    "id": 1,
    "text": "[Kasus] Seorang ibu muda penderita DM gestasional secara fisik mampu mengecek gula darahnya sendiri, tapi selalu menangis ketakutan pas melihat jarum lanset dan menganggap dirinya gagal jadi ibu yang sehat. Menurut Orem, di mana letak hambatannya dan sistem apa yang paling tepat?",
    "options": [
      "Self-care agency ibu sudah hilang total sehingga wajib dialihkan ke sistem wholly compensatory dengan pemeriksaan harian oleh perawat",
      "Agency tertahan faktor emosional/psikologis; berikan Supportive-Educative dengan helping method dukungan psikologis & bimbingan bertahap",
      "Masalah tersebut semata disebabkan kurangnya pengetahuan teori diabetes sehingga perawat cukup membagikan selebaran mekanisme glukosa",
      "Ibu berada dalam kondisi keseimbangan demand-agency sehingga pemeriksaan gula darah dapat ditunda sampai rasa takutnya hilang sendiri",
      "Kebutuhan cek gula darah termasuk universal requisite bawaan sehingga perawat cukup menyerahkan tugasnya penuh kepada suami pasien"
    ],
    "correct": 1,
    "answerText": "Agency tertahan faktor emosional/psikologis; berikan Supportive-Educative dengan helping method dukungan psikologis & bimbingan bertahap",
    "explanation": "Banyak yang kejebak mengira kalau tangan sehat berarti nggak ada masalah! Di Orem, ketakutan & stres memukul kapabilitas bertindak (agency). Solusinya Supportive-Educative + psychological support & guiding bertahap.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 2,
    "text": "[Kasus] Seorang perawat bangsal anak merasa kebingungan karena dua anak usia 9 tahun sama-sama masuk karena fraktur tulang paha akibat jatuh dari sepeda. Anak pertama cepat ceria main game bersama teman sekamar setelah gips dipasang, sedangkan Anak kedua terus menangis terisak dan mogok makan 3 hari. Jika mengkaji perbedaan keduanya lewat kacamata Roy, faktor mana yang paling memengaruhi?",
    "options": [
      "Perbedaan jenis tulang yang patah semata karena fraktur femur anak pertama selalu sembuh lebih lambat daripada anak kedua di rumah sakit",
      "Kegagalan total sistem regulator kedua anak sehingga seluruh respons emosional mereka tidak terkait dengan pola asuh maupun lingkungan",
      "Perbedaan jam masuk IGD semata tanpa adanya pengaruh keyakinan masa lalu maupun mekanisme pengolahan kognitif kedua anak tersebut",
      "Perbedaan stimulus kontekstual (dukungan orang tua & lingkungan bangsal) serta stimulus residual & ketangguhan mekanisme cognator anak",
      "Anak pertama mengalami gangguan fungsi peran primer mutlak, sedangkan anak kedua sudah melampaui seluruh tahap adaptasi sejak hari pertama"
    ],
    "correct": 3,
    "answerText": "Perbedaan stimulus kontekstual (dukungan orang tua & lingkungan bangsal) serta stimulus residual & ketangguhan mekanisme cognator anak",
    "explanation": "Stimulus fokal fisiknya sama persis (fraktur femur + gips), tapi dunia kontekstual (dukungan cemas orang tua), pengalaman rumah sakit masa lalu (residual), dan koping cognator bikin perilakunya beda jauh!",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 3,
    "text": "Jika digambarkan seperti diagram bawang berlapis dari luar ke dalam menurut *Neuman Systems Model*, urutan lapisan yang benar sampai menyentuh inti adalah...",
    "options": [
      "Flexible Line of Defense -> Normal Line of Defense -> Lines of Resistance -> Basic Structure (Core)",
      "Normal Line of Defense -> Flexible Line of Defense -> Basic Structure (Core) -> Lines of Resistance",
      "Lines of Resistance -> Flexible Line of Defense -> Normal Line of Defense -> Basic Structure (Core)",
      "Basic Structure (Core) -> Lines of Resistance -> Normal Line of Defense -> Flexible Line of Defense",
      "Flexible Line of Defense -> Lines of Resistance -> Normal Line of Defense -> Basic Structure (Core)"
    ],
    "correct": 0,
    "answerText": "Flexible Line of Defense -> Normal Line of Defense -> Lines of Resistance -> Basic Structure (Core)",
    "explanation": "Hafalin urutannya dari luar ke pusat: bumper luar dinamis (Flexible) -> patokan sehat rutin (Normal) -> pasukan internal pas udah tembus (Lines of Resistance) -> nyawa inti (Core/Basic Structure).",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 4,
    "text": "Pasien luka bakar luas sudah dapat morfin intravena, lalu skala nyerinya turun dari 9 ke 3 (Relief Fisik). Namun ia masih menangis ketakutan wajahnya tidak kembali utuh dan khawatir ditinggal pasangannya. Jika perawat ingin mengawal pasien ke tahap *Ease* hingga *Transcendence*, langkah yang paling tepat adalah...",
    "options": [
      "Menaikkan dosis morfin intravena dua kali lipat karena tangisan ketakutan wajah pasien menandakan Relief Fisik belum tercapai optimal",
      "Menyimpulkan pasien sudah mencapai tingkat kenyamanan optimal pada seluruh konteks karena skala nyeri fisiknya turun dari sembilan ke tiga",
      "Menunda seluruh diskusi psikospiritual sampai pasien keluar dari rumah sakit karena intervensi Kolcaba bangsal fokus pada obat analgesik",
      "Memberikan jaminan mutlak bahwa bekas luka bakar wajah pasti hilang seratus persen agar kecemasan pasien langsung teratasi hari itu juga",
      "Coaching empatik harapan rehabilitasi bertahap, fasilitasi dukungan pasangan (Sosiokultural), & konseling penerimaan diri (Psikospiritual)"
    ],
    "correct": 4,
    "answerText": "Coaching empatik harapan rehabilitasi bertahap, fasilitasi dukungan pasangan (Sosiokultural), & konseling penerimaan diri (Psikospiritual)",
    "explanation": "Mantap! Relief fisik udah dapet lewat morfin, tapi kebutuhan Psikospiritual & Sosiokultural lagi teriak minta tolong. Jawabannya butuh kombinasi Coaching + penguatan relasi + pendampingan makna.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 5,
    "text": "Di antara kasus berikut, mana yang menggambarkan perubahan dari motivasi ala *HBM* menjadi pendekatan *HPM Nola Pender* yang lebih berkelanjutan?",
    "options": [
      "Menampilkan gambar komplikasi amputasi yang lebih mengerikan setiap minggu agar rasa takut pasien pradiabetes tetap tinggi jangka panjang",
      "Mengganti seluruh pendekatan konsultasi tatap muka dengan pengiriman pesan peringatan bahaya kematian mendadak tiap pagi lewat ponsel",
      "Bantu pasien pilih menu sehat favorit, ikut grup jalan pagi tetangga, & rayakan target mingguan kecil alih-alih cuma menakuti amputasi",
      "Mewajibkan pasien menandatangani surat sanksi denda keterlambatan kontrol agar komitmen terhadap perubahan pola makan tidak kendor",
      "Memfokuskan sesi konseling hanya pada hafalan angka ambang batas glukosa darah puasa tanpa mempertimbangkan kesenangan aktivitas fisik"
    ],
    "correct": 2,
    "answerText": "Bantu pasien pilih menu sehat favorit, ikut grup jalan pagi tetangga, & rayakan target mingguan kecil alih-alih cuma menakuti amputasi",
    "explanation": "Foto seram sering bikin pasien cemas sebentar lalu menghindar karena stres! Pendekatan Pender fokus ke afek positif (menu enak), norma/dukungan sosial (grup jalan pagi), dan *mastery* bertahap (efikasi naik) biar awet tahunan.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 6,
    "text": "Bandingkan dua kalimat respons perawat berikut kepada pasien yang takut operasi besok: Respons 1: 'Ibu nggak usah khawatir, semuanya pasti lancar 100% tanpa rasa sakit kok!'; Respons 2: 'Operasi besok wajar bikin Ibu deg-degan; bagian mana dari prosedurnya yang paling bikin Ibu kepikiran saat ini?'. Menurut Peplau, kelemahan fatal Respons 1 dan kekuatan Respons 2 adalah...",
    "options": [
      "Respons 1 jauh lebih terapeutik karena kalimat optimis mutlak langsung menurunkan kecemasan pasien secara cepat sebelum jadwal operasi",
      "Kedua respons memiliki nilai komunikasi terapeutik setara asalkan disampaikan dengan suara pelan, kontak mata baik, dan senyum hangat",
      "Respons 2 kurang tepat karena membuka pembicaraan tentang ketakutan operasi justru akan memperparah tingkat kepanikan pasien malam itu",
      "Respons 1 beri false reassurance (memutus komunikasi/turunkan kredibilitas); Respons 2 validasi perasaan & tanya terbuka gali akar cemas",
      "Respons 1 mencerminkan peran Counselor profesional pada fase Identifikasi, sedangkan Respons 2 mencerminkan peran Stranger yang pasif"
    ],
    "correct": 3,
    "answerText": "Respons 1 beri false reassurance (memutus komunikasi/turunkan kredibilitas); Respons 2 validasi perasaan & tanya terbuka gali akar cemas",
    "explanation": "Dalam komunikasi terapeutik Peplau, *false reassurance* ('tenang pasti beres 100%!') itu jebakan klasik: maksudnya menghibur, tapi efeknya membungkam rasa takut asli pasien dan bikin pasien merasa dibohongi kalau nanti beneran nyeri!",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 7,
    "text": "Jika dibandingkan antara definisi sistem dari **Elias M. Awad (1979)** vs **A. Shode & Dan Voich Jr. (1974)** di PPT dosen TM 15, ciri spesifik yang menonjol ditekankan Shode & Voich mengenai proses kerja internal sistem adalah...",
    "options": [
      "Penekanan tunggal pada perangkat keras komputer dan efisiensi mekanis industri tanpa memperhatikan keterkaitan antar-komponen sistem",
      "Holism (keseluruhan > jumlah bagian), transformasi input, self-regulation, struktur jelas, & kemampuan generalisasi realitas kompleks",
      "Pengelompokan sistem secara kaku menjadi sistem tertutup mutlak yang terisolasi dari pengaruh perubahan lingkungan suprasistem luar",
      "Penghapusan peran umpan balik (feedback) dalam proses organisasi karena kestabilan sistem cukup dijamin oleh satu perintah atasan",
      "Pembatasan definisi sistem semata pada struktur bangunan fisik rumah sakit tanpa mencakup gagasan, norma, maupun alur kerja manusia"
    ],
    "correct": 1,
    "answerText": "Holism (keseluruhan > jumlah bagian), transformasi input, self-regulation, struktur jelas, & kemampuan generalisasi realitas kompleks",
    "explanation": "Awad (1979) merangkum 4 syarat inti (terbuka/relatif tertutup, kontrol & feedback, >=2 subsistem, satu tujuan), sedangkan Shode & Voich (1974) merinci mekanisme hidupnya (holism, transformasi, self-regulation, pola konsisten, makhluk hidup = sistem terbuka)!",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 8,
    "text": "Kenapa sih Orem ngotot bikin sub-teori terpisah bernama *Theory of Dependent-Care* padahal sudah ada *Theory of Self-Care*?",
    "options": [
      "Untuk membedakan pelayanan perawat di ruang gawat darurat rumah sakit dibandingkan pelayanan perawat di klinik rawat jalan komunitas",
      "Karena teori perawatan diri utama Orem hanya dirancang bagi pasien pria dewasa, sedangkan wanita hamil masuk kategori dependent-care",
      "Bayi, anak kecil, pasien koma, atau lansia demensia berat tak mampu merawat diri sehingga butuh kapasitas & dukungan keluarga/pengasuh",
      "Agar rumah sakit dapat mengalihkan seluruh kewajiban tindakan medis invasif kepada anggota keluarga guna mengurangi kebutuhan staf jaga",
      "Karena setiap pasien yang dirawat inap lebih dari tiga hari otomatis kehilangan seluruh self-care agency secara permanen menurut Orem"
    ],
    "correct": 2,
    "answerText": "Bayi, anak kecil, pasien koma, atau lansia demensia berat tak mampu merawat diri sehingga butuh kapasitas & dukungan keluarga/pengasuh",
    "explanation": "Nggak semua klien bisa diukur pakai kemandirian pribadi—bayi atau lansia demensia butuh wali. Theory of Dependent-Care memastikan perawat juga menilai demand, agency, dan potensi burnout si perawat keluarga.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 9,
    "text": "Apa sih alasan paling logis kenapa dalam 6 langkah proses keperawatan Roy, perawat DILARANG langsung menentukan stimulus penyebab sebelum memeriksa 4 mode perilaku terlebih dahulu?",
    "options": [
      "Perawat harus lihat dulu respons adaptif vs tidak efektif pada pasien nyata agar penelusuran stimulus terarah & tak meleset oleh asumsi",
      "Karena pengkajian empat mode perilaku merupakan satu-satunya langkah wajib dalam model Roy sehingga penentuan stimulus bersifat opsional",
      "Karena stimulus fokal, kontekstual, dan residual baru muncul setelah pasien menjalani perawatan inap minimal tujuh puluh dua jam di bangsal",
      "Agar perawat dapat langsung menetapkan intervensi farmakologis dokter sebelum mewawancarai keluarga mengenai latar belakang budaya klien",
      "Karena seluruh perilaku pasien di ruang rawat inap pada dasarnya bersifat tidak efektif sehingga pengkajian stimulus hanya formalitas"
    ],
    "correct": 0,
    "answerText": "Perawat harus lihat dulu respons adaptif vs tidak efektif pada pasien nyata agar penelusuran stimulus terarah & tak meleset oleh asumsi",
    "explanation": "Buku BAB 9 ngingetin bahayanya *assumption without testing*: sering perawat langsung nebak penyebab tanpa cek perilaku nyata di 4 mode—padahal mungkin pasiennya sudah punya perilaku adaptif di mode tertentu yang bisa jadi modal!",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 10,
    "text": "Apa sih bedanya kondisi yang memicu aktifnya *Normal Line of Defense* vs aktifnya *Lines of Resistance*?",
    "options": [
      "Normal line hanya melindungi organ fisik jantung, sedangkan Lines of Resistance secara eksklusif melindungi aspek spiritual pasien",
      "Lines of Resistance berfungsi sebagai penyangga terluar harian, sedangkan Normal line baru bekerja saat pasien masuk kondisi kritis",
      "Keduanya merupakan garis pertahanan identik yang selalu aktif bersamaan pada intensitas maksimum sejak hari pertama paparan ringan",
      "Normal line dibentuk oleh intervensi obat dokter, sedangkan Lines of Resistance sepenuhnya berasal dari kebijakan anggaran rumah sakit",
      "Normal line adalah garis sehat biasa yang menahan stres ringan harian; Lines of Resistance baru dikerahkan saat garis normal sudah tembus"
    ],
    "correct": 4,
    "answerText": "Normal line adalah garis sehat biasa yang menahan stres ringan harian; Lines of Resistance baru dikerahkan saat garis normal sudah tembus",
    "explanation": "Ibarat benteng: kalau ancaman masih ditahan sama tembok harian (Normal Line), sistem tetap stabil. Begitu temboknya bobol dan muncul gejala reaksi, barulah pasukan dalam benteng (Lines of Resistance) maju habis-habisan!",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 11,
    "text": "Di antara tiga intervensi Kolcaba (*Technical, Coaching, Comfort Food for the Soul*), mana yang paling dominan saat perawat membantu pasien pra-kemoterapi yang takut banget soal efek rontok rambut & mual, dengan duduk mendengarkan cemasnya dan bikin jadwal antisipasi efek samping bareng?",
    "options": [
      "Coaching (informasi prosedural, mendengarkan aktif, membangun harapan realistis, & perencanaan koping)",
      "Technical Comfort Measures (pemasangan kateter vena sentral, pemantauan tanda vital, & pengaturan pompa infus)",
      "Comfort Food for the Soul (pijat punggung lembut, terapi musik relaksasi, & penataan pencahayaan kamar tidur)",
      "Institutional Integrity (evaluasi survei kepuasan pasien tahunan & perhitungan lama hari rawat inap bangsal)",
      "Health-Seeking Behavior Internal (peningkatan kadar hemoglobin dan kecepatan penyembuhan luka pascaoperasi)"
    ],
    "correct": 0,
    "answerText": "Coaching (informasi prosedural, mendengarkan aktif, membangun harapan realistis, & perencanaan koping)",
    "explanation": "Ngajak ngobrol kecemasan, ngasih informasi jelas tentang efek kemoterapi, dan bikin rencana antisipasi bareng biar pasien siap mental itu 100% wujud intervensi *Coaching*.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 12,
    "text": "Manakah pasangan istilah HPM Pender dan definisi operasionalnya yang PALING tepat?",
    "options": [
      "Perceived Self-Efficacy = keyakinan seseorang mengenai seberapa parah ancaman penyakit menular yang dapat menimpanya di masa depan",
      "Activity-Related Affect = daftar riwayat seluruh diagnosis penyakit kronis yang pernah dialami anggota keluarga kandung selama hidup",
      "Immediate Competing Demands = hobi hiburan favorit dengan tingkat kontrol diri tinggi yang sengaja dipilih menggantikan jadwal olahraga",
      "Prior Related Behavior = tingkat pendidikan formal terakhir dan besaran penghasilan bulanan yang diterima individu dari pekerjaannya",
      "Situational Influences = persepsi opsi tersedia, karakteristik tuntutan, serta fitur estetis-keamanan lingkungan tempat perilaku berlangsung"
    ],
    "correct": 4,
    "answerText": "Situational Influences = persepsi opsi tersedia, karakteristik tuntutan, serta fitur estetis-keamanan lingkungan tempat perilaku berlangsung",
    "explanation": "Situational Influences meliputi 3 hal di slide HPM: ketersediaan opsi sehat, tuntutan lingkungan, serta fitur estetika/keamanan (misal taman bersih vs gang gelap).",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 13,
    "text": "Seorang perawat memetakan proses interaksinya dengan pasien gangguan cemas: di pertemuan 1 ia ramah tanpa prasangka & bikin jadwal sesi; di pertemuan 4 ia ngajarin teknik napas progresif bertahap; di pertemuan 7 pasien cerita cemasnya mereda saat konflik di kantor dan perawat bantu pasien memaknai perasaannya; di pertemuan 10 mereka meninjau keberhasilan dan siap berpisah. Urutan peran yang dominan muncul di contoh tersebut adalah...",
    "options": [
      "Technical Expert (pertemuan 1) -> Surrogate (pertemuan 4) -> Stranger (pertemuan 7) -> Fase Orientasi Awal (pertemuan 10)",
      "Counselor (pertemuan 1) -> Leader (pertemuan 4) -> Resource Person (pertemuan 7) -> Fase Identifikasi Ulang (pertemuan 10)",
      "Surrogate (pertemuan 1) -> Stranger (pertemuan 4) -> Teacher (pertemuan 7) -> Fase Eksploitasi Lanjutan (pertemuan 10)",
      "Stranger (pertemuan 1) -> Teacher (pertemuan 4) -> Counselor (pertemuan 7) -> Evaluasi & Terminasi Fase Resolusi (pertemuan 10)",
      "Resource Person (pertemuan 1) -> Counselor (pertemuan 4) -> Stranger (pertemuan 7) -> Pengulangan Kontrak Awal (pertemuan 10)"
    ],
    "correct": 3,
    "answerText": "Stranger (pertemuan 1) -> Teacher (pertemuan 4) -> Counselor (pertemuan 7) -> Evaluasi & Terminasi Fase Resolusi (pertemuan 10)",
    "explanation": "Jelas banget transisi peran mengikuti kebutuhan tiap fase! Pertama datang sebagai *Stranger* bersahabat -> latih skill bertahap jadi *Teacher* -> bantu olah makna perasaan sebagai *Counselor* -> tutup dengan apik di *Resolusi*!",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 14,
    "text": "[Kasus] Sebuah puskesmas merawat pasien TB paru yang sering putus obat di bulan ke-3. Kepala puskesmas memetakan hierarki sistemnya: pengadaan OAT pusat (Suprasistem) -> alur poli TB puskesmas (Sistem) -> kerja sama kader pemantau minum obat desa & keluarga (Subsistem). Manfaat paling konkret memetakan hierarki ini sebelum bertindak adalah...",
    "options": [
      "Untuk memindahkan seluruh tanggung jawab pengawasan minum obat pasien TB dari puskesmas kembali ke pemerintah pusat semata",
      "Supaya kepala puskesmas dapat menyusun bagan struktur bangunan gedung baru tanpa perlu mengevaluasi jadwal antrean poliklinik",
      "Mengetahui persis di level mana letak macetnya (stok pusat, antre poli, atau dukungan kader desa) sehingga intervensi tepat alamat",
      "Agar kader desa dihentikan tugas pendampingannya karena faktor putus obat selalu disebabkan oleh keterlambatan logistik nasional",
      "Untuk membuktikan bahwa setiap masalah kesehatan komunitas merupakan sistem tertutup independen yang terlepas dari kebijakan pusat"
    ],
    "correct": 2,
    "answerText": "Mengetahui persis di level mana letak macetnya (stok pusat, antre poli, atau dukungan kader desa) sehingga intervensi tepat alamat",
    "explanation": "Peta hierarki *Suprasistem–Sistem–Subsistem* nyelametin kita dari solusi asal tembak! Kalau macetnya di jadwal poli sore atau keluarga nggak tahu cara atasi mual obat (Subsistem), percuma cuma nunggu kiriman spanduk dari pusat.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 15,
    "text": "[Kasus] Pak Darman petani bawang (62 th) kena PPOK stabil. Ia masih sanggup mandi dan makan sendiri, tapi tiap musim semprot pestisida napasnya sering sesak lagi karena nggak kuat beli masker respirator khusus dan harus tetap turun ke kebun demi cicilan. Jika kamu perawat puskesmas yang ngikutin kritik & revisi penerapan Orem, tindakan paling komplet adalah...",
    "options": [
      "Menerapkan sistem wholly compensatory di ruang rawat inap setiap kali musim semprot pestisida tiba agar pasien terhindar dari paparan",
      "Menggabungkan Supportive-Educative (teknik napas & jadwal obat fleksibel) dengan advokasi kelompok tani/desa untuk respirator bersubsidi",
      "Meminta Pak Darman berhenti total dari pekerjaan bertani bawang tanpa mempertimbangkan sumber penghasilan keluarga dan konteks desa",
      "Cukup memberikan brosur anatomi paru berbahasa medis karena ketidakmampuan membeli masker respirator merupakan kendala motivasi pribadi",
      "Mengganti seluruh jadwal obat inhalasi menjadi tablet minum tunggal tanpa melatih teknik pernapasan maupun mengadvokasi pelindung kerja"
    ],
    "correct": 1,
    "answerText": "Menggabungkan Supportive-Educative (teknik napas & jadwal obat fleksibel) dengan advokasi kelompok tani/desa untuk respirator bersubsidi",
    "explanation": "Inilah aplikasi cerdas Orem + keadilan sosial di agronursing! Kalau cuma ceramah, masalah harga masker & cicilan tetap bikin dia sesak lagi. Perawat edukasi cara realistis + dorong solusi akses lewat kelompok tani/desa.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 16,
    "text": "[Kasus] Mahasiswa keperawatan sedang menganalisis kasus *burnout* perawat UGD: rasio shift malam 1:14 pasien (tak seimbang), sering dikomplain keluarga pasien marah, ditambah satu perawat punya trauma masa lalu hampir dipecat saat salah input obat tahun lalu. Di sistem adaptif Roy pada perawat tersebut, trauma hampir dipecat tahun lalu masuk jenis stimulus...",
    "options": [
      "Stimulus Fokal karena pengalaman masa lalu tersebut merupakan pemicu langsung paling nyata dari ketidakefektifan kerja shift malam itu",
      "Stimulus Kontekstual karena seluruh rekan kerja di ruang UGD langsung melihat dan mengukur efek pengalaman masa lalu tersebut secara objektif",
      "Stimulus Residual karena berasal dari pengalaman masa lalu yang efek terukurnya belum pasti langsung namun memengaruhi kepekaan cemas",
      "Mekanisme Regulator Fisiologis karena pengalaman masa lalu bekerja otomatis melalui sekresi kelenjar endokrin tanpa pengolahan kognitif",
      "Mode Fungsi Peran Sekunder karena pengalaman traumatis masa lalu hanya muncul ketika perawat sedang berinteraksi di luar rumah sakit"
    ],
    "correct": 2,
    "answerText": "Stimulus Residual karena berasal dari pengalaman masa lalu yang efek terukurnya belum pasti langsung namun memengaruhi kepekaan cemas",
    "explanation": "Rasio pasien & komplain langsung saat shift = fokal/kontekstual saat ini; trauma salah input obat tahun lalu yang ngendap memengaruhi respons cemas tanpa takaran jelas = **Stimulus Residual**.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 17,
    "text": "Mana pasangan konsep teoretis dan tokoh penyumbang idenya kepada Betty Neuman yang paling tepat?",
    "options": [
      "Tiga level pencegahan primer-sekunder-tersier <- Gerald Caplan",
      "Delapan universal self-care requisites harian <- Hans Selye",
      "Empat fase hubungan interpersonal terapeutik <- Ludwig von Bertalanffy",
      "Matriks dua belas sel kenyamanan holistik <- Pierre Teilhard de Chardin",
      "Klasifikasi sepuluh basic conditioning factors <- Kurt Lewin"
    ],
    "correct": 0,
    "answerText": "Tiga level pencegahan primer-sekunder-tersier <- Gerald Caplan",
    "explanation": "Neuman terang-terangan ngambil skema pencegahan primer-sekunder-tersier dari teori psikiatri komunitas Gerald Caplan (1964) lalu menerapkannya ke seluruh sistem klien keperawatan.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 18,
    "text": "Kenapa Kolcaba menempatkan *Health-Seeking Behaviors (HSBs)* tepat sesudah *Enhanced Comfort* dalam diagram kerangka konseptualnya?",
    "options": [
      "Karena setiap perilaku pencarian kesehatan hanya boleh dimulai setelah pasien dinyatakan sembuh seratus persen dan pulang dari rumah sakit",
      "Karena Health-Seeking Behaviors merupakan prasyarat utama yang secara kronologis harus dicapai lebih dulu sebelum intervensi kenyamanan",
      "Karena dalam model Kolcaba, Enhanced Comfort otomatis menjamin biaya rumah sakit turun tanpa membutuhkan keterlibatan aktif pasien lagi",
      "Karena pasien yang masih merasakan ketidaknyamanan fisik berat tetap diwajibkan mengikuti seluruh program rehabilitasi intensif setiap pagi",
      "Saat pasien lebih nyaman (fisik/batin/ruang/sosial), energinya tak habis tahan derita sehingga sanggup terlibat aktif di pemulihan/HSBs"
    ],
    "correct": 4,
    "answerText": "Saat pasien lebih nyaman (fisik/batin/ruang/sosial), energinya tak habis tahan derita sehingga sanggup terlibat aktif di pemulihan/HSBs",
    "explanation": "Masuk akal banget secara klinis: kalau badan masih nyeri luar biasa, batin ketakutan, dan ruangan brisik pengap, mana sempat pasien mikirin latihan gerak atau ikhlas berdamai sama sakitnya? Nyaman = bahan bakar menuju HSB!",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 19,
    "text": "[Kasus] Seorang guru SD berusia 40 tahun ingin rajin membawa botol minum air putih dan berjalan kaki saat jam istirahat, tapi di ruang guru semua rekan kerjanya selalu patungan pesan es kopi susu manis tiap siang dan saling ledek kalau ada yang minum air putih. Hambatan utama di Blok 2 HPM yang sedang terjadi adalah...",
    "options": [
      "Perceived Benefits negatif dan faktor biologis usia empat puluh tahun yang membuat tubuh guru kesulitan membiasakan minum air putih",
      "Interpersonal Influences negatif (norma kelompok & modeling rekan kerja tak mendukung) serta godaan Immediate Competing Preferences",
      "Immediate Competing Demands berdasar kendali rendah karena guru dilarang secara hukum membawa botol air minum ke lingkungan sekolah",
      "Prior Related Behavior positif yang secara paradoks menurunkan motivasi internal guru untuk tetap konsisten berjalan kaki saat istirahat",
      "Situational Influences fisik ekstrem semata akibat ketiadaan ruang kelas tanpa keterkaitan dengan kebiasaan sosial rekan di ruang guru"
    ],
    "correct": 1,
    "answerText": "Interpersonal Influences negatif (norma kelompok & modeling rekan kerja tak mendukung) serta godaan Immediate Competing Preferences",
    "explanation": "Pengaruh teman sebaya (norma sosial & ledekan ringan di ruang guru) itu nyata banget memukul *Interpersonal Influences*! Perawat bisa bantu cari sekutu 1–2 rekan guru biar terbentuk norma tandingan yang suportif.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 20,
    "text": "Apa maksud konsep Harry Stack Sullivan mengenai *'kepribadian terbentuk dan hanya dapat dipahami melalui situasi interpersonal'* yang menjadi batu pijakan teori Peplau?",
    "options": [
      "Setiap gangguan kecemasan murni disebabkan kelainan kimiawi otak terisolasi sehingga interaksi percakapan perawat hampir tidak berpengaruh",
      "Kepribadian manusia telah terbentuk permanen sejak usia balita sehingga hubungan terapeutik pada usia dewasa tidak dapat memulihkan cemas",
      "Perawat harus menjaga jarak emosional dingin tanpa empati agar analisis kepribadian pasien berlangsung objektif layaknya uji laboratorium",
      "Gangguan emosi, kecemasan, & penyembuhannya tidak terjadi di ruang hampa terisolasi, melainkan muncul & pulih dalam kualitas relasi manusia",
      "Pemulihan psikologis pasien hanya mungkin berlangsung apabila seluruh anggota keluarga kandung hadir dalam setiap sesi konseling individu"
    ],
    "correct": 3,
    "answerText": "Gangguan emosi, kecemasan, & penyembuhannya tidak terjadi di ruang hampa terisolasi, melainkan muncul & pulih dalam kualitas relasi manusia",
    "explanation": "Itulah alasan filosofis mengapa relasi perawat–pasien bisa jadi 'obat': kalau luka relasi masa lalu atau kesepian bisa memicu krisis kejiwaan, maka hubungan interpersonal yang aman, jujur, dan konsisten bersama perawat menjadi wadah penyembuhannya!",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 21,
    "text": "Manakah contoh **Negative Feedback (Umpan Balik Penyeimbang)** yang sehat dalam tata kelola mutu keselamatan pasien di bangsal RS?",
    "options": [
      "Membiarkan dua kejadian nyaris salah obat tidak dicatat agar indeks mutu keselamatan ruangan tampak stabil tanpa perubahan alur kerja",
      "Menghukum perawat yang melapor nyaris salah obat dengan pemotongan insentif sehingga bulan berikutnya tidak ada lagi staf berani melapor",
      "Mengurangi jumlah staf farmasi klinis bangsal agar biaya operasional turun meski angka kejadian nyaris salah ambil obat makin meningkat",
      "Menambah beban formulir verifikasi manual berlapis yang memicu stres kerja makin tinggi dan memperbanyak insiden kesalahan berulang",
      "Deteksi 2 nyaris salah ampul mirip -> farmasi & perawat beri label LASA & pisah rak -> risiko salah ambil turun kembali ke standar aman"
    ],
    "correct": 4,
    "answerText": "Deteksi 2 nyaris salah ampul mirip -> farmasi & perawat beri label LASA & pisah rak -> risiko salah ambil turun kembali ke standar aman",
    "explanation": "Di manajemen keselamatan, *Negative Feedback* itu rem pengaman yang sehat banget: mendeteksi penyimpangan (near-miss ampul mirip), lalu melakukan koreksi sistemik (label LASA & pisah rak) biar sistem kembali stabil aman!",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 22,
    "text": "Dalam skema *Orem’s Implementation Scale (OIS)* dan riset Biggs (2008) yang disebut di PPT dosen TM 9, bagaimana status penerimaan SCDNT di dunia akademik keperawatan?",
    "options": [
      "SCDNT dinilai terlalu abstrak secara filosofis sehingga belum pernah berhasil dioperasionalkan menjadi instrumen skala praktik maupun riset",
      "Penerimaan SCDNT hanya terbatas pada layanan psikiatri akut dan jarang dirujuk pada penelitian manajemen penyakit kronis di komunitas",
      "SCDNT termasuk teori paling banyak dirujuk (>800 sitasi telaah Biggs) & berhasil dioperasionalkan ke skala instrumen praktik maupun riset",
      "Riset Biggs menyimpulkan SCDNT telah ditinggalkan secara global sejak dekade 1990-an karena digantikan sepenuhnya oleh model biomedis",
      "Orem Implementation Scale (OIS) khusus dirancang untuk menilai kepuasan finansial rumah sakit swasta tanpa menyangkut asuhan klinis"
    ],
    "correct": 2,
    "answerText": "SCDNT termasuk teori paling banyak dirujuk (>800 sitasi telaah Biggs) & berhasil dioperasionalkan ke skala instrumen praktik maupun riset",
    "explanation": "Data slide penelitian TM 9 jelas nyebutin: Biggs (2008) melacak lebih dari 800 karya yang mengutip SCDNT, melahirkan OIS, dan berlanjut dipakai hingga studi Yip (2021), Kalkan & Karadag (2025), serta Maximiano (2026).",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 23,
    "text": "Dalam pengembangan RAM, Callista Roy mengambil pondasi **Adaptation Level Theory** dari psikofisika **Harry Helson**. Inti konsep Helson yang dipakai Roy adalah...",
    "options": [
      "Adaptasi manusia bersifat statis pada titik nol tetap sehingga setiap stimulus baru selalu langsung menimbulkan reaksi patologis berat",
      "Tingkat adaptasi bukan titik nol mati, melainkan zona ambang dinamis gabungan stimulus (fokal, kontekstual, residual) penentu rentang koping",
      "Respons adaptif seseorang semata ditentukan oleh intensitas stimulus fokal tunggal tanpa dipengaruhi pengalaman masa lalu maupun lingkungan",
      "Zona adaptasi hanya bekerja pada indra penglihatan dan pendengaran sehingga tidak mencakup respons sosial maupun konsep diri manusia",
      "Semakin tinggi tingkat adaptasi seseorang, semakin sempit toleransinya terhadap perubahan kecil yang terjadi di lingkungan sehari-hari"
    ],
    "correct": 1,
    "answerText": "Tingkat adaptasi bukan titik nol mati, melainkan zona ambang dinamis gabungan stimulus (fokal, kontekstual, residual) penentu rentang koping",
    "explanation": "Helson menjelaskan kenapa rangsangan dengan kuat yang sama bisa terasa ringan buat si A tapi bikin ambruk si B: karena zona adaptasi (Adaptation Level) tiap orang bergeser terus tergantung jumlah total stimulus fokal + kontekstual + residual!",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 24,
    "text": "[Kasus] Pak Hendra, penyintas gagal ginjal kronis yang rutin hemodialisa 2 kali seminggu, mengeluh cemas karena tarif transportasi ke RS naik terus, sementara istrinya mulai capek secara emosional ngantar tiap minggu. Mana pemetaan stressor yang paling akurat?",
    "options": [
      "Kenaikan tarif transport = intrapersonal; kelelahan relasi istri = ekstrapersonal; cemas & gagal ginjal = interpersonal",
      "Kenaikan tarif transport = interpersonal; kelelahan relasi istri = intrapersonal; cemas & gagal ginjal = ekstrapersonal",
      "Ketiga sumber stres tersebut seluruhnya termasuk stressor ekstrapersonal karena muncul akibat komplikasi jadwal hemodialisa rumah sakit",
      "Kenaikan tarif transport = ekstrapersonal; kelelahan relasi dengan istri = interpersonal; cemas & gagal ginjal = intrapersonal",
      "Kenaikan tarif transport = ekstrapersonal; cemas & gagal ginjal = interpersonal; kelelahan relasi dengan istri = intrapersonal"
    ],
    "correct": 3,
    "answerText": "Kenaikan tarif transport = ekstrapersonal; kelelahan relasi dengan istri = interpersonal; cemas & gagal ginjal = intrapersonal",
    "explanation": "Pas banget dibagi tiga: tarif luar = ekstrapersonal, ketegangan hubungan suami-istri = interpersonal, penyakit fisik & rasa cemas pribadi = intrapersonal.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 25,
    "text": "Bandingkan dua pernyataan pasien berikut di ruang perawatan jantung: (1) 'Alhamdulillah sesak napas saya langsung plong habis dipasang oksigen dan posisi setengah duduk'; (2) 'Saya sekarang udah paham cara cek kaki bengkak di rumah dan ngerasa tenang buat pulang besok'. Dalam taksonomi Kolcaba, dua kondisi tersebut masing-masing adalah...",
    "options": [
      "(1) Relief pada konteks Fisik; (2) Ease pada konteks Psikospiritual/Kognitif kesiapan",
      "(1) Transcendence pada konteks Lingkungan; (2) Relief pada konteks Sosiokultural keluarga",
      "(1) Ease pada konteks Psikospiritual; (2) Transcendence pada konteks Fisik pernapasan",
      "(1) Relief pada konteks Sosiokultural; (2) Relief pada konteks Lingkungan ruang jantung",
      "(1) Ease pada konteks Fisik murni; (2) Transcendence pada konteks Psikospiritual akhir hayat"
    ],
    "correct": 0,
    "answerText": "(1) Relief pada konteks Fisik; (2) Ease pada konteks Psikospiritual/Kognitif kesiapan",
    "explanation": "Kalimat (1) langsung nuntasin keluhan mendadak yang menyiksa (sesak -> plong) = Relief Fisik. Kalimat (2) ngungkapin rasa tenang, yakin, dan siap tanpa gangguan = Ease!",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 26,
    "text": "Mengapa *Perceived Self-Efficacy* bisa memengaruhi *Perceived Barriers to Action* dengan panah negatif (berlawanan arah) dalam skema HPM?",
    "options": [
      "Semakin yakin seseorang terhadap kemampuannya, semakin besar hambatan lingkungan yang ia ciptakan untuk menguji tekad pribadinya",
      "Semakin yakin seseorang bahwa dirinya mampu melakukan, semakin ringan hambatan yang dirasakan (masalah tampak lebih bisa diselesaikan)",
      "Peningkatan Perceived Self-Efficacy otomatis menghapus seluruh hambatan biaya dan cuaca secara fisik tanpa perlu perencanaan aksi",
      "Panah negatif menandakan bahwa keyakinan diri yang terlalu tinggi justru menurunkan kemampuan seseorang mengenali manfaat olahraga",
      "Perceived Self-Efficacy tidak memiliki hubungan langsung dengan Perceived Barriers dan hanya bekerja melalui prior related behavior"
    ],
    "correct": 1,
    "answerText": "Semakin yakin seseorang bahwa dirinya mampu melakukan, semakin ringan hambatan yang dirasakan (masalah tampak lebih bisa diselesaikan)",
    "explanation": "Psikologi efikasi diri itu ajaib: tanjakan yang sama bakal kelihatan menakutkan kalau kita merasa lemah (barriers tinggi), tapi terasa 'ah bisa pelan-pelan nih!' begitu efikasi diri kita naik (barriers mengecil)!",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 27,
    "text": "[Kasus] Pak Budi (45 tahun) dirawat karena gagal jantung. Tiap kali suster baru masuk, ia diam membisu atau menjawab ketus 'Saya bisa sendiri!' padahal tangannya gemetar mau pasang selimut. Di fase **Identifikasi** Peplau, perawat yang paham dinamika relasi sebaiknya membaca sikap Pak Budi sebagai...",
    "options": [
      "Pasien telah mencapai kemandirian penuh fase Resolusi sehingga perawat sebaiknya mengurangi kunjungan agar privasi pasien terjaga",
      "Respons defensif/mandiri berlebih akibat cemas kehilangan kendali karena sakit; tetap konsisten, hormat, & beri pilihan kecil bangun trust",
      "Tanda gangguan kepribadian antisosial permanen yang membutuhkan rujukan psikiatri segera sebelum obat gagal jantung dilanjutkan",
      "Kegagalan total peran Technical Expert perawat baru sehingga perawatan pasien wajib dialihkan sepenuhnya kepada perawat senior ruangan",
      "Bentuk kemarahan manipulatif pasien yang harus segera dihadapi dengan ketegasan otoritatif agar pasien patuh pada prosedur bangsal"
    ],
    "correct": 3,
    "answerText": "Kegagalan total peran Technical Expert perawat baru sehingga perawatan pasien wajib dialihkan sepenuhnya kepada perawat senior ruangan",
    "explanation": "Sakit mendadak sering bikin orang dewasa merasa kehilangan kendali dan harga diri, sehingga muncul tameng ketus 'saya bisa sendiri!'. Perawat jangan tersinggung—hargai kemandiriannya sambil bantu halus pada bagian yang berisiko!",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 28,
    "text": "Apa perbedaan paling mendasar antara **Wujud Konkret** dan **Wujud Abstrak** pada klasifikasi *Sistem sebagai Wujud* di PPT TM 15?",
    "options": [
      "Wujud Konkret = komponen fisik terukur inderawi (alat, jaringan, bangsal); Wujud Abstrak = gagasan/norma tak kasat mata (budaya, etika)",
      "Wujud Konkret = kebijakan hukum tertulis dan nilai budaya ruangan; Wujud Abstrak = peralatan laboratorium dan gedung poliklinik",
      "Wujud Konkret hanya ditemukan pada sistem biologi tubuh manusia, sedangkan Wujud Abstrak hanya ada pada sistem komputerisasi RS",
      "Wujud Konkret bersifat tetap dan tidak pernah berubah, sedangkan Wujud Abstrak merupakan komponen sementara yang tidak memengaruhi mutu",
      "Wujud Konkret dan Wujud Abstrak keduanya mengacu pada struktur fisik bangunan rumah sakit dengan perbedaan ukuran ruang semata"
    ],
    "correct": 0,
    "answerText": "Wujud Konkret = komponen fisik terukur inderawi (alat, jaringan, bangsal); Wujud Abstrak = gagasan/norma tak kasat mata (budaya, etika)",
    "explanation": "Budaya 'saling mengingatkan saat lupa cuci tangan tanpa tersinggung' itu nggak kelihatan wujud batunya, tapi kekuatan *Wujud Abstrak* itu sering jauh lebih menentukan nyawa pasien daripada sekadar punya gedung mewah (*Wujud Konkret*)!",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 29,
    "text": "[Kasus] Di bangsal bedah, perawat A langsung menyuapi pasien post-op hernia hari ke-1 yang kedua tangannya sehat dan nggak terpasang infus di tangan dominan, padahal pasien bilang ingin makan pelan-pelan sendiri. Menurut etika praktik SCDNT Orem, sikap perawat A ini keliru karena...",
    "options": [
      "Tindakan Perawat A sangat tepat karena setiap pasien pascaoperasi hari pertama mutlak memerlukan sistem wholly compensatory penuh",
      "Menyuapi pasien yang tangannya sehat justru mempercepat pemulihan self-care agency karena seluruh energi tubuh disimpan untuk luka",
      "Keputusan Perawat A mencerminkan penerapan helping method guiding and directing yang paling efisien pada jam makan siang bangsal",
      "Tidak ada dampak psikologis apa pun dari tindakan tersebut selama kebutuhan kalori harian pasien pascaoperasi hernia terpenuhi baik",
      "Mengambil alih tindakan yang masih mampu dikerjakan pasien secara aman justru menekan Self-Care Agency & timbulkan ketergantungan semu"
    ],
    "correct": 4,
    "answerText": "Mengambil alih tindakan yang masih mampu dikerjakan pasien secara aman justru menekan Self-Care Agency & timbulkan ketergantungan semu",
    "explanation": "Salah satu prinsip dasar Orem: jangan jadi 'penolong berlebihan' buat hal yang pasien aman lakukan sendiri! Bantuan yang berlebih bikin agency pasien tumpul dan merusak rasa mampu dirinya.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 30,
    "text": "[Kasus] Pak Amir (60 th) mengalami gagal jantung kongestif kelas III. Saat melakukan sedikit aktivitas menyapu halaman ia langsung sesak dan harus berhenti (compensatory), sementara istrinya sekarang mengambil alih seluruh pekerjaan berat rumah sekaligus mendampingi kontrol bulanan. Pada *Mode Fungsi Peran* dan *Interdependensi*, tujuan intervensi Roy yang paling masuk akal adalah...",
    "options": [
      "Mendorong Pak Amir memaksakan diri tetap menyapu halaman setiap pagi agar peran kepala rumah tangganya tidak pernah berubah sedikit pun",
      "Meminta istri mengambil alih seluruh pekerjaan rumah sekaligus menghentikan aktivitas Pak Amir agar sesak napas tidak pernah kambuh",
      "Bantu Pak Amir negosiasi ulang dengan istri menata peran rumah tangga ringan yang jaga harga diri tanpa membuat istri kelelahan (seimbang)",
      "Menyarankan pasangan menunda penyesuaian peran rumah tangga sampai fungsi pompa jantung Pak Amir kembali normal seperti usia muda",
      "Fokuskan intervensi hanya pada kepatuhan obat diuretik karena kelelahan istri dan harga diri suami berada di luar empat mode adaptasi"
    ],
    "correct": 2,
    "answerText": "Bantu Pak Amir negosiasi ulang dengan istri menata peran rumah tangga ringan yang jaga harga diri tanpa membuat istri kelelahan (seimbang)",
    "explanation": "Adaptasi peran bukan memaksa balik persis masa lalu yang membahayakan jantung, bukan pula mematikan total harga diri kepala keluarga! Mengatur ulang porsi peran aman + menjaga keseimbangan memberi-menerima dengan istri itu adaptasi sejati.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 31,
    "text": "Mengapa di kasus pasien yang mengalami krisis stres akut, perawat nggak langsung ngegas ngasih materi pencegahan tersier saat detik-detik awal reaksi?",
    "options": [
      "Karena materi pencegahan tersier hanya boleh diberikan oleh dokter spesialis rehabilitasi medik setelah pasien pulang dari rumah sakit",
      "Karena pada kerangka Neuman, pencegahan tersier secara eksklusif berlaku untuk penyakit infeksi menular dan tidak untuk stres akut",
      "Karena pencegahan primer selalu harus diselesaikan seluruhnya lebih dahulu meskipun garis pertahanan normal pasien sudah terlanjur tembus",
      "Saat gejala krisis aktif, prioritasnya adalah pencegahan sekunder untuk menstabilkan reaksi & menyelamatkan Core sebelum ke rehabilitasi",
      "Karena pemberian edukasi rehabilitasi dini saat krisis akut hanya akan memperlambat proses pencatatan dokumentasi gawat darurat"
    ],
    "correct": 3,
    "answerText": "Saat gejala krisis aktif, prioritasnya adalah pencegahan sekunder untuk menstabilkan reaksi & menyelamatkan Core sebelum ke rehabilitasi",
    "explanation": "Logika klinisnya jelas: pas rumah lagi kebakaran (gejala reaksi aktif), padamkan api & selamatkan penghuni dulu (sekunder), baru setelah api padam dan stabil kita renovasi & pasang alarm tahan api (tersier).",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 32,
    "text": "Dalam riwayat keilmuan keperawatan, *Florence Nightingale (1859)* ikut dicatat Kolcaba sebagai salah satu akar historis konsep kenyamanan. Fokus utama Nightingale yang selaras banget dengan salah satu konteks Kolcaba adalah...",
    "options": [
      "Penyusunan matriks dua belas sel kenyamanan serta kuesioner General Comfort Questionnaire untuk ruang rawat inap modern",
      "Penataan ventilasi, cahaya alami, kebersihan, ketenangan, & suhu ruangan — yang menjadi jantung konteks Lingkungan (Environmental) Kolcaba",
      "Pengembangan terapi pijat punggung terapeutik dan pendekatan konseling spiritual bagi pasien penyakit kronis di layanan paliatif",
      "Analisis beban biaya organisasi dan survei kepuasan kerja staf sebagai penentu utama Institutional Integrity rumah sakit rujukan",
      "Penerapan teknik coaching prosedural praoperasi dan manajemen nyeri farmakologis berdasar standar keamanan obat intensif"
    ],
    "correct": 1,
    "answerText": "Penataan ventilasi, cahaya alami, kebersihan, ketenangan, & suhu ruangan — yang menjadi jantung konteks Lingkungan (Environmental) Kolcaba",
    "explanation": "Nightingale sejak abad ke-19 udah nekanin ruangan terang, udara segar, sunyi, bersih, dan hangat—di matriks Kolcaba, warisan ini duduk manis di konteks *Lingkungan*!",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 33,
    "text": "Dalam HPM, bagaimana cara membedakan *Prior Related Behavior* dengan *Personal Psychological Factors*?",
    "options": [
      "Prior Related Behavior merujuk pada latar belakang suku bangsa dan budaya; Personal Psychological Factors merujuk pada usia dan IMT tubuh",
      "Keduanya adalah variabel yang sama persis, hanya dipisahkan pada diagram HPM berdasarkan jenis kelamin responden laki-laki dan perempuan",
      "Prior Related Behavior = riwayat nyata perilaku serupa masa lalu (pernah jogging/gagal diet); Personal Psychological = sifat psikis umum",
      "Prior Related Behavior merujuk pada dukungan keluarga saat ini; Personal Psychological Factors merujuk pada riwayat olahraga masa kecil",
      "Prior Related Behavior mengukur rencana komitmen masa depan; Personal Psychological Factors khusus menilai jumlah fasilitas olahraga sekitar"
    ],
    "correct": 2,
    "answerText": "Prior Related Behavior = riwayat nyata perilaku serupa masa lalu (pernah jogging/gagal diet); Personal Psychological = sifat psikis umum",
    "explanation": "Sederhana bedanya: *Prior Behavior* = jejak aksi masa lalu pada perilaku itu sendiri; *Personal Psychological Factors* = kondisi psikologis umum individu yang dibawa ke berbagai situasi.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 34,
    "text": "Dalam transisi menuju keperawatan modern berbasis digital (*telehealth*), kesalahan apa yang paling sering merusak kualitas hubungan interpersonal Peplau?",
    "options": [
      "Konseling video tanpa cek privasi sekitar pasien, menyambi mengetik saat pasien bicara, atau tak jelaskan batas jam respons di awal kontrak",
      "Menyepakati jadwal sesi yang terstruktur di awal kontrak dan mengonfirmasi ulang ringkasan perasaan pasien di akhir panggilan video",
      "Menggunakan pertanyaan terbuka dengan kontak mata ke arah kamera untuk mengeksplorasi kekhawatiran pasien sebelum memberi edukasi",
      "Menjelaskan sejak pertemuan pertama mengenai kanal komunikasi resmi yang dipakai serta mekanisme eskalasi darurat bila gejala memburuk",
      "Memberikan jeda hening sejenak saat pasien menangis di layar video agar pasien leluasa menata emosinya sebelum melanjutkan cerita"
    ],
    "correct": 0,
    "answerText": "Konseling video tanpa cek privasi sekitar pasien, menyambi mengetik saat pasien bicara, atau tak jelaskan batas jam respons di awal kontrak",
    "explanation": "Layar HP gampang bikin orang lengah: nggak ngecek apakah ada orang lain di sebelah pasien atau malah perawat terlihat nggak fokus karena lihat notifikasi lain. Kontrak batas & atensi penuh tetap wajib!",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 35,
    "text": "[Kasus] Di ruang ICU, sebuah monitor baru dipasang tapi bunyi alarmnya hampir identik untuk gangguan ringan (kabel lepas) dan henti jantung kritis, akibatnya staf mengalami *alarm fatigue* dan sempat terlambat menengok satu alarm kritis. Dalam pendekatan sistem BAB 14, kejadian terlambat ini paling akurat dikategorikan sebagai...",
    "options": [
      "Kelalaian individu mutlak perawat ICU sehingga cukup diatasi melalui sanksi disiplin berat tanpa meninjau desain bunyi alarm monitor",
      "Kegagalan teknis kabel elektroda semata yang sepenuhnya menjadi tanggung jawab pabrikan alat medis tanpa kaitan dengan sistem bangsal",
      "Bukti bahwa seluruh alarm monitor ICU sebaiknya dimatikan permanen agar ruangan lebih tenang dan staf fokus melihat layar secara manual",
      "Kesalahan komunikasi antarshift yang tidak berhubungan dengan rancangan bunyi perangkat lunak monitor maupun beban kognitif ruangan",
      "Kesalahan dipicu kuat oleh kondisi laten desain alat & sistem kerja (alarm fatigue), bukan sekadar kemalasan individu perawat"
    ],
    "correct": 4,
    "answerText": "Kesalahan dipicu kuat oleh kondisi laten desain alat & sistem kerja (alarm fatigue), bukan sekadar kemalasan individu perawat",
    "explanation": "*Alarm fatigue* adalah contoh textbook *latent condition* di RS modern! Kalau desain alat bikin 100 alarm palsu tiap shift, otak manusia mana pun secara biologis bakal tumpul responnya. Perbaikannya di kalibrasi batas alarm & desain bunyi bertingkat!",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 36,
    "text": "Apa sih fungsi dari *Operations* tahap 1 (Operasi Diagnostik) sebelum perawat terburu-buru memilih sistem kompensasi di model Orem?",
    "options": [
      "Menilai sistematis kesenjangan antara besaran Therapeutic Self-Care Demand dengan kondisi aktual Self-Care Agency serta 10 BCF terkait",
      "Langsung menyusun daftar jadwal tindakan harian wholly compensatory sebelum mewawancarai pasien maupun memeriksa kemampuannya",
      "Melaksanakan tindakan perawatan luka dan edukasi keluarga terlebih dahulu lalu baru mencatat kesenjangan kemampuan pada hari kepulangan",
      "Menghitung biaya operasional pemakaian bahan habis pakai di bangsal guna menentukan batas hari rawat inap pasien jaminan kesehatan",
      "Mendelegasikan seluruh pengkajian sepuluh faktor pengondisian dasar kepada keluarga agar perawat fokus pada tindakan medis teknis"
    ],
    "correct": 0,
    "answerText": "Menilai sistematis kesenjangan antara besaran Therapeutic Self-Care Demand dengan kondisi aktual Self-Care Agency serta 10 BCF terkait",
    "explanation": "Operasi Diagnostik itu fondasi sebelum preskripsi! Kalau nggak dihitung dulu seberapa besar demand vs agency-nya (ditambah BCF), perawat bakal asal tebak antara total, parsial, atau edukasi.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 37,
    "text": "Perawat komunitas di daerah pesisir mendapati keluarga nelayan mulai kesulitan membeli ikan karena hasil tangkapan turun akibat cuaca buruk ekstrem, sementara anak balitanya mulai kurang berat badan. Jika memakai 4 mode adaptasi Roy pada unit **keluarga** sebagai kelompok, mana pasangan yang tepat?",
    "options": [
      "Hanya menyentuh Mode Fisiologis gizi balita karena kesulitan ekonomi nelayan dan dukungan koperasi berada di luar ruang lingkup RAM",
      "Mode Fisik dan Mode Konsep Diri Individu saja, karena teori Sister Callista Roy secara eksklusif dirancang untuk pengkajian satu pasien",
      "Mode Regulator Biologis tunggal yang hanya dapat diukur melalui pemeriksaan kadar hemoglobin dan berat badan balita di posyandu desa",
      "Mode Adaptasi Lingkungan dan Mode Struktural Ekonomi yang menggantikan seluruh empat mode klasik Roy saat dipakai pada komunitas",
      "Mode Fisik (gizi balita), Identitas Kelompok (nilai kebersamaan), Fungsi Peran (strategi nafkah/asuh), & Interdependensi (jaringan tetangga)"
    ],
    "correct": 4,
    "answerText": "Mode Fisik (gizi balita), Identitas Kelompok (nilai kebersamaan), Fungsi Peran (strategi nafkah/asuh), & Interdependensi (jaringan tetangga)",
    "explanation": "Ingat modifikasi 4 Mode Roy di level kelompok/keluarga: Fisiologis → Fisik; Konsep Diri → Identitas Kelompok; Fungsi Peran & Interdependensi tetap relevan dinilai di level keluarga!",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 38,
    "text": "Dalam variabel *fisiologis* vs *psikologis* vs *sosiokultural* menurut Neuman, manakah contoh yang paling pas buat variabel *perkembangan (developmental)*?",
    "options": [
      "Peningkatan tekanan darah sistolik dan penurunan laju filtrasi glomerulus akibat proses aterosklerosis pada pembuluh darah ginjal",
      "Keyakinan religius pasien dalam memaknai ujian penyakit kronis serta keterlibatannya dalam kegiatan ibadah bersama di lingkungan rumah",
      "Keterbatasan biaya transportasi menuju fasilitas kesehatan dan hambatan bahasa daerah saat berkomunikasi dengan tenaga medis poliklinik",
      "Transisi lansia memasuki masa pensiun dan penyesuaian terhadap perubahan peran hidup serta kemandirian fisik",
      "Rasa cemas dan amarah yang muncul sesaat setelah menerima hasil pemeriksaan laboratorium kadar kolesterol darah yang meningkat"
    ],
    "correct": 3,
    "answerText": "Transisi lansia memasuki masa pensiun dan penyesuaian terhadap perubahan peran hidup serta kemandirian fisik",
    "explanation": "Developmental variable melihat tugas tumbuh kembang dan transisi fase kehidupan (mulai bayi belajar jalan, remaja cari jati diri, sampai lansia pensiun/kehilangan pasangan).",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 39,
    "text": "Bagaimana peran *Comfort Behaviors Checklist* dibandingkan *General Comfort Questionnaire (GCQ)* di klinik sehari-hari?",
    "options": [
      "Comfort Behaviors Checklist digunakan untuk pasien sadar penuh, sedangkan GCQ dirancang khusus bagi bayi baru lahir dan pasien koma",
      "Keduanya digunakan bergantian tanpa perbedaan kriteria karena pasien koma tetap dapat mengisi skala Likert pada kuesioner GCQ standar",
      "GCQ dipakai untuk pasien yang bisa lapor rasa nyaman mandiri; Comfort Behaviors Checklist dipakai saat pasien nonverbal, koma, bayi, atau demensia",
      "GCQ hanya mengukur kenyamanan konteks fisik ruang rawat, sedangkan Comfort Behaviors Checklist khusus mengukur integritas institusi RS",
      "Comfort Behaviors Checklist merupakan formulir evaluasi kinerja perawat oleh kepala ruang, sedangkan GCQ diisi oleh keluarga pengunjung"
    ],
    "correct": 2,
    "answerText": "GCQ dipakai untuk pasien yang bisa lapor rasa nyaman mandiri; Comfort Behaviors Checklist dipakai saat pasien nonverbal, koma, bayi, atau demensia",
    "explanation": "Pilihan instrumen ikut kondisi komunikatif pasien: bisa isi/jawab sendiri -> GCQ / skala 0-10; nggak bisa ngomong/koma/demensia -> amati ekspresi, postur, tangisan/erangan lewat Comfort Behaviors Checklist!",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 40,
    "text": "[Kasus] Puskesmas mengadakan lomba memasak menu rendah garam antar-RT dengan bahan murah dari kebun warga sendiri, lalu mengapresiasi ibu-ibu peserta lewat sesi cicip bareng yang meriah. Strategi ini sekaligus menargetkan variabel HPM mana aja?",
    "options": [
      "Hanya meningkatkan Perceived Threat penyakit hipertensi karena lomba memasak mengingatkan warga akan bahaya stroke akibat konsumsi garam",
      "Activity-Related Affect (masak sehat seru/enak), Barriers turun (bahan kebun murah), Self-Efficacy naik (praktik), & Interpersonal Influences",
      "Immediate Competing Demands meningkat tinggi karena ibu-ibu RT harus meluangkan waktu khusus mengikuti perlombaan memasak antarwarga",
      "Prior Related Behavior biologis yang secara otomatis mengubah selera makan seluruh anggota keluarga tanpa pengaruh dukungan sosial RT",
      "Situational Influences negatif karena bahan murah dari kebun warga dinilai kurang bervariasi dibandingkan bumbu instan yang dijual di pasar"
    ],
    "correct": 1,
    "answerText": "Activity-Related Affect (masak sehat seru/enak), Barriers turun (bahan kebun murah), Self-Efficacy naik (praktik), & Interpersonal Influences",
    "explanation": "Desain program komunitas yang cerdas nyentuh banyak tuas Blok 2 HPM dalam satu kegiatan: hemat bahan (Barriers turun), praktik langsung enak (Self-Efficacy & Affect naik), seru bareng tetangga (Interpersonal)!",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 41,
    "text": "Di antara situasi berikut, manakah yang menandakan hubungan terapeutik telah tergelincir keluar dari batas profesional menuju **pelanggaran batas (*boundary crossing/violation*)**?",
    "options": [
      "Perawat mendengarkan keluhan kesedihan pasien selama dua puluh menit di ruang konseling lalu merangkum rencana koping bersama pasien",
      "Perawat menemani pasien berjalan kaki di koridor bangsal sesuai jadwal rehabilitasi sambil menanyakan kesiapan pulang ke rumah minggu depan",
      "Perawat rutin curhat konflik rumah tangganya 20 menit ke pasien & mengajak pasien bertemu di kafe pribadi usai dinas demi merasa dibutuhkan",
      "Perawat menjelaskan dengan ramah batas jam layanan konsultasi serta mengalihkan pertanyaan di luar keahliannya kepada dokter penanggung jawab",
      "Perawat memberikan kartu ucapan selamat atas keberhasilan pasien menuntaskan program terapi pada pertemuan terminasi fase Resolusi terakhir"
    ],
    "correct": 2,
    "answerText": "Perawat rutin curhat konflik rumah tangganya 20 menit ke pasien & mengajak pasien bertemu di kafe pribadi usai dinas demi merasa dibutuhkan",
    "explanation": "Indikator paling terang pelanggaran batas: ketika fokus sesi berbalik dari *kebutuhan pemulihan pasien* menjadi *kebutuhan emosional/pribadi perawat* (self-disclosure berlebihan, ketergantungan dua arah, atau pindah ke hubungan sosial rahasia).",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 42,
    "text": "Bagaimana hubungan keterkaitan antara **Teori Sistem** dengan munculnya **Neuman Systems Model** dan **Roy Adaptation Model**?",
    "options": [
      "Keduanya pakai prinsip sistem terbuka: klien interaksi lingkungan (stressor Neuman; stimuli Roy), proses internal, hasil stabil/adaptif & feedback",
      "Keduanya menerapkan prinsip sistem tertutup mekanis di mana klien dipisahkan dari lingkungan luar agar homeostasis biologis tetap konstan",
      "Hanya model Neuman yang mengadopsi Teori Sistem Terbuka, sedangkan Roy Adaptation Model murni berasal dari pendekatan psikoanalisis klinis",
      "Teori Sistem baru dikembangkan setelah model Neuman dan Roy populer sehingga keduanya justru menjadi sumber utama ilmu sibernetika modern",
      "Keduanya menolak keberadaan mekanisme umpan balik karena interaksi lingkungan dianggap selalu berdampak merusak garis pertahanan klien"
    ],
    "correct": 0,
    "answerText": "Keduanya pakai prinsip sistem terbuka: klien interaksi lingkungan (stressor Neuman; stimuli Roy), proses internal, hasil stabil/adaptif & feedback",
    "explanation": "Neuman langsung mengadopsi General System Theory Bertalanffy ke 5 variabel & garis pertahanannya; Roy juga merumuskan manusia sebagai *adaptive system* (Input stimuli -> Throughput regulator/cognator -> Output perilaku adaptif + feedback)!",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 43,
    "text": "[Kasus] Seorang remaja 16 tahun baru didiagnosis Thalassemia mayor dan mulai malu berinteraksi dengan teman sekolahnya karena perubahan warna kulit dan jadwal transfusi rutin. Dalam kategori kebutuhan Orem, kombinasi requisites yang sedang terganggu adalah...",
    "options": [
      "Hanya mencakup Universal Self-Care Requisites murni karena rasa malu remaja pada teman sekolah tidak terkait dengan jadwal transfusi rutin",
      "Hanya mencakup Developmental Requisites semata karena perubahan warna kulit merupakan proses pertumbuhan normal usia enam belas tahun",
      "Mencakup ketergantungan wholly compensatory mutlak sehingga remaja Thalassemia harus keluar dari sekolah umum demi melindungi kesehatannya",
      "Menunjukkan keseimbangan penuh antara agency dan demand sehingga tidak diperlukan intervensi supportive-educative maupun dukungan psikologis",
      "Health Deviation Requisites (transfusi rutin) yang ikut ganggu Universal Requisites (kesendirian vs interaksi) & Developmental masa remaja"
    ],
    "correct": 4,
    "answerText": "Health Deviation Requisites (transfusi rutin) yang ikut ganggu Universal Requisites (kesendirian vs interaksi) & Developmental masa remaja",
    "explanation": "Tiga jenis requisites Orem bisa saling bertaut! Penyakit kronis (health deviation) sering memukul kebutuhan universal (interaksi sosial sebaya) dan tugas perkembangan remaja (identitas diri).",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 44,
    "text": "Mengapa Roy menambahkan posdoktoral bidang *neurosains* di UCSF dalam perjalanan ilmunya yang berimbas pada pengembangan sub-konsep *cognator*?",
    "options": [
      "Untuk memperdalam teknik pembedahan saraf klinis agar perawat mampu melakukan tindakan operasi otak secara mandiri di ruang bedah",
      "Memahami mekanisme otak, persepsi, pengolahan informasi, pembelajaran, & emosi secara ilmiah sebagai sistem kesadaran pengolah stimulus",
      "Untuk menggantikan seluruh subsistem regulator endokrin-fisiologis dengan penjelasan murni perilaku sadar di dalam Roy Adaptation Model",
      "Karena teori neurosains membuktikan bahwa stimulus lingkungan sosiokultural tidak memengaruhi cara otak manusia memproses stresor harian",
      "Agar fokus pengkajian keperawatan Roy dibatasi khusus pada pasien cedera kepala berat dan stroke akut di ruang perawatan intensif saraf"
    ],
    "correct": 1,
    "answerText": "Memahami mekanisme otak, persepsi, pengolahan informasi, pembelajaran, & emosi secara ilmiah sebagai sistem kesadaran pengolah stimulus",
    "explanation": "Gabungan PhD Sosiologi (UCLA) + RWJ Postdoc Neuroscience (UCSF) bikin Roy paham dua kutub sekaligus: proses saraf-otak internal manusia (cognator & regulator) AND konteks sosial-kelompok!",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 45,
    "text": "Saat perawat menyusun tujuan di *Prevention-as-Intervention* tahap Primer, indikator keberhasilan utamanya adalah...",
    "options": [
      "Memulihkan fungsi organ yang telah mengalami kerusakan permanen melalui program fisioterapi intensif jangka panjang setelah pasien pulang",
      "Menangani gejala klinis akut yang telah menembus garis pertahanan normal dengan terapi obat darurat agar kerusakan tidak mencapai Core",
      "Menyusun laporan jumlah kunjungan pasien yang sudah terdiagnosis komplikasi berat sebagai bahan evaluasi anggaran tahunan rumah sakit",
      "Menurunkan kemungkinan ketemu stressor atau memperkuat Flexible Line of Defense sehingga reaksi penyakit tidak sampai pecah",
      "Membiarkan stressor ringan menembus garis pertahanan normal terlebih dahulu agar tubuh klien melatih sendiri aktivasi Lines of Resistance"
    ],
    "correct": 3,
    "answerText": "Menurunkan kemungkinan ketemu stressor atau memperkuat Flexible Line of Defense sehingga reaksi penyakit tidak sampai pecah",
    "explanation": "Goal primer ada dua jalur: kurangi paparan stressor-nya (misal sanitasi/APD/rekayasa kerja) ATAU tebalkan perisai fleksibelnya (vaksin, cukup tidur, edukasi praoperasi) biar nggak kejadian reaksi.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 46,
    "text": "[Kasus] Pak Hasan (65 tahun) mengidap PPOK kronis yang sering kambuh. Ia tahu fungsi parunya nggak bisa muda lagi, tapi dengan latihan napas bibir mencucu (*pursed-lip breathing*), dukungan penuh anak-cucu, dan kepasrahan spiritual, beliau tetap ceria ngajarin anak-anak sekitar mengaji dengan jeda istirahat teratur. Wujud matriks Kolcaba di kasus Pak Hasan ini paling mencerminkan...",
    "options": [
      "Relief konteks Fisik semata karena teknik napas bibir mencucu berhasil menghilangkan seluruh kerusakan jaringan paru PPOK secara permanen",
      "Ease konteks Lingkungan saja karena kenyamanan Pak Hasan semata bergantung pada kebersihan udara dan suhu kamar tidurnya di rumah",
      "Kegagalan pencapaian Enhanced Comfort karena Pak Hasan masih menyadari fungsi parunya tidak bisa kembali seperti saat usia muda dahulu",
      "Health-Seeking Behavior pasif tanpa melibatkan konteks psikospiritual maupun sosiokultural selama ia beraktivitas bersama cucu di rumah",
      "Transcendence lintas konteks (Fisik, Psikospiritual, dan Sosiokultural)"
    ],
    "correct": 4,
    "answerText": "Transcendence lintas konteks (Fisik, Psikospiritual, dan Sosiokultural)",
    "explanation": "Meski napasnya terbatas permanen (PPOK kronis), Pak Hasan tetap mampu menemukan cara hidup bermakna, aktif secara sosial (ngajar ngaji), & damai batin—itu Transcendence sejati!",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 47,
    "text": "Kenapa Pender menyarankan perawat meninjau *Competing Preferences* bersama klien sejak menyusun *Commitment to a Plan of Action*, bukan baru dibahas sesudah gagal?",
    "options": [
      "Agar perawat dapat langsung membatalkan rencana aksi klien sejak awal apabila ditemukan adanya hobi favorit yang berpotensi mengganggu",
      "Karena Competing Preferences termasuk faktor eksternal berkendala rendah yang hanya dapat diubah melalui kebijakan peraturan pemerintah daerah",
      "Supaya klien bisa antisipasi godaan favorit lebih awal (atur batas waktu ponsel/siapkan buah potong) sehingga rencana aksi tahan banting",
      "Untuk menilai seberapa besar rasa takut klien terhadap komplikasi penyakit apabila suatu saat ia gagal mematuhi jadwal diet dan olahraga",
      "Karena dalam skema HPM, pembahasan Competing Preferences hanya berfungsi menggantikan pengukuran Self-Efficacy pada pertemuan pertama"
    ],
    "correct": 2,
    "answerText": "Supaya klien bisa antisipasi godaan favorit lebih awal (atur batas waktu ponsel/siapkan buah potong) sehingga rencana aksi tahan banting",
    "explanation": "Antisipasi 'kapan saya paling sering tergoda rebahan atau jajan manis?' (implementation intention / rencana kontingensi) bikin komitmen jauh lebih tahan banting dibanding janji muluk tanpa strategi hadapi godaan!",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 48,
    "text": "Kenapa di fase **Eksploitasi**, pasien justru terlihat makin berani bertanya, bernegosiasi soal jadwal latihan, atau bahkan menyampaikan ketidaksetujuan secara sehat kepada perawat?",
    "options": [
      "Karena pasien mulai kehilangan rasa hormat terhadap otoritas perawat dan menunjukkan tanda resistensi yang menuntut penghentian sesi",
      "Rasa percaya (trust) sudah kuat, kecemasan destruktif turun, & pasien mulai ambil tanggung jawab aktif jadi mitra sejajar capai target sehat",
      "Karena pasien mengalami kemunduran klinis kembali ke fase Stranger sehingga perlu dilakukan pengulangan kontrak komunikasi dari awal lagi",
      "Karena kecemasan pasien meningkat ke level panik berat yang mendorongnya membantah seluruh rencana latihan yang telah disepakati bersama",
      "Karena fase Eksploitasi merupakan tahap pasif di mana pasien seharusnya hanya menerima instruksi satu arah tanpa mengajukan pertanyaan baru"
    ],
    "correct": 1,
    "answerText": "Rasa percaya (trust) sudah kuat, kecemasan destruktif turun, & pasien mulai ambil tanggung jawab aktif jadi mitra sejajar capai target sehat",
    "explanation": "Pasien yang berani bertanya kritis dan ikut menawar jadwal latihan itu tanda **sehat dan berdaya** di fase Eksploitasi—bukan pembangkangan! Dia berhenti jadi objek pasif dan mulai memanfaatkan layanan secara aktif.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 49,
    "text": "Kenapa di langkah ke-4 **Analisis Sistem** perawat manajemen diajak nyari *kemacetan (bottleneck)* dan *duplikasi kerja* dalam alur pelayanan?",
    "options": [
      "Agar manajemen rumah sakit dapat segera mengetahui nama staf yang bekerja paling lambat untuk diberikan surat peringatan administratif",
      "Untuk memindahkan seluruh pekerjaan pencatatan rekam medis pasien kepada pihak ketiga tanpa mengubah alur layanan di dalam ruangan",
      "Karena setiap keterlambatan pelayanan pasien di rumah sakit selalu disebabkan kurangnya jumlah gedung baru dan luas area parkir pengunjung",
      "Sering kali pasien menunggu lama bukan karena staf malas, tapi alur terhambat di titik sempit (1 loket verifikasi/duplikasi 3 formulir)",
      "Supaya rumah sakit dapat memangkas seluruh tahapan pemeriksaan keselamatan pasien demi mempercepat waktu tunggu di meja pendaftaran"
    ],
    "correct": 3,
    "answerText": "Sering kali pasien menunggu lama bukan karena staf malas, tapi alur terhambat di titik sempit (1 loket verifikasi/duplikasi 3 formulir)",
    "explanation": "Nyari *bottleneck* dan kerja ganda (nulis data sama di 3 buku berbeda + komputer lagi!) langsung membebaskan jam kerja perawat dari tugas administratif sia-sia kembali ke perawatan langsung pasien!",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 50,
    "text": "Manakah dari 5 Helping Methods Orem yang sering tertukar dengan pendekatan lingkungan Nightingale, namun di Orem diarahkan khusus untuk menumbuhkan kapasitas kemandirian pasien?",
    "options": [
      "Providing and maintaining a supportive environment that supports personal development",
      "Acting for or doing for another (mengambil alih seluruh aktivitas fisik pasien secara total)",
      "Teaching another (memberikan ceramah informasi prosedural klinis satu arah di ruang poli)",
      "Guiding and directing (memberikan arahan langkah teknis jangka pendek saat tindakan berlangsung)",
      "Providing physical comfort ventilation (menata kebersihan lantai, cahaya, & aliran udara bangsal)"
    ],
    "correct": 0,
    "answerText": "Providing and maintaining a supportive environment that supports personal development",
    "explanation": "Bedakan istilahnya! Di Orem metode ke-4 itu 'providing and maintaining a supportive environment' demi tumbuhnya self-care agency pasien. Comfort food punyanya Kolcaba; stabilizer/innovator & stimulus residual itu Roy.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 51,
    "text": "[Kasus] Pasien TB MDR (resisten obat) sering putus minum obat di minggu keempat bukan karena obat habis, melainkan mual muntah berat tiap pagi dan diejek teman kerjanya sebagai 'penyebar wabah'. Berdasarkan langkah ke-2 proses Roy, perawat berhasil memetakan kedua hal tersebut sebagai...",
    "options": [
      "Stimulus residual masa kanak-kanak dan mekanisme regulator pernapasan yang sepenuhnya terlepas dari lingkungan tempat kerja",
      "Stimulus fokal efek samping fisiologis obat (mual muntah) dan stimulus kontekstual berupa stigma sosial di lingkungan kerja",
      "Stimulus kontekstual semata berupa jadwal minum obat pagi dan respons adaptif sehat terhadap penolakan rekan kerja di kantor",
      "Stimulus fokal tunggal berupa ketidaktahuan nama obat dan gangguan mode interdependensi primer dengan keluarga inti di rumah",
      "Keduanya termasuk stimulus residual tak terukur sehingga tidak dapat diintervensi melalui proses keperawatan Roy Adaptation Model"
    ],
    "correct": 1,
    "answerText": "Stimulus fokal efek samping fisiologis obat (mual muntah) dan stimulus kontekstual berupa stigma sosial di lingkungan kerja",
    "explanation": "Mual muntah obat (biologis langsung bikin males minum) + stigma teman kantor (sosial kontekstual yang memperberat). Menemukan dua stimulus akurat itu bikin intervensinya tepat: antiemetik terjadwal + edukasi anti-stigma & privasi pasien.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 52,
    "text": "[Kasus] Sebelum operasi jantung, Pak Rino dikasih latihan napas dalam, kenalan sama suasana ruang ICU lewat foto, dan diajak diskusi ringan bareng keluarga supaya nggak syok kaget setelah siuman nanti. Tindakan praoperasi ini tergolong...",
    "options": [
      "Pencegahan Sekunder karena gejala nyeri dada pascaoperasi jantung telah menembus garis pertahanan normal pasien sejak sebelum bedah",
      "Pencegahan Tersier karena latihan napas dalam dan orientasi foto ICU merupakan bagian dari rehabilitasi jangka panjang pascarawat",
      "Rekonstitusi dini karena interaksi keluarga dan perawat otomatis menyembuhkan penyumbatan pembuluh darah koroner sebelum tindakan",
      "Pencegahan Primer karena memperkuat penyangga sebelum stressor pascaoperasi menghantam",
      "Lines of Resistance fisiologis karena tubuh pasien sudah mengaktifkan antibodi internal sebelum pembedahan jantung dijadwalkan"
    ],
    "correct": 3,
    "answerText": "Pencegahan Primer karena memperkuat penyangga sebelum stressor pascaoperasi menghantam",
    "explanation": "Pasien belum dioperasi (stressor pembedahan & syok ruang ICU masih di depan mata). Membekali napas dalam & orientasi dini bikin Flexible Line-nya siap tempur—masuk Pencegahan Primer!",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 53,
    "text": "Jika seorang pasien menyatakan rasa tidak nyaman karena tirai pembatas kamarnya tipis banget dan ia merasa suaranya kedengaran ke ranjang sebelah saat konseling masalah pribadi, kebutuhan mendesak ini berada di irisan konteks...",
    "options": [
      "Lingkungan (tata ruang & privasi fisik) serta Sosiokultural-Psikospiritual (rasa aman & martabat harga diri)",
      "Fisik murni semata karena keluhan tirai tipis hanya memengaruhi suhu ruangan dan intensitas cahaya lampu kamar tidur",
      "Relief fisiologis belaka karena ketidaknyamanan tirai tipis selalu dapat diatasi cukup dengan pemberian obat pereda nyeri",
      "Institutional Integrity semata tanpa menyentuh pengalaman kenyamanan subjektif pasien maupun keluarga di ruang konseling",
      "Transcendence lingkungan penuh karena pasien masih bersedia melanjutkan percakapan konseling di balik tirai pembatas tersebut"
    ],
    "correct": 0,
    "answerText": "Lingkungan (tata ruang & privasi fisik) serta Sosiokultural-Psikospiritual (rasa aman & martabat harga diri)",
    "explanation": "Privasi fisik ruangan (tirai, akustik) adalah unsur Lingkungan yang langsung ngaruh ke martabat dan keterbukaan pasien dalam relasi sosial-psikospiritual!",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 54,
    "text": "Dalam penelitian keperawatan yang memakai **HPLP-II (52 item)** pada mahasiswa keperawatan semester akhir yang sedang skripsi, subskala mana yang paling sering terlihat rendah dan butuh intervensi cepat?",
    "options": [
      "Spiritual Growth dan Health Responsibility karena mahasiswa semester akhir jarang menghadiri kegiatan kerohanian maupun praktikum",
      "Interpersonal Relations dan Nutrition karena mahasiswa tingkat akhir selalu mengonsumsi makanan sehat tanpa berinteraksi sosial",
      "Health Responsibility semata sementara aktivitas fisik dan manajemen tidur mahasiswa skripsi umumnya berada pada skor tertinggi",
      "Seluruh enam subskala HPLP-II selalu menurun merata drastis pada angka nol ketika mahasiswa memasuki tahap penyusunan tugas akhir",
      "Physical Activity (kurang gerak karena duduk terus) dan Stress Management (kewalahan tuntutan tugas & kurang relaksasi/tidur)"
    ],
    "correct": 4,
    "answerText": "Physical Activity (kurang gerak karena duduk terus) dan Stress Management (kewalahan tuntutan tugas & kurang relaksasi/tidur)",
    "explanation": "Fakta nyata mahasiswa tingkat akhir! Duduk ngetik skripsi berjam-jam bikin dimensi *Physical Activity* dan *Stress Management* (tidur & relaksasi) sering anjlok di HPLP-II.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 55,
    "text": "Menurut Peplau, apa bahaya utamanya kalau perawat sendiri mengalami tingkat **kecemasan tinggi yang tak disadari** saat menghadapi pasien krisis?",
    "options": [
      "Kecemasan perawat justru meningkatkan empati klinis secara otomatis sehingga pasien krisis merasa memiliki teman senasib di ruangan",
      "Perawat yang cemas tinggi cenderung bekerja jauh lebih cepat dan teliti dalam menjalankan seluruh urutan empat fase komunikasi Peplau",
      "Kecemasan dapat menular secara interpersonal ke pasien (empathetic linkage Sullivan), bikin komunikasi kaku & pasien makin panik",
      "Kecemasan tinggi perawat hanya memengaruhi kelelahan fisik perawat sendiri tanpa dampak terhadap persepsi maupun ketenangan pasien",
      "Menurut Peplau, kecemasan perawat tidak relevan dalam interaksi klinis sepanjang protokol medis dan jadwal obat dilaksanakan tepat"
    ],
    "correct": 2,
    "answerText": "Kecemasan dapat menular secara interpersonal ke pasien (empathetic linkage Sullivan), bikin komunikasi kaku & pasien makin panik",
    "explanation": "Konsep *empathetic linkage* dari Sullivan-Peplau ngingetin: cemas itu nular tanpa kata! Kalau perawat masuk kamar dengan napas memburu, suara tegang, & wajah panik, kecemasan pasien langsung ikut melonjak.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 56,
    "text": "[Kasus] Pak Ridwan masuk RS dengan komplikasi kaki diabetes, lalu di ruang rawat dia mendapat edukasi gizi, perawatan luka modern, pendampingan cemas, dan sebelum pulang dibuatkan jadwal kontrol + kontak WA perawat puskesmas desa. Namun 2 hari di rumah kakinya bengkak lagi karena dia terpaksa kerja nyangkul ke sawah demi bayar cicilan mingguan. Faktor apa yang terlewat dari kacamata **Sistem Terbuka** saat merencanakan kepulangannya?",
    "options": [
      "Prosedur penggantian balutan luka modern di ruang rawat inap rumah sakit kurang steril sehingga infeksi kaki berulang dalam sehari",
      "Edukasi gizi rumah sakit disampaikan terlalu singkat sehingga pasien lupa seluruh daftar pantangan makanan dalam satu minggu pulang",
      "Komponen input internal tubuh pasien gagal merespons insulin tanpa keterkaitan dengan tuntutan kerja sawah maupun cicilan rumah tangga",
      "Lingkungan eksternal sosial-ekonomi rumah tangga (tekanan cicilan & kerja sawah) serta koordinasi jaring sosial desa/BPJS belum dipetakan",
      "Kegagalan subsistem batas ruang rawat inap yang tidak menyediakan sepatu pelindung gratis bagi seluruh pasien pascarawat diabetes"
    ],
    "correct": 3,
    "answerText": "Lingkungan eksternal sosial-ekonomi rumah tangga (tekanan cicilan & kerja sawah) serta koordinasi jaring sosial desa/BPJS belum dipetakan",
    "explanation": "Rencana pulang yang cuma mikir 'sudah kasih edukasi jangan kerja berat' tapi nggak ngecek realita ekonomi sawah di sistem rumah tangganya bakal mental! Kacamata sistem terbuka menuntut kolaborasi pekerja sosial/perangkat desa buat solusi ekonomi sementara.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 57,
    "text": "[Kasus] Pak Hadi terkena stroke hemiparesis kanan hari ke-5. Saat awal masuk UGD, dia sempat tidak sadar penuh sehingga ditangani dengan *Wholly Compensatory*. Sekarang kesadarannya membaik, sudah bisa menelan makanan lunak dan menggosok gigi dengan tangan kiri, meski berpindah dari tempat tidur ke kursi roda tetap harus dipegangi dua perawat. Perubahan rencana keperawatan yang tepat sesuai alur SCDNT adalah...",
    "options": [
      "Tetap bertahan pada Wholly Compensatory penuh selama tiga bulan ke depan agar pasien terhindar dari segala risiko kelelahan otot",
      "Transisi dari Wholly Compensatory ke Partly Compensatory: perawat bantu pindah berisiko jatuh sambil dorong mandiri tangan kiri",
      "Langsung beralih ke sistem Supportive-Educative murni dengan meminta pasien berjalan sendiri ke kamar mandi sejak hari kelima rawat",
      "Mengalihkan seluruh tugas makan dan berpindah kepada sistem Dependent-Care keluarga tanpa melatih pemulihan fungsi tangan kiri pasien",
      "Menghentikan bantuan fisik secara bertahap tanpa mengawasi keseimbangan perpindahan guna mempercepat pemulihan self-care agency"
    ],
    "correct": 1,
    "answerText": "Transisi dari Wholly Compensatory ke Partly Compensatory: perawat bantu pindah berisiko jatuh sambil dorong mandiri tangan kiri",
    "explanation": "Sistem keperawatan Orem harus luwes ngikutin pemulihan agency! Begitu sadar dan aman melakukan aktivitas ringan pakai tangan kiri, sistem digeser ke Partly Compensatory—jangan kaku nahan di total atau kelewat nekat lepas total.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 58,
    "text": "Bagaimana posisi konsep **Self-Organization** di dalam pilar Asumsi Ilmiah *Roy Adaptation Model*?",
    "options": [
      "Sistem kehidupan manusia bersifat pasif mekanis sehingga setiap perubahan struktur hanya dapat terjadi bila dipaksa dari luar tubuh",
      "Self-Organization berarti manusia menutup diri secara total dari lingkungan agar komponen internal tubuh tidak berubah oleh stresor",
      "Sistem kehidupan manusia punya kapasitas terstruktur internal mengatur ulang komponennya secara kreatif menuju integritas baru hadapi ubah",
      "Self-Organization merupakan prinsip administratif rumah sakit dalam menyusun pembagian jadwal shift jaga perawat di ruang rawat inap",
      "Konsep tersebut menjelaskan bahwa hanya subsistem fisiologis regulator yang mampu beradaptasi, sedangkan kognitif manusia bersifat tetap"
    ],
    "correct": 2,
    "answerText": "Sistem kehidupan manusia punya kapasitas terstruktur internal mengatur ulang komponennya secara kreatif menuju integritas baru hadapi ubah",
    "explanation": "Di pilar *Scientific Assumptions* slide TM 10, sistem manusia punya kemampuan *Self-Organization*: kesadaran & makna menuntun manusia menata ulang diri menghadapi perubahan, bukan mesin pasif!",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 59,
    "text": "Kenapa Neuman nyebut garis pertahanan fleksibel punya karakter kayak *akordeon*?",
    "options": [
      "Bisa mengembang menjauh memberi jarak aman saat tubuh prima & terdukung, atau mengempis tipis mendekati garis normal saat stres/lelah",
      "Karena bentuk anatomisnya berlipat-lipat di sekitar rongga dada dan hanya berfungsi mengatur volume udara saat seseorang bernapas dalam",
      "Karena garis pertahanan fleksibel bersifat kaku permanen sejak lahir dan tidak pernah berubah oleh kualitas tidur maupun gizi harian",
      "Karena garis tersebut hanya muncul sementara pada pasien penyakit kritis di ruang ICU dan menghilang ketika pasien sudah kembali sehat",
      "Karena garis pertahanan fleksibel hanya dapat diperkuat oleh obat antibiotik rumah sakit tanpa pengaruh dukungan sosial maupun istirahat"
    ],
    "correct": 0,
    "answerText": "Bisa mengembang menjauh memberi jarak aman saat tubuh prima & terdukung, atau mengempis tipis mendekati garis normal saat stres/lelah",
    "explanation": "Metafora akordeon di buku ajar & PPT itu menggambarkan elastisitas: makin melar menjauhi Normal Line = makin kebal dari stressor ringan; makin gepeng nempel ke Normal Line = sedikit stres aja langsung jebol.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 60,
    "text": "Kenapa di kerangka Kolcaba perubahan kondisi klien menuju *Enhanced Comfort* tidak dijamin 100% seragam pada dua pasien yang dikasih intervensi sama persis?",
    "options": [
      "Karena kuesioner General Comfort Questionnaire sering salah diterjemahkan sehingga skor antar-pasien tidak pernah dapat dibandingkan",
      "Karena teori Kolcaba hanya menjamin keseragaman hasil pada intervensi Technical Comfort fisik, bukan pada intervensi Coaching empatik",
      "Karena setiap pasien rawat inap pada dasarnya memiliki skor dasar kenyamanan yang sama persis kecuali mereka berbeda jenis kelamin",
      "Karena perbedaan hasil semata disebabkan ketidakseragaman jam pelaksanaan tindakan antarshift tanpa pengaruh riwayat maupun dukungan",
      "Ada Intervening Variables (usia, dukungan keluarga, trauma lalu, sosio-ekonomi, prognosis) plus makna personal berbeda tiap pasien"
    ],
    "correct": 4,
    "answerText": "Ada Intervening Variables (usia, dukungan keluarga, trauma lalu, sosio-ekonomi, prognosis) plus makna personal berbeda tiap pasien",
    "explanation": "Dua pasien dapet analgesik dan coaching yang persis sama bisa punya hasil kenyamanan beda karena Intervening Variables mereka nggak identik (misal satu punya keluarga suportif, satu lagi stres mikirin tagihan & riwayat trauma).",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 61,
    "text": "Bagaimana kontribusi keilmuan *Falsafah Keperawatan Holistik* terhadap HPM selain Bandura dan Feather?",
    "options": [
      "Memandang klien sebagai kesatuan utuh biopsikososiospiritual berinteraksi dengan lingkungan, sehingga promosi sehat meliputi spiritual/sosial",
      "Memfokuskan promosi kesehatan semata pada pencapaian indeks massa tubuh ideal dan kekuatan otot fisik melalui latihan kardio rutin",
      "Menekankan bahwa perubahan perilaku sehat sepenuhnya ditentukan oleh ancaman sanksi sosial dan ketakutan terhadap komplikasi penyakit",
      "Memisahkan dimensi biologis tubuh dari aspek spiritual dan sosial agar pengukuran variabel HPLP-II berlangsung murni secara kuantitatif",
      "Menempatkan perawat sebagai otoritas penentu gaya hidup tunggal sementara klien cukup mematuhi seluruh daftar larangan makanan harian"
    ],
    "correct": 0,
    "answerText": "Memandang klien sebagai kesatuan utuh biopsikososiospiritual berinteraksi dengan lingkungan, sehingga promosi sehat meliputi spiritual/sosial",
    "explanation": "Terlihat jelas di 6 subskala HPLP! Selain Physical Activity & Nutrition, Pender memasukkan Spiritual Growth, Interpersonal Relations, Health Responsibility, & Stress Management—bukti kuat akar keperawatan holistiknya.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 62,
    "text": "Bagaimana peran **Leader** dan **Resource Person** saling mendukung ketika seorang pasien baru didiagnosis gagal ginjal kronis yang bingung memilih jenis terapi pengganti ginjal bersama keluarganya?",
    "options": [
      "Sebagai Resource Person perawat memilihkan terapi terbaik secara sepihak; sebagai Leader perawat memerintahkan keluarga segera setuju",
      "Keduanya adalah peran identik di mana perawat cukup menyerahkan brosur cetak perbandingan hemodialisa dan CAPD tanpa diskusi lanjut",
      "Sebagai Leader perawat mengambil alih keputusan medis dokter; sebagai Resource Person perawat hanya mencatat jadwal ruangan poliklinik",
      "Peran Resource Person dan Leader baru aktif pada fase Resolusi setelah pasien menandatangani surat persetujuan tindakan operasi akses",
      "Resource Person sajikan info faktual jelas-netral soal pilihan terapi; Leader fasilitasi diskusi demokratis keluarga-pasien tanpa memaksa"
    ],
    "correct": 4,
    "answerText": "Resource Person sajikan info faktual jelas-netral soal pilihan terapi; Leader fasilitasi diskusi demokratis keluarga-pasien tanpa memaksa",
    "explanation": "Kombinasi apik: kasih data akurat (*Resource Person*) lalu pandu proses musyawarah secara demokratis & hormati pilihan pasien (*Leader*)!",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 63,
    "text": "Dalam kerangka **The Nursing Services Delivery Theory (Meyer & O’Brien-Pallas, 2010)**, apa yang masuk ke dalam *Nursing Production Subsystem* di tengah kotak *Throughput*?",
    "options": [
      "Jumlah anggaran belanja negara di kementerian kesehatan, undang-undang keperawatan nasional, serta kebijakan pembiayaan jaminan sosial",
      "Tingkat kepuasan pasien setahun pascapulang, angka rawat inap ulang tiga puluh hari, serta indeks retensi staf rumah sakit jangka panjang",
      "Jumlah total tempat tidur bangunan rumah sakit, spesifikasi merk perangkat lunak rekam medis, dan kualifikasi ijazah calon pelamar kerja",
      "Penyelenggaraan proses kerja nyata asuhan (pengkajian, perencanaan, intervensi langsung, koordinasi shift, & penugasan jam kerja unit)",
      "Pemasaran eksternal rumah sakit kepada perusahaan asuransi swasta serta pelaporan pajak tahunan manajemen fasilitas kesehatan daerah"
    ],
    "correct": 3,
    "answerText": "Penyelenggaraan proses kerja nyata asuhan (pengkajian, perencanaan, intervensi langsung, koordinasi shift, & penugasan jam kerja unit)",
    "explanation": "Di model Meyer & O'Brien-Pallas (2010), *Throughput* dibagi dua subsistem saling terkait: *Organization Suprasystem* (kebijakan, budaya, struktur staf RS) dan *Nursing Production Subsystem* (alur kerja asuhan & jam kerja nyata perawat di lantai bangsal)!",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 64,
    "text": "Dari daftar profesi & jabatan berikut, manakah yang menunjukkan keunikan latar belakang Dorothea Orem dibanding teoritikus sezamannya sehingga teorinya kental nuansa sistematis-edukatif?",
    "options": [
      "Latar belakangnya sebagai dokter bedah ortopedi militer dan peneliti genetika molekuler sebelum beralih menulis buku keperawatan",
      "Pengalamannya semata sebagai perawat jiwa psikoanalisis di klinik privat tanpa keterlibatan pada pendidikan maupun kebijakan publik",
      "Pengalamannya sebagai guru biologi, direktur sekolah keperawatan Detroit, & konsultan kurikulum pendidikan keperawatan Depkes AS (HEW)",
      "Kariernya sebagai insinyur sistem komputer industri yang kemudian mengadaptasi rumus mekanika mesin ke dalam asuhan pasien kronis",
      "Pengalamannya sebagai arsitek tata ruang rumah sakit modern yang memfokuskan seluruh karyanya pada desain ventilasi dan akustik kamar"
    ],
    "correct": 2,
    "answerText": "Pengalamannya sebagai guru biologi, direktur sekolah keperawatan Detroit, & konsultan kurikulum pendidikan keperawatan Depkes AS (HEW)",
    "explanation": "Setiap tokoh punya ciri biografi khas di slide dosen: Orem = guru biologi + direktur sekolah perawat Detroit + konsultan kurikulum HEW. Pilihan lain itu Peplau, Roy, Kolcaba, dan Pender.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 65,
    "text": "[Kasus] Seorang mahasiswi mengalami serangan panik sebelum ujian OSCE: napas memburu (*hiperventilasi*), pusing, tangan kesemutan, dan terus berpikir 'aku pasti nggak lulus dan bikin malu orang tua'. Mana urutan mekanisme koping yang sedang terjadi dan intervensi cepat yang menyasar jalur yang tepat?",
    "options": [
      "Hiperventilasi dan kesemutan tangan murni merupakan gangguan mode fungsi peran sehingga cukup diatasi lewat perubahan jadwal ujian OSCE",
      "Ketakutan gagal (fokal) picu Cognator negatif & pacu Regulator (hiperventilasi); pandu napas lambat (Regulator) & restrukturisasi pikir (Cognator)",
      "Serangan panik tersebut hanya melibatkan subsistem Regulator biologis sehingga restrukturisasi pikiran realistis belum diperlukan saat itu",
      "Perawat sebaiknya langsung menyuruh mahasiswi berhenti membicarakan ujian OSCE dan segera meminum obat penenang tanpa latihan napas",
      "Kondisi tersebut merupakan respons adaptif normal peningkatan adrenalin menjelang ujian sehingga tidak memerlukan intervensi keperawatan"
    ],
    "correct": 1,
    "answerText": "Ketakutan gagal (fokal) picu Cognator negatif & pacu Regulator (hiperventilasi); pandu napas lambat (Regulator) & restrukturisasi pikir (Cognator)",
    "explanation": "Serangan panik itu dialog cepat antara pikiran negatif (cognator) dan lonjakan otonom hiperventilasi (regulator). Memandu napas pelan menurunkan respon fisiologis regulator sambil menenangkan persepsi cognator!",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 66,
    "text": "[Kasus] Di unit rawat inap, perawat nemuin kalau pasien lansia dengan pneumonia bukan cuma butuh antibiotik (sekunder), tapi juga mulai kehilangan nafsu makan gara-gara kangen cucu yang dilarang bezuk. Kalau perawat mengatur panggilan video terstruktur tiap sore dengan keluarga, intervensi itu menyasar variabel...",
    "options": [
      "Fisiologis dan perkembangan semata karena kesepian di ruang rawat inap merupakan proses penuaan biologis normal pada seluruh pasien lansia",
      "Spiritual dan lingkungan fisik semata karena kehilangan nafsu makan hanya dipicu oleh selera menu dapur rumah sakit yang kurang gurih",
      "Sosiokultural & psikologis sekaligus untuk mendukung penyembuhan variabel fisiologis",
      "Ekstrapersonal kebijakan rumah sakit semata sehingga tidak memerlukan keterlibatan keluarga maupun komunikasi empatik di samping ranjang",
      "Pencegahan primer murni karena antibiotik pneumonia telah menyelesaikan seluruh masalah klinis tanpa kaitan dengan asupan nutrisi harian"
    ],
    "correct": 2,
    "answerText": "Sosiokultural & psikologis sekaligus untuk mendukung penyembuhan variabel fisiologis",
    "explanation": "Di sini kelihatan integrasi lima variabel: intervensi sosiokultural-psikologis (video call keluarga) mendongkrak semangat hidup dan nafsu makan, yang ujungnya nguatin pemulihan fisiologis paru!",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 67,
    "text": "Manakah indikator tingkat organisasi yang dipakai buat membuktikan tercapainya *Institutional Integrity* dari implementasi *Comfort Theory*?",
    "options": [
      "Penurunan lama hari rawat/komplikasi, tingginya kepuasan pasien-keluarga, efisiensi biaya bermutu, serta retensi & kepuasan kerja perawat",
      "Jumlah poster matriks dua belas sel kenyamanan yang berhasil dicetak dan dipasang di setiap koridor ruang rawat inap sepanjang satu tahun",
      "Tingginya angka pemakaian obat analgesik opioid intravena setiap bulan sebagai bukti keseriusan bangsal dalam menghilangkan nyeri fisik",
      "Peningkatan total jumlah kunjungan pasien rawat inap berulang dalam tiga puluh hari yang mendongkrak pendapatan klaim operasional RS",
      "Kelengkapan tanda tangan seluruh kepala ruangan pada dokumen panduan teori Kolcaba tanpa evaluasi dampak klinis maupun kepuasan staf"
    ],
    "correct": 0,
    "answerText": "Penurunan lama hari rawat/komplikasi, tingginya kepuasan pasien-keluarga, efisiensi biaya bermutu, serta retensi & kepuasan kerja perawat",
    "explanation": "Kolcaba nunjukin bahwa kenyamanan bukan 'pemborosan biaya'—justru saat pasien nyaman & cepat pulih (HSBs bagus), komplikasi turun, kepuasan naik, dan staf nggak gampang resign (Institutional Integrity naik)!",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 68,
    "text": "[Kasus] Perawat mendampingi komunitas nelayan yang mayoritas merokok berat saat melaut malam dengan alasan 'biar nggak ngantuk dan anget'. Kalau perawat langsung ngasih ceramah bahaya kanker paru tanpa menawarkan pengganti sensasi hangat dan cara tahan kantuk di perahu, programnya rentan gagal karena mengabaikan...",
    "options": [
      "Tingkat pendidikan dasar para nelayan dan jumlah spanduk larangan merokok yang terpasang di pelabuhan pelelangan ikan setempat",
      "Besaran harga jual satu bungkus rokok di warung pesisir dibandingkan upah harian rata-rata buruh kapal penangkap ikan pada musim barat",
      "Riwayat penyakit paru menahun yang pernah dialami generasi kakek nelayan tanpa keterkaitan dengan rasa kantuk saat berjaga di laut",
      "Frekuensi ceramah ancaman kanker paru yang belum disampaikan secara tegas menggunakan bahasa medis oleh dokter spesialis paru kota",
      "Fungsi perilaku lama (afek/kegunaan di kerja malam) & kurangnya alternatif realistis penekan Perceived Barriers dan Competing Demands di laut"
    ],
    "correct": 4,
    "answerText": "Fungsi perilaku lama (afek/kegunaan di kerja malam) & kurangnya alternatif realistis penekan Perceived Barriers dan Competing Demands di laut",
    "explanation": "Peka konteks banget! Buat nelayan, rokok di laut itu punya fungsi praktis ('lawan ngantuk & dingin' -> Situational/Barriers). Intervensi HPM harus jawab gimana ganti fungsi itu secara sehat (misal jahe hangat/kopi rendah gula/ritme jaga bergantian), bukan sekadar bilang 'rokok bahaya!'.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 69,
    "text": "Apa sih fungsi utama teknik komunikasi **Refleksi (*Reflection*)** ketika pasien bilang 'Saya capek banget Sus, kayaknya keluarga di rumah juga udah bosen ngerawat saya'?",
    "options": [
      "Menasihati pasien agar tidak berpikiran buruk terhadap keluarganya karena rasa lelah merupakan hal wajar yang pasti segera berlalu",
      "Memantulkan kembali muatan emosi/makna ucapan pasien agar pasien merasa benar-benar dipahami dan terdorong mengeksplorasi perasaannya",
      "Mengalihkan percakapan ke topik jadwal obat dan menu makan siang supaya pasien tidak semakin larut dalam kesedihan mengenai keluarganya",
      "Mencatat keluhan pasien secara diam tanpa merespons verbal guna menjaga jarak objektif profesional selama wawancara fase identifikasi",
      "Langsung memanggil seluruh anggota keluarga ke dalam kamar untuk mengonfirmasi kebenaran perasaan pasien bahwa mereka sudah mulai bosan"
    ],
    "correct": 1,
    "answerText": "Memantulkan kembali muatan emosi/makna ucapan pasien agar pasien merasa benar-benar dipahami dan terdorong mengeksplorasi perasaannya",
    "explanation": "Refleksi bukan membeo kaku, tapi menangkap perasaan inti di balik ucapan pasien ('merasa lelah & takut jadi beban') lalu memantulkannya lembut biar pasien ngerasa ada yang beneran nyambung sama batinnya.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 70,
    "text": "Mengapa **Outcome** klinis di teori sistem kadang baru bisa dinilai bermakna di komunitas atau beberapa minggu pascapulang, tidak cukup saat pasien keluar pintu IGD?",
    "options": [
      "Karena data tanda vital pasien di ruang IGD pada dasarnya selalu kurang akurat dibandingkan pemeriksaan tensi di rumah beberapa minggu lagi",
      "Karena sistem informasi rumah sakit membutuhkan waktu minimal tiga minggu untuk memproses rekapitulasi berkas kepulangan pasien IGD",
      "Karena pasien yang keluar dari pintu IGD biasanya masih berada di bawah pengaruh obat sehingga belum mampu mengisi kuesioner kepuasan",
      "Keberhasilan sejati asuhan (fungsi harian pulih, keluarga sanggup rawat, tak rawat ulang, kualitas hidup baik) terbukti nyata pascapulang RS",
      "Karena dalam teori sistem terbuka, seluruh intervensi di dalam gedung rumah sakit hanya dihitung sebagai Input tanpa menghasilkan Output"
    ],
    "correct": 3,
    "answerText": "Keberhasilan sejati asuhan (fungsi harian pulih, keluarga sanggup rawat, tak rawat ulang, kualitas hidup baik) terbukti nyata pascapulang RS",
    "explanation": "Kembali ke beda *Output* vs *Outcome*: pasien keluar pintu IGD dalam keadaan hidup itu *Output*; tapi apakah 30 hari kemudian dia nggak balik masuk IGD lagi dan bisa mandiri di rumah itu *Outcome* sejati!",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 71,
    "text": "[Kasus] Seorang pasien lansia dengan hipertensi dan penglihatan kabur tinggal bersama cucunya yang baru SMP. Saat perawat pulang kunjungan, obat pasien dikelompokkan dalam kotak pil bertanda matahari pagi & bulan malam agar lansia tak salah dosis dengan dibantu pengecekan oleh cucu. Kombinasi ini mencerminkan...",
    "options": [
      "Sistem Wholly Compensatory penuh karena pasien lansia berpenglihatan kabur tidak lagi diperbolehkan menyentuh obatnya sendiri di rumah",
      "Pemenuhan Health Deviation Requisite tunggal tanpa mempertimbangkan Basic Conditioning Factor usia lanjut maupun kapasitas sang cucu",
      "Pengabaian prinsip kemandirian Orem karena keterlibatan cucu usia SMP dianggap menekan self-care agency pasien lansia secara berlebihan",
      "Penerapan metode Teaching satu arah semata dengan menyerahkan lembar aturan minum obat cetak berhuruf standar kepada pasien dan cucunya",
      "Modifikasi lingkungan/alat bantu (guiding) & penguatan Dependent-Care Agency cucu sesuai Basic Conditioning Factor penglihatan & usia"
    ],
    "correct": 4,
    "answerText": "Modifikasi lingkungan/alat bantu (guiding) & penguatan Dependent-Care Agency cucu sesuai Basic Conditioning Factor penglihatan & usia",
    "explanation": "Ini perpaduan ciamik antara Basic Conditioning Factor (penglihatan kabur + usia), guiding/supportive environment (kotak pil simbol matahari-bulan), dan Dependent-Care Agency keluarga.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 72,
    "text": "Dari keempat teori sumber yang sering disebut dalam kajian perbandingan tokoh, pernyataan mana yang membedakan posisi *sistem terbuka* dalam teori **Callista Roy** dengan konsep **Orem**?",
    "options": [
      "Roy memandang klien sebagai sistem tertutup biologis, sedangkan Orem memandang klien sebagai sistem terbuka ekologi yang dinamis",
      "Orem hanya meneliti adaptasi empat mode psikososial keluarga, sedangkan Roy khusus merumuskan keseimbangan agency versus demand fisik",
      "Roy fokus bagaimana sistem adaptif merespons stimulus lewat 4 mode adaptasi; Orem fokus keseimbangan kapasitas mandiri (agency) vs demand",
      "Keduanya menolak konsep umpan balik lingkungan karena berfokus semata pada tindakan prosedural teknis perawat di dalam kamar operasi",
      "Roy hanya dapat diterapkan pada individu sehat di komunitas, sedangkan Orem secara eksklusif dirancang bagi pasien koma di ruang ICU"
    ],
    "correct": 2,
    "answerText": "Roy fokus bagaimana sistem adaptif merespons stimulus lewat 4 mode adaptasi; Orem fokus keseimbangan kapasitas mandiri (agency) vs demand",
    "explanation": "Komparasi tegas ini sering keluar di UAS: sama-sama ngurus kemanusiaan holistik, tapi lensa Roy = **sistem adaptasi menghadapi stimulus** (4 mode + regulator/cognator), sedangkan lensa Orem = **kesenjangan demand vs agency** (defisit & 3 sistem bantuan).",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 73,
    "text": "Apa maksudnya *Reconstitution* dapat dimulai kapan saja setelah reaksi terhadap stressor terjadi?",
    "options": [
      "Pemulihan baru dapat dimulai setelah pasien dinyatakan bebas total dari seluruh gejala dan menyelesaikan masa rawat inap satu bulan",
      "Pemulihan berjalan beriringan sejak pencegahan sekunder efektif meredam krisis, lalu terus dimantapkan lewat pencegahan tersier",
      "Rekonstitusi otomatis terjadi sebelum stressor menyentuh garis pertahanan fleksibel melalui pelaksanaan program vaksinasi pencegahan primer",
      "Proses rekonstitusi selalu mengembalikan tingkat kesehatan klien ke level yang persis sama persis lebih tinggi tanpa pernah lebih rendah",
      "Rekonstitusi merupakan fase kegagalan sistem pertahanan di mana stressor berhasil menghancurkan Basic Structure Core klien secara permanen"
    ],
    "correct": 1,
    "answerText": "Pemulihan berjalan beriringan sejak pencegahan sekunder efektif meredam krisis, lalu terus dimantapkan lewat pencegahan tersier",
    "explanation": "Begitu intervensi sekunder mulai bekerja melindungi Core dan menahan laju reaksi, proses perbaikan (reconstitution) langsung start—dan nanti terus dikawal sampai stabil oleh pencegahan tersier.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 74,
    "text": "[Kasus] Di sebuah panti perawatan paliatif, perawat rutin menyiapkan playlist musik tradisional kesukaan pasien, memfasilitasi kunjungan pemuka agama sesuai permintaan keluarga, sekaligus memastikan pompa morfin bebas nyeri berfungsi mulus. Kombinasi ketiga hal tersebut mencerminkan...",
    "options": [
      "Fokus tunggal pada Relief Fisik melalui pengaturan dosis analgesik rutin tanpa keterkaitan dengan dimensi spiritual maupun musik tradisional",
      "Kegagalan mencapai Health-Seeking Behaviors karena seluruh intervensi paliatif tidak diarahkan pada penyembuhan total penyakit kanker",
      "Penerapan Coaching kognitif semata guna melatih pasien menghafal tahapan proses kehilangan sebelum kunjungan pemuka agama dijadwalkan",
      "Sinergi utuh Comfort Food for the Soul, dukungan Psikospiritual-Sosiokultural, & Technical Comfort Measures untuk mencapai peaceful death",
      "Peningkatan Institutional Integrity administratif semata guna menarik minat pasien swasta memilih layanan kamar perawatan paliatif tersebut"
    ],
    "correct": 3,
    "answerText": "Sinergi utuh Comfort Food for the Soul, dukungan Psikospiritual-Sosiokultural, & Technical Comfort Measures untuk mencapai peaceful death",
    "explanation": "Indah banget sinerginya: nyeri fisik ditangani secara teknis presisi (pompa analgesik), jiwa & sosial dirawat lewat musik serta pendampingan iman (Comfort Food for the Soul + psikospiritual) menuju akhir hidup damai!",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 75,
    "text": "Mengapa perawat pada model Pender dianjurkan menggali *Personal Sociocultural Factors* (misalnya budaya makan keluarga, keyakinan, tingkat literasi, akses ekonomi) di Blok 1 sebelum membuat modul edukasi?",
    "options": [
      "Agar contoh perilaku sehat, bahasa penyampaian, dan target intervensi Blok 2 nyambung dengan nilai budaya & kemampuan ekonomi nyata klien",
      "Untuk mengelompokkan klien berdasarkan tingkat kekayaan ekonomi agar intervensi promosi kesehatan difokuskan pada kelompok berdaya beli",
      "Supaya perawat dapat mewajibkan klien meninggalkan seluruh tradisi makan keluarga demi mengikuti standar menu diet internasional seragam",
      "Karena faktor sosiokultural personal merupakan variabel paling mudah diubah dalam satu kali sesi penyuluhan dibanding perceived barriers",
      "Untuk menggantikan pengukuran Self-Efficacy dan Activity-Related Affect pada Blok 2 karena faktor sosial sudah mewakili seluruh variabel"
    ],
    "correct": 0,
    "answerText": "Agar contoh perilaku sehat, bahasa penyampaian, dan target intervensi Blok 2 nyambung dengan nilai budaya & kemampuan ekonomi nyata klien",
    "explanation": "Menyuruh warga desa makan alpukat impor dan salmon tiap pagi padahal daya beli & budaya dapurnya tempe-sayur bayam itu bukti gagal baca Blok 1 Sosiokultural! Pengkajian awal bikin intervensi relevan & hemat.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 76,
    "text": "Dalam evaluasi teori Peplau dari sudut pandang perkembangan zaman, kritik konstruktif apa yang sering diajukan terhadap cakupan teorinya?",
    "options": [
      "Terlalu banyak membahas kebijakan ekonomi global dan tata kelola rumah sakit sehingga melupakan dinamika percakapan satu-lawan-satu",
      "Sangat kuat di relasi interpersonal mikro perawat-individu, tapi kurang merinci determinan sosial-ekonomi makro, struktur RS, & komunitas luas",
      "Hanya relevan diterapkan pada layanan gawat darurat bedah trauma sehingga sulit dimanfaatkan pada praktik konseling kesehatan jiwa modern",
      "Mengabaikan peran kecemasan pasien dan tahap perkembangan hubungan terapeutik sehingga kurang membantu mahasiswa melatih komunikasi empatik",
      "Menolak penggunaan pertanyaan terbuka dan refleksi emosi karena lebih menekankan kepatuhan mekanis pasien terhadap protokol tindakan teknis"
    ],
    "correct": 1,
    "answerText": "Sangat kuat di relasi interpersonal mikro perawat-individu, tapi kurang merinci determinan sosial-ekonomi makro, struktur RS, & komunitas luas",
    "explanation": "Kritik seimbang yang penting buat analisis UAS: kekuatan luar biasa Peplau ada di kedalaman relasi individu-pasien (*microsystem*), sementara untuk isu struktural/kebijakan RS atau masyarakat luas ia perlu dilengkapi model Sistem atau Neuman!",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 77,
    "text": "Apa peran **Organisasi Profesi & Regulasi (misal UU No. 38/2014, ICN, ANA)** dilihat dari kacamata sistem keperawatan nasional?",
    "options": [
      "Mengambil alih seluruh pelaksanaan asuhan keperawatan langsung di tempat tidur pasien menggantikan fungsi perawat pelaksana di setiap RS",
      "Mengatur harga jual obat generik nasional dan menetapkan tarif kunjungan rawat jalan secara sepihak bagi seluruh fasilitas kesehatan swasta",
      "Menyusun jadwal rotasi shift malam harian serta pembagian cuti tahunan seluruh perawat di tiap puskesmas kecamatan secara terpusat",
      "Mekanisme tata kelola & standar pengendali di tingkat Suprasistem agar kompetensi, batas wewenang aman, etika, & mutu terjaga konsisten",
      "Membatasi perkembangan inovasi riset keperawatan lokal agar metode pelayanan di seluruh daerah tetap seragam tanpa adaptasi konteks"
    ],
    "correct": 3,
    "answerText": "Mekanisme tata kelola & standar pengendali di tingkat Suprasistem agar kompetensi, batas wewenang aman, etika, & mutu terjaga konsisten",
    "explanation": "UU Keperawatan & standar profesi duduk di Suprasistem sebagai pagar pengaman dan kompas mutu nasional bagi jutaan praktik mikro di puskesmas dan bangsal!",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 78,
    "text": "Mengapa dalam perspektif Orem, sekadar membagikan leaflet atau ceramah satu arah sering gagal mengubah *Self-Care* pasien penyakit kronis?",
    "options": [
      "Pengetahuan pasif belum tentu bangun keterampilan psikomotorik, keyakinan keputusan, maupun pecahkan hambatan BCF (biaya/jadwal kerja)",
      "Leaflet dan ceramah dilarang digunakan dalam teori Orem karena satu-satunya metode bantuan sah adalah mengambil alih tindakan fisik pasien",
      "Pasien penyakit kronis secara biologis mengalami penurunan daya ingat total sehingga seluruh bentuk edukasi kesehatan pasti gagal permanen",
      "Perubahan Self-Care hanya mungkin terjadi apabila pasien dirawat inap penuh di rumah sakit dengan sistem wholly compensatory jangka panjang",
      "Kegagalan ceramah semata disebabkan kurangnya jumlah halaman materi teori medis yang dicetak pada selebaran edukasi bagi pasien poliklinik"
    ],
    "correct": 0,
    "answerText": "Pengetahuan pasif belum tentu bangun keterampilan psikomotorik, keyakinan keputusan, maupun pecahkan hambatan BCF (biaya/jadwal kerja)",
    "explanation": "Di buku ajar BAB 8 tegas dibilang: intervensi tidak berhenti pada memberi informasi! Supportive-educative butuh latihan keterampilan, teach-back, target kecil, dan pemecahan hambatan nyata pasien.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 79,
    "text": "[Kasus] Di ruang perawatan paliatif kanker stadium IV, seorang pasien perempuan usia 55 tahun sudah menerima kondisi terminalnya, aktif berdoa bersama keluarganya, memberi pesan hangat pada anak-anaknya, serta merasa damai walau sesekali masih perlu dosis morfin teratur untuk nyeri tulang. Menurut pandangan Roy, kondisi pasien ini termasuk...",
    "options": [
      "Kegagalan adaptasi total karena dalam Roy Adaptation Model, kesehatan hanya didefinisikan sebagai kesembuhan biologis bebas penyakit",
      "Respons tidak efektif pada mode konsep diri karena menerima kondisi terminal dianggap menyerah terhadap upaya pengobatan kuratif modern",
      "Keseimbangan sementara pada mode fisiologis semata yang tidak memiliki hubungan dengan keutuhan spiritual maupun relasi sosial keluarga",
      "Dominasi mekanisme Regulator endokrin yang menekan rasa nyeri fisik tanpa melibatkan pengolahan kognitif-emosional subsistem Cognator",
      "Mencapai kesehatan sebagai keutuhan integrasi pribadi (being and becoming integrated and whole) meski penyakit fisiknya terminal"
    ],
    "correct": 4,
    "answerText": "Mencapai kesehatan sebagai keutuhan integrasi pribadi (being and becoming integrated and whole) meski penyakit fisiknya terminal",
    "explanation": "Ingat poin krusial dari slide metaparadigma TM 10! Menurut Roy, bahkan di ujung kehidupan sekalipun, kalau seseorang berdamai, terhubung penuh kasih (interdependensi), dan menemukan keutuhan makna (konsep diri/veritivity), ia tetap meraih keutuhan kesehatan adaptif.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 80,
    "text": "Jika ditinjau dari sisi pencegahan penyakit, kapan sih *Lines of Resistance* mulai beraksi?",
    "options": [
      "Sejak sebelum stressor muncul di lingkungan klien sebagai lapisan terluar yang langsung menyaring kelelahan ringan dan perubahan cuaca",
      "Hanya pada fase rehabilitasi pascapulang rawat inap ketika seluruh gejala klinis akut telah sembuh total dan energi klien pulih kembali",
      "Setelah suatu stressor menembus Normal Line of Defense dan sistem mulai menunjukkan gejala reaksi",
      "Hanya ketika Basic Structure Core klien sudah mengalami kehancuran permanen dan fungsi organ vital berhenti bekerja sepenuhnya di ruang ICU",
      "Pada saat pasien sehat mengikuti kegiatan olahraga rutin dan imunisasi berkala di fasilitas kesehatan tingkat pertama setiap enam bulan"
    ],
    "correct": 2,
    "answerText": "Setelah suatu stressor menembus Normal Line of Defense dan sistem mulai menunjukkan gejala reaksi",
    "explanation": "Lines of Resistance itu pertahanan darurat lapis ketiga! Dia baru aktif tempur begitu Normal Line of Defense bobol (contohnya kenaikan sel darah putih saat bakteri udah berhasil masuk jaringan).",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 81,
    "text": "Dalam taksonomi Kolcaba, kapan sebuah tindakan pemberian *obat anti-mual* pada pasien kemoterapi dikategorikan sebagai *Relief*, dan kapan edukasi *latihan relaksasi sebelum jadwal kemoterapi berikutnya* cenderung mendukung *Ease*?",
    "options": [
      "Obat anti-mual termasuk Transcendence fisik, sedangkan latihan relaksasi pra-kemoterapi termasuk Relief pada konteks lingkungan ruang rawat",
      "Keduanya sama-sama tergolong Ease fisik karena tujuan utama kedua tindakan tersebut adalah memperlancar aliran obat kemoterapi di vena",
      "Anti-mual termasuk Comfort Food for the Soul, sedangkan latihan relaksasi pra-kemoterapi termasuk Technical Comfort Measures prosedural",
      "Anti-mual atasi keluhan mual mendadak yang sudah menyerang (Relief); persiapan relaksasi tumbuhkan ketenangan & kesiapan antisipatif (Ease)",
      "Latihan relaksasi sebelum kemoterapi termasuk Relief emosional, sedangkan pemberian obat anti-mual saat muntah termasuk Transcendence"
    ],
    "correct": 3,
    "answerText": "Anti-mual atasi keluhan mual mendadak yang sudah menyerang (Relief); persiapan relaksasi tumbuhkan ketenangan & kesiapan antisipatif (Ease)",
    "explanation": "Kontras reaktif (Relief) vs proaktif/tenang (Ease) kelihatan gamblang di sini: obatin mual yang udah kejadian = Relief; nyiapin ketenangan batin sebelum infus kemo dimulai = Ease!",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 82,
    "text": "Dalam asumsi dasar HPM Pender, apa arti kalimat *'Individu mencari pertumbuhan positif dan berusaha mencapai keseimbangan yang dapat diterima secara pribadi antara perubahan dan stabilitas'*?",
    "options": [
      "Manusia pada dasarnya menolak seluruh perubahan gaya hidup sehingga perawat harus memaksakan perubahan pola makan ekstrem dalam sehari",
      "Manusia bukan anti-perubahan, tapi perilaku sehat bertahan lama bila selaras ritme hidup yang aman, bukan revolusi ekstrem bikin kewalahan",
      "Keseimbangan pribadi tercapai hanya ketika individu mempertahankan seluruh kebiasaan lama tanpa sedikit pun mengubah jadwal aktivitas harian",
      "Pertumbuhan positif dalam HPM hanya dapat diukur melalui pencapaian target diet ketat dan olahraga intensitas berat sejak minggu pertama",
      "Stabilitas psikologis lebih penting daripada kesehatan fisik sehingga pasien berisiko tinggi sebaiknya tidak disarankan mengubah kebiasaan"
    ],
    "correct": 1,
    "answerText": "Manusia bukan anti-perubahan, tapi perilaku sehat bertahan lama bila selaras ritme hidup yang aman, bukan revolusi ekstrem bikin kewalahan",
    "explanation": "Bijak banget asumsi ini! Orang butuh bertumbuh (change), tapi juga butuh rutinitas nyaman (stability). Makanya target perubahan bertahap yang realistis jauh lebih awet daripada diet ekstrem minggu pertama lalu menyerah minggu kedua.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 83,
    "text": "[Kasus] Pasien skizofrenia paranoid di minggu pertama terus curiga melihat perawat membawa catatan kecil dan bertanya 'Kamu mata-mata polisi ya mau masukin aku ke penjara?!'. Di fase Orientasi Peplau, respons paling tepat adalah...",
    "options": [
      "Langsung menyangkal dengan suara keras dan meminta petugas keamanan ruangan menenangkan pasien agar tidak menuduh perawat sembarangan",
      "Membenarkan kecurigaan pasien secara bercanda sembari menyembunyikan buku catatan ke dalam saku agar percakapan wawancara cepat selesai",
      "Tetap tenang, perkenalkan lagi identitas & tugas perawat transparan, tunjukkan catatan untuk ingat kebutuhannya tanpa debat, & hargai ruang aman",
      "Langsung mengakhiri interaksi dan meninggalkan kamar tanpa pamit karena pasien skizofrenia paranoid tidak dapat menjalani fase Orientasi",
      "Memaksa pasien membaca seluruh berkas rekam medis dokter di pos jaga supaya kecurigaannya terhadap perawat hilang seketika hari itu juga"
    ],
    "correct": 2,
    "answerText": "Tetap tenang, perkenalkan lagi identitas & tugas perawat transparan, tunjukkan catatan untuk ingat kebutuhannya tanpa debat, & hargai ruang aman",
    "explanation": "Aturan emas waham paranoid di fase Orientasi: jangan pernah berdebat sengit, jangan pula ikut membenarkan waham ('iya saya polisi'), tapi tetap tenang, jujur soal realitas peran kita sebagai perawat, dan bangun trust pelan-pelan!",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 84,
    "text": "[Kasus] Kepala puskesmas mau ngurangin waktu tunggu poli lansia yang sering penuh sesak sampai siang. Sebelum merombak jadwal seenaknya, menurut **6 langkah Analisis Sistem**, urutan awal yang paling bijak dilakukan tim perawat adalah...",
    "options": [
      "Tetapkan batas lingkup poli lansia -> kumpulkan data datang/lama tunggu tiap meja -> petakan Input-Proses-Output -> temukan titik macet terlama",
      "Langsung mengganti jam buka puskesmas menjadi lebih pagi -> menambah bangku tunggu -> evaluasi keluhan warga -> kumpulkan data akhir tahun",
      "Tentukan sanksi keterlambatan petugas loket -> rombak seluruh ruangan poli -> batasi kuota lansia harian -> baru petakan alur pelayanan",
      "Hapus tahapan skrining tekanan darah -> percepat penyerahan obat -> tutup pendaftaran pukul sembilan -> susun laporan kepuasan bulanan",
      "Bandingkan anggaran operasional antar-puskesmas -> beli sistem antrean mahal -> jalankan tanpa uji coba -> ukur jumlah kunjungan setahun"
    ],
    "correct": 0,
    "answerText": "Tetapkan batas lingkup poli lansia -> kumpulkan data datang/lama tunggu tiap meja -> petakan Input-Proses-Output -> temukan titik macet terlama",
    "explanation": "Jangan obati gejala (beli kursi tunggu doang!) tanpa memetakan alur *bottleneck*! Sering kali antrean meledak cuma gara-gara loket rekam medis masih manual atau semua pasien diminta datang jam 7 barengan.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 85,
    "text": "[Kasus] Di sebuah jurnal keperawatan 2025 (Kalkan & Karadag), pasien Penyakit Arteri Perifer (PAD) yang mendapat asuhan berbasis SCDNT Orem menunjukkan peningkatan jalan kaki terstruktur dan perawatan luka ekstremitas. Agar temuan riset tersebut sah secara desain Orem di klinik, indikator evaluasi utama yang harus dicatat adalah...",
    "options": [
      "Peningkatan ketergantungan pasien pada sistem wholly compensatory di klinik spesialis bedah vaskular selama periode pemantauan studi",
      "Penurunan seluruh tuntutan perawatan diri (demand) menjadi nol sehingga pasien PAD tidak perlu lagi memeriksa kondisi kulit kakinya harian",
      "Peningkatan skor ketakutan terhadap komplikasi amputasi sebagai pendorong utama kenaikan jarak tempuh berjalan kaki pasien setiap minggu",
      "Penghapusan kebutuhan dukungan keluarga dan faktor pengondisian dasar karena seluruh pasien PAD otomatis memiliki kapasitas mandiri setara",
      "Penurunan selisih Self-Care Deficit serta peningkatan skor Self-Care Agency dalam mengelola gejala nyeri dan perawatan kaki"
    ],
    "correct": 4,
    "answerText": "Penurunan selisih Self-Care Deficit serta peningkatan skor Self-Care Agency dalam mengelola gejala nyeri dan perawatan kaki",
    "explanation": "Evaluasi SCDNT punya fokus jernih: apakah defisit menyusut dan self-care agency meningkat yang tercermin dari perilaku nyata (jalan terstruktur & rawat kaki)?",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 86,
    "text": "Bila seorang perawat mengkaji **oksigenasi, nutrisi, eliminasi, pola tidur, dan keutuhan kulit** pada pasien baru pasca-stroke di ruang rawat, ia sebenarnya baru menyelesaikan sebagian dari...",
    "options": [
      "Langkah 1 Pengkajian Perilaku pada Mode Fisiologis-Fisik (belum menilai 3 mode psikososial lainnya maupun Langkah 2 Stimulus)",
      "Keseluruhan enam langkah proses keperawatan Roy secara lengkap karena lima kebutuhan dasar fisik sudah mewakili integritas seluruh sistem",
      "Langkah 2 Pengkajian Stimulus Fokal dan Kontekstual pada Mode Konsep Diri dan Mode Fungsi Peran pasien pasca-stroke di ruang rawat",
      "Langkah 6 Evaluasi akhir keberhasilan adaptasi karena stabilitas oksigenasi dan keutuhan kulit menjamin seluruh koping cognator efektif",
      "Pengkajian Mode Interdependensi dan Identitas Kelompok yang berfungsi mengukur kesiapan keluarga merawat pasien setelah pulang ke rumah"
    ],
    "correct": 0,
    "answerText": "Langkah 1 Pengkajian Perilaku pada Mode Fisiologis-Fisik (belum menilai 3 mode psikososial lainnya maupun Langkah 2 Stimulus)",
    "explanation": "Jangan berhenti di fisik aja! Lima item itu baru 5 kebutuhan dasar di **satu mode** (Fisiologis) pada **Langkah 1**. Perawat masih wajib mengkaji Konsep Diri, Fungsi Peran, Interdependensi, lalu masuk Langkah 2 (Stimulus).",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 87,
    "text": "[Kasus] Seorang manajer keperawatan ngecek catatan lembur staf, ternyata angka salah kasih obat melonjak di shift malam yang rasio perawat-pasiennya 1:18. Dari kacamata Neuman, langkah manajer mengubah rasio staf jadi 1:6 buat mencegah kejadian berulang di masa depan merupakan intervensi pada...",
    "options": [
      "Stressor intrapersonal murni akibat rendahnya ketelitian individu perawat malam sehingga solusinya cukup berupa pelatihan berhitung dosis",
      "Stressor interpersonal antarpasien di ruang rawat yang memicu gangguan komunikasi saat waktu pemberian obat malam hari berlangsung",
      "Reaksi pencegahan tersier organisasi karena insiden salah obat sudah terlanjur terjadi sehingga fokusnya semata pada rehabilitasi pasien",
      "Kegagalan garis pertahanan biologis perawat malam tanpa keterkaitan dengan kebijakan rasio penugasan maupun jadwal lembur manajemen RS",
      "Stressor ekstrapersonal organisasi untuk pencegahan primer insiden baru bagi perawat maupun pasien"
    ],
    "correct": 4,
    "answerText": "Stressor ekstrapersonal organisasi untuk pencegahan primer insiden baru bagi perawat maupun pasien",
    "explanation": "Neuman nggak berhenti di ranjang pasien; organisasi RS sendiri bisa dikaji sebagai sistem klien! Mengatur ulang rasio staf 1:6 itu intervensi struktural pada sumber ekstrapersonal supaya beban nggak jebol lagi.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 88,
    "text": "Bagaimana kontribusi teori keperawatan humanistik *Paterson & Zderad (1976)* terhadap konsep *Transcendence* pada matriks Kolcaba?",
    "options": [
      "Merumuskan tabel dosis obat analgesik bertingkat untuk mencapai fase Relief Fisik pada pasien pascaoperasi ortopedi dan bedah saraf",
      "Mengembangkan metode statistik pengukuran efisiensi anggaran rumah sakit yang menjadi landasan indikator Institutional Integrity Kolcaba",
      "Menetapkan standar desain arsitektur ventilasi dan pencahayaan ruang perawatan yang diadopsi menjadi konteks Lingkungan matriks Kolcaba",
      "Menekankan keperawatan adalah dialog eksistensial antarmanusia membantu pasien menemukan makna, pilihan bebas, & melampaui keterbatasan derita",
      "Menjelaskan hubungan refleks fisiologis antara pijat punggung terapeutik dengan penurunan kadar hormon kortisol darah pasien rawat inap"
    ],
    "correct": 3,
    "answerText": "Menekankan keperawatan adalah dialog eksistensial antarmanusia membantu pasien menemukan makna, pilihan bebas, & melampaui keterbatasan derita",
    "explanation": "Paterson & Zderad punya *Humanistic Nursing Theory*: lewat kehadiran tulus ('more-being') & dialog, pasien dibantu melampaui situasi sakitnya—konsep inilah yang dipinjam Kolcaba jadi kolom ke-3: Transcendence!",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 89,
    "text": "Mana contoh intervensi keperawatan yang PALING tepat meningkatkan *Perceived Benefits of Action* secara konkret tanpa memakai taktik menakut-nakuti?",
    "options": [
      "Menunjukkan foto komplikasi stroke berat setiap minggu agar pasien menyadari risiko kelumpuhan permanen bila malas berjalan kaki sore",
      "Membagikan daftar angka statistik kematian akibat hipertensi global tanpa mengaitkannya dengan pengalaman tubuh pasien sehari-hari",
      "Bantu pasien hipertensi rasakan langsung kaitan rutin jalan sore 2 minggu dengan tidur nyenyak, badan enteng, & tensi turun saat dicek bersama",
      "Mewajibkan pasien menyetor laporan harian langkah kaki kepada kepala puskesmas dengan ancaman pencabutan jadwal kontrol obat rutin",
      "Memberikan penjelasan biokimia mekanisme vasodilatasi pembuluh darah memakai istilah medis rumit agar pasien yakin akan teori olahraga"
    ],
    "correct": 2,
    "answerText": "Bantu pasien hipertensi rasakan langsung kaitan rutin jalan sore 2 minggu dengan tidur nyenyak, badan enteng, & tensi turun saat dicek bersama",
    "explanation": "Menghubungkan perilaku baru dengan *manfaat langsung yang kerasa cepat di hidup sehari-hari* (tidur nyenyak, badan enteng, tensi membaik) jauh lebih memotivasi daripada janji samar 30 tahun lagi!",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 90,
    "text": "Kenapa Peplau menyebut keperawatan sebagai perpaduan **Seni (*Art*) dan Ilmu (*Science*)** dalam asumsi teorinya?",
    "options": [
      "Ilmu hanya dimiliki oleh dokter dalam menetapkan diagnosis, sedangkan Seni merujuk pada kerapian tata rias seragam dan estetika ruang rawat",
      "Ilmu beri dasar kecemasan, psikodinamika & klinis teruji; Seni terwujud dalam intuisi, empati, ketepatan diam/bicara, & penggunaan diri kreatif",
      "Seni berarti perawat bebas mengabaikan prinsip ilmiah psikodinamika sepanjang komunikasi dengan pasien terasa hangat dan akrab secara spontan",
      "Ilmu mencakup seluruh percakapan verbal terstruktur, sedangkan Seni khusus merujuk pada keterampilan terapi melukis dan musik bagi pasien jiwa",
      "Keduanya merujuk pada hafalan daftar peran perawat Peplau tanpa memerlukan refleksi diri maupun kepekaan terhadap keunikan tiap pasien"
    ],
    "correct": 1,
    "answerText": "Ilmu beri dasar kecemasan, psikodinamika & klinis teruji; Seni terwujud dalam intuisi, empati, ketepatan diam/bicara, & penggunaan diri kreatif",
    "explanation": "Buku teks hafalan nggak pernah cukup di depan manusia yang menangis! Butuh *Science* (tahu mekanisme cemas & teknik komunikasi teruji) sekaligus *Art* (kepekaan manusiawi membaca momen detik itu secara hangat).",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 91,
    "text": "Dalam sistem kompleks adaptif, munculnya **Emergent Properties (sifat emergen)** berarti...",
    "options": [
      "Setiap masalah pada suatu unit rumah sakit selalu dapat diprediksi secara linier cukup dengan menjumlahkan skor kinerja masing-masing staf",
      "Aturan tertulis SOP pada tingkat direksi otomatis menghasilkan perilaku seragam di setiap bangsal tanpa dipengaruhi pola interaksi antarstaf",
      "Pola perilaku/mutu keseluruhan (budaya keselamatan hangat atau kepanikan unit) muncul dari cara elemen berinteraksi—tak terlihat dari 1 elemen saja",
      "Sifat emergen hanya muncul pada sistem tertutup mekanis seperti mesin pompa infus, bukan pada organisasi pelayanan kesehatan manusia",
      "Kualitas mutu sebuah bangsal semata ditentukan oleh kecanggihan teknologi alat monitor tanpa keterkaitan dengan komunikasi dokter-perawat"
    ],
    "correct": 2,
    "answerText": "Pola perilaku/mutu keseluruhan (budaya keselamatan hangat atau kepanikan unit) muncul dari cara elemen berinteraksi—tak terlihat dari 1 elemen saja",
    "explanation": "*Emergent behavior* itu ciri khas *Complex Adaptive System*: 'suasana bangsal yang aman dan saling bantu' atau 'budaya acuh tak acuh' lahir dari interaksi harian antarelemen, bukan sekadar tertulis di bingkai visi-misi dinding!",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 92,
    "text": "Saat mengkaji lima pandangan *person-as-agent* (person, agent, user of symbols, organism, object), kenapa aspek *user of symbols* dianggap krusial bagi perawat saat menjalankan metode *teaching*?",
    "options": [
      "Manusia merawat diri lewat bahasa, simbol budaya, & pemaknaan pesan, sehingga edukasi gagal jika simbol/bahasa perawat tak dipahami pasien",
      "Karena setiap pasien diwajibkan mampu membaca simbol kimia laboratorium klinis sebelum diperbolehkan pulang menjalani perawatan mandiri",
      "Karena aspek user of symbols hanya berlaku pada pasien tunarungu yang membutuhkan juru bahasa isyarat di poliklinik rumah sakit rujukan",
      "Karena dalam teori Orem, penggunaan poster visual bersimbol medis secara otomatis menggantikan kebutuhan dialog serta latihan keterampilan",
      "Karena manusia sebagai objek biologis tidak memaknai bahasa sehari-hari sehingga edukasi cukup menggunakan angka dosis obat yang singkat"
    ],
    "correct": 0,
    "answerText": "Manusia merawat diri lewat bahasa, simbol budaya, & pemaknaan pesan, sehingga edukasi gagal jika simbol/bahasa perawat tak dipahami pasien",
    "explanation": "Konsep *user of symbols* (di filosofi Orem) menjelaskan kenapa leaflet medis penuh jargon sering gagal: manusia bertindak berdasar makna kata & simbol! Itu nyambung sama ide kotak pil bergambar matahari/bulan.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 93,
    "text": "Apa maksud konsep *purposefulness of human existence* yang melekat pada pilar **Veritivity** di teori Sister Callista Roy?",
    "options": [
      "Seluruh perilaku adaptasi manusia murni bersifat refleks biologis acak terhadap rangsangan fisik tanpa arah nilai maupun kesadaran moral",
      "Manusia semata-mata bertindak untuk mengejar kepuasan materi jangka pendek sehingga kepedulian sosial tidak termasuk pilar filosofis Roy",
      "Tujuan hidup manusia ditentukan sepenuhnya secara pasif oleh tekanan lingkungan luar tanpa ruang bagi kreativitas maupun pilihan personal",
      "Pilar Veritivity hanya membahas struktur anatomi sistem saraf pusat tanpa menyangkut pencarian makna hidup maupun hubungan antarmanusia",
      "Keberadaan manusia punya arah tujuan bermakna yang menuntun pilihan adaptasi, kreativitas, & kepedulian sesama—bukan respons acak tanpa makna"
    ],
    "correct": 4,
    "answerText": "Keberadaan manusia punya arah tujuan bermakna yang menuntun pilihan adaptasi, kreativitas, & kepedulian sesama—bukan respons acak tanpa makna",
    "explanation": "Veritivity menegaskan keutuhan eksistensi manusia punya tujuan (purposefulness), kesatuan nilai bersama (common good), dan kreativitas—yang menjiwai bagaimana manusia memilih cara adaptasinya!",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 94,
    "text": "Di antara situasi berikut, manakah yang Paling Tepat disebut sebagai contoh *Lines of Resistance* dalam konteks psikososial (bukan cuma biologis)?",
    "options": [
      "Peningkatan jumlah sel darah putih leukosit dan reaksi demam tubuh saat terjadi infeksi bakteri akut pada saluran pernapasan bagian bawah",
      "Aktivasi mekanisme koping dalam diri dan dukungan ikatan keluarga saat seseorang terguncang baru terkena PHK",
      "Pemeliharaan pola tidur teratur tujuh jam sehari dan olahraga rutin sebelum muncul tekanan pekerjaan maupun masalah finansial keluarga",
      "Kebijakan pemerintah pusat mengenai perluasan cakupan jaminan sosial ketenagakerjaan bagi seluruh pekerja sektor industri manufaktur",
      "Kondisi struktur genetik dasar serta batas ambang suhu inti tubuh normal yang menjaga kelangsungan hidup biologis manusia setiap hari"
    ],
    "correct": 1,
    "answerText": "Aktivasi mekanisme koping dalam diri dan dukungan ikatan keluarga saat seseorang terguncang baru terkena PHK",
    "explanation": "Lines of Resistance nggak melulu leukosit atau antibodi! Dari dimensi psikologis-sosiokultural, mekanisme koping internal dan mobilisasi dukungan terdekat pas garis normal jebol karena krisis (PHK) itu juga garis perlawanan.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 95,
    "text": "Di antara situasi berikut, manakah contoh paling tepat dari *Transcendence* dalam konteks **Lingkungan** (bukan fisik)?",
    "options": [
      "Seorang pasien pascaoperasi melaporkan nyeri sayatan perutnya langsung hilang setelah menerima suntikan analgesik intravena di ruang pulih",
      "Seorang pasien lansia merasa lebih lega mengetahui jadwal fisioterapi paginya sudah disesuaikan dengan jam kunjungan keluarganya dari desa",
      "Seorang pasien rawat jalan meminta perawat mengecilkan suhu pendingin udara ruang tunggu karena ia merasa kedinginan menunggu panggilan",
      "Pasien pascaoperasi tetap tenang, tidur nyenyak, & beradaptasi damai meski dirawat beberapa hari di ICU terbuka penuh suara monitor & rutinitas",
      "Seorang pasien asma segera merasa lapang bernapas sesudah jendela kamar rawat dibuka dan nebulizer bronkodilator diberikan sesuai jadwal"
    ],
    "correct": 3,
    "answerText": "Pasien pascaoperasi tetap tenang, tidur nyenyak, & beradaptasi damai meski dirawat beberapa hari di ICU terbuka penuh suara monitor & rutinitas",
    "explanation": "Jarang disorot tapi penting di matriks 12 sel: pas lingkungan RS yang rumit (seperti bunyi monitor ICU atau ruang sempit) nggak bisa diubah total jadi sunyi sempurna, kemampuan pasien tetap tenang melampaui keterbatasan ruang itu adalah *Environmental Transcendence*!",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 96,
    "text": "[Kasus] Mbak Dina (28 tahun), pekerja kantoran, tahu betul manfaat olahraga (Benefits tinggi), suka suasananya saat ikut kelas zumba (Affect positif), dan temannya ngajak bareng (Interpersonal oke), TAPI tiap pulang kantor jam 19.30 dia harus langsung menjemput anak dari penitipan & menyiapkan makan malam suami. Variabel HPM yang paling menjelaskan kenapa Mbak Dina tetap absen zumba adalah...",
    "options": [
      "Rendahnya Perceived Benefits dan Activity-Related Affect sehingga Mbak Dina membutuhkan edukasi ulang mengenai bahaya kurang gerak bagi jantung",
      "Immediate Competing Preferences berdasar kendali tinggi karena Mbak Dina lebih suka menonton hiburan sore daripada mengikuti kelas zumba",
      "Kurangnya Interpersonal Influences negatif karena rekan kerjanya tidak mendukung aktivitas kebugaran sehingga ia kehilangan motivasi olahraga",
      "Hambatan biologis personal usia dua puluh delapan tahun yang secara fisiologis membatasi ketahanan tubuh berolahraga setelah jam kerja kantor",
      "Immediate Competing Demands (tanggung jawab asuh anak/keluarga mendesak sore) — solusi gerak mikro saat istirahat siang atau olahraga di rumah"
    ],
    "correct": 4,
    "answerText": "Immediate Competing Demands (tanggung jawab asuh anak/keluarga mendesak sore) — solusi gerak mikro saat istirahat siang atau olahraga di rumah",
    "explanation": "Kasus super realistis di praktik komunitas perkotaan! Blok 2-nya udah hijau semua, tapi nyangkut di Blok 3 (*Immediate Competing Demands* mengurus anak sepulang kerja). Solusinya jangan nyalahin niat—geser jadwal/format geraknya!",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 97,
    "text": "Di antara jenis pertanyaan berikut, manakah contoh **pertanyaan terbuka (*open-ended question*)** yang efektif mendorong eksplorasi di fase Identifikasi–Eksploitasi?",
    "options": [
      "Apakah Bapak sudah memahami seluruh aturan minum obat yang saya jelaskan tadi sebelum jadwal kepulangan minggu depan?",
      "Bapak tidak perlu takut pulang ke rumah minggu depan karena luka operasinya sudah sangat bagus, iya kan Pak?",
      "Hal apa yang paling membuat Bapak merasa cemas ketika memikirkan kepulangan ke rumah minggu depan?",
      "Berapa kali sehari Bapak rencananya akan meminum tablet penurun tekanan darah setelah kembali ke rumah nanti?",
      "Apakah istri Bapak bersedia datang menjemput pada hari Selasa pagi pukul sembilan tepat di loket administrasi?"
    ],
    "correct": 2,
    "answerText": "Hal apa yang paling membuat Bapak merasa cemas ketika memikirkan kepulangan ke rumah minggu depan?",
    "explanation": "Bandingkan: pertanyaan tertutup ('ya/tidak/sudah/belum') atau 'kenapa nggak nurut?!' (terkesan menghakimi!) menutup pembicaraan, sedangkan 'Hal apa yang paling membuat cemas...' membuka pintu cerita pasien!",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 98,
    "text": "Kenapa budaya **Blaming (mencari satu kambing hitam)** saat terjadi kesalahan medis justru bikin sistem keselamatan rumah sakit makin rapuh di masa depan?",
    "options": [
      "Karena budaya blaming memperlambat proses penerbitan surat peringatan administratif sehingga staf kurang disiplin mengikuti standar kerja",
      "Orang jadi takut melapor insiden/near-miss sehingga aliran Negative Feedback terputus & kondisi laten sistem tetap hidup menunggu korban baru",
      "Karena dalam teori sistem terbuka, kesalahan medis di rumah sakit selalu merupakan kejadian acak yang tidak pernah dapat dicegah perbaikan sistem",
      "Karena mencari kambing hitam melanggar batas wewenang direktur medis dan hanya boleh dilakukan oleh organisasi profesi tingkat nasional",
      "Karena budaya blaming memicu Positive Feedback sehat yang membuat angka pelaporan insiden keselamatan meningkat terlalu banyak tiap bulan"
    ],
    "correct": 1,
    "answerText": "Orang jadi takut melapor insiden/near-miss sehingga aliran Negative Feedback terputus & kondisi laten sistem tetap hidup menunggu korban baru",
    "explanation": "Kalau tiap ada salah dikit langsung dimaki/dipecat, orang bakal nyembunyiin error! Padahal laporan *near-miss* itu emas berharga buat *Negative Feedback* sistem sebelum insiden beneran jatuhin korban jiwa.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 99,
    "text": "[Kasus] Dua pasien sama-sama pasca-operasi laparotomi hari ke-3. Pasien X (27 th, atletis, didampingi suami) sudah jalan di koridor dan latihan batuk efektif. Pasien Y (68 th, tinggal sendiri, cemas takut jahitan lepas) terus berbaring kaku dan menahan nyeri. Mengapa *Therapeutic Self-Care Demand* dan sistem bantuan mereka berbeda meski diagnosis bedahnya identik?",
    "options": [
      "Kedua pasien wajib mendapatkan sistem Supportive-Educative identik karena jenis prosedur bedah laparotomi dan hari rawatnya sama persis",
      "Pasien Y seharusnya langsung dialihkan ke Wholly Compensatory total karena usia lanjut otomatis menghilangkan seluruh self-care agency",
      "Perbedaan kemampuan keduanya semata menunjukkan kesalahan teknik pembedahan tanpa keterkaitan dengan sepuluh Basic Conditioning Factors",
      "Basic Conditioning Factors (usia, psikologis, keluarga) beda -> Pasien X cukup Supportive-Educative; Pasien Y butuh Partly Compensatory + psikologis",
      "Pasien X sebaiknya tetap dibantu berpindah oleh perawat agar tidak menimbulkan rasa iri maupun ketidakadilan layanan bagi Pasien Y di kamar"
    ],
    "correct": 3,
    "answerText": "Basic Conditioning Factors (usia, psikologis, keluarga) beda -> Pasien X cukup Supportive-Educative; Pasien Y butuh Partly Compensatory + psikologis",
    "explanation": "Diagnosis medis boleh sama persis (laparotomi hari ke-3), tapi BCF dan kondisi emosional berbeda total! Perawat Orem selalu menilai agency aktual tiap individu, bukan memukul rata resep diagnosis.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 100,
    "text": "[Kasus] Sekelompok kader kesehatan desa berhasil menurunkan angka stunting 18% dalam setahun lewat program dapur gizi balita bergilir yang murah. Namun setelah kader koordinator utamanya pindah kerja ke kota, program langsung bubar dalam dua bulan karena kader lain nggak tahu alur keuangan dan pembagian belanja. Dilihat lewat subsistem koping kelompok RAM, bagian apa yang sebenarnya rapuh sejak awal?",
    "options": [
      "Subsistem Stabilizer kelompok lemah karena tak ada struktur standar, catat peran jelas, & regenerasi guna pertahankan inovasi yang berjalan",
      "Subsistem Innovator kelompok gagal sejak awal karena program dapur gizi balita bergilir terbukti tidak mampu menurunkan angka stunting desa",
      "Kegagalan program semata disebabkan faktor eksternal penurunan anggaran puskesmas tanpa keterkaitan dengan sistem regenerasi kader desa",
      "Kelompok kader tersebut terlalu banyak menyusun aturan tertulis baku sehingga inovasi dapur gizi kehilangan fleksibilitas di tahun kedua",
      "Program masyarakat desa pada dasarnya bersifat sementara sehingga tidak mungkin dipertahankan lewat penataan struktur peran dan regenerasi"
    ],
    "correct": 0,
    "answerText": "Subsistem Stabilizer kelompok lemah karena tak ada struktur standar, catat peran jelas, & regenerasi guna pertahankan inovasi yang berjalan",
    "explanation": "Super relevan buat kepemimpinan komunitas! Inovasinya (Innovator) mantap, tapi sistem penjaga struktur harian, SOP, & regenerasinya (Stabilizer) bolong. Akibatnya pas tokoh kunci pergi, kelompok langsung kolaps.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 101,
    "text": "Kenapa di soal-soal aplikasi agronursing Neuman, edukasi 'cara aman simpan pestisida jauh dari dapur' selalu ditekankan?",
    "options": [
      "Mengobati gejala keracunan pestisida akut yang sudah menembus garis pertahanan normal keluarga tani di instalasi gawat darurat",
      "Menurunkan potensi paparan stressor ekstrapersonal-kimiawi sebelum masuk ke sistem keluarga tani (pencegahan primer)",
      "Memulihkan fungsi saraf perifer petani pascakeracunan berat melalui program fisioterapi jangka panjang (pencegahan tersier)",
      "Mengaktifkan Lines of Resistance biologis tubuh anak petani agar kebal terhadap paparan residu kimiawi bahan pertanian",
      "Menilai tingkat keberhasilan rekonstitusi keluarga petani sesudah terjadi keracunan massal di ruang dapur rumah tangga"
    ],
    "correct": 1,
    "answerText": "Menurunkan potensi paparan stressor ekstrapersonal-kimiawi sebelum masuk ke sistem keluarga tani (pencegahan primer)",
    "explanation": "Simpan pestisida terpisah dari bahan pangan keluarga itu intervensi pencegahan primer yang cerdas: dia memutus jalur stressor kimiawi sebelum sempat nyentuh anggota rumah tangga.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 102,
    "text": "Apa sih alasan paling logis kenapa perawat di ruang anak pakai boneka atau gambar ekspresi wajah (*Comfort Scale* visual) saat menerapkan model Kolcaba?",
    "options": [
      "Karena anak usia sekolah secara hukum tidak diperbolehkan menjawab pertanyaan lisan mengenai lokasi nyeri yang mereka rasakan",
      "Untuk mempercepat durasi pencatatan rekam medis ruang rawat anak sehingga perawat tidak perlu berdialog dengan orang tua pasien",
      "Karena boneka dan gambar wajah berfungsi menggantikan sepenuhnya pemberian obat analgesik fisik pada pasien pediatrik akut",
      "Sesuaikan pengkajian kenyamanan dengan tahap perkembangan kognitif anak agar keluhan fisik & ketakutan batin terungkap akurat",
      "Karena teori Kolcaba hanya mengizinkan penggunaan kuesioner teks panjang pada pasien lansia dan melarang wawancara pada anak"
    ],
    "correct": 3,
    "answerText": "Sesuaikan pengkajian kenyamanan dengan tahap perkembangan kognitif anak agar keluhan fisik & ketakutan batin terungkap akurat",
    "explanation": "Anak kecil nggak bisa baca GCQ 48 kalimat! Pakai visual/boneka plus observasi perilaku tetap menjaga prinsip asesmen kenyamanan holistik Kolcaba sesuai usia anak.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 103,
    "text": "Kenapa di dalam kerangka HPM tidak ada kolom khusus untuk *'Gejala Penyakit Akut dan Terapi Bedah Darurat'*?",
    "options": [
      "HPM fokus spesifik pada perilaku promosi kesehatan proaktif rentang sehat-sejahtera; gawat darurat lebih tepat model klinis/sistem lain",
      "Karena Nola Pender berpandangan bahwa kegawatdaruratan bedah akut tidak memerlukan intervensi keperawatan maupun koordinasi medis",
      "Karena gejala penyakit akut sudah tercakup seluruhnya di dalam variabel Immediate Competing Preferences pada kolom terakhir HPM",
      "Karena penderita penyakit akut dilarang menerima edukasi gaya hidup sehat sebelum menyelesaikan rehabilitasi minimal dua tahun",
      "Karena teori promosi kesehatan Pender disusun khusus untuk program olahraga sekolah tanpa keterkaitan dengan pelayanan fasilitas kesehatan"
    ],
    "correct": 0,
    "answerText": "HPM fokus spesifik pada perilaku promosi kesehatan proaktif rentang sehat-sejahtera; gawat darurat lebih tepat model klinis/sistem lain",
    "explanation": "Setiap teori punya fokus dan batas cakupan (*scope*)! Itu sebabnya mahasiswa FTK belajar berbagai pakar: nggak ada satu teori yang memaksa diri jadi palugada—HPM jagonya di perilaku promosi kesehatan!",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 104,
    "text": "Bagaimana cara perawat memfasilitasi **Fase Resolusi** secara bertahap sejak jauh-jauh hari supaya pasien rawat inap lama nggak kaget mendadak di hari kepulangan?",
    "options": [
      "Menyampaikan kabar pemulangan secara mendadak pada pagi hari kepulangan agar pasien tidak sempat merasa cemas memikirkan perpisahan",
      "Memberikan nomor ponsel pribadi kepada pasien di hari kepulangan supaya hubungan konseling emosional dapat berlanjut tanpa batas waktu",
      "Menghindari pembicaraan tentang perasaan sedih jelang pulang agar suasana bangsal tetap ceria hingga keluarga datang menjemput pasien",
      "Menghentikan pertemuan dengan pasien secara sepihak tiga hari sebelum pulang tanpa menyusun rencana tindak lanjut ke poliklinik lanjutan",
      "Kontrak waktu jelas sejak Orientasi; tengah Eksploitasi latih mandiri, ingat sisa hari, bahas rasa pisah, & susun rencana pulang keluarga"
    ],
    "correct": 4,
    "answerText": "Kontrak waktu jelas sejak Orientasi; tengah Eksploitasi latih mandiri, ingat sisa hari, bahas rasa pisah, & susun rencana pulang keluarga",
    "explanation": "Terminasi yang sehat itu udah disiapin sejak hari pertama lewat kontrak batas waktu, bukan kejutan dadakan! Pasien dilatih pegang kendali sendiri pelan-pelan sampai siap dilepas dengan rencana *follow-up* jelas.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 105,
    "text": "Apa sih bedanya **Sistem sebagai Metode (*Systems Approach*)** dalam menyelesaikan masalah klinis dibanding metode terpotong-potong (*fragmented/silo*)?",
    "options": [
      "Systems Approach hanya fokus menyelesaikan keluhan di satu meja loket, sedangkan metode silo melibatkan seluruh lintas unit rumah sakit",
      "Keduanya menghasilkan solusi identik di ruang rawat, hanya berbeda pada pemakaian istilah bahasa Inggris dalam laporan akreditasi mutu",
      "Systems Approach telusuri sebab-akibat antarbagian, feedback, & dampak lintas unit; silo cuma padamkan api 1 meja & lempar masalah ke unit lain",
      "Metode silo lebih direkomendasikan pada masalah klinis kompleks karena setiap unit dapat mengambil keputusan cepat tanpa koordinasi lintas unit",
      "Systems Approach menunda seluruh tindakan perbaikan lapangan sampai seluruh masalah organisasi di tingkat kementerian tuntas seratus persen"
    ],
    "correct": 2,
    "answerText": "Systems Approach telusuri sebab-akibat antarbagian, feedback, & dampak lintas unit; silo cuma padamkan api 1 meja & lempar masalah ke unit lain",
    "explanation": "Contoh klasik *silo mentality*: UGD ngejar waktu cepat dorong pasien ke bangsal tanpa operan lengkap (UGD 'bagus' angkanya), eh bangsal yang kelabakan bingung dosis obatnya! Pendekatan sistem melihat hasil akhir keseluruhan perjalanan pasien.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 106,
    "text": "Mana di antara 5 asumsi utama teori Orem yang secara langsung mendasari pentingnya konsep *Teaching* dan budaya dalam perawatan diri?",
    "options": [
      "Setiap manusia dewasa secara otomatis memiliki kemampuan merawat diri sempurna sejak lahir tanpa perlu belajar dari lingkungan sosial",
      "Perawatan diri semata-mata bergantung pada kecanggihan peralatan medis rumah sakit tanpa keterkaitan dengan kebiasaan budaya keluarga",
      "Kebutuhan perawatan diri manusia hanya muncul saat terjadi cedera fisik berat sehingga edukasi budaya tidak relevan di masa sehat",
      "Kemampuan merawat diri & tanggungan terus dikembangkan dan dikomunikasikan lewat hubungan antarmanusia & warisan pengalaman budaya",
      "Aspek pengajaran dalam keperawatan hanya berlaku bagi pasien yang sedang mengalami koma melalui sistem wholly compensatory penuh"
    ],
    "correct": 3,
    "answerText": "Kemampuan merawat diri & tanggungan terus dikembangkan dan dikomunikasikan lewat hubungan antarmanusia & warisan pengalaman budaya",
    "explanation": "Asumsi Orem menegaskan bahwa cara manusia mengenal dan memenuhi self-care dipelajari secara sosial dan diturunkan lewat komunikasi budaya—makanya peran keluarga, simbol bahasa, dan pengajaran sangat vital.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 107,
    "text": "Dalam riwayat hidup Callista Roy, bagaimana latar belakang keluarganya yang besar (anak tertua dari 14 bersaudara dengan ibu seorang *licensed vocational nurse*) ikut memengaruhi kepribadian serta konsep teorinya?",
    "options": [
      "Mendorongnya menolak keterlibatan anggota keluarga dalam asuhan pasien karena lingkungan rumah tangga dianggap terlalu rumit dikaji",
      "Tumbuhkan kepekaan dini tanggung jawab peran, dinamika saling bergantung keluarga (interdependensi), & teladan pengabdian layani sesama",
      "Memfokuskan seluruh teori Roy semata pada penataan arsitektur bangunan ruang rawat inap anak tanpa menyentuh konsep diri individu",
      "Membuatnya membatasi penerapan Roy Adaptation Model khusus pada layanan kebidanan desa dan bukan pada fasilitas rumah sakit umum",
      "Mengarahkan pemikirannya untuk menganggap peran keluarga sebagai stimulus negatif yang harus dijauhkan dari pasien selama dirawat"
    ],
    "correct": 1,
    "answerText": "Tumbuhkan kepekaan dini tanggung jawab peran, dinamika saling bergantung keluarga (interdependensi), & teladan pengabdian layani sesama",
    "explanation": "Slide biografi TM 10 ngasih detail hangat: tumbuh sebagai anak pertama dari 14 bersaudara (7 putra, 7 putri) bareng ibu perawat LVN menanamkan kepekaan mendalam pada nilai peran, empati, dan saling dukung (interdependensi).",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 108,
    "text": "Dalam proses keperawatan format Neuman yang disusun dalam tiga langkah besar (*Nursing Diagnosis, Nursing Goals, Nursing Outcomes*), keputusan memilih antara pencegahan primer, sekunder, atau tersier dicocokkan langsung pada langkah...",
    "options": [
      "Nursing Diagnosis semata karena penentuan jenis pencegahan dilakukan otomatis sebelum perawat mengkaji lima variabel sistem klien",
      "Basic Structure Core karena seluruh pilihan moda pencegahan primer hingga tersier ditentukan oleh faktor genetik bawaan pasien saja",
      "Nursing Goals (perencanaan tujuan stabilitas sistem & penentuan moda pencegahan) menuju Nursing Outcomes",
      "Reconstitution akhir karena moda pencegahan baru dipilih setelah seluruh proses pemulihan klien di rumah sakit selesai dilaksanakan",
      "Flexible Line Assessment karena ketiga langkah besar proses keperawatan Neuman tidak memuat tahap penetapan tujuan maupun moda intervensi"
    ],
    "correct": 2,
    "answerText": "Nursing Goals (perencanaan tujuan stabilitas sistem & penentuan moda pencegahan) menuju Nursing Outcomes",
    "explanation": "Neuman menyederhanakan proses keperawatan jadi 3 blok besar: Diagnosis (peta varians dari garis normal & 5 variabel + persepsi klien), Goals (target stabilitas + pilih modalitas primer/sekunder/tersier), dan Outcomes (evaluasi reconstitution).",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 109,
    "text": "Jika sebuah rumah sakit menargetkan skor kepuasan pasien tinggi, tapi manajemen menekan perawat bekerja dengan rasio 1:15 tanpa dukungan ruang istirahat atau protokol kerja aman, konsep Kolcaba mana yang sebenarnya runtuh di tingkat sistem?",
    "options": [
      "Institutional Integrity (praktik dan kebijakan terbaik yang menopang pasien maupun perawat secara berkelanjutan)",
      "Relief Fisik sesaat (hilangnya keluhan nyeri akut pasien segera setelah menerima dosis analgesik intravena di ruang bedah)",
      "Transcendence Individu (kemampuan pribadi seorang pasien melampaui penderitaan penyakit kronisnya melalui dukungan doa spiritual)",
      "Technical Comfort Measures (ketepatan teknis pemasangan jalur infus, pemantauan tanda vital, dan pengaturan posisi tidur pasien)",
      "Health-Seeking Behavior Internal (peningkatan laju penyembuhan luka bedah tanpa keterkaitan dengan kebijakan beban kerja staf RS)"
    ],
    "correct": 0,
    "answerText": "Institutional Integrity (praktik dan kebijakan terbaik yang menopang pasien maupun perawat secara berkelanjutan)",
    "explanation": "Institutional Integrity itu harus etis, sustainable, & adil buat dua belah pihak (pasien & tenaga kesehatan). Kalau pasien dibikin senang sesaat dengan memeras habis perawat, integritas institusinya pasti rapuh dan akhirnya kualitas asuhan ikut roboh.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 110,
    "text": "Bagaimana peran *Role Modeling dari Perawat* sendiri dalam dimensi Interpersonal Influences HPM?",
    "options": [
      "Perilaku sehat pribadi perawat tidak berpengaruh sama sekali terhadap penerimaan pasien selama brosur edukasi tercetak jelas dan rapi",
      "Perawat cukup menyampaikan ceramah gaya hidup sehat secara otoritatif meski ia sendiri merokok di depan pintu poliklinik puskesmas",
      "Role modeling perawat hanya masuk ke kategori Biological Personal Factors sehingga tidak memengaruhi Interpersonal Influences klien",
      "Keteladanan perawat dilarang ditunjukkan dalam wawancara HPM karena dapat mengganggu objektivitas pengukuran Perceived Barriers klien",
      "Sikap, cara hidup sehat autentik, empati, & keteladanan nyata perawat perkuat kredibilitas pesan promosi kesehatan di mata pasien/komunitas"
    ],
    "correct": 4,
    "answerText": "Sikap, cara hidup sehat autentik, empati, & keteladanan nyata perawat perkuat kredibilitas pesan promosi kesehatan di mata pasien/komunitas",
    "explanation": "Salah satu asumsi Pender menegaskan tenaga kesehatan bagian dari lingkungan interpersonal klien. Ketika perawat hadir tulus, mempraktikkan hidup seimbang, & penuh respek, ajakan berubah jadi jauh lebih dipercaya!",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 111,
    "text": "[Kasus] Seorang pasien muda yang baru mengalami kecelakaan lalu lintas mengalami tingkat **kecemasan panik** (bingung, napas cepat, tak bisa menangkap kalimat panjang, tangan gemetar). Mengacu pada manajemen tingkat kecemasan Peplau, intervensi paling prioritas di menit awal adalah...",
    "options": [
      "Hadir tenang dekatnya, pakai kalimat pendek, suara lembut tegas, pandu napas perlahan & kurangi bising turunkan panik ke sedang dulu",
      "Langsung menjelaskan rinci jadwal operasi tulang dan seluruh prosedur asuransi rumah sakit agar pasien merasa mendapat informasi lengkap",
      "Membiarkan pasien sendirian di ruang IGD yang bising selama setengah jam sampai napas cepat dan kebingungannya mereda dengan sendirinya",
      "Menaikkan volume suara agar pasien yang sedang panik memperhatikan instruksi panjang perawat dengan lebih fokus di tengah keramaian",
      "Langsung memberikan buku panduan latihan fisioterapi pascakecelakaan supaya pasien segera beralih dari fase Orientasi ke fase Resolusi"
    ],
    "correct": 0,
    "answerText": "Hadir tenang dekatnya, pakai kalimat pendek, suara lembut tegas, pandu napas perlahan & kurangi bising turunkan panik ke sedang dulu",
    "explanation": "Pada level kecemasan *berat/panik*, lapang persepsi pasien menyempit drastis—dia nggak bakal bisa nyerna ceramah panjang! Turunkan dulu ke level ringan/sedang lewat kehadiran tenang, kalimat super pendek, & pengaturan napas.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 112,
    "text": "[Kasus] Di sebuah desa agraris, kasus dermatitis kontak akibat pestisida sering berulang tiap musim tanam. Perawat puskesmas tidak cuma bagi salep di poli (Output), tapi menggerakkan kolaborasi dengan penyuluh pertanian, toko tani penyedia APD terjangkau, kelompok tani, dan perangkat desa. Ini mencerminkan...",
    "options": [
      "Pendekatan sistem tertutup klinik yang memusatkan seluruh intervensi pada pengobatan salep topikal di poliklinik setiap minggu",
      "Kegagalan peran perawat puskesmas karena melibatkan toko pertanian dan kelompok tani berada di luar batas wewenang kesehatan masyarakat",
      "Fokus tunggal pada indikator Output jumlah tabung salep yang dibagikan tanpa menargetkan penurunan kekambuhan dermatitis jangka panjang",
      "Penerapan pencegahan tersier murni di rumah sakit rujukan tanpa menyentuh penyebab hulu paparan pestisida pada musim tanam desa",
      "Pendekatan sistem terbuka lintas sektor (lintas subsistem komunitas) sentuh hulu masalah & perkuat Output jadi Outcome kesehatan jangka panjang"
    ],
    "correct": 4,
    "answerText": "Pendekatan sistem terbuka lintas sektor (lintas subsistem komunitas) sentuh hulu masalah & perkuat Output jadi Outcome kesehatan jangka panjang",
    "explanation": "Keren banget! Kasus kesehatan kerja petani punya akar lintas sektor; ngerangkul penyuluh tani, koperasi APD, & desa adalah jurus jitu pendekatan sistem buat ngubah kondisi dari akarnya.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 113,
    "text": "[Kasus] Dalam skenario pelatihan perawat UGD, seorang perawat melakukan pengkajian cepat, memutuskan pemasangan oksigen & kateter saat pasien syok hipovolemik, mengeksekusi tindakan stabilisasi, lalu mengoordinasikan rujukan ke ICU agar data berlanjut. Urutan keempat aktivitas klinis tersebut menurut PPT Orem adalah...",
    "options": [
      "Manajemen Kasus → Operasi Preskriptif → Operasi Diagnostik → Operasi Regulatori/Penanganan",
      "Operasi Preskriptif → Operasi Diagnostik → Manajemen Kasus → Operasi Regulatori/Penanganan",
      "Operasi Regulatori/Penanganan → Operasi Diagnostik → Operasi Preskriptif → Manajemen Kasus",
      "Operasi Diagnostik → Preskriptif → Regulatori/Penanganan → Manajemen Kasus",
      "Operasi Diagnostik → Operasi Regulatori/Penanganan → Manajemen Kasus → Operasi Preskriptif"
    ],
    "correct": 3,
    "answerText": "Operasi Diagnostik → Preskriptif → Regulatori/Penanganan → Manajemen Kasus",
    "explanation": "Cek kata kuncinya: mengkaji cepat (Diagnostik), memutuskan rencana tindakan/sistem (Preskriptif), mengeksekusi oksigen/kateter (Regulatori), koordinasi lanjut ke ICU (Manajemen Kasus). Semua tepat di 4 Clinical Operations Orem!",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 114,
    "text": "[Kasus] Seorang remaja 17 tahun dengan skoliois berat harus memakai *brace* (penyangga punggung) 18 jam sehari. Di depan perawat dia bilang mengerti fungsinya supaya tulang tidak makin bengkok, tapi di sekolah dia selalu melepaskan *brace*-nya dan menyembunyikannya di tas karena malu dibilang 'robot' oleh teman sekelasnya. Jika menyusun intervensi RAM, mana stimulus yang paling strategis dimanipulasi?",
    "options": [
      "Hanya mengulang ceramah anatomi tulang belakang dengan suara lebih tegas karena remaja tersebut dianggap belum memahami risiko skoliosis",
      "Menyuruh remaja tersebut berhenti bersekolah sementara selama dua tahun agar ia tidak perlu bertemu teman yang mengejek penyangga punggung",
      "Stimulus kontekstual sosial sekolah (libatkan sahabat/guru BK bangun dukungan sebaya + pakaian longgar nyaman) & perkuat cognator citra diri",
      "Mengganti jadwal pemakaian brace menjadi dua jam saja per hari tanpa konsultasi dokter ortopedi demi mengurangi rasa malu di ruang kelas",
      "Menganggap penolakan memakai brace di sekolah sebagai perilaku adaptif mode fungsi peran yang tidak memerlukan penyesuaian stimulus sosial"
    ],
    "correct": 2,
    "answerText": "Stimulus kontekstual sosial sekolah (libatkan sahabat/guru BK bangun dukungan sebaya + pakaian longgar nyaman) & perkuat cognator citra diri",
    "explanation": "Kalau cuma dimarahi atau dikunci paksa, *brace* tetep dilepas sembunyi-sembunyi. Fokusin intervensi ke stimulus kontekstual (teman sebaya & gaya busana) plus penguatan cognator penerimaan diri (konsep diri).",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 115,
    "text": "[Kasus] Mbak Rina, ibu menyusui dengan bayinya yang alergi protein susu sapi, sering nyalahin diri sendiri dan stres berat tiap bayinya ruam merah, apalagi mertuanya terus nyindir kualitas ASI-nya. Jika perawat menyusun asuhan Neuman, intervensi paling komprehensif mencakup...",
    "options": [
      "Hanya memberi salep ruam bayi karena rasa bersalah ibu dan komentar mertua bukan merupakan variabel klien dalam Neuman Systems Model",
      "Edukasi diet eliminasi ibu & tangani ruam (fisiologis/sekunder) + kuatkan koping rasa bersalah (psikologis) + mediasi mertua (interpersonal)",
      "Meminta Mbak Rina menghentikan ASI eksklusif segera tanpa edukasi diet eliminasi agar perdebatan dengan mertua di rumah cepat selesai",
      "Menyarankan Mbak Rina memutus komunikasi dengan mertuanya secara permanen guna menghilangkan stressor ekstrapersonal di lingkungan rumah",
      "Fokuskan intervensi pada pencegahan primer semata meskipun ruam alergi bayi dan stres berat ibu sudah menembus garis pertahanan normal"
    ],
    "correct": 1,
    "answerText": "Edukasi diet eliminasi ibu & tangani ruam (fisiologis/sekunder) + kuatkan koping rasa bersalah (psikologis) + mediasi mertua (interpersonal)",
    "explanation": "Di sini tiga lapisan stressor & multi-variabel bertumpuk: alergi fisik di bayi (fisio), rasa bersalah ibu (intrapersonal/psiko), plus sindiran mertua (interpersonal/sosiokultural). Perawat Neuman harus ngeberesin ketiga titik itu barengan!",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 116,
    "text": "[Kasus] Bu Yanti (44 tahun) cemas berat menunggu hasil biopsi payudara sambil terus mengecek ponsel. Perawat memindahkan beliau ke sudut tunggu yang lebih tenang (Lingkungan), menggenggam tangannya sebentar sambil validasi perasaannya (Comfort Food for the Soul), dan menjelaskan alur waktu keluarnya hasil lab secara realistis (Coaching). Dampak paling diharapkan menurut urutan kerangka Kolcaba adalah...",
    "options": [
      "Pasien baru mencapai tahap Relief Fisik semata tanpa perubahan kesiapan psikospiritual maupun kemampuan berkomunikasi dengan dokter",
      "Tindakan memindahkan ke sudut tenang melanggar standar Technical Comfort karena hasil biopsi belum dibacakan oleh dokter spesialis",
      "Enhanced Comfort tercapai sehingga Bu Yanti mampu berpikir jernih menyiapkan rencana langkah konsultasi berikutnya bersama dokter (HSB)",
      "Kenyamanan Bu Yanti belum terwujud sama sekali karena rasa cemas menunggu hasil biopsi hanya dapat hilang sesudah hasil keluar normal",
      "Intervensi tersebut semata meningkatkan Institutional Integrity rumah sakit tanpa memengaruhi kejelasan berpikir maupun perilaku sehat pasien"
    ],
    "correct": 2,
    "answerText": "Enhanced Comfort tercapai sehingga Bu Yanti mampu berpikir jernih menyiapkan rencana langkah konsultasi berikutnya bersama dokter (HSB)",
    "explanation": "Kombinasi tiga intervensi Kolcaba (atur lingkungan tenang + sentuhan tulus + coaching jujur) menurunkan panik -> Enhanced Comfort -> pasien lebih jernih & siap mengambil langkah medis rasional (HSB)!",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 117,
    "text": "[Kasus] Dalam kampanye 'Sekolah Bebas Minuman Berpemanis Berlebih', perawat komunitas mengusulkan dua aksi sekaligus: (A) mengganti isi mesin penjual minuman di kantin dari soda manis ke air mineral & susu tanpa gula; (B) mengadakan tantangan foto kreasi infused water berhadiah antar-kelas. Dalam HPM, aksi (A) dan (B) masing-masing memperkuat...",
    "options": [
      "A = tata ulang Situational Influences & tekan Competing Preferences; B = naikkan Activity-Related Affect positif & Interpersonal Influences",
      "A = naikkan Perceived Threat penyakit; B = hilangkan seluruh kebutuhan aktivitas fisik siswa melalui kebijakan kantin tunggal di sekolah",
      "A = ubah Personal Biological Factors siswa; B = tingkatkan Immediate Competing Demands tugas sekolah agar siswa lupa membeli minuman manis",
      "Keduanya hanya menyasar peningkatan pengetahuan kognitif satu arah tanpa memodifikasi lingkungan kantin maupun pengaruh teman sebaya",
      "A = turunkan Perceived Benefits air putih; B = tingkatkan Perceived Barriers membawa botol minum pribadi dari rumah ke lingkungan sekolah"
    ],
    "correct": 0,
    "answerText": "A = tata ulang Situational Influences & tekan Competing Preferences; B = naikkan Activity-Related Affect positif & Interpersonal Influences",
    "explanation": "Kombinasi kebijakan kantin (Situational/mengurangi akses junk drink) + tantangan kreatif sebaya (Affect positif & norma teman) itu textbook example intervensi HPM multi-level!",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 118,
    "text": "Dalam peran **Surrogate**, apa kesalahan paling berisiko jika seorang perawat justru *menikmati* atau membiarkan pasien terus menganggapnya sebagai anak/ibu/pasangan pengganti tanpa klarifikasi?",
    "options": [
      "Mempercepat tercapainya kemandirian pasien di fase Resolusi karena ikatan emosional layaknya keluarga inti membuat pasien selalu patuh",
      "Mempermudah evaluasi klinis objektif sebab pasien bersedia menceritakan rahasia pribadinya di luar konteks masalah kesehatan ruangan",
      "Merupakan tujuan akhir ideal peran Surrogate menurut Peplau agar pasien menemukan figur pengganti orang tua permanen pada diri perawat",
      "Tidak menimbulkan dampak psikologis apa pun asalkan perawat tetap menjalankan jadwal pemberian obat sesuai instruksi dokter ruangan",
      "Terbentuk ketergantungan emosional tak sehat hambat otonomi, kaburkan batas profesional, & picu krisis menyakitkan saat fase Resolusi"
    ],
    "correct": 4,
    "answerText": "Terbentuk ketergantungan emosional tak sehat hambat otonomi, kaburkan batas profesional, & picu krisis menyakitkan saat fase Resolusi",
    "explanation": "Kadang perawat muda tersanjung dipanggil 'kamu kayak anakku sendiri, cuma kamu yang ngertiin Ibu'. Kalau dibiarkan tanpa batas jelas, pasien nggak belajar mandiri dan bakal hancur perasaannya pas perawat pindah dinas atau pasien pulang!",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 119,
    "text": "Dalam skema Input–Proses–Output, di manakah posisi **budaya saling menghargai dan komunikasi tim SBAR (Situation–Background–Assessment–Recommendation)** saat timbang terima pasien?",
    "options": [
      "Komponen Input pasif karena komunikasi timbang terima merupakan sumber daya fisik ruangan sebelum layanan keperawatan dilaksanakan",
      "Bagian penting komponen Proses/Throughput (transformasi koordinasi klinis) yang menentukan akurasi keselamatan Output maupun Outcome",
      "Komponen Output akhir administratif yang semata-mata berguna untuk melengkapi berkas akreditasi tahunan tanpa dampak keselamatan pasien",
      "Komponen Suprasistem eksternal di luar rumah sakit yang sepenuhnya diatur oleh kementerian kesehatan tanpa peran staf ruang rawat inap",
      "Wujud Konkret peralatan medis ruangan karena format SBAR dicetak di atas kertas papan tulis atau layar komputer jaga perawat bangsal"
    ],
    "correct": 1,
    "answerText": "Bagian penting komponen Proses/Throughput (transformasi koordinasi klinis) yang menentukan akurasi keselamatan Output maupun Outcome",
    "explanation": "Komunikasi terstruktur SBAR saat serah terima shift itu urat nadi *Throughput* di bangsal! Menguatkan proses ini langsung memangkas risiko informasi hilang di tengah jalan.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 120,
    "text": "Manakah contoh nyata penerapan *Dependent-Care Deficit* yang memicu intervensi perawat di layanan komunitas agraris?",
    "options": [
      "Seorang atlet dewasa muda yang mampu menyiapkan sendiri menu gizi seimbangnya setiap hari tanpa bantuan anggota keluarga di rumah",
      "Seorang pasien rawat jalan hipertensi yang secara mandiri mengatur alarm ponsel untuk meminum obat rutin tepat waktu setiap pagi",
      "Seorang ibu berpendidikan tinggi yang rutin membawa balitanya menimbang di posyandu serta mengolah bahan pangan lokal bergizi tepat",
      "Kakek-nenek pengasuh cucu balita stunting kerja di ladang seharian & keliru beri teh manis pengganti MPASI karena kurang literasi & waktu",
      "Seorang kepala desa yang mengusulkan pembangunan jalan aspal menuju pasar kecamatan tanpa kaitannya dengan pengasuhan anggota rentan"
    ],
    "correct": 3,
    "answerText": "Kakek-nenek pengasuh cucu balita stunting kerja di ladang seharian & keliru beri teh manis pengganti MPASI karena kurang literasi & waktu",
    "explanation": "Dependent-care deficit terjadi waktu si pengasuh (kakek-nenek) gagal memenuhi tuntutan gizi/kesehatan pihak yang dirawat (balita stunting) akibat keterbatasan pengetahuan, waktu, maupun sumber daya.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 121,
    "text": "Dalam publikasi hasil sintesis 163 riset oleh *Roy Adaptation Association (RAA)*, proporsi proposisi teori Roy yang terdukung oleh temuan penelitian empiris adalah sekitar...",
    "options": [
      "Hanya sekitar 15% proposisi teori Roy yang terdukung bukti empiris karena sebagian besar konsepnya sulit diukur secara kuantitatif",
      "Sekitar 35% dari total proposisi yang diuji terdukung penelitian, mayoritas terbatas pada ruang perawatan bedah ortopedi dewasa",
      "Tepat 50% proposisi terdukung bukti penelitian, sedangkan separuh lainnya terbukti keliru secara metodologis oleh asosiasi riset",
      "100% penuh tanpa pengecualian karena seluruh proposisi teori adaptasi Roy tidak pernah memerlukan pengujian empiris di lapangan",
      "82% dari 265 proposisi yang diuji terdukung bukti penelitian"
    ],
    "correct": 4,
    "answerText": "82% dari 265 proposisi yang diuji terdukung bukti penelitian",
    "explanation": "Fakta kunci slide riset PPT TM 10: BBARNS/RAA mengulas **163 studi** dan menguji **265 proposisi** RAM, dengan sekitar **82% proposisi mendapat dukungan empiris**!",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 122,
    "text": "Apa yang membedakan cara pandang *Homeostasis* versi Psikologi Gestalt di teori Neuman dengan pandangan tubuh mesin yang kaku?",
    "options": [
      "Homeostasis Gestalt memandang tubuh manusia sebagai mesin statis di mana kerusakan satu organ tidak memengaruhi bagian tubuh lainnya",
      "Keduanya memandang keseimbangan tubuh sebagai garis datar tetap yang hanya dapat diperbaiki dengan mengganti suku cadang fisik",
      "Keseimbangan selalu bergerak dinamis; gangguan di satu sisi bikin sistem menyesuaikan keseluruhan medan demi menjaga keutuhan",
      "Psikologi Gestalt menolak konsep keutuhan sistem karena lebih menekankan pemisahan total antara respons fisik dan pengalaman psikologis",
      "Homeostasis versi Neuman hanya mengacu pada kestabilan suhu tubuh 37°C tanpa mempertimbangkan interaksi sosial maupun spiritual klien"
    ],
    "correct": 2,
    "answerText": "Keseimbangan selalu bergerak dinamis; gangguan di satu sisi bikin sistem menyesuaikan keseluruhan medan demi menjaga keutuhan",
    "explanation": "Gestalt ngajarin keseimbangan dinamis (dynamic equilibrium) dari keseluruhan medan: sistem terus bergerak menyesuaikan diri agar stabil, bukan patung diam tak berubah.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 123,
    "text": "Di mana letak irisan kuat antara *Coaching* dalam *Comfort Theory* Kolcaba dan teknik komunikasi terapeutik menurut *Peplau*?",
    "options": [
      "Keduanya berfokus utama pada pelaksanaan prosedur teknis pemasangan infus dan pengaturan alat monitor tanpa memerlukan dialog lisan",
      "Keduanya tempatkan dialog tulus, pendengaran aktif, klarifikasi perasaan, & pelibatan aktif pasien sebagai inti intervensi keperawatan",
      "Keduanya hanya digunakan pada fase terminasi kepulangan pasien sehingga tidak relevan diterapkan saat awal pengkajian masuk ruangan",
      "Coaching Kolcaba melarang klarifikasi perasaan emosional, sedangkan Peplau melarang pemberian informasi prosedural klinis bagi pasien",
      "Keduanya menempatkan perawat sebagai pemberi ceramah satu arah agar pasien patuh mengikuti seluruh jadwal tindakan tanpa bertanya"
    ],
    "correct": 1,
    "answerText": "Keduanya tempatkan dialog tulus, pendengaran aktif, klarifikasi perasaan, & pelibatan aktif pasien sebagai inti intervensi keperawatan",
    "explanation": "Walau beda payung teori (Peplau = proses relasi 4 fase; Kolcaba = taksonomi nyaman 12 sel), keduanya sepakat 100%: ngobrol terapeutik yang jujur, validasi cemas, & berpusat pada pasien itu intervensi klinik beneran!",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 124,
    "text": "Apa hubungan antara **Perceived Self-Efficacy** dengan **Perceived Benefits** di diagram HPM?",
    "options": [
      "Keduanya merupakan satu variabel identik yang dapat saling menggantikan dalam kuesioner sehingga salah satunya cukup dihapus saja",
      "Perceived Benefits selalu melemahkan Perceived Self-Efficacy karena mengetahui banyak manfaat membuat klien merasa target terlalu berat",
      "Perceived Self-Efficacy hanya relevan pada orang sakit kronis, sedangkan Perceived Benefits secara eksklusif berlaku bagi anak sekolah",
      "Bisa saling menguatkan tapi punya jalur sendiri: tahu manfaat (Benefits) bantu lihat tujuan; yakin sanggup (Self-Efficacy) dorong mulai/tahan",
      "Mengetahui manfaat perilaku sehat (Benefits) secara otomatis menjamin keyakinan mampu (Self-Efficacy) tinggi tanpa latihan praktik"
    ],
    "correct": 3,
    "answerText": "Bisa saling menguatkan tapi punya jalur sendiri: tahu manfaat (Benefits) bantu lihat tujuan; yakin sanggup (Self-Efficacy) dorong mulai/tahan",
    "explanation": "Banyak orang berhenti di tengah jalan bukan karena nggak percaya manfaatnya (Benefits tinggi), tapi karena merasa nggak punya skill atau kemampuan bertahan (Self-Efficacy rendah). Dua-duanya wajib dikawal!",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 125,
    "text": "Bagaimana kontribusi teori **Psikologi Humanistik & Fenomenologi (1940–1960)** terhadap cara Peplau memandang pasien?",
    "options": [
      "Tempatkan pengalaman subjektif unik pasien, martabat manusia, & kapasitas tumbuh berubah sebagai titik berangkat—bukan sekadar kode diagnosis",
      "Menekankan pengelompokan ketat pasien semata berdasarkan kode diagnosis psikiatri baku tanpa menggali cerita maupun makna pribadinya",
      "Memandang perilaku manusia sepenuhnya ditentukan oleh refleks stimulus-respons mekanis sehingga refleksi batin pasien dianggap tidak ilmiah",
      "Mengarahkan perawat untuk menjaga jarak dingin absolut agar pengalaman subjektif pasien tidak memengaruhi objektivitas rencana tindakan",
      "Menolak potensi pertumbuhan dan perubahan positif pada pasien gangguan jiwa berat sehingga asuhan dibatasi pada pengawasan fisik saja"
    ],
    "correct": 0,
    "answerText": "Tempatkan pengalaman subjektif unik pasien, martabat manusia, & kapasitas tumbuh berubah sebagai titik berangkat—bukan sekadar kode diagnosis",
    "explanation": "Fenomenologi ngajarin kita bertanya 'gimana dunia ini kerasa dari sepatu si pasien?', bukan langsung ngecap 'pasien tidak kooperatif'!",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 126,
    "text": "Kenapa *The Nursing Services Delivery Theory* menempatkan **karakteristik pasien (tingkat ketergantungan & kompleksitas)** sebagai *Input* yang wajib dihitung dalam menentukan beban staf perawat?",
    "options": [
      "Karena setiap rumah sakit pendidikan mewajibkan perhitungan jumlah perawat semata berdasarkan luas meter persegi lantai ruang perawatan",
      "Jumlah ranjang sama (20 bed) bisa punya beban Throughput jauh lebih berat bila 15 pasien butuh pengawasan total vs 20 pasien persiapan pulang",
      "Karena karakteristik pasien merupakan komponen Output akhir yang baru dihitung pada laporan evaluasi tahunan setelah seluruh pasien pulang",
      "Karena pasien dengan tingkat ketergantungan rendah justru selalu membutuhkan jam kerja keperawatan langsung dua kali lipat lebih banyak",
      "Karena standar internasional menetapkan satu rasio perawat-ranjang seragam bagi seluruh bangsal tanpa melihat kompleksitas klinis pasien"
    ],
    "correct": 1,
    "answerText": "Jumlah ranjang sama (20 bed) bisa punya beban Throughput jauh lebih berat bila 15 pasien butuh pengawasan total vs 20 pasien persiapan pulang",
    "explanation": "Hitung rasio perawat pakai jumlah kasur doang itu buta sistem! 10 pasien syok tidak stabil butuh energi berkali lipat dibanding 10 pasien observasi ringan—*Patient Complexity* sebagai Input wajib dihitung biar produksi asuhan nggak jebol.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 127,
    "text": "Dari pilihan berikut, manakah yang merupakan kombinasi TEPAT antara jenis *Nursing System* Orem dan daftar *Helping Methods* yang paling sering mengiringinya?",
    "options": [
      "Wholly Compensatory System terutama bertumpu semata pada metode Teaching lisan satu arah dan pemberian brosur edukasi mandiri bagi pasien",
      "Supportive-Educative System terutama bertumpu pada metode Acting for another secara penuh mengambil alih makan, mandi, dan mobilisasi pasien",
      "Partly Compensatory System melarang penggunaan metode psychological support dan hanya membolehkan tindakan teknis prosedural semata",
      "Supportive-Educative System terutama bertumpu pada metode Guiding, Providing psychological support, Supportive environment, dan Teaching",
      "Wholly Compensatory System dan Supportive-Educative System menggunakan porsi identik metode Acting for another pada setiap pertemuan"
    ],
    "correct": 3,
    "answerText": "Supportive-Educative System terutama bertumpu pada metode Guiding, Providing psychological support, Supportive environment, dan Teaching",
    "explanation": "Di Orem, keunikan Supportive-Educative itu bukan lagi pakai 'acting for/doing for another' (karena pasien sudah mampu gerak), melainkan 4 metode lainnya: guiding, psychological support, supportive environment, dan teaching.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 128,
    "text": "[Kasus] Pasien ibu pasca-salin sesar hari ke-2 mengeluh ASI belum lancar, puting lecet, cemas bayinya kelaparan, dan terus dibanding-bandingkan dengan kakak iparnya oleh mertua yang tinggal serumah. Jika merumuskan **Diagnosis Keperawatan (Langkah 3 Proses Roy)**, elemen apa saja yang idealnya tercakup?",
    "options": [
      "Sebut perilaku tak efektif di mode terkait (nyeri/cemas menyusui di fisiologis & konsep diri) & kaitan ke stimulus (perlekatan & mertua)",
      "Menetapkan diagnosis medis mastitis akut semata tanpa mencantumkan kecemasan konsep diri maupun stimulus perbandingan dari pihak mertua",
      "Menuliskan keluhan subjektif ibu tanpa menghubungkannya dengan perilaku tidak efektif pada empat mode adaptasi maupun stimulus penyebab",
      "Mencatat tekanan mertua sebagai satu-satunya masalah utama sambil mengabaikan perbaikan teknik perlekatan puting yang lecet pada bayi",
      "Menyimpulkan ibu gagal menjalankan mode fungsi peran secara permanen sehingga disarankan langsung mengganti ASI dengan susu formula"
    ],
    "correct": 0,
    "answerText": "Sebut perilaku tak efektif di mode terkait (nyeri/cemas menyusui di fisiologis & konsep diri) & kaitan ke stimulus (perlekatan & mertua)",
    "explanation": "Ciri khas Diagnosis di Langkah 3 Roy: menghubungkan perilaku tidak efektif/adaptif di mode tertentu dengan stimulus utama yang memengaruhinya (perilaku X terkait stimulus Y), supaya Langkah 5 intervensinya langsung nembak sasaran.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 129,
    "text": "Di antara ciri-ciri berikut, mana yang BUKAN merupakan bagian dari lima variabel klien dalam *Neuman Systems Model*?",
    "options": [
      "Variabel Fisiologis (struktur dan fungsi proses biologis tubuh klien)",
      "Variabel Psikologis (proses mental, emosi, persepsi, dan mekanisme koping)",
      "Variabel Sosiokultural (interaksi sosial, peran keluarga, dan nilai budaya)",
      "Variabel Perkembangan dan Spiritual (tahap siklus hidup serta makna keyakinan)",
      "Variabel Ekonomi-Administratif Rumah Sakit"
    ],
    "correct": 4,
    "answerText": "Variabel Ekonomi-Administratif Rumah Sakit",
    "explanation": "Faktor biaya/ekonomi layanan itu masuknya ke stressor *ekstrapersonal* atau konteks lingkungan—sedangkan 5 variabel *internal sistem klien* Neuman adalah fisiologis, psikologis, sosiokultural, perkembangan, dan spiritual.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 130,
    "text": "Apakah *Health-Promoting Lifestyle Profile (HPLP)* merupakan alat ukur ciptaan Katharine Kolcaba?",
    "options": [
      "Ya; Katharine Kolcaba merancang HPLP untuk mengukur dua belas sel kenyamanan pasien penyakit kronis di ruang rawat inap rumah sakit",
      "Ya; keduanya merupakan instrumen buatan Kolcaba yang membedakan tingkat kenyamanan pasien rawat jalan dengan pasien ruang intensif",
      "Bukan; HPLP adalah instrumen Nola J. Pender (Health Promotion Model), sedangkan instrumen Kolcaba adalah GCQ dan skala kenyamanan terkait",
      "Bukan; HPLP merupakan skala pengkajian empat mode adaptasi ciptaan Sister Callista Roy, sedangkan GCQ ciptaan Hildegard Peplau",
      "Bukan; baik HPLP maupun GCQ keduanya adalah instrumen baku pengukuran defisit perawatan diri yang disusun oleh Dorothea Orem"
    ],
    "correct": 2,
    "answerText": "Bukan; HPLP adalah instrumen Nola J. Pender (Health Promotion Model), sedangkan instrumen Kolcaba adalah GCQ dan skala kenyamanan terkait",
    "explanation": "Jangan sampai kejebak tukar instrumen antar-pakar! Kolcaba = GCQ (General Comfort Questionnaire) & Comfort Behaviors Checklist. Pender = HPLP (Health-Promoting Lifestyle Profile, 52 item).",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 131,
    "text": "Dalam asuhan keperawatan keluarga tani dengan ayah perokok berat di dalam rumah padahal ada balita penderita asma, strategi HPM mana yang PALING menghargai martabat sekaligus efektif?",
    "options": [
      "Memarahi sang ayah di hadapan tetangga serta mengancam akan menghentikan layanan pemeriksaan asma balitanya bila ia tetap merokok",
      "Menyerahkan brosur ancaman kanker paru tanpa mendiskusikan pemicu stres sawah maupun melibatkan kesepakatan dukungan bersama sang istri",
      "Mewajibkan sang ayah berhenti merokok total seketika malam itu juga tanpa menyediakan strategi koping alternatif pengganti pemicu stresnya",
      "Bangun kesepakatan bertahap mulai 100% bebas asap di rumah, kenali pemicu stres sawah, kuatkan efikasi alternatif stres, & libatkan istri mitra",
      "Menyarankan keluarga memindahkan balita penderita asma ke rumah kerabat lain karena kebiasaan merokok ayah dianggap mustahil diubah"
    ],
    "correct": 3,
    "answerText": "Bangun kesepakatan bertahap mulai 100% bebas asap di rumah, kenali pemicu stres sawah, kuatkan efikasi alternatif stres, & libatkan istri mitra",
    "explanation": "HPM nggak pakai pendekatan memalukan/menghakimi yang malah bikin orang defensif! Mulai dari target realistis lindungi zona rumah (harm reduction + komitmen nyata), kelola pemicu stres kerja tani, & bangun koalisi suportif di rumah.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 132,
    "text": "Di antara berikut ini, manakah bukti konkret bahwa peran **Counselor** berhasil dijalankan pada seorang ibu pascamelahirkan yang mengalami kecemasan peran baru (*baby blues*)?",
    "options": [
      "Ibu langsung berhenti menangis setelah dinasihati tegas oleh perawat agar lebih bersyukur karena banyak ibu lain lebih berat bebannya",
      "Ibu merasa aman ceritakan kewalahan & bersalah tanpa dihakimi, kenali pola pemicu cemasnya, & rumuskan strategi minta bantuan keluarga",
      "Ibu menandatangani surat persetujuan mengikuti jadwal tidur ketat yang disusun sepihak perawat tanpa sempat menceritakan kecemasannya",
      "Ibu memutuskan memutus seluruh kunjungan keluarga besar karena perawat menyarankan isolasi diri penuh selama masa nifas berlangsung",
      "Ibu mampu menghafal ulang definisi medis baby blues dari buku teks meski ia masih takut mengungkapkan rasa bersalahnya kepada siapa pun"
    ],
    "correct": 1,
    "answerText": "Ibu merasa aman ceritakan kewalahan & bersalah tanpa dihakimi, kenali pola pemicu cemasnya, & rumuskan strategi minta bantuan keluarga",
    "explanation": "Tujuan *Counselor* Peplau selalu berujung pada *pengenalan makna pengalaman sekarang* dan *pertumbuhan koping pasien sendiri*—ibu nggak merasa dihakimi dan mulai nemu pegangan baru buat perannya!",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 133,
    "text": "Dalam menyusun intervensi sistem menurut langkah ke-5 dan ke-6 analisis sistem, mengapa **pelibatan perawat pelaksana lini depan** jauh lebih efektif dibanding instruksi top-down kaku dari ruang direksi?",
    "options": [
      "Karena staf lini depan memiliki kewenangan hukum mengubah anggaran kementerian kesehatan secara mandiri tanpa persetujuan direktur RS",
      "Karena manajemen rumah sakit sama sekali tidak memahami standar akreditasi nasional sehingga seluruh kebijakan harus dibuat perawat baru",
      "Staf lini depan paling paham detail celah kondisi laten di lantai perawatan & rasa memiliki bikin uji skala kecil berjalan jujur serta lestari",
      "Karena instruksi satu arah dari atasan dilarang dalam hukum administrasi rumah sakit meskipun telah melalui proses uji coba lapangan",
      "Karena pelibatan perawat pelaksana otomatis menghilangkan kebutuhan evaluasi indikator Outcome setelah uji coba skala kecil selesai"
    ],
    "correct": 2,
    "answerText": "Staf lini depan paling paham detail celah kondisi laten di lantai perawatan & rasa memiliki bikin uji skala kecil berjalan jujur serta lestari",
    "explanation": "Aturan dibuat di ruang rapat ber-AC tanpa nanya perawat yang lari-lari di bangsal malam sering berujung mandek atau diakalin biar cepat! Mengajak staf lini depan mendesain solusi menghasilkan perubahan yang *mempan beneran*.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 134,
    "text": "[Kasus] Seorang pasien gagal ginjal kronis yang menjalani hemodialisis 2 kali seminggu datang ke poli dengan keluhan sering kram dan sesak antar-jadwal cuci darah. Pasien tahu dia harus membatasi minum, tapi tiap kerja di bengkel las yang panas ia bingung takaran cairannya sampai akhirnya kebablasan. Di titik mana perawat perlu merancang ulang asuhan berbasis Orem?",
    "options": [
      "Revisi Therapeutic Self-Care Demand & strategi manajemen cairan hitung faktor lingkungan kerja panas bengkel (BCF) via takaran visual botol",
      "Menegur pasien secara keras karena dianggap tidak patuh mengikuti batas cairan baku tanpa mempertimbangkan keringat di bengkel panas",
      "Menyarankan pasien berhenti bekerja total dari bengkel tanpa menggali strategi penyesuaian asupan cairan maupun dampak ekonomi keluarganya",
      "Membiarkan pasien minum air sebebasnya setiap hari sambil menaikkan jadwal cuci darah menjadi setiap hari di ruang hemodialisis RS",
      "Cukup mengulang ceramah anatomi nefron ginjal karena keluhan kram dan sesak antar-jadwal semata disebabkan lupa aturan batas mililiter"
    ],
    "correct": 0,
    "answerText": "Revisi Therapeutic Self-Care Demand & strategi manajemen cairan hitung faktor lingkungan kerja panas bengkel (BCF) via takaran visual botol",
    "explanation": "Pengetahuan umum 'batasi minum' sering kalah lawan lingkungan kerja panas (BCF)! Solusi Orem bukan menyalahkan, tapi bikin strategi konkret (misal botol ukur harian atau es batu kecil bertakar) yang cocok sama pekerjaan si pasien.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 135,
    "text": "Mengapa di dalam *Mode Fisiologis*, fungsi indera (penglihatan, pendengaran, pengecapan, penciuman, perabaan) dan keseimbangan cairan-elektrolit digolongkan sebagai bagian penting dari adaptasi?",
    "options": [
      "Karena keduanya bukan merupakan fungsi biologis tubuh melainkan bagian dari Mode Fungsi Peran sekunder dalam interaksi tempat kerja",
      "Karena fungsi indera dan cairan-elektrolit hanya dikaji pada pasien koma ruang intensif dan tidak relevan pada pasien rawat jalan biasa",
      "Karena keduanya merupakan satu-satunya indikator pengukuran keberhasilan subsistem Cognator pada tahap evaluasi akhir keperawatan Roy",
      "Karena gangguan penglihatan dan dehidrasi selalu bersifat permanen sehingga dikelompokkan terpisah dari lima kebutuhan dasar fisik",
      "Keduanya bagian dari 4 proses regulasi kompleks yang memungkinkan sistem manusia terima input lingkungan & jaga homeostasis internal"
    ],
    "correct": 4,
    "answerText": "Keduanya bagian dari 4 proses regulasi kompleks yang memungkinkan sistem manusia terima input lingkungan & jaga homeostasis internal",
    "explanation": "Tanpa indera dan keseimbangan cairan-elektrolit/neurologis/endokrin (4 proses regulasi kompleks), individu nggak bisa nangkep sinyal bahaya maupun menstabilkan sel tubuhnya buat beradaptasi.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 136,
    "text": "[Kasus] Setelah tiga bulan mengikuti kelompok senam lansia desa dan rutin cek tekanan darah, Pak Karto yang tadinya gampang pusing kalau kerja di kebun sekarang udah kuat nyangkul ringan tanpa keluhan dan tensinya stabil bagus. Kondisi ini contoh dari...",
    "options": [
      "Reconstitution yang melampaui atau memantapkan Normal Line of Defense lebih baik dari kondisi krisis sebelumnya",
      "Pencegahan Sekunder akut karena peningkatan kebugaran Pak Karto menandakan stressor masih menembus garis pertahanan normalnya",
      "Kegagalan Lines of Resistance karena Pak Karto membutuhkan dukungan kelompok senam desa agar tekanan darahnya tidak melonjak lagi",
      "Penipisan Flexible Line of Defense yang membuat sistem tubuh Pak Karto menjadi lebih rentan terhadap perubahan cuaca di kebun desa",
      "Stasis biologis tertutup karena kondisi tekanan darah Pak Karto tidak lagi dipengaruhi oleh aktivitas fisik maupun dukungan komunitas"
    ],
    "correct": 0,
    "answerText": "Reconstitution yang melampaui atau memantapkan Normal Line of Defense lebih baik dari kondisi krisis sebelumnya",
    "explanation": "Hebat! Reconstitution yang sukses disertai pencegahan tersier konsisten bisa bikin keseimbangan baru Pak Karto bahkan lebih tangguh dari saat dulu gampang drop.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 137,
    "text": "Dalam asuhan pasien rawat inap di komunitas atau desa (agronursing), contoh penerapan konteks *Sosiokultural* untuk tipe *Ease* adalah...",
    "options": [
      "Memberikan suntikan obat pereda nyeri intramuskular tepat waktu sehingga keluhan nyeri sendi akut pasien petani segera mereda",
      "Membuka jendela ruang rawat dan menyalakan kipas angin agar sirkulasi udara siang hari di kamar perawatan terasa sejuk dan bersih",
      "Mewajibkan seluruh pasien desa menandatangani formulir berbahasa medis formal tanpa pendampingan keluarga demi kecepatan registrasi",
      "Menyusun laporan efisiensi pemakaian tempat tidur puskesmas rawat inap sebagai bahan rapat evaluasi tahunan bersama dinas kesehatan",
      "Hormati bahasa daerah & libatkan tokoh keluarga/kader petani tepercaya saat rencanakan jadwal kontrol agar pasien tenang & dimengerti"
    ],
    "correct": 4,
    "answerText": "Hormati bahasa daerah & libatkan tokoh keluarga/kader petani tepercaya saat rencanakan jadwal kontrol agar pasien tenang & dimengerti",
    "explanation": "Kenyamanan sosiokultural-ease di desa terwujud pas pasien nggak merasa asing/terhakimi: bahasa nyambung, budaya dihormati, & orang-orang dekat yang dipercaya ikut dilibatkan bikin hatinya tenang.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 138,
    "text": "Kenapa di antara variabel Blok 2 HPM, **Interpersonal Influences** disebut dapat memengaruhi perilaku *baik secara langsung maupun melalui pembentukan komitmen*?",
    "options": [
      "Karena dukungan sosial hanya bekerja melalui peningkatan rasa takut terhadap penyakit sebelum seseorang membuat rencana komitmen aksi",
      "Karena pengaruh teman dan keluarga secara otomatis menggantikan kebutuhan Perceived Self-Efficacy serta menurunkan seluruh hambatan fisik",
      "Karena Interpersonal Influences termasuk faktor biologis genetik yang sifatnya menetap dan tidak pernah berubah oleh lingkungan kerja",
      "Dukungan/ajakan/tekanan sosial bisa mantapkan komitmen jangka panjang SEKALIGUS langsung picu/batalkan aksi di tempat (diajak jalan/merokok)",
      "Karena variabel tersebut hanya muncul pada tahap evaluasi akhir sesudah perilaku promosi kesehatan dijalankan selama lebih dari setahun"
    ],
    "correct": 3,
    "answerText": "Dukungan/ajakan/tekanan sosial bisa mantapkan komitmen jangka panjang SEKALIGUS langsung picu/batalkan aksi di tempat (diajak jalan/merokok)",
    "explanation": "Benar banget! Di diagram HPM, Interpersonal Influences dan Situational Influences punya panah ganda: lewat Commitment DAN panah *langsung* ke Health-Promoting Behavior—karena lingkungan sosial & situasi sekitar bisa langsung narik kita bertindak detik itu juga!",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 139,
    "text": "Kenapa pengenalan diri perawat tentang nilai pribadi, prasangka budaya, dan pemicu emosional disebut Peplau sebagai prasyarat sebelum mulai membangun hubungan terapeutik?",
    "options": [
      "Agar perawat dapat menyamakan gaya hidup dan keyakinan pribadi seluruh pasiennya dengan standar nilai pribadi yang dianut perawat",
      "Supaya perawat mampu menyembunyikan seluruh reaksi empati manusiawinya dan tampil sepenuhnya netral dingin layaknya mesin pemeriksa",
      "Agar perawat tidak tanpa sadar menghakimi gaya hidup pasien, memaksakan nilai pribadinya, atau bereaksi defensif pada pasien beda latar",
      "Untuk memenuhi syarat administratif penyusunan kontrak jam kerja shift ruangan tanpa keterkaitan dengan kualitas dialog bersama pasien",
      "Karena teori Peplau mewajibkan perawat menceritakan seluruh trauma dan nilai pribadinya pada pertemuan fase Orientasi bersama pasien"
    ],
    "correct": 2,
    "answerText": "Agar perawat tidak tanpa sadar menghakimi gaya hidup pasien, memaksakan nilai pribadinya, atau bereaksi defensif pada pasien beda latar",
    "explanation": "Kalau kita nggak sadar punya prasangka (misal gampang kesal lihat pasien bertato atau mantan pengguna zat), nada suara & tatapan kita otomatis dingin di fase Orientasi! *Self-awareness* memutus bias itu sejak awal.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 140,
    "text": "Jika sebuah puskesmas berhasil membentuk mekanisme **Negative Feedback** dari hasil survei kepuasan pasien + laporan keluhan + rapat bulanan tim sehingga setiap temuan keluhan langsung diterjemahkan menjadi perbaikan alur loket atau kejelasan edukasi obat, dampak jangka panjangnya pada sistem adalah...",
    "options": [
      "Meningkatnya ketegangan antarstaf puskesmas akibat terlalu sering membahas keluhan warga tanpa menghasilkan perbaikan mutu pelayanan",
      "Terjaganya daya adaptasi, pembaruan mutu berkelanjutan, kepercayaan masyarakat meningkat, & terhindarnya akumulasi kondisi laten besar",
      "Terhentinya proses inovasi puskesmas karena mekanisme umpan balik negatif selalu menolak segala bentuk perubahan prosedur kerja baru",
      "Penurunan angka kunjungan pasien rawat jalan secara drastis karena masyarakat merasa seluruh keluhannya sudah cukup disampaikan lewat survei",
      "Terjadinya Positive Feedback tak terkendali yang memperbesar kesalahan administratif hingga merusak struktur pelayanan tingkat kecamatan"
    ],
    "correct": 1,
    "answerText": "Terjaganya daya adaptasi, pembaruan mutu berkelanjutan, kepercayaan masyarakat meningkat, & terhindarnya akumulasi kondisi laten besar",
    "explanation": "Umpan balik yang didengar dan ditindaklanjuti adalah jantung organisasi pembelajar (*learning health system*)—keluhan kecil ditangani cepat sebelum meledak jadi krisis kepercayaan!",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 141,
    "text": "Kenapa di PPT dosen ditekankan bahwa teori Orem masih sangat laku dipakai dalam *digital health* dan alat pemantau penyakit kronis saat ini?",
    "options": [
      "Karena teori Orem secara khusus diciptakan pada tahun 2020 untuk merancang algoritma aplikasi ponsel pintar pemantau gula darah otomatis",
      "Karena perangkat digital secara otomatis mengambil alih seluruh perawatan fisik pasien kronis layaknya sistem wholly compensatory penuh",
      "Struktur Agency vs Demand & sistem Supportive-Educative mudah diterjemahkan ke fitur edukasi mandiri, pengingat, lapor gejala & keluarga",
      "Karena penggunaan aplikasi pemantau kronis menghapus seluruh pengaruh sepuluh Basic Conditioning Factors seperti usia dan literasi pasien",
      "Karena teori keperawatan lain tidak memiliki konsep evaluasi klinis sehingga tidak dapat diintegrasikan ke dalam rekam medis elektronik"
    ],
    "correct": 2,
    "answerText": "Struktur Agency vs Demand & sistem Supportive-Educative mudah diterjemahkan ke fitur edukasi mandiri, pengingat, lapor gejala & keluarga",
    "explanation": "Aplikasi pemantauan glukosa/tensi itu persis perwujudan Supportive-Educative modern: nambah self-care agency lewat umpan balik & reminder (selama akses dan literasi BCF tetap dijaga).",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 142,
    "text": "[Kasus] Di unit rawat inap, keluarga pasien berulang kali meminta penjelasan jadwal operasi tapi perawat selalu menjawab singkat 'tunggu dokter besok'. Akibatnya pasien tidak bisa tidur dan tekanan darahnya naik menjelang subuh. Analisis intervensi Roy yang paling masuk akal pada kasus komunikasi ini adalah...",
    "options": [
      "Ketidakpastian info = stimulus kontekstual ganggu cognator & picu regulator (insomnia/tensi naik); klarifikasi jadwal terstruktur manipulasi stimulus",
      "Kenaikan tensi dan insomnia pasien murni merupakan gangguan regulator fisik acak yang sama sekali tidak terkait dengan jawaban singkat perawat",
      "Jawaban singkat tunggu dokter besok sudah optimal menjaga batas kewenangan profesi sehingga kecemasan keluarga cukup ditenangkan obat tidur",
      "Keluhan keluarga tersebut termasuk stimulus residual masa kanak-kanak yang tidak dapat dimodifikasi melalui pemberian informasi jadwal operasi",
      "Intervensi paling tepat adalah melarang keluarga menanyakan jadwal operasi agar tidak memicu peningkatan tekanan darah pasien di ruang rawat"
    ],
    "correct": 0,
    "answerText": "Ketidakpastian info = stimulus kontekstual ganggu cognator & picu regulator (insomnia/tensi naik); klarifikasi jadwal terstruktur manipulasi stimulus",
    "explanation": "Informasi yang digantung bikin *uncertainty* (ketidakpastian) → jadi stimulus kontekstual berat buat *cognator* → efek domino ke *regulator* (susah tidur, tensi loncat). Menjelaskan kejelasan rencana langsung meredam stimulus pemicu!",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 143,
    "text": "Kenapa di tahap *Pencegahan Sekunder*, memperkuat *Lines of Resistance* internal pasien itu sama pentingnya dengan kasih obat medis?",
    "options": [
      "Karena terapi obat medis di rumah sakit sama sekali tidak berperan meredam gejala akut ketika stressor telah menembus garis normal",
      "Karena penguatan Lines of Resistance internal hanya berupa tindakan pencegahan primer sebelum pasien mengalami gejala penyakit apa pun",
      "Karena bila daya tahan internal pasien kuat, dokter tidak perlu lagi memantau tanda vital maupun memberikan terapi medis selama krisis",
      "Karena Lines of Resistance semata terdiri atas ketersediaan anggaran keluarga tanpa keterkaitan dengan daya tahan fisik maupun koping batin",
      "Pemulihan sejati butuh aktivasi daya tahan fisik, motivasi koping, & dukungan batin dari dalam sistem klien sendiri agar Core aman"
    ],
    "correct": 4,
    "answerText": "Pemulihan sejati butuh aktivasi daya tahan fisik, motivasi koping, & dukungan batin dari dalam sistem klien sendiri agar Core aman",
    "explanation": "Obat membantu melawan kuman/gejala, tapi daya sembuh inti tetap melibatkan sistem internal klien (nutrisi imun, ketenangan koping, dukungan orang terdekat)—itulah Lines of Resistance yang wajib dikuatkan.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 144,
    "text": "Kalimat ringkas mana yang paling tepat merangkum alasan utama buku FTK menegaskan kenyamanan harus tetap diikat dengan keselamatan dan otonomi?",
    "options": [
      "Karena kenyamanan fisik yang tinggi selalu bertentangan langsung dengan prinsip keselamatan pasien sehingga salah satunya harus dikorbankan",
      "Tujuan keperawatan bukan bikin pasien sekadar diam patuh tak bersuara, tapi merasa berdaya, aman klinis, & dihargai pilihannya dalam pulih",
      "Karena standar hukum rumah sakit melarang pemberian intervensi kenyamanan psikospiritual apabila pasien belum menandatangani surat khusus",
      "Karena otonomi pasien hanya dihormati apabila pasien menyetujui seluruh pilihan terapi yang paling meringankan beban kerja staf ruangan",
      "Karena kenyamanan dalam buku FTK cukup diukur dari ketenangan bangsal tanpa suara keluhan pasien selama jadwal visite berlangsung"
    ],
    "correct": 1,
    "answerText": "Tujuan keperawatan bukan bikin pasien sekadar diam patuh tak bersuara, tapi merasa berdaya, aman klinis, & dihargai pilihannya dalam pulih",
    "explanation": "Closing insight Kolcaba yang super penting: kenyamanan holistik harus memerdekakan pasien untuk pulih & memilih dengan aman—bukan membungkam keluhan lewat sedasi atau membiarkan perilaku berbahaya demi 'asal senang'!",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 145,
    "text": "Jika mahasiswa keperawatan ingin menguji efektivitas intervensi edukasi senam & gizi pada pekerja kantoran pakai kerangka Nola Pender, desain evaluasi paling lengkap adalah mengukur...",
    "options": [
      "Hanya menghitung jumlah absensi kehadiran pekerja pada pertemuan pertama senam tanpa mengukur perubahan skor mediator maupun perilaku",
      "Cukup mengukur pengetahuan teori kalori makanan melalui soal pilihan ganda semata tanpa memantau praktik aktivitas fisik dan stres pekerja",
      "Hanya mencatat penurunan rata-rata berat badan setelah satu minggu tanpa mengevaluasi Perceived Barriers, Self-Efficacy, maupun HPLP-II",
      "Perubahan skor mediator Blok 2 (Benefits, Barriers, Self-Efficacy, Affect) DAN perubahan nyata perilaku sehat via instrumen HPLP-II pre-post",
      "Menilai tingkat kepuasan pekerja terhadap seragam panitia dan konsumsi acara tanpa membandingkan data sebelum serta sesudah program"
    ],
    "correct": 3,
    "answerText": "Perubahan skor mediator Blok 2 (Benefits, Barriers, Self-Efficacy, Affect) DAN perubahan nyata perilaku sehat via instrumen HPLP-II pre-post",
    "explanation": "Evaluasi teori Pender bukan cuma cek hasil akhir, tapi cek *mekanismenya*: apakah efikasi diri beneran naik, hambatan beneran turun, afeknya positif, dan skor gaya hidup HPLP-II meningkat nyata?",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 146,
    "text": "Ringkasnya, kalau dibandingkan antar-teori FTK di TM 9–15, keunggulan mutlak yang dibawa **Hildegard E. Peplau** masuk ke tas perkakas seorang perawat adalah...",
    "options": [
      "Menyusun matriks dua belas sel kenyamanan holistik beserta instrumen General Comfort Questionnaire untuk ruang rawat paliatif",
      "Merumuskan tiga sistem kompensasi keperawatan dan sepuluh faktor pengondisian dasar untuk menutup defisit perawatan diri kronis",
      "Membangun peta tiga garis pertahanan konsentris dan tiga tingkatan pencegahan primer-sekunder-tersier terhadap multi-stressor",
      "Mengembangkan model promosi kesehatan berbasis afek positif, efikasi diri, dan instrumen HPLP-II tanpa memakai ancaman ketakutan",
      "Menjadikan relasi interpersonal perawat-pasien terstruktur (4 fase), sadar-diri, & peran terapeutik fleksibel sebagai instrumen penyembuhan"
    ],
    "correct": 4,
    "answerText": "Menjadikan relasi interpersonal perawat-pasien terstruktur (4 fase), sadar-diri, & peran terapeutik fleksibel sebagai instrumen penyembuhan",
    "explanation": "Satu kalimat pembeda paling tajam buat Peplau: **Relasi Interpersonal Terapeutik itu sendiri adalah Intervensinya**—dikawal lewat 4 fase, peran dinamis (khususnya Counselor), pengolahan kecemasan, dan kesadaran diri perawat!",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 147,
    "text": "Sebagai penutup evaluasi mata kuliah FTK dari TM 1 sampai TM 15, fungsi utama **teori keperawatan dan pendekatan sistem** bagi seorang perawat profesional adalah...",
    "options": [
      "Menjadi syarat hafalan nama tokoh dan tahun terbit buku semata untuk lulus ujian tulis tanpa pengaruh nyata pada keputusan bangsal",
      "Menggantikan seluruh kebutuhan keterampilan prosedur medis klinis dan kolaborasi dokter agar perawat bekerja sendiri di ruang rawat",
      "Kompas ilmiah menata perhatian, memandu keputusan klinis konsisten, etis, manusiawi, & akuntabel lintas level individu hingga komunitas",
      "Menyeragamkan satu resep intervensi kaku yang identik bagi seluruh pasien lintas budaya tanpa mempertimbangkan konteks lokal maupun sistem",
      "Membatasi lingkup praktik perawat semata pada pengisian berkas administratif akreditasi tanpa keterlibatan dalam inovasi mutu layanan"
    ],
    "correct": 2,
    "answerText": "Kompas ilmiah menata perhatian, memandu keputusan klinis konsisten, etis, manusiawi, & akuntabel lintas level individu hingga komunitas",
    "explanation": "Tepat sekali! Teori dan sistem bukan sangkar pengekang penilaian klinis, melainkan kompas teruji agar keputusan kita tetap jernih, manusiawi, terstruktur, dan bisa dijelaskan secara ilmiah.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 148,
    "text": "[Kasus] Seorang perawat baru bingung membedakan kasus mana yang masuk *Developmental Requisite* vs *Health Deviation Requisite* pada ibu hamil trimester III yang kebetulan terkena preeklampsia berat. Penjelasan konseptual paling akurat menurut Orem adalah...",
    "options": [
      "Keduanya termasuk Health Deviation Requisite murni karena setiap proses kehamilan manusia dianggap sebagai penyimpangan status kesehatan",
      "Kehamilan normal & persiapan peran ibu = Developmental Requisite; pantau tensi ketat, tirah baring & terapi MgSO4 preeklampsia = Health Deviation",
      "Pemantauan tensi ketat dan terapi magnesium sulfat termasuk Universal Requisite harian, sedangkan kehamilan normal termasuk Health Deviation",
      "Keduanya termasuk Universal Self-Care Requisites umum karena seluruh ibu hamil otomatis membutuhkan tirah baring dan infus magnesium sulfat",
      "Kehamilan normal dan preeklampsia keduanya termasuk Developmental Requisite yang cukup ditangani melalui metode dukungan psikologis semata"
    ],
    "correct": 1,
    "answerText": "Kehamilan normal & persiapan peran ibu = Developmental Requisite; pantau tensi ketat, tirah baring & terapi MgSO4 preeklampsia = Health Deviation",
    "explanation": "Jelas banget bedanya: hamil normal = fase tumbuh kembang/transisi peran (Developmental), sedangkan komplikasi patologis seperti preeklampsia beserta obat/pantauannya = Health Deviation!",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 149,
    "text": "Dalam asumsi kultural *Roy Adaptation Model*, bagaimana pandangan Roy terhadap keragaman tradisi pengobatan dan makna sakit-sehat antarbudaya?",
    "options": [
      "Keragaman tradisi pengobatan lokal dianggap sebagai penghambat rasionalitas medis yang wajib dihapus sebelum pengkajian empat mode dimulai",
      "Asumsi kultural Roy hanya diterapkan pada pasien di komunitas pedesaan terpencil dan tidak relevan di rumah sakit rujukan perkotaan modern",
      "Makna sakit-sehat bersifat universal seragam secara biologis sehingga perawat tidak perlu menyesuaikan bahasa maupun gaya koping budaya klien",
      "Konteks budaya membentuk makna hidup, cara pandang stimulus, & gaya koping wajar, sehingga perawat wajib adaptasi kajian-intervensi selaras",
      "Perawat diwajibkan menerima tanpa kritik seluruh praktik tradisional termasuk yang membahayakan keselamatan organ vital demi hormati budaya"
    ],
    "correct": 3,
    "answerText": "Konteks budaya membentuk makna hidup, cara pandang stimulus, & gaya koping wajar, sehingga perawat wajib adaptasi kajian-intervensi selaras",
    "explanation": "Asumsi kultural adalah pilar ketiga asumsi RAM di PPT TM 10: definisi adaptif-tidaknya perilaku & sumber dukungan sosial selalu berakar pada konteks budaya klien, bukan selera sepihak perawat.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 150,
    "text": "Kalau seorang mahasiswa keperawatan bingung bedain *Basic Conditioning Factors* (Orem) vs *Five Client Variables* (Neuman), pembeda tercepatnya adalah...",
    "options": [
      "Orem pakai 10 Basic Conditioning Factors hitung pengaruh ke Agency & Demand; Neuman pakai 5 variabel simultan pembentuk perisai sistem klien",
      "Orem hanya memakai 5 variabel klien untuk mengukur garis pertahanan; Neuman memakai 10 faktor pengondisian dasar untuk menghitung defisit",
      "Keduanya merupakan daftar faktor identik yang hanya berbeda jumlah item karena Orem memisahkan variabel fisiologis menjadi enam bagian",
      "Basic Conditioning Factors Orem khusus untuk pengkajian organisasi RS, sedangkan Five Client Variables Neuman khusus untuk pasien anak",
      "Orem mengabaikan aspek sosiokultural dan perkembangan dalam 10 BCF, sedangkan Neuman semata-mata meneliti faktor fisiologis dan genetik"
    ],
    "correct": 0,
    "answerText": "Orem pakai 10 Basic Conditioning Factors hitung pengaruh ke Agency & Demand; Neuman pakai 5 variabel simultan pembentuk perisai sistem klien",
    "explanation": "Biar nggak ketuker di UAS: Orem = 10 BCF -> memengaruhi Self-Care Agency vs Demand; Neuman = 5 variabel serempak (fisio-psiko-sosio-kembang-spirit) di seluruh cincin pertahanan menghadapi stressor!",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  }
];

export const uasPracticeQuestions = [
  {
    "id": 1,
    "text": "[HOTS] Pasien TN (54 th) pasca-stroke iskemik hari ke-10 sudah sadar penuh dan bisa mengangkat sendok pakai tangan kiri. Namun, ia menolak makan sendiri dan minta selalu disuapi istrinya sambil bilang, 'Saya sudah cacat, tidak berguna lagi.' Secara fisik pasien bisa melakukan *partly compensatory*, tetapi secara klinis ia stagnan. Analisis SCDNT paling tajam terhadap kesenjangan di kasus ini adalah...",
    "options": [
      "Self-care agency mencakup motivasi & keputusan bukan cuma motorik; putus asa tekan agency psikologis hingga butuh psychological support",
      "Pasien wajib ditempatkan pada sistem wholly compensatory penuh karena setiap penolakan makan pasca-stroke menandakan kerusakan motorik berat",
      "Keluarga sebaiknya terus menyuapi pasien sepanjang hari guna memenuhi universal self-care requisite nutrisi tanpa perlu melatih kemandirian",
      "Perawat cukup menerapkan metode teaching ulang teknik memegang sendok tangan kiri karena hambatan pasien semata kurangnya informasi teknis",
      "Kondisi tersebut membuktikan pasien tidak memiliki therapeutic self-care demand sehingga seluruh intervensi keperawatan mandiri dapat dihentikan"
    ],
    "correct": 0,
    "answerText": "Self-care agency mencakup motivasi & keputusan bukan cuma motorik; putus asa tekan agency psikologis hingga butuh psychological support",
    "explanation": "Soal jebakan kelas berat! Banyak mahasiswa mengira kalau otot tangan kiri kuat berarti pasien 'malas'. Padahal dalam SCDNT, self-care agency meliputi kemampuan kognitif, motivasi, dan afektif untuk bertindak—kalau citra diri hancur, agency gagal terwujud meski otot mampu.",
    "chapter": "BAB 8",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 2,
    "text": "[HOTS] Seorang ibu rumah tangga usia 36 tahun pasca-tiroidektomi total mengalami penurunan hormon tiroid mendadak akibat lupa menebus obat levothyroxine selama 2 minggu pascapulang (letargi berat, kulit kering, bradikardia 48x/menit). Bersamaan itu, suaminya mendadak di-PHK dan anaknya masuk SMP sehingga ia merasa panik tidak berguna lagi. Jika seorang perawat menganalisis kasus ini menggunakan RAM sekaligus menghindari jebakan reduksionisme fisik, pernyataan analisis yang PALING tepat adalah...",
    "options": [
      "Gejala bradikardia dan letargi seluruhnya termasuk gangguan koping cognator pada mode interdependensi yang cukup diatasi lewat konseling",
      "PHK suami bertindak sebagai stimulus fokal utama penurun hormon tiroid, sedangkan putus obat levothyroxine hanya stimulus residual ringan",
      "Seluruh gangguan tergolong perilaku adaptif sementara sehingga pemulihan konsep diri harus didahulukan sebelum mengoreksi kadar hormon tiroid",
      "Respons tubuh tersebut membuktikan kegagalan mode fungsi peran primer yang hanya memerlukan penguatan dukungan sosial keluarga di rumah",
      "Bradikardia-letargi gangguan Regulator akibat stimulus fokal putus obat; PHK/beban anak stimulus kontekstual tekan Cognator; pulihkan hormon dulu"
    ],
    "correct": 4,
    "answerText": "Bradikardia-letargi gangguan Regulator akibat stimulus fokal putus obat; PHK/beban anak stimulus kontekstual tekan Cognator; pulihkan hormon dulu",
    "explanation": "Soal HOTS lintas-sistem! Hati-hati terkecoh: bradikardia 48x/menit & letargi pasca-putus levothyroxine itu bahaya fisiologis nyata (**Regulator / level compromised**). Jadi secara prioritas biologis, pulihkan homeostasis/obat dulu sambil tidak melupakan konteks PHK (stimulus kontekstual) yang menekan konsep diri & perannya.",
    "chapter": "BAB 9",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 3,
    "text": "[HOTS] Dua perawat berdebat di posko banjir tentang warga yang belum terserang diare (sehat) vs warga yang sudah mulai mencret ringan 3x sehari. Menurut Neuman Systems Model & Gerald Caplan, strategi pembedaan intervensi paling tajam antara dua kelompok ini adalah...",
    "options": [
      "Kelompok sehat mendapat pencegahan tersier lewat edukasi ulang, sedangkan kelompok mencret ringan mendapat pencegahan primer lewat klorinasi",
      "Kedua kelompok sama-sama menerima pencegahan sekunder berupa pemberian oralit dan antibiotik profilaksis massal agar diare tidak menyebar",
      "Kelompok sehat belum membutuhkan intervensi keperawatan apa pun karena garis pertahanan normal mereka otomatis melindungi dari paparan banjir",
      "Sehat = Pencegahan Primer (air bersih, klorin, cuci tangan perkuat Flexible Line); mencret 3x = Sekunder (oralit, skrining agar tak tembus Core)",
      "Kelompok mencret ringan langsung masuk pencegahan tersier untuk rehabilitasi jangka panjang sembari memindahkan kelompok sehat ke rumah sakit"
    ],
    "correct": 3,
    "answerText": "Sehat = Pencegahan Primer (air bersih, klorin, cuci tangan perkuat Flexible Line); mencret 3x = Sekunder (oralit, skrining agar tak tembus Core)",
    "explanation": "HOTS tingkat tinggi menuntut pemisahan garis waktu reaksi! Selama gejala reaksi belum pecah (kelompok sehat), perisai luarnya dipertebal lewat Pencegahan Primer. Begitu mencret udah muncul (Normal Line jebol), langsung aktif Pencegahan Sekunder buat cegah syok hipovolemik menghantam Core!",
    "chapter": "BAB 10",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 4,
    "text": "[HOTS] Di ruang perawatan intensif jantung, dua tindakan dilakukan pada Pasien A (mengalami nyeri dada skala 8 dan panik takut mati): (1) Pemberian nitrogliserin & oksigen sampai nyeri mereda ke skala 1; (2) Perawat menggenggam tangan, menjelaskan kondisi irama jantung secara jujur namun menenangkan, serta meredupkan lampu berlebih saat istirahat. Pemetaan presisi dalam taksonomi 12 sel dan 3 jenis intervensi Kolcaba adalah...",
    "options": [
      "Tindakan (1) termasuk Comfort Food for the Soul pada konteks sosiokultural; tindakan (2) termasuk Technical Comfort pada konteks fisik",
      "Kedua tindakan semata-mata menghasilkan fase Transcendence konteks lingkungan karena nyeri dada telah tertangani dengan obat jantung",
      "Tindakan (1) = Technical Comfort Measures hasilkan Relief Fisik; tindakan (2) = Coaching & Comfort Food for the Soul antar ke Ease Psikospiritual-Lingkungan",
      "Tindakan (1) menghasilkan Ease konteks psikospiritual, sedangkan tindakan (2) merupakan intervensi medis murni di luar taksonomi Kolcaba",
      "Kedua tindakan hanya menyasar relief fisik jangka pendek tanpa keterkaitan dengan dimensi ketenangan batin maupun suasana ruang perawatan"
    ],
    "correct": 2,
    "answerText": "Tindakan (1) = Technical Comfort Measures hasilkan Relief Fisik; tindakan (2) = Coaching & Comfort Food for the Soul antar ke Ease Psikospiritual-Lingkungan",
    "explanation": "Tajam memetakan matriks + jenis intervensi! Nitrogliserin/O2 = intervensi teknis nyelesain nyeri mendadak (Relief Fisik). Genggaman tangan + penjelasan jujur + redupin lampu = Comfort Food for the Soul & Coaching menuju Ease Psikospiritual-Lingkungan!",
    "chapter": "BAB 11",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 5,
    "text": "[HOTS] Sebuah puskesmas melaporkan kampanye 'Ayo Pakai Masker Respirator & Sarung Tangan Saat Menyemprot Pestisida' gagal total meski poster risiko keracunan & kanker sudah dipasang di tiap balai desa (pendekatan HBM). Setelah diobservasi, petani mengeluh masker gerah pengap, harga sarung tangan tebal mahal, dan mereka malu diejek teman karena dianggap 'sok kota'. Analisis dan desain ulang berbasis **HPM Nola Pender** yang paling tajam adalah...",
    "options": [
      "Tingkatkan frekuensi poster ancaman kanker yang lebih menakutkan karena kegagalan HBM menandakan rasa takut pekerja tani belum cukup tinggi",
      "HBM mentok hadapi hambatan nyata; pakai HPM dengan turunkan Perceived Barriers (masker sejuk/subsidi), ubah norma ketua tani, & atur jam pagi",
      "Ganti pendekatan edukasi dengan sanksi denda dari desa bagi petani tanpa respirator karena faktor situasional tidak berpengaruh pada perilaku",
      "Hentikan seluruh kampanye APD karena petani usia dewasa memiliki faktor personal biologis tetap yang sulit diubah lewat intervensi komunitas",
      "Fokuskan penyuluhan semata pada peningkatan Perceived Benefits individu tanpa memodifikasi kenyamanan jenis masker maupun jadwal penyemprotan"
    ],
    "correct": 1,
    "answerText": "HBM mentok hadapi hambatan nyata; pakai HPM dengan turunkan Perceived Barriers (masker sejuk/subsidi), ubah norma ketua tani, & atur jam pagi",
    "explanation": "Soal C5 agronursing klasik! Menambah rasa takut pas masalah aslinya adalah *panas/mahal (Barriers)* dan *takut diejek geng sawah (Interpersonal norm)* nggak bakal mempan. HPM ngeberesin akar hambatan + norma kelompok + situasi waktu kerja!",
    "chapter": "BAB 12",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 6,
    "text": "[HOTS] Dalam rapat kasus bangsal jiwa, seorang perawat muda melaporkan: 'Pak Rendi di kamar 4 masih masuk fase Orientasi karena hari ini dia tiba-tiba curiga lagi soal obatnya dan nanya-nanya ulang aturan jam kunjungan'. Seniornya meluruskan berdasarkan dinamika **Teori Peplau**. Penjelasan teoretis senior yang PALING tajam adalah...",
    "options": [
      "Penilaian perawat muda tepat karena setiap kali pasien curiga terhadap obat, seluruh fase sebelumnya gugur dan terapi diulang dari awal",
      "Kemunculan rasa curiga di hari keempat membuktikan pasien gagal mencapai fase Eksploitasi sehingga harus langsung dipindahkan ke unit lain",
      "Fase Peplau tidak satu arah kaku; stresor baru/ganti perawat bisa picu ulang kebutuhan rasa aman Orientasi-Identifikasi tanpa berarti gagal",
      "Kecurigaan terhadap obat merupakan tanda normal fase Resolusi yang menandakan pasien telah siap mengakhiri hubungan terapeutik hari itu",
      "Pada model Peplau, urusan kepatuhan obat berada di luar fase hubungan interpersonal sehingga cukup ditangani oleh dokter psikiatri ruangan"
    ],
    "correct": 2,
    "answerText": "Fase Peplau tidak satu arah kaku; stresor baru/ganti perawat bisa picu ulang kebutuhan rasa aman Orientasi-Identifikasi tanpa berarti gagal",
    "explanation": "Jebakan umum mahasiswa: ngira 4 fase Peplau itu kaku lurus 1->2->3->4 kayak ceklis. Padahal di dunia nyata, ia spiral/siklik dinamis! Kalau muncul krisis baru atau pergantian staf, pasien wajar butuh penguatan *trust* ala Orientasi-Identifikasi lagi.",
    "chapter": "BAB 13",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 7,
    "text": "[HOTS] Sebuah RSUD mencatat dalam 6 bulan terakhir angka infeksi saluran kemih akibat kateter (CAUTI) melonjak di ruang penyakit dalam. Kepala bidang keperawatan mendapati data: (1) jumlah perawat malam sering cuma 2 orang untuk 28 pasien; (2) stok set kateter steril sering terlambat dikirim gudang sehingga staf kadang terburu-buru; (3) audit evaluasi hanya berupa teguran lisan tiap ada kasus tanpa memeriksa alur kerja. Jika dibedah dengan **6 Langkah Analisis Sistem & Latent Conditions**, intervensi paling komprehensif dan berdampak adalah...",
    "options": [
      "Benahi Suprasistem-Input (rasio staf/buffer stok), Throughput (checklist lepas kateter/latih), & Negative Feedback audit non-blaming uji skala kecil",
      "Berikan teguran tertulis bagi seluruh perawat shift malam karena lonjakan CAUTI sepenuhnya bersumber dari kelalaian teknis masing-masing staf",
      "Terapkan langsung kebijakan pengurangan kateter secara serentak di seluruh sepuluh bangsal tanpa uji coba kecil maupun perbaikan stok set steril",
      "Fokuskan intervensi hanya pada penambahan poster langkah pemasangan kateter di dinding ruangan tanpa mengubah rasio staf dan alur audit",
      "Alihkan seluruh pemasangan dan pelepasan kateter urin kepada tim dokter jaga agar beban subsistem produksi keperawatan berkurang otomatis"
    ],
    "correct": 0,
    "answerText": "Benahi Suprasistem-Input (rasio staf/buffer stok), Throughput (checklist lepas kateter/latih), & Negative Feedback audit non-blaming uji skala kecil",
    "explanation": "Ini soal C5 sistem paripurna! Akar CAUTI di sini bertumpuk di Input (staf tipis, logistik telat), Throughput (terburu-buru tak ada pengingat lepas dini), dan rusaknya Feedback (cuma marah lisan). Solusinya harus nyentuh ketiga titik itu dan diuji coba bertahap!",
    "chapter": "BAB 14",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 8,
    "text": "[HOTS] Seorang peneliti membandingkan dua kelompok pasien PPOK: Kelompok A diberi aplikasi *tele-coaching* canggih (video latihan napas, log inhalasi, alarm pengingat), sedangkan Kelompok B mendapat pelatihan *teach-back* langsung + jadwal pengingat berbasis stiker kulkas yang melibatkan anggota keluarga serumah. Hasil riset 3 bulan menunjukkan pasien lansia desa di Kelompok B patuh 82%, jauh mengungguli Kelompok A (41%). Jika dianalisis lewat kerangka SCDNT Orem, akar perbedaannya terletak pada...",
    "options": [
      "Aplikasi tele-coaching terlalu murah sehingga pasien menilai intervensi digital kurang prestisius dibandingkan kunjungan tatap muka rutin",
      "Pasien PPOK secara biologis tidak mampu mempelajari teknik latihan pernapasan melalui media apa pun kecuali instruksi langsung dokter paru",
      "Hasil penelitian membuktikan pendekatan teknologi kesehatan sama sekali tidak kompatibel dengan konsep nursing agency menurut teori Orem",
      "Kelompok pembanding berhasil semata karena mendapat durasi waktu tatap muka lebih panjang tanpa keterkaitan dengan literasi maupun simbol",
      "Kesesuaian Nursing Design pada Basic Conditioning Factors (usia, literasi digital, keluarga) & manusia sebagai user of symbols sesuai konteks"
    ],
    "correct": 4,
    "answerText": "Kesesuaian Nursing Design pada Basic Conditioning Factors (usia, literasi digital, keluarga) & manusia sebagai user of symbols sesuai konteks",
    "explanation": "Analisis tajam menggabungkan BCF + filosofi user of symbols + nursing design: alat tercanggih pun kalah kalau nggak nyambung sama BCF (usia/literasi/akses) & simbol harian lansia desa. Stiker kulkas + keluarga jauh lebih pas sasaran.",
    "chapter": "BAB 8",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 9,
    "text": "[HOTS] Sebuah puskesmas menerapkan program kelas ibu hamil risiko tinggi berbasis *Roy Adaptation Model*. Bidan dan perawat mengklaim bahwa program mereka berstandar RAM hanya karena setiap pertemuan diadakan pengukuran tekanan darah, berat badan, dan pembagian buku KIA (kesehatan ibu anak). Mengapa klaim tersebut TIDAK memenuhi standar enam langkah keperawatan RAM secara utuh?",
    "options": [
      "Program sudah sah berstandar RAM penuh karena pengukuran fisik merupakan komponen paling objektif dan mewakili seluruh empat mode adaptasi",
      "Pengukuran fisik cuma sentuh sebagian Mode Fisiologis Langkah 1; belum kaji 3 mode lain, stimulus fokal-kontekstual-residual, maupun evaluasi adaptif",
      "Satu-satunya kekurangan program adalah belum membagikan kuesioner evaluasi kepuasan layanan kepada bidan pelaksana pada akhir pertemuan",
      "Teori Roy hanya mengharuskan pengkajian mode fisiologis pada layanan antenatal puskesmas, sedangkan tiga mode lainnya khusus bangsal jiwa",
      "Program cukup menambahkan penimbangan berat badan mingguan agar seluruh enam langkah proses keperawatan Roy Adaptation Model terpenuhi utuh"
    ],
    "correct": 1,
    "answerText": "Pengukuran fisik cuma sentuh sebagian Mode Fisiologis Langkah 1; belum kaji 3 mode lain, stimulus fokal-kontekstual-residual, maupun evaluasi adaptif",
    "explanation": "Banyak program lapangan ngaku pakai teori keperawatan padahal cuma ngecek tensi+BB! Di RAM, tensi/BB baru secuil mode fisiologis—kalau lupa cek citra tubuh hamil, pergeseran peran istri/ibu, dukungan keluarga, serta 3 kelas stimulusnya, itu belum RAM!",
    "chapter": "BAB 9",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 10,
    "text": "[HOTS] Seorang pasien kanker kolorektal pasca-kolostomi mengalami penurunan berat badan, menarik diri dari pengajian kampung karena malu bau kantong stoma, dan bertengkar dengan istrinya soal biaya pembelian kantong stoma yang tidak ditanggung penuh. Analisis sistemik paling lengkap dari kacamata Betty Neuman adalah...",
    "options": [
      "Seluruh keluhan pasien bersumber tunggal dari stressor ekstrapersonal biaya sehingga pemenuhan kantong gratis otomatis memulihkan nutrisi",
      "Penurunan berat badan dan konflik pasangan merupakan stressor primer independen yang cukup ditangani lewat pencegahan primer tanpa terapi",
      "Masalah pasien terbatas pada variabel psikologis dan spiritual sehingga tidak menyentuh garis pertahanan normal maupun variabel fisiologisnya",
      "Stressor ekstrapersonal (biaya) & intrapersonal (malnutrisi/stigma) perkuat interpersonal (konflik pasangan), ganggu serentak -> sekunder-tersier",
      "Penarikan diri dari pengajian merupakan mekanisme pertahanan fleksibel yang sehat sehingga keluarga tidak perlu dilibatkan dalam rekonstitusi"
    ],
    "correct": 3,
    "answerText": "Stressor ekstrapersonal (biaya) & intrapersonal (malnutrisi/stigma) perkuat interpersonal (konflik pasangan), ganggu serentak -> sekunder-tersier",
    "explanation": "Di kasus kompleks kayak gini, stressor intra-inter-ekstra saling ngegulung! Solusi sempit yang cuma urus fisiknya aja bakal gagal karena sosiokultural (malu ke pengajian), interpersonal (konflik istri), dan ekstrapersonal (biaya kantong) ikut mengguncang Normal Line.",
    "chapter": "BAB 10",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 11,
    "text": "[HOTS] Seorang pasien gagal ginjal kronis menolak opsi cuci darah meski ureum sudah sangat tinggi karena mengira biaya sepenuhnya ditanggung pribadi dan takut menyusahkan anak-anaknya. Perawat yang keliru menyimpulkan 'pasien tidak nyaman secara fisik saja' akan gagal melihat akar persoalan. Berdasar kerangka lengkap Kolcaba, letak sumbatan terbesarnya adalah...",
    "options": [
      "Pasien telah mencapai tingkat kenyamanan Transcendence penuh sehingga penolakan cuci darah merupakan bentuk Health-Seeking Behavior optimal",
      "Hambatan pasien semata berasal dari ketidaknyamanan fisik ruang hemodialisis yang dapat selesai cukup dengan mengganti kursi tindakan baru",
      "Dalam teori Kolcaba, faktor biaya dan kekhawatiran terhadap anak berada di luar variabel penyela sehingga bukan fokus pengkajian perawat",
      "Penolakan cuci darah menunjukkan kegagalan intervensi Technical Comfort fisik akibat dosis obat diuretik sebelumnya kurang sesuai indikasi",
      "Ketidaknyamanan Sosiokultural-Psikospiritual & Intervening Variable finansial menahan Enhanced Comfort hingga muncul hambatan Health-Seeking"
    ],
    "correct": 4,
    "answerText": "Ketidaknyamanan Sosiokultural-Psikospiritual & Intervening Variable finansial menahan Enhanced Comfort hingga muncul hambatan Health-Seeking",
    "explanation": "Ini soal C5 yang keren: penolakan terapi (HSB negatif) sering kali bukan gara-gara nggak ngerti fisik atau nggak sayang nyawa, melainkan sumbatan di variabel intervening finansial & beban sosiokultural-psikospiritual. Begitu perawat meluruskan info jaminan sosial & ngebahas kekhawatiran keluarga (Coaching + Sosiokultural), Enhanced Comfort naik dan HSB bisa berubah!",
    "chapter": "BAB 11",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 12,
    "text": "[HOTS] Perawat di klinik kardiologi membandingkan dua pasien hipertensi yang sama-sama menandatangani komitmen jalan pagi 30 menit. Pasien K gagal di hari ke-3 karena memilih nonton pertandingan bola larut malam lalu kesiangan; Pasien L gagal di hari ke-3 karena toko tempatnya bekerja mendadak minta lembur inventaris stok subuh sampai sore. Jika perawat memakai strategi tindak lanjut yang **sama persis** buat keduanya, di mana letak kekeliruan konseptualnya menurut Blok 3 HPM?",
    "options": [
      "Keduanya mengalami Immediate Competing Demands identik berdasar kendali rendah sehingga sama-sama membutuhkan penjadwalan ulang kerja",
      "Pasien K dan Pasien L sama-sama terhambat rendahnya Perceived Benefits olahraga sehingga cukup diberi ulang materi bahaya hipertensi berat",
      "Pasien K terhambat Competing Preferences (kontrol tinggi -> kelola godaan/jadwal hobi); Pasien L Competing Demands (kontrol rendah -> gerak mikro)",
      "Pasien L menunjukkan komitmen lebih rendah daripada Pasien K karena membiarkan tuntutan kerja harian mengalahkan janji jalan pagi rutin",
      "Hambatan Pasien K tergolong Situational Influences eksternal mutlak, sedangkan hambatan Pasien L murni termasuk faktor biologis personal"
    ],
    "correct": 2,
    "answerText": "Pasien K terhambat Competing Preferences (kontrol tinggi -> kelola godaan/jadwal hobi); Pasien L Competing Demands (kontrol rendah -> gerak mikro)",
    "explanation": "Bedain *Preferences* (Pasien K milih begadang nonton bola -> high control) vs *Demands* (Pasien L kena tugas lembur kerja -> low control)! Menyamakan resep solusi bakal gagal: Pasien K diajak atur prioritas & reward, Pasien L diajak cari celah gerak 10 menit x 3 di sela shift kerja.",
    "chapter": "BAB 12",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 13,
    "text": "[HOTS] Pasien A mengalami **kecemasan berat-panik** karena baru mendengar hasil biopsi ganas; Pasien B mengalami **kecemasan ringan** menjelang kontrol rutin diabetes sambil membawa buku catatan pertanyaan. Analisis perbedaan intervensi komunikasi Peplau yang paling tepat untuk keduanya adalah...",
    "options": [
      "Keduanya membutuhkan sesi pengajaran mendalam panjang yang sama pada pertemuan pertama agar cepat memahami rencana pengobatan lanjutan",
      "Pasien A lapang persepsi menyempit (butuh hadir tenang, kurangi stimulasi, kalimat pendek); Pasien B energi produktif belajar (Teacher/Resource)",
      "Pasien A berada pada fase Resolusi ideal untuk diberi brosur lengkap, sedangkan Pasien B harus ditunda edukasinya hingga kecemasan nol",
      "Perawat sebaiknya langsung mengaktifkan peran Surrogate bagi Pasien B dan peran Technical Expert penuh bagi Pasien A tanpa menurunkan panik",
      "Kecemasan ringan Pasien B berbahaya karena menyempitkan fokus belajar sehingga harus diredakan total sebelum diskusi manajemen diabetes"
    ],
    "correct": 1,
    "answerText": "Pasien A lapang persepsi menyempit (butuh hadir tenang, kurangi stimulasi, kalimat pendek); Pasien B energi produktif belajar (Teacher/Resource)",
    "explanation": "Keren banget mengaitkan *tingkat kecemasan* dengan *strategi komunikasi*! Cemas ringan (Pasien B) justru energi belajar emas (siap diskusi panjang). Cemas berat/panik (Pasien A) bikin otak buntu nerima detail—stabilkan dulu perasaannya!",
    "chapter": "BAB 13",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 14,
    "text": "[HOTS] Perhatikan rantai peristiwa di unit rawat inap RS swasta berikut: *Target efisiensi manajemen memotong 20% staf perawat bangsal -> beban perawat tersisa naik -> waktu edukasi pulang (discharge planning) dipangkas -> pasien gagal jantung bingung aturan cairan & obat -> angka masuk ulang IGD dalam 14 hari melonjak tajam -> ruang rawat penuh terus -> biaya operasional & kelelahan staf makin parah*. Dalam teori sistem dan **Meyer & O’Brien-Pallas (2010)**, fenomena ini menunjukkan...",
    "options": [
      "Keberhasilan Negative Feedback yang menstabilkan struktur biaya rumah sakit dengan sedikit penyesuaian normal pada mutu pelayanan bangsal",
      "Keseimbangan dinamis Open System jangka panjang di mana penurunan staf otomatis diimbangi oleh peningkatan efisiensi kerja alami perawat",
      "Dampak eksternal murni dari perubahan demografi pasien rawat inap yang tidak memiliki kaitan langsung dengan kebijakan pengurangan 20% staf",
      "Kegagalan efisiensi semu pemicu Positive/Reinforcing Feedback Loop negatif keselamatan, gerogoti Nursing Production & Outputs tertunda (time delay)",
      "Gangguan subsistem batas (Boundary Subsystem) sesaat yang akan pulih sendiri dalam satu minggu tanpa memengaruhi luaran klinis organisasi"
    ],
    "correct": 3,
    "answerText": "Kegagalan efisiensi semu pemicu Positive/Reinforcing Feedback Loop negatif keselamatan, gerogoti Nursing Production & Outputs tertunda (time delay)",
    "explanation": "Tajam banget! Memotong staf kelihatan 'hemat' di neraca gaji bulan ini, tapi lewat *time delay* dan *reinforcing loop*, ia nyiptain gelombang rawat ulang mahal + perawat resign yang bikin organisasi rugi dua kali lipat!",
    "chapter": "BAB 14",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 15,
    "text": "[HOTS] Di ruang rawat inap anak, bayi usia 8 bulan dirawat karena bronkopneumonia berat dengan napas cepat dan infus terpasang. Sang ibu mendampingi 24 jam namun mengalami gangguan kecemasan berat dan baru saja mendapat berita ayah kandungnya meninggal di kampung, sehingga ibu terus menangis dan gemetar saat menggendong. Manakah keputusan desain sistem keperawatan Orem yang PALING akurat secara bersamaan?",
    "options": [
      "Defisit ganda pada bayi & melemahnya Dependent-Care Agency ibu; terapkan partly/wholly compensatory sementara + psychological support & keluarga",
      "Pertahankan penuh peran ibu merawat bayi sendirian tanpa bantuan kompensatori agar dependent-care agency ibu tetap terlatih selama rawat",
      "Terapkan sistem supportive-educative murni pada bayi usia delapan bulan dengan menyerahkan seluruh pemantauan infus pada keluarga inti",
      "Alihkan seluruh kebutuhan bayi ke sistem wholly compensatory permanen sambil melarang ibu mendampingi di ruang rawat hingga bayi dipulangkan",
      "Fokuskan intervensi hanya pada pemenuhan universal requisite oksigenasi bayi tanpa mengevaluasi kelelahan dan kecemasan dependent-care ibu"
    ],
    "correct": 0,
    "answerText": "Defisit ganda pada bayi & melemahnya Dependent-Care Agency ibu; terapkan partly/wholly compensatory sementara + psychological support & keluarga",
    "explanation": "Ini puncak analisis Theory of Dependent-Care! Jangan pisahkan bayi dengan kondisi caregiver-nya: krisis duka akut meruntuhkan dependent-care agency ibu. Perawat masuk menutup gap klinis bayi sekaligus menyangga psikologis ibu & jaringan keluarga.",
    "chapter": "BAB 8",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 16,
    "text": "[HOTS] Seorang pengungsi pria berusia 45 tahun korban erupsi gunung berapi mengalami luka bakar ringan di lengan (sudah membaik), namun menolak makan dari dapur umum dan terus menyendiri di tenda sambil mengulang kalimat, 'Semua ternak dan kebun kopiku habis, aku bukan kepala keluarga yang layak lagi.' Dua perawat berdiskusi: Perawat X langsung mendaftarkannya ke pelatihan kerja baru besok pagi agar produktif; Perawat Y menilai ia butuh dukungan berduka (cognator) dulu dan mengkaji apa alasan kultural/keyakinan yang membuatnya menolak makanan tenda. Dilihat dari urutan proses dan konsep *Stimulus Residual-Kontekstual* Roy, pendekatan Perawat Y lebih unggul karena...",
    "options": [
      "Perawat X lebih tepat menerapkan RAM karena langsung mengoreksi perilaku makan tidak efektif agar fungsi fisiologis pengungsi cepat pulih",
      "Perawat Y terapkan Langkah 2 RAM menggali stimulus kontekstual-residual (hilang nafkah/identitas & budaya makan) + perkuat cognator dulu",
      "Kedua perawat sama-sama keliru karena penolakan makan pasca-erupsi semata merupakan gangguan regulator saluran cerna akibat luka bakar",
      "Perawat Y menunda intervensi adaptif terlalu lama padahal perubahan fungsi peran pencari nafkah harus segera dipaksakan sejak minggu pertama",
      "Kasus pengungsi tersebut tidak cocok dikaji dengan RAM karena teori Roy hanya berlaku bagi pasien penyakit kronis di fasilitas rumah sakit"
    ],
    "correct": 1,
    "answerText": "Perawat Y terapkan Langkah 2 RAM menggali stimulus kontekstual-residual (hilang nafkah/identitas & budaya makan) + perkuat cognator dulu",
    "explanation": "Intervensi prematur ('langsung daftar kerja besok pagi' saat identitas diri masih hancur & alasan penolakan makan belum digali) sering gagal di lapangan! Perawat Y menyentuh Langkah 2 ( stimulus & makna budaya) + Mode Konsep Diri terlebih dulu.",
    "chapter": "BAB 9",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 17,
    "text": "[HOTS] Dalam rapat komite keselamatan rumah sakit, terjadi tiga insiden salah beri obat di ruang bedah dalam satu bulan. Direktur hampir memecat tiga perawat pelaksana dengan dalih 'kurang teliti'. Kalau kamu memakai argumen **Neuman Systems Model** pada sistem organisasi RS untuk membela dan memperbaiki mutu, argumen mana yang paling telak?",
    "options": [
      "Pemecatan tiga perawat merupakan pencegahan primer paling tegas guna memberi efek jera sekaligus melindungi normal line of defense organisasi",
      "Insiden salah obat berulang di bangsal bedah semata merupakan stressor intrapersonal perawat sehingga tidak terkait dengan lingkungan kerja",
      "Cukup mengadakan pelatihan ulang pembacaan label obat selama dua jam tanpa mengubah rasio jaga 1:16 maupun pencahayaan lemari penyimpanan",
      "Pecat individu cuma sentuh gejala tanpa benahi stressor ekstrapersonal & sistem (rasio 1:16, cahaya, interupsi); perlu perbaikan primer + tim",
      "Penerapan pencegahan tersier berupa audit tahunan sudah memadai tanpa perlu memperbaiki celah sistem yang menipiskan garis pertahanan staf"
    ],
    "correct": 3,
    "answerText": "Pecat individu cuma sentuh gejala tanpa benahi stressor ekstrapersonal & sistem (rasio 1:16, cahaya, interupsi); perlu perbaikan primer + tim",
    "explanation": "Tajam banget! Klien di Neuman bisa berupa organisasi/unit perawat. Menuduh individu doang (blaming) mengabaikan stressor ekstrapersonal sistemik (rasio staf, tata letak obat mirip, interupsi)—tanpa benahi stressor sistem, perawat baru pun bakal terpeleset di lubang yang sama!",
    "chapter": "BAB 10",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 18,
    "text": "[HOTS] Perawat di bangsal bedah mau mengklaim bahwa program baru 'Jam Hening Malam + Pijat Punggung 10 Menit' sukses secara teori Kolcaba, bukan cuma bikin pasien ngantuk. Bukti terkuat berantai sampai ke level *Institutional Integrity* yang wajib mereka tunjukkan dalam audit adalah...",
    "options": [
      "Skor GCQ naik (Enhanced Comfort) -> analgesik turun & mobilisasi cepat (HSBs) -> lama rawat turun & mutu naik tanpa beban lembur (Institutional Integrity)",
      "Pasien tampak tertidur lebih cepat setelah pijat punggung sepuluh menit tanpa perlu mengukur perubahan skor GCQ maupun pemakaian analgesik",
      "Kenaikan jumlah pujian lisan dari keluarga pasien saat jam besuk siang tanpa keterkaitan dengan mobilisasi dini maupun lama hari rawat inap",
      "Penurunan anggaran pembelian obat tidur bangsal semata meskipun beban lembur perawat jaga malam meningkat drastis demi menjalankan program",
      "Pemenuhan dokumentasi daftar hadir pelaksanaan pijat punggung pada seluruh pasien bedah tanpa mengevaluasi perbedaan kenyamanan pre-post"
    ],
    "correct": 0,
    "answerText": "Skor GCQ naik (Enhanced Comfort) -> analgesik turun & mobilisasi cepat (HSBs) -> lama rawat turun & mutu naik tanpa beban lembur (Institutional Integrity)",
    "explanation": "Rantai pembuktian Kolcaba itu empiris dan nyambung sampai ujung: Enhanced Comfort terukur -> memicu HSB nyata (pemulihan/mobilisasi lebih oke) -> berujung pada efisiensi, keselamatan, dan integritas institusi!",
    "chapter": "BAB 11",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 19,
    "text": "[HOTS] Sebuah studi menemukan korelasi aneh di sebuah pabrik: pekerja yang baru ikut penyuluhan justru punya *Perceived Benefits* sangat tinggi (skor 9/10), tapi **Perceived Barriers**-nya tetap tinggi dan **Activity-Related Affect**-nya negatif karena sesi olahraga pabrik digelar jam 12 siang di halaman aspal panas tanpa kanopi dan disaksikan atasan dengan wajah mengawasi. Apa yang diprediksi model revisi Pender dalam 3 bulan ke depan bila tak ada perubahan?",
    "options": [
      "Tingginya Perceived Benefits otomatis menjamin kepatuhan jangka panjang pekerja pabrik meskipun rasa malu dan suhu panas tetap tinggi",
      "Kegagalan partisipasi semata disebabkan durasi penyuluhan awal kurang panjang sehingga pabrik cukup mengulang ceramah risiko penyakit lagi",
      "Activity-Related Affect tidak memiliki pengaruh terhadap Self-Efficacy selama pekerja memahami manfaat ilmiah senam dan pemeriksaan rutin",
      "Hambatan fisik ruang panas termasuk faktor personal biologis tetap yang tidak dapat diintervensi melalui pendekatan Health Promotion Model",
      "Benefits tinggi kalah telak oleh Barriers berat & Afek negatif (malu/panas/tertekan), menggerus Self-Efficacy hingga partisipasi merosot drastis"
    ],
    "correct": 4,
    "answerText": "Benefits tinggi kalah telak oleh Barriers berat & Afek negatif (malu/panas/tertekan), menggerus Self-Efficacy hingga partisipasi merosot drastis",
    "explanation": "HPM memprediksi dengan akurat kegagalan program formalistik! Tahu manfaat (Benefits) tapi pengalamannya nyiksa & diawasi (Affect negatif + Situational buruk + Barriers tinggi) pasti rontok begitu pengawasan kendor.",
    "chapter": "BAB 12",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 20,
    "text": "[HOTS] Sebuah layanan konseling keperawatan daring (*telehealth*) untuk pasien depresi ringan berjalan lancar di awal, tetapi di sesi ke-4 pasien mengirim pesan chat tengah malam: 'Sus, kamu satu-satunya temanku yang ngertiin aku, boleh minta nomor WA pribadimu biar kita curhat santai kapan aja?'. Langkah berbasis prinsip **Peplau** yang paling etis dan terapeutik adalah...",
    "options": [
      "Membalas pesan tengah malam lewat nomor pribadi agar pasien merasa sangat diperhatikan dan tidak pernah merasa sendirian di luar sesi",
      "Langsung memutus layanan konseling secara sepihak tanpa penjelasan karena pengiriman pesan malam melanggar kontrak profesional telehealth",
      "Balas di jam resmi dengan validasi empatik kesepiannya, tegaskan hangat batas profesional & kontrak kanal, & gali dukungan sosial nyata",
      "Mengabaikan pesan pasien pada sesi berikutnya dan berpura-pura tidak membaca agar batas hubungan profesional terjaga tanpa percakapan canggung",
      "Mengajak pasien bertemu di kafe luar klinik pada akhir pekan untuk melanjutkan sesi konseling agar kecemasan depresi ringannya cepat pulih"
    ],
    "correct": 2,
    "answerText": "Balas di jam resmi dengan validasi empatik kesepiannya, tegaskan hangat batas profesional & kontrak kanal, & gali dukungan sosial nyata",
    "explanation": "Menjaga *boundaries* nggak boleh kasar dan menghukum, tapi juga nggak boleh lembek jadi luluh! Validasi perasaan kesepiannya (tanpa penolakan dingin), tegaskan lagi kontrak batas aman telehealth, dan alihkan ke penguatan jaringan dukungan sosial nyata pasien!",
    "chapter": "BAB 13",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 21,
    "text": "[HOTS] Sebuah puskesmas membeli aplikasi pemantauan hipertensi digital. Manajer dengan bangga melaporkan *Output* 95% warga lansia sudah didaftarkan akunnya oleh cucu mereka. Namun 4 bulan kemudian evaluasi menunjukkan tekanan darah warga desa tidak membaik dan hanya 8% yang benar-benar mengisi data rutin. Jika dianalisis menggunakan **Pendekatan Sistem (BAB 14)** bersama **HPM Pender (BAB 12)**, titik putus paling krusial antara *Output* dan *Outcome* adalah...",
    "options": [
      "Program sudah sukses besar karena pendaftaran 95% akun oleh cucu membuktikan seluruh sasaran lansia telah terhubung dengan sistem digital",
      "Kegagalan pemakaian aktif semata berasal dari rendahnya kemauan pribadi lansia sehingga puskesmas cukup mengirim notifikasi pengingat lebih sering",
      "Masalah tersebut hanya terjadi pada komponen Output akhir sehingga desain antarmuka aplikasi maupun dukungan kader posbindu tidak perlu diubah",
      "Teknologi cuma dorong daftar akun (Output) tanpa desain Throughput ramah lansia & dukungan situasional-interpersonal (kader & literasi digital)",
      "Solusi terbaik adalah mewajibkan cucu pasien mengisi data tekanan darah harian dari jarak jauh tanpa perlu pemeriksaan langsung di posbindu"
    ],
    "correct": 3,
    "answerText": "Teknologi cuma dorong daftar akun (Output) tanpa desain Throughput ramah lansia & dukungan situasional-interpersonal (kader & literasi digital)",
    "explanation": "Pembeda fatal antara *Output* ('95% punya akun!') dan *Outcome* ('tensi terkontrol!') di proyek digitalisasi kesehatan! Kalau sistem aplikasi nggak manusiawi buat lansia desa dan putus dari pendampingan kader nyata (*Throughput*), dia cuma jadi monumen akun mati.",
    "chapter": "BAB 14",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 22,
    "text": "[HOTS] Perawat komunitas mengevaluasi kegagalan program kontrol gula darah di wilayah perkebunan sawit. Temuannya: (1) Pekerja paham bahaya DM dan bisa pakai alat cek gula, (2) Klinik buka jam 08.00–13.00 saat pekerja masih di tengah kebun tanpa kendaraan umum, (3) Biaya potong gaji kalau izin berobat siang hari. Bila mengkritisi keterbatasan penerapan teori Orem di kasus ini, pernyataan yang PALING tajam adalah...",
    "options": [
      "Perawat harus memperbanyak sesi edukasi supportive-educative berulang karena pekerja perkebunan terbukti belum mempraktikkan kontrol gula",
      "Kendala bukan edukasi individu tapi faktor struktural layanan & ekonomi (10 BCF); solusi supportive-educative semata jatuh ke menyalahkan korban",
      "Kegagalan program membuktikan pekerja perkebunan sawit membutuhkan sistem wholly compensatory permanen di ruang rawat inap rumah sakit",
      "Ketersediaan fasilitas layanan dan kondisi ekonomi keluarga berada di luar sepuluh Basic Conditioning Factors dalam kerangka teori Orem",
      "Intervensi cukup difokuskan pada pembagian buku catatan gula darah baru agar self-care agency masing-masing pekerja meningkat secara mandiri"
    ],
    "correct": 1,
    "answerText": "Kendala bukan edukasi individu tapi faktor struktural layanan & ekonomi (10 BCF); solusi supportive-educative semata jatuh ke menyalahkan korban",
    "explanation": "Kritis banget! Kamu bisa bedain kapan masalahnya defisit pengetahuan (butuh teaching) vs kapan hambatannya struktural (jam klinik bentrok jam kerja & sanksi gaji). Solusinya harus menyasar BCF struktural—misal layanan jemput bola sore di pos perkebunan & advokasi cuti berobat.",
    "chapter": "BAB 8",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 23,
    "text": "[HOTS] Dalam rapat manajemen mutu RS, direktur keperawatan melaporkan konflik antara dua tim bangsal bedah: Tim Perawat Senior mempertahankan format catatan kertas lama demi kejelasan struktur shift (*Stabilizer*), sementara Tim Perawat Muda memaksa transisi instan serba aplikasi tablet (*Innovator*) hingga menyebabkan beberapa kesalahan input obat saat jam sibuk. Menggunakan analogi *Group Adaptive Subsystem* Callista Roy, keputusan paling bijak untuk mengembalikan level adaptasi *Integrated* organisasi adalah...",
    "options": [
      "Memenangkan penuh Tim Perawat Muda dan menghapus seketika seluruh formulir kertas mulai esok pagi demi mengejar efisiensi inovasi digital",
      "Mempertahankan penuh format catatan kertas Tim Perawat Senior dan membatalkan seluruh proyek tablet agar kestabilan bangsal tidak terganggu",
      "Sinergikan fungsi Stabilizer & Innovator lewat uji tablet bertahap (pendampingan lintas generasi & cadangan aman saat sibuk) jaga keselamatan",
      "Memisahkan bangsal bedah menjadi dua kubu permanen di mana sebagian memakai kertas selamanya dan sebagian lain memakai tablet tanpa sinkronisasi",
      "Menyerahkan keputusan pemilihan alat dokumentasi sepenuhnya kepada vendor penyedia perangkat lunak tanpa melibatkan kedua tim perawat tersebut"
    ],
    "correct": 2,
    "answerText": "Sinergikan fungsi Stabilizer & Innovator lewat uji tablet bertahap (pendampingan lintas generasi & cadangan aman saat sibuk) jaga keselamatan",
    "explanation": "Jebakan umum: dikira Stabilizer itu 'kolot jahat' dan Innovator 'selalu bener'! Di RAM, kelompok butuh KEDUANYA seimbang—Innovator mendorong kemajuan, Stabilizer menjaga struktur & keselamatan supaya perubahan nggak bikin eror klinis.",
    "chapter": "BAB 9",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 24,
    "text": "[HOTS] Seorang petani tembakau 48 tahun kena *Green Tobacco Sickness* (pusing, muntah, bradikardia akibat nikotin daun basah) lalu pulih setelah infus & istirahat di puskesmas (reconstitution tercapai lebih rendah karena masih gampang pusing kalau terik). Manakah rencana jangka panjang yang membedakan dengan tegas batas antara **Secondary** dan **Tertiary Prevention** pada kasus lanjutan ini?",
    "options": [
      "Muntah-bradikardia baru = Pencegahan Sekunder; adaptasi jam panen pagi, rompi anti-tembus, & pantau stamina mingguan pasca-pulih = Tersier",
      "Keduanya masuk kategori Pencegahan Primer murni karena keracunan nikotin daun basah dapat dicegah sebelum petani memasuki lahan tembakau",
      "Pemberian infus darurat di puskesmas termasuk Pencegahan Tersier, sedangkan penyediaan rompi anti-tembus pascapulih termasuk Sekunder",
      "Adaptasi jam panen pagi dan pemantauan stamina pascapulih berada di luar model Neuman karena menyangkut lingkungan kerja pertanian",
      "Seluruh rangkaian penanganan dari infus akut hingga pemakaian rompi pelindung termasuk Pencegahan Sekunder selama pasien tetap bertani"
    ],
    "correct": 0,
    "answerText": "Muntah-bradikardia baru = Pencegahan Sekunder; adaptasi jam panen pagi, rompi anti-tembus, & pantau stamina mingguan pasca-pulih = Tersier",
    "explanation": "Jebakan klasik UAS: bedain kekambuhan gejala aktif vs jaga kestabilan pasca-stabilisasi! Gejala aktif muncul lagi -> langsung Pencegahan Sekunder. Kalau udah masuk fase stabil pascapulih dan kita atur ulang pola kerja/pelindung biar nggak relaps & hemat energi -> itu Pencegahan Tersier!",
    "chapter": "BAB 10",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 25,
    "text": "[HOTS] Seorang pasien lansia dengan kanker paru stadium IV meminta agar tidak dipasang ventilator invasif bila kondisinya memburuk, memilih tetap sadar secukupnya di kamar tenang sambil didampingi istri dan anak-anaknya membaca doa, dan nyerinya cukup dikontrol analgesik terukur. Menurut Kolcaba, keputusan pasien tersebut menunjukkan...",
    "options": [
      "Kegagalan total asuhan keperawatan karena tujuan tunggal teori Kolcaba adalah memperpanjang usia biologis pasien melalui ventilator invasif",
      "Pelanggaran etika profesional perawat karena memilih tetap sadar di kamar tenang berarti pasien menolak upaya pencapaian Enhanced Comfort",
      "Keputusan tersebut hanya menyangkut dimensi kenyamanan fisik lingkungan tanpa keterkaitan dengan aspek psikospiritual maupun sosiokultural",
      "Bentuk hambatan perilaku kesehatan negatif yang harus diubah oleh tim medis agar pasien bersedia menjalani pemasangan alat bantu napas penuh",
      "Harmonisasi otonomi pasien, Transcendence Psikospiritual-Sosiokultural, & pencapaian Peaceful Death sebagai wujud sah Health-Seeking Behaviors"
    ],
    "correct": 4,
    "answerText": "Harmonisasi otonomi pasien, Transcendence Psikospiritual-Sosiokultural, & pencapaian Peaceful Death sebagai wujud sah Health-Seeking Behaviors",
    "explanation": "Salah satu keagungan Comfort Theory Kolcaba di paliatif adalah pengakuan bahwa *Peaceful Death* (kematian tenang bermartabat sesuai nilai & otonomi pasien) adalah bentuk HSB yang sah ketika kuratif sudah di ujung batas!",
    "chapter": "BAB 11",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 26,
    "text": "[HOTS] Seorang aktivis kesehatan masyarakat mengkritik penggunaan mentah-mentah *Health Promotion Model* pada buruh lepas berpenghasilan di bawah upah minimum yang tinggal di kawasan kumuh tanpa air bersih maupun akses pangan segar murah. Bagaimana cara perawat keperawatan komunitas *menjawab sekaligus menyempurnakan* praktik HPM agar tetap etis dan berkeadilan sosial?",
    "options": [
      "Padukan penguatan agensi Blok 2 individu/keluarga dengan advokasi struktural & Situational Influences (pangan murah, taman aman, jam layak)",
      "Tetap terapkan HPM murni pada kesadaran individu buruh lepas karena keterbatasan upah dan lingkungan kumuh tidak memengaruhi komitmen aksi",
      "Hentikan seluruh program promosi kesehatan bagi buruh berpenghasilan rendah karena HPM hanya dapat dipakai pada masyarakat berpenghasilan tinggi",
      "Fokuskan intervensi semata pada pengukuran Perceived Benefits olahraga harian tanpa menyentuh faktor ketersediaan pangan sehat maupun jam kerja",
      "Gantikan HPM sepenuhnya dengan pendekatan ancaman penyakit akut agar buruh lepas terpaksa menyisihkan upah untuk membeli suplemen kesehatan"
    ],
    "correct": 0,
    "answerText": "Padukan penguatan agensi Blok 2 individu/keluarga dengan advokasi struktural & Situational Influences (pangan murah, taman aman, jam layak)",
    "explanation": "Ini sintesis kritis langsung dari bagian Etika Keadilan Sosial buku BAB 12! HPM jangan dipakai jadi alat 'nyalahin individu kurang tekad' pas strukturnya memang nggak ramah sehat. Perawat pakai HPM sambil dorong perbaikan lingkungan & kebijakan!",
    "chapter": "BAB 12",
    "pack": "uas-latihan",
    "type": "konsep-aplikasi"
  },
  {
    "id": 27,
    "text": "[HOTS] Perawat membandingkan dua catatan *Process Recording* mahasiswa. Mahasiswa X menulis: *Pasien menangis takut kakinya diamputasi -> Mahasiswa menjawab 'Bapak tenang saja, dokter di sini hebat-hebat, pasti sembuh seperti semula!' -> Pasien terdiam memalingkan muka ke tembok*. Evaluasi kritis berbasis **Teori Peplau** terhadap kegagalan respons Mahasiswa X adalah...",
    "options": [
      "Mahasiswa X sudah menjalankan peran Counselor secara optimal karena kalimat penenang singkat langsung meredakan tangisan pasien saat itu",
      "Respons Mahasiswa X mencerminkan teknik klarifikasi aktif yang efektif pada fase Eksploitasi guna mempercepat penerimaan rencana amputasi",
      "Pernyataan tersebut merupakan bentuk peran Teacher yang tepat untuk menjelaskan secara ilmiah bahwa prosedur bedah modern tidak menyakitkan",
      "Mahasiswa X telah menerapkan fase Resolusi secara dini agar pasien segera mandiri mengelola rasa takutnya tanpa bergantung pada perawat",
      "Mahasiswa X terjebak teknik non-terapeutik false reassurance demi redakan cemas diri, bukan empati/refleksi/tanya terbuka (peran Counselor)"
    ],
    "correct": 4,
    "answerText": "Mahasiswa X terjebak teknik non-terapeutik false reassurance demi redakan cemas diri, bukan empati/refleksi/tanya terbuka (peran Counselor)",
    "explanation": "Insight *Process Recording* yang tajam: sering kali kalimat 'tenang pasti beres!' itu bukan untuk menenangkan pasien, melainkan supaya *si perawat cepat kabur dari suasana canggung melihat tangis pasien*. Hasilnya pasien merasa nggak didengar dan langsung menutup diri!",
    "chapter": "BAB 13",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 28,
    "text": "[HOTS] Di tingkat nasional, Pemerintah menerbitkan regulasi kuat tentang keselamatan pasien dan hak praktik perawat (**UU No. 38 Tahun 2014**), namun di satu rumah sakit daerah pasien masih sering terlambat ditangani saat serah terima shift dan perawat takut melaporkan kesalahan nyaris cedera (*near-miss*). Menurut kerangka **Hierarki Sistem & Shode–Voich (Wujud Abstrak vs Konkret)**, penyebab utama kesenjangan antara aturan bagus di atas kertas dan kenyataan bangsal adalah...",
    "options": [
      "Penerbitan undang-undang tingkat nasional otomatis menjamin perubahan praktik bangsal sehingga masalah rumah sakit cukup ditunggu satu tahun",
      "Kegagalan kepatuhan semata disebabkan kelemahan rumusan pasal undang-undang tanpa keterkaitan dengan proses kerja maupun budaya unit RS",
      "Solusi tercepat adalah menempelkan salinan lengkap pasal undang-undang di setiap koridor tanpa membenahi alur kerja maupun rapat keselamatan",
      "Aturan Suprasistem (Makro) belum diterjemahkan ke desain proses Throughput bangsal (Meso) & budaya keselamatan non-blaming (Wujud Abstrak)",
      "Sistem rumah sakit merupakan sistem tertutup independen sehingga regulasi nasional di suprasistem tidak memiliki jalur input ke ruang rawat"
    ],
    "correct": 3,
    "answerText": "Aturan Suprasistem (Makro) belum diterjemahkan ke desain proses Throughput bangsal (Meso) & budaya keselamatan non-blaming (Wujud Abstrak)",
    "explanation": "UU bagus di Suprasistem belum otomatis jadi pasien aman di bangsal kalau budaya internal tim (*Wujud Abstrak*) masih penuh rasa takut disalahkan dan SOP operan nggak tertata di alur harian!",
    "chapter": "BAB 14",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 29,
    "text": "[HOTS] Perhatikan 4 langkah aktivitas klinik seorang perawat di ruang penyakit dalam: (P) Menilai bahwa skor kemampuan mandi & berobat pasien hipertensi-gout hanya memenuhi 40% dari tuntutan hariannya akibat nyeri sendi akut; (Q) Menetapkan pembagian peran di mana perawat memberi kompres & obat nyeri sementara pasien tetap menyisir rambut serta minum sendiri; (R) Mengajarkan alternatif gerakan ergonomis bersama fisioterapis dan menyiapkan rencana kontrol puskesmas; (S) Mengukur kembali apakah persentase kebutuhan terpenuhi naik ke 85% setelah hari ke-4. Urutan operasi klinis Orem yang tepat untuk P-Q-R-S adalah...",
    "options": [
      "P = Operasi Preskriptif, Q = Operasi Diagnostik, R = Manajemen Kasus, S = Operasi Regulatori/Penanganan",
      "P = Operasi Regulatori, Q = Manajemen Kasus, R = Operasi Diagnostik, S = Operasi Preskriptif",
      "P = Operasi Diagnostik, Q = Operasi Preskriptif, R = Operasi Regulatori/Penanganan, S = Manajemen Kasus & Evaluasi",
      "P = Manajemen Kasus, Q = Operasi Regulatori, R = Operasi Preskriptif, S = Operasi Diagnostik",
      "P = Operasi Diagnostik, Q = Operasi Regulatori, R = Operasi Preskriptif, S = Evaluasi Input Lingkungan"
    ],
    "correct": 2,
    "answerText": "P = Operasi Diagnostik, Q = Operasi Preskriptif, R = Operasi Regulatori/Penanganan, S = Manajemen Kasus & Evaluasi",
    "explanation": "Bedakan tegas 4 Clinical Operations di PPT TM 9: menghitung gap demand vs agency itu Diagnostik (P); merancang sistem & bagi tugas itu Preskriptif (Q); mengeksekusi tindakan & edukasi itu Regulatori (R); mengoordinasi transisi & cek ulang pencapaian itu Case Management (S).",
    "chapter": "BAB 8",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 30,
    "text": "[HOTS] Bandingkan dua kasus pasien di poli rawat jalan berikut:\n• Pasien M (penderita kusta yang sembuh bakteriologis dengan kecacatan jari ringan) ditolak bekerja lagi dan menarik diri dari masjid kampung.\n• Pasien N (penderita DM terkontrol baik) sengaja berhenti ikut senam pagi RT karena tiap jam 06.00 pagi dia wajib mengantar istrinya cuci darah ke RS.\nJika menggunakan kriteria **Adaptif vs Tidak Efektif** pada Mode Fungsi Peran dan Interdependensi RAM secara kritis, kesimpulan paling tajam adalah...",
    "options": [
      "Kedua pasien sama-sama menunjukkan perilaku tidak efektif kronis sehingga keduanya wajib dipaksa mengikuti kelas senam dan rehabilitasi pagi",
      "Pasien M tak efektif akibat stigma sosial (kontekstual) tekan konsep diri/peran; Pasien N adaptif kontekstual (rawat pasangan) -> pindah sore",
      "Pasien M menunjukkan perilaku adaptif wajar terhadap kecacatan jari, sedangkan Pasien N menunjukkan perilaku maladaptif menolak gaya hidup sehat",
      "Masalah Pasien M semata berasal dari gangguan regulator saraf perifer tanpa pengaruh stimulus kontekstual stigma lingkungan tempat kerjanya",
      "Solusi terbaik bagi Pasien N adalah memintanya menelantarkan jadwal perawatan pasangan di pagi hari agar peran primer kebugarannya tercapai"
    ],
    "correct": 1,
    "answerText": "Pasien M tak efektif akibat stigma sosial (kontekstual) tekan konsep diri/peran; Pasien N adaptif kontekstual (rawat pasangan) -> pindah sore",
    "explanation": "Mantap! Ini ngetes kedalaman menilai perilaku adaptif vs tidak efektif berdasarkan **tujuan, norma, & konteks**. Nggak ikut senam RT bisa kelihatan 'malas/isolasi' sekilas, padahal buat Pasien N itu pilihan bertanggung jawab ngurus istri—beda total sama Pasien M yang mundur gara-gara stigma!",
    "chapter": "BAB 9",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 31,
    "text": "[HOTS] Bandingkan dua situasi pasien di bangsal yang sama: Pasien X baru saja kehilangan anaknya dan tekanan darahnya stabil tapi ia terus melamun menatap kosong; Pasien Y juga mengalami hal serupa namun masih punya sahabat karib yang mendampingi dan rutin berdoa, sehingga ia mampu tidur cukup. Menurut kerangka *Neuman*, penjelasan konseptual paling akurat atas perbedaan respons ini adalah...",
    "options": [
      "Pasien X terbukti mengalami kerusakan organ kardiovaskular lebih berat daripada Pasien Y meskipun pembacaan tekanan darah keduanya stabil",
      "Perbedaan respons keduanya semata ditentukan oleh variabel fisiologis bawaan genetik tanpa pengaruh dukungan sahabat maupun aktivitas doa",
      "Kekuatan variabel sosiokultural (dukungan sahabat) & spiritual (makna doa) jaga Flexible & Normal Line Pasien Y lebih tangguh dibanding X",
      "Pasien Y sudah mencapai fase rekonstitusi penuh hari pertama sehingga tidak lagi membutuhkan pengkajian keperawatan maupun pencegahan tersier",
      "Tindakan paling tepat bagi Pasien X adalah melarang kunjungan kerabat terlebih dahulu agar stressor ekstrapersonal di ruang rawat berkurang"
    ],
    "correct": 2,
    "answerText": "Kekuatan variabel sosiokultural (dukungan sahabat) & spiritual (makna doa) jaga Flexible & Normal Line Pasien Y lebih tangguh dibanding X",
    "explanation": "Ini bukti nyata interaksi 5 variabel di lingkaran Neuman! Stressor kehilangan yang sama-sama berat menghantam, tapi penyangga variabel spiritual & sosiokultural Pasien Y menebalkan perisai pertahanan sistemnya secara keseluruhan.",
    "chapter": "BAB 10",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 32,
    "text": "[HOTS] Di ruang rawat stroke, perawat membandingkan dua pasien afasia (tidak bisa bicara). Pasien 1 terlihat tenang saat keluarga hadir, sedangkan Pasien 2 terus merintih memegang sisi pinggul dan menarik seprai tiap sore namun sempat diberi catatan 'nyaman' oleh perawat shift sebelumnya karena 'sudah diam tidak berteriak'. Kesalahan asesmen klinis perawat sebelumnya terletak pada...",
    "options": [
      "Gagal terapkan observasi terstruktur (Comfort Behaviors Checklist) & dialog keluarga baca nonverbal, serta samakan tidak berteriak = nyaman",
      "Penilaian perawat sudah tepat karena pada pasien afasia, ketiadaan teriakan verbal merupakan indikator utama tercapainya fase Relief fisik",
      "Satu-satunya kesalahan perawat adalah tidak memberikan kuesioner tulis panjang GCQ kepada pasien afasia agar ia mengisi sendiri skor nyerinya",
      "Merintih sambil memegangi dada pada pasien afasia merupakan refleks motorik otomatis pascastroke yang tidak berkaitan dengan kenyamanan fisik",
      "Keluarga pasien tidak perlu dilibatkan dalam penilaian kenyamanan karena observasi subjektif keluarga sering bias dibanding catatan vital"
    ],
    "correct": 0,
    "answerText": "Gagal terapkan observasi terstruktur (Comfort Behaviors Checklist) & dialog keluarga baca nonverbal, serta samakan tidak berteriak = nyaman",
    "explanation": "Hati-hati banget di bangsal! Diam tidak teriak belum tentu nyaman—pada pasien afasia/demensia, nyeri atau lecet tekan justru muncul lewat sinyal tubuh (merintih, menarik seprai, wajah tegang). Itu sebabnya Kolcaba bikin Comfort Behaviors Checklist!",
    "chapter": "BAB 11",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 33,
    "text": "[HOTS] Manakah skenario intervensi pasien diabetes melitus tipe 2 yang paling jitu mengintegrasikan **Teori Nola J. Pender** dengan **Teori Dorothea Orem** tanpa mencampuradukkan konsep inti masing-masing?",
    "options": [
      "Pender dipakai menangani kegawatdaruratan hipoglikemia akut di IGD, sedangkan Orem dipakai merancang kampanye poster gaya hidup masyarakat",
      "Orem hanya dipakai pada minggu pertama untuk mengambil alih suntik insulin penuh, lalu Pender dipakai menakuti pasien akan risiko amputasi",
      "Keduanya digunakan secara terpisah tanpa sinkronisasi karena teori Orem hanya berfokus pada sakit berat dan Pender khusus orang sehat mutlak",
      "Pender dipakai mengukur defisit teknis perawatan kaki harian, sedangkan Orem dipakai memetakan competing demands dan afek menyenangkan jangka panjang",
      "Orem petakan defisit teknis spesifik (cek gula/rawat kaki -> Supportive-Educative); Pender jaga motivasi positif, afek, keluarga, & atasi competing"
    ],
    "correct": 4,
    "answerText": "Orem petakan defisit teknis spesifik (cek gula/rawat kaki -> Supportive-Educative); Pender jaga motivasi positif, afek, keluarga, & atasi competing",
    "explanation": "Integrasi lintas-pakar tingkat master! Orem tajam banget di *teknis kapabilitas perawatan penyakit & defisit mandiri* (Supportive-Educative rawat kaki/cek gula); Pender unggul di *psikologi motivasi positif, afek, & penaklukan godaan sehari-hari* biar hidup sehatnya bertahan tahunan!",
    "chapter": "BAB 12",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 34,
    "text": "[HOTS] Di sebuah puskesmas terpencil, Perawat Sari merawat tetangga dekatnya (Bu Tini) yang mengalami depresi pascakehilangan anak. Setelah 2 minggu pendampingan penuh, kondisi Bu Tini stabil dan siap masuk fase **Resolusi**. Namun Bu Tini berkata, 'Besok kalau saya kangen cerita-cerita, saya mampir ke rumahmu tiap sore ya, Sari'. Bagaimana Perawat Sari menyeimbangkan norma keramahan desa dengan prinsip **Resolusi & Dual Relationship Peplau**?",
    "options": [
      "Mempertahankan sesi terapi intensif tanpa batas waktu di rumah tetangga setiap sore agar ikatan emosional yang sudah hangat tidak terputus",
      "Rayakan kemajuan & bahas rasa kehilangan jelang terminasi, jelaskan hangat batas tetangga vs klinis PKM, sepakati kontrol & dukungan sebaya",
      "Memutus kontak seketika tanpa pertemuan penutup dan menghindari sapaan di lingkungan desa agar batas profesional keperawatan tetap murni",
      "Menjadikan Bu Tini sebagai sahabat curhat pribadi bergantian sehingga peran perawat dan tetangga menyatu secara alami pasca-pendampingan",
      "Meminta Bu Tini menandatangani surat tidak akan kembali berobat ke puskesmas tersebut selama Perawat Sari masih bertugas di desa itu"
    ],
    "correct": 1,
    "answerText": "Rayakan kemajuan & bahas rasa kehilangan jelang terminasi, jelaskan hangat batas tetangga vs klinis PKM, sepakati kontrol & dukungan sebaya",
    "explanation": "Situasi nyata keperawatan komunitas Indonesia! Di desa kita nggak bisa menghilang kayak di kota besar—solusinya pisahkan tegas *konteks klinis* (di poli dengan catatan & kontrol) dan *interaksi sosial tetangga yang wajar* (bukan sesi terapi terbuka tiap sore di ruang tamu), sambil mengalihkan dukungan ke komunitas!",
    "chapter": "BAB 13",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 35,
    "text": "[HOTS] Bayangkan satu pasien pascastroke yang tinggal di desa pertanian (mengeluh kaki kanan lemah, istri kelelahan mengurus sendirian, rumah punya tangga tinggi licin, cemas tak bisa ke sawah lagi, dan puskesmas pembantu tutup sore). Tim perawat mau memadukan **Pendekatan Sistem (BAB 14)** sebagai orkestrator bersama minimal 3 pakar keperawatan (BAB 6–13). Rancangan orkestrasi sistemik yang PALING presisi dan bebas tumpang tindih adalah...",
    "options": [
      "Cukup memilih satu teori tunggal seperti Nightingale untuk memodifikasi ventilasi rumah tanpa perlu mengkaji kelelahan istri maupun kecemasan",
      "Gunakan Pender tunggal untuk memotivasi pasien jalan cepat tiap pagi sambil menyerahkan seluruh urusan tangga licin dan cemas kepada keluarga",
      "Gunakan Neuman semata untuk memasang alat bantu gerak baru tanpa membangun kepercayaan awal maupun memetakan beban dependent-care sang istri",
      "Peplau (kelola cemas/trust), Orem (peta gap self/dependent-care gerak-toilet), Kolcaba/Nightingale (modifikasi tangga/ruang), & Sistem/Neuman (kader)",
      "Fokuskan intervensi pada sistem wholly compensatory jangka panjang di rumah sakit provinsi agar istri tidak lagi merawat pasien di desa pertanian"
    ],
    "correct": 3,
    "answerText": "Peplau (kelola cemas/trust), Orem (peta gap self/dependent-care gerak-toilet), Kolcaba/Nightingale (modifikasi tangga/ruang), & Sistem/Neuman (kader)",
    "explanation": "Ini puncak integrasi mata kuliah FTK dari TM 1 sampai TM 15! Setiap teori megang instrumen musiknya sendiri secara jernih (Peplau=relasi/cemas, Orem=gap mandiri, Nightingale/Kolcaba=lingkungan/nyaman, Sistem/Neuman=jaring dukungan keluarga-desa-faskes), dan perawat jadi konduktor sistemnya!",
    "chapter": "BAB 14",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 36,
    "text": "[HOTS] Dua mahasiswa berdebat soal filosofi keperawatan Dorothea Orem (Arnold/Maritain/Wallace). Mahasiswa A bilang perawat cukup menghafal 8 universal requisites dan 3 sistem keperawatan karena itu sudah cukup membuat keputusan otomatis di IGD. Mahasiswa B membantah dengan merujuk pembedaan *speculatively practical knowledge* vs *practically practical knowledge*. Argumen Mahasiswa B yang paling kuat adalah...",
    "options": [
      "Mahasiswa A benar sepenuhnya karena hafalan delapan universal requisites otomatis menyediakan langkah teknis pasti untuk setiap pasien IGD",
      "Konsep speculatively practical dan practically practical merupakan dua istilah sinonim yang sama-sama berarti hafalan prosedur laboratorium",
      "Pengetahuan keperawatan di ruang IGD semata bersifat intuisi pribadi spontan yang sama sekali tidak memerlukan landasan konsep teori SCDNT",
      "Teori Orem hanya mengakui pengetahuan teoretis murni di ruang kuliah sehingga penerapannya tidak berlaku pada situasi gawat darurat cepat",
      "Pengetahuan konseptual SCDNT baru level speculatively practical (prinsip umum); di IGD wajib practically practical menimbang situasi unik detik itu"
    ],
    "correct": 4,
    "answerText": "Pengetahuan konseptual SCDNT baru level speculatively practical (prinsip umum); di IGD wajib practically practical menimbang situasi unik detik itu",
    "explanation": "Slide 9 PPT Orem itu kunci! Teori ngasih peta umum (speculatively practical), tapi di kasur pasien yang nyata, perawat pakai akal budi klinis memadukan fakta unik detik ini (practically practical) buat eksekusi nyata.",
    "chapter": "BAB 8",
    "pack": "uas-latihan",
    "type": "konsep-aplikasi"
  },
  {
    "id": 37,
    "text": "[HOTS] Pada ujian komprehensif teori keperawatan, seorang mahasiswa harus memilih kerangka utama antara **Dorothy Orem (SCDNT)** vs **Sister Callista Roy (RAM)** untuk memandu penelitian: *'Pengaruh terapi musik murotal dan pendampingan keluarga terhadap kestabilan tanda vital, penerimaan citra tubuh, dan kesiapan kembali bekerja pada pasien pasca-infark miokard (serangan jantung)'*. Mengapa **RAM (Roy)** lebih presisi dijadikan kerangka utama riset ini dibanding Orem?",
    "options": [
      "Karena teori Roy lebih mudah diukur melalui rumus keseimbangan demand versus agency dibandingkan teori Orem yang hanya meneliti psikososial",
      "Karena Orem sama sekali tidak dapat diterapkan pada pasien penyakit kronis dewasa sehingga seluruh penelitian rumah sakit wajib memakai model Roy",
      "Variabel keluarannya langsung memotret integrasi respons regulator fisiologis (tanda vital) & cognator psikososial (citra tubuh/kerja) akibat stimulus",
      "Karena manipulasi musik dan dukungan keluarga hanya dapat diklasifikasikan sebagai wholly compensatory system dalam taksonomi Sister Callista Roy",
      "Karena penelitian menggunakan model Roy tidak memerlukan pengukuran tanda vital objektif dan cukup menilai persepsi subjektif pasien saja"
    ],
    "correct": 2,
    "answerText": "Variabel keluarannya langsung memotret integrasi respons regulator fisiologis (tanda vital) & cognator psikososial (citra tubuh/kerja) akibat stimulus",
    "explanation": "Pemilihan teori riset di keperawatan harus ngepas sama variabel! Musik & keluarga = manipulasi stimulus + dukungan interdependensi; Tanda vital = mode fisiologis (regulator); Citra tubuh = konsep diri; Siap kerja = fungsi peran. Klop 100% sama arsitektur RAM!",
    "chapter": "BAB 9",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 38,
    "text": "[HOTS] Perawat komunitas mau menilai apakah sebuah intervensi edukasi dan skrining hipertensi pada 50 buruh tani sudah efektif. Kenapa perawat berbasis Neuman tidak cukup cuma mencatat 'berapa lembar brosur dibagikan', melainkan harus mengevaluasi *kesesuaian persepsi klien-perawat* dan pergeseran *Normal Line of Defense*?",
    "options": [
      "Jumlah daftar hadir peserta dan jumlah leaflet yang dibagikan sudah cukup membuktikan tercapainya rekonstitusi lima variabel klien di komunitas",
      "Hasil bermakna (Outcomes) di model Neuman dilihat dari tercapainya stabilitas/Reconstitution 5 variabel klien & turunnya dampak stressor nyata",
      "Teori Neuman melarang penggunaan angka skrining tekanan darah karena hanya berfokus pada evaluasi deskriptif budaya organisasi puskesmas",
      "Kegagalan evaluasi semata terjadi karena jumlah sampel lima puluh buruh tani terlalu kecil untuk menerapkan konsep garis pertahanan fleksibel",
      "Indikator keberhasilan tunggal model Neuman adalah turunnya biaya operasional puskesmas tanpa perlu memantau perubahan stressor buruh tani"
    ],
    "correct": 1,
    "answerText": "Hasil bermakna (Outcomes) di model Neuman dilihat dari tercapainya stabilitas/Reconstitution 5 variabel klien & turunnya dampak stressor nyata",
    "explanation": "Nyambung banget sama BAB 14 juga nih! Output sekadar 'bagi brosur' nggak menjamin Normal Line buruh tani membaik. Evaluasi Neuman mengecek apakah persepsi buruh berubah dan apakah stabilitas kesehatan sistemnya beneran bergeser ke arah positif!",
    "chapter": "BAB 10",
    "pack": "uas-latihan",
    "type": "konsep-aplikasi"
  },
  {
    "id": 39,
    "text": "[HOTS] Dalam menimbang antara dua teori yang sama-sama membahas lingkungan dan kebutuhan pasien—**Florence Nightingale** vs **Katharine Kolcaba**—penjelasan analitis paling akurat mengapa Kolcaba tetap relevan melengkapi Nightingale di rumah sakit modern adalah...",
    "options": [
      "Nightingale dan Kolcaba memiliki cakupan identik seratus persen, hanya berbeda pada pemakaian istilah bahasa Inggris klasik versus modern",
      "Nightingale memfokuskan teorinya pada matriks 12 sel psikospiritual tervalidasi, sedangkan Kolcaba membatasi konsepnya pada ventilasi udara",
      "Kolcaba menolak seluruh prinsip lingkungan fisik Nightingale karena menganggap kenyamanan pasien murni berasal dari faktor spiritual batin",
      "Nightingale letakkan dasar lingkungan fisik (udara/cahaya/tenang); Kolcaba perluas ke matriks 12 sel (GCQ) terhubung ke HSBs & integritas institusi",
      "Teori Kolcaba hanya dapat diterapkan pada layanan paliatif akhir hayat, sedangkan teori Nightingale khusus untuk tata ruang klinik modern"
    ],
    "correct": 3,
    "answerText": "Nightingale letakkan dasar lingkungan fisik (udara/cahaya/tenang); Kolcaba perluas ke matriks 12 sel (GCQ) terhubung ke HSBs & integritas institusi",
    "explanation": "Perbandingan lintas bab yang ciamik! Nightingale memang pionir lingkungan sehat & statistik mortalitas, lalu Kolcaba (yang juga mengutip Nightingale 1859!) melengkapinya dengan matriks terstruktur 12 sel, psikospiritual, sosiokultural, instrumen ukur GCQ, dan link ke HSBs & institusi.",
    "chapter": "BAB 11",
    "pack": "uas-latihan",
    "type": "konsep-aplikasi"
  },
  {
    "id": 40,
    "text": "[HOTS] Di antara perubahan konseptual penting saat Pender merevisi *Health Promotion Model* (1982 -> 1996) dan membandingkannya dengan *Health Belief Model (HBM)*, manakah pernyataan analitis yang paling akurat?",
    "options": [
      "Pender hapus ketergantungan ancaman/ketakutan penyakit HBM & tambah Activity-Related Affect, komitmen aksi, & competing demands sepanjang rentang",
      "Pender menambahkan ketakutan akan komplikasi kematian sebagai pendorong terkuat perilaku sehat dibandingkan Perceived Benefits dalam revisi 1996",
      "HPM versi revisi membatasi penerapannya khusus bagi individu muda bebas penyakit dan melarang penggunaannya pada penderita penyakit kronis",
      "Perubahan utama Pender adalah menghapus seluruh pengaruh interpersonal keluarga dan lingkungan situasional agar fokus pada kemandirian individu",
      "Revisi HPM 1996 menyatukan seluruh variabel Health Belief Model tanpa pengurangan konsep rasa takut sebagai motivator jangka panjang utama"
    ],
    "correct": 0,
    "answerText": "Pender hapus ketergantungan ancaman/ketakutan penyakit HBM & tambah Activity-Related Affect, komitmen aksi, & competing demands sepanjang rentang",
    "explanation": "Menjawab ini butuh penguasaan penuh sejarah teori & struktur blok HPM: buang mesin ketakutan HBM -> tambah *Activity-Related Affect*, *Commitment to a Plan of Action*, dan *Immediate Competing Demands/Preferences*!",
    "chapter": "BAB 12",
    "pack": "uas-latihan",
    "type": "konsep-aplikasi"
  },
  {
    "id": 41,
    "text": "[HOTS] Mengapa **Peplau** dan **Kolcaba** sama-sama menolak pendekatan keperawatan yang murni mekanistik-berorientasi tugas (*task-oriented*), namun fokus utama yang mereka sasar berbeda secara teoretis?",
    "options": [
      "Peplau berfokus pada pemenuhan 12 sel kenyamanan ruang rawat, sedangkan Kolcaba berfokus pada dinamika empat fase hubungan interpersonal",
      "Peplau tempatkan dinamika hubungan interpersonal (4 fase & peran) sebagai alat terapeutik; Kolcaba tempatkan matriks 12 sel kenyamanan picu HSBs",
      "Keduanya menolak tindakan teknis prosedural rumah sakit sehingga perawat diarahkan hanya melakukan percakapan konseling tanpa intervensi fisik",
      "Peplau hanya berlaku pada layanan rawat jalan komunitas, sedangkan Kolcaba secara eksklusif dirancang untuk bangsal psikiatri akut saja",
      "Kolcaba menganggap hubungan empatik perawat-pasien tidak relevan selama suhu ruangan, pencahayaan, dan dosis analgesik fisik sudah terukur"
    ],
    "correct": 1,
    "answerText": "Peplau tempatkan dinamika hubungan interpersonal (4 fase & peran) sebagai alat terapeutik; Kolcaba tempatkan matriks 12 sel kenyamanan picu HSBs",
    "explanation": "Sintesis antar-teori UAS! Keduanya memanusiakan pasien melampaui rutinitas ceklis pasang infus, tapi mekanisme kerjanya beda: Peplau menggerakkan *proses terapeutik relasi interpersonal*; Kolcaba menata *pengalaman nyaman holistik 12 sel -> HSBs*!",
    "chapter": "BAB 13",
    "pack": "uas-latihan",
    "type": "konsep-aplikasi"
  },
  {
    "id": 42,
    "text": "[HOTS] Seorang direktur klinik menyatakan bahwa 'karena pelayanan kesehatan sudah berbasis ilmu kedokteran modern, maka sistem pelayanan klinik kami bersifat deterministik-linear: tiap Input biaya dan SOP yang sama di dua kota berbeda pasti melahirkan Outcome kesehatan yang persis sama'. Kritik teoretis paling telak terhadap klaim direktur tersebut menurut **BAB 14** adalah...",
    "options": [
      "Pernyataan direktur akurat karena penerapan panduan medis berbasis bukti memastikan hasil klinis selalu linier identik di setiap wilayah kerja",
      "Klinik kesehatan bersifat sistem mekanis tertutup sehingga variabel budaya lokal dan literasi masyarakat tidak memengaruhi mutu luaran terapi",
      "Satu-satunya alasan hasil tidak seragam adalah ketidakpatuhan staf teknis terhadap jam buka loket tanpa keterkaitan dengan faktor sosial-ekonomi",
      "Layanan kesehatan adalah Sistem Kompleks Adaptif terbuka dipengaruhi budaya, perilaku belajar, literasi, kondisi laten, & sosio-ekonomi non-linear",
      "Sistem deterministik dapat dicapai di klinik pedesaan cukup dengan mengganti seluruh proses pencatatan manual menjadi perangkat komputer modern"
    ],
    "correct": 3,
    "answerText": "Layanan kesehatan adalah Sistem Kompleks Adaptif terbuka dipengaruhi budaya, perilaku belajar, literasi, kondisi laten, & sosio-ekonomi non-linear",
    "explanation": "SOP persis sama di Jakarta Selatan dan pedalaman agraris nggak bakal ngasih hasil otomatis kembar! Menganggap manusia dan komunitas sebagai mesin linear mengabaikan sifat *Complex Adaptive System* & *Sistem Terbuka*.",
    "chapter": "BAB 14",
    "pack": "uas-latihan",
    "type": "konsep-aplikasi"
  },
  {
    "id": 43,
    "text": "[HOTS] Seorang pasien kanker payudara stadium lanjut pulang ke rumah dalam kondisi lemah (hanya kuat duduk 15 menit) dan terpasang selang drainase. Keluarga sangat bersemangat ingin membahagiakannya tapi malah mengerjakan semuanya termasuk menyuapi padahal tangan pasien masih kuat, sementara balutan drainase lupa diawasi sampai merembes. Dilihat dari kacamata Orem, dua kesalahan sekaligus yang terjadi di rumah adalah...",
    "options": [
      "Over-helping pada aktivitas universal makan (tekan agency tersisa) sekaligus under-helping/defisit pada health deviation pemantauan drainase",
      "Keluarga sudah menerapkan keseimbangan dependent-care optimal dengan melindungi tenaga pasien saat makan sembari menghormati area selang bedah",
      "Kondisi tersebut menunjukkan sistem wholly compensatory tepat karena pasien kanker stadium lanjut tidak diperbolehkan makan sendiri lagi",
      "Masalah tunggalnya adalah keluarga kurang mendapat edukasi menu tinggi kalori tanpa adanya celah risiko infeksi pada perawatan selang drainase",
      "Perawat cukup melatih pasien makan sendiri kembali tanpa perlu membekali keluarga mengenai pemantauan tanda infeksi maupun perawatan drainase"
    ],
    "correct": 0,
    "answerText": "Over-helping pada aktivitas universal makan (tekan agency tersisa) sekaligus under-helping/defisit pada health deviation pemantauan drainase",
    "explanation": "Tajam banget analisisnya! Keluarga sering salah fokus: hal yang pasien masih bisa nikmati sendiri (makan mandiri) malah diambil alih, sementara hal teknis kritis (pantau rembesan drain) malah kelewat. Tugas perawat menata ulang nursing design buat keluarga.",
    "chapter": "BAB 8",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 44,
    "text": "[HOTS] Sebuah studi kasus di bangsal geriatri mencatat pasien Ny. K (79 th, pasca-stroke ringan) selalu memanggil perawat malam tiap 20 menit hanya untuk minta selimut dirapikan. Saat ditelusuri lebih dalam: kamar agak dingin (19°C), Ny. K tuli ringan di telinga kiri sehingga kaget tiap ada suara langkah kaki di lorong gelap, plus sejak suaminya wafat setahun lalu ia takut tidur sendirian. Berdasarkan pemetaan **Input Stimulus & 6 Langkah Proses Roy**, pasangan intervensi paling komprehensif adalah...",
    "options": [
      "Memberikan obat sedatif dosis tinggi tiap pukul delapan malam agar pasien berhenti menekan bel panggilan perawat sepanjang shift malam",
      "Menegaskan kepada pasien agar tidak sering menekan bel karena permintaan selimut tiap dua puluh menit mengganggu pelayanan pasien kamar lain",
      "Memindahkan pasien ke kamar isolasi paling jauh dari pos jaga supaya panggilan malam tidak membangunkan pasien lansia di kamar sebelah",
      "Menyimpulkan perilaku pasien sebagai gangguan kognitif demensia permanen sehingga tidak ada stimulus lingkungan kamar yang perlu disesuaikan",
      "Ubah stimulus fokal/kontekstual (suhu nyaman, lampu tidur redup, bicara dari sisi telinga kanan) & perkuat cognator rasa sepi libatkan keluarga"
    ],
    "correct": 4,
    "answerText": "Ubah stimulus fokal/kontekstual (suhu nyaman, lampu tidur redup, bicara dari sisi telinga kanan) & perkuat cognator rasa sepi libatkan keluarga",
    "explanation": "Kalau cuma ngasih selimut doang, 20 menit lagi bel pasti bunyi lagi! Penyelidikan Langkah 2 RAM membongkar akar ganda: suhu kamar & cahaya (kontekstual lingkungan), tuli kiri (kontekstual fisik), dan duka/sepi wafatnya suami (residual/interdependensi). Intervensinya nembak semuanya sekaligus!",
    "chapter": "BAB 9",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 45,
    "text": "[HOTS] Kapan seorang klinisi atau mahasiswa S1 Keperawatan paling rasional memilih **Betty Neuman** sebagai kerangka utama ketimbang **Sister Callista Roy** atau **Dorothea Orem**?",
    "options": [
      "Ketika tujuan utamanya semata melatih keterampilan teknis suntik insulin mandiri pada satu pasien dewasa baru tanpa tumpukan stressor luar",
      "Ketika fokus intervensi terbatas pada penyusunan percakapan empatik empat fase untuk mengatasi kecemasan akut pasien di ruang poliklinik jiwa",
      "Ketika masalah klien/organisasi didominasi multi-stressor dari dalam, relasi dekat, & struktur luar yang perlu dipetakan & ditangani primer-tersier",
      "Ketika fokus penelitian khusus mengukur perubahan skor 12 sel matriks kenyamanan fisik-psikospiritual sebelum dan sesudah terapi pijat",
      "Ketika perawat hanya bertugas menata ventilasi jendela, pencahayaan alami, dan kebersihan lantai ruang rawat inap pascaoperasi ortopedi"
    ],
    "correct": 2,
    "answerText": "Ketika masalah klien/organisasi didominasi multi-stressor dari dalam, relasi dekat, & struktur luar yang perlu dipetakan & ditangani primer-tersier",
    "explanation": "Kunci pembeda UAS antar-pakar: Orem = kemandirian menutup defisit Self-Care; Kolcaba = 12 sel kenyamanan; Peplau = relasi interpersonal/proyeksi; Pender = motivasi positif HPM; Roy = stimulus & 4 mode adaptasi; NEUMAN = peta multi-stressor (intra-inter-ekstra) + lapisan benteng + 3 tingkat pencegahan!",
    "chapter": "BAB 10",
    "pack": "uas-latihan",
    "type": "konsep-aplikasi"
  },
  {
    "id": 46,
    "text": "[HOTS] Seorang pasien pasca-amputasi kaki akibat diabetes merasa dunianya runtuh (konteks Psikospiritual) namun menolak semua perawat dan hanya mau berbaring menghadap tembok. Jika perawat ingin menyusun rencana bertingkat dari *Relief -> Ease -> Transcendence* yang etis dan realistis, urutan intervensi paling logis adalah...",
    "options": [
      "Langsung membawa motivator eksternal pada hari pertama agar pasien segera menerima amputasi dan mencapai Transcendence sebelum nyeri teratasi",
      "Membiarkan pasien terus berbaring menghadap tembok sendirian sepanjang minggu tanpa sentuhan maupun kontrol nyeri demi menghormati privasinya",
      "Fokuskan asuhan pada terapi analgesik fisik semata karena aspek psikospiritual dan pencarian makna hidup berada di luar lingkup kerja perawat",
      "Kelola nyeri/ruang aman (Relief/Ease Fisik-Lingkungan) -> hadir tulus, Coaching & sebaya (Ease Sosiokultural-Psikospiritual) -> makna baru (Transcendence)",
      "Menasihati pasien secara tegas bahwa masih banyak pasien lain yang kondisinya lebih berat supaya ia segera bersemangat berlatih memakai tongkat"
    ],
    "correct": 3,
    "answerText": "Kelola nyeri/ruang aman (Relief/Ease Fisik-Lingkungan) -> hadir tulus, Coaching & sebaya (Ease Sosiokultural-Psikospiritual) -> makna baru (Transcendence)",
    "explanation": "Ini kebijaksanaan klinis Kolcaba! Jangan langsung menuntut pasien mencapai Transcendence ('sabar dong, ambil hikmahnya!') pas nyeri fisiknya aja belum mereda dan batinnya masih syok. Rawat dulu Relief fisiknya, pelan-pelan stabilkan ke Ease lewat kehadiran tulus & coaching, barulah bantu ia bertumbuh menuju Transcendence sesuai temponya sendiri.",
    "chapter": "BAB 11",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 47,
    "text": "[HOTS] Seorang peneliti perawat menemukan bahwa pada komunitas ibu rumah tangga, **Interpersonal Influences** dari suami dan kelompok pengajian jauh lebih kuat memprediksi keberhasilan senam rutin dibanding pengetahuan manfaat kesehatan pribadi. Bila peneliti merancang program lanjutan dengan 6 subskala HPLP sebagai tolok ukur, strategi paling presisi adalah...",
    "options": [
      "Tetap memfokuskan program pada ceramah individu satu arah tentang anatomi pembuluh darah karena perubahan perilaku hanya berasal dari diri sendiri",
      "Latih kader pengajian jadi peer leader & libatkan dukungan praktis suami (turunkan Competing Demands), evaluasi subskala relevan pada HPLP",
      "Mengganti seluruh kegiatan pengajian menjadi sesi senam wajib berhadiah tanpa melibatkan kesepakatan suami mengenai jadwal urusan rumah tangga",
      "Mengukur keberhasilan program hanya dari skor pengetahuan teori pascaceramah tanpa mengevaluasi subskala aktivitas fisik dan relasi di HPLP",
      "Mengecualikan ibu rumah tangga yang memiliki kesibukan domestik padat dari kelompok sasaran agar angka keberhasilan intervensi tetap tinggi"
    ],
    "correct": 1,
    "answerText": "Latih kader pengajian jadi peer leader & libatkan dukungan praktis suami (turunkan Competing Demands), evaluasi subskala relevan pada HPLP",
    "explanation": "Desain berbasis temuan empiris yang brilian! Ketika data bilang pengaruh sosial paling dominan -> jadikan kelompok pengajian sebagai *modeling* & *norma positif*, gandeng suami untuk menurunkan *Competing Demands*, lalu ukur dampaknya persis di subskala HPLP yang relevan!",
    "chapter": "BAB 12",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 48,
    "text": "[HOTS] Seorang pasien luka bakar wajah parah mulai mengurung diri, menolak bercermin, dan berbicara sarkastis kasar kepada perawat di minggu awal rawat inap. Jika seorang perawat mau mengintegrasikan **Peplau** (sebagai kerangka relasi) sebelum menjalankan **Orem/Pender** (pelatihan rawat luka mandiri & promosi diri), alasan metodologis paling kuat untuk mendahulukan Peplau adalah...",
    "options": [
      "Langsung memberikan modul latihan perawatan luka wajah mandiri hari kedua agar pasien cepat menguasai keterampilan teknis sebelum pulang",
      "Membalas komentar sarkastis pasien dengan teguran sopan tentang tata krama bangsal agar pasien menghormati kewibawaan perawat pelaksana",
      "Tanpa lewati fase Orientasi-Identifikasi (bangun trust, redam cemas, terima marah tanpa hakimi), edukasi Orem/motivasi Pender pasti ditolak",
      "Menyerahkan seluruh pendampingan emosional pasien kepada psikolog luar sambil membatasi interaksi perawat hanya pada penggantian perban",
      "Memaksa pasien langsung bercermin pada minggu pertama untuk mempercepat fase penerimaan realitas citra tubuh pasca-luka bakar wajah"
    ],
    "correct": 2,
    "answerText": "Tanpa lewati fase Orientasi-Identifikasi (bangun trust, redam cemas, terima marah tanpa hakimi), edukasi Orem/motivasi Pender pasti ditolak",
    "explanation": "Ini kebijaksanaan klinis paripurna! Sebelum ngajarin teknis perawatan diri (Orem) atau ngajak perubahan gaya hidup positif (Pender), perawat sering harus membuka pintunya dulu pakai kunci **Peplau** (trust, rasa aman, olah kecemasan-duka)—kalau pintunya masih terkunci ketakutan, edukasi sekeren apa pun nggak bakal masuk!",
    "chapter": "BAB 13",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 49,
    "text": "[HOTS] Pada sebuah unit gawat darurat, angka kepuasan pasien rendah, staf saling melempar kesalahan antara perawat triase dan dokter jaga, dan data rekam medis sering terlambat masuk saat pergantian shift. Jika seorang mahasiswa S1 Keperawatan diminta memilih fokus intervensi berdasarkan **Meyer & O’Brien-Pallas (2010) + 6 Langkah Analisis Sistem** untuk presentasi kasus UAS, rekomendasi manakah yang paling tepat?",
    "options": [
      "Tinjau Input beban triase & peran Throughput (SBAR lintas profesi + tata alur berkas) via diskusi partisipatif, uji 2 minggu, & evaluasi berimbang",
      "Mewajibkan seluruh perawat triase dan dokter jaga menandatangani pakta integritas anti-konflik tanpa mengubah beban antrean maupun alur berkas",
      "Membentuk tim inspeksi mendadak untuk mencari siapa yang paling sering menghilangkan berkas agar segera dijatuhi sanksi mutasi ruangan",
      "Langsung mengganti seluruh perangkat lunak rekam medis UGD dalam satu malam secara sepihak tanpa uji coba kelompok shift maupun masukan staf",
      "Memisahkan ruang kerja perawat triase dan dokter jaga di dua koridor berbeda agar frekuensi interaksi langsung yang memicu konflik berkurang"
    ],
    "correct": 0,
    "answerText": "Tinjau Input beban triase & peran Throughput (SBAR lintas profesi + tata alur berkas) via diskusi partisipatif, uji 2 minggu, & evaluasi berimbang",
    "explanation": "Komplit, realistis, dan matang secara sistemik! Dari mulai cek Input & kejelasan alur Throughput antarprofesi, hindari solusi represif, jalankan uji skala kecil 2 minggu (Langkah 6), dan evaluasi ganda pada keselamatan pasien + kesejahteraan tim SDM!",
    "chapter": "BAB 14",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 50,
    "text": "[HOTS] Manakah skenario lintas-teori berikut yang PALING akurat menunjukkan mengapa kasus tertentu lebih cocok dipimpin kerangka **Orem** ketimbang Nightingale atau Peplau?",
    "options": [
      "Seorang pasien dengan kecemasan panik akut di poli jiwa memerlukan empat fase hubungan interpersonal untuk menurunkan kepanikan emosionalnya",
      "Sebuah ruangan bedah tua membutuhkan renovasi sirkulasi jendela udara, pencahayaan sinar matahari pagi, dan pengurangan kebisingan lorong",
      "Seorang pasien kanker paliatif akhir hayat membutuhkan harmonisasi pijat lembut, suasana tenang, dan pendampingan spiritual mencapai peaceful death",
      "Sebuah dinas kesehatan kabupaten memetakan multi-stressor banjir, rasio staf, dan kebijakan anggaran lewat pencegahan primer-sekunder-tersier",
      "Pasien DM tipe 2 & keluarga di puskesmas butuh kajian seimbang tuntutan medis harian vs kapabilitas nyata di rumah agar perlahan mandiri"
    ],
    "correct": 4,
    "answerText": "Pasien DM tipe 2 & keluarga di puskesmas butuh kajian seimbang tuntutan medis harian vs kapabilitas nyata di rumah agar perlahan mandiri",
    "explanation": "Bisa bedain ciri khas teori itu jurus jitu UAS! Orem = kemandirian menutup gap Demand vs Agency jangka panjang; Nightingale = sanitasi lingkungan & statistik; Peplau = proyeksi surrogate & kecemasan interpersonal; Konsep Sistem = beban kerja & kondisi laten; Kolcaba = transcendence paliatif.",
    "chapter": "BAB 8",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  }
];

export const questions = [
  ...chapterQuestions,
  ...uasStudyQuestions,
  ...uasPracticeQuestions,
];

export default questions;
