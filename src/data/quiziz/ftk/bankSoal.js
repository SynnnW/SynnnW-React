/*
 * BANK SOAL FALSAFAH DAN TEORI KEPERAWATAN (FTK)
 * Generated from the uploaded FTK Word book, previous FTK question notes,
 * and the JavaScript question-bank examples inside the uploaded ZIP.
 *
 * CONTENTS
 * - Per chapter: 14 chapters x 30 questions = 420
 * - UAS study: 150 questions, coverage BAB 6-14 (TM 6-14 mapping noted below)
 * - UAS practice: 50 questions, coverage BAB 6-14
 * - TOTAL: 620 questions
 *
 * DATA SHAPE follows the supplied examples:
 * { id, text, options: [5 strings], correct: 0-based index, explanation }
 * Additional fields: answerText, chapter, pack, type.
 *
 * NOTE ABOUT TM MAPPING:
 * The uploaded book is organized as BAB 1-14 and does not explicitly map
 * those chapter numbers to TM numbers. For the UAS pack requested as TM 6-14,
 * this file uses BAB 6-14 as the corresponding coverage based on the order
 * of the provided book. Please confirm against the lecturer's final syllabus.
 *
 * This is a learning/practice bank, not a prediction or guarantee of actual exam questions.
 * All keys are shuffled with balanced answer positions. `correct` remains 0-based.
 */

import {
  tambahanQuestionsByChapter,
  uasTambahanBab8To14Questions,
} from './soalTambahanBab8To14';

export { tambahanQuestionsByChapter, uasTambahanBab8To14Questions };

export const questionBankMeta = {
  "title": "Bank Soal Falsafah dan Teori Keperawatan (FTK)",
  "totalQuestions": 725,
  "chapterQuestions": 525,
  "questionsPerChapterUts": 30,
  "questionsPerChapterUas": 45,
  "uasAdditionalQuestions": 105,
  "uasStudyQuestions": 150,
  "uasPracticeQuestions": 50,
  "uasCoverage": "TM 9–15; dipetakan ke BAB 8–14 pada buku FTK (karena TM 1–7 = BAB 1–7 UTS, dan TM 8 = Minggu Ujian UTS)",
  "sourceBook": "Buku Teori Keperawatan (Terkoreksi) – FTK BAB 1–14 lengkap dengan kunci jawaban.docx",
  "questionStyleSource": "Naskah FTK UTS BAB 1–6.md dan Buku Teori Keperawatan BAB 8–14 (TM 9–15)",
  "answerIndex": "0-based (0=A, 1=B, 2=C, 3=D, 4=E)",
  "notes": [
    "Setiap soal memiliki lima opsi, satu kunci jawaban, dan pembahasan konseptual.",
    "TM 1–7 dipetakan ke BAB 1–7 (30 soal/bab), TM 8 adalah UTS (tanpa pembagian materi baru), dan TM 9–15 dipetakan ke BAB 8–14 (45 soal/bab: 30 soal awal + 15 soal tambahan tokoh, sumber teoritis, aplikasi buku, agronursing, dan latihan soal buku).",
    "Paket UAS 150 soal belajar dan 50 soal simulasi berfokus penuh pada cakupan UAS BAB 8–14 (TM 9–15), ditambah paket khusus 105 soal tambahan buku & tokoh BAB 8–14."
  ]
};

const baseChapterQuestionsByChapter = {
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
      "text": "[Kasus] Pasien pascastroke mampu makan dengan alat bantu, tetapi belum dapat mandi dan berpindah secara mandiri. Perawat membantu sebagian aktivitas dan melatih bagian yang mampu dilakukan pasien. Sistem keperawatan Orem yang paling sesuai adalah...",
      "options": [
        "Suportif-edukatif",
        "Kompensasi parsial",
        "Sistem adaptasi",
        "Kompensasi total",
        "Sistem kenyamanan"
      ],
      "correct": 1,
      "answerText": "Kompensasi parsial",
      "explanation": "Kompensasi parsial digunakan ketika pasien dan perawat berbagi tindakan perawatan diri. Pembagian bantuan disesuaikan dengan kemampuan, risiko, dan tujuan pemulihan.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 212,
      "text": "Konsep self-care agency dalam teori Orem merujuk pada...",
      "options": [
        "Kemampuan seseorang melakukan tindakan perawatan diri",
        "Kemampuan perawat mengambil alih semua aktivitas",
        "Kesenjangan antara tuntutan dan kemampuan",
        "Seluruh tindakan yang dibutuhkan untuk perawatan diri",
        "Jumlah kebutuhan yang ditetapkan oleh keluarga"
      ],
      "correct": 0,
      "answerText": "Kemampuan seseorang melakukan tindakan perawatan diri",
      "explanation": "Self-care agency adalah kemampuan melakukan perawatan diri. Konsep ini dibandingkan dengan therapeutic self-care demand untuk melihat apakah individu mampu memenuhi seluruh kebutuhannya.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 213,
      "text": "[Kasus] Pasien diabetes mengetahui cara merawat kaki tetapi tidak memiliki alat yang diperlukan dan sulit datang ke fasilitas kesehatan. Analisis Orem yang paling tepat adalah...",
      "options": [
        "Perawat tidak diperlukan jika pasien sudah tahu teori",
        "Kemampuan perawatan diri dipengaruhi faktor sumber daya dan lingkungan, bukan pengetahuan saja",
        "Pasien pasti tidak memiliki motivasi",
        "Defisit perawatan diri hanya terjadi pada pasien tidak sadar",
        "Perawatan diri hanya ditentukan usia"
      ],
      "correct": 1,
      "answerText": "Kemampuan perawatan diri dipengaruhi faktor sumber daya dan lingkungan, bukan pengetahuan saja",
      "explanation": "Orem menjelaskan kemampuan perawatan diri dipengaruhi faktor kesehatan, budaya, sistem pelayanan, keluarga, lingkungan, dan sumber daya. Pengetahuan penting, tetapi tidak cukup bila hambatan praktis belum diatasi.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 214,
      "text": "Kesenjangan antara therapeutic self-care demand dan self-care agency disebut...",
      "options": [
        "Defisit perawatan diri",
        "Kebutuhan perkembangan",
        "Agen dependen",
        "Kebutuhan universal",
        "Sistem kompensasi total"
      ],
      "correct": 0,
      "answerText": "Defisit perawatan diri",
      "explanation": "Defisit muncul ketika keseluruhan tindakan yang diperlukan untuk perawatan diri melebihi kemampuan individu atau agen dependen. Pada kondisi ini, bantuan keperawatan dibutuhkan.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 215,
      "text": "[Kasus] Pasien kritis tidak sadar dan tidak mampu melakukan tindakan penting untuk mempertahankan kesehatan. Perawat mengambil alih pemenuhan kebutuhan, sambil tetap menjaga martabat dan kemampuan yang tersisa. Sistem Orem yang digunakan adalah...",
      "options": [
        "Kompensasi total",
        "Suportif-edukatif",
        "Sistem adaptasi",
        "Kompensasi parsial",
        "Sistem hubungan"
      ],
      "correct": 0,
      "answerText": "Kompensasi total",
      "explanation": "Kompensasi total digunakan ketika pasien tidak mampu melakukan tindakan penting. Perawat mengambil alih, tetapi tetap berkomunikasi, menjaga martabat, dan mempertahankan stimulasi kemampuan yang masih ada.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 216,
      "text": "Tiga teori yang saling berkaitan dalam Self-Care Deficit Nursing Theory adalah...",
      "options": [
        "Teori perilaku, teori kebutuhan, dan teori fase kehidupan",
        "Teori perawatan diri, teori defisit perawatan diri, dan teori sistem keperawatan",
        "Teori lingkungan, teori kebutuhan, dan teori kenyamanan",
        "Teori komunikasi, teori budaya, dan teori sistem terbuka",
        "Teori adaptasi, teori stres, dan teori hubungan"
      ],
      "correct": 1,
      "answerText": "Teori perawatan diri, teori defisit perawatan diri, dan teori sistem keperawatan",
      "explanation": "Buku menjelaskan bahwa kerangka Orem terdiri dari teori perawatan diri, defisit perawatan diri, dan sistem keperawatan. Masing-masing menjelaskan tindakan merawat diri, kapan bantuan diperlukan, dan bagaimana bantuan diberikan.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 217,
      "text": "[Kasus] Pasien hipertensi mampu minum obat dan menyiapkan makanan, tetapi belum memahami cara mengukur tekanan darah dan mengatur jadwal kontrol. Sistem yang paling tepat adalah...",
      "options": [
        "Kompensasi parsial",
        "Sistem pertahanan Neuman",
        "Suportif-edukatif",
        "Penggantian penuh oleh keluarga",
        "Kompensasi total"
      ],
      "correct": 2,
      "answerText": "Suportif-edukatif",
      "explanation": "Sistem suportif-edukatif digunakan ketika pasien mampu atau berpotensi melakukan perawatan diri, tetapi memerlukan pengetahuan, keterampilan, dukungan, atau bantuan pengambilan keputusan.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 218,
      "text": "Therapeutic self-care demand berarti...",
      "options": [
        "Kesenjangan antara kondisi pasien dan diagnosis dokter",
        "Tindakan yang hanya dapat dilakukan tenaga kesehatan",
        "Keseluruhan tindakan perawatan diri yang diperlukan pada suatu keadaan",
        "Kemampuan aktual seseorang melakukan perawatan diri",
        "Jumlah petugas yang membantu pasien"
      ],
      "correct": 2,
      "answerText": "Keseluruhan tindakan perawatan diri yang diperlukan pada suatu keadaan",
      "explanation": "Therapeutic self-care demand menggambarkan semua tindakan yang diperlukan untuk memenuhi kebutuhan perawatan diri. Konsep ini dibandingkan dengan kemampuan aktual seseorang untuk menentukan defisit.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 219,
      "text": "[Kasus] Seorang anak dengan penyakit kronis dirawat oleh orang tuanya. Perawat tidak hanya mengedukasi anak, tetapi juga membantu orang tua meningkatkan keterampilan perawatan dan menjaga kesejahteraan mereka. Konsep Orem yang paling relevan adalah...",
      "options": [
        "Agen dependen",
        "Fase resolusi",
        "Garis pertahanan normal",
        "Stimulus residual",
        "Transcendence"
      ],
      "correct": 0,
      "answerText": "Agen dependen",
      "explanation": "Agen dependen adalah orang yang merawat individu lain, seperti orang tua yang merawat anak. Keperawatan dapat memperkuat kemampuan agen dependen dan tetap memperhatikan kesejahteraannya.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 220,
      "text": "Kebutuhan perawatan diri universal dalam teori Orem mencakup...",
      "options": [
        "Kebutuhan untuk mengakhiri hubungan terapeutik",
        "Kebutuhan organisasi untuk menjaga mutu",
        "Kebutuhan dasar yang berhubungan dengan kehidupan, fungsi, keseimbangan, dan pencegahan bahaya",
        "Kebutuhan khusus akibat penyakit tertentu saja",
        "Perubahan peran karena tahap perkembangan saja"
      ],
      "correct": 2,
      "answerText": "Kebutuhan dasar yang berhubungan dengan kehidupan, fungsi, keseimbangan, dan pencegahan bahaya",
      "explanation": "Kebutuhan universal meliputi pemeliharaan udara, air, makanan, eliminasi, aktivitas-istirahat, keseimbangan interaksi, pencegahan bahaya, dan promosi fungsi normal. Kebutuhan ini tidak hanya muncul ketika seseorang sakit.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 221,
      "text": "[Kasus] Seorang remaja memasuki masa perubahan peran dan memerlukan penyesuaian kebiasaan kesehatan. Kebutuhan perawatan diri yang paling relevan adalah...",
      "options": [
        "Kebutuhan universal yang tidak berubah",
        "Kebutuhan integritas institusi",
        "Kebutuhan akibat penyimpangan kesehatan saja",
        "Kebutuhan kompensasi total",
        "Kebutuhan perkembangan"
      ],
      "correct": 4,
      "answerText": "Kebutuhan perkembangan",
      "explanation": "Kebutuhan perkembangan berkaitan dengan pertumbuhan, perubahan peran, dan peristiwa hidup. Kebutuhan ini berbeda dari kebutuhan universal serta kebutuhan yang muncul akibat penyakit atau cedera.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 222,
      "text": "Kebutuhan perawatan diri akibat penyimpangan kesehatan muncul ketika...",
      "options": [
        "Individu mengalami proses tumbuh normal",
        "Keluarga mengalami perubahan ekonomi tanpa kondisi kesehatan",
        "Individu hanya membutuhkan rekreasi",
        "Individu menghadapi penyakit, cedera, pemeriksaan, pengobatan, atau konsekuensi yang harus dikelola",
        "Pasien telah mencapai seluruh tujuan perawatan"
      ],
      "correct": 3,
      "answerText": "Individu menghadapi penyakit, cedera, pemeriksaan, pengobatan, atau konsekuensi yang harus dikelola",
      "explanation": "Health-deviation self-care requisites muncul karena kondisi kesehatan yang berubah. Pasien mungkin perlu memahami penyakit, menjalani terapi, mengelola efek, dan mencari bantuan.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 223,
      "text": "[Kasus] Pasien gagal jantung masuk rumah sakit dalam kondisi sangat lemah, kemudian membaik dan mulai berlatih mengelola obat serta diet. Perubahan sistem keperawatan yang paling masuk akal adalah...",
      "options": [
        "Menggunakan satu sistem secara tetap untuk semua tahap",
        "Mengubah sistem menjadi teori kenyamanan",
        "Dari kompensasi total menuju kompensasi parsial lalu suportif-edukatif sesuai kemampuan",
        "Tetap menggunakan kompensasi total sepanjang hidup",
        "Langsung menghentikan bantuan tanpa evaluasi"
      ],
      "correct": 2,
      "answerText": "Dari kompensasi total menuju kompensasi parsial lalu suportif-edukatif sesuai kemampuan",
      "explanation": "Sistem keperawatan dapat berubah seiring kondisi pasien. Saat pasien mulai mampu berpartisipasi, bantuan dapat dikurangi dan beralih ke edukasi serta dukungan.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 224,
      "text": "Basic conditioning factors dalam teori Orem berfungsi untuk...",
      "options": [
        "Menjelaskan faktor yang memengaruhi kemampuan dan tuntutan perawatan diri",
        "Menetapkan fase hubungan terapeutik",
        "Menentukan diagnosis medis secara otomatis",
        "Mengukur tingkat kenyamanan saja",
        "Menentukan tingkat bukti suatu jurnal"
      ],
      "correct": 0,
      "answerText": "Menjelaskan faktor yang memengaruhi kemampuan dan tuntutan perawatan diri",
      "explanation": "Faktor kondisi dasar mencakup usia, jenis kelamin, tahap perkembangan, kesehatan, orientasi sosiokultural, sistem pelayanan, keluarga, pola hidup, lingkungan, dan sumber daya. Faktor ini dapat memengaruhi kemampuan maupun tuntutan perawatan diri.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 225,
      "text": "[Kasus] Pasien mampu melakukan perawatan kaki diabetes setelah latihan, tetapi masih ragu dan belum yakin dapat melakukannya dengan benar di rumah. Intervensi yang paling sesuai dalam sistem suportif-edukatif adalah...",
      "options": [
        "Mengambil alih seluruh perawatan kaki",
        "Memberi selebaran tanpa mengecek pemahaman",
        "Meminta pasien menandatangani kepatuhan",
        "Demonstrasi, latihan ulang, teach-back, dan dukungan sampai pasien lebih mampu",
        "Menghentikan edukasi karena pasien sudah pernah mendengar"
      ],
      "correct": 3,
      "answerText": "Demonstrasi, latihan ulang, teach-back, dan dukungan sampai pasien lebih mampu",
      "explanation": "Sistem suportif-edukatif bukan sekadar memberikan informasi. Perawat melatih keterampilan, memeriksa pemahaman melalui teach-back, menyusun tujuan kecil, dan membantu mengatasi hambatan.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 226,
      "text": "Apa perbedaan antara teori perawatan diri dan teori defisit perawatan diri?",
      "options": [
        "Keduanya sama-sama hanya membahas keluarga",
        "Teori defisit menjelaskan cara mencari jurnal",
        "Teori perawatan diri menjelaskan hubungan terapeutik, teori defisit menjelaskan fase resolusi",
        "Teori perawatan diri hanya berlaku pada pasien tidak sadar",
        "Teori perawatan diri menjelaskan tindakan merawat diri, sedangkan teori defisit menjelaskan kapan kebutuhan bantuan keperawatan muncul"
      ],
      "correct": 4,
      "answerText": "Teori perawatan diri menjelaskan tindakan merawat diri, sedangkan teori defisit menjelaskan kapan kebutuhan bantuan keperawatan muncul",
      "explanation": "Teori Orem memiliki beberapa bagian yang saling melengkapi. Perawatan diri menjelaskan tindakan yang dilakukan individu, sedangkan defisit muncul saat kemampuan tidak cukup memenuhi tuntutan.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 227,
      "text": "[Kasus] Pasien dapat melakukan suntik insulin secara teknis, tetapi biaya pembelian alat dan obat membuat tindakan tidak berkelanjutan. Fokus intervensi yang tepat adalah...",
      "options": [
        "Mengatasi hambatan sumber daya dan menghubungkan pasien dengan dukungan sistem pelayanan",
        "Mengambil alih keputusan pasien secara permanen",
        "Menganggap kemampuan teknis sudah menyelesaikan semua masalah",
        "Mengulang demonstrasi teknik tanpa membahas biaya",
        "Menilai pasien tidak disiplin"
      ],
      "correct": 0,
      "answerText": "Mengatasi hambatan sumber daya dan menghubungkan pasien dengan dukungan sistem pelayanan",
      "explanation": "Orem tidak hanya menilai keterampilan. Sumber daya dan sistem pelayanan termasuk faktor yang memengaruhi perawatan diri. Perawat perlu menggabungkan dukungan individu dengan advokasi dan penghubungan layanan.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 228,
      "text": "Dalam sistem kompensasi parsial, tanggung jawab tindakan perawatan diri...",
      "options": [
        "Seluruhnya diserahkan kepada keluarga",
        "Dibagi antara pasien dan perawat sesuai kemampuan serta risiko",
        "Seluruhnya diambil alih perawat",
        "Tidak dilakukan sampai pasien sembuh",
        "Hanya dilakukan pasien tanpa bantuan"
      ],
      "correct": 1,
      "answerText": "Dibagi antara pasien dan perawat sesuai kemampuan serta risiko",
      "explanation": "Kompensasi parsial berada di antara pengambilalihan penuh dan dukungan edukatif. Perawat membantu bagian yang belum dapat dilakukan pasien dan mendorong partisipasi pada bagian yang mampu.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 229,
      "text": "[Kasus] Keluarga lansia mengatur semua aktivitas harian tanpa memberi kesempatan lansia melakukan hal yang masih mampu. Risiko dari cara tersebut menurut Orem adalah...",
      "options": [
        "Lansia menjadi mandiri tanpa latihan",
        "Agen dependen tidak lagi memerlukan dukungan",
        "Defisit pasti langsung hilang",
        "Kemampuan perawatan diri yang masih ada tidak terlatih dan dapat semakin bergantung",
        "Tuntutan perawatan diri otomatis menurun"
      ],
      "correct": 3,
      "answerText": "Kemampuan perawatan diri yang masih ada tidak terlatih dan dapat semakin bergantung",
      "explanation": "Bantuan berlebihan dapat mengurangi kesempatan mempertahankan kemampuan. Keluarga perlu dibimbing memberi dukungan proporsional dan memperhatikan kesejahteraan agen dependen.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 230,
      "text": "Peran perawat dalam teori Orem yang paling tepat adalah...",
      "options": [
        "Mengukur hubungan terapeutik sebagai satu-satunya hasil",
        "Menilai kenyamanan tanpa memperhatikan tindakan pasien",
        "Menentukan seluruh keputusan keluarga",
        "Menyusun lingkungan tanpa menilai kemampuan",
        "Menilai kesenjangan antara kebutuhan dan kemampuan perawatan diri, lalu menentukan sistem bantuan"
      ],
      "correct": 4,
      "answerText": "Menilai kesenjangan antara kebutuhan dan kemampuan perawatan diri, lalu menentukan sistem bantuan",
      "explanation": "Perawat menilai self-care agency dan therapeutic self-care demand untuk mengetahui defisit. Berdasarkan hasil tersebut, sistem kompensasi total, parsial, atau suportif-edukatif dipilih.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 231,
      "text": "[Kasus] Petani dengan diabetes hanya dapat memeriksa gula darah pada waktu tertentu karena bekerja jauh dari rumah dan membawa alat sulit. Penyesuaian rencana yang sesuai Orem adalah...",
      "options": [
        "Menetapkan jadwal ideal tanpa menanyakan rutinitas",
        "Meminta pasien berhenti bekerja tanpa alternatif",
        "Menghilangkan pemantauan agar pasien tidak terbebani",
        "Menyusun cara pemantauan dan jadwal yang realistis dengan pola kerja serta akses pasien",
        "Menilai bahwa pasien tidak peduli pada kesehatan"
      ],
      "correct": 3,
      "answerText": "Menyusun cara pemantauan dan jadwal yang realistis dengan pola kerja serta akses pasien",
      "explanation": "Dalam agronursing, tuntutan perawatan diri dipengaruhi musim, panas, paparan kimia, dan waktu kerja. Rencana harus menyesuaikan pola hidup dan sumber daya pasien.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 232,
      "text": "Apa hubungan antara kemampuan perawatan diri dan tuntutan perawatan diri?",
      "options": [
        "Semakin besar kemampuan selalu semakin besar defisit",
        "Kemampuan hanya dipengaruhi oleh keinginan pasien",
        "Bantuan diperlukan hanya ketika keduanya sama",
        "Bantuan diperlukan ketika kemampuan tidak cukup memenuhi keseluruhan tindakan yang dibutuhkan",
        "Tuntutan tidak pernah berubah"
      ],
      "correct": 3,
      "answerText": "Bantuan diperlukan ketika kemampuan tidak cukup memenuhi keseluruhan tindakan yang dibutuhkan",
      "explanation": "Defisit perawatan diri terjadi ketika kemampuan tidak dapat memenuhi seluruh tuntutan. Keduanya dapat berubah menurut kondisi kesehatan, perkembangan, dan lingkungan.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 233,
      "text": "[Kasus] Pasien baru didiagnosis penyakit kronis dan harus belajar mengenali gejala bahaya serta efek pengobatan. Jenis kebutuhan perawatan diri yang paling tepat adalah...",
      "options": [
        "Kebutuhan rekreasi",
        "Kebutuhan universal saja",
        "Kebutuhan integritas institusi",
        "Kebutuhan perkembangan saja",
        "Kebutuhan akibat penyimpangan kesehatan"
      ],
      "correct": 4,
      "answerText": "Kebutuhan akibat penyimpangan kesehatan",
      "explanation": "Diagnosis dan pengobatan dapat menimbulkan tuntutan baru seperti memahami penyakit, mengikuti terapi, mengenali komplikasi, dan mencari bantuan. Hal tersebut termasuk health-deviation self-care requisites.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 234,
      "text": "Kritik utama terhadap penerapan Orem secara terlalu individualistik adalah...",
      "options": [
        "Teori menolak edukasi",
        "Teori hanya berlaku bagi pasien tidak sadar",
        "Teori tidak mempertimbangkan keluarga sama sekali",
        "Teori tidak mengakui kemampuan manusia untuk belajar",
        "Risiko menganggap perawatan diri sepenuhnya tanggung jawab pasien dan mengabaikan hambatan struktural"
      ],
      "correct": 4,
      "answerText": "Risiko menganggap perawatan diri sepenuhnya tanggung jawab pasien dan mengabaikan hambatan struktural",
      "explanation": "Buku mengingatkan bahwa ketidakmampuan dapat berasal dari kemiskinan, layanan yang jauh, kebijakan kerja, atau diskriminasi. Perawat perlu menggabungkan dukungan individu dengan advokasi sistem.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 235,
      "text": "[Kasus] Pasien mengalami gangguan penglihatan sehingga sulit membaca label obat, tetapi mampu menelan dan mengatur obat dengan bantuan alat. Intervensi yang paling sesuai adalah...",
      "options": [
        "Meminta keluarga mengelola semua keputusan",
        "Menghapus edukasi karena pasien sulit membaca",
        "Mengambil alih pengobatan permanen tanpa penilaian",
        "Menganggap pasien tidak dapat mandiri dalam semua hal",
        "Menyesuaikan lingkungan dan alat bantu sambil melatih pasien menjalankan perawatan diri"
      ],
      "correct": 4,
      "answerText": "Menyesuaikan lingkungan dan alat bantu sambil melatih pasien menjalankan perawatan diri",
      "explanation": "Self-care agency dapat diperkuat melalui penataan lingkungan dan dukungan alat. Orem mendorong sistem bantuan yang sesuai dengan kemampuan, bukan memberi label ketidakmampuan secara menyeluruh.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 236,
      "text": "Peran agen dependen paling jelas terlihat pada situasi...",
      "options": [
        "Pasien dewasa mengelola semua kebutuhannya secara mandiri",
        "Orang tua melakukan perawatan diri untuk anak yang belum mampu melakukannya sendiri",
        "Dokter menetapkan diagnosis medis",
        "Petugas administrasi mengatur jadwal klinik",
        "Perawat menilai jurnal penelitian"
      ],
      "correct": 1,
      "answerText": "Orang tua melakukan perawatan diri untuk anak yang belum mampu melakukannya sendiri",
      "explanation": "Agen dependen adalah orang yang merawat individu lain. Contoh yang umum adalah orang tua yang merawat anak atau keluarga yang membantu lansia.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 237,
      "text": "[Kasus] Pasien mampu mengganti balutan sederhana tetapi belum memahami tanda infeksi yang mengharuskan datang ke fasilitas kesehatan. Perawat sebaiknya mengutamakan...",
      "options": [
        "Mengambil alih seluruh perawatan luka",
        "Membatasi pasien agar tidak melihat lukanya",
        "Edukasi dan penguatan kemampuan mengenali tanda bahaya",
        "Menunda edukasi sampai ada infeksi",
        "Mengganti rencana dengan terapi yang tidak terkait"
      ],
      "correct": 2,
      "answerText": "Edukasi dan penguatan kemampuan mengenali tanda bahaya",
      "explanation": "Sistem suportif-edukatif tepat ketika pasien telah memiliki kemampuan dasar tetapi membutuhkan pengetahuan untuk mengambil keputusan. Mengenali tanda bahaya merupakan bagian penting dari pengelolaan kondisi kesehatan.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 238,
      "text": "Mengapa evaluasi Orem perlu menilai perubahan tingkat bantuan dari waktu ke waktu?",
      "options": [
        "Karena kemampuan pasien tidak dapat diperkirakan",
        "Karena sistem perawatan harus selalu berganti setiap hari",
        "Karena tujuan teori adalah meningkatkan ketergantungan",
        "Karena kemampuan dan kebutuhan pasien dapat berubah sehingga sistem bantuan perlu disesuaikan",
        "Karena evaluasi hanya dilakukan saat pasien pulang"
      ],
      "correct": 3,
      "answerText": "Karena kemampuan dan kebutuhan pasien dapat berubah sehingga sistem bantuan perlu disesuaikan",
      "explanation": "Kondisi pasien dapat berubah dari tidak mampu menjadi mampu berpartisipasi. Evaluasi menilai penurunan defisit dan peningkatan kemampuan agar bantuan tidak berlebihan atau kurang.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 239,
      "text": "[Kasus] Pasien memahami diet yang disarankan tetapi pilihan makanan di lingkungan rumahnya terbatas dan mahal. Perawat bekerja dengan keluarga untuk memilih alternatif yang terjangkau. Hal ini menunjukkan...",
      "options": [
        "Penggantian kebutuhan nutrisi oleh kebutuhan spiritual",
        "Penerapan perawatan diri yang mempertimbangkan faktor sosiokultural dan sumber daya",
        "Penggunaan sistem kompensasi total",
        "Pengabaian teori karena pasien memiliki keterbatasan",
        "Kewajiban pasien membeli makanan ideal apa pun biayanya"
      ],
      "correct": 1,
      "answerText": "Penerapan perawatan diri yang mempertimbangkan faktor sosiokultural dan sumber daya",
      "explanation": "Kemampuan perawatan diri dipengaruhi faktor sosial dan lingkungan. Intervensi yang mempertimbangkan harga, ketersediaan pangan, dan kebiasaan keluarga lebih mungkin dilakukan secara berkelanjutan.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 240,
      "text": "Sistem suportif-edukatif paling tepat digunakan ketika...",
      "options": [
        "Seluruh kebutuhan pasien telah terpenuhi tanpa bantuan",
        "Pasien tidak memiliki kebutuhan perawatan diri",
        "Pasien mampu atau berpotensi merawat diri tetapi memerlukan pengetahuan, keterampilan, dukungan, atau bantuan keputusan",
        "Pasien sama sekali tidak mampu melakukan tindakan penting",
        "Perawat harus mengambil alih seluruh tindakan"
      ],
      "correct": 2,
      "answerText": "Pasien mampu atau berpotensi merawat diri tetapi memerlukan pengetahuan, keterampilan, dukungan, atau bantuan keputusan",
      "explanation": "Sistem suportif-edukatif berfokus pada mengajar, membimbing, mendukung, dan menata lingkungan. Sistem ini sesuai saat kapasitas pasien ada atau dapat dikembangkan.",
      "chapter": "BAB 8",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    }
  ],
  "BAB 9": [
    {
      "id": 241,
      "text": "[Kasus] Pasien amputasi mengalami luka operasi yang membaik, tetapi ia merasa citra tubuhnya berubah dan khawatir tidak dapat kembali bekerja. Berdasarkan Roy, pengkajian perlu mencakup...",
      "options": [
        "Hanya mode fisiologis",
        "Hanya mekanisme regulator",
        "Hanya stimulus residual",
        "Hanya mode interdependensi",
        "Mode fisiologis, konsep diri, dan fungsi peran"
      ],
      "correct": 4,
      "answerText": "Mode fisiologis, konsep diri, dan fungsi peran",
      "explanation": "Roy menilai adaptasi melalui empat mode yang saling berkaitan. Pada kasus ini luka dan mobilitas termasuk fisiologis, perubahan citra tubuh termasuk konsep diri, dan kekhawatiran bekerja termasuk fungsi peran.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 242,
      "text": "Roy Adaptation Model memandang manusia sebagai...",
      "options": [
        "Individu yang selalu mampu mengatasi semua stimulus",
        "Penerima pasif tindakan perawat",
        "Sistem yang tidak mengalami perubahan",
        "Sistem adaptif yang berinteraksi dengan lingkungan",
        "Kumpulan organ tanpa hubungan dengan lingkungan"
      ],
      "correct": 3,
      "answerText": "Sistem adaptif yang berinteraksi dengan lingkungan",
      "explanation": "Roy melihat manusia sebagai sistem adaptif yang merespons perubahan lingkungan. Adaptasi merupakan proses untuk mempertahankan integritas, pertumbuhan, dan kualitas hidup, bukan keadaan yang tetap.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 243,
      "text": "[Kasus] Seorang pasien baru mengalami cedera dan mengeluhkan nyeri hebat pada area yang terluka. Dalam Roy, stimulus yang paling langsung sedang dihadapi pasien adalah...",
      "options": [
        "Stimulus residual",
        "Stimulus kontekstual",
        "Stimulus fokal",
        "Mode interdependensi",
        "Proses stabilizer"
      ],
      "correct": 2,
      "answerText": "Stimulus fokal",
      "explanation": "Stimulus fokal adalah stimulus yang paling langsung dihadapi individu. Nyeri akibat cedera pada saat ini menjadi faktor utama yang sedang memengaruhi respons pasien.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 244,
      "text": "Faktor lain yang memengaruhi respons pasien selain stimulus utama disebut...",
      "options": [
        "Stimulus kontekstual",
        "Mekanisme regulator",
        "Stimulus fokal",
        "Stimulus residual",
        "Output adaptif"
      ],
      "correct": 0,
      "answerText": "Stimulus kontekstual",
      "explanation": "Stimulus kontekstual adalah faktor lain yang ikut memberi pengaruh pada respons terhadap stimulus fokal. Faktor ini dapat memperberat atau mengurangi dampak stimulus utama.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 245,
      "text": "[Kasus] Pasien pascaoperasi merasa sangat takut karena pengalaman buruk saat dirawat bertahun-tahun lalu. Ia belum dapat menjelaskan seberapa besar pengalaman tersebut memengaruhi ketakutannya. Faktor itu paling tepat dikategorikan sebagai...",
      "options": [
        "Stimulus kontekstual",
        "Stimulus fokal",
        "Proses stabilizer",
        "Stimulus residual",
        "Mode fisiologis"
      ],
      "correct": 3,
      "answerText": "Stimulus residual",
      "explanation": "Stimulus residual merupakan faktor yang pengaruhnya belum jelas atau sulit dipastikan, seperti keyakinan dan pengalaman masa lalu. Perawat perlu menggali tanpa langsung menganggap faktor tersebut sebagai penyebab utama.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 246,
      "text": "Mekanisme koping regulator dalam teori Roy terutama bekerja melalui...",
      "options": [
        "Pembagian peran dalam komunitas",
        "Proses fisiologis dan kimia",
        "Pengaturan kebijakan organisasi",
        "Persepsi, pembelajaran, dan penilaian",
        "Dukungan keluarga dan norma sosial"
      ],
      "correct": 1,
      "answerText": "Proses fisiologis dan kimia",
      "explanation": "Regulator adalah mekanisme koping yang bekerja melalui proses fisiologis dan kimia. Berbeda dengan cognator yang melibatkan persepsi, pembelajaran, penilaian, dan emosi.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 247,
      "text": "[Kasus] Pasien harus menerima perubahan bentuk tubuh dan mulai menilai ulang kemampuan dirinya setelah amputasi. Mode adaptasi yang paling langsung terkait adalah...",
      "options": [
        "Konsep diri",
        "Interdependensi",
        "Stimulus kontekstual",
        "Fisiologis",
        "Fungsi peran"
      ],
      "correct": 0,
      "answerText": "Konsep diri",
      "explanation": "Mode konsep diri berkaitan dengan persepsi terhadap diri dan citra tubuh. Perubahan bentuk tubuh dapat memengaruhi identitas, penerimaan diri, dan keyakinan pasien mengenai kemampuannya.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 248,
      "text": "Empat mode adaptasi dalam Roy adalah...",
      "options": [
        "Primer, sekunder, tersier, dan pemulihan",
        "Orientasi, identifikasi, eksploitasi, dan resolusi",
        "Fisik, psikologis, sosial, dan spiritual",
        "Fisiologis, konsep diri, fungsi peran, dan interdependensi",
        "Relief, ease, transcendence, dan lingkungan"
      ],
      "correct": 3,
      "answerText": "Fisiologis, konsep diri, fungsi peran, dan interdependensi",
      "explanation": "Empat mode adaptasi menjadi struktur untuk mengkaji respons manusia. Perawat menilai fungsi fisik, persepsi diri, peran sosial, dan hubungan dukungan.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 249,
      "text": "[Kasus] Setelah menjadi kepala keluarga dengan keterbatasan mobilitas, pasien merasa tidak mampu lagi menjalankan tanggung jawabnya. Mode yang paling relevan untuk dianalisis adalah...",
      "options": [
        "Konsep diri",
        "Interdependensi",
        "Fungsi peran",
        "Stimulus residual",
        "Fisiologis"
      ],
      "correct": 2,
      "answerText": "Fungsi peran",
      "explanation": "Mode fungsi peran berhubungan dengan kemampuan menjalankan peran sosial. Perawat mengkaji perubahan peran dan membantu pasien menemukan cara adaptif untuk berpartisipasi kembali.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 250,
      "text": "Mekanisme cognator terutama melibatkan...",
      "options": [
        "Kebutuhan universal",
        "Persepsi, pembelajaran, penilaian, dan emosi",
        "Garis pertahanan fleksibel",
        "Relief dan ease",
        "Perubahan fisiologis dan kimia saja"
      ],
      "correct": 1,
      "answerText": "Persepsi, pembelajaran, penilaian, dan emosi",
      "explanation": "Cognator merupakan mekanisme koping yang memproses informasi melalui persepsi, pembelajaran, penilaian, dan emosi. Mekanisme ini berperan dalam cara individu memahami serta merespons perubahan.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 251,
      "text": "[Kasus] Seorang pasien pindah ke kota untuk menjalani terapi. Ia memiliki dukungan keluarga yang kuat melalui komunikasi jarak jauh, tetapi merasa kesepian dan tidak punya teman di lingkungan baru. Mode Roy yang perlu dikaji adalah...",
      "options": [
        "Interdependensi",
        "Mekanisme regulator",
        "Fungsi peran saja",
        "Fisiologis",
        "Konsep diri saja"
      ],
      "correct": 0,
      "answerText": "Interdependensi",
      "explanation": "Mode interdependensi menilai hubungan, dukungan, dan pertukaran afeksi. Jumlah kontak tidak cukup; kualitas, akses, dan kesesuaian dukungan juga perlu dinilai.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 252,
      "text": "Urutan awal proses keperawatan Roy adalah...",
      "options": [
        "Menetapkan outcome tanpa menilai respons",
        "Mengidentifikasi tokoh teori terlebih dahulu",
        "Menilai hasil setelah tindakan tanpa data dasar",
        "Menilai perilaku pada empat mode, kemudian menilai stimulus yang memengaruhinya",
        "Menentukan intervensi sebelum pengkajian"
      ],
      "correct": 3,
      "answerText": "Menilai perilaku pada empat mode, kemudian menilai stimulus yang memengaruhinya",
      "explanation": "Proses Roy dimulai dengan menilai perilaku pada empat mode, lalu mengkaji stimulus fokal, kontekstual, dan residual. Setelah itu perawat menyusun diagnosis, tujuan, intervensi, dan evaluasi.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 253,
      "text": "[Kasus] Perawat menemukan bahwa pasien tidak mengikuti latihan rehabilitasi. Ia tidak langsung memberi label tidak kooperatif, tetapi mengkaji rasa takut, nyeri, pengalaman sebelumnya, dan dukungan keluarga. Tindakan ini sesuai Roy karena...",
      "options": [
        "Stimulus hanya berupa faktor fisik",
        "Perawat harus menetapkan intervensi tanpa pengkajian",
        "Semua hambatan berasal dari kemauan pasien",
        "Respons pasien tidak perlu dianalisis",
        "Perawat menilai perilaku sekaligus stimulus yang memengaruhinya"
      ],
      "correct": 4,
      "answerText": "Perawat menilai perilaku sekaligus stimulus yang memengaruhinya",
      "explanation": "Roy menekankan bahwa perawat tidak hanya menilai masalah atau perilaku, tetapi juga stimulus yang memengaruhi respons. Dua pasien dengan gejala sama dapat memiliki stimulus dan kemampuan koping berbeda.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 254,
      "text": "Perilaku dalam Roy dinilai adaptif atau tidak efektif dengan mempertimbangkan...",
      "options": [
        "Satu standar yang sama untuk semua usia",
        "Tujuan, norma, tahap perkembangan, dan konteks",
        "Jumlah kunjungan pasien",
        "Hanya hasil laboratorium",
        "Keinginan perawat saja"
      ],
      "correct": 1,
      "answerText": "Tujuan, norma, tahap perkembangan, dan konteks",
      "explanation": "Respons tidak dapat dinilai tanpa konteks. Perawat mempertimbangkan tujuan, norma, perkembangan, dan situasi pasien agar tidak menyimpulkan perilaku sebagai tidak adaptif hanya karena berbeda dari kebiasaan petugas.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 255,
      "text": "[Kasus] Pasien dengan penyakit kronis mulai menerima kondisi, mampu mengelola gejala, dan menemukan cara baru menjalankan aktivitas. Penilaian Roy yang paling tepat adalah...",
      "options": [
        "Semua stimulus telah hilang",
        "Adaptasi tidak mungkin terjadi pada penyakit kronis",
        "Proses perawatan harus dihentikan tanpa evaluasi",
        "Pasien harus bebas gejala sebelum disebut adaptif",
        "Terdapat perubahan menuju respons adaptif dan peningkatan integritas"
      ],
      "correct": 4,
      "answerText": "Terdapat perubahan menuju respons adaptif dan peningkatan integritas",
      "explanation": "Adaptasi tidak berarti penyakit hilang. Respons yang mendukung integritas dan kualitas hidup, seperti kemampuan mengelola gejala dan menyesuaikan aktivitas, dapat menunjukkan adaptasi yang lebih baik.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 256,
      "text": "Intervensi dalam Roy dapat dilakukan dengan cara...",
      "options": [
        "Menghilangkan seluruh hubungan sosial pasien",
        "Mengabaikan respons perilaku",
        "Mengambil alih semua keputusan pasien",
        "Menetapkan satu tindakan untuk semua orang",
        "Memodifikasi stimulus atau memperkuat proses koping"
      ],
      "correct": 4,
      "answerText": "Memodifikasi stimulus atau memperkuat proses koping",
      "explanation": "Perawat menggunakan hasil pengkajian stimulus untuk mengarahkan intervensi. Tindakan dapat mengurangi pengaruh stimulus atau memperkuat kemampuan koping pasien.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 257,
      "text": "[Kasus] Sebuah desa terdampak banjir. Selain banjir, petani kehilangan tanaman, akses air bersih terganggu, dan tempat tinggal rusak. Dalam analisis Roy, banjir merupakan...",
      "options": [
        "Mode konsep diri",
        "Mekanisme cognator",
        "Stimulus residual",
        "Stimulus kontekstual",
        "Stimulus fokal"
      ],
      "correct": 4,
      "answerText": "Stimulus fokal",
      "explanation": "Stimulus fokal adalah masalah paling langsung yang dihadapi kelompok. Faktor lain seperti kehilangan tanaman, akses air, penyakit, dan kondisi tempat tinggal dapat berperan sebagai stimulus kontekstual.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 258,
      "text": "Mengapa proses keperawatan Roy disebut siklik?",
      "options": [
        "Karena tahapnya harus selalu diulang tanpa perubahan",
        "Karena intervensi tidak boleh dievaluasi",
        "Karena hasil evaluasi dapat mendorong penilaian ulang perilaku, stimulus, dan intervensi",
        "Karena pasien tidak terlibat dalam proses",
        "Karena perawat hanya bekerja pada satu mode"
      ],
      "correct": 2,
      "answerText": "Karena hasil evaluasi dapat mendorong penilaian ulang perilaku, stimulus, dan intervensi",
      "explanation": "Jika perilaku belum adaptif, perawat menilai kembali stimulus dan intervensi. Proses berulang ini memungkinkan penyesuaian berdasarkan respons pasien dan perubahan kondisi.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 259,
      "text": "[Kasus] Pasien mengalami sesak, kehilangan kemampuan bekerja, dan mulai menjauh dari keluarga. Perawat memilih mengkaji hanya frekuensi napas karena dianggap paling penting. Kekurangan pendekatan ini menurut Roy adalah...",
      "options": [
        "Empat mode tidak dapat digunakan bersamaan",
        "Mode fungsi peran dan interdependensi serta stimulus lain dapat terlewat",
        "Pengkajian cukup dilakukan pada stimulus residual",
        "Data fisiologis tidak penting",
        "Semua masalah harus ditangani secara psikologis"
      ],
      "correct": 1,
      "answerText": "Mode fungsi peran dan interdependensi serta stimulus lain dapat terlewat",
      "explanation": "Mode fisiologis memang penting, tetapi teori Roy menekankan respons manusia secara menyeluruh. Dampak pada peran dan hubungan dapat memengaruhi adaptasi sehingga perlu dinilai bersama.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 260,
      "text": "Apa tujuan adaptasi menurut Roy?",
      "options": [
        "Menghilangkan semua perubahan lingkungan",
        "Menjamin semua gejala hilang dalam waktu singkat",
        "Mempertahankan integritas, mendukung pertumbuhan, dan meningkatkan kualitas hidup melalui respons terhadap perubahan",
        "Menghindari setiap bentuk stres",
        "Membuat pasien tidak bergantung kepada siapa pun"
      ],
      "correct": 2,
      "answerText": "Mempertahankan integritas, mendukung pertumbuhan, dan meningkatkan kualitas hidup melalui respons terhadap perubahan",
      "explanation": "Adaptasi merupakan proses merespons perubahan, bukan keadaan tanpa stresor. Tujuan keperawatan ialah mendukung respons yang mempertahankan integritas dan kualitas hidup.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 261,
      "text": "[Kasus] Pasien menolak kembali bekerja karena yakin dirinya tidak lagi mampu meskipun fungsi fisik sudah meningkat. Perawat membantu mengidentifikasi keyakinan, memberi pengalaman berhasil bertahap, dan mendiskusikan penyesuaian pekerjaan. Tindakan ini terutama mendukung...",
      "options": [
        "Mode interdependensi saja",
        "Adaptasi pada mode konsep diri dan fungsi peran",
        "Mode fisiologis saja",
        "Mekanisme regulator saja",
        "Stimulus fokal saja"
      ],
      "correct": 1,
      "answerText": "Adaptasi pada mode konsep diri dan fungsi peran",
      "explanation": "Keyakinan tentang kemampuan diri berkaitan dengan konsep diri, sedangkan kembali bekerja berkaitan dengan fungsi peran. Intervensi menghubungkan persepsi diri dengan partisipasi sosial.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 262,
      "text": "Perbedaan stimulus residual dan kontekstual yang paling tepat adalah...",
      "options": [
        "Stimulus kontekstual selalu berasal dari dalam tubuh",
        "Stimulus residual selalu paling kuat",
        "Keduanya tidak berhubungan dengan respons pasien",
        "Stimulus residual hanya terjadi pada kelompok",
        "Stimulus kontekstual diketahui ikut memengaruhi respons, sedangkan pengaruh stimulus residual belum jelas atau sulit dipastikan"
      ],
      "correct": 4,
      "answerText": "Stimulus kontekstual diketahui ikut memengaruhi respons, sedangkan pengaruh stimulus residual belum jelas atau sulit dipastikan",
      "explanation": "Stimulus kontekstual adalah faktor yang memberi pengaruh selain stimulus fokal. Stimulus residual merujuk pada faktor yang dampaknya belum jelas, seperti keyakinan atau pengalaman masa lalu.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 263,
      "text": "[Kasus] Dua pasien pascastroke memiliki kelemahan otot dengan tingkat serupa, tetapi respons latihan berbeda. Pasien A didukung keluarga dan punya pengalaman latihan positif; pasien B takut jatuh karena pernah cedera. Kesimpulan paling tepat adalah...",
      "options": [
        "Respons adaptasi dipengaruhi stimulus dan kemampuan koping yang berbeda pada tiap pasien",
        "Perbedaan hanya dapat dijelaskan oleh usia",
        "Model Roy hanya berlaku untuk masalah emosional",
        "Pasien harus merespons sama jika gejalanya sama",
        "Dukungan keluarga tidak memengaruhi adaptasi"
      ],
      "correct": 0,
      "answerText": "Respons adaptasi dipengaruhi stimulus dan kemampuan koping yang berbeda pada tiap pasien",
      "explanation": "Roy menekankan bahwa gejala yang sama tidak selalu menghasilkan respons yang sama. Stimulus, pengalaman, dukungan, dan mekanisme koping memengaruhi proses adaptasi.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 264,
      "text": "Dalam Roy, perilaku adaptif pada mode fisiologis dapat terlihat melalui...",
      "options": [
        "Kemampuan mempertahankan fungsi tubuh dan memenuhi kebutuhan fisiologis sesuai kondisi",
        "Memperoleh dukungan sosial saja",
        "Kembali menjalankan peran keluarga saja",
        "Menyusun hubungan terapeutik",
        "Perubahan citra tubuh saja"
      ],
      "correct": 0,
      "answerText": "Kemampuan mempertahankan fungsi tubuh dan memenuhi kebutuhan fisiologis sesuai kondisi",
      "explanation": "Mode fisiologis berkaitan dengan fungsi fisik dan kebutuhan tubuh. Penilaian disesuaikan dengan kondisi pasien, misalnya pernapasan, nutrisi, mobilitas, dan pemulihan luka.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 265,
      "text": "[Kasus] Pasien kehilangan pekerjaan setelah penyakitnya membatasi aktivitas. Perawat membantu mencari alternatif peran dan aktivitas yang tetap memberi rasa kontribusi. Fokus intervensi tersebut adalah...",
      "options": [
        "Stimulus residual",
        "Konteks lingkungan kenyamanan",
        "Mode fisiologis",
        "Mode fungsi peran",
        "Mekanisme regulator"
      ],
      "correct": 3,
      "answerText": "Mode fungsi peran",
      "explanation": "Mode fungsi peran mengkaji kemampuan menjalankan peran sosial. Perubahan peran dapat menimbulkan masalah adaptasi dan membutuhkan penyesuaian yang bermakna bagi pasien.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 266,
      "text": "Apa yang harus dilakukan perawat jika stimulus yang dicurigai sebagai penyebab belum jelas?",
      "options": [
        "Menggali dan menguji informasi melalui wawancara, observasi, pemeriksaan, dan sumber lain",
        "Mengabaikannya tanpa dokumentasi",
        "Langsung menetapkannya sebagai penyebab utama",
        "Meminta pasien menerima interpretasi perawat",
        "Mengganti pengkajian dengan pemberian edukasi"
      ],
      "correct": 0,
      "answerText": "Menggali dan menguji informasi melalui wawancara, observasi, pemeriksaan, dan sumber lain",
      "explanation": "Roy mengharuskan perawat mengkaji stimulus dan menghindari asumsi yang tidak diuji. Data dapat diperoleh dari berbagai sumber agar interpretasi lebih dapat dipertanggungjawabkan.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 267,
      "text": "[Kasus] Dalam rehabilitasi, pasien sudah dapat berjalan dengan tongkat tetapi belum percaya diri keluar rumah. Perawat membuat latihan bertahap di lingkungan aman dan melibatkan keluarga. Fokus intervensi ini adalah...",
      "options": [
        "Mengambil alih seluruh aktivitas",
        "Menghentikan evaluasi setelah latihan pertama",
        "Memperkuat proses koping dan respons adaptif",
        "Mengubah mode fisiologis menjadi kebutuhan spiritual",
        "Menghilangkan semua stimulus residual"
      ],
      "correct": 2,
      "answerText": "Memperkuat proses koping dan respons adaptif",
      "explanation": "Intervensi Roy dapat memperkuat mekanisme koping dan mengubah stimulus. Latihan bertahap memberi pengalaman baru yang dapat meningkatkan keyakinan dan kemampuan beradaptasi.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 268,
      "text": "Salah satu keterbatasan model adaptasi Roy yang perlu diperhatikan adalah...",
      "options": [
        "Model hanya berlaku pada anak",
        "Model tidak dapat digunakan pada pasien kronis",
        "Konsepnya cukup kompleks sehingga memerlukan pelatihan agar pengkajian tetap terarah",
        "Model hanya mengkaji aspek fisik",
        "Model menolak evaluasi"
      ],
      "correct": 2,
      "answerText": "Konsepnya cukup kompleks sehingga memerlukan pelatihan agar pengkajian tetap terarah",
      "explanation": "Buku mencatat kompleksitas konsep Roy dapat membuat pengkajian panjang. Pengguna perlu memahami kerangka agar data yang dikumpulkan tetap relevan dengan perilaku dan stimulus.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 269,
      "text": "[Kasus] Perawat menilai keberhasilan intervensi pada pasien amputasi hanya dari kondisi luka, tanpa melihat penerimaan tubuh, pekerjaan, dan dukungan keluarga. Evaluasi tersebut kurang lengkap karena...",
      "options": [
        "Empat mode hanya digunakan sebelum intervensi",
        "Evaluasi Roy hanya menilai kepuasan",
        "Luka tidak termasuk mode fisiologis",
        "Adaptasi perlu dinilai pada empat mode yang saling berkaitan",
        "Dukungan keluarga selalu tidak relevan"
      ],
      "correct": 3,
      "answerText": "Adaptasi perlu dinilai pada empat mode yang saling berkaitan",
      "explanation": "Model Roy mengharuskan penilaian pada empat mode. Luka termasuk fisiologis, tetapi adaptasi juga mencakup konsep diri, fungsi peran, dan interdependensi.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 270,
      "text": "Perbedaan utama antara regulator dan cognator dalam teori Roy adalah...",
      "options": [
        "Regulator bekerja pada organisasi, cognator pada lingkungan",
        "Regulator bekerja melalui proses fisiologis-kimia, sedangkan cognator melalui proses kognitif dan emosional",
        "Regulator adalah stimulus utama, cognator adalah stimulus residual",
        "Regulator merupakan dukungan sosial, cognator merupakan faktor ekonomi",
        "Keduanya merupakan fase hubungan terapeutik"
      ],
      "correct": 1,
      "answerText": "Regulator bekerja melalui proses fisiologis-kimia, sedangkan cognator melalui proses kognitif dan emosional",
      "explanation": "Kedua mekanisme merupakan jalur koping. Regulator melibatkan respons fisiologis dan kimia, sedangkan cognator melibatkan persepsi, pembelajaran, penilaian, serta emosi.",
      "chapter": "BAB 9",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    }
  ],
  "BAB 10": [
    {
      "id": 271,
      "text": "[Kasus] Seorang pasien baru mengetahui diagnosis penyakit kronis dan mengalami rasa takut yang kuat. Menurut Neuman, kecemasan yang berasal dari dalam diri pasien termasuk stressor...",
      "options": [
        "Interpersonal",
        "Organisasional",
        "Ekstrapersonal",
        "Lingkungan makro",
        "Intrapersonal"
      ],
      "correct": 4,
      "answerText": "Intrapersonal",
      "explanation": "Stressor intrapersonal berasal dari dalam individu, seperti nyeri, infeksi, ketakutan, atau konflik nilai. Perawat perlu menilai makna stressor bagi pasien serta kekuatan pertahanannya.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 272,
      "text": "Neuman Systems Model memandang klien sebagai...",
      "options": [
        "Sistem tertutup yang selalu stabil",
        "Individu yang tidak dipengaruhi lingkungan",
        "Sistem terbuka yang terus berinteraksi dengan stressor",
        "Kumpulan organ yang bekerja terpisah",
        "Penerima pasif tindakan kesehatan"
      ],
      "correct": 2,
      "answerText": "Sistem terbuka yang terus berinteraksi dengan stressor",
      "explanation": "Neuman menggambarkan klien sebagai sistem terbuka yang berinteraksi dengan stressor. Keperawatan bertujuan mengurangi dampak stressor dan memperkuat pertahanan untuk menjaga stabilitas.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 273,
      "text": "[Kasus] Pasien mengalami konflik berkepanjangan dengan anggota keluarga yang tinggal serumah. Dalam Neuman, konflik tersebut paling tepat digolongkan sebagai stressor...",
      "options": [
        "Residual",
        "Intrapersonal",
        "Fisiologis",
        "Interpersonal",
        "Ekstrapersonal"
      ],
      "correct": 3,
      "answerText": "Interpersonal",
      "explanation": "Stressor interpersonal muncul dalam hubungan antara individu, seperti konflik keluarga atau masalah komunikasi. Klasifikasi ini membantu perawat memilih intervensi yang sesuai sumber masalah.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 274,
      "text": "Stressor ekstrapersonal paling tepat dicontohkan oleh...",
      "options": [
        "Nyeri dan rasa takut",
        "Perubahan persepsi citra tubuh",
        "Konflik antara pasien dan pasangan",
        "Kecemasan akibat kenangan pribadi",
        "Kesulitan ekonomi, akses pelayanan, atau kondisi kerja"
      ],
      "correct": 4,
      "answerText": "Kesulitan ekonomi, akses pelayanan, atau kondisi kerja",
      "explanation": "Stressor ekstrapersonal berasal dari luar diri dan hubungan langsung, seperti biaya, akses layanan, atau lingkungan kerja. Faktor ini sering memerlukan dukungan dan perubahan pada tingkat sistem.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 275,
      "text": "[Kasus] Perawat memberikan edukasi keselamatan kerja dan vaksinasi kepada kelompok pekerja sebelum ada gejala akibat paparan. Berdasarkan Neuman, tindakan ini termasuk...",
      "options": [
        "Pencegahan sekunder",
        "Pencegahan primer",
        "Pencegahan tersier",
        "Reconstitution",
        "Garis resistensi"
      ],
      "correct": 1,
      "answerText": "Pencegahan primer",
      "explanation": "Pencegahan primer dilakukan sebelum reaksi terhadap stressor terjadi. Tujuannya mengurangi paparan dan memperkuat garis pertahanan fleksibel, misalnya melalui edukasi dan vaksinasi.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 276,
      "text": "Pencegahan sekunder menurut Neuman dilakukan ketika...",
      "options": [
        "Belum ada paparan atau reaksi",
        "Pasien telah stabil dan sedang menjalani pemulihan",
        "Perawat hanya melakukan promosi kesehatan umum",
        "Reaksi terhadap stressor sudah muncul dan perlu dideteksi serta ditangani",
        "Sistem belum menghadapi stressor"
      ],
      "correct": 3,
      "answerText": "Reaksi terhadap stressor sudah muncul dan perlu dideteksi serta ditangani",
      "explanation": "Pencegahan sekunder dilakukan setelah reaksi muncul. Fokusnya mendeteksi gejala, menangani kondisi akut, memperkuat garis resistensi, dan membatasi kerusakan.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 277,
      "text": "[Kasus] Setelah pasien stabil dari krisis asma, perawat menyusun rehabilitasi, tindak lanjut, dan dukungan agar kekambuhan dapat dicegah. Tahap pencegahan yang paling sesuai adalah...",
      "options": [
        "Pencegahan tersier",
        "Pengkajian awal",
        "Stressor fokal",
        "Pencegahan sekunder",
        "Pencegahan primer"
      ],
      "correct": 0,
      "answerText": "Pencegahan tersier",
      "explanation": "Pencegahan tersier dilakukan setelah stabilisasi. Tujuannya mendukung pemulihan, mempertahankan hasil, dan mencegah kekambuhan melalui rehabilitasi serta tindak lanjut.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 278,
      "text": "Garis pertahanan normal dalam model Neuman menggambarkan...",
      "options": [
        "Hasil akhir setelah rehabilitasi",
        "Faktor dari luar diri pasien",
        "Kondisi stabil yang biasa menjadi pola dasar sistem klien",
        "Respons yang aktif setelah stressor menembus pertahanan",
        "Penyangga dinamis yang berubah cepat"
      ],
      "correct": 2,
      "answerText": "Kondisi stabil yang biasa menjadi pola dasar sistem klien",
      "explanation": "Garis pertahanan normal menggambarkan tingkat stabilitas atau pola kesejahteraan yang biasanya dimiliki klien. Garis ini menjadi acuan untuk mengenali perubahan akibat stressor.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 279,
      "text": "[Kasus] Sebelum musim panen, perawat mengadakan edukasi penggunaan alat pelindung dan mengatur jadwal istirahat untuk mengurangi paparan panas. Intervensi ini bertujuan memperkuat...",
      "options": [
        "Reconstitution",
        "Stressor interpersonal",
        "Struktur dasar klien",
        "Garis pertahanan fleksibel",
        "Garis resistensi"
      ],
      "correct": 3,
      "answerText": "Garis pertahanan fleksibel",
      "explanation": "Garis pertahanan fleksibel merupakan penyangga dinamis yang dapat diperkuat sebelum stressor menembus pertahanan normal. Edukasi dan pengurangan paparan merupakan contoh pencegahan primer.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 280,
      "text": "Garis resistensi akan berperan terutama ketika...",
      "options": [
        "Pasien baru memulai hubungan terapeutik",
        "Kondisi klien selalu stabil",
        "Belum ada stressor",
        "Perawat mengukur kepuasan kenyamanan",
        "Stressor menembus pertahanan dan sistem perlu menghadapi reaksi serta pemulihan"
      ],
      "correct": 4,
      "answerText": "Stressor menembus pertahanan dan sistem perlu menghadapi reaksi serta pemulihan",
      "explanation": "Garis resistensi diaktifkan ketika stressor menembus pertahanan. Garis ini membantu sistem menghadapi reaksi dan bergerak menuju pemulihan.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 281,
      "text": "[Kasus] Dalam pengkajian, perawat menilai aspek fisiologis, psikologis, sosiokultural, perkembangan, dan spiritual pasien. Hal ini sesuai dengan Neuman karena...",
      "options": [
        "Setiap variabel harus dinilai terpisah tanpa hubungan",
        "Kelima variabel merupakan jenis stressor",
        "Variabel hanya digunakan untuk evaluasi organisasi",
        "Klien dipandang sebagai keseluruhan dengan lima variabel yang saling terkait",
        "Model hanya mengkaji aspek biologis"
      ],
      "correct": 3,
      "answerText": "Klien dipandang sebagai keseluruhan dengan lima variabel yang saling terkait",
      "explanation": "Neuman memandang klien sebagai keseluruhan yang terdiri atas variabel fisiologis, psikologis, sosiokultural, perkembangan, dan spiritual. Pengkajian berupaya memahami bagaimana variabel tersebut berinteraksi.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 282,
      "text": "Apa makna reconstitution dalam teori Neuman?",
      "options": [
        "Kondisi ketika stressor pertama kali muncul",
        "Pengakhiran hubungan terapeutik",
        "Penilaian terhadap jurnal ilmiah",
        "Proses sistem kembali menuju stabilitas setelah mengalami reaksi terhadap stressor",
        "Pencegahan sebelum ada reaksi"
      ],
      "correct": 3,
      "answerText": "Proses sistem kembali menuju stabilitas setelah mengalami reaksi terhadap stressor",
      "explanation": "Reconstitution menggambarkan proses pemulihan menuju stabilitas setelah reaksi. Tingkat stabilitas setelah pemulihan dapat lebih tinggi, sama, atau lebih rendah daripada keadaan sebelumnya.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 283,
      "text": "[Kasus] Pasien mengalami nyeri, konflik dengan pasangan, dan kesulitan membayar transportasi kontrol. Klasifikasi stressor yang paling tepat secara berurutan adalah...",
      "options": [
        "Intrapersonal, interpersonal, dan ekstrapersonal",
        "Interpersonal, intrapersonal, dan residual",
        "Ekstrapersonal, fisiologis, dan interpersonal",
        "Intrapersonal, ekstrapersonal, dan interpersonal",
        "Fokal, kontekstual, dan residual"
      ],
      "correct": 0,
      "answerText": "Intrapersonal, interpersonal, dan ekstrapersonal",
      "explanation": "Nyeri berasal dari dalam diri, konflik pasangan muncul dalam hubungan, sedangkan biaya transportasi merupakan faktor dari luar. Pengelompokan ini membantu mengenali sumber masalah pada beberapa tingkat.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 284,
      "text": "Persepsi klien terhadap stressor penting dalam model Neuman karena...",
      "options": [
        "Makna dan dampak suatu stressor dapat berbeda pada setiap orang",
        "Semua orang mengalami stressor dengan respons sama",
        "Stressor hanya ditentukan oleh diagnosis medis",
        "Perawat harus menentukan makna tanpa bertanya",
        "Persepsi tidak berpengaruh terhadap reaksi"
      ],
      "correct": 0,
      "answerText": "Makna dan dampak suatu stressor dapat berbeda pada setiap orang",
      "explanation": "Stressor dapat bersifat aktual atau potensial, tetapi maknanya dipengaruhi persepsi klien. Kehilangan pekerjaan, misalnya, dapat dipandang sebagai ancaman atau peluang oleh orang yang berbeda.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 285,
      "text": "[Kasus] Seorang perawat mengalami kelelahan, konflik dengan rekan kerja, dan bekerja dalam rasio staf yang tidak seimbang. Klasifikasi stressor tersebut secara berurutan adalah...",
      "options": [
        "Fisiologis, psikologis, dan spiritual",
        "Fokal, kontekstual, dan residual",
        "Interpersonal, ekstrapersonal, dan intrapersonal",
        "Intrapersonal, interpersonal, dan ekstrapersonal",
        "Ekstrapersonal, intrapersonal, dan residual"
      ],
      "correct": 3,
      "answerText": "Intrapersonal, interpersonal, dan ekstrapersonal",
      "explanation": "Buku memberi contoh burnout perawat: kelelahan sebagai stressor intrapersonal, konflik tim sebagai interpersonal, dan rasio staf sebagai ekstrapersonal. Intervensi individual saja tidak cukup bila sumber utama ada pada organisasi.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 286,
      "text": "Mengapa model Neuman menekankan pencegahan?",
      "options": [
        "Karena tindakan hanya dilakukan setelah komplikasi",
        "Karena perawatan tidak memerlukan evaluasi",
        "Karena semua stressor dapat dihilangkan",
        "Karena stabilitas tidak dipengaruhi sumber daya",
        "Karena perawat dapat bertindak sebelum reaksi terjadi, saat gejala muncul, dan setelah stabilisasi"
      ],
      "correct": 4,
      "answerText": "Karena perawat dapat bertindak sebelum reaksi terjadi, saat gejala muncul, dan setelah stabilisasi",
      "explanation": "Model Neuman menyediakan tiga tingkat pencegahan sesuai kondisi sistem. Perawat dapat memperkuat pertahanan sebelum reaksi, menangani gejala, dan mendukung pemulihan setelah stabilisasi.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 287,
      "text": "[Kasus] Pasien mengalami gejala infeksi dan segera mendapat skrining serta penanganan akut untuk membatasi dampak. Tindakan ini paling tepat termasuk...",
      "options": [
        "Penguatan garis fleksibel sebelum paparan",
        "Pencegahan tersier",
        "Pencegahan sekunder",
        "Promosi kesehatan umum",
        "Pencegahan primer"
      ],
      "correct": 2,
      "answerText": "Pencegahan sekunder",
      "explanation": "Pencegahan sekunder dilakukan setelah reaksi muncul, termasuk skrining dan penanganan akut. Tujuannya mengurangi kerusakan dan memperkuat garis resistensi.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 288,
      "text": "Hubungan garis pertahanan fleksibel dan garis pertahanan normal yang paling tepat adalah...",
      "options": [
        "Garis fleksibel menjadi penyangga dinamis di luar kondisi normal dan membantu melindunginya",
        "Keduanya merupakan jenis stressor",
        "Keduanya menunjukkan tahap hubungan terapeutik",
        "Garis normal hanya aktif setelah pertahanan ditembus",
        "Garis fleksibel menggantikan struktur dasar klien"
      ],
      "correct": 0,
      "answerText": "Garis fleksibel menjadi penyangga dinamis di luar kondisi normal dan membantu melindunginya",
      "explanation": "Garis pertahanan fleksibel berfungsi sebagai penyangga dinamis yang membantu melindungi garis pertahanan normal. Perubahan gaya hidup, edukasi, dan sumber daya dapat memperkuat penyangga tersebut.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 289,
      "text": "[Kasus] Sebuah keluarga memiliki satu anggota yang sedang mengalami komplikasi diabetes, anggota lain berisiko tinggi, dan satu anggota baru pulih dari krisis kesehatan. Penerapan tingkat pencegahan yang paling tepat adalah...",
      "options": [
        "Menggunakan satu tingkat pencegahan untuk semua orang",
        "Sekunder untuk anggota yang bereaksi, primer bagi anggota berisiko, dan tersier bagi anggota yang pulih",
        "Tersier untuk seluruh keluarga tanpa penilaian",
        "Primer untuk semua anggota tanpa melihat kondisi",
        "Sekunder untuk semua anggota karena keluarga memiliki risiko"
      ],
      "correct": 1,
      "answerText": "Sekunder untuk anggota yang bereaksi, primer bagi anggota berisiko, dan tersier bagi anggota yang pulih",
      "explanation": "Buku menjelaskan tiga tingkat pencegahan dapat berjalan berdekatan dalam satu keluarga. Status masing-masing anggota menentukan apakah tindakan berfokus pada pencegahan awal, penanganan reaksi, atau pemulihan.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 290,
      "text": "Pengkajian Neuman sebaiknya dilakukan bersama klien karena...",
      "options": [
        "Tujuan pengkajian adalah menghindari dokumentasi",
        "Perawat tidak perlu melakukan penilaian",
        "Perawat perlu memahami persepsi klien dan tidak menentukan stressor hanya dari sudut pandang profesional",
        "Stressor hanya dapat diklasifikasikan oleh keluarga",
        "Klien selalu lebih mengetahui seluruh aspek klinis"
      ],
      "correct": 2,
      "answerText": "Perawat perlu memahami persepsi klien dan tidak menentukan stressor hanya dari sudut pandang profesional",
      "explanation": "Pengkajian mencakup lima variabel, stressor, persepsi, pertahanan, reaksi, dan sumber daya. Melibatkan klien mengurangi asumsi dan membantu menemukan masalah yang benar-benar bermakna.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 291,
      "text": "[Kasus] Pasien mengalami reaksi setelah beberapa stressor menembus pertahanannya. Tingkat reaksi dipengaruhi oleh...",
      "options": [
        "Intensitas dan jumlah stressor, waktu, kondisi pertahanan, serta sumber daya",
        "Diagnosis awal tanpa melihat konteks",
        "Jumlah perawat saja",
        "Usia pasien sebagai satu-satunya faktor",
        "Jenis ruangan tempat pasien dirawat"
      ],
      "correct": 0,
      "answerText": "Intensitas dan jumlah stressor, waktu, kondisi pertahanan, serta sumber daya",
      "explanation": "Reaksi dipengaruhi lebih dari satu faktor. Intensitas, jumlah dan durasi stressor, pertahanan, serta sumber daya membantu menjelaskan mengapa respons pasien berbeda.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 292,
      "text": "Apa yang menjadi fokus intervensi ketika sumber utama stressor berada pada organisasi kerja?",
      "options": [
        "Menganggap masalah tidak dapat diubah",
        "Perbaikan sistem dan kondisi organisasi, bukan hanya pelatihan individu",
        "Memberikan konseling individual saja",
        "Mengabaikan rasio staf",
        "Meminta pekerja mengubah sikap tanpa dukungan"
      ],
      "correct": 1,
      "answerText": "Perbaikan sistem dan kondisi organisasi, bukan hanya pelatihan individu",
      "explanation": "Buku mencontohkan burnout perawat yang dipengaruhi rasio staf. Bila penyebab berada pada organisasi, intervensi individual saja tidak cukup; perubahan pada beban kerja dan sistem perlu dipertimbangkan.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 293,
      "text": "[Kasus] Perawat melakukan kunjungan tindak lanjut dan menghubungkan pasien dengan kelompok dukungan setelah fase akut berakhir. Tindakan ini berfungsi untuk...",
      "options": [
        "Menghapus seluruh stressor interpersonal",
        "Mengidentifikasi gejala awal sebelum reaksi",
        "Mempertahankan hasil pemulihan dan mencegah kekambuhan",
        "Mengganti struktur dasar klien",
        "Mengurangi paparan sebelum stressor terjadi"
      ],
      "correct": 2,
      "answerText": "Mempertahankan hasil pemulihan dan mencegah kekambuhan",
      "explanation": "Tindak lanjut dan dukungan kelompok termasuk pencegahan tersier. Fokusnya menjaga pemulihan, mempertahankan stabilitas, dan mengurangi kemungkinan kekambuhan.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 294,
      "text": "Perbedaan pencegahan primer dan sekunder yang paling tepat adalah...",
      "options": [
        "Primer dan sekunder selalu dilakukan pada waktu sama",
        "Primer dilakukan sebelum reaksi muncul, sedangkan sekunder setelah reaksi atau gejala muncul",
        "Primer setelah stabilisasi, sekunder sebelum paparan",
        "Primer hanya untuk pasien rawat inap",
        "Sekunder hanya berupa edukasi umum"
      ],
      "correct": 1,
      "answerText": "Primer dilakukan sebelum reaksi muncul, sedangkan sekunder setelah reaksi atau gejala muncul",
      "explanation": "Pencegahan primer mengurangi paparan dan memperkuat pertahanan sebelum reaksi. Pencegahan sekunder mendeteksi serta menangani reaksi yang sudah terjadi.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 295,
      "text": "[Kasus] Pekerja pertanian menghadapi paparan pestisida, cuaca ekstrem, utang, dan akses layanan yang jauh. Mengapa model Neuman cocok digunakan?",
      "options": [
        "Model hanya berlaku pada pelayanan kesehatan jiwa",
        "Model tidak mempertimbangkan faktor ekonomi",
        "Model dapat memetakan stressor dari beberapa tingkat dan menghubungkannya dengan pencegahan",
        "Model hanya mengkaji satu gejala fisik",
        "Semua faktor dapat dimasukkan sebagai stressor intrapersonal"
      ],
      "correct": 2,
      "answerText": "Model dapat memetakan stressor dari beberapa tingkat dan menghubungkannya dengan pencegahan",
      "explanation": "Neuman dapat diterapkan pada komunitas dan agronursing. Model membantu membedakan stressor, menilai pertahanan, dan merancang intervensi primer, sekunder, atau tersier.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 296,
      "text": "Struktur dasar klien dalam model Neuman paling tepat dipahami sebagai...",
      "options": [
        "Hasil akhir dari semua intervensi",
        "Kumpulan stressor dari luar",
        "Fase hubungan antara perawat dan pasien",
        "Daftar tindakan pencegahan sekunder",
        "Faktor kelangsungan hidup dan karakteristik dasar yang dilindungi oleh lapisan pertahanan"
      ],
      "correct": 4,
      "answerText": "Faktor kelangsungan hidup dan karakteristik dasar yang dilindungi oleh lapisan pertahanan",
      "explanation": "Struktur dasar mencakup faktor kelangsungan hidup dan karakteristik klien. Lapisan pertahanan melindungi struktur tersebut dari pengaruh stressor.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 297,
      "text": "[Kasus] Setelah menghadapi stressor berat, seorang pasien kembali stabil tetapi dengan kebutuhan dukungan yang berbeda dari sebelumnya. Pemahaman Neuman yang paling tepat adalah...",
      "options": [
        "Evaluasi tidak dibutuhkan setelah stabilisasi",
        "Reconstitution dapat menghasilkan tingkat stabilitas yang berbeda dari kondisi awal",
        "Pemulihan berarti semua stressor telah hilang",
        "Stabilitas harus selalu kembali persis sama",
        "Tingkat stabilitas tidak dapat berubah"
      ],
      "correct": 1,
      "answerText": "Reconstitution dapat menghasilkan tingkat stabilitas yang berbeda dari kondisi awal",
      "explanation": "Reconstitution tidak selalu berarti kembali ke kondisi semula. Sistem dapat mencapai stabilitas yang lebih tinggi, sama, atau lebih rendah tergantung respons dan sumber daya.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 298,
      "text": "Salah satu keterbatasan model Neuman yang disebutkan dalam buku adalah...",
      "options": [
        "Banyaknya konsep dapat tumpang tindih sehingga perawat perlu fokus pada stressor yang paling bermakna",
        "Model tidak memiliki konsep pencegahan",
        "Model tidak dapat digunakan pada komunitas",
        "Model mengabaikan faktor psikologis",
        "Model hanya menilai hasil laboratorium"
      ],
      "correct": 0,
      "answerText": "Banyaknya konsep dapat tumpang tindih sehingga perawat perlu fokus pada stressor yang paling bermakna",
      "explanation": "Model Neuman bersifat integratif dan memuat beberapa konsep. Karena itu, pengkajian perlu terarah agar tidak menjadi terlalu luas atau tumpang tindih.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 299,
      "text": "[Kasus] Seorang pasien memiliki kecemasan, dukungan keluarga yang terbatas, dan biaya pengobatan tinggi. Perawat menyusun rencana bersama pasien untuk menangani faktor yang paling mengancam stabilitas. Langkah pertama yang paling sesuai adalah...",
      "options": [
        "Menunggu sampai terjadi komplikasi",
        "Mengidentifikasi dan memprioritaskan stressor serta sumber daya klien",
        "Mengabaikan persepsi pasien",
        "Menyimpulkan semua masalah berasal dari diagnosis",
        "Langsung memberi intervensi yang sama untuk semua pasien"
      ],
      "correct": 1,
      "answerText": "Mengidentifikasi dan memprioritaskan stressor serta sumber daya klien",
      "explanation": "Neuman mengarahkan pengkajian pada stressor, persepsi klien, pertahanan, reaksi, dan sumber daya. Prioritas harus didasarkan pada faktor yang paling bermakna dan dapat memengaruhi stabilitas.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 300,
      "text": "Hubungan antara stressor dan reaksi sistem pada model Neuman paling tepat dijelaskan sebagai...",
      "options": [
        "Stressor selalu menghasilkan reaksi yang sama",
        "Reaksi hanya ditentukan oleh satu stressor",
        "Garis pertahanan tidak berpengaruh",
        "Stressor hanya terjadi setelah pasien pulih",
        "Reaksi terjadi ketika stressor menembus lapisan pertahanan, dengan dampak yang dipengaruhi kekuatan pertahanan dan sumber daya"
      ],
      "correct": 4,
      "answerText": "Reaksi terjadi ketika stressor menembus lapisan pertahanan, dengan dampak yang dipengaruhi kekuatan pertahanan dan sumber daya",
      "explanation": "Model melihat pertahanan sebagai pelindung sistem. Ketika stressor menembus pertahanan, timbul reaksi yang derajatnya dipengaruhi intensitas, jumlah, durasi, dan sumber daya.",
      "chapter": "BAB 10",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    }
  ],
  "BAB 11": [
    {
      "id": 301,
      "text": "[Kasus] Pasien pascaoperasi mengalami nyeri pada luka. Setelah posisi diubah dan manajemen nyeri diberikan, kebutuhan nyeri spesifiknya berkurang. Bentuk kenyamanan menurut Kolcaba yang paling tepat adalah...",
      "options": [
        "Relief",
        "Interdependensi",
        "Ease",
        "Reconstitution",
        "Transcendence"
      ],
      "correct": 0,
      "answerText": "Relief",
      "explanation": "Relief adalah terpenuhinya kebutuhan kenyamanan yang spesifik, misalnya nyeri berkurang. Bentuk ini berbeda dari ease yang berarti ketenangan atau transcendence yang berkaitan dengan kemampuan melampaui kesulitan.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 302,
      "text": "Comfort Theory Kolcaba termasuk dalam tingkatan teori...",
      "options": [
        "Middle-range theory",
        "Practice theory",
        "Metaparadigma",
        "Falsafah disiplin",
        "Grand theory"
      ],
      "correct": 0,
      "answerText": "Middle-range theory",
      "explanation": "Comfort Theory merupakan teori rentang menengah. Cakupannya cukup luas untuk berbagai layanan, tetapi konsepnya cukup konkret untuk dinilai dan diukur.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 303,
      "text": "[Kasus] Pasien merasa lebih tenang setelah perawat menjelaskan prosedur, menjawab kekhawatiran, dan memberi waktu untuk bertanya. Bentuk kenyamanan yang paling menggambarkan keadaan ini adalah...",
      "options": [
        "Stimulus fokal",
        "Relief",
        "Transcendence",
        "Ease",
        "Kompensasi parsial"
      ],
      "correct": 3,
      "answerText": "Ease",
      "explanation": "Ease menggambarkan ketenangan atau kepuasan. Penjelasan dan komunikasi yang mendukung dapat membantu pasien merasa lebih tenang meskipun masalah klinis belum seluruhnya selesai.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 304,
      "text": "Transcendence dalam teori Kolcaba paling tepat berarti...",
      "options": [
        "Keadaan tenang atau puas",
        "Kemampuan melakukan seluruh perawatan diri",
        "Terpenuhinya kebutuhan spesifik seperti nyeri berkurang",
        "Kembalinya sistem ke stabilitas normal",
        "Kemampuan melampaui kesulitan ketika masalah tidak dapat sepenuhnya dihilangkan"
      ],
      "correct": 4,
      "answerText": "Kemampuan melampaui kesulitan ketika masalah tidak dapat sepenuhnya dihilangkan",
      "explanation": "Transcendence bukan berarti masalah hilang. Konsep ini menggambarkan kemampuan pasien menemukan makna, harapan, dan kekuatan untuk menghadapi keadaan sulit.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 305,
      "text": "[Kasus] Pasien paliatif masih mengalami nyeri yang tidak dapat dihilangkan sepenuhnya, tetapi ia merasa bermakna setelah dapat bertemu keluarga dan menyampaikan pesan penting. Bentuk kenyamanan yang paling tepat adalah...",
      "options": [
        "Kebutuhan universal",
        "Relief",
        "Garis pertahanan fleksibel",
        "Transcendence",
        "Ease"
      ],
      "correct": 3,
      "answerText": "Transcendence",
      "explanation": "Pada kondisi paliatif, transcendence menjadi penting karena perawat mungkin tidak dapat menghilangkan penyakit. Perawat dapat membantu pasien mempertahankan makna, hubungan, pilihan, dan martabat.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 306,
      "text": "Empat konteks kenyamanan menurut Kolcaba adalah...",
      "options": [
        "Intrapersonal, interpersonal, ekstrapersonal, dan residual",
        "Primer, sekunder, tersier, dan rehabilitatif",
        "Manusia, kesehatan, lingkungan, dan keperawatan",
        "Fisiologis, perkembangan, peran, dan interdependensi",
        "Fisik, psikospiritual, sosiokultural, dan lingkungan"
      ],
      "correct": 4,
      "answerText": "Fisik, psikospiritual, sosiokultural, dan lingkungan",
      "explanation": "Kolcaba mengorganisasi kenyamanan dalam tiga bentuk dan empat konteks. Konteksnya mencakup fisik, psikospiritual, sosiokultural, dan lingkungan.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 307,
      "text": "[Kasus] Pasien takut karena belum memahami hasil pemeriksaan dan merasa kehilangan harapan. Aspek kenyamanan yang paling perlu dikaji adalah...",
      "options": [
        "Konteks fisik",
        "Konteks psikospiritual",
        "Kebutuhan eliminasi",
        "Konteks sosiokultural saja",
        "Konteks lingkungan"
      ],
      "correct": 1,
      "answerText": "Konteks psikospiritual",
      "explanation": "Konteks psikospiritual berhubungan dengan pengalaman batin, makna, harapan, dan keyakinan. Perawat perlu memahami ketidaknyamanan ini melalui dialog, bukan hanya skor gejala.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 308,
      "text": "Tindakan teknis dalam intervensi kenyamanan terutama ditujukan untuk...",
      "options": [
        "Menggunakan musik atau doa sesuai pilihan saja",
        "Mengubah struktur kebijakan organisasi",
        "Mengatasi kebutuhan fisik yang belum terpenuhi",
        "Menetapkan fase hubungan terapeutik",
        "Memberi informasi dan dukungan keputusan saja"
      ],
      "correct": 2,
      "answerText": "Mengatasi kebutuhan fisik yang belum terpenuhi",
      "explanation": "Kolcaba membedakan intervensi teknis, coaching, dan comfort food for the soul. Tindakan teknis biasanya mengatasi kebutuhan fisik seperti posisi, nyeri, dan suhu.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 309,
      "text": "[Kasus] Perawat menjelaskan cara mengelola gejala, memberikan harapan realistis, dan menyusun rencana bersama pasien. Bentuk intervensi kenyamanan tersebut termasuk...",
      "options": [
        "Pengkajian stimulus residual",
        "Comfort food for the soul",
        "Coaching",
        "Pencegahan primer",
        "Tindakan teknis"
      ],
      "correct": 2,
      "answerText": "Coaching",
      "explanation": "Coaching memberi informasi, dukungan, harapan, serta rencana. Tujuannya membantu pasien memahami situasi dan berpartisipasi dalam pengelolaan kesehatannya.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 310,
      "text": "Comfort food for the soul dalam pembahasan Kolcaba dapat berupa...",
      "options": [
        "Pengaturan staf dan jadwal dinas",
        "Penentuan diagnosis medis",
        "Tindakan invasif yang tidak dijelaskan",
        "Sentuhan, musik, doa, humor, atau kehadiran sesuai preferensi pasien",
        "Pemberian obat tanpa pengkajian"
      ],
      "correct": 3,
      "answerText": "Sentuhan, musik, doa, humor, atau kehadiran sesuai preferensi pasien",
      "explanation": "Istilah ini merujuk pada tindakan yang memberi dukungan emosional atau spiritual, misalnya musik, doa, humor, atau kehadiran. Tindakan harus disesuaikan dengan pilihan dan keyakinan pasien.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 311,
      "text": "[Kasus] Dua pasien memiliki skor nyeri sama. Pasien pertama cemas karena takut operasi, sedangkan pasien kedua khawatir tidak dapat bekerja. Mengapa perawat perlu mendengarkan narasi masing-masing?",
      "options": [
        "Kenyamanan hanya ditentukan oleh kondisi fisik",
        "Narasi tidak dapat digunakan dalam pengkajian",
        "Semua pasien dengan skor sama memiliki kebutuhan sama",
        "Skor nyeri tidak pernah berguna",
        "Karena makna ketidaknyamanan dipengaruhi konteks hidup, nilai, dan pengalaman pasien"
      ],
      "correct": 4,
      "answerText": "Karena makna ketidaknyamanan dipengaruhi konteks hidup, nilai, dan pengalaman pasien",
      "explanation": "Skala gejala membantu pemantauan, tetapi narasi menjelaskan makna ketidaknyamanan. Konteks dan pengalaman pasien menentukan intervensi yang lebih sesuai.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 312,
      "text": "Kenyamanan fisik terutama berkaitan dengan...",
      "options": [
        "Kebutuhan tubuh seperti nyeri, relaksasi, fungsi fisiologis, dan posisi",
        "Kondisi kebijakan organisasi",
        "Fase hubungan perawat dan pasien",
        "Makna hidup dan harapan",
        "Dukungan sosial dan stigma"
      ],
      "correct": 0,
      "answerText": "Kebutuhan tubuh seperti nyeri, relaksasi, fungsi fisiologis, dan posisi",
      "explanation": "Konteks fisik berkaitan dengan keadaan tubuh dan kebutuhan fisiologis. Intervensi dapat berupa manajemen nyeri, posisi, suhu, dan tindakan teknis lain sesuai kondisi.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 313,
      "text": "[Kasus] Pasien merasa tidak nyaman karena ruang rawat terlalu bising, panas, dan kurang menjaga privasi. Konteks kenyamanan yang paling langsung adalah...",
      "options": [
        "Psikospiritual",
        "Sosiokultural",
        "Perkembangan",
        "Fisik",
        "Lingkungan"
      ],
      "correct": 4,
      "answerText": "Lingkungan",
      "explanation": "Konteks lingkungan meliputi kondisi ruang, kebisingan, suhu, pencahayaan, dan privasi. Pengelolaan lingkungan dapat meningkatkan kenyamanan dan keterlibatan pasien.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 314,
      "text": "Kenyamanan sosiokultural paling tepat dicontohkan oleh...",
      "options": [
        "Berfungsinya mekanisme koping fisiologis",
        "Perasaan menerima makna penyakit",
        "Berkurangnya nyeri luka",
        "Rasa aman karena bahasa pelayanan dipahami dan keluarga yang diinginkan pasien dapat terlibat",
        "Suhu ruangan sesuai"
      ],
      "correct": 3,
      "answerText": "Rasa aman karena bahasa pelayanan dipahami dan keluarga yang diinginkan pasien dapat terlibat",
      "explanation": "Konteks sosiokultural berkaitan dengan hubungan, budaya, bahasa, dan dukungan sosial. Akses, stigma, dan kesesuaian cara pelayanan dapat memengaruhi kenyamanan.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 315,
      "text": "[Kasus] Pasien ingin melakukan praktik spiritual tertentu sebelum tindakan, dan praktik tersebut tidak mengganggu keselamatan. Respons perawat paling tepat adalah...",
      "options": [
        "Mengabaikan permintaan karena tidak bersifat medis",
        "Menunda seluruh perawatan tanpa batas",
        "Melarang semua praktik spiritual di ruang rawat",
        "Mengakomodasi sesuai preferensi serta menjelaskan batas waktu dan keselamatan tindakan",
        "Memaksakan praktik yang dianggap baik oleh perawat"
      ],
      "correct": 3,
      "answerText": "Mengakomodasi sesuai preferensi serta menjelaskan batas waktu dan keselamatan tindakan",
      "explanation": "Dukungan spiritual dapat menjadi bagian intervensi kenyamanan jika sesuai pilihan pasien dan tidak mengganggu keselamatan. Perawat perlu menggabungkan kebutuhan pasien dengan pertimbangan klinis.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 316,
      "text": "Hubungan peningkatan kenyamanan dengan perilaku pencarian kesehatan menurut Kolcaba adalah...",
      "options": [
        "Kenyamanan dapat memperkuat keterlibatan pasien dalam tindakan yang mendukung kesehatan",
        "Kenyamanan hanya hasil akhir setelah pasien sembuh",
        "Kenyamanan menggantikan semua kebutuhan klinis",
        "Kenyamanan tidak berkaitan dengan perilaku",
        "Kenyamanan membuat pasien selalu pasif"
      ],
      "correct": 0,
      "answerText": "Kenyamanan dapat memperkuat keterlibatan pasien dalam tindakan yang mendukung kesehatan",
      "explanation": "Kolcaba menjelaskan bahwa peningkatan kenyamanan dapat mendorong perilaku pencarian kesehatan, baik internal seperti penyembuhan dan fungsi maupun eksternal seperti aktivitas kesehatan.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 317,
      "text": "[Kasus] Pasien tampak tenang setelah mendapat sedasi dalam dosis tinggi, tetapi menjadi sulit berkomunikasi dan tidak dapat ikut mengambil keputusan. Mengapa tindakan tersebut tidak otomatis berarti kenyamanan telah tercapai?",
      "options": [
        "Kenyamanan selalu identik dengan tidur",
        "Sedasi tidak pernah menjadi tindakan klinis",
        "Skor tenang lebih penting daripada fungsi",
        "Pasien tidak perlu berpartisipasi dalam keputusan",
        "Kenyamanan tidak boleh mengalahkan keselamatan dan otonomi pasien"
      ],
      "correct": 4,
      "answerText": "Kenyamanan tidak boleh mengalahkan keselamatan dan otonomi pasien",
      "explanation": "Buku mengingatkan kenyamanan bukan tujuan yang boleh mengalahkan keselamatan atau otonomi. Intervensi dinilai berdasarkan manfaat, risiko, dan pilihan pasien, bukan sekadar membuat pasien tampak tenang.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 318,
      "text": "[Kasus] Perawat mengukur skor kenyamanan sebelum dan sesudah tindakan, lalu mewawancarai pasien tentang perubahan yang dirasakan. Kombinasi ini paling tepat karena...",
      "options": [
        "Keduanya harus menghasilkan nilai yang sama",
        "Instrumen memantau perubahan, sedangkan percakapan menjelaskan makna pengalaman",
        "Wawancara menggantikan semua pengukuran",
        "Instrumen selalu lebih akurat daripada narasi",
        "Pengukuran tidak boleh dilakukan pada teori Kolcaba"
      ],
      "correct": 1,
      "answerText": "Instrumen memantau perubahan, sedangkan percakapan menjelaskan makna pengalaman",
      "explanation": "Kolcaba memungkinkan penggunaan instrumen umum atau khusus, tetapi pengukuran tidak menggantikan dialog. Skor membantu memantau perubahan, sementara percakapan memberi konteks.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 319,
      "text": "Apa hubungan kebutuhan kenyamanan dengan intervensi dalam teori Kolcaba?",
      "options": [
        "Intervensi dipilih sebelum mengetahui kebutuhan",
        "Kebutuhan hanya dapat ditentukan dari skala",
        "Perawat mengidentifikasi kebutuhan yang belum terpenuhi lalu memilih intervensi sesuai kebutuhan dan risiko",
        "Semua pasien menerima tindakan yang sama",
        "Intervensi harus selalu berupa tindakan teknis"
      ],
      "correct": 2,
      "answerText": "Perawat mengidentifikasi kebutuhan yang belum terpenuhi lalu memilih intervensi sesuai kebutuhan dan risiko",
      "explanation": "Pengkajian dimulai dengan mengenali ketidaknyamanan yang paling bermakna. Intervensi dipilih sesuai konteks, risiko, dan preferensi, kemudian efeknya dievaluasi.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 320,
      "text": "[Kasus] Pasien kanker meminta ruang konsultasi yang lebih privat karena khawatir informasi penyakitnya terdengar oleh pengunjung. Intervensi ini terutama meningkatkan kenyamanan pada konteks...",
      "options": [
        "Fisik saja",
        "Sosiokultural dan lingkungan",
        "Fisiologis saja",
        "Perkembangan saja",
        "Psikospiritual saja"
      ],
      "correct": 1,
      "answerText": "Sosiokultural dan lingkungan",
      "explanation": "Privasi memiliki unsur lingkungan fisik sekaligus hubungan sosial. Ruang dan cara pelayanan yang menghormati privasi dapat meningkatkan rasa aman dan keterlibatan pasien.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 321,
      "text": "Integritas institusi dalam Comfort Theory berarti...",
      "options": [
        "Rumah sakit mengutamakan kepuasan dibanding keselamatan",
        "Organisasi mempertahankan praktik yang bermutu, etis, dan berkelanjutan",
        "Seluruh tindakan harus diserahkan pada keluarga",
        "Pasien harus selalu merasa nyaman tanpa batas risiko",
        "Perawat harus menghindari evaluasi"
      ],
      "correct": 1,
      "answerText": "Organisasi mempertahankan praktik yang bermutu, etis, dan berkelanjutan",
      "explanation": "Kenyamanan pasien berkaitan dengan kebijakan, sumber daya, dan lingkungan kerja. Integritas institusi menunjukkan organisasi juga perlu mendukung praktik yang bermutu dan etis.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 322,
      "text": "[Kasus] Di puskesmas, pasien merasa tidak nyaman karena bahasa petugas sulit dipahami dan jadwal layanan berbenturan dengan jam kerja. Perbaikan yang paling sesuai teori Kolcaba adalah...",
      "options": [
        "Menyesuaikan komunikasi dan akses layanan dengan kebutuhan sosial pasien",
        "Mengganti jadwal secara sepihak",
        "Memberikan obat penenang agar pasien tenang",
        "Meminta pasien datang pada jam yang sama tanpa penjelasan",
        "Mengabaikan hambatan karena pasien tidak sakit berat"
      ],
      "correct": 0,
      "answerText": "Menyesuaikan komunikasi dan akses layanan dengan kebutuhan sosial pasien",
      "explanation": "Kenyamanan komunitas dapat dipengaruhi bahasa, stigma, akses, dan jadwal. Perbaikan layanan yang menghormati privasi serta rutinitas pasien dapat meningkatkan keterlibatan.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 323,
      "text": "Relief dan ease berbeda karena...",
      "options": [
        "Relief adalah kemampuan melampaui masalah, ease adalah penurunan nyeri",
        "Relief berkaitan dengan organisasi, ease dengan lingkungan",
        "Relief terjadi pada pasien kronis saja, ease pada pasien akut",
        "Relief adalah terpenuhinya kebutuhan spesifik, sedangkan ease adalah keadaan tenang atau puas",
        "Keduanya tidak memiliki perbedaan makna"
      ],
      "correct": 3,
      "answerText": "Relief adalah terpenuhinya kebutuhan spesifik, sedangkan ease adalah keadaan tenang atau puas",
      "explanation": "Tiga bentuk kenyamanan memiliki makna berbeda. Relief terkait pemenuhan kebutuhan spesifik, ease terkait ketenangan, dan transcendence terkait kemampuan melampaui kesulitan.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 324,
      "text": "[Kasus] Pasien tidak dapat menghilangkan kecemasan sepenuhnya, tetapi belajar menghadapinya melalui informasi, dukungan keluarga, dan strategi bermakna. Bentuk kenyamanan yang berkembang dapat berupa...",
      "options": [
        "Ease",
        "Transcendence",
        "Pencegahan sekunder",
        "Kebutuhan universal",
        "Relief"
      ],
      "correct": 1,
      "answerText": "Transcendence",
      "explanation": "Transcendence menggambarkan kemampuan menghadapi atau melampaui kesulitan yang tidak dapat sepenuhnya dihilangkan. Dukungan dan makna membantu pasien tetap memiliki kekuatan dalam situasi sulit.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 325,
      "text": "Mengapa kenyamanan perawat juga perlu diperhatikan dalam organisasi?",
      "options": [
        "Organisasi tidak berkaitan dengan praktik etis",
        "Kenyamanan perawat lebih penting daripada pasien",
        "Perawat tidak memiliki kebutuhan dukungan",
        "Kondisi kerja tidak memengaruhi mutu layanan",
        "Lingkungan kerja yang tidak aman atau tidak mendukung menyulitkan perawat memberi perawatan penuh perhatian"
      ],
      "correct": 4,
      "answerText": "Lingkungan kerja yang tidak aman atau tidak mendukung menyulitkan perawat memberi perawatan penuh perhatian",
      "explanation": "Buku menegaskan lingkungan kerja dan sumber daya memengaruhi kemampuan perawat memberi perawatan penuh perhatian. Organisasi perlu membangun dukungan serta budaya yang manusiawi.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 326,
      "text": "[Kasus] Pasien mengeluh tidak nyaman pada posisi tidur karena nyeri punggung. Perawat mengatur posisi dan mengevaluasi respons setelah tindakan. Bentuk intervensi yang paling tepat adalah...",
      "options": [
        "Comfort food for the soul saja",
        "Coaching untuk keputusan jangka panjang saja",
        "Tindakan teknis untuk memenuhi kebutuhan fisik",
        "Intervensi pada fase resolusi",
        "Pencegahan tersier"
      ],
      "correct": 2,
      "answerText": "Tindakan teknis untuk memenuhi kebutuhan fisik",
      "explanation": "Perubahan posisi merupakan tindakan teknis yang mengatasi ketidaknyamanan fisik. Perawat kemudian menilai efeknya agar intervensi benar-benar sesuai kebutuhan pasien.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 327,
      "text": "[Kasus] Perawat menawarkan musik kepada pasien, tetapi pasien menolak karena musik membuatnya tidak nyaman. Respons yang tepat adalah...",
      "options": [
        "Memaksakan musik karena termasuk intervensi kenyamanan",
        "Menganggap pasien tidak kooperatif",
        "Menghormati penolakan dan memilih bentuk dukungan lain yang sesuai preferensi",
        "Mengabaikan kebutuhan kenyamanan",
        "Menyatakan bahwa semua pasien menyukai musik"
      ],
      "correct": 2,
      "answerText": "Menghormati penolakan dan memilih bentuk dukungan lain yang sesuai preferensi",
      "explanation": "Comfort food for the soul hanya sesuai jika selaras dengan pilihan pasien. Tindakan yang dimaksudkan memberi kenyamanan dapat menjadi gangguan bila dipaksakan.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 328,
      "text": "Mengapa kenyamanan dapat menjadi hasil penting dalam keperawatan, bukan sekadar hasil tambahan?",
      "options": [
        "Karena pasien yang nyaman pasti sembuh",
        "Karena kenyamanan tidak memerlukan intervensi",
        "Karena kenyamanan dapat meningkatkan keterlibatan, kemampuan menghadapi kondisi, dan perilaku pencarian kesehatan",
        "Karena kenyamanan menggantikan seluruh outcome klinis",
        "Karena kenyamanan hanya dapat dinilai setelah pulang"
      ],
      "correct": 2,
      "answerText": "Karena kenyamanan dapat meningkatkan keterlibatan, kemampuan menghadapi kondisi, dan perilaku pencarian kesehatan",
      "explanation": "Kolcaba menempatkan kenyamanan sebagai kebutuhan dan hasil yang penting. Peningkatannya dapat mendukung partisipasi pasien dan aktivitas kesehatan, meskipun bukan jaminan kesembuhan.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 329,
      "text": "[Kasus] Pasien merasa nyeri berkurang tetapi masih khawatir karena tidak mengetahui rencana perawatan setelah pulang. Evaluasi Kolcaba yang paling tepat adalah...",
      "options": [
        "Relief fisik meningkat, tetapi kebutuhan kenyamanan psikospiritual atau informasi masih perlu ditangani",
        "Seluruh kebutuhan sudah terpenuhi karena nyeri menurun",
        "Kenyamanan hanya berkaitan dengan nyeri",
        "Pasien tidak lagi membutuhkan edukasi",
        "Rencana pulang tidak berhubungan dengan kenyamanan"
      ],
      "correct": 0,
      "answerText": "Relief fisik meningkat, tetapi kebutuhan kenyamanan psikospiritual atau informasi masih perlu ditangani",
      "explanation": "Kenyamanan memiliki beberapa bentuk dan konteks. Perbaikan nyeri belum tentu menyelesaikan kebutuhan informasi dan rasa aman, sehingga pengkajian dan intervensi perlu berlanjut.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 330,
      "text": "Struktur tiga bentuk dan empat konteks dalam Comfort Theory terutama membantu perawat...",
      "options": [
        "Menggantikan komunikasi dengan skor",
        "Memetakan kebutuhan kenyamanan secara sistematis untuk pengkajian dan intervensi",
        "Menyusun urutan fase hubungan terapeutik",
        "Menetapkan sistem kompensasi perawatan diri",
        "Menentukan diagnosis medis"
      ],
      "correct": 1,
      "answerText": "Memetakan kebutuhan kenyamanan secara sistematis untuk pengkajian dan intervensi",
      "explanation": "Kombinasi tiga bentuk dan empat konteks membentuk taksonomi kenyamanan. Struktur ini membantu perawat mengenali kebutuhan dan merencanakan tindakan yang lebih terarah.",
      "chapter": "BAB 11",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    }
  ],
  "BAB 12": [
    {
      "id": 331,
      "text": "[Kasus] Seorang dewasa dengan hipertensi mengatakan ingin mulai berjalan kaki, tetapi belum yakin manfaatnya karena merasa tidak ada keluhan. Menurut Health Promotion Model Pender, respons perawat yang paling tepat untuk memperkuat motivasi adalah...",
      "options": [
        "Menetapkan target latihan berat tanpa menilai kesiapan",
        "Memusatkan pembicaraan hanya pada larangan makanan",
        "Menakut-nakuti pasien dengan kemungkinan komplikasi agar segera patuh",
        "Menganggap tidak adanya gejala berarti pasien tidak membutuhkan edukasi",
        "Membantu pasien menghubungkan aktivitas fisik dengan manfaat yang bermakna bagi tujuan kesehatannya"
      ],
      "correct": 4,
      "answerText": "Membantu pasien menghubungkan aktivitas fisik dengan manfaat yang bermakna bagi tujuan kesehatannya",
      "explanation": "Pender menekankan perilaku promosi kesehatan yang dipengaruhi persepsi manfaat, hambatan, efikasi diri, dan faktor personal. Mengaitkan aktivitas dengan tujuan pasien membuat manfaat terasa relevan dan mendorong komitmen.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 332,
      "text": "[Kasus] Pasien ingin mengikuti kelas senam, tetapi tidak memiliki kendaraan dan jadwal kelas bertepatan dengan jam kerja. Dalam model Pender, situasi ini terutama mencerminkan...",
      "options": [
        "Manfaat yang dirasakan",
        "Afek yang berhubungan dengan aktivitas",
        "Efikasi diri",
        "Perilaku terdahulu",
        "Hambatan yang dirasakan dalam melakukan perilaku promosi kesehatan"
      ],
      "correct": 4,
      "answerText": "Hambatan yang dirasakan dalam melakukan perilaku promosi kesehatan",
      "explanation": "Hambatan yang dirasakan adalah persepsi mengenai kesulitan atau penghalang untuk bertindak. Akses transportasi dan jadwal kerja dapat menghambat tindakan meskipun pasien mengetahui manfaatnya.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 333,
      "text": "[Kasus] Seorang pasien berhasil berjalan 10 menit setiap pagi selama dua minggu. Ia mulai merasa mampu meningkatkan durasi secara bertahap. Konstruk Pender yang paling langsung tampak adalah...",
      "options": [
        "Pengaruh interpersonal negatif",
        "Hambatan situasional",
        "Faktor biologis yang tidak berubah",
        "Efikasi diri terhadap aktivitas",
        "Tuntutan bersaing yang tidak dapat dikendalikan"
      ],
      "correct": 3,
      "answerText": "Efikasi diri terhadap aktivitas",
      "explanation": "Efikasi diri adalah keyakinan seseorang bahwa ia mampu melakukan tindakan tertentu. Keberhasilan bertahap dapat meningkatkan keyakinan untuk melanjutkan atau menaikkan target.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 334,
      "text": "[Kasus] Pasien mengatakan senang dan lebih segar setelah bersepeda, sehingga ia ingin mengulanginya. Pengalaman perasaan positif selama aktivitas ini disebut...",
      "options": [
        "Perilaku sebelumnya",
        "Afek yang berhubungan dengan aktivitas",
        "Tuntutan yang bersaing",
        "Faktor sosioekonomi",
        "Komitmen terhadap rencana tindakan"
      ],
      "correct": 1,
      "answerText": "Afek yang berhubungan dengan aktivitas",
      "explanation": "Afek terkait aktivitas adalah perasaan positif atau negatif yang muncul sebelum, selama, atau setelah kegiatan. Perasaan menyenangkan dapat memperkuat kecenderungan mengulang perilaku.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 335,
      "text": "[Kasus] Seorang ibu memiliki kebiasaan sarapan sehat sejak kecil. Ketika merancang perubahan pola makan, perawat mengkaji kebiasaan tersebut sebagai...",
      "options": [
        "Komitmen yang gagal",
        "Hambatan yang dipaksakan",
        "Perilaku terkait kesehatan sebelumnya",
        "Manfaat yang belum diketahui",
        "Pengaruh situasional"
      ],
      "correct": 2,
      "answerText": "Perilaku terkait kesehatan sebelumnya",
      "explanation": "Pender memasukkan perilaku terdahulu sebagai faktor yang dapat memengaruhi perilaku promosi kesehatan saat ini. Kebiasaan lama dapat memudahkan atau justru menghambat perubahan.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 336,
      "text": "[Kasus] Pasien berencana berjalan sore, tetapi mendadak harus menjemput anak yang sakit. Dalam model Pender, kejadian yang mengambil alih waktu dan perhatian ini merupakan...",
      "options": [
        "Manfaat aktivitas",
        "Pengaruh interpersonal",
        "Tuntutan bersaing yang tidak dapat dikendalikan",
        "Komitmen yang kuat",
        "Efikasi diri"
      ],
      "correct": 2,
      "answerText": "Tuntutan bersaing yang tidak dapat dikendalikan",
      "explanation": "Tuntutan bersaing yang tidak dapat dikendalikan adalah kewajiban yang sulit ditunda atau dipilih, sehingga dapat menggagalkan rencana perilaku sehat.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 337,
      "text": "[Kasus] Pasien memiliki rencana olahraga, tetapi memilih menonton serial karena merasa lebih menyenangkan. Pilihan spontan yang bersaing dengan rencana ini paling tepat disebut...",
      "options": [
        "Preferensi bersaing yang dapat dikendalikan",
        "Dukungan sosial",
        "Perilaku promosi kesehatan yang telah berhasil",
        "Efikasi diri yang meningkat",
        "Faktor personal biologis"
      ],
      "correct": 0,
      "answerText": "Preferensi bersaing yang dapat dikendalikan",
      "explanation": "Preferensi bersaing yang dapat dikendalikan merupakan pilihan alternatif yang relatif dapat diatur oleh individu. Berbeda dari tuntutan mendesak yang sulit dikendalikan, pasien dapat belajar mengelola preferensi tersebut.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 338,
      "text": "[Kasus] Dalam konseling, perawat bertanya apakah pasien lebih nyaman berolahraga sendiri atau bersama teman. Pertanyaan ini terutama mengkaji...",
      "options": [
        "Pengaruh interpersonal terhadap perilaku",
        "Persepsi hambatan finansial saja",
        "Hasil akhir perilaku",
        "Kebutuhan oksigen jaringan",
        "Variabel fisiologis saja"
      ],
      "correct": 0,
      "answerText": "Pengaruh interpersonal terhadap perilaku",
      "explanation": "Keluarga, teman, dan tenaga kesehatan dapat memengaruhi perilaku melalui norma, dukungan, dan modeling. Preferensi beraktivitas bersama orang lain membantu mengidentifikasi pengaruh sosial.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 339,
      "text": "[Kasus] Pasien tinggal di lingkungan dengan trotoar rusak dan lalu lintas padat. Perawat bersama warga mencari lokasi aman untuk berjalan. Fokus pengkajian yang paling sesuai adalah...",
      "options": [
        "Perilaku masa lalu semata",
        "Diagnosa medis pasien",
        "Tahap hubungan terapeutik",
        "Pengaruh situasional atau lingkungan terhadap perilaku",
        "Efikasi diri semata"
      ],
      "correct": 3,
      "answerText": "Pengaruh situasional atau lingkungan terhadap perilaku",
      "explanation": "Kondisi lingkungan fisik dapat mendukung atau menghambat aktivitas kesehatan. Intervensi yang mengubah atau menyesuaikan situasi dapat membuat pilihan sehat lebih memungkinkan.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 340,
      "text": "[Kasus] Perawat menetapkan target bersama pasien: berjalan 15 menit setelah makan malam empat kali seminggu, dimulai minggu ini. Komponen proses yang sedang dibangun adalah...",
      "options": [
        "Persepsi terhadap ancaman penyakit",
        "Komitmen terhadap rencana tindakan",
        "Pengkajian struktur keluarga",
        "Pengukuran hasil tanpa perencanaan",
        "Reaksi terhadap diagnosis"
      ],
      "correct": 1,
      "answerText": "Komitmen terhadap rencana tindakan",
      "explanation": "Komitmen terhadap rencana tindakan menjelaskan niat dan strategi konkret untuk menjalankan perilaku. Target, waktu, frekuensi, dan cara pelaksanaan membuat komitmen lebih operasional.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 341,
      "text": "[Kasus] Pasien obesitas pernah gagal mengikuti diet ketat. Perawat menghindari menyalahkan dan menanyakan pengalaman apa yang membuat rencana sebelumnya sulit. Pendekatan ini tepat karena...",
      "options": [
        "Faktor personal tidak perlu dikaji",
        "Pengalaman terdahulu dapat memengaruhi persepsi hambatan dan keyakinan diri",
        "Kegagalan membuktikan pasien tidak memiliki motivasi",
        "Semua pasien harus memakai target yang sama",
        "Model Pender menganggap perilaku lama tidak relevan"
      ],
      "correct": 1,
      "answerText": "Pengalaman terdahulu dapat memengaruhi persepsi hambatan dan keyakinan diri",
      "explanation": "Model Pender memasukkan perilaku terdahulu dan faktor personal. Memahami alasan kegagalan membantu memilih strategi yang realistis, bukan memberi label tidak patuh.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 342,
      "text": "[Kasus] Pasien lansia mengatakan lebih termotivasi mengikuti senam ketika cucunya ikut menemani. Perawat sebaiknya...",
      "options": [
        "Memaksa cucu mengambil alih semua keputusan",
        "Mengganti pilihan pasien dengan program keluarga",
        "Melarang keluarga terlibat agar pasien mandiri",
        "Melibatkan anggota keluarga sebagai dukungan interpersonal dengan persetujuan pasien",
        "Menganggap dukungan keluarga sebagai hambatan"
      ],
      "correct": 3,
      "answerText": "Melibatkan anggota keluarga sebagai dukungan interpersonal dengan persetujuan pasien",
      "explanation": "Dukungan dan modeling dari orang terdekat merupakan pengaruh interpersonal. Keterlibatan keluarga dapat memperkuat perilaku, selama tetap menghormati preferensi dan otonomi pasien.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 343,
      "text": "[Kasus] Seorang pasien memilih berhenti merokok karena ingin memiliki stamina untuk bermain dengan anak. Alasan ini menunjukkan bahwa tujuan perilaku sehat paling baik disusun dengan...",
      "options": [
        "Memberikan alasan yang hanya penting bagi perawat",
        "Menetapkan hasil yang tidak dapat diukur",
        "Mengaitkan manfaat kesehatan dengan nilai dan tujuan pribadi pasien",
        "Menggunakan ancaman tanpa dialog",
        "Mengabaikan motivasi pasien"
      ],
      "correct": 2,
      "answerText": "Mengaitkan manfaat kesehatan dengan nilai dan tujuan pribadi pasien",
      "explanation": "Manfaat yang dirasakan lebih bermakna ketika berkaitan dengan hal yang dihargai pasien. Pendekatan berpusat pada pasien dapat memperkuat komitmen.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 344,
      "text": "[Kasus] Perawat memberikan edukasi diet, tetapi tidak menanyakan kemampuan ekonomi pasien. Pasien kemudian tidak mampu membeli bahan makanan yang disarankan. Faktor yang terlewat adalah...",
      "options": [
        "Kebutuhan dasar Henderson",
        "Garis pertahanan Neuman",
        "Faktor personal dan kondisi sumber daya yang memengaruhi pilihan sehat",
        "Konsep transendensi Kolcaba",
        "Tahap resolusi Peplau"
      ],
      "correct": 2,
      "answerText": "Faktor personal dan kondisi sumber daya yang memengaruhi pilihan sehat",
      "explanation": "Pender memasukkan faktor personal seperti biologis, psikologis, dan sosiokultural. Kondisi ekonomi memengaruhi pilihan yang benar-benar dapat dilakukan pasien.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 345,
      "text": "[Kasus] Pasien dengan penyakit kronis sudah memahami manfaat aktivitas fisik, namun takut nyerinya bertambah. Perawat sebaiknya melakukan langkah awal berupa...",
      "options": [
        "Menggali hambatan dan menyesuaikan aktivitas secara aman dan bertahap",
        "Mengabaikan rasa takut karena pengetahuan sudah cukup",
        "Menyuruh pasien langsung berolahraga berat",
        "Menghentikan semua aktivitas tanpa evaluasi",
        "Membandingkan pasien dengan orang lain"
      ],
      "correct": 0,
      "answerText": "Menggali hambatan dan menyesuaikan aktivitas secara aman dan bertahap",
      "explanation": "Pengetahuan tentang manfaat tidak otomatis menghasilkan tindakan. Perawat perlu mengidentifikasi hambatan, kemampuan, dan kondisi klinis lalu merancang aktivitas bertahap.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 346,
      "text": "[Kasus] Pasien menyampaikan bahwa kelas edukasi kelompok membuatnya malu bertanya. Agar intervensi promosi kesehatan sesuai model Pender, perawat sebaiknya...",
      "options": [
        "Memberikan materi hanya kepada keluarganya tanpa izin",
        "Memaksa pasien tetap ikut kelompok",
        "Menawarkan metode edukasi alternatif yang lebih nyaman bagi pasien",
        "Menghentikan edukasi seluruhnya",
        "Menyimpulkan pasien tidak ingin sehat"
      ],
      "correct": 2,
      "answerText": "Menawarkan metode edukasi alternatif yang lebih nyaman bagi pasien",
      "explanation": "Pengalaman dan pengaruh situasional memengaruhi respons terhadap aktivitas. Penyesuaian metode membantu mengurangi hambatan dan meningkatkan keterlibatan.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 347,
      "text": "[Kasus] Perawat mengevaluasi program aktivitas fisik dengan menanyakan apakah pasien benar-benar melakukannya, bukan hanya apakah pasien menyukai brosur. Hal ini menilai...",
      "options": [
        "Perilaku promosi kesehatan yang dilakukan",
        "Hanya manfaat yang dirasakan",
        "Hanya faktor personal",
        "Hanya rencana tanpa pelaksanaan",
        "Hanya norma keluarga"
      ],
      "correct": 0,
      "answerText": "Perilaku promosi kesehatan yang dilakukan",
      "explanation": "Hasil yang diharapkan dalam model Pender adalah perilaku promosi kesehatan. Evaluasi perlu menilai tindakan nyata, sekaligus memahami faktor yang memengaruhi pelaksanaannya.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 348,
      "text": "Pernyataan yang paling tepat mengenai Health Promotion Model Pender adalah...",
      "options": [
        "Menggambarkan hubungan terapeutik dalam fase orientasi hingga resolusi",
        "Berfokus hanya pada respons tubuh terhadap stresor",
        "Mengutamakan kenyamanan sebagai hasil akhir tunggal",
        "Menjelaskan faktor yang memengaruhi perilaku untuk meningkatkan kesehatan dan kesejahteraan",
        "Menjelaskan pemenuhan 14 kebutuhan dasar sebagai tujuan utama"
      ],
      "correct": 3,
      "answerText": "Menjelaskan faktor yang memengaruhi perilaku untuk meningkatkan kesehatan dan kesejahteraan",
      "explanation": "Model Pender berfokus pada perilaku promosi kesehatan. Model ini mempertimbangkan pengalaman, faktor personal, persepsi kognitif-afektif, pengaruh interpersonal-situasional, dan komitmen tindakan.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 349,
      "text": "Dalam model Pender, manfaat yang dirasakan berbeda dari efikasi diri karena manfaat yang dirasakan merujuk pada...",
      "options": [
        "Dukungan yang diberikan tenaga kesehatan",
        "Kewajiban yang harus dilakukan segera",
        "Keyakinan bahwa diri mampu melaksanakan tindakan",
        "Perasaan yang muncul setelah aktivitas",
        "Keyakinan tentang keuntungan yang akan diperoleh dari suatu tindakan"
      ],
      "correct": 4,
      "answerText": "Keyakinan tentang keuntungan yang akan diperoleh dari suatu tindakan",
      "explanation": "Manfaat yang dirasakan berkaitan dengan hasil positif yang diharapkan. Efikasi diri berkaitan dengan keyakinan akan kemampuan melakukan tindakan itu sendiri.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 350,
      "text": "Seorang perawat menilai kebiasaan tidur, pola aktivitas, dukungan sosial, dan kondisi lingkungan sebelum membuat rencana promosi kesehatan. Tindakan ini mencerminkan bahwa...",
      "options": [
        "Satu faktor tunggal selalu menentukan perilaku",
        "Semua hambatan dapat diatasi dengan pemberian informasi",
        "Diagnosis medis saja cukup untuk merencanakan perubahan",
        "Perilaku kesehatan dipengaruhi banyak faktor yang saling berkaitan",
        "Perawat tidak perlu mempertimbangkan konteks pasien"
      ],
      "correct": 3,
      "answerText": "Perilaku kesehatan dipengaruhi banyak faktor yang saling berkaitan",
      "explanation": "Model Pender bersifat multidimensional. Perencanaan perlu mempertimbangkan faktor personal dan lingkungan agar intervensi sesuai keadaan nyata pasien.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 351,
      "text": "[Kasus] Pasien mengatakan ia akan berhenti minum minuman manis, tetapi tidak menentukan kapan dan bagaimana. Perawat membantu menyusun pengganti, misalnya membawa air putih saat bekerja. Tujuan utamanya adalah...",
      "options": [
        "Menambah tuntutan bersaing",
        "Menghilangkan kebutuhan pengkajian",
        "Membuat pasien bergantung pada perawat",
        "Mengubah niat umum menjadi rencana tindakan yang dapat dilakukan",
        "Mengukur perilaku tanpa intervensi"
      ],
      "correct": 3,
      "answerText": "Mengubah niat umum menjadi rencana tindakan yang dapat dilakukan",
      "explanation": "Rencana spesifik membantu mengubah komitmen menjadi tindakan. Strategi yang konkret lebih mudah dipantau dan disesuaikan.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 352,
      "text": "[Kasus] Dua pasien dengan diagnosis sama mendapat edukasi yang sama. Pasien pertama berhasil menerapkan perubahan, pasien kedua tidak karena jadwal dan dukungan rumah berbeda. Kesimpulan yang paling sesuai adalah...",
      "options": [
        "Respons promosi kesehatan dapat berbeda karena faktor personal dan situasional",
        "Diagnosis sama selalu menghasilkan perilaku sama",
        "Model Pender hanya berlaku untuk pasien pertama",
        "Pasien kedua pasti tidak patuh",
        "Edukasi tidak memiliki peran dalam perilaku"
      ],
      "correct": 0,
      "answerText": "Respons promosi kesehatan dapat berbeda karena faktor personal dan situasional",
      "explanation": "Model Pender mengakui variasi pengalaman, persepsi, dukungan, dan kondisi lingkungan. Intervensi tidak seharusnya disamaratakan tanpa pengkajian.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 353,
      "text": "[Kasus] Pasien lebih konsisten berjalan setelah melihat tetangganya yang seusia berhasil melakukannya. Mekanisme yang paling mungkin berperan adalah...",
      "options": [
        "Umpan balik negatif sistem",
        "Stresor intrapersonal",
        "Sistem kompensasi penuh",
        "Transendensi",
        "Pengaruh interpersonal melalui modeling"
      ],
      "correct": 4,
      "answerText": "Pengaruh interpersonal melalui modeling",
      "explanation": "Melihat orang yang relevan berhasil dapat menjadi model perilaku dan memengaruhi keyakinan serta motivasi. Ini merupakan salah satu pengaruh interpersonal.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 354,
      "text": "[Kasus] Perawat mengajak pasien memilih jenis aktivitas yang disukai, seperti menari atau berkebun, selama aman secara klinis. Alasan teoretis terkuat adalah...",
      "options": [
        "Tujuan model adalah menghilangkan seluruh pilihan pasien",
        "Kesukaan pasien tidak memiliki hubungan dengan perilaku",
        "Aktivitas yang terasa menyenangkan dapat memperkuat kecenderungan mengulang perilaku",
        "Aktivitas hanya boleh dipilih oleh tenaga kesehatan",
        "Semua aktivitas harus seragam untuk semua pasien"
      ],
      "correct": 2,
      "answerText": "Aktivitas yang terasa menyenangkan dapat memperkuat kecenderungan mengulang perilaku",
      "explanation": "Afek terkait aktivitas dan preferensi pribadi dapat memengaruhi komitmen. Pilihan yang menyenangkan meningkatkan kemungkinan perilaku dipertahankan.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 355,
      "text": "[Kasus] Pasien baru pulih dari operasi dan ingin kembali berolahraga seperti sebelum sakit. Perawat menilai kondisi fisik, riwayat aktivitas, dan pembatasan dokter. Ini menunjukkan...",
      "options": [
        "Perilaku promosi kesehatan selalu aman tanpa penilaian",
        "Perawat harus langsung menetapkan intensitas maksimal",
        "Hambatan tidak boleh dibicarakan",
        "Pengalaman terdahulu lebih penting daripada kondisi sekarang",
        "Faktor personal perlu dinilai sebelum mendorong perilaku sehat"
      ],
      "correct": 4,
      "answerText": "Faktor personal perlu dinilai sebelum mendorong perilaku sehat",
      "explanation": "Perilaku sebelumnya tidak otomatis sesuai dengan keadaan saat ini. Faktor biologis dan kondisi aktual harus dipertimbangkan agar rencana tetap aman.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 356,
      "text": "[Kasus] Pasien berhenti menjalankan diet karena makanan sehat di kantin tempat kerja sulit ditemukan. Intervensi yang paling tepat adalah...",
      "options": [
        "Menganjurkan pasien melewatkan makan",
        "Membantu mengidentifikasi pilihan yang tersedia dan mengubah lingkungan bila memungkinkan",
        "Menghapus tujuan perubahan pola makan",
        "Menyalahkan pasien karena kurang disiplin",
        "Memberikan daftar makanan ideal tanpa mempertimbangkan akses"
      ],
      "correct": 1,
      "answerText": "Membantu mengidentifikasi pilihan yang tersedia dan mengubah lingkungan bila memungkinkan",
      "explanation": "Pengaruh situasional mencakup kondisi lingkungan yang memudahkan atau menghambat perilaku. Solusi realistis lebih mungkin diterapkan dibanding instruksi ideal yang tidak terjangkau.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 357,
      "text": "[Kasus] Dalam kunjungan rumah, perawat menemukan keluarga mendukung pasien mengurangi garam tetapi sering menyediakan makanan tinggi garam. Fokus intervensi yang paling sesuai adalah...",
      "options": [
        "Melarang pasien makan bersama keluarga",
        "Membangun kesepakatan dan dukungan keluarga yang konsisten dengan tujuan pasien",
        "Mengabaikan pola keluarga karena pasien adalah individu",
        "Menganggap dukungan verbal sudah cukup meski tindakan berlawanan",
        "Mengalihkan tanggung jawab sepenuhnya kepada perawat"
      ],
      "correct": 1,
      "answerText": "Membangun kesepakatan dan dukungan keluarga yang konsisten dengan tujuan pasien",
      "explanation": "Pengaruh interpersonal bukan hanya ucapan, tetapi juga norma dan tindakan lingkungan sosial. Keluarga dapat dilibatkan agar dukungan menjadi konsisten.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 358,
      "text": "[Kasus] Pasien menyampaikan target kesehatan yang terlalu tinggi sehingga merasa gagal pada minggu pertama. Perawat mengajak menetapkan sasaran bertahap. Ini terutama bertujuan untuk...",
      "options": [
        "Menghilangkan seluruh manfaat yang dirasakan",
        "Meningkatkan hambatan yang dirasakan",
        "Mengganti tujuan pasien dengan tujuan perawat",
        "Membuat perilaku tergantung pada pengawasan",
        "Meningkatkan efikasi diri melalui pengalaman keberhasilan yang realistis"
      ],
      "correct": 4,
      "answerText": "Meningkatkan efikasi diri melalui pengalaman keberhasilan yang realistis",
      "explanation": "Tujuan bertahap memberi peluang keberhasilan dan memperkuat keyakinan mampu. Target terlalu tinggi dapat menurunkan efikasi diri ketika tidak tercapai.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 359,
      "text": "[Kasus] Setelah tiga minggu, pasien belum rutin berolahraga. Perawat meninjau jadwal, hambatan, perasaan setelah aktivitas, dan dukungan keluarga. Langkah ini paling tepat karena...",
      "options": [
        "Evaluasi hanya dilakukan pada akhir program",
        "Perilaku promosi kesehatan perlu dievaluasi dan rencana disesuaikan berdasarkan faktor yang memengaruhinya",
        "Semua faktor harus dianggap tetap",
        "Kegagalan awal berarti model tidak dapat digunakan",
        "Perawat cukup mengulang instruksi yang sama"
      ],
      "correct": 1,
      "answerText": "Perilaku promosi kesehatan perlu dievaluasi dan rencana disesuaikan berdasarkan faktor yang memengaruhinya",
      "explanation": "Model Pender membantu mengidentifikasi faktor yang mendorong atau menghambat tindakan. Evaluasi berkelanjutan memungkinkan penyesuaian rencana.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 360,
      "text": "[Kasus] Seorang remaja ingin memperbaiki pola tidur. Perawat menanyakan penggunaan gawai sebelum tidur, kebiasaan sebelumnya, pengaruh teman, dan jadwal sekolah. Pendekatan tersebut menunjukkan...",
      "options": [
        "Pengkajian faktor personal, pengalaman, serta pengaruh interpersonal dan situasional",
        "Fokus utama pada stresor ekstrapersonal Neuman",
        "Penerapan sistem kompensasi Orem",
        "Penilaian fase resolusi Peplau",
        "Pengkajian yang hanya mengukur gejala fisik"
      ],
      "correct": 0,
      "answerText": "Pengkajian faktor personal, pengalaman, serta pengaruh interpersonal dan situasional",
      "explanation": "Pender menganjurkan pengkajian faktor yang membentuk perilaku. Kebiasaan, pengaruh sosial, dan kondisi lingkungan membantu memahami pilihan kesehatan.",
      "chapter": "BAB 12",
      "pack": "per-bab",
      "type": "studi-kasus"
    }
  ],
  "BAB 13": [
    {
      "id": 361,
      "text": "[Kasus] Pasien baru pertama kali datang ke ruang rawat dan tampak cemas. Perawat memperkenalkan diri, menjelaskan peran, serta menggali alasan pasien mencari bantuan. Hubungan ini berada pada fase...",
      "options": [
        "Identifikasi",
        "Kerja",
        "Orientasi",
        "Resolusi",
        "Evaluasi akhir"
      ],
      "correct": 2,
      "answerText": "Orientasi",
      "explanation": "Pada fase orientasi, pasien mengenali kebutuhan dan masalahnya serta mulai membangun hubungan dengan perawat. Penjelasan peran dan penggalian masalah membantu membentuk kepercayaan.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 362,
      "text": "[Kasus] Setelah beberapa kali pertemuan, pasien mulai memilih tujuan bersama perawat dan menyepakati bentuk bantuan yang dibutuhkan. Fase Peplau yang paling sesuai adalah...",
      "options": [
        "Pengkajian fisik",
        "Resolusi",
        "Orientasi",
        "Terminasi administratif",
        "Identifikasi"
      ],
      "correct": 4,
      "answerText": "Identifikasi",
      "explanation": "Dalam fase identifikasi, pasien mulai mengidentifikasi orang yang dapat membantu dan mengambil bagian dalam tujuan perawatan. Hubungan mulai lebih terarah.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 363,
      "text": "[Kasus] Pasien telah memiliki tujuan terapi dan menggunakan sumber daya perawat, edukasi, serta latihan untuk mengatasi kecemasan. Situasi ini menggambarkan fase...",
      "options": [
        "Pra-interaksi saja",
        "Kerja",
        "Identifikasi",
        "Resolusi",
        "Orientasi"
      ],
      "correct": 1,
      "answerText": "Kerja",
      "explanation": "Fase kerja berfokus pada pemanfaatan hubungan dan sumber daya untuk mencapai tujuan. Pasien aktif menggunakan bantuan yang disepakati.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 364,
      "text": "[Kasus] Pasien telah mampu menggunakan strategi koping secara mandiri dan hubungan terapeutik diakhiri secara terencana. Fase yang sedang dicapai adalah...",
      "options": [
        "Orientasi",
        "Konflik peran",
        "Kerja awal",
        "Resolusi",
        "Identifikasi"
      ],
      "correct": 3,
      "answerText": "Resolusi",
      "explanation": "Resolusi terjadi ketika kebutuhan telah ditangani, tujuan tercapai atau hubungan tidak lagi diperlukan, dan hubungan profesional diakhiri dengan tepat.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 365,
      "text": "[Kasus] Pasien bertanya, “Apakah Ibu bisa menjelaskan mengapa obat ini diberikan?” Perawat menjelaskan tujuan obat dengan bahasa yang sesuai. Peran Peplau yang paling menonjol adalah...",
      "options": [
        "Pendidik",
        "Pengamat pasif",
        "Pemimpin administratif",
        "Orang asing",
        "Wali pengganti"
      ],
      "correct": 0,
      "answerText": "Pendidik",
      "explanation": "Perawat berperan sebagai pendidik ketika membantu pasien memperoleh pengetahuan yang diperlukan untuk memahami dan mengelola kesehatannya.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 366,
      "text": "[Kasus] Pasien baru masuk dan belum mengenal perawat. Perawat menyapa dengan sopan, menjaga sikap tidak menghakimi, dan memperlakukan pasien sebagai individu yang unik. Ini sesuai dengan peran...",
      "options": [
        "Orang asing (stranger)",
        "Pemimpin kelompok",
        "Konselor",
        "Sumber informasi spesifik",
        "Wali pengganti"
      ],
      "correct": 0,
      "answerText": "Orang asing (stranger)",
      "explanation": "Peran stranger menekankan penerimaan awal yang sopan dan tidak menghakimi, serupa dengan penghormatan yang diberikan kepada orang yang baru dikenal.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 367,
      "text": "[Kasus] Pasien meminta informasi mengenai jadwal pemeriksaan dan prosedur persiapan. Perawat memberikan informasi yang akurat dan relevan. Peran yang tampak adalah...",
      "options": [
        "Pasien pengganti",
        "Pengamat tanpa intervensi",
        "Narasumber atau resource person",
        "Orang asing",
        "Wali pengganti"
      ],
      "correct": 2,
      "answerText": "Narasumber atau resource person",
      "explanation": "Sebagai resource person, perawat menyediakan informasi khusus yang dibutuhkan pasien untuk memahami situasi dan mengambil keputusan.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 368,
      "text": "[Kasus] Pasien mengingatkan perawat pada anggota keluarganya yang telah meninggal dan mulai memperlakukan perawat seolah-olah orang tersebut. Perawat menyadari dinamika ini dan menjaga batas profesional. Konsep yang paling relevan adalah...",
      "options": [
        "Perawat tidak perlu menyadari respons pasien",
        "Peran surrogate atau wali pengganti perlu dikenali dan dikelola secara profesional",
        "Perawat harus menerima peran keluarga secara permanen",
        "Hubungan terapeutik harus berubah menjadi hubungan pribadi",
        "Fase kerja selalu ditiadakan"
      ],
      "correct": 1,
      "answerText": "Peran surrogate atau wali pengganti perlu dikenali dan dikelola secara profesional",
      "explanation": "Peplau mengakui peran surrogate, ketika pasien memproyeksikan perasaan terhadap figur lain kepada perawat. Perawat perlu mengenali makna relasi tanpa melanggar batas profesional.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 369,
      "text": "[Kasus] Pasien menangis karena takut hasil pemeriksaan. Perawat mendengarkan, membantu pasien mengenali perasaan, dan mengeksplorasi cara menghadapinya tanpa memberi janji palsu. Peran utama adalah...",
      "options": [
        "Konselor",
        "Pengambil keputusan atas nama pasien",
        "Orang asing",
        "Wali pengganti",
        "Petugas administrasi"
      ],
      "correct": 0,
      "answerText": "Konselor",
      "explanation": "Peran konselor membantu pasien memahami dan mengintegrasikan pengalaman emosional. Mendengarkan empatik dan eksplorasi perasaan merupakan bagian dari proses tersebut.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 370,
      "text": "[Kasus] Perawat memberi kesempatan pasien menyampaikan pilihan, kemudian membantu mengorganisasi langkah perawatan bersama tim. Peran yang paling tampak adalah...",
      "options": [
        "Orang asing",
        "Penerima instruksi pasif",
        "Klien",
        "Pemimpin",
        "Wali pengganti"
      ],
      "correct": 3,
      "answerText": "Pemimpin",
      "explanation": "Sebagai pemimpin, perawat membantu mengarahkan proses secara kolaboratif, mendorong partisipasi pasien, dan menjaga tujuan bersama.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 371,
      "text": "[Kasus] Perawat merasa sangat marah kepada pasien karena pasien mengingatkannya pada seseorang di masa lalu. Perawat menyadari perasaan itu dapat memengaruhi keputusan. Respons profesional terbaik adalah...",
      "options": [
        "Menyembunyikan masalah dan tetap bertindak tanpa refleksi",
        "Mengurangi perhatian kepada pasien tanpa penjelasan",
        "Merefleksikan respons diri dan mencari supervisi atau konsultasi sesuai kebutuhan",
        "Membalas perilaku pasien secara pribadi",
        "Melampiaskan kemarahan agar pasien memahami batas"
      ],
      "correct": 2,
      "answerText": "Merefleksikan respons diri dan mencari supervisi atau konsultasi sesuai kebutuhan",
      "explanation": "Kesadaran diri membantu perawat mengenali reaksi pribadi yang dapat mengganggu hubungan terapeutik. Supervisi dapat membantu menjaga objektivitas dan keselamatan pasien.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 372,
      "text": "[Kasus] Pasien sering mengirim pesan pribadi kepada perawat di luar kanal pelayanan dan mengajak bertemu sebagai teman. Tindakan paling tepat adalah...",
      "options": [
        "Menjelaskan batas hubungan profesional dan menggunakan kanal komunikasi resmi",
        "Menghentikan perawatan tanpa koordinasi",
        "Memberikan nomor pribadi kepada pasien lain juga",
        "Mengabaikan kebijakan privasi fasilitas",
        "Menerima ajakan agar pasien merasa dekat"
      ],
      "correct": 0,
      "answerText": "Menjelaskan batas hubungan profesional dan menggunakan kanal komunikasi resmi",
      "explanation": "Hubungan terapeutik memiliki tujuan dan batas profesional. Kanal resmi melindungi privasi, akuntabilitas, dan menghindari ketergantungan atau konflik peran.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 373,
      "text": "[Kasus] Saat telehealth, perawat belum yakin identitas orang yang menjawab panggilan. Sebelum membahas kondisi sensitif, perawat harus...",
      "options": [
        "Memverifikasi identitas pasien dan memastikan privasi komunikasi",
        "Merekam percakapan tanpa memberi informasi",
        "Menganggap nomor telepon selalu membuktikan identitas",
        "Langsung mengungkap seluruh data agar cepat",
        "Meminta pasien mengirim data ke grup umum"
      ],
      "correct": 0,
      "answerText": "Memverifikasi identitas pasien dan memastikan privasi komunikasi",
      "explanation": "Hubungan terapeutik jarak jauh tetap memerlukan verifikasi identitas, privasi, dan kerahasiaan. Informasi sensitif tidak boleh disampaikan sebelum pihak yang berkomunikasi dipastikan.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 374,
      "text": "[Kasus] Pasien berkata bahwa ia hanya mau berbicara dengan satu perawat tertentu dan menolak semua petugas lain. Perawat perlu...",
      "options": [
        "Memutus hubungan terapeutik tanpa penjelasan",
        "Menjanjikan perawat tersebut selalu tersedia",
        "Menganggap pasien sengaja menghambat pelayanan",
        "Mengakui kebutuhan pasien, tetapi membantu membangun kesinambungan hubungan dengan tim",
        "Membiarkan kebutuhan pasien tidak terpenuhi saat perawat libur"
      ],
      "correct": 3,
      "answerText": "Mengakui kebutuhan pasien, tetapi membantu membangun kesinambungan hubungan dengan tim",
      "explanation": "Hubungan yang terapeutik mendukung rasa aman, tetapi tidak boleh menciptakan ketergantungan eksklusif. Komunikasi tim dan kesinambungan membantu menjaga pelayanan.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 375,
      "text": "[Kasus] Perawat menyampaikan “Jangan cemas, semuanya pasti baik-baik saja” tanpa mengetahui hasil pemeriksaan. Komunikasi ini kurang tepat karena...",
      "options": [
        "Mendorong eksplorasi perasaan",
        "Menyediakan informasi faktual",
        "Menggunakan teknik validasi emosi",
        "Memberikan kepastian yang tidak berdasar dan dapat mengabaikan pengalaman pasien",
        "Menjaga komunikasi terapeutik"
      ],
      "correct": 3,
      "answerText": "Memberikan kepastian yang tidak berdasar dan dapat mengabaikan pengalaman pasien",
      "explanation": "Respons terapeutik harus jujur dan tidak memberi jaminan palsu. Lebih tepat mengakui kecemasan, menjelaskan hal yang diketahui, dan membantu pasien menghadapi ketidakpastian.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 376,
      "text": "[Kasus] Pasien diam lama ketika ditanya tentang ketakutannya. Perawat tetap hadir, memberi waktu, dan tidak segera mengalihkan topik. Sikap ini mencerminkan...",
      "options": [
        "Penolakan hubungan",
        "Penggunaan keheningan secara terapeutik",
        "Pengabaian komunikasi",
        "Pengalihan tanggung jawab",
        "Pemaksaan keputusan"
      ],
      "correct": 1,
      "answerText": "Penggunaan keheningan secara terapeutik",
      "explanation": "Keheningan yang disengaja dapat memberi ruang bagi pasien untuk berpikir dan mengungkapkan perasaan. Perawat tetap hadir dan memperhatikan respons pasien.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 377,
      "text": "[Kasus] Pasien bertanya tentang pilihan terapi. Perawat menjelaskan informasi sesuai kewenangan, memeriksa pemahaman, dan mengarahkan pertanyaan medis tertentu kepada tenaga yang berwenang. Ini menunjukkan...",
      "options": [
        "Perawat mengambil alih semua keputusan klinis",
        "Perawat menolak hak pasien untuk bertanya",
        "Hubungan kerja tidak memerlukan kolaborasi",
        "Perawat menghindari tanggung jawab sepenuhnya",
        "Komunikasi terapeutik disertai pengakuan batas kompetensi"
      ],
      "correct": 4,
      "answerText": "Komunikasi terapeutik disertai pengakuan batas kompetensi",
      "explanation": "Perawat harus memberi informasi dalam lingkup kompetensi dan berkolaborasi untuk hal di luar kewenangannya. Ini menjaga kejujuran dan keselamatan.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 378,
      "text": "Dalam teori Peplau, hubungan perawat-pasien terutama dipandang sebagai...",
      "options": [
        "Proses biologis tanpa komunikasi",
        "Hubungan administratif yang hanya berorientasi pada tugas",
        "Pemberian tindakan teknis tanpa keterlibatan pasien",
        "Hubungan keluarga yang berlangsung tanpa batas",
        "Proses interpersonal yang terapeutik dan berkembang melalui fase-fase hubungan"
      ],
      "correct": 4,
      "answerText": "Proses interpersonal yang terapeutik dan berkembang melalui fase-fase hubungan",
      "explanation": "Peplau menempatkan hubungan interpersonal sebagai inti keperawatan. Interaksi profesional dapat membantu pasien memahami masalah dan mengembangkan kemampuan mengatasinya.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 379,
      "text": "Urutan fase hubungan interpersonal dalam teori Peplau yang tepat adalah...",
      "options": [
        "Identifikasi, orientasi, resolusi, dan kerja",
        "Resolusi, identifikasi, orientasi, dan kerja",
        "Orientasi, identifikasi, kerja, dan resolusi",
        "Orientasi, kerja, resolusi, dan identifikasi",
        "Kerja, orientasi, identifikasi, dan resolusi"
      ],
      "correct": 2,
      "answerText": "Orientasi, identifikasi, kerja, dan resolusi",
      "explanation": "Fase dimulai dengan orientasi, dilanjutkan identifikasi kebutuhan dan bantuan, fase kerja untuk memanfaatkan sumber daya, kemudian resolusi saat hubungan diakhiri.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 380,
      "text": "[Kasus] Perawat memasuki ruang pasien sambil memikirkan konflik pribadi. Ia berhenti sejenak, mengatur emosinya, dan memusatkan perhatian pada pasien. Hal ini merupakan contoh...",
      "options": [
        "Perilaku surrogate",
        "Penolakan tanggung jawab",
        "Fase resolusi",
        "Pengalihan perhatian pasien",
        "Persiapan diri dan kesadaran diri sebelum interaksi terapeutik"
      ],
      "correct": 4,
      "answerText": "Persiapan diri dan kesadaran diri sebelum interaksi terapeutik",
      "explanation": "Keadaan diri perawat memengaruhi kualitas interaksi. Refleksi dan pengelolaan emosi membantu perawat hadir secara profesional.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 381,
      "text": "[Kasus] Pasien merasa perawat terlalu mirip dengan orang yang pernah menyakitinya, sehingga ia sulit percaya. Perawat tidak membantah perasaan itu, tetapi mengeksplorasi pengalaman pasien secara aman. Langkah ini membantu...",
      "options": [
        "Menghapus seluruh batas hubungan",
        "Memaksa pasien segera percaya",
        "Mengalihkan fokus dari kebutuhan pasien",
        "Memahami makna pengalaman pasien dalam hubungan saat ini",
        "Menetapkan diagnosis tanpa pengkajian"
      ],
      "correct": 3,
      "answerText": "Memahami makna pengalaman pasien dalam hubungan saat ini",
      "explanation": "Pengalaman relasional sebelumnya dapat memengaruhi respons pasien terhadap perawat. Eksplorasi yang empatik membantu membangun hubungan berdasarkan pengalaman nyata.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 382,
      "text": "[Kasus] Dalam fase orientasi, pasien belum memahami tujuan perawatan. Perawat sebaiknya terlebih dahulu...",
      "options": [
        "Memulai tindakan tanpa persetujuan",
        "Menjelaskan peran, tujuan awal, dan membantu pasien mengidentifikasi masalah yang perlu dibahas",
        "Mengakhiri hubungan karena pasien belum kooperatif",
        "Menyerahkan seluruh komunikasi kepada keluarga",
        "Langsung membahas resolusi hubungan"
      ],
      "correct": 1,
      "answerText": "Menjelaskan peran, tujuan awal, dan membantu pasien mengidentifikasi masalah yang perlu dibahas",
      "explanation": "Orientasi membantu pasien memahami situasi, kebutuhan, dan peran masing-masing. Penjelasan awal membuat hubungan lebih jelas dan aman.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 383,
      "text": "[Kasus] Seorang pasien meminta perawat menyimpan rahasia bahwa ia tidak mengikuti terapi, tetapi informasi tersebut relevan dengan keselamatan. Perawat sebaiknya...",
      "options": [
        "Mengunggah cerita pasien sebagai edukasi tanpa izin",
        "Menyebarkan informasi kepada semua pengunjung",
        "Mengabaikan risiko karena diminta pasien",
        "Menjanjikan rahasia mutlak dalam semua keadaan",
        "Menjelaskan batas kerahasiaan dan menyampaikan informasi yang diperlukan melalui jalur profesional"
      ],
      "correct": 4,
      "answerText": "Menjelaskan batas kerahasiaan dan menyampaikan informasi yang diperlukan melalui jalur profesional",
      "explanation": "Kerahasiaan penting, tetapi tidak berarti menyembunyikan informasi yang diperlukan untuk keselamatan dan koordinasi pelayanan. Perawat menjelaskan batasnya dan membatasi pengungkapan sesuai kebutuhan.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 384,
      "text": "[Kasus] Perawat selalu menyebut pasien “kasus diabetes di bed 4” tanpa nama atau cerita pribadi saat diskusi klinis resmi. Praktik komunikasi yang baik adalah...",
      "options": [
        "Menyebarkan diagnosis pasien di area publik",
        "Membagikan cerita pasien di media sosial",
        "Menggunakan identitas seperlunya dalam konteks profesional dan tetap menjaga martabat pasien",
        "Menghindari identifikasi pasien bahkan dalam dokumentasi resmi",
        "Menggunakan julukan yang merendahkan"
      ],
      "correct": 2,
      "answerText": "Menggunakan identitas seperlunya dalam konteks profesional dan tetap menjaga martabat pasien",
      "explanation": "Dalam komunikasi klinis, identitas dan data harus digunakan sesuai kebutuhan pelayanan, dengan tetap menjaga martabat, privasi, dan kerahasiaan pasien.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 385,
      "text": "[Kasus] Perawat menyadari mulai merasa terlalu protektif kepada seorang pasien dan ingin membuat keputusan atas nama pasien. Risiko yang perlu dicegah adalah...",
      "options": [
        "Hubungan terapeutik yang semakin objektif",
        "Pemenuhan kebutuhan informasi",
        "Komunikasi yang semakin setara",
        "Batas profesional menjadi kabur dan otonomi pasien berkurang",
        "Peningkatan kemampuan pasien mengambil keputusan"
      ],
      "correct": 3,
      "answerText": "Batas profesional menjadi kabur dan otonomi pasien berkurang",
      "explanation": "Sikap terlalu protektif dapat menggeser fokus dari kebutuhan pasien ke kebutuhan emosional perawat. Batas profesional dan otonomi pasien harus dijaga.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 386,
      "text": "[Kasus] Pasien dengan gangguan pendengaran tidak merespons instruksi lisan. Perawat mendekat, mengurangi kebisingan, memastikan alat bantu berfungsi, dan menggunakan komunikasi tertulis. Tindakan tersebut menunjukkan...",
      "options": [
        "Adaptasi komunikasi berdasarkan kebutuhan individual pasien",
        "Pasien tidak mampu berpartisipasi",
        "Perawat menghindari hubungan interpersonal",
        "Fase resolusi lebih cepat",
        "Komunikasi harus selalu verbal"
      ],
      "correct": 0,
      "answerText": "Adaptasi komunikasi berdasarkan kebutuhan individual pasien",
      "explanation": "Hubungan terapeutik memerlukan komunikasi yang dapat diakses oleh pasien. Adaptasi cara penyampaian meningkatkan pemahaman dan partisipasi.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 387,
      "text": "[Kasus] Pada akhir rawat inap, perawat mengajak pasien meninjau tujuan yang tercapai, strategi yang dapat diterapkan di rumah, dan perasaan pasien tentang perpisahan. Hal ini sesuai dengan...",
      "options": [
        "Fase identifikasi",
        "Fase resolusi",
        "Fase orientasi",
        "Fase kerja awal",
        "Peran stranger"
      ],
      "correct": 1,
      "answerText": "Fase resolusi",
      "explanation": "Resolusi mencakup peninjauan pencapaian dan pengakhiran hubungan secara terencana. Pasien dibantu melanjutkan kemampuan di luar hubungan dengan perawat.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 388,
      "text": "[Kasus] Perawat menanyakan, “Apa yang paling mengkhawatirkan Bapak saat ini?” dibanding “Bapak tidak takut, kan?” Pertanyaan pertama lebih terapeutik karena...",
      "options": [
        "Mengalihkan tanggung jawab kepada pasien",
        "Menghindari komunikasi empatik",
        "Bersifat terbuka dan memberi ruang bagi pengalaman pasien",
        "Mengandung asumsi bahwa pasien tidak takut",
        "Memaksa jawaban ya atau tidak"
      ],
      "correct": 2,
      "answerText": "Bersifat terbuka dan memberi ruang bagi pengalaman pasien",
      "explanation": "Pertanyaan terbuka memungkinkan pasien menyampaikan pengalaman dengan kata-katanya sendiri, sedangkan pertanyaan mengarahkan dapat membatasi atau memengaruhi jawaban.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 389,
      "text": "[Kasus] Perawat mengakhiri hubungan tanpa memberi penjelasan, padahal pasien masih bergantung pada pertemuan berikutnya. Kekurangan utama tindakan ini adalah...",
      "options": [
        "Perawat menggunakan keheningan terapeutik",
        "Pasien telah menguasai seluruh strategi koping",
        "Hubungan sudah pasti mencapai resolusi",
        "Pasien diberi terlalu banyak otonomi",
        "Pengakhiran tidak direncanakan sehingga kesinambungan dan kesiapan pasien terganggu"
      ],
      "correct": 4,
      "answerText": "Pengakhiran tidak direncanakan sehingga kesinambungan dan kesiapan pasien terganggu",
      "explanation": "Resolusi perlu dilakukan secara terencana. Mengakhiri hubungan secara mendadak dapat meninggalkan kebutuhan yang belum ditangani dan mengganggu rasa aman.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 390,
      "text": "[Kasus] Selama telekonsultasi, perawat melihat orang lain berada di belakang pasien dan dapat mendengar pembicaraan. Perawat sebaiknya...",
      "options": [
        "Menganggap kehadiran pihak lain tidak relevan",
        "Memastikan pasien berada di tempat yang cukup privat atau meminta persetujuan sebelum melanjutkan",
        "Merekam pihak ketiga secara diam-diam",
        "Tetap membahas data sensitif tanpa bertanya",
        "Membagikan layar berisi data pasien"
      ],
      "correct": 1,
      "answerText": "Memastikan pasien berada di tempat yang cukup privat atau meminta persetujuan sebelum melanjutkan",
      "explanation": "Privasi komunikasi harus dipastikan pada pelayanan jarak jauh. Pasien perlu diberi kesempatan memilih apakah percakapan dapat dilanjutkan di hadapan orang lain.",
      "chapter": "BAB 13",
      "pack": "per-bab",
      "type": "studi-kasus"
    }
  ],
  "BAB 14": [
    {
      "id": 391,
      "text": "[Kasus] Rumah sakit menemukan keterlambatan pemberian obat terjadi berulang pada beberapa ruang. Tim tidak langsung menyalahkan satu perawat, tetapi menelusuri alur resep, farmasi, distribusi, dan dokumentasi. Pendekatan ini mencerminkan...",
      "options": [
        "Pendekatan sistem yang menilai keterkaitan bagian-bagian dalam menghasilkan keluaran",
        "Pendekatan individual yang mengabaikan proses",
        "Pendekatan yang menghapus tanggung jawab profesional",
        "Pendekatan tertutup tanpa umpan balik",
        "Pendekatan yang hanya menilai karakter pasien"
      ],
      "correct": 0,
      "answerText": "Pendekatan sistem yang menilai keterkaitan bagian-bagian dalam menghasilkan keluaran",
      "explanation": "Pendekatan sistem melihat hasil sebagai akibat interaksi berbagai komponen. Menelusuri alur lintas unit membantu menemukan penyebab proses, bukan hanya menunjuk individu.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 392,
      "text": "[Kasus] Dalam unit rawat, data pasien masuk, perawat melakukan pengkajian dan intervensi, lalu kondisi pasien dievaluasi saat pulang. Secara sederhana, pengkajian dan intervensi merupakan bagian dari...",
      "options": [
        "Input",
        "Batas sistem",
        "Umpan balik saja",
        "Lingkungan luar saja",
        "Proses sistem"
      ],
      "correct": 4,
      "answerText": "Proses sistem",
      "explanation": "Input adalah sumber daya atau informasi yang masuk, proses adalah kegiatan pengolahan, dan output/outcome merupakan hasil. Pengkajian serta intervensi terjadi dalam proses pelayanan.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 393,
      "text": "[Kasus] Sebuah puskesmas menerima pasien, tenaga kesehatan, obat, alat, dan data rujukan sebagai sumber daya. Dalam model sistem, komponen tersebut termasuk...",
      "options": [
        "Input",
        "Umpan balik",
        "Hasil jangka panjang",
        "Output",
        "Batas organisasi"
      ],
      "correct": 0,
      "answerText": "Input",
      "explanation": "Input mencakup sumber daya dan informasi yang diperlukan agar sistem bekerja, misalnya tenaga, fasilitas, pasien, obat, dan data.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 394,
      "text": "[Kasus] Setelah perubahan alur triase, rumah sakit mengukur waktu tunggu dan kejadian pasien yang terlambat ditangani. Data ini digunakan untuk memperbaiki proses berikutnya. Fungsi data tersebut adalah...",
      "options": [
        "Umpan balik",
        "Batas tertutup",
        "Input yang tidak terkait",
        "Pengganti seluruh proses",
        "Hasil yang tidak dapat ditindaklanjuti"
      ],
      "correct": 0,
      "answerText": "Umpan balik",
      "explanation": "Umpan balik memberi informasi tentang kinerja sistem dan digunakan untuk penyesuaian. Pengukuran waktu tunggu dan keselamatan membantu perbaikan berkelanjutan.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 395,
      "text": "[Kasus] Unit rawat menetapkan bahwa pelayanan pasien dari ruang operasi sampai ruang pemulihan termasuk tanggung jawab alur tertentu, sedangkan proses laboratorium berada pada unit lain. Penetapan cakupan tersebut berkaitan dengan...",
      "options": [
        "Output klinis",
        "Batas sistem",
        "Umpan balik positif",
        "Efikasi diri",
        "Proses adaptasi pasien"
      ],
      "correct": 1,
      "answerText": "Batas sistem",
      "explanation": "Batas sistem menentukan apa yang termasuk dalam sistem dan apa yang berada di luar cakupan. Batas yang jelas membantu mengidentifikasi tanggung jawab dan hubungan antarunit.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 396,
      "text": "[Kasus] Rumah sakit menerima perubahan kebijakan pemerintah, keluhan pasien, dan perkembangan teknologi, lalu menyesuaikan prosedur pelayanan. Hal ini menunjukkan sistem bersifat...",
      "options": [
        "Tidak memiliki lingkungan",
        "Terisolasi",
        "Tertutup sepenuhnya",
        "Terbuka",
        "Tidak dapat berubah"
      ],
      "correct": 3,
      "answerText": "Terbuka",
      "explanation": "Sistem terbuka berinteraksi dengan lingkungan dan dapat menerima informasi atau sumber daya dari luar. Respons terhadap kebijakan, keluhan, dan teknologi mencerminkan interaksi tersebut.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 397,
      "text": "[Kasus] Sebuah alat pemantau bekerja dengan prosedur tetap dan hampir tidak berinteraksi dengan lingkungan di luar parameter yang ditetapkan. Dalam klasifikasi sederhana, sistem yang relatif tidak bertukar informasi dengan lingkungan disebut...",
      "options": [
        "Umpan balik positif",
        "Sistem adaptif kompleks",
        "Sistem tertutup",
        "Subsistem sosial",
        "Sistem terbuka"
      ],
      "correct": 2,
      "answerText": "Sistem tertutup",
      "explanation": "Sistem tertutup secara konseptual memiliki pertukaran dengan lingkungan yang sangat terbatas. Dalam pelayanan kesehatan nyata, sistem biasanya memiliki tingkat keterbukaan tertentu.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 398,
      "text": "[Kasus] Perawat menyusun peta proses dari pendaftaran, triase, pemeriksaan, tindakan, hingga pulang untuk mengetahui titik keterlambatan. Alat analisis yang digunakan adalah...",
      "options": [
        "Analisis transendensi",
        "Sistem kompensasi",
        "Pemetaan proses",
        "Pengukuran afek aktivitas",
        "Fase identifikasi"
      ],
      "correct": 2,
      "answerText": "Pemetaan proses",
      "explanation": "Pemetaan proses menggambarkan urutan aktivitas dan perpindahan antarbagian. Dengan peta tersebut, hambatan dan pengulangan kerja dapat lebih mudah dikenali.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 399,
      "text": "[Kasus] Setelah menerapkan pengingat elektronik, kepatuhan dokumentasi meningkat. Tim kemudian memantau apakah peningkatan tersebut mengurangi kesalahan komunikasi. Tahap ini menunjukkan...",
      "options": [
        "Penggantian input dengan output",
        "Pemisahan komponen dari konteks",
        "Penutupan sistem tanpa evaluasi",
        "Penghapusan kebutuhan pemantauan",
        "Evaluasi dampak intervensi dan penggunaan umpan balik untuk penyempurnaan sistem"
      ],
      "correct": 4,
      "answerText": "Evaluasi dampak intervensi dan penggunaan umpan balik untuk penyempurnaan sistem",
      "explanation": "Perubahan proses perlu dievaluasi terhadap hasil yang relevan. Data dampak menjadi umpan balik untuk menentukan apakah intervensi perlu dipertahankan atau disesuaikan.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 400,
      "text": "[Kasus] Jumlah pasien meningkat, tetapi jumlah perawat, tempat tidur, dan alat tidak berubah. Akibatnya waktu tunggu dan beban kerja meningkat. Analisis sistem yang paling tepat adalah...",
      "options": [
        "Jumlah pasien tidak memengaruhi sistem",
        "Umpan balik tidak diperlukan saat sumber daya terbatas",
        "Ketidakseimbangan antara input dan tuntutan proses dapat menurunkan kinerja sistem",
        "Masalah hanya berkaitan dengan perilaku pasien",
        "Output selalu meningkat saat input pasien bertambah"
      ],
      "correct": 2,
      "answerText": "Ketidakseimbangan antara input dan tuntutan proses dapat menurunkan kinerja sistem",
      "explanation": "Sistem memerlukan kecukupan dan kesesuaian input untuk menjalankan proses. Pertambahan beban tanpa penyesuaian sumber daya dapat menurunkan mutu, efisiensi, dan keselamatan.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 401,
      "text": "[Kasus] Puskesmas dan rumah sakit sering kehilangan informasi saat pasien dirujuk. Perbaikan paling sistemik adalah...",
      "options": [
        "Meminta pasien mengulang seluruh riwayat setiap kali tanpa dokumen",
        "Membangun standar komunikasi dan mekanisme serah terima informasi antar fasilitas",
        "Menambah formulir yang tidak saling terhubung",
        "Mengurangi komunikasi antar fasilitas",
        "Menyalahkan pasien karena berpindah tempat"
      ],
      "correct": 1,
      "answerText": "Membangun standar komunikasi dan mekanisme serah terima informasi antar fasilitas",
      "explanation": "Rujukan adalah interaksi antarbagian dalam sistem pelayanan. Standar komunikasi dan dokumentasi lintas fasilitas membantu menjaga kesinambungan dan mengurangi kehilangan informasi.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 402,
      "text": "[Kasus] Kepala ruang menemukan bahwa perubahan satu jadwal obat memengaruhi waktu pemeriksaan, ketersediaan perawat, dan istirahat pasien. Hal ini mengilustrasikan...",
      "options": [
        "Saling ketergantungan antar komponen sistem",
        "Proses tidak dipengaruhi keputusan",
        "Sistem hanya memiliki satu variabel",
        "Setiap komponen bekerja tanpa hubungan",
        "Umpan balik selalu bersifat negatif"
      ],
      "correct": 0,
      "answerText": "Saling ketergantungan antar komponen sistem",
      "explanation": "Dalam sistem, perubahan pada satu bagian dapat memengaruhi bagian lain. Memahami ketergantungan mencegah solusi lokal yang justru menciptakan masalah baru.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 403,
      "text": "[Kasus] Sebuah kebijakan baru mempercepat pelayanan di satu unit, tetapi membuat antrean lebih panjang di unit berikutnya. Kesimpulan yang paling tepat adalah...",
      "options": [
        "Keberhasilan lokal pasti berarti sistem berhasil",
        "Perbaikan satu subsistem perlu dievaluasi terhadap dampaknya pada keseluruhan sistem",
        "Semua subsistem harus dihapus",
        "Antrean unit lain tidak relevan",
        "Kinerja tidak dapat diukur"
      ],
      "correct": 1,
      "answerText": "Perbaikan satu subsistem perlu dievaluasi terhadap dampaknya pada keseluruhan sistem",
      "explanation": "Sistem memiliki bagian yang saling terhubung. Efisiensi lokal dapat memindahkan hambatan ke bagian lain sehingga indikator sistem secara keseluruhan perlu diperiksa.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 404,
      "text": "[Kasus] Tim perawat mengidentifikasi penyebab insiden melalui analisis faktor manusia, alat, lingkungan, komunikasi, dan prosedur. Tujuan pendekatan ini adalah...",
      "options": [
        "Menghindari pembelajaran dari insiden",
        "Menyembunyikan kegagalan proses",
        "Memahami kontribusi berbagai faktor terhadap kejadian dan merancang pencegahan sistemik",
        "Menganggap insiden tidak berkaitan dengan desain sistem",
        "Menentukan satu orang yang harus selalu disalahkan"
      ],
      "correct": 2,
      "answerText": "Memahami kontribusi berbagai faktor terhadap kejadian dan merancang pencegahan sistemik",
      "explanation": "Insiden sering muncul dari interaksi berbagai faktor. Analisis sistem membantu menemukan kondisi yang memungkinkan kesalahan serta merancang penghalang keselamatan.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 405,
      "text": "[Kasus] Ketika terjadi lonjakan pasien, unit mampu mengatur ulang alur, berkoordinasi dengan unit lain, dan mempertahankan layanan esensial. Kemampuan ini menunjukkan...",
      "options": [
        "Umpan balik yang diabaikan",
        "Sistem tertutup",
        "Kegagalan input permanen",
        "Batas yang tidak fleksibel",
        "Resiliensi sistem"
      ],
      "correct": 4,
      "answerText": "Resiliensi sistem",
      "explanation": "Resiliensi adalah kemampuan sistem menyerap gangguan, beradaptasi, dan tetap menjalankan fungsi penting. Koordinasi serta pengaturan ulang proses membantu mempertahankan layanan.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 406,
      "text": "Sistem adaptif kompleks paling tepat digambarkan sebagai sistem yang...",
      "options": [
        "Terdiri dari banyak unsur yang saling berinteraksi dan dapat menghasilkan pola yang tidak selalu mudah diprediksi",
        "Tidak memiliki umpan balik",
        "Tidak dipengaruhi lingkungan",
        "Selalu mengikuti hubungan sebab-akibat satu arah yang sederhana",
        "Hanya memiliki satu komponen dan satu tujuan"
      ],
      "correct": 0,
      "answerText": "Terdiri dari banyak unsur yang saling berinteraksi dan dapat menghasilkan pola yang tidak selalu mudah diprediksi",
      "explanation": "Sistem adaptif kompleks mempunyai banyak aktor dan hubungan yang saling memengaruhi. Pola keseluruhan dapat muncul dari interaksi yang tidak selalu linear.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "konsep-aplikasi"
    },
    {
      "id": 407,
      "text": "[Kasus] Rumah sakit menetapkan indikator angka infeksi, tetapi tidak menelusuri proses kebersihan tangan dan kepatuhan sterilisasi. Kekurangan pendekatan ini adalah...",
      "options": [
        "Menggunakan umpan balik secara berlebihan",
        "Menilai keseluruhan sistem terlalu rinci",
        "Mengukur terlalu banyak faktor penyebab",
        "Fokus pada hasil tanpa cukup menganalisis proses yang menghasilkan hasil tersebut",
        "Melibatkan input dan proses sekaligus"
      ],
      "correct": 3,
      "answerText": "Fokus pada hasil tanpa cukup menganalisis proses yang menghasilkan hasil tersebut",
      "explanation": "Indikator hasil penting, tetapi perbaikan memerlukan pemahaman proses yang memengaruhinya. Tanpa menilai proses, intervensi penyebab sulit ditetapkan.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 408,
      "text": "[Kasus] Tim ingin mengetahui mengapa pasien jatuh lebih sering pada malam hari. Mereka mengumpulkan data pencahayaan, rasio staf, jenis obat, kondisi pasien, dan waktu pemantauan. Ini merupakan...",
      "options": [
        "Penilaian hasil tanpa konteks",
        "Analisis multi faktor dalam sistem",
        "Penghapusan variabel lingkungan",
        "Pengukuran satu variabel yang terisolasi",
        "Penerapan teori kenyamanan saja"
      ],
      "correct": 1,
      "answerText": "Analisis multi faktor dalam sistem",
      "explanation": "Kejadian keselamatan dipengaruhi faktor pasien, staf, lingkungan, dan proses. Mengumpulkan berbagai informasi membantu memahami pola dan hubungan.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 409,
      "text": "[Kasus] Sebuah program edukasi pasien menghasilkan peningkatan pengetahuan, tetapi perilaku perawatan di rumah tidak berubah. Evaluasi sistem sebaiknya...",
      "options": [
        "Menghentikan pemantauan setelah pasien pulang",
        "Menyimpulkan edukasi tidak berguna karena satu indikator",
        "Menganggap pengetahuan selalu otomatis mengubah perilaku",
        "Memeriksa apakah proses edukasi, dukungan setelah pulang, dan hambatan lingkungan mendukung penerapan pengetahuan",
        "Mengganti semua input tanpa pengkajian"
      ],
      "correct": 3,
      "answerText": "Memeriksa apakah proses edukasi, dukungan setelah pulang, dan hambatan lingkungan mendukung penerapan pengetahuan",
      "explanation": "Hasil pengetahuan belum tentu langsung menjadi perilaku. Sistem perlu memastikan adanya kesempatan, dukungan, tindak lanjut, serta lingkungan yang memungkinkan tindakan.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 410,
      "text": "[Kasus] Perawat komunitas melakukan pemetaan hubungan antara keluarga, kader, puskesmas, sekolah, dan pemerintah desa untuk mengendalikan penyakit. Pendekatan sistem membantu karena...",
      "options": [
        "Setiap lembaga harus bekerja sendiri",
        "Kesehatan komunitas hanya ditentukan individu yang sakit",
        "Masalah kesehatan komunitas dipengaruhi hubungan antara banyak subsistem",
        "Perubahan satu subsistem tidak pernah memengaruhi lainnya",
        "Sumber daya masyarakat tidak relevan"
      ],
      "correct": 2,
      "answerText": "Masalah kesehatan komunitas dipengaruhi hubungan antara banyak subsistem",
      "explanation": "Komunitas terdiri dari aktor dan subsistem yang saling berhubungan. Pemetaan membantu memahami peran, aliran informasi, dan peluang koordinasi.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 411,
      "text": "[Kasus] Di sebuah desa, laporan penyakit terlambat sampai ke puskesmas sehingga respons wabah tertunda. Komponen sistem yang perlu diperbaiki terlebih dahulu adalah...",
      "options": [
        "Pemisahan total antara warga dan puskesmas",
        "Penghapusan batas kerja",
        "Jumlah istilah dalam laporan",
        "Aliran informasi dan mekanisme umpan balik antar bagian",
        "Warna gedung pelayanan"
      ],
      "correct": 3,
      "answerText": "Aliran informasi dan mekanisme umpan balik antar bagian",
      "explanation": "Informasi yang terlambat menghambat respons sistem. Saluran pelaporan dan umpan balik yang jelas membantu sistem mendeteksi perubahan serta bertindak tepat waktu.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 412,
      "text": "[Kasus] Perawat menggunakan diagram sebab-akibat untuk menelusuri faktor yang berkontribusi terhadap keterlambatan tindakan. Alat tersebut terutama membantu...",
      "options": [
        "Menentukan diagnosis medis secara otomatis",
        "Mengorganisasi kemungkinan penyebab dari suatu masalah proses",
        "Menggantikan pengkajian pasien",
        "Menghilangkan kebutuhan diskusi tim",
        "Memprediksi hasil tanpa data"
      ],
      "correct": 1,
      "answerText": "Mengorganisasi kemungkinan penyebab dari suatu masalah proses",
      "explanation": "Diagram sebab-akibat membantu tim mengelompokkan dan menelaah penyebab potensial, misalnya manusia, metode, alat, lingkungan, dan komunikasi.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 413,
      "text": "[Kasus] Dalam pendekatan sistem, hasil pelayanan yang diharapkan bukan hanya jumlah pasien yang selesai dilayani, tetapi juga keselamatan, kesinambungan, dan mutu pengalaman. Ini menunjukkan pentingnya...",
      "options": [
        "Mengukur input sebagai satu-satunya hasil",
        "Membatasi keberhasilan pada kecepatan",
        "Mengabaikan pengalaman pasien",
        "Menghapus indikator mutu",
        "Mendefinisikan outcome secara multidimensional sesuai tujuan pelayanan"
      ],
      "correct": 4,
      "answerText": "Mendefinisikan outcome secara multidimensional sesuai tujuan pelayanan",
      "explanation": "Outcome perlu mencerminkan tujuan pelayanan. Volume dan kecepatan saja tidak cukup jika keselamatan, kesinambungan, dan mutu tidak terjaga.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 414,
      "text": "[Kasus] Umpan balik menunjukkan bahwa waktu tunggu menurun, tetapi keluhan pasien meningkat karena komunikasi menjadi terburu-buru. Keputusan tim yang paling tepat adalah...",
      "options": [
        "Mempertahankan proses karena satu indikator membaik",
        "Menghentikan semua evaluasi",
        "Mengutamakan kecepatan tanpa memperhatikan pasien",
        "Meninjau ulang desain proses agar efisiensi tidak mengorbankan komunikasi dan mutu",
        "Menghapus indikator keluhan"
      ],
      "correct": 3,
      "answerText": "Meninjau ulang desain proses agar efisiensi tidak mengorbankan komunikasi dan mutu",
      "explanation": "Indikator yang berbeda dapat menunjukkan trade-off. Perbaikan sistem harus menyeimbangkan efisiensi dengan mutu dan pengalaman pasien.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 415,
      "text": "[Kasus] Kepala ruangan mengubah pembagian tugas tanpa berkonsultasi dengan bagian farmasi. Akibatnya distribusi obat terganggu. Pelajaran sistemik yang tepat adalah...",
      "options": [
        "Sistem yang baik tidak memerlukan komunikasi",
        "Koordinasi hanya diperlukan setelah masalah terjadi",
        "Semua keputusan harus dibuat pasien",
        "Perubahan proses lintas unit perlu melibatkan pemangku kepentingan terkait",
        "Keputusan satu unit tidak berdampak pada unit lain"
      ],
      "correct": 3,
      "answerText": "Perubahan proses lintas unit perlu melibatkan pemangku kepentingan terkait",
      "explanation": "Stakeholder lintas unit memiliki informasi dan sumber daya yang saling bergantung. Melibatkan mereka sejak perencanaan mengurangi risiko konsekuensi yang tidak diantisipasi.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 416,
      "text": "[Kasus] Dalam evaluasi, suatu perbaikan berhasil pada minggu pertama tetapi kemudian kembali ke pola lama. Tim menetapkan pemantauan, penanggung jawab, dan mekanisme tindak lanjut. Ini menunjukkan...",
      "options": [
        "Sistem tidak dipengaruhi kebiasaan kerja",
        "Hasil awal selalu menjamin keberlanjutan",
        "Perubahan sistem cukup diumumkan satu kali",
        "Evaluasi hanya diperlukan sebelum perubahan",
        "Perlunya menjaga perubahan sistem melalui pemantauan dan umpan balik berkelanjutan"
      ],
      "correct": 4,
      "answerText": "Perlunya menjaga perubahan sistem melalui pemantauan dan umpan balik berkelanjutan",
      "explanation": "Keberlanjutan membutuhkan pemantauan dan penyesuaian. Tanpa penanggung jawab dan umpan balik, proses mudah kembali ke kondisi sebelumnya.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 417,
      "text": "[Kasus] Ketika pasien berpindah dari rawat inap ke pelayanan rumah, informasi obat, kondisi terakhir, dan rencana tindak lanjut harus menyertai pasien. Ini menekankan outcome berupa...",
      "options": [
        "Peningkatan jumlah formulir tanpa tujuan",
        "Kesinambungan pelayanan antar setting",
        "Penutupan sistem saat pasien pulang",
        "Ketergantungan pada ingatan pasien saja",
        "Pengurangan komunikasi lintas layanan"
      ],
      "correct": 1,
      "answerText": "Kesinambungan pelayanan antar setting",
      "explanation": "Perpindahan setting merupakan titik rawan hilangnya informasi. Serah terima yang terstruktur menjaga kesinambungan, keamanan obat, dan tindak lanjut.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 418,
      "text": "[Kasus] Tim puskesmas membuat perubahan jadwal imunisasi setelah mempertimbangkan akses transportasi, jam kerja orang tua, ketersediaan vaksin, dan tenaga. Keputusan ini mencerminkan...",
      "options": [
        "Perencanaan sistem dengan mempertimbangkan input, proses, dan lingkungan",
        "Keputusan berdasarkan satu variabel saja",
        "Pendekatan tertutup tanpa konteks",
        "Pengabaian faktor masyarakat",
        "Fokus hanya pada output masa lalu"
      ],
      "correct": 0,
      "answerText": "Perencanaan sistem dengan mempertimbangkan input, proses, dan lingkungan",
      "explanation": "Kinerja program dipengaruhi sumber daya, proses, dan konteks. Menyesuaikan jadwal dengan keadaan warga dapat memperbaiki akses sekaligus tetap memperhatikan ketersediaan.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 419,
      "text": "[Kasus] Setelah sistem pengingat dipasang, petugas menerima terlalu banyak notifikasi hingga sebagian besar diabaikan. Analisis yang paling tepat adalah...",
      "options": [
        "Sistem tidak memiliki batas kapasitas",
        "Beban kognitif tidak relevan",
        "Umpan balik atau informasi yang berlebihan dapat menambah beban dan menurunkan efektivitas sistem",
        "Masalah hanya terjadi pada pasien",
        "Semakin banyak notifikasi selalu semakin aman"
      ],
      "correct": 2,
      "answerText": "Umpan balik atau informasi yang berlebihan dapat menambah beban dan menurunkan efektivitas sistem",
      "explanation": "Desain sistem perlu mempertimbangkan kapasitas pengguna dan relevansi informasi. Notifikasi berlebihan dapat menimbulkan kelelahan alarm dan mengurangi perhatian pada peringatan penting.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    },
    {
      "id": 420,
      "text": "[Kasus] Perawat mengusulkan agar formulir pengkajian baru diujicobakan pada satu unit, dikumpulkan umpan balik, lalu direvisi sebelum diterapkan luas. Strategi ini paling menggambarkan...",
      "options": [
        "Penggantian evaluasi dengan asumsi",
        "Pengabaian risiko implementasi",
        "Penutupan saluran umpan balik",
        "Perubahan menyeluruh tanpa uji coba",
        "Implementasi bertahap disertai pembelajaran dan penyesuaian sistem"
      ],
      "correct": 4,
      "answerText": "Implementasi bertahap disertai pembelajaran dan penyesuaian sistem",
      "explanation": "Uji coba terbatas memberi kesempatan mengenali masalah sebelum perubahan diperluas. Umpan balik membantu penyesuaian agar solusi sesuai alur kerja.",
      "chapter": "BAB 14",
      "pack": "per-bab",
      "type": "studi-kasus"
    }
  ]
};

const baseChapterQuestions = [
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
  },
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
  },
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
  },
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
  },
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
  },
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
  },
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
  },
  {
    "id": 211,
    "text": "[Kasus] Pasien pascastroke mampu makan dengan alat bantu, tetapi belum dapat mandi dan berpindah secara mandiri. Perawat membantu sebagian aktivitas dan melatih bagian yang mampu dilakukan pasien. Sistem keperawatan Orem yang paling sesuai adalah...",
    "options": [
      "Suportif-edukatif",
      "Kompensasi parsial",
      "Sistem adaptasi",
      "Kompensasi total",
      "Sistem kenyamanan"
    ],
    "correct": 1,
    "answerText": "Kompensasi parsial",
    "explanation": "Kompensasi parsial digunakan ketika pasien dan perawat berbagi tindakan perawatan diri. Pembagian bantuan disesuaikan dengan kemampuan, risiko, dan tujuan pemulihan.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 212,
    "text": "Konsep self-care agency dalam teori Orem merujuk pada...",
    "options": [
      "Kemampuan seseorang melakukan tindakan perawatan diri",
      "Kemampuan perawat mengambil alih semua aktivitas",
      "Kesenjangan antara tuntutan dan kemampuan",
      "Seluruh tindakan yang dibutuhkan untuk perawatan diri",
      "Jumlah kebutuhan yang ditetapkan oleh keluarga"
    ],
    "correct": 0,
    "answerText": "Kemampuan seseorang melakukan tindakan perawatan diri",
    "explanation": "Self-care agency adalah kemampuan melakukan perawatan diri. Konsep ini dibandingkan dengan therapeutic self-care demand untuk melihat apakah individu mampu memenuhi seluruh kebutuhannya.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 213,
    "text": "[Kasus] Pasien diabetes mengetahui cara merawat kaki tetapi tidak memiliki alat yang diperlukan dan sulit datang ke fasilitas kesehatan. Analisis Orem yang paling tepat adalah...",
    "options": [
      "Perawat tidak diperlukan jika pasien sudah tahu teori",
      "Kemampuan perawatan diri dipengaruhi faktor sumber daya dan lingkungan, bukan pengetahuan saja",
      "Pasien pasti tidak memiliki motivasi",
      "Defisit perawatan diri hanya terjadi pada pasien tidak sadar",
      "Perawatan diri hanya ditentukan usia"
    ],
    "correct": 1,
    "answerText": "Kemampuan perawatan diri dipengaruhi faktor sumber daya dan lingkungan, bukan pengetahuan saja",
    "explanation": "Orem menjelaskan kemampuan perawatan diri dipengaruhi faktor kesehatan, budaya, sistem pelayanan, keluarga, lingkungan, dan sumber daya. Pengetahuan penting, tetapi tidak cukup bila hambatan praktis belum diatasi.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 214,
    "text": "Kesenjangan antara therapeutic self-care demand dan self-care agency disebut...",
    "options": [
      "Defisit perawatan diri",
      "Kebutuhan perkembangan",
      "Agen dependen",
      "Kebutuhan universal",
      "Sistem kompensasi total"
    ],
    "correct": 0,
    "answerText": "Defisit perawatan diri",
    "explanation": "Defisit muncul ketika keseluruhan tindakan yang diperlukan untuk perawatan diri melebihi kemampuan individu atau agen dependen. Pada kondisi ini, bantuan keperawatan dibutuhkan.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 215,
    "text": "[Kasus] Pasien kritis tidak sadar dan tidak mampu melakukan tindakan penting untuk mempertahankan kesehatan. Perawat mengambil alih pemenuhan kebutuhan, sambil tetap menjaga martabat dan kemampuan yang tersisa. Sistem Orem yang digunakan adalah...",
    "options": [
      "Kompensasi total",
      "Suportif-edukatif",
      "Sistem adaptasi",
      "Kompensasi parsial",
      "Sistem hubungan"
    ],
    "correct": 0,
    "answerText": "Kompensasi total",
    "explanation": "Kompensasi total digunakan ketika pasien tidak mampu melakukan tindakan penting. Perawat mengambil alih, tetapi tetap berkomunikasi, menjaga martabat, dan mempertahankan stimulasi kemampuan yang masih ada.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 216,
    "text": "Tiga teori yang saling berkaitan dalam Self-Care Deficit Nursing Theory adalah...",
    "options": [
      "Teori perilaku, teori kebutuhan, dan teori fase kehidupan",
      "Teori perawatan diri, teori defisit perawatan diri, dan teori sistem keperawatan",
      "Teori lingkungan, teori kebutuhan, dan teori kenyamanan",
      "Teori komunikasi, teori budaya, dan teori sistem terbuka",
      "Teori adaptasi, teori stres, dan teori hubungan"
    ],
    "correct": 1,
    "answerText": "Teori perawatan diri, teori defisit perawatan diri, dan teori sistem keperawatan",
    "explanation": "Buku menjelaskan bahwa kerangka Orem terdiri dari teori perawatan diri, defisit perawatan diri, dan sistem keperawatan. Masing-masing menjelaskan tindakan merawat diri, kapan bantuan diperlukan, dan bagaimana bantuan diberikan.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 217,
    "text": "[Kasus] Pasien hipertensi mampu minum obat dan menyiapkan makanan, tetapi belum memahami cara mengukur tekanan darah dan mengatur jadwal kontrol. Sistem yang paling tepat adalah...",
    "options": [
      "Kompensasi parsial",
      "Sistem pertahanan Neuman",
      "Suportif-edukatif",
      "Penggantian penuh oleh keluarga",
      "Kompensasi total"
    ],
    "correct": 2,
    "answerText": "Suportif-edukatif",
    "explanation": "Sistem suportif-edukatif digunakan ketika pasien mampu atau berpotensi melakukan perawatan diri, tetapi memerlukan pengetahuan, keterampilan, dukungan, atau bantuan pengambilan keputusan.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 218,
    "text": "Therapeutic self-care demand berarti...",
    "options": [
      "Kesenjangan antara kondisi pasien dan diagnosis dokter",
      "Tindakan yang hanya dapat dilakukan tenaga kesehatan",
      "Keseluruhan tindakan perawatan diri yang diperlukan pada suatu keadaan",
      "Kemampuan aktual seseorang melakukan perawatan diri",
      "Jumlah petugas yang membantu pasien"
    ],
    "correct": 2,
    "answerText": "Keseluruhan tindakan perawatan diri yang diperlukan pada suatu keadaan",
    "explanation": "Therapeutic self-care demand menggambarkan semua tindakan yang diperlukan untuk memenuhi kebutuhan perawatan diri. Konsep ini dibandingkan dengan kemampuan aktual seseorang untuk menentukan defisit.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 219,
    "text": "[Kasus] Seorang anak dengan penyakit kronis dirawat oleh orang tuanya. Perawat tidak hanya mengedukasi anak, tetapi juga membantu orang tua meningkatkan keterampilan perawatan dan menjaga kesejahteraan mereka. Konsep Orem yang paling relevan adalah...",
    "options": [
      "Agen dependen",
      "Fase resolusi",
      "Garis pertahanan normal",
      "Stimulus residual",
      "Transcendence"
    ],
    "correct": 0,
    "answerText": "Agen dependen",
    "explanation": "Agen dependen adalah orang yang merawat individu lain, seperti orang tua yang merawat anak. Keperawatan dapat memperkuat kemampuan agen dependen dan tetap memperhatikan kesejahteraannya.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 220,
    "text": "Kebutuhan perawatan diri universal dalam teori Orem mencakup...",
    "options": [
      "Kebutuhan untuk mengakhiri hubungan terapeutik",
      "Kebutuhan organisasi untuk menjaga mutu",
      "Kebutuhan dasar yang berhubungan dengan kehidupan, fungsi, keseimbangan, dan pencegahan bahaya",
      "Kebutuhan khusus akibat penyakit tertentu saja",
      "Perubahan peran karena tahap perkembangan saja"
    ],
    "correct": 2,
    "answerText": "Kebutuhan dasar yang berhubungan dengan kehidupan, fungsi, keseimbangan, dan pencegahan bahaya",
    "explanation": "Kebutuhan universal meliputi pemeliharaan udara, air, makanan, eliminasi, aktivitas-istirahat, keseimbangan interaksi, pencegahan bahaya, dan promosi fungsi normal. Kebutuhan ini tidak hanya muncul ketika seseorang sakit.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 221,
    "text": "[Kasus] Seorang remaja memasuki masa perubahan peran dan memerlukan penyesuaian kebiasaan kesehatan. Kebutuhan perawatan diri yang paling relevan adalah...",
    "options": [
      "Kebutuhan universal yang tidak berubah",
      "Kebutuhan integritas institusi",
      "Kebutuhan akibat penyimpangan kesehatan saja",
      "Kebutuhan kompensasi total",
      "Kebutuhan perkembangan"
    ],
    "correct": 4,
    "answerText": "Kebutuhan perkembangan",
    "explanation": "Kebutuhan perkembangan berkaitan dengan pertumbuhan, perubahan peran, dan peristiwa hidup. Kebutuhan ini berbeda dari kebutuhan universal serta kebutuhan yang muncul akibat penyakit atau cedera.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 222,
    "text": "Kebutuhan perawatan diri akibat penyimpangan kesehatan muncul ketika...",
    "options": [
      "Individu mengalami proses tumbuh normal",
      "Keluarga mengalami perubahan ekonomi tanpa kondisi kesehatan",
      "Individu hanya membutuhkan rekreasi",
      "Individu menghadapi penyakit, cedera, pemeriksaan, pengobatan, atau konsekuensi yang harus dikelola",
      "Pasien telah mencapai seluruh tujuan perawatan"
    ],
    "correct": 3,
    "answerText": "Individu menghadapi penyakit, cedera, pemeriksaan, pengobatan, atau konsekuensi yang harus dikelola",
    "explanation": "Health-deviation self-care requisites muncul karena kondisi kesehatan yang berubah. Pasien mungkin perlu memahami penyakit, menjalani terapi, mengelola efek, dan mencari bantuan.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 223,
    "text": "[Kasus] Pasien gagal jantung masuk rumah sakit dalam kondisi sangat lemah, kemudian membaik dan mulai berlatih mengelola obat serta diet. Perubahan sistem keperawatan yang paling masuk akal adalah...",
    "options": [
      "Menggunakan satu sistem secara tetap untuk semua tahap",
      "Mengubah sistem menjadi teori kenyamanan",
      "Dari kompensasi total menuju kompensasi parsial lalu suportif-edukatif sesuai kemampuan",
      "Tetap menggunakan kompensasi total sepanjang hidup",
      "Langsung menghentikan bantuan tanpa evaluasi"
    ],
    "correct": 2,
    "answerText": "Dari kompensasi total menuju kompensasi parsial lalu suportif-edukatif sesuai kemampuan",
    "explanation": "Sistem keperawatan dapat berubah seiring kondisi pasien. Saat pasien mulai mampu berpartisipasi, bantuan dapat dikurangi dan beralih ke edukasi serta dukungan.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 224,
    "text": "Basic conditioning factors dalam teori Orem berfungsi untuk...",
    "options": [
      "Menjelaskan faktor yang memengaruhi kemampuan dan tuntutan perawatan diri",
      "Menetapkan fase hubungan terapeutik",
      "Menentukan diagnosis medis secara otomatis",
      "Mengukur tingkat kenyamanan saja",
      "Menentukan tingkat bukti suatu jurnal"
    ],
    "correct": 0,
    "answerText": "Menjelaskan faktor yang memengaruhi kemampuan dan tuntutan perawatan diri",
    "explanation": "Faktor kondisi dasar mencakup usia, jenis kelamin, tahap perkembangan, kesehatan, orientasi sosiokultural, sistem pelayanan, keluarga, pola hidup, lingkungan, dan sumber daya. Faktor ini dapat memengaruhi kemampuan maupun tuntutan perawatan diri.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 225,
    "text": "[Kasus] Pasien mampu melakukan perawatan kaki diabetes setelah latihan, tetapi masih ragu dan belum yakin dapat melakukannya dengan benar di rumah. Intervensi yang paling sesuai dalam sistem suportif-edukatif adalah...",
    "options": [
      "Mengambil alih seluruh perawatan kaki",
      "Memberi selebaran tanpa mengecek pemahaman",
      "Meminta pasien menandatangani kepatuhan",
      "Demonstrasi, latihan ulang, teach-back, dan dukungan sampai pasien lebih mampu",
      "Menghentikan edukasi karena pasien sudah pernah mendengar"
    ],
    "correct": 3,
    "answerText": "Demonstrasi, latihan ulang, teach-back, dan dukungan sampai pasien lebih mampu",
    "explanation": "Sistem suportif-edukatif bukan sekadar memberikan informasi. Perawat melatih keterampilan, memeriksa pemahaman melalui teach-back, menyusun tujuan kecil, dan membantu mengatasi hambatan.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 226,
    "text": "Apa perbedaan antara teori perawatan diri dan teori defisit perawatan diri?",
    "options": [
      "Keduanya sama-sama hanya membahas keluarga",
      "Teori defisit menjelaskan cara mencari jurnal",
      "Teori perawatan diri menjelaskan hubungan terapeutik, teori defisit menjelaskan fase resolusi",
      "Teori perawatan diri hanya berlaku pada pasien tidak sadar",
      "Teori perawatan diri menjelaskan tindakan merawat diri, sedangkan teori defisit menjelaskan kapan kebutuhan bantuan keperawatan muncul"
    ],
    "correct": 4,
    "answerText": "Teori perawatan diri menjelaskan tindakan merawat diri, sedangkan teori defisit menjelaskan kapan kebutuhan bantuan keperawatan muncul",
    "explanation": "Teori Orem memiliki beberapa bagian yang saling melengkapi. Perawatan diri menjelaskan tindakan yang dilakukan individu, sedangkan defisit muncul saat kemampuan tidak cukup memenuhi tuntutan.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 227,
    "text": "[Kasus] Pasien dapat melakukan suntik insulin secara teknis, tetapi biaya pembelian alat dan obat membuat tindakan tidak berkelanjutan. Fokus intervensi yang tepat adalah...",
    "options": [
      "Mengatasi hambatan sumber daya dan menghubungkan pasien dengan dukungan sistem pelayanan",
      "Mengambil alih keputusan pasien secara permanen",
      "Menganggap kemampuan teknis sudah menyelesaikan semua masalah",
      "Mengulang demonstrasi teknik tanpa membahas biaya",
      "Menilai pasien tidak disiplin"
    ],
    "correct": 0,
    "answerText": "Mengatasi hambatan sumber daya dan menghubungkan pasien dengan dukungan sistem pelayanan",
    "explanation": "Orem tidak hanya menilai keterampilan. Sumber daya dan sistem pelayanan termasuk faktor yang memengaruhi perawatan diri. Perawat perlu menggabungkan dukungan individu dengan advokasi dan penghubungan layanan.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 228,
    "text": "Dalam sistem kompensasi parsial, tanggung jawab tindakan perawatan diri...",
    "options": [
      "Seluruhnya diserahkan kepada keluarga",
      "Dibagi antara pasien dan perawat sesuai kemampuan serta risiko",
      "Seluruhnya diambil alih perawat",
      "Tidak dilakukan sampai pasien sembuh",
      "Hanya dilakukan pasien tanpa bantuan"
    ],
    "correct": 1,
    "answerText": "Dibagi antara pasien dan perawat sesuai kemampuan serta risiko",
    "explanation": "Kompensasi parsial berada di antara pengambilalihan penuh dan dukungan edukatif. Perawat membantu bagian yang belum dapat dilakukan pasien dan mendorong partisipasi pada bagian yang mampu.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 229,
    "text": "[Kasus] Keluarga lansia mengatur semua aktivitas harian tanpa memberi kesempatan lansia melakukan hal yang masih mampu. Risiko dari cara tersebut menurut Orem adalah...",
    "options": [
      "Lansia menjadi mandiri tanpa latihan",
      "Agen dependen tidak lagi memerlukan dukungan",
      "Defisit pasti langsung hilang",
      "Kemampuan perawatan diri yang masih ada tidak terlatih dan dapat semakin bergantung",
      "Tuntutan perawatan diri otomatis menurun"
    ],
    "correct": 3,
    "answerText": "Kemampuan perawatan diri yang masih ada tidak terlatih dan dapat semakin bergantung",
    "explanation": "Bantuan berlebihan dapat mengurangi kesempatan mempertahankan kemampuan. Keluarga perlu dibimbing memberi dukungan proporsional dan memperhatikan kesejahteraan agen dependen.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 230,
    "text": "Peran perawat dalam teori Orem yang paling tepat adalah...",
    "options": [
      "Mengukur hubungan terapeutik sebagai satu-satunya hasil",
      "Menilai kenyamanan tanpa memperhatikan tindakan pasien",
      "Menentukan seluruh keputusan keluarga",
      "Menyusun lingkungan tanpa menilai kemampuan",
      "Menilai kesenjangan antara kebutuhan dan kemampuan perawatan diri, lalu menentukan sistem bantuan"
    ],
    "correct": 4,
    "answerText": "Menilai kesenjangan antara kebutuhan dan kemampuan perawatan diri, lalu menentukan sistem bantuan",
    "explanation": "Perawat menilai self-care agency dan therapeutic self-care demand untuk mengetahui defisit. Berdasarkan hasil tersebut, sistem kompensasi total, parsial, atau suportif-edukatif dipilih.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 231,
    "text": "[Kasus] Petani dengan diabetes hanya dapat memeriksa gula darah pada waktu tertentu karena bekerja jauh dari rumah dan membawa alat sulit. Penyesuaian rencana yang sesuai Orem adalah...",
    "options": [
      "Menetapkan jadwal ideal tanpa menanyakan rutinitas",
      "Meminta pasien berhenti bekerja tanpa alternatif",
      "Menghilangkan pemantauan agar pasien tidak terbebani",
      "Menyusun cara pemantauan dan jadwal yang realistis dengan pola kerja serta akses pasien",
      "Menilai bahwa pasien tidak peduli pada kesehatan"
    ],
    "correct": 3,
    "answerText": "Menyusun cara pemantauan dan jadwal yang realistis dengan pola kerja serta akses pasien",
    "explanation": "Dalam agronursing, tuntutan perawatan diri dipengaruhi musim, panas, paparan kimia, dan waktu kerja. Rencana harus menyesuaikan pola hidup dan sumber daya pasien.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 232,
    "text": "Apa hubungan antara kemampuan perawatan diri dan tuntutan perawatan diri?",
    "options": [
      "Semakin besar kemampuan selalu semakin besar defisit",
      "Kemampuan hanya dipengaruhi oleh keinginan pasien",
      "Bantuan diperlukan hanya ketika keduanya sama",
      "Bantuan diperlukan ketika kemampuan tidak cukup memenuhi keseluruhan tindakan yang dibutuhkan",
      "Tuntutan tidak pernah berubah"
    ],
    "correct": 3,
    "answerText": "Bantuan diperlukan ketika kemampuan tidak cukup memenuhi keseluruhan tindakan yang dibutuhkan",
    "explanation": "Defisit perawatan diri terjadi ketika kemampuan tidak dapat memenuhi seluruh tuntutan. Keduanya dapat berubah menurut kondisi kesehatan, perkembangan, dan lingkungan.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 233,
    "text": "[Kasus] Pasien baru didiagnosis penyakit kronis dan harus belajar mengenali gejala bahaya serta efek pengobatan. Jenis kebutuhan perawatan diri yang paling tepat adalah...",
    "options": [
      "Kebutuhan rekreasi",
      "Kebutuhan universal saja",
      "Kebutuhan integritas institusi",
      "Kebutuhan perkembangan saja",
      "Kebutuhan akibat penyimpangan kesehatan"
    ],
    "correct": 4,
    "answerText": "Kebutuhan akibat penyimpangan kesehatan",
    "explanation": "Diagnosis dan pengobatan dapat menimbulkan tuntutan baru seperti memahami penyakit, mengikuti terapi, mengenali komplikasi, dan mencari bantuan. Hal tersebut termasuk health-deviation self-care requisites.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 234,
    "text": "Kritik utama terhadap penerapan Orem secara terlalu individualistik adalah...",
    "options": [
      "Teori menolak edukasi",
      "Teori hanya berlaku bagi pasien tidak sadar",
      "Teori tidak mempertimbangkan keluarga sama sekali",
      "Teori tidak mengakui kemampuan manusia untuk belajar",
      "Risiko menganggap perawatan diri sepenuhnya tanggung jawab pasien dan mengabaikan hambatan struktural"
    ],
    "correct": 4,
    "answerText": "Risiko menganggap perawatan diri sepenuhnya tanggung jawab pasien dan mengabaikan hambatan struktural",
    "explanation": "Buku mengingatkan bahwa ketidakmampuan dapat berasal dari kemiskinan, layanan yang jauh, kebijakan kerja, atau diskriminasi. Perawat perlu menggabungkan dukungan individu dengan advokasi sistem.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 235,
    "text": "[Kasus] Pasien mengalami gangguan penglihatan sehingga sulit membaca label obat, tetapi mampu menelan dan mengatur obat dengan bantuan alat. Intervensi yang paling sesuai adalah...",
    "options": [
      "Meminta keluarga mengelola semua keputusan",
      "Menghapus edukasi karena pasien sulit membaca",
      "Mengambil alih pengobatan permanen tanpa penilaian",
      "Menganggap pasien tidak dapat mandiri dalam semua hal",
      "Menyesuaikan lingkungan dan alat bantu sambil melatih pasien menjalankan perawatan diri"
    ],
    "correct": 4,
    "answerText": "Menyesuaikan lingkungan dan alat bantu sambil melatih pasien menjalankan perawatan diri",
    "explanation": "Self-care agency dapat diperkuat melalui penataan lingkungan dan dukungan alat. Orem mendorong sistem bantuan yang sesuai dengan kemampuan, bukan memberi label ketidakmampuan secara menyeluruh.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 236,
    "text": "Peran agen dependen paling jelas terlihat pada situasi...",
    "options": [
      "Pasien dewasa mengelola semua kebutuhannya secara mandiri",
      "Orang tua melakukan perawatan diri untuk anak yang belum mampu melakukannya sendiri",
      "Dokter menetapkan diagnosis medis",
      "Petugas administrasi mengatur jadwal klinik",
      "Perawat menilai jurnal penelitian"
    ],
    "correct": 1,
    "answerText": "Orang tua melakukan perawatan diri untuk anak yang belum mampu melakukannya sendiri",
    "explanation": "Agen dependen adalah orang yang merawat individu lain. Contoh yang umum adalah orang tua yang merawat anak atau keluarga yang membantu lansia.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 237,
    "text": "[Kasus] Pasien mampu mengganti balutan sederhana tetapi belum memahami tanda infeksi yang mengharuskan datang ke fasilitas kesehatan. Perawat sebaiknya mengutamakan...",
    "options": [
      "Mengambil alih seluruh perawatan luka",
      "Membatasi pasien agar tidak melihat lukanya",
      "Edukasi dan penguatan kemampuan mengenali tanda bahaya",
      "Menunda edukasi sampai ada infeksi",
      "Mengganti rencana dengan terapi yang tidak terkait"
    ],
    "correct": 2,
    "answerText": "Edukasi dan penguatan kemampuan mengenali tanda bahaya",
    "explanation": "Sistem suportif-edukatif tepat ketika pasien telah memiliki kemampuan dasar tetapi membutuhkan pengetahuan untuk mengambil keputusan. Mengenali tanda bahaya merupakan bagian penting dari pengelolaan kondisi kesehatan.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 238,
    "text": "Mengapa evaluasi Orem perlu menilai perubahan tingkat bantuan dari waktu ke waktu?",
    "options": [
      "Karena kemampuan pasien tidak dapat diperkirakan",
      "Karena sistem perawatan harus selalu berganti setiap hari",
      "Karena tujuan teori adalah meningkatkan ketergantungan",
      "Karena kemampuan dan kebutuhan pasien dapat berubah sehingga sistem bantuan perlu disesuaikan",
      "Karena evaluasi hanya dilakukan saat pasien pulang"
    ],
    "correct": 3,
    "answerText": "Karena kemampuan dan kebutuhan pasien dapat berubah sehingga sistem bantuan perlu disesuaikan",
    "explanation": "Kondisi pasien dapat berubah dari tidak mampu menjadi mampu berpartisipasi. Evaluasi menilai penurunan defisit dan peningkatan kemampuan agar bantuan tidak berlebihan atau kurang.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 239,
    "text": "[Kasus] Pasien memahami diet yang disarankan tetapi pilihan makanan di lingkungan rumahnya terbatas dan mahal. Perawat bekerja dengan keluarga untuk memilih alternatif yang terjangkau. Hal ini menunjukkan...",
    "options": [
      "Penggantian kebutuhan nutrisi oleh kebutuhan spiritual",
      "Penerapan perawatan diri yang mempertimbangkan faktor sosiokultural dan sumber daya",
      "Penggunaan sistem kompensasi total",
      "Pengabaian teori karena pasien memiliki keterbatasan",
      "Kewajiban pasien membeli makanan ideal apa pun biayanya"
    ],
    "correct": 1,
    "answerText": "Penerapan perawatan diri yang mempertimbangkan faktor sosiokultural dan sumber daya",
    "explanation": "Kemampuan perawatan diri dipengaruhi faktor sosial dan lingkungan. Intervensi yang mempertimbangkan harga, ketersediaan pangan, dan kebiasaan keluarga lebih mungkin dilakukan secara berkelanjutan.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 240,
    "text": "Sistem suportif-edukatif paling tepat digunakan ketika...",
    "options": [
      "Seluruh kebutuhan pasien telah terpenuhi tanpa bantuan",
      "Pasien tidak memiliki kebutuhan perawatan diri",
      "Pasien mampu atau berpotensi merawat diri tetapi memerlukan pengetahuan, keterampilan, dukungan, atau bantuan keputusan",
      "Pasien sama sekali tidak mampu melakukan tindakan penting",
      "Perawat harus mengambil alih seluruh tindakan"
    ],
    "correct": 2,
    "answerText": "Pasien mampu atau berpotensi merawat diri tetapi memerlukan pengetahuan, keterampilan, dukungan, atau bantuan keputusan",
    "explanation": "Sistem suportif-edukatif berfokus pada mengajar, membimbing, mendukung, dan menata lingkungan. Sistem ini sesuai saat kapasitas pasien ada atau dapat dikembangkan.",
    "chapter": "BAB 8",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 241,
    "text": "[Kasus] Pasien amputasi mengalami luka operasi yang membaik, tetapi ia merasa citra tubuhnya berubah dan khawatir tidak dapat kembali bekerja. Berdasarkan Roy, pengkajian perlu mencakup...",
    "options": [
      "Hanya mode fisiologis",
      "Hanya mekanisme regulator",
      "Hanya stimulus residual",
      "Hanya mode interdependensi",
      "Mode fisiologis, konsep diri, dan fungsi peran"
    ],
    "correct": 4,
    "answerText": "Mode fisiologis, konsep diri, dan fungsi peran",
    "explanation": "Roy menilai adaptasi melalui empat mode yang saling berkaitan. Pada kasus ini luka dan mobilitas termasuk fisiologis, perubahan citra tubuh termasuk konsep diri, dan kekhawatiran bekerja termasuk fungsi peran.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 242,
    "text": "Roy Adaptation Model memandang manusia sebagai...",
    "options": [
      "Individu yang selalu mampu mengatasi semua stimulus",
      "Penerima pasif tindakan perawat",
      "Sistem yang tidak mengalami perubahan",
      "Sistem adaptif yang berinteraksi dengan lingkungan",
      "Kumpulan organ tanpa hubungan dengan lingkungan"
    ],
    "correct": 3,
    "answerText": "Sistem adaptif yang berinteraksi dengan lingkungan",
    "explanation": "Roy melihat manusia sebagai sistem adaptif yang merespons perubahan lingkungan. Adaptasi merupakan proses untuk mempertahankan integritas, pertumbuhan, dan kualitas hidup, bukan keadaan yang tetap.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 243,
    "text": "[Kasus] Seorang pasien baru mengalami cedera dan mengeluhkan nyeri hebat pada area yang terluka. Dalam Roy, stimulus yang paling langsung sedang dihadapi pasien adalah...",
    "options": [
      "Stimulus residual",
      "Stimulus kontekstual",
      "Stimulus fokal",
      "Mode interdependensi",
      "Proses stabilizer"
    ],
    "correct": 2,
    "answerText": "Stimulus fokal",
    "explanation": "Stimulus fokal adalah stimulus yang paling langsung dihadapi individu. Nyeri akibat cedera pada saat ini menjadi faktor utama yang sedang memengaruhi respons pasien.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 244,
    "text": "Faktor lain yang memengaruhi respons pasien selain stimulus utama disebut...",
    "options": [
      "Stimulus kontekstual",
      "Mekanisme regulator",
      "Stimulus fokal",
      "Stimulus residual",
      "Output adaptif"
    ],
    "correct": 0,
    "answerText": "Stimulus kontekstual",
    "explanation": "Stimulus kontekstual adalah faktor lain yang ikut memberi pengaruh pada respons terhadap stimulus fokal. Faktor ini dapat memperberat atau mengurangi dampak stimulus utama.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 245,
    "text": "[Kasus] Pasien pascaoperasi merasa sangat takut karena pengalaman buruk saat dirawat bertahun-tahun lalu. Ia belum dapat menjelaskan seberapa besar pengalaman tersebut memengaruhi ketakutannya. Faktor itu paling tepat dikategorikan sebagai...",
    "options": [
      "Stimulus kontekstual",
      "Stimulus fokal",
      "Proses stabilizer",
      "Stimulus residual",
      "Mode fisiologis"
    ],
    "correct": 3,
    "answerText": "Stimulus residual",
    "explanation": "Stimulus residual merupakan faktor yang pengaruhnya belum jelas atau sulit dipastikan, seperti keyakinan dan pengalaman masa lalu. Perawat perlu menggali tanpa langsung menganggap faktor tersebut sebagai penyebab utama.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 246,
    "text": "Mekanisme koping regulator dalam teori Roy terutama bekerja melalui...",
    "options": [
      "Pembagian peran dalam komunitas",
      "Proses fisiologis dan kimia",
      "Pengaturan kebijakan organisasi",
      "Persepsi, pembelajaran, dan penilaian",
      "Dukungan keluarga dan norma sosial"
    ],
    "correct": 1,
    "answerText": "Proses fisiologis dan kimia",
    "explanation": "Regulator adalah mekanisme koping yang bekerja melalui proses fisiologis dan kimia. Berbeda dengan cognator yang melibatkan persepsi, pembelajaran, penilaian, dan emosi.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 247,
    "text": "[Kasus] Pasien harus menerima perubahan bentuk tubuh dan mulai menilai ulang kemampuan dirinya setelah amputasi. Mode adaptasi yang paling langsung terkait adalah...",
    "options": [
      "Konsep diri",
      "Interdependensi",
      "Stimulus kontekstual",
      "Fisiologis",
      "Fungsi peran"
    ],
    "correct": 0,
    "answerText": "Konsep diri",
    "explanation": "Mode konsep diri berkaitan dengan persepsi terhadap diri dan citra tubuh. Perubahan bentuk tubuh dapat memengaruhi identitas, penerimaan diri, dan keyakinan pasien mengenai kemampuannya.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 248,
    "text": "Empat mode adaptasi dalam Roy adalah...",
    "options": [
      "Primer, sekunder, tersier, dan pemulihan",
      "Orientasi, identifikasi, eksploitasi, dan resolusi",
      "Fisik, psikologis, sosial, dan spiritual",
      "Fisiologis, konsep diri, fungsi peran, dan interdependensi",
      "Relief, ease, transcendence, dan lingkungan"
    ],
    "correct": 3,
    "answerText": "Fisiologis, konsep diri, fungsi peran, dan interdependensi",
    "explanation": "Empat mode adaptasi menjadi struktur untuk mengkaji respons manusia. Perawat menilai fungsi fisik, persepsi diri, peran sosial, dan hubungan dukungan.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 249,
    "text": "[Kasus] Setelah menjadi kepala keluarga dengan keterbatasan mobilitas, pasien merasa tidak mampu lagi menjalankan tanggung jawabnya. Mode yang paling relevan untuk dianalisis adalah...",
    "options": [
      "Konsep diri",
      "Interdependensi",
      "Fungsi peran",
      "Stimulus residual",
      "Fisiologis"
    ],
    "correct": 2,
    "answerText": "Fungsi peran",
    "explanation": "Mode fungsi peran berhubungan dengan kemampuan menjalankan peran sosial. Perawat mengkaji perubahan peran dan membantu pasien menemukan cara adaptif untuk berpartisipasi kembali.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 250,
    "text": "Mekanisme cognator terutama melibatkan...",
    "options": [
      "Kebutuhan universal",
      "Persepsi, pembelajaran, penilaian, dan emosi",
      "Garis pertahanan fleksibel",
      "Relief dan ease",
      "Perubahan fisiologis dan kimia saja"
    ],
    "correct": 1,
    "answerText": "Persepsi, pembelajaran, penilaian, dan emosi",
    "explanation": "Cognator merupakan mekanisme koping yang memproses informasi melalui persepsi, pembelajaran, penilaian, dan emosi. Mekanisme ini berperan dalam cara individu memahami serta merespons perubahan.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 251,
    "text": "[Kasus] Seorang pasien pindah ke kota untuk menjalani terapi. Ia memiliki dukungan keluarga yang kuat melalui komunikasi jarak jauh, tetapi merasa kesepian dan tidak punya teman di lingkungan baru. Mode Roy yang perlu dikaji adalah...",
    "options": [
      "Interdependensi",
      "Mekanisme regulator",
      "Fungsi peran saja",
      "Fisiologis",
      "Konsep diri saja"
    ],
    "correct": 0,
    "answerText": "Interdependensi",
    "explanation": "Mode interdependensi menilai hubungan, dukungan, dan pertukaran afeksi. Jumlah kontak tidak cukup; kualitas, akses, dan kesesuaian dukungan juga perlu dinilai.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 252,
    "text": "Urutan awal proses keperawatan Roy adalah...",
    "options": [
      "Menetapkan outcome tanpa menilai respons",
      "Mengidentifikasi tokoh teori terlebih dahulu",
      "Menilai hasil setelah tindakan tanpa data dasar",
      "Menilai perilaku pada empat mode, kemudian menilai stimulus yang memengaruhinya",
      "Menentukan intervensi sebelum pengkajian"
    ],
    "correct": 3,
    "answerText": "Menilai perilaku pada empat mode, kemudian menilai stimulus yang memengaruhinya",
    "explanation": "Proses Roy dimulai dengan menilai perilaku pada empat mode, lalu mengkaji stimulus fokal, kontekstual, dan residual. Setelah itu perawat menyusun diagnosis, tujuan, intervensi, dan evaluasi.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 253,
    "text": "[Kasus] Perawat menemukan bahwa pasien tidak mengikuti latihan rehabilitasi. Ia tidak langsung memberi label tidak kooperatif, tetapi mengkaji rasa takut, nyeri, pengalaman sebelumnya, dan dukungan keluarga. Tindakan ini sesuai Roy karena...",
    "options": [
      "Stimulus hanya berupa faktor fisik",
      "Perawat harus menetapkan intervensi tanpa pengkajian",
      "Semua hambatan berasal dari kemauan pasien",
      "Respons pasien tidak perlu dianalisis",
      "Perawat menilai perilaku sekaligus stimulus yang memengaruhinya"
    ],
    "correct": 4,
    "answerText": "Perawat menilai perilaku sekaligus stimulus yang memengaruhinya",
    "explanation": "Roy menekankan bahwa perawat tidak hanya menilai masalah atau perilaku, tetapi juga stimulus yang memengaruhi respons. Dua pasien dengan gejala sama dapat memiliki stimulus dan kemampuan koping berbeda.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 254,
    "text": "Perilaku dalam Roy dinilai adaptif atau tidak efektif dengan mempertimbangkan...",
    "options": [
      "Satu standar yang sama untuk semua usia",
      "Tujuan, norma, tahap perkembangan, dan konteks",
      "Jumlah kunjungan pasien",
      "Hanya hasil laboratorium",
      "Keinginan perawat saja"
    ],
    "correct": 1,
    "answerText": "Tujuan, norma, tahap perkembangan, dan konteks",
    "explanation": "Respons tidak dapat dinilai tanpa konteks. Perawat mempertimbangkan tujuan, norma, perkembangan, dan situasi pasien agar tidak menyimpulkan perilaku sebagai tidak adaptif hanya karena berbeda dari kebiasaan petugas.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 255,
    "text": "[Kasus] Pasien dengan penyakit kronis mulai menerima kondisi, mampu mengelola gejala, dan menemukan cara baru menjalankan aktivitas. Penilaian Roy yang paling tepat adalah...",
    "options": [
      "Semua stimulus telah hilang",
      "Adaptasi tidak mungkin terjadi pada penyakit kronis",
      "Proses perawatan harus dihentikan tanpa evaluasi",
      "Pasien harus bebas gejala sebelum disebut adaptif",
      "Terdapat perubahan menuju respons adaptif dan peningkatan integritas"
    ],
    "correct": 4,
    "answerText": "Terdapat perubahan menuju respons adaptif dan peningkatan integritas",
    "explanation": "Adaptasi tidak berarti penyakit hilang. Respons yang mendukung integritas dan kualitas hidup, seperti kemampuan mengelola gejala dan menyesuaikan aktivitas, dapat menunjukkan adaptasi yang lebih baik.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 256,
    "text": "Intervensi dalam Roy dapat dilakukan dengan cara...",
    "options": [
      "Menghilangkan seluruh hubungan sosial pasien",
      "Mengabaikan respons perilaku",
      "Mengambil alih semua keputusan pasien",
      "Menetapkan satu tindakan untuk semua orang",
      "Memodifikasi stimulus atau memperkuat proses koping"
    ],
    "correct": 4,
    "answerText": "Memodifikasi stimulus atau memperkuat proses koping",
    "explanation": "Perawat menggunakan hasil pengkajian stimulus untuk mengarahkan intervensi. Tindakan dapat mengurangi pengaruh stimulus atau memperkuat kemampuan koping pasien.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 257,
    "text": "[Kasus] Sebuah desa terdampak banjir. Selain banjir, petani kehilangan tanaman, akses air bersih terganggu, dan tempat tinggal rusak. Dalam analisis Roy, banjir merupakan...",
    "options": [
      "Mode konsep diri",
      "Mekanisme cognator",
      "Stimulus residual",
      "Stimulus kontekstual",
      "Stimulus fokal"
    ],
    "correct": 4,
    "answerText": "Stimulus fokal",
    "explanation": "Stimulus fokal adalah masalah paling langsung yang dihadapi kelompok. Faktor lain seperti kehilangan tanaman, akses air, penyakit, dan kondisi tempat tinggal dapat berperan sebagai stimulus kontekstual.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 258,
    "text": "Mengapa proses keperawatan Roy disebut siklik?",
    "options": [
      "Karena tahapnya harus selalu diulang tanpa perubahan",
      "Karena intervensi tidak boleh dievaluasi",
      "Karena hasil evaluasi dapat mendorong penilaian ulang perilaku, stimulus, dan intervensi",
      "Karena pasien tidak terlibat dalam proses",
      "Karena perawat hanya bekerja pada satu mode"
    ],
    "correct": 2,
    "answerText": "Karena hasil evaluasi dapat mendorong penilaian ulang perilaku, stimulus, dan intervensi",
    "explanation": "Jika perilaku belum adaptif, perawat menilai kembali stimulus dan intervensi. Proses berulang ini memungkinkan penyesuaian berdasarkan respons pasien dan perubahan kondisi.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 259,
    "text": "[Kasus] Pasien mengalami sesak, kehilangan kemampuan bekerja, dan mulai menjauh dari keluarga. Perawat memilih mengkaji hanya frekuensi napas karena dianggap paling penting. Kekurangan pendekatan ini menurut Roy adalah...",
    "options": [
      "Empat mode tidak dapat digunakan bersamaan",
      "Mode fungsi peran dan interdependensi serta stimulus lain dapat terlewat",
      "Pengkajian cukup dilakukan pada stimulus residual",
      "Data fisiologis tidak penting",
      "Semua masalah harus ditangani secara psikologis"
    ],
    "correct": 1,
    "answerText": "Mode fungsi peran dan interdependensi serta stimulus lain dapat terlewat",
    "explanation": "Mode fisiologis memang penting, tetapi teori Roy menekankan respons manusia secara menyeluruh. Dampak pada peran dan hubungan dapat memengaruhi adaptasi sehingga perlu dinilai bersama.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 260,
    "text": "Apa tujuan adaptasi menurut Roy?",
    "options": [
      "Menghilangkan semua perubahan lingkungan",
      "Menjamin semua gejala hilang dalam waktu singkat",
      "Mempertahankan integritas, mendukung pertumbuhan, dan meningkatkan kualitas hidup melalui respons terhadap perubahan",
      "Menghindari setiap bentuk stres",
      "Membuat pasien tidak bergantung kepada siapa pun"
    ],
    "correct": 2,
    "answerText": "Mempertahankan integritas, mendukung pertumbuhan, dan meningkatkan kualitas hidup melalui respons terhadap perubahan",
    "explanation": "Adaptasi merupakan proses merespons perubahan, bukan keadaan tanpa stresor. Tujuan keperawatan ialah mendukung respons yang mempertahankan integritas dan kualitas hidup.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 261,
    "text": "[Kasus] Pasien menolak kembali bekerja karena yakin dirinya tidak lagi mampu meskipun fungsi fisik sudah meningkat. Perawat membantu mengidentifikasi keyakinan, memberi pengalaman berhasil bertahap, dan mendiskusikan penyesuaian pekerjaan. Tindakan ini terutama mendukung...",
    "options": [
      "Mode interdependensi saja",
      "Adaptasi pada mode konsep diri dan fungsi peran",
      "Mode fisiologis saja",
      "Mekanisme regulator saja",
      "Stimulus fokal saja"
    ],
    "correct": 1,
    "answerText": "Adaptasi pada mode konsep diri dan fungsi peran",
    "explanation": "Keyakinan tentang kemampuan diri berkaitan dengan konsep diri, sedangkan kembali bekerja berkaitan dengan fungsi peran. Intervensi menghubungkan persepsi diri dengan partisipasi sosial.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 262,
    "text": "Perbedaan stimulus residual dan kontekstual yang paling tepat adalah...",
    "options": [
      "Stimulus kontekstual selalu berasal dari dalam tubuh",
      "Stimulus residual selalu paling kuat",
      "Keduanya tidak berhubungan dengan respons pasien",
      "Stimulus residual hanya terjadi pada kelompok",
      "Stimulus kontekstual diketahui ikut memengaruhi respons, sedangkan pengaruh stimulus residual belum jelas atau sulit dipastikan"
    ],
    "correct": 4,
    "answerText": "Stimulus kontekstual diketahui ikut memengaruhi respons, sedangkan pengaruh stimulus residual belum jelas atau sulit dipastikan",
    "explanation": "Stimulus kontekstual adalah faktor yang memberi pengaruh selain stimulus fokal. Stimulus residual merujuk pada faktor yang dampaknya belum jelas, seperti keyakinan atau pengalaman masa lalu.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 263,
    "text": "[Kasus] Dua pasien pascastroke memiliki kelemahan otot dengan tingkat serupa, tetapi respons latihan berbeda. Pasien A didukung keluarga dan punya pengalaman latihan positif; pasien B takut jatuh karena pernah cedera. Kesimpulan paling tepat adalah...",
    "options": [
      "Respons adaptasi dipengaruhi stimulus dan kemampuan koping yang berbeda pada tiap pasien",
      "Perbedaan hanya dapat dijelaskan oleh usia",
      "Model Roy hanya berlaku untuk masalah emosional",
      "Pasien harus merespons sama jika gejalanya sama",
      "Dukungan keluarga tidak memengaruhi adaptasi"
    ],
    "correct": 0,
    "answerText": "Respons adaptasi dipengaruhi stimulus dan kemampuan koping yang berbeda pada tiap pasien",
    "explanation": "Roy menekankan bahwa gejala yang sama tidak selalu menghasilkan respons yang sama. Stimulus, pengalaman, dukungan, dan mekanisme koping memengaruhi proses adaptasi.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 264,
    "text": "Dalam Roy, perilaku adaptif pada mode fisiologis dapat terlihat melalui...",
    "options": [
      "Kemampuan mempertahankan fungsi tubuh dan memenuhi kebutuhan fisiologis sesuai kondisi",
      "Memperoleh dukungan sosial saja",
      "Kembali menjalankan peran keluarga saja",
      "Menyusun hubungan terapeutik",
      "Perubahan citra tubuh saja"
    ],
    "correct": 0,
    "answerText": "Kemampuan mempertahankan fungsi tubuh dan memenuhi kebutuhan fisiologis sesuai kondisi",
    "explanation": "Mode fisiologis berkaitan dengan fungsi fisik dan kebutuhan tubuh. Penilaian disesuaikan dengan kondisi pasien, misalnya pernapasan, nutrisi, mobilitas, dan pemulihan luka.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 265,
    "text": "[Kasus] Pasien kehilangan pekerjaan setelah penyakitnya membatasi aktivitas. Perawat membantu mencari alternatif peran dan aktivitas yang tetap memberi rasa kontribusi. Fokus intervensi tersebut adalah...",
    "options": [
      "Stimulus residual",
      "Konteks lingkungan kenyamanan",
      "Mode fisiologis",
      "Mode fungsi peran",
      "Mekanisme regulator"
    ],
    "correct": 3,
    "answerText": "Mode fungsi peran",
    "explanation": "Mode fungsi peran mengkaji kemampuan menjalankan peran sosial. Perubahan peran dapat menimbulkan masalah adaptasi dan membutuhkan penyesuaian yang bermakna bagi pasien.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 266,
    "text": "Apa yang harus dilakukan perawat jika stimulus yang dicurigai sebagai penyebab belum jelas?",
    "options": [
      "Menggali dan menguji informasi melalui wawancara, observasi, pemeriksaan, dan sumber lain",
      "Mengabaikannya tanpa dokumentasi",
      "Langsung menetapkannya sebagai penyebab utama",
      "Meminta pasien menerima interpretasi perawat",
      "Mengganti pengkajian dengan pemberian edukasi"
    ],
    "correct": 0,
    "answerText": "Menggali dan menguji informasi melalui wawancara, observasi, pemeriksaan, dan sumber lain",
    "explanation": "Roy mengharuskan perawat mengkaji stimulus dan menghindari asumsi yang tidak diuji. Data dapat diperoleh dari berbagai sumber agar interpretasi lebih dapat dipertanggungjawabkan.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 267,
    "text": "[Kasus] Dalam rehabilitasi, pasien sudah dapat berjalan dengan tongkat tetapi belum percaya diri keluar rumah. Perawat membuat latihan bertahap di lingkungan aman dan melibatkan keluarga. Fokus intervensi ini adalah...",
    "options": [
      "Mengambil alih seluruh aktivitas",
      "Menghentikan evaluasi setelah latihan pertama",
      "Memperkuat proses koping dan respons adaptif",
      "Mengubah mode fisiologis menjadi kebutuhan spiritual",
      "Menghilangkan semua stimulus residual"
    ],
    "correct": 2,
    "answerText": "Memperkuat proses koping dan respons adaptif",
    "explanation": "Intervensi Roy dapat memperkuat mekanisme koping dan mengubah stimulus. Latihan bertahap memberi pengalaman baru yang dapat meningkatkan keyakinan dan kemampuan beradaptasi.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 268,
    "text": "Salah satu keterbatasan model adaptasi Roy yang perlu diperhatikan adalah...",
    "options": [
      "Model hanya berlaku pada anak",
      "Model tidak dapat digunakan pada pasien kronis",
      "Konsepnya cukup kompleks sehingga memerlukan pelatihan agar pengkajian tetap terarah",
      "Model hanya mengkaji aspek fisik",
      "Model menolak evaluasi"
    ],
    "correct": 2,
    "answerText": "Konsepnya cukup kompleks sehingga memerlukan pelatihan agar pengkajian tetap terarah",
    "explanation": "Buku mencatat kompleksitas konsep Roy dapat membuat pengkajian panjang. Pengguna perlu memahami kerangka agar data yang dikumpulkan tetap relevan dengan perilaku dan stimulus.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 269,
    "text": "[Kasus] Perawat menilai keberhasilan intervensi pada pasien amputasi hanya dari kondisi luka, tanpa melihat penerimaan tubuh, pekerjaan, dan dukungan keluarga. Evaluasi tersebut kurang lengkap karena...",
    "options": [
      "Empat mode hanya digunakan sebelum intervensi",
      "Evaluasi Roy hanya menilai kepuasan",
      "Luka tidak termasuk mode fisiologis",
      "Adaptasi perlu dinilai pada empat mode yang saling berkaitan",
      "Dukungan keluarga selalu tidak relevan"
    ],
    "correct": 3,
    "answerText": "Adaptasi perlu dinilai pada empat mode yang saling berkaitan",
    "explanation": "Model Roy mengharuskan penilaian pada empat mode. Luka termasuk fisiologis, tetapi adaptasi juga mencakup konsep diri, fungsi peran, dan interdependensi.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 270,
    "text": "Perbedaan utama antara regulator dan cognator dalam teori Roy adalah...",
    "options": [
      "Regulator bekerja pada organisasi, cognator pada lingkungan",
      "Regulator bekerja melalui proses fisiologis-kimia, sedangkan cognator melalui proses kognitif dan emosional",
      "Regulator adalah stimulus utama, cognator adalah stimulus residual",
      "Regulator merupakan dukungan sosial, cognator merupakan faktor ekonomi",
      "Keduanya merupakan fase hubungan terapeutik"
    ],
    "correct": 1,
    "answerText": "Regulator bekerja melalui proses fisiologis-kimia, sedangkan cognator melalui proses kognitif dan emosional",
    "explanation": "Kedua mekanisme merupakan jalur koping. Regulator melibatkan respons fisiologis dan kimia, sedangkan cognator melibatkan persepsi, pembelajaran, penilaian, serta emosi.",
    "chapter": "BAB 9",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 271,
    "text": "[Kasus] Seorang pasien baru mengetahui diagnosis penyakit kronis dan mengalami rasa takut yang kuat. Menurut Neuman, kecemasan yang berasal dari dalam diri pasien termasuk stressor...",
    "options": [
      "Interpersonal",
      "Organisasional",
      "Ekstrapersonal",
      "Lingkungan makro",
      "Intrapersonal"
    ],
    "correct": 4,
    "answerText": "Intrapersonal",
    "explanation": "Stressor intrapersonal berasal dari dalam individu, seperti nyeri, infeksi, ketakutan, atau konflik nilai. Perawat perlu menilai makna stressor bagi pasien serta kekuatan pertahanannya.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 272,
    "text": "Neuman Systems Model memandang klien sebagai...",
    "options": [
      "Sistem tertutup yang selalu stabil",
      "Individu yang tidak dipengaruhi lingkungan",
      "Sistem terbuka yang terus berinteraksi dengan stressor",
      "Kumpulan organ yang bekerja terpisah",
      "Penerima pasif tindakan kesehatan"
    ],
    "correct": 2,
    "answerText": "Sistem terbuka yang terus berinteraksi dengan stressor",
    "explanation": "Neuman menggambarkan klien sebagai sistem terbuka yang berinteraksi dengan stressor. Keperawatan bertujuan mengurangi dampak stressor dan memperkuat pertahanan untuk menjaga stabilitas.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 273,
    "text": "[Kasus] Pasien mengalami konflik berkepanjangan dengan anggota keluarga yang tinggal serumah. Dalam Neuman, konflik tersebut paling tepat digolongkan sebagai stressor...",
    "options": [
      "Residual",
      "Intrapersonal",
      "Fisiologis",
      "Interpersonal",
      "Ekstrapersonal"
    ],
    "correct": 3,
    "answerText": "Interpersonal",
    "explanation": "Stressor interpersonal muncul dalam hubungan antara individu, seperti konflik keluarga atau masalah komunikasi. Klasifikasi ini membantu perawat memilih intervensi yang sesuai sumber masalah.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 274,
    "text": "Stressor ekstrapersonal paling tepat dicontohkan oleh...",
    "options": [
      "Nyeri dan rasa takut",
      "Perubahan persepsi citra tubuh",
      "Konflik antara pasien dan pasangan",
      "Kecemasan akibat kenangan pribadi",
      "Kesulitan ekonomi, akses pelayanan, atau kondisi kerja"
    ],
    "correct": 4,
    "answerText": "Kesulitan ekonomi, akses pelayanan, atau kondisi kerja",
    "explanation": "Stressor ekstrapersonal berasal dari luar diri dan hubungan langsung, seperti biaya, akses layanan, atau lingkungan kerja. Faktor ini sering memerlukan dukungan dan perubahan pada tingkat sistem.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 275,
    "text": "[Kasus] Perawat memberikan edukasi keselamatan kerja dan vaksinasi kepada kelompok pekerja sebelum ada gejala akibat paparan. Berdasarkan Neuman, tindakan ini termasuk...",
    "options": [
      "Pencegahan sekunder",
      "Pencegahan primer",
      "Pencegahan tersier",
      "Reconstitution",
      "Garis resistensi"
    ],
    "correct": 1,
    "answerText": "Pencegahan primer",
    "explanation": "Pencegahan primer dilakukan sebelum reaksi terhadap stressor terjadi. Tujuannya mengurangi paparan dan memperkuat garis pertahanan fleksibel, misalnya melalui edukasi dan vaksinasi.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 276,
    "text": "Pencegahan sekunder menurut Neuman dilakukan ketika...",
    "options": [
      "Belum ada paparan atau reaksi",
      "Pasien telah stabil dan sedang menjalani pemulihan",
      "Perawat hanya melakukan promosi kesehatan umum",
      "Reaksi terhadap stressor sudah muncul dan perlu dideteksi serta ditangani",
      "Sistem belum menghadapi stressor"
    ],
    "correct": 3,
    "answerText": "Reaksi terhadap stressor sudah muncul dan perlu dideteksi serta ditangani",
    "explanation": "Pencegahan sekunder dilakukan setelah reaksi muncul. Fokusnya mendeteksi gejala, menangani kondisi akut, memperkuat garis resistensi, dan membatasi kerusakan.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 277,
    "text": "[Kasus] Setelah pasien stabil dari krisis asma, perawat menyusun rehabilitasi, tindak lanjut, dan dukungan agar kekambuhan dapat dicegah. Tahap pencegahan yang paling sesuai adalah...",
    "options": [
      "Pencegahan tersier",
      "Pengkajian awal",
      "Stressor fokal",
      "Pencegahan sekunder",
      "Pencegahan primer"
    ],
    "correct": 0,
    "answerText": "Pencegahan tersier",
    "explanation": "Pencegahan tersier dilakukan setelah stabilisasi. Tujuannya mendukung pemulihan, mempertahankan hasil, dan mencegah kekambuhan melalui rehabilitasi serta tindak lanjut.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 278,
    "text": "Garis pertahanan normal dalam model Neuman menggambarkan...",
    "options": [
      "Hasil akhir setelah rehabilitasi",
      "Faktor dari luar diri pasien",
      "Kondisi stabil yang biasa menjadi pola dasar sistem klien",
      "Respons yang aktif setelah stressor menembus pertahanan",
      "Penyangga dinamis yang berubah cepat"
    ],
    "correct": 2,
    "answerText": "Kondisi stabil yang biasa menjadi pola dasar sistem klien",
    "explanation": "Garis pertahanan normal menggambarkan tingkat stabilitas atau pola kesejahteraan yang biasanya dimiliki klien. Garis ini menjadi acuan untuk mengenali perubahan akibat stressor.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 279,
    "text": "[Kasus] Sebelum musim panen, perawat mengadakan edukasi penggunaan alat pelindung dan mengatur jadwal istirahat untuk mengurangi paparan panas. Intervensi ini bertujuan memperkuat...",
    "options": [
      "Reconstitution",
      "Stressor interpersonal",
      "Struktur dasar klien",
      "Garis pertahanan fleksibel",
      "Garis resistensi"
    ],
    "correct": 3,
    "answerText": "Garis pertahanan fleksibel",
    "explanation": "Garis pertahanan fleksibel merupakan penyangga dinamis yang dapat diperkuat sebelum stressor menembus pertahanan normal. Edukasi dan pengurangan paparan merupakan contoh pencegahan primer.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 280,
    "text": "Garis resistensi akan berperan terutama ketika...",
    "options": [
      "Pasien baru memulai hubungan terapeutik",
      "Kondisi klien selalu stabil",
      "Belum ada stressor",
      "Perawat mengukur kepuasan kenyamanan",
      "Stressor menembus pertahanan dan sistem perlu menghadapi reaksi serta pemulihan"
    ],
    "correct": 4,
    "answerText": "Stressor menembus pertahanan dan sistem perlu menghadapi reaksi serta pemulihan",
    "explanation": "Garis resistensi diaktifkan ketika stressor menembus pertahanan. Garis ini membantu sistem menghadapi reaksi dan bergerak menuju pemulihan.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 281,
    "text": "[Kasus] Dalam pengkajian, perawat menilai aspek fisiologis, psikologis, sosiokultural, perkembangan, dan spiritual pasien. Hal ini sesuai dengan Neuman karena...",
    "options": [
      "Setiap variabel harus dinilai terpisah tanpa hubungan",
      "Kelima variabel merupakan jenis stressor",
      "Variabel hanya digunakan untuk evaluasi organisasi",
      "Klien dipandang sebagai keseluruhan dengan lima variabel yang saling terkait",
      "Model hanya mengkaji aspek biologis"
    ],
    "correct": 3,
    "answerText": "Klien dipandang sebagai keseluruhan dengan lima variabel yang saling terkait",
    "explanation": "Neuman memandang klien sebagai keseluruhan yang terdiri atas variabel fisiologis, psikologis, sosiokultural, perkembangan, dan spiritual. Pengkajian berupaya memahami bagaimana variabel tersebut berinteraksi.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 282,
    "text": "Apa makna reconstitution dalam teori Neuman?",
    "options": [
      "Kondisi ketika stressor pertama kali muncul",
      "Pengakhiran hubungan terapeutik",
      "Penilaian terhadap jurnal ilmiah",
      "Proses sistem kembali menuju stabilitas setelah mengalami reaksi terhadap stressor",
      "Pencegahan sebelum ada reaksi"
    ],
    "correct": 3,
    "answerText": "Proses sistem kembali menuju stabilitas setelah mengalami reaksi terhadap stressor",
    "explanation": "Reconstitution menggambarkan proses pemulihan menuju stabilitas setelah reaksi. Tingkat stabilitas setelah pemulihan dapat lebih tinggi, sama, atau lebih rendah daripada keadaan sebelumnya.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 283,
    "text": "[Kasus] Pasien mengalami nyeri, konflik dengan pasangan, dan kesulitan membayar transportasi kontrol. Klasifikasi stressor yang paling tepat secara berurutan adalah...",
    "options": [
      "Intrapersonal, interpersonal, dan ekstrapersonal",
      "Interpersonal, intrapersonal, dan residual",
      "Ekstrapersonal, fisiologis, dan interpersonal",
      "Intrapersonal, ekstrapersonal, dan interpersonal",
      "Fokal, kontekstual, dan residual"
    ],
    "correct": 0,
    "answerText": "Intrapersonal, interpersonal, dan ekstrapersonal",
    "explanation": "Nyeri berasal dari dalam diri, konflik pasangan muncul dalam hubungan, sedangkan biaya transportasi merupakan faktor dari luar. Pengelompokan ini membantu mengenali sumber masalah pada beberapa tingkat.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 284,
    "text": "Persepsi klien terhadap stressor penting dalam model Neuman karena...",
    "options": [
      "Makna dan dampak suatu stressor dapat berbeda pada setiap orang",
      "Semua orang mengalami stressor dengan respons sama",
      "Stressor hanya ditentukan oleh diagnosis medis",
      "Perawat harus menentukan makna tanpa bertanya",
      "Persepsi tidak berpengaruh terhadap reaksi"
    ],
    "correct": 0,
    "answerText": "Makna dan dampak suatu stressor dapat berbeda pada setiap orang",
    "explanation": "Stressor dapat bersifat aktual atau potensial, tetapi maknanya dipengaruhi persepsi klien. Kehilangan pekerjaan, misalnya, dapat dipandang sebagai ancaman atau peluang oleh orang yang berbeda.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 285,
    "text": "[Kasus] Seorang perawat mengalami kelelahan, konflik dengan rekan kerja, dan bekerja dalam rasio staf yang tidak seimbang. Klasifikasi stressor tersebut secara berurutan adalah...",
    "options": [
      "Fisiologis, psikologis, dan spiritual",
      "Fokal, kontekstual, dan residual",
      "Interpersonal, ekstrapersonal, dan intrapersonal",
      "Intrapersonal, interpersonal, dan ekstrapersonal",
      "Ekstrapersonal, intrapersonal, dan residual"
    ],
    "correct": 3,
    "answerText": "Intrapersonal, interpersonal, dan ekstrapersonal",
    "explanation": "Buku memberi contoh burnout perawat: kelelahan sebagai stressor intrapersonal, konflik tim sebagai interpersonal, dan rasio staf sebagai ekstrapersonal. Intervensi individual saja tidak cukup bila sumber utama ada pada organisasi.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 286,
    "text": "Mengapa model Neuman menekankan pencegahan?",
    "options": [
      "Karena tindakan hanya dilakukan setelah komplikasi",
      "Karena perawatan tidak memerlukan evaluasi",
      "Karena semua stressor dapat dihilangkan",
      "Karena stabilitas tidak dipengaruhi sumber daya",
      "Karena perawat dapat bertindak sebelum reaksi terjadi, saat gejala muncul, dan setelah stabilisasi"
    ],
    "correct": 4,
    "answerText": "Karena perawat dapat bertindak sebelum reaksi terjadi, saat gejala muncul, dan setelah stabilisasi",
    "explanation": "Model Neuman menyediakan tiga tingkat pencegahan sesuai kondisi sistem. Perawat dapat memperkuat pertahanan sebelum reaksi, menangani gejala, dan mendukung pemulihan setelah stabilisasi.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 287,
    "text": "[Kasus] Pasien mengalami gejala infeksi dan segera mendapat skrining serta penanganan akut untuk membatasi dampak. Tindakan ini paling tepat termasuk...",
    "options": [
      "Penguatan garis fleksibel sebelum paparan",
      "Pencegahan tersier",
      "Pencegahan sekunder",
      "Promosi kesehatan umum",
      "Pencegahan primer"
    ],
    "correct": 2,
    "answerText": "Pencegahan sekunder",
    "explanation": "Pencegahan sekunder dilakukan setelah reaksi muncul, termasuk skrining dan penanganan akut. Tujuannya mengurangi kerusakan dan memperkuat garis resistensi.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 288,
    "text": "Hubungan garis pertahanan fleksibel dan garis pertahanan normal yang paling tepat adalah...",
    "options": [
      "Garis fleksibel menjadi penyangga dinamis di luar kondisi normal dan membantu melindunginya",
      "Keduanya merupakan jenis stressor",
      "Keduanya menunjukkan tahap hubungan terapeutik",
      "Garis normal hanya aktif setelah pertahanan ditembus",
      "Garis fleksibel menggantikan struktur dasar klien"
    ],
    "correct": 0,
    "answerText": "Garis fleksibel menjadi penyangga dinamis di luar kondisi normal dan membantu melindunginya",
    "explanation": "Garis pertahanan fleksibel berfungsi sebagai penyangga dinamis yang membantu melindungi garis pertahanan normal. Perubahan gaya hidup, edukasi, dan sumber daya dapat memperkuat penyangga tersebut.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 289,
    "text": "[Kasus] Sebuah keluarga memiliki satu anggota yang sedang mengalami komplikasi diabetes, anggota lain berisiko tinggi, dan satu anggota baru pulih dari krisis kesehatan. Penerapan tingkat pencegahan yang paling tepat adalah...",
    "options": [
      "Menggunakan satu tingkat pencegahan untuk semua orang",
      "Sekunder untuk anggota yang bereaksi, primer bagi anggota berisiko, dan tersier bagi anggota yang pulih",
      "Tersier untuk seluruh keluarga tanpa penilaian",
      "Primer untuk semua anggota tanpa melihat kondisi",
      "Sekunder untuk semua anggota karena keluarga memiliki risiko"
    ],
    "correct": 1,
    "answerText": "Sekunder untuk anggota yang bereaksi, primer bagi anggota berisiko, dan tersier bagi anggota yang pulih",
    "explanation": "Buku menjelaskan tiga tingkat pencegahan dapat berjalan berdekatan dalam satu keluarga. Status masing-masing anggota menentukan apakah tindakan berfokus pada pencegahan awal, penanganan reaksi, atau pemulihan.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 290,
    "text": "Pengkajian Neuman sebaiknya dilakukan bersama klien karena...",
    "options": [
      "Tujuan pengkajian adalah menghindari dokumentasi",
      "Perawat tidak perlu melakukan penilaian",
      "Perawat perlu memahami persepsi klien dan tidak menentukan stressor hanya dari sudut pandang profesional",
      "Stressor hanya dapat diklasifikasikan oleh keluarga",
      "Klien selalu lebih mengetahui seluruh aspek klinis"
    ],
    "correct": 2,
    "answerText": "Perawat perlu memahami persepsi klien dan tidak menentukan stressor hanya dari sudut pandang profesional",
    "explanation": "Pengkajian mencakup lima variabel, stressor, persepsi, pertahanan, reaksi, dan sumber daya. Melibatkan klien mengurangi asumsi dan membantu menemukan masalah yang benar-benar bermakna.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 291,
    "text": "[Kasus] Pasien mengalami reaksi setelah beberapa stressor menembus pertahanannya. Tingkat reaksi dipengaruhi oleh...",
    "options": [
      "Intensitas dan jumlah stressor, waktu, kondisi pertahanan, serta sumber daya",
      "Diagnosis awal tanpa melihat konteks",
      "Jumlah perawat saja",
      "Usia pasien sebagai satu-satunya faktor",
      "Jenis ruangan tempat pasien dirawat"
    ],
    "correct": 0,
    "answerText": "Intensitas dan jumlah stressor, waktu, kondisi pertahanan, serta sumber daya",
    "explanation": "Reaksi dipengaruhi lebih dari satu faktor. Intensitas, jumlah dan durasi stressor, pertahanan, serta sumber daya membantu menjelaskan mengapa respons pasien berbeda.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 292,
    "text": "Apa yang menjadi fokus intervensi ketika sumber utama stressor berada pada organisasi kerja?",
    "options": [
      "Menganggap masalah tidak dapat diubah",
      "Perbaikan sistem dan kondisi organisasi, bukan hanya pelatihan individu",
      "Memberikan konseling individual saja",
      "Mengabaikan rasio staf",
      "Meminta pekerja mengubah sikap tanpa dukungan"
    ],
    "correct": 1,
    "answerText": "Perbaikan sistem dan kondisi organisasi, bukan hanya pelatihan individu",
    "explanation": "Buku mencontohkan burnout perawat yang dipengaruhi rasio staf. Bila penyebab berada pada organisasi, intervensi individual saja tidak cukup; perubahan pada beban kerja dan sistem perlu dipertimbangkan.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 293,
    "text": "[Kasus] Perawat melakukan kunjungan tindak lanjut dan menghubungkan pasien dengan kelompok dukungan setelah fase akut berakhir. Tindakan ini berfungsi untuk...",
    "options": [
      "Menghapus seluruh stressor interpersonal",
      "Mengidentifikasi gejala awal sebelum reaksi",
      "Mempertahankan hasil pemulihan dan mencegah kekambuhan",
      "Mengganti struktur dasar klien",
      "Mengurangi paparan sebelum stressor terjadi"
    ],
    "correct": 2,
    "answerText": "Mempertahankan hasil pemulihan dan mencegah kekambuhan",
    "explanation": "Tindak lanjut dan dukungan kelompok termasuk pencegahan tersier. Fokusnya menjaga pemulihan, mempertahankan stabilitas, dan mengurangi kemungkinan kekambuhan.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 294,
    "text": "Perbedaan pencegahan primer dan sekunder yang paling tepat adalah...",
    "options": [
      "Primer dan sekunder selalu dilakukan pada waktu sama",
      "Primer dilakukan sebelum reaksi muncul, sedangkan sekunder setelah reaksi atau gejala muncul",
      "Primer setelah stabilisasi, sekunder sebelum paparan",
      "Primer hanya untuk pasien rawat inap",
      "Sekunder hanya berupa edukasi umum"
    ],
    "correct": 1,
    "answerText": "Primer dilakukan sebelum reaksi muncul, sedangkan sekunder setelah reaksi atau gejala muncul",
    "explanation": "Pencegahan primer mengurangi paparan dan memperkuat pertahanan sebelum reaksi. Pencegahan sekunder mendeteksi serta menangani reaksi yang sudah terjadi.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 295,
    "text": "[Kasus] Pekerja pertanian menghadapi paparan pestisida, cuaca ekstrem, utang, dan akses layanan yang jauh. Mengapa model Neuman cocok digunakan?",
    "options": [
      "Model hanya berlaku pada pelayanan kesehatan jiwa",
      "Model tidak mempertimbangkan faktor ekonomi",
      "Model dapat memetakan stressor dari beberapa tingkat dan menghubungkannya dengan pencegahan",
      "Model hanya mengkaji satu gejala fisik",
      "Semua faktor dapat dimasukkan sebagai stressor intrapersonal"
    ],
    "correct": 2,
    "answerText": "Model dapat memetakan stressor dari beberapa tingkat dan menghubungkannya dengan pencegahan",
    "explanation": "Neuman dapat diterapkan pada komunitas dan agronursing. Model membantu membedakan stressor, menilai pertahanan, dan merancang intervensi primer, sekunder, atau tersier.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 296,
    "text": "Struktur dasar klien dalam model Neuman paling tepat dipahami sebagai...",
    "options": [
      "Hasil akhir dari semua intervensi",
      "Kumpulan stressor dari luar",
      "Fase hubungan antara perawat dan pasien",
      "Daftar tindakan pencegahan sekunder",
      "Faktor kelangsungan hidup dan karakteristik dasar yang dilindungi oleh lapisan pertahanan"
    ],
    "correct": 4,
    "answerText": "Faktor kelangsungan hidup dan karakteristik dasar yang dilindungi oleh lapisan pertahanan",
    "explanation": "Struktur dasar mencakup faktor kelangsungan hidup dan karakteristik klien. Lapisan pertahanan melindungi struktur tersebut dari pengaruh stressor.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 297,
    "text": "[Kasus] Setelah menghadapi stressor berat, seorang pasien kembali stabil tetapi dengan kebutuhan dukungan yang berbeda dari sebelumnya. Pemahaman Neuman yang paling tepat adalah...",
    "options": [
      "Evaluasi tidak dibutuhkan setelah stabilisasi",
      "Reconstitution dapat menghasilkan tingkat stabilitas yang berbeda dari kondisi awal",
      "Pemulihan berarti semua stressor telah hilang",
      "Stabilitas harus selalu kembali persis sama",
      "Tingkat stabilitas tidak dapat berubah"
    ],
    "correct": 1,
    "answerText": "Reconstitution dapat menghasilkan tingkat stabilitas yang berbeda dari kondisi awal",
    "explanation": "Reconstitution tidak selalu berarti kembali ke kondisi semula. Sistem dapat mencapai stabilitas yang lebih tinggi, sama, atau lebih rendah tergantung respons dan sumber daya.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 298,
    "text": "Salah satu keterbatasan model Neuman yang disebutkan dalam buku adalah...",
    "options": [
      "Banyaknya konsep dapat tumpang tindih sehingga perawat perlu fokus pada stressor yang paling bermakna",
      "Model tidak memiliki konsep pencegahan",
      "Model tidak dapat digunakan pada komunitas",
      "Model mengabaikan faktor psikologis",
      "Model hanya menilai hasil laboratorium"
    ],
    "correct": 0,
    "answerText": "Banyaknya konsep dapat tumpang tindih sehingga perawat perlu fokus pada stressor yang paling bermakna",
    "explanation": "Model Neuman bersifat integratif dan memuat beberapa konsep. Karena itu, pengkajian perlu terarah agar tidak menjadi terlalu luas atau tumpang tindih.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 299,
    "text": "[Kasus] Seorang pasien memiliki kecemasan, dukungan keluarga yang terbatas, dan biaya pengobatan tinggi. Perawat menyusun rencana bersama pasien untuk menangani faktor yang paling mengancam stabilitas. Langkah pertama yang paling sesuai adalah...",
    "options": [
      "Menunggu sampai terjadi komplikasi",
      "Mengidentifikasi dan memprioritaskan stressor serta sumber daya klien",
      "Mengabaikan persepsi pasien",
      "Menyimpulkan semua masalah berasal dari diagnosis",
      "Langsung memberi intervensi yang sama untuk semua pasien"
    ],
    "correct": 1,
    "answerText": "Mengidentifikasi dan memprioritaskan stressor serta sumber daya klien",
    "explanation": "Neuman mengarahkan pengkajian pada stressor, persepsi klien, pertahanan, reaksi, dan sumber daya. Prioritas harus didasarkan pada faktor yang paling bermakna dan dapat memengaruhi stabilitas.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 300,
    "text": "Hubungan antara stressor dan reaksi sistem pada model Neuman paling tepat dijelaskan sebagai...",
    "options": [
      "Stressor selalu menghasilkan reaksi yang sama",
      "Reaksi hanya ditentukan oleh satu stressor",
      "Garis pertahanan tidak berpengaruh",
      "Stressor hanya terjadi setelah pasien pulih",
      "Reaksi terjadi ketika stressor menembus lapisan pertahanan, dengan dampak yang dipengaruhi kekuatan pertahanan dan sumber daya"
    ],
    "correct": 4,
    "answerText": "Reaksi terjadi ketika stressor menembus lapisan pertahanan, dengan dampak yang dipengaruhi kekuatan pertahanan dan sumber daya",
    "explanation": "Model melihat pertahanan sebagai pelindung sistem. Ketika stressor menembus pertahanan, timbul reaksi yang derajatnya dipengaruhi intensitas, jumlah, durasi, dan sumber daya.",
    "chapter": "BAB 10",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 301,
    "text": "[Kasus] Pasien pascaoperasi mengalami nyeri pada luka. Setelah posisi diubah dan manajemen nyeri diberikan, kebutuhan nyeri spesifiknya berkurang. Bentuk kenyamanan menurut Kolcaba yang paling tepat adalah...",
    "options": [
      "Relief",
      "Interdependensi",
      "Ease",
      "Reconstitution",
      "Transcendence"
    ],
    "correct": 0,
    "answerText": "Relief",
    "explanation": "Relief adalah terpenuhinya kebutuhan kenyamanan yang spesifik, misalnya nyeri berkurang. Bentuk ini berbeda dari ease yang berarti ketenangan atau transcendence yang berkaitan dengan kemampuan melampaui kesulitan.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 302,
    "text": "Comfort Theory Kolcaba termasuk dalam tingkatan teori...",
    "options": [
      "Middle-range theory",
      "Practice theory",
      "Metaparadigma",
      "Falsafah disiplin",
      "Grand theory"
    ],
    "correct": 0,
    "answerText": "Middle-range theory",
    "explanation": "Comfort Theory merupakan teori rentang menengah. Cakupannya cukup luas untuk berbagai layanan, tetapi konsepnya cukup konkret untuk dinilai dan diukur.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 303,
    "text": "[Kasus] Pasien merasa lebih tenang setelah perawat menjelaskan prosedur, menjawab kekhawatiran, dan memberi waktu untuk bertanya. Bentuk kenyamanan yang paling menggambarkan keadaan ini adalah...",
    "options": [
      "Stimulus fokal",
      "Relief",
      "Transcendence",
      "Ease",
      "Kompensasi parsial"
    ],
    "correct": 3,
    "answerText": "Ease",
    "explanation": "Ease menggambarkan ketenangan atau kepuasan. Penjelasan dan komunikasi yang mendukung dapat membantu pasien merasa lebih tenang meskipun masalah klinis belum seluruhnya selesai.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 304,
    "text": "Transcendence dalam teori Kolcaba paling tepat berarti...",
    "options": [
      "Keadaan tenang atau puas",
      "Kemampuan melakukan seluruh perawatan diri",
      "Terpenuhinya kebutuhan spesifik seperti nyeri berkurang",
      "Kembalinya sistem ke stabilitas normal",
      "Kemampuan melampaui kesulitan ketika masalah tidak dapat sepenuhnya dihilangkan"
    ],
    "correct": 4,
    "answerText": "Kemampuan melampaui kesulitan ketika masalah tidak dapat sepenuhnya dihilangkan",
    "explanation": "Transcendence bukan berarti masalah hilang. Konsep ini menggambarkan kemampuan pasien menemukan makna, harapan, dan kekuatan untuk menghadapi keadaan sulit.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 305,
    "text": "[Kasus] Pasien paliatif masih mengalami nyeri yang tidak dapat dihilangkan sepenuhnya, tetapi ia merasa bermakna setelah dapat bertemu keluarga dan menyampaikan pesan penting. Bentuk kenyamanan yang paling tepat adalah...",
    "options": [
      "Kebutuhan universal",
      "Relief",
      "Garis pertahanan fleksibel",
      "Transcendence",
      "Ease"
    ],
    "correct": 3,
    "answerText": "Transcendence",
    "explanation": "Pada kondisi paliatif, transcendence menjadi penting karena perawat mungkin tidak dapat menghilangkan penyakit. Perawat dapat membantu pasien mempertahankan makna, hubungan, pilihan, dan martabat.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 306,
    "text": "Empat konteks kenyamanan menurut Kolcaba adalah...",
    "options": [
      "Intrapersonal, interpersonal, ekstrapersonal, dan residual",
      "Primer, sekunder, tersier, dan rehabilitatif",
      "Manusia, kesehatan, lingkungan, dan keperawatan",
      "Fisiologis, perkembangan, peran, dan interdependensi",
      "Fisik, psikospiritual, sosiokultural, dan lingkungan"
    ],
    "correct": 4,
    "answerText": "Fisik, psikospiritual, sosiokultural, dan lingkungan",
    "explanation": "Kolcaba mengorganisasi kenyamanan dalam tiga bentuk dan empat konteks. Konteksnya mencakup fisik, psikospiritual, sosiokultural, dan lingkungan.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 307,
    "text": "[Kasus] Pasien takut karena belum memahami hasil pemeriksaan dan merasa kehilangan harapan. Aspek kenyamanan yang paling perlu dikaji adalah...",
    "options": [
      "Konteks fisik",
      "Konteks psikospiritual",
      "Kebutuhan eliminasi",
      "Konteks sosiokultural saja",
      "Konteks lingkungan"
    ],
    "correct": 1,
    "answerText": "Konteks psikospiritual",
    "explanation": "Konteks psikospiritual berhubungan dengan pengalaman batin, makna, harapan, dan keyakinan. Perawat perlu memahami ketidaknyamanan ini melalui dialog, bukan hanya skor gejala.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 308,
    "text": "Tindakan teknis dalam intervensi kenyamanan terutama ditujukan untuk...",
    "options": [
      "Menggunakan musik atau doa sesuai pilihan saja",
      "Mengubah struktur kebijakan organisasi",
      "Mengatasi kebutuhan fisik yang belum terpenuhi",
      "Menetapkan fase hubungan terapeutik",
      "Memberi informasi dan dukungan keputusan saja"
    ],
    "correct": 2,
    "answerText": "Mengatasi kebutuhan fisik yang belum terpenuhi",
    "explanation": "Kolcaba membedakan intervensi teknis, coaching, dan comfort food for the soul. Tindakan teknis biasanya mengatasi kebutuhan fisik seperti posisi, nyeri, dan suhu.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 309,
    "text": "[Kasus] Perawat menjelaskan cara mengelola gejala, memberikan harapan realistis, dan menyusun rencana bersama pasien. Bentuk intervensi kenyamanan tersebut termasuk...",
    "options": [
      "Pengkajian stimulus residual",
      "Comfort food for the soul",
      "Coaching",
      "Pencegahan primer",
      "Tindakan teknis"
    ],
    "correct": 2,
    "answerText": "Coaching",
    "explanation": "Coaching memberi informasi, dukungan, harapan, serta rencana. Tujuannya membantu pasien memahami situasi dan berpartisipasi dalam pengelolaan kesehatannya.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 310,
    "text": "Comfort food for the soul dalam pembahasan Kolcaba dapat berupa...",
    "options": [
      "Pengaturan staf dan jadwal dinas",
      "Penentuan diagnosis medis",
      "Tindakan invasif yang tidak dijelaskan",
      "Sentuhan, musik, doa, humor, atau kehadiran sesuai preferensi pasien",
      "Pemberian obat tanpa pengkajian"
    ],
    "correct": 3,
    "answerText": "Sentuhan, musik, doa, humor, atau kehadiran sesuai preferensi pasien",
    "explanation": "Istilah ini merujuk pada tindakan yang memberi dukungan emosional atau spiritual, misalnya musik, doa, humor, atau kehadiran. Tindakan harus disesuaikan dengan pilihan dan keyakinan pasien.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 311,
    "text": "[Kasus] Dua pasien memiliki skor nyeri sama. Pasien pertama cemas karena takut operasi, sedangkan pasien kedua khawatir tidak dapat bekerja. Mengapa perawat perlu mendengarkan narasi masing-masing?",
    "options": [
      "Kenyamanan hanya ditentukan oleh kondisi fisik",
      "Narasi tidak dapat digunakan dalam pengkajian",
      "Semua pasien dengan skor sama memiliki kebutuhan sama",
      "Skor nyeri tidak pernah berguna",
      "Karena makna ketidaknyamanan dipengaruhi konteks hidup, nilai, dan pengalaman pasien"
    ],
    "correct": 4,
    "answerText": "Karena makna ketidaknyamanan dipengaruhi konteks hidup, nilai, dan pengalaman pasien",
    "explanation": "Skala gejala membantu pemantauan, tetapi narasi menjelaskan makna ketidaknyamanan. Konteks dan pengalaman pasien menentukan intervensi yang lebih sesuai.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 312,
    "text": "Kenyamanan fisik terutama berkaitan dengan...",
    "options": [
      "Kebutuhan tubuh seperti nyeri, relaksasi, fungsi fisiologis, dan posisi",
      "Kondisi kebijakan organisasi",
      "Fase hubungan perawat dan pasien",
      "Makna hidup dan harapan",
      "Dukungan sosial dan stigma"
    ],
    "correct": 0,
    "answerText": "Kebutuhan tubuh seperti nyeri, relaksasi, fungsi fisiologis, dan posisi",
    "explanation": "Konteks fisik berkaitan dengan keadaan tubuh dan kebutuhan fisiologis. Intervensi dapat berupa manajemen nyeri, posisi, suhu, dan tindakan teknis lain sesuai kondisi.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 313,
    "text": "[Kasus] Pasien merasa tidak nyaman karena ruang rawat terlalu bising, panas, dan kurang menjaga privasi. Konteks kenyamanan yang paling langsung adalah...",
    "options": [
      "Psikospiritual",
      "Sosiokultural",
      "Perkembangan",
      "Fisik",
      "Lingkungan"
    ],
    "correct": 4,
    "answerText": "Lingkungan",
    "explanation": "Konteks lingkungan meliputi kondisi ruang, kebisingan, suhu, pencahayaan, dan privasi. Pengelolaan lingkungan dapat meningkatkan kenyamanan dan keterlibatan pasien.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 314,
    "text": "Kenyamanan sosiokultural paling tepat dicontohkan oleh...",
    "options": [
      "Berfungsinya mekanisme koping fisiologis",
      "Perasaan menerima makna penyakit",
      "Berkurangnya nyeri luka",
      "Rasa aman karena bahasa pelayanan dipahami dan keluarga yang diinginkan pasien dapat terlibat",
      "Suhu ruangan sesuai"
    ],
    "correct": 3,
    "answerText": "Rasa aman karena bahasa pelayanan dipahami dan keluarga yang diinginkan pasien dapat terlibat",
    "explanation": "Konteks sosiokultural berkaitan dengan hubungan, budaya, bahasa, dan dukungan sosial. Akses, stigma, dan kesesuaian cara pelayanan dapat memengaruhi kenyamanan.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 315,
    "text": "[Kasus] Pasien ingin melakukan praktik spiritual tertentu sebelum tindakan, dan praktik tersebut tidak mengganggu keselamatan. Respons perawat paling tepat adalah...",
    "options": [
      "Mengabaikan permintaan karena tidak bersifat medis",
      "Menunda seluruh perawatan tanpa batas",
      "Melarang semua praktik spiritual di ruang rawat",
      "Mengakomodasi sesuai preferensi serta menjelaskan batas waktu dan keselamatan tindakan",
      "Memaksakan praktik yang dianggap baik oleh perawat"
    ],
    "correct": 3,
    "answerText": "Mengakomodasi sesuai preferensi serta menjelaskan batas waktu dan keselamatan tindakan",
    "explanation": "Dukungan spiritual dapat menjadi bagian intervensi kenyamanan jika sesuai pilihan pasien dan tidak mengganggu keselamatan. Perawat perlu menggabungkan kebutuhan pasien dengan pertimbangan klinis.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 316,
    "text": "Hubungan peningkatan kenyamanan dengan perilaku pencarian kesehatan menurut Kolcaba adalah...",
    "options": [
      "Kenyamanan dapat memperkuat keterlibatan pasien dalam tindakan yang mendukung kesehatan",
      "Kenyamanan hanya hasil akhir setelah pasien sembuh",
      "Kenyamanan menggantikan semua kebutuhan klinis",
      "Kenyamanan tidak berkaitan dengan perilaku",
      "Kenyamanan membuat pasien selalu pasif"
    ],
    "correct": 0,
    "answerText": "Kenyamanan dapat memperkuat keterlibatan pasien dalam tindakan yang mendukung kesehatan",
    "explanation": "Kolcaba menjelaskan bahwa peningkatan kenyamanan dapat mendorong perilaku pencarian kesehatan, baik internal seperti penyembuhan dan fungsi maupun eksternal seperti aktivitas kesehatan.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 317,
    "text": "[Kasus] Pasien tampak tenang setelah mendapat sedasi dalam dosis tinggi, tetapi menjadi sulit berkomunikasi dan tidak dapat ikut mengambil keputusan. Mengapa tindakan tersebut tidak otomatis berarti kenyamanan telah tercapai?",
    "options": [
      "Kenyamanan selalu identik dengan tidur",
      "Sedasi tidak pernah menjadi tindakan klinis",
      "Skor tenang lebih penting daripada fungsi",
      "Pasien tidak perlu berpartisipasi dalam keputusan",
      "Kenyamanan tidak boleh mengalahkan keselamatan dan otonomi pasien"
    ],
    "correct": 4,
    "answerText": "Kenyamanan tidak boleh mengalahkan keselamatan dan otonomi pasien",
    "explanation": "Buku mengingatkan kenyamanan bukan tujuan yang boleh mengalahkan keselamatan atau otonomi. Intervensi dinilai berdasarkan manfaat, risiko, dan pilihan pasien, bukan sekadar membuat pasien tampak tenang.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 318,
    "text": "[Kasus] Perawat mengukur skor kenyamanan sebelum dan sesudah tindakan, lalu mewawancarai pasien tentang perubahan yang dirasakan. Kombinasi ini paling tepat karena...",
    "options": [
      "Keduanya harus menghasilkan nilai yang sama",
      "Instrumen memantau perubahan, sedangkan percakapan menjelaskan makna pengalaman",
      "Wawancara menggantikan semua pengukuran",
      "Instrumen selalu lebih akurat daripada narasi",
      "Pengukuran tidak boleh dilakukan pada teori Kolcaba"
    ],
    "correct": 1,
    "answerText": "Instrumen memantau perubahan, sedangkan percakapan menjelaskan makna pengalaman",
    "explanation": "Kolcaba memungkinkan penggunaan instrumen umum atau khusus, tetapi pengukuran tidak menggantikan dialog. Skor membantu memantau perubahan, sementara percakapan memberi konteks.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 319,
    "text": "Apa hubungan kebutuhan kenyamanan dengan intervensi dalam teori Kolcaba?",
    "options": [
      "Intervensi dipilih sebelum mengetahui kebutuhan",
      "Kebutuhan hanya dapat ditentukan dari skala",
      "Perawat mengidentifikasi kebutuhan yang belum terpenuhi lalu memilih intervensi sesuai kebutuhan dan risiko",
      "Semua pasien menerima tindakan yang sama",
      "Intervensi harus selalu berupa tindakan teknis"
    ],
    "correct": 2,
    "answerText": "Perawat mengidentifikasi kebutuhan yang belum terpenuhi lalu memilih intervensi sesuai kebutuhan dan risiko",
    "explanation": "Pengkajian dimulai dengan mengenali ketidaknyamanan yang paling bermakna. Intervensi dipilih sesuai konteks, risiko, dan preferensi, kemudian efeknya dievaluasi.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 320,
    "text": "[Kasus] Pasien kanker meminta ruang konsultasi yang lebih privat karena khawatir informasi penyakitnya terdengar oleh pengunjung. Intervensi ini terutama meningkatkan kenyamanan pada konteks...",
    "options": [
      "Fisik saja",
      "Sosiokultural dan lingkungan",
      "Fisiologis saja",
      "Perkembangan saja",
      "Psikospiritual saja"
    ],
    "correct": 1,
    "answerText": "Sosiokultural dan lingkungan",
    "explanation": "Privasi memiliki unsur lingkungan fisik sekaligus hubungan sosial. Ruang dan cara pelayanan yang menghormati privasi dapat meningkatkan rasa aman dan keterlibatan pasien.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 321,
    "text": "Integritas institusi dalam Comfort Theory berarti...",
    "options": [
      "Rumah sakit mengutamakan kepuasan dibanding keselamatan",
      "Organisasi mempertahankan praktik yang bermutu, etis, dan berkelanjutan",
      "Seluruh tindakan harus diserahkan pada keluarga",
      "Pasien harus selalu merasa nyaman tanpa batas risiko",
      "Perawat harus menghindari evaluasi"
    ],
    "correct": 1,
    "answerText": "Organisasi mempertahankan praktik yang bermutu, etis, dan berkelanjutan",
    "explanation": "Kenyamanan pasien berkaitan dengan kebijakan, sumber daya, dan lingkungan kerja. Integritas institusi menunjukkan organisasi juga perlu mendukung praktik yang bermutu dan etis.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 322,
    "text": "[Kasus] Di puskesmas, pasien merasa tidak nyaman karena bahasa petugas sulit dipahami dan jadwal layanan berbenturan dengan jam kerja. Perbaikan yang paling sesuai teori Kolcaba adalah...",
    "options": [
      "Menyesuaikan komunikasi dan akses layanan dengan kebutuhan sosial pasien",
      "Mengganti jadwal secara sepihak",
      "Memberikan obat penenang agar pasien tenang",
      "Meminta pasien datang pada jam yang sama tanpa penjelasan",
      "Mengabaikan hambatan karena pasien tidak sakit berat"
    ],
    "correct": 0,
    "answerText": "Menyesuaikan komunikasi dan akses layanan dengan kebutuhan sosial pasien",
    "explanation": "Kenyamanan komunitas dapat dipengaruhi bahasa, stigma, akses, dan jadwal. Perbaikan layanan yang menghormati privasi serta rutinitas pasien dapat meningkatkan keterlibatan.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 323,
    "text": "Relief dan ease berbeda karena...",
    "options": [
      "Relief adalah kemampuan melampaui masalah, ease adalah penurunan nyeri",
      "Relief berkaitan dengan organisasi, ease dengan lingkungan",
      "Relief terjadi pada pasien kronis saja, ease pada pasien akut",
      "Relief adalah terpenuhinya kebutuhan spesifik, sedangkan ease adalah keadaan tenang atau puas",
      "Keduanya tidak memiliki perbedaan makna"
    ],
    "correct": 3,
    "answerText": "Relief adalah terpenuhinya kebutuhan spesifik, sedangkan ease adalah keadaan tenang atau puas",
    "explanation": "Tiga bentuk kenyamanan memiliki makna berbeda. Relief terkait pemenuhan kebutuhan spesifik, ease terkait ketenangan, dan transcendence terkait kemampuan melampaui kesulitan.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 324,
    "text": "[Kasus] Pasien tidak dapat menghilangkan kecemasan sepenuhnya, tetapi belajar menghadapinya melalui informasi, dukungan keluarga, dan strategi bermakna. Bentuk kenyamanan yang berkembang dapat berupa...",
    "options": [
      "Ease",
      "Transcendence",
      "Pencegahan sekunder",
      "Kebutuhan universal",
      "Relief"
    ],
    "correct": 1,
    "answerText": "Transcendence",
    "explanation": "Transcendence menggambarkan kemampuan menghadapi atau melampaui kesulitan yang tidak dapat sepenuhnya dihilangkan. Dukungan dan makna membantu pasien tetap memiliki kekuatan dalam situasi sulit.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 325,
    "text": "Mengapa kenyamanan perawat juga perlu diperhatikan dalam organisasi?",
    "options": [
      "Organisasi tidak berkaitan dengan praktik etis",
      "Kenyamanan perawat lebih penting daripada pasien",
      "Perawat tidak memiliki kebutuhan dukungan",
      "Kondisi kerja tidak memengaruhi mutu layanan",
      "Lingkungan kerja yang tidak aman atau tidak mendukung menyulitkan perawat memberi perawatan penuh perhatian"
    ],
    "correct": 4,
    "answerText": "Lingkungan kerja yang tidak aman atau tidak mendukung menyulitkan perawat memberi perawatan penuh perhatian",
    "explanation": "Buku menegaskan lingkungan kerja dan sumber daya memengaruhi kemampuan perawat memberi perawatan penuh perhatian. Organisasi perlu membangun dukungan serta budaya yang manusiawi.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 326,
    "text": "[Kasus] Pasien mengeluh tidak nyaman pada posisi tidur karena nyeri punggung. Perawat mengatur posisi dan mengevaluasi respons setelah tindakan. Bentuk intervensi yang paling tepat adalah...",
    "options": [
      "Comfort food for the soul saja",
      "Coaching untuk keputusan jangka panjang saja",
      "Tindakan teknis untuk memenuhi kebutuhan fisik",
      "Intervensi pada fase resolusi",
      "Pencegahan tersier"
    ],
    "correct": 2,
    "answerText": "Tindakan teknis untuk memenuhi kebutuhan fisik",
    "explanation": "Perubahan posisi merupakan tindakan teknis yang mengatasi ketidaknyamanan fisik. Perawat kemudian menilai efeknya agar intervensi benar-benar sesuai kebutuhan pasien.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 327,
    "text": "[Kasus] Perawat menawarkan musik kepada pasien, tetapi pasien menolak karena musik membuatnya tidak nyaman. Respons yang tepat adalah...",
    "options": [
      "Memaksakan musik karena termasuk intervensi kenyamanan",
      "Menganggap pasien tidak kooperatif",
      "Menghormati penolakan dan memilih bentuk dukungan lain yang sesuai preferensi",
      "Mengabaikan kebutuhan kenyamanan",
      "Menyatakan bahwa semua pasien menyukai musik"
    ],
    "correct": 2,
    "answerText": "Menghormati penolakan dan memilih bentuk dukungan lain yang sesuai preferensi",
    "explanation": "Comfort food for the soul hanya sesuai jika selaras dengan pilihan pasien. Tindakan yang dimaksudkan memberi kenyamanan dapat menjadi gangguan bila dipaksakan.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 328,
    "text": "Mengapa kenyamanan dapat menjadi hasil penting dalam keperawatan, bukan sekadar hasil tambahan?",
    "options": [
      "Karena pasien yang nyaman pasti sembuh",
      "Karena kenyamanan tidak memerlukan intervensi",
      "Karena kenyamanan dapat meningkatkan keterlibatan, kemampuan menghadapi kondisi, dan perilaku pencarian kesehatan",
      "Karena kenyamanan menggantikan seluruh outcome klinis",
      "Karena kenyamanan hanya dapat dinilai setelah pulang"
    ],
    "correct": 2,
    "answerText": "Karena kenyamanan dapat meningkatkan keterlibatan, kemampuan menghadapi kondisi, dan perilaku pencarian kesehatan",
    "explanation": "Kolcaba menempatkan kenyamanan sebagai kebutuhan dan hasil yang penting. Peningkatannya dapat mendukung partisipasi pasien dan aktivitas kesehatan, meskipun bukan jaminan kesembuhan.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 329,
    "text": "[Kasus] Pasien merasa nyeri berkurang tetapi masih khawatir karena tidak mengetahui rencana perawatan setelah pulang. Evaluasi Kolcaba yang paling tepat adalah...",
    "options": [
      "Relief fisik meningkat, tetapi kebutuhan kenyamanan psikospiritual atau informasi masih perlu ditangani",
      "Seluruh kebutuhan sudah terpenuhi karena nyeri menurun",
      "Kenyamanan hanya berkaitan dengan nyeri",
      "Pasien tidak lagi membutuhkan edukasi",
      "Rencana pulang tidak berhubungan dengan kenyamanan"
    ],
    "correct": 0,
    "answerText": "Relief fisik meningkat, tetapi kebutuhan kenyamanan psikospiritual atau informasi masih perlu ditangani",
    "explanation": "Kenyamanan memiliki beberapa bentuk dan konteks. Perbaikan nyeri belum tentu menyelesaikan kebutuhan informasi dan rasa aman, sehingga pengkajian dan intervensi perlu berlanjut.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 330,
    "text": "Struktur tiga bentuk dan empat konteks dalam Comfort Theory terutama membantu perawat...",
    "options": [
      "Menggantikan komunikasi dengan skor",
      "Memetakan kebutuhan kenyamanan secara sistematis untuk pengkajian dan intervensi",
      "Menyusun urutan fase hubungan terapeutik",
      "Menetapkan sistem kompensasi perawatan diri",
      "Menentukan diagnosis medis"
    ],
    "correct": 1,
    "answerText": "Memetakan kebutuhan kenyamanan secara sistematis untuk pengkajian dan intervensi",
    "explanation": "Kombinasi tiga bentuk dan empat konteks membentuk taksonomi kenyamanan. Struktur ini membantu perawat mengenali kebutuhan dan merencanakan tindakan yang lebih terarah.",
    "chapter": "BAB 11",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 331,
    "text": "[Kasus] Seorang dewasa dengan hipertensi mengatakan ingin mulai berjalan kaki, tetapi belum yakin manfaatnya karena merasa tidak ada keluhan. Menurut Health Promotion Model Pender, respons perawat yang paling tepat untuk memperkuat motivasi adalah...",
    "options": [
      "Menetapkan target latihan berat tanpa menilai kesiapan",
      "Memusatkan pembicaraan hanya pada larangan makanan",
      "Menakut-nakuti pasien dengan kemungkinan komplikasi agar segera patuh",
      "Menganggap tidak adanya gejala berarti pasien tidak membutuhkan edukasi",
      "Membantu pasien menghubungkan aktivitas fisik dengan manfaat yang bermakna bagi tujuan kesehatannya"
    ],
    "correct": 4,
    "answerText": "Membantu pasien menghubungkan aktivitas fisik dengan manfaat yang bermakna bagi tujuan kesehatannya",
    "explanation": "Pender menekankan perilaku promosi kesehatan yang dipengaruhi persepsi manfaat, hambatan, efikasi diri, dan faktor personal. Mengaitkan aktivitas dengan tujuan pasien membuat manfaat terasa relevan dan mendorong komitmen.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 332,
    "text": "[Kasus] Pasien ingin mengikuti kelas senam, tetapi tidak memiliki kendaraan dan jadwal kelas bertepatan dengan jam kerja. Dalam model Pender, situasi ini terutama mencerminkan...",
    "options": [
      "Manfaat yang dirasakan",
      "Afek yang berhubungan dengan aktivitas",
      "Efikasi diri",
      "Perilaku terdahulu",
      "Hambatan yang dirasakan dalam melakukan perilaku promosi kesehatan"
    ],
    "correct": 4,
    "answerText": "Hambatan yang dirasakan dalam melakukan perilaku promosi kesehatan",
    "explanation": "Hambatan yang dirasakan adalah persepsi mengenai kesulitan atau penghalang untuk bertindak. Akses transportasi dan jadwal kerja dapat menghambat tindakan meskipun pasien mengetahui manfaatnya.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 333,
    "text": "[Kasus] Seorang pasien berhasil berjalan 10 menit setiap pagi selama dua minggu. Ia mulai merasa mampu meningkatkan durasi secara bertahap. Konstruk Pender yang paling langsung tampak adalah...",
    "options": [
      "Pengaruh interpersonal negatif",
      "Hambatan situasional",
      "Faktor biologis yang tidak berubah",
      "Efikasi diri terhadap aktivitas",
      "Tuntutan bersaing yang tidak dapat dikendalikan"
    ],
    "correct": 3,
    "answerText": "Efikasi diri terhadap aktivitas",
    "explanation": "Efikasi diri adalah keyakinan seseorang bahwa ia mampu melakukan tindakan tertentu. Keberhasilan bertahap dapat meningkatkan keyakinan untuk melanjutkan atau menaikkan target.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 334,
    "text": "[Kasus] Pasien mengatakan senang dan lebih segar setelah bersepeda, sehingga ia ingin mengulanginya. Pengalaman perasaan positif selama aktivitas ini disebut...",
    "options": [
      "Perilaku sebelumnya",
      "Afek yang berhubungan dengan aktivitas",
      "Tuntutan yang bersaing",
      "Faktor sosioekonomi",
      "Komitmen terhadap rencana tindakan"
    ],
    "correct": 1,
    "answerText": "Afek yang berhubungan dengan aktivitas",
    "explanation": "Afek terkait aktivitas adalah perasaan positif atau negatif yang muncul sebelum, selama, atau setelah kegiatan. Perasaan menyenangkan dapat memperkuat kecenderungan mengulang perilaku.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 335,
    "text": "[Kasus] Seorang ibu memiliki kebiasaan sarapan sehat sejak kecil. Ketika merancang perubahan pola makan, perawat mengkaji kebiasaan tersebut sebagai...",
    "options": [
      "Komitmen yang gagal",
      "Hambatan yang dipaksakan",
      "Perilaku terkait kesehatan sebelumnya",
      "Manfaat yang belum diketahui",
      "Pengaruh situasional"
    ],
    "correct": 2,
    "answerText": "Perilaku terkait kesehatan sebelumnya",
    "explanation": "Pender memasukkan perilaku terdahulu sebagai faktor yang dapat memengaruhi perilaku promosi kesehatan saat ini. Kebiasaan lama dapat memudahkan atau justru menghambat perubahan.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 336,
    "text": "[Kasus] Pasien berencana berjalan sore, tetapi mendadak harus menjemput anak yang sakit. Dalam model Pender, kejadian yang mengambil alih waktu dan perhatian ini merupakan...",
    "options": [
      "Manfaat aktivitas",
      "Pengaruh interpersonal",
      "Tuntutan bersaing yang tidak dapat dikendalikan",
      "Komitmen yang kuat",
      "Efikasi diri"
    ],
    "correct": 2,
    "answerText": "Tuntutan bersaing yang tidak dapat dikendalikan",
    "explanation": "Tuntutan bersaing yang tidak dapat dikendalikan adalah kewajiban yang sulit ditunda atau dipilih, sehingga dapat menggagalkan rencana perilaku sehat.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 337,
    "text": "[Kasus] Pasien memiliki rencana olahraga, tetapi memilih menonton serial karena merasa lebih menyenangkan. Pilihan spontan yang bersaing dengan rencana ini paling tepat disebut...",
    "options": [
      "Preferensi bersaing yang dapat dikendalikan",
      "Dukungan sosial",
      "Perilaku promosi kesehatan yang telah berhasil",
      "Efikasi diri yang meningkat",
      "Faktor personal biologis"
    ],
    "correct": 0,
    "answerText": "Preferensi bersaing yang dapat dikendalikan",
    "explanation": "Preferensi bersaing yang dapat dikendalikan merupakan pilihan alternatif yang relatif dapat diatur oleh individu. Berbeda dari tuntutan mendesak yang sulit dikendalikan, pasien dapat belajar mengelola preferensi tersebut.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 338,
    "text": "[Kasus] Dalam konseling, perawat bertanya apakah pasien lebih nyaman berolahraga sendiri atau bersama teman. Pertanyaan ini terutama mengkaji...",
    "options": [
      "Pengaruh interpersonal terhadap perilaku",
      "Persepsi hambatan finansial saja",
      "Hasil akhir perilaku",
      "Kebutuhan oksigen jaringan",
      "Variabel fisiologis saja"
    ],
    "correct": 0,
    "answerText": "Pengaruh interpersonal terhadap perilaku",
    "explanation": "Keluarga, teman, dan tenaga kesehatan dapat memengaruhi perilaku melalui norma, dukungan, dan modeling. Preferensi beraktivitas bersama orang lain membantu mengidentifikasi pengaruh sosial.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 339,
    "text": "[Kasus] Pasien tinggal di lingkungan dengan trotoar rusak dan lalu lintas padat. Perawat bersama warga mencari lokasi aman untuk berjalan. Fokus pengkajian yang paling sesuai adalah...",
    "options": [
      "Perilaku masa lalu semata",
      "Diagnosa medis pasien",
      "Tahap hubungan terapeutik",
      "Pengaruh situasional atau lingkungan terhadap perilaku",
      "Efikasi diri semata"
    ],
    "correct": 3,
    "answerText": "Pengaruh situasional atau lingkungan terhadap perilaku",
    "explanation": "Kondisi lingkungan fisik dapat mendukung atau menghambat aktivitas kesehatan. Intervensi yang mengubah atau menyesuaikan situasi dapat membuat pilihan sehat lebih memungkinkan.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 340,
    "text": "[Kasus] Perawat menetapkan target bersama pasien: berjalan 15 menit setelah makan malam empat kali seminggu, dimulai minggu ini. Komponen proses yang sedang dibangun adalah...",
    "options": [
      "Persepsi terhadap ancaman penyakit",
      "Komitmen terhadap rencana tindakan",
      "Pengkajian struktur keluarga",
      "Pengukuran hasil tanpa perencanaan",
      "Reaksi terhadap diagnosis"
    ],
    "correct": 1,
    "answerText": "Komitmen terhadap rencana tindakan",
    "explanation": "Komitmen terhadap rencana tindakan menjelaskan niat dan strategi konkret untuk menjalankan perilaku. Target, waktu, frekuensi, dan cara pelaksanaan membuat komitmen lebih operasional.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 341,
    "text": "[Kasus] Pasien obesitas pernah gagal mengikuti diet ketat. Perawat menghindari menyalahkan dan menanyakan pengalaman apa yang membuat rencana sebelumnya sulit. Pendekatan ini tepat karena...",
    "options": [
      "Faktor personal tidak perlu dikaji",
      "Pengalaman terdahulu dapat memengaruhi persepsi hambatan dan keyakinan diri",
      "Kegagalan membuktikan pasien tidak memiliki motivasi",
      "Semua pasien harus memakai target yang sama",
      "Model Pender menganggap perilaku lama tidak relevan"
    ],
    "correct": 1,
    "answerText": "Pengalaman terdahulu dapat memengaruhi persepsi hambatan dan keyakinan diri",
    "explanation": "Model Pender memasukkan perilaku terdahulu dan faktor personal. Memahami alasan kegagalan membantu memilih strategi yang realistis, bukan memberi label tidak patuh.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 342,
    "text": "[Kasus] Pasien lansia mengatakan lebih termotivasi mengikuti senam ketika cucunya ikut menemani. Perawat sebaiknya...",
    "options": [
      "Memaksa cucu mengambil alih semua keputusan",
      "Mengganti pilihan pasien dengan program keluarga",
      "Melarang keluarga terlibat agar pasien mandiri",
      "Melibatkan anggota keluarga sebagai dukungan interpersonal dengan persetujuan pasien",
      "Menganggap dukungan keluarga sebagai hambatan"
    ],
    "correct": 3,
    "answerText": "Melibatkan anggota keluarga sebagai dukungan interpersonal dengan persetujuan pasien",
    "explanation": "Dukungan dan modeling dari orang terdekat merupakan pengaruh interpersonal. Keterlibatan keluarga dapat memperkuat perilaku, selama tetap menghormati preferensi dan otonomi pasien.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 343,
    "text": "[Kasus] Seorang pasien memilih berhenti merokok karena ingin memiliki stamina untuk bermain dengan anak. Alasan ini menunjukkan bahwa tujuan perilaku sehat paling baik disusun dengan...",
    "options": [
      "Memberikan alasan yang hanya penting bagi perawat",
      "Menetapkan hasil yang tidak dapat diukur",
      "Mengaitkan manfaat kesehatan dengan nilai dan tujuan pribadi pasien",
      "Menggunakan ancaman tanpa dialog",
      "Mengabaikan motivasi pasien"
    ],
    "correct": 2,
    "answerText": "Mengaitkan manfaat kesehatan dengan nilai dan tujuan pribadi pasien",
    "explanation": "Manfaat yang dirasakan lebih bermakna ketika berkaitan dengan hal yang dihargai pasien. Pendekatan berpusat pada pasien dapat memperkuat komitmen.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 344,
    "text": "[Kasus] Perawat memberikan edukasi diet, tetapi tidak menanyakan kemampuan ekonomi pasien. Pasien kemudian tidak mampu membeli bahan makanan yang disarankan. Faktor yang terlewat adalah...",
    "options": [
      "Kebutuhan dasar Henderson",
      "Garis pertahanan Neuman",
      "Faktor personal dan kondisi sumber daya yang memengaruhi pilihan sehat",
      "Konsep transendensi Kolcaba",
      "Tahap resolusi Peplau"
    ],
    "correct": 2,
    "answerText": "Faktor personal dan kondisi sumber daya yang memengaruhi pilihan sehat",
    "explanation": "Pender memasukkan faktor personal seperti biologis, psikologis, dan sosiokultural. Kondisi ekonomi memengaruhi pilihan yang benar-benar dapat dilakukan pasien.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 345,
    "text": "[Kasus] Pasien dengan penyakit kronis sudah memahami manfaat aktivitas fisik, namun takut nyerinya bertambah. Perawat sebaiknya melakukan langkah awal berupa...",
    "options": [
      "Menggali hambatan dan menyesuaikan aktivitas secara aman dan bertahap",
      "Mengabaikan rasa takut karena pengetahuan sudah cukup",
      "Menyuruh pasien langsung berolahraga berat",
      "Menghentikan semua aktivitas tanpa evaluasi",
      "Membandingkan pasien dengan orang lain"
    ],
    "correct": 0,
    "answerText": "Menggali hambatan dan menyesuaikan aktivitas secara aman dan bertahap",
    "explanation": "Pengetahuan tentang manfaat tidak otomatis menghasilkan tindakan. Perawat perlu mengidentifikasi hambatan, kemampuan, dan kondisi klinis lalu merancang aktivitas bertahap.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 346,
    "text": "[Kasus] Pasien menyampaikan bahwa kelas edukasi kelompok membuatnya malu bertanya. Agar intervensi promosi kesehatan sesuai model Pender, perawat sebaiknya...",
    "options": [
      "Memberikan materi hanya kepada keluarganya tanpa izin",
      "Memaksa pasien tetap ikut kelompok",
      "Menawarkan metode edukasi alternatif yang lebih nyaman bagi pasien",
      "Menghentikan edukasi seluruhnya",
      "Menyimpulkan pasien tidak ingin sehat"
    ],
    "correct": 2,
    "answerText": "Menawarkan metode edukasi alternatif yang lebih nyaman bagi pasien",
    "explanation": "Pengalaman dan pengaruh situasional memengaruhi respons terhadap aktivitas. Penyesuaian metode membantu mengurangi hambatan dan meningkatkan keterlibatan.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 347,
    "text": "[Kasus] Perawat mengevaluasi program aktivitas fisik dengan menanyakan apakah pasien benar-benar melakukannya, bukan hanya apakah pasien menyukai brosur. Hal ini menilai...",
    "options": [
      "Perilaku promosi kesehatan yang dilakukan",
      "Hanya manfaat yang dirasakan",
      "Hanya faktor personal",
      "Hanya rencana tanpa pelaksanaan",
      "Hanya norma keluarga"
    ],
    "correct": 0,
    "answerText": "Perilaku promosi kesehatan yang dilakukan",
    "explanation": "Hasil yang diharapkan dalam model Pender adalah perilaku promosi kesehatan. Evaluasi perlu menilai tindakan nyata, sekaligus memahami faktor yang memengaruhi pelaksanaannya.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 348,
    "text": "Pernyataan yang paling tepat mengenai Health Promotion Model Pender adalah...",
    "options": [
      "Menggambarkan hubungan terapeutik dalam fase orientasi hingga resolusi",
      "Berfokus hanya pada respons tubuh terhadap stresor",
      "Mengutamakan kenyamanan sebagai hasil akhir tunggal",
      "Menjelaskan faktor yang memengaruhi perilaku untuk meningkatkan kesehatan dan kesejahteraan",
      "Menjelaskan pemenuhan 14 kebutuhan dasar sebagai tujuan utama"
    ],
    "correct": 3,
    "answerText": "Menjelaskan faktor yang memengaruhi perilaku untuk meningkatkan kesehatan dan kesejahteraan",
    "explanation": "Model Pender berfokus pada perilaku promosi kesehatan. Model ini mempertimbangkan pengalaman, faktor personal, persepsi kognitif-afektif, pengaruh interpersonal-situasional, dan komitmen tindakan.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 349,
    "text": "Dalam model Pender, manfaat yang dirasakan berbeda dari efikasi diri karena manfaat yang dirasakan merujuk pada...",
    "options": [
      "Dukungan yang diberikan tenaga kesehatan",
      "Kewajiban yang harus dilakukan segera",
      "Keyakinan bahwa diri mampu melaksanakan tindakan",
      "Perasaan yang muncul setelah aktivitas",
      "Keyakinan tentang keuntungan yang akan diperoleh dari suatu tindakan"
    ],
    "correct": 4,
    "answerText": "Keyakinan tentang keuntungan yang akan diperoleh dari suatu tindakan",
    "explanation": "Manfaat yang dirasakan berkaitan dengan hasil positif yang diharapkan. Efikasi diri berkaitan dengan keyakinan akan kemampuan melakukan tindakan itu sendiri.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 350,
    "text": "Seorang perawat menilai kebiasaan tidur, pola aktivitas, dukungan sosial, dan kondisi lingkungan sebelum membuat rencana promosi kesehatan. Tindakan ini mencerminkan bahwa...",
    "options": [
      "Satu faktor tunggal selalu menentukan perilaku",
      "Semua hambatan dapat diatasi dengan pemberian informasi",
      "Diagnosis medis saja cukup untuk merencanakan perubahan",
      "Perilaku kesehatan dipengaruhi banyak faktor yang saling berkaitan",
      "Perawat tidak perlu mempertimbangkan konteks pasien"
    ],
    "correct": 3,
    "answerText": "Perilaku kesehatan dipengaruhi banyak faktor yang saling berkaitan",
    "explanation": "Model Pender bersifat multidimensional. Perencanaan perlu mempertimbangkan faktor personal dan lingkungan agar intervensi sesuai keadaan nyata pasien.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 351,
    "text": "[Kasus] Pasien mengatakan ia akan berhenti minum minuman manis, tetapi tidak menentukan kapan dan bagaimana. Perawat membantu menyusun pengganti, misalnya membawa air putih saat bekerja. Tujuan utamanya adalah...",
    "options": [
      "Menambah tuntutan bersaing",
      "Menghilangkan kebutuhan pengkajian",
      "Membuat pasien bergantung pada perawat",
      "Mengubah niat umum menjadi rencana tindakan yang dapat dilakukan",
      "Mengukur perilaku tanpa intervensi"
    ],
    "correct": 3,
    "answerText": "Mengubah niat umum menjadi rencana tindakan yang dapat dilakukan",
    "explanation": "Rencana spesifik membantu mengubah komitmen menjadi tindakan. Strategi yang konkret lebih mudah dipantau dan disesuaikan.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 352,
    "text": "[Kasus] Dua pasien dengan diagnosis sama mendapat edukasi yang sama. Pasien pertama berhasil menerapkan perubahan, pasien kedua tidak karena jadwal dan dukungan rumah berbeda. Kesimpulan yang paling sesuai adalah...",
    "options": [
      "Respons promosi kesehatan dapat berbeda karena faktor personal dan situasional",
      "Diagnosis sama selalu menghasilkan perilaku sama",
      "Model Pender hanya berlaku untuk pasien pertama",
      "Pasien kedua pasti tidak patuh",
      "Edukasi tidak memiliki peran dalam perilaku"
    ],
    "correct": 0,
    "answerText": "Respons promosi kesehatan dapat berbeda karena faktor personal dan situasional",
    "explanation": "Model Pender mengakui variasi pengalaman, persepsi, dukungan, dan kondisi lingkungan. Intervensi tidak seharusnya disamaratakan tanpa pengkajian.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 353,
    "text": "[Kasus] Pasien lebih konsisten berjalan setelah melihat tetangganya yang seusia berhasil melakukannya. Mekanisme yang paling mungkin berperan adalah...",
    "options": [
      "Umpan balik negatif sistem",
      "Stresor intrapersonal",
      "Sistem kompensasi penuh",
      "Transendensi",
      "Pengaruh interpersonal melalui modeling"
    ],
    "correct": 4,
    "answerText": "Pengaruh interpersonal melalui modeling",
    "explanation": "Melihat orang yang relevan berhasil dapat menjadi model perilaku dan memengaruhi keyakinan serta motivasi. Ini merupakan salah satu pengaruh interpersonal.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 354,
    "text": "[Kasus] Perawat mengajak pasien memilih jenis aktivitas yang disukai, seperti menari atau berkebun, selama aman secara klinis. Alasan teoretis terkuat adalah...",
    "options": [
      "Tujuan model adalah menghilangkan seluruh pilihan pasien",
      "Kesukaan pasien tidak memiliki hubungan dengan perilaku",
      "Aktivitas yang terasa menyenangkan dapat memperkuat kecenderungan mengulang perilaku",
      "Aktivitas hanya boleh dipilih oleh tenaga kesehatan",
      "Semua aktivitas harus seragam untuk semua pasien"
    ],
    "correct": 2,
    "answerText": "Aktivitas yang terasa menyenangkan dapat memperkuat kecenderungan mengulang perilaku",
    "explanation": "Afek terkait aktivitas dan preferensi pribadi dapat memengaruhi komitmen. Pilihan yang menyenangkan meningkatkan kemungkinan perilaku dipertahankan.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 355,
    "text": "[Kasus] Pasien baru pulih dari operasi dan ingin kembali berolahraga seperti sebelum sakit. Perawat menilai kondisi fisik, riwayat aktivitas, dan pembatasan dokter. Ini menunjukkan...",
    "options": [
      "Perilaku promosi kesehatan selalu aman tanpa penilaian",
      "Perawat harus langsung menetapkan intensitas maksimal",
      "Hambatan tidak boleh dibicarakan",
      "Pengalaman terdahulu lebih penting daripada kondisi sekarang",
      "Faktor personal perlu dinilai sebelum mendorong perilaku sehat"
    ],
    "correct": 4,
    "answerText": "Faktor personal perlu dinilai sebelum mendorong perilaku sehat",
    "explanation": "Perilaku sebelumnya tidak otomatis sesuai dengan keadaan saat ini. Faktor biologis dan kondisi aktual harus dipertimbangkan agar rencana tetap aman.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 356,
    "text": "[Kasus] Pasien berhenti menjalankan diet karena makanan sehat di kantin tempat kerja sulit ditemukan. Intervensi yang paling tepat adalah...",
    "options": [
      "Menganjurkan pasien melewatkan makan",
      "Membantu mengidentifikasi pilihan yang tersedia dan mengubah lingkungan bila memungkinkan",
      "Menghapus tujuan perubahan pola makan",
      "Menyalahkan pasien karena kurang disiplin",
      "Memberikan daftar makanan ideal tanpa mempertimbangkan akses"
    ],
    "correct": 1,
    "answerText": "Membantu mengidentifikasi pilihan yang tersedia dan mengubah lingkungan bila memungkinkan",
    "explanation": "Pengaruh situasional mencakup kondisi lingkungan yang memudahkan atau menghambat perilaku. Solusi realistis lebih mungkin diterapkan dibanding instruksi ideal yang tidak terjangkau.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 357,
    "text": "[Kasus] Dalam kunjungan rumah, perawat menemukan keluarga mendukung pasien mengurangi garam tetapi sering menyediakan makanan tinggi garam. Fokus intervensi yang paling sesuai adalah...",
    "options": [
      "Melarang pasien makan bersama keluarga",
      "Membangun kesepakatan dan dukungan keluarga yang konsisten dengan tujuan pasien",
      "Mengabaikan pola keluarga karena pasien adalah individu",
      "Menganggap dukungan verbal sudah cukup meski tindakan berlawanan",
      "Mengalihkan tanggung jawab sepenuhnya kepada perawat"
    ],
    "correct": 1,
    "answerText": "Membangun kesepakatan dan dukungan keluarga yang konsisten dengan tujuan pasien",
    "explanation": "Pengaruh interpersonal bukan hanya ucapan, tetapi juga norma dan tindakan lingkungan sosial. Keluarga dapat dilibatkan agar dukungan menjadi konsisten.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 358,
    "text": "[Kasus] Pasien menyampaikan target kesehatan yang terlalu tinggi sehingga merasa gagal pada minggu pertama. Perawat mengajak menetapkan sasaran bertahap. Ini terutama bertujuan untuk...",
    "options": [
      "Menghilangkan seluruh manfaat yang dirasakan",
      "Meningkatkan hambatan yang dirasakan",
      "Mengganti tujuan pasien dengan tujuan perawat",
      "Membuat perilaku tergantung pada pengawasan",
      "Meningkatkan efikasi diri melalui pengalaman keberhasilan yang realistis"
    ],
    "correct": 4,
    "answerText": "Meningkatkan efikasi diri melalui pengalaman keberhasilan yang realistis",
    "explanation": "Tujuan bertahap memberi peluang keberhasilan dan memperkuat keyakinan mampu. Target terlalu tinggi dapat menurunkan efikasi diri ketika tidak tercapai.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 359,
    "text": "[Kasus] Setelah tiga minggu, pasien belum rutin berolahraga. Perawat meninjau jadwal, hambatan, perasaan setelah aktivitas, dan dukungan keluarga. Langkah ini paling tepat karena...",
    "options": [
      "Evaluasi hanya dilakukan pada akhir program",
      "Perilaku promosi kesehatan perlu dievaluasi dan rencana disesuaikan berdasarkan faktor yang memengaruhinya",
      "Semua faktor harus dianggap tetap",
      "Kegagalan awal berarti model tidak dapat digunakan",
      "Perawat cukup mengulang instruksi yang sama"
    ],
    "correct": 1,
    "answerText": "Perilaku promosi kesehatan perlu dievaluasi dan rencana disesuaikan berdasarkan faktor yang memengaruhinya",
    "explanation": "Model Pender membantu mengidentifikasi faktor yang mendorong atau menghambat tindakan. Evaluasi berkelanjutan memungkinkan penyesuaian rencana.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 360,
    "text": "[Kasus] Seorang remaja ingin memperbaiki pola tidur. Perawat menanyakan penggunaan gawai sebelum tidur, kebiasaan sebelumnya, pengaruh teman, dan jadwal sekolah. Pendekatan tersebut menunjukkan...",
    "options": [
      "Pengkajian faktor personal, pengalaman, serta pengaruh interpersonal dan situasional",
      "Fokus utama pada stresor ekstrapersonal Neuman",
      "Penerapan sistem kompensasi Orem",
      "Penilaian fase resolusi Peplau",
      "Pengkajian yang hanya mengukur gejala fisik"
    ],
    "correct": 0,
    "answerText": "Pengkajian faktor personal, pengalaman, serta pengaruh interpersonal dan situasional",
    "explanation": "Pender menganjurkan pengkajian faktor yang membentuk perilaku. Kebiasaan, pengaruh sosial, dan kondisi lingkungan membantu memahami pilihan kesehatan.",
    "chapter": "BAB 12",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 361,
    "text": "[Kasus] Pasien baru pertama kali datang ke ruang rawat dan tampak cemas. Perawat memperkenalkan diri, menjelaskan peran, serta menggali alasan pasien mencari bantuan. Hubungan ini berada pada fase...",
    "options": [
      "Identifikasi",
      "Kerja",
      "Orientasi",
      "Resolusi",
      "Evaluasi akhir"
    ],
    "correct": 2,
    "answerText": "Orientasi",
    "explanation": "Pada fase orientasi, pasien mengenali kebutuhan dan masalahnya serta mulai membangun hubungan dengan perawat. Penjelasan peran dan penggalian masalah membantu membentuk kepercayaan.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 362,
    "text": "[Kasus] Setelah beberapa kali pertemuan, pasien mulai memilih tujuan bersama perawat dan menyepakati bentuk bantuan yang dibutuhkan. Fase Peplau yang paling sesuai adalah...",
    "options": [
      "Pengkajian fisik",
      "Resolusi",
      "Orientasi",
      "Terminasi administratif",
      "Identifikasi"
    ],
    "correct": 4,
    "answerText": "Identifikasi",
    "explanation": "Dalam fase identifikasi, pasien mulai mengidentifikasi orang yang dapat membantu dan mengambil bagian dalam tujuan perawatan. Hubungan mulai lebih terarah.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 363,
    "text": "[Kasus] Pasien telah memiliki tujuan terapi dan menggunakan sumber daya perawat, edukasi, serta latihan untuk mengatasi kecemasan. Situasi ini menggambarkan fase...",
    "options": [
      "Pra-interaksi saja",
      "Kerja",
      "Identifikasi",
      "Resolusi",
      "Orientasi"
    ],
    "correct": 1,
    "answerText": "Kerja",
    "explanation": "Fase kerja berfokus pada pemanfaatan hubungan dan sumber daya untuk mencapai tujuan. Pasien aktif menggunakan bantuan yang disepakati.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 364,
    "text": "[Kasus] Pasien telah mampu menggunakan strategi koping secara mandiri dan hubungan terapeutik diakhiri secara terencana. Fase yang sedang dicapai adalah...",
    "options": [
      "Orientasi",
      "Konflik peran",
      "Kerja awal",
      "Resolusi",
      "Identifikasi"
    ],
    "correct": 3,
    "answerText": "Resolusi",
    "explanation": "Resolusi terjadi ketika kebutuhan telah ditangani, tujuan tercapai atau hubungan tidak lagi diperlukan, dan hubungan profesional diakhiri dengan tepat.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 365,
    "text": "[Kasus] Pasien bertanya, “Apakah Ibu bisa menjelaskan mengapa obat ini diberikan?” Perawat menjelaskan tujuan obat dengan bahasa yang sesuai. Peran Peplau yang paling menonjol adalah...",
    "options": [
      "Pendidik",
      "Pengamat pasif",
      "Pemimpin administratif",
      "Orang asing",
      "Wali pengganti"
    ],
    "correct": 0,
    "answerText": "Pendidik",
    "explanation": "Perawat berperan sebagai pendidik ketika membantu pasien memperoleh pengetahuan yang diperlukan untuk memahami dan mengelola kesehatannya.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 366,
    "text": "[Kasus] Pasien baru masuk dan belum mengenal perawat. Perawat menyapa dengan sopan, menjaga sikap tidak menghakimi, dan memperlakukan pasien sebagai individu yang unik. Ini sesuai dengan peran...",
    "options": [
      "Orang asing (stranger)",
      "Pemimpin kelompok",
      "Konselor",
      "Sumber informasi spesifik",
      "Wali pengganti"
    ],
    "correct": 0,
    "answerText": "Orang asing (stranger)",
    "explanation": "Peran stranger menekankan penerimaan awal yang sopan dan tidak menghakimi, serupa dengan penghormatan yang diberikan kepada orang yang baru dikenal.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 367,
    "text": "[Kasus] Pasien meminta informasi mengenai jadwal pemeriksaan dan prosedur persiapan. Perawat memberikan informasi yang akurat dan relevan. Peran yang tampak adalah...",
    "options": [
      "Pasien pengganti",
      "Pengamat tanpa intervensi",
      "Narasumber atau resource person",
      "Orang asing",
      "Wali pengganti"
    ],
    "correct": 2,
    "answerText": "Narasumber atau resource person",
    "explanation": "Sebagai resource person, perawat menyediakan informasi khusus yang dibutuhkan pasien untuk memahami situasi dan mengambil keputusan.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 368,
    "text": "[Kasus] Pasien mengingatkan perawat pada anggota keluarganya yang telah meninggal dan mulai memperlakukan perawat seolah-olah orang tersebut. Perawat menyadari dinamika ini dan menjaga batas profesional. Konsep yang paling relevan adalah...",
    "options": [
      "Perawat tidak perlu menyadari respons pasien",
      "Peran surrogate atau wali pengganti perlu dikenali dan dikelola secara profesional",
      "Perawat harus menerima peran keluarga secara permanen",
      "Hubungan terapeutik harus berubah menjadi hubungan pribadi",
      "Fase kerja selalu ditiadakan"
    ],
    "correct": 1,
    "answerText": "Peran surrogate atau wali pengganti perlu dikenali dan dikelola secara profesional",
    "explanation": "Peplau mengakui peran surrogate, ketika pasien memproyeksikan perasaan terhadap figur lain kepada perawat. Perawat perlu mengenali makna relasi tanpa melanggar batas profesional.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 369,
    "text": "[Kasus] Pasien menangis karena takut hasil pemeriksaan. Perawat mendengarkan, membantu pasien mengenali perasaan, dan mengeksplorasi cara menghadapinya tanpa memberi janji palsu. Peran utama adalah...",
    "options": [
      "Konselor",
      "Pengambil keputusan atas nama pasien",
      "Orang asing",
      "Wali pengganti",
      "Petugas administrasi"
    ],
    "correct": 0,
    "answerText": "Konselor",
    "explanation": "Peran konselor membantu pasien memahami dan mengintegrasikan pengalaman emosional. Mendengarkan empatik dan eksplorasi perasaan merupakan bagian dari proses tersebut.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 370,
    "text": "[Kasus] Perawat memberi kesempatan pasien menyampaikan pilihan, kemudian membantu mengorganisasi langkah perawatan bersama tim. Peran yang paling tampak adalah...",
    "options": [
      "Orang asing",
      "Penerima instruksi pasif",
      "Klien",
      "Pemimpin",
      "Wali pengganti"
    ],
    "correct": 3,
    "answerText": "Pemimpin",
    "explanation": "Sebagai pemimpin, perawat membantu mengarahkan proses secara kolaboratif, mendorong partisipasi pasien, dan menjaga tujuan bersama.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 371,
    "text": "[Kasus] Perawat merasa sangat marah kepada pasien karena pasien mengingatkannya pada seseorang di masa lalu. Perawat menyadari perasaan itu dapat memengaruhi keputusan. Respons profesional terbaik adalah...",
    "options": [
      "Menyembunyikan masalah dan tetap bertindak tanpa refleksi",
      "Mengurangi perhatian kepada pasien tanpa penjelasan",
      "Merefleksikan respons diri dan mencari supervisi atau konsultasi sesuai kebutuhan",
      "Membalas perilaku pasien secara pribadi",
      "Melampiaskan kemarahan agar pasien memahami batas"
    ],
    "correct": 2,
    "answerText": "Merefleksikan respons diri dan mencari supervisi atau konsultasi sesuai kebutuhan",
    "explanation": "Kesadaran diri membantu perawat mengenali reaksi pribadi yang dapat mengganggu hubungan terapeutik. Supervisi dapat membantu menjaga objektivitas dan keselamatan pasien.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 372,
    "text": "[Kasus] Pasien sering mengirim pesan pribadi kepada perawat di luar kanal pelayanan dan mengajak bertemu sebagai teman. Tindakan paling tepat adalah...",
    "options": [
      "Menjelaskan batas hubungan profesional dan menggunakan kanal komunikasi resmi",
      "Menghentikan perawatan tanpa koordinasi",
      "Memberikan nomor pribadi kepada pasien lain juga",
      "Mengabaikan kebijakan privasi fasilitas",
      "Menerima ajakan agar pasien merasa dekat"
    ],
    "correct": 0,
    "answerText": "Menjelaskan batas hubungan profesional dan menggunakan kanal komunikasi resmi",
    "explanation": "Hubungan terapeutik memiliki tujuan dan batas profesional. Kanal resmi melindungi privasi, akuntabilitas, dan menghindari ketergantungan atau konflik peran.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 373,
    "text": "[Kasus] Saat telehealth, perawat belum yakin identitas orang yang menjawab panggilan. Sebelum membahas kondisi sensitif, perawat harus...",
    "options": [
      "Memverifikasi identitas pasien dan memastikan privasi komunikasi",
      "Merekam percakapan tanpa memberi informasi",
      "Menganggap nomor telepon selalu membuktikan identitas",
      "Langsung mengungkap seluruh data agar cepat",
      "Meminta pasien mengirim data ke grup umum"
    ],
    "correct": 0,
    "answerText": "Memverifikasi identitas pasien dan memastikan privasi komunikasi",
    "explanation": "Hubungan terapeutik jarak jauh tetap memerlukan verifikasi identitas, privasi, dan kerahasiaan. Informasi sensitif tidak boleh disampaikan sebelum pihak yang berkomunikasi dipastikan.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 374,
    "text": "[Kasus] Pasien berkata bahwa ia hanya mau berbicara dengan satu perawat tertentu dan menolak semua petugas lain. Perawat perlu...",
    "options": [
      "Memutus hubungan terapeutik tanpa penjelasan",
      "Menjanjikan perawat tersebut selalu tersedia",
      "Menganggap pasien sengaja menghambat pelayanan",
      "Mengakui kebutuhan pasien, tetapi membantu membangun kesinambungan hubungan dengan tim",
      "Membiarkan kebutuhan pasien tidak terpenuhi saat perawat libur"
    ],
    "correct": 3,
    "answerText": "Mengakui kebutuhan pasien, tetapi membantu membangun kesinambungan hubungan dengan tim",
    "explanation": "Hubungan yang terapeutik mendukung rasa aman, tetapi tidak boleh menciptakan ketergantungan eksklusif. Komunikasi tim dan kesinambungan membantu menjaga pelayanan.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 375,
    "text": "[Kasus] Perawat menyampaikan “Jangan cemas, semuanya pasti baik-baik saja” tanpa mengetahui hasil pemeriksaan. Komunikasi ini kurang tepat karena...",
    "options": [
      "Mendorong eksplorasi perasaan",
      "Menyediakan informasi faktual",
      "Menggunakan teknik validasi emosi",
      "Memberikan kepastian yang tidak berdasar dan dapat mengabaikan pengalaman pasien",
      "Menjaga komunikasi terapeutik"
    ],
    "correct": 3,
    "answerText": "Memberikan kepastian yang tidak berdasar dan dapat mengabaikan pengalaman pasien",
    "explanation": "Respons terapeutik harus jujur dan tidak memberi jaminan palsu. Lebih tepat mengakui kecemasan, menjelaskan hal yang diketahui, dan membantu pasien menghadapi ketidakpastian.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 376,
    "text": "[Kasus] Pasien diam lama ketika ditanya tentang ketakutannya. Perawat tetap hadir, memberi waktu, dan tidak segera mengalihkan topik. Sikap ini mencerminkan...",
    "options": [
      "Penolakan hubungan",
      "Penggunaan keheningan secara terapeutik",
      "Pengabaian komunikasi",
      "Pengalihan tanggung jawab",
      "Pemaksaan keputusan"
    ],
    "correct": 1,
    "answerText": "Penggunaan keheningan secara terapeutik",
    "explanation": "Keheningan yang disengaja dapat memberi ruang bagi pasien untuk berpikir dan mengungkapkan perasaan. Perawat tetap hadir dan memperhatikan respons pasien.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 377,
    "text": "[Kasus] Pasien bertanya tentang pilihan terapi. Perawat menjelaskan informasi sesuai kewenangan, memeriksa pemahaman, dan mengarahkan pertanyaan medis tertentu kepada tenaga yang berwenang. Ini menunjukkan...",
    "options": [
      "Perawat mengambil alih semua keputusan klinis",
      "Perawat menolak hak pasien untuk bertanya",
      "Hubungan kerja tidak memerlukan kolaborasi",
      "Perawat menghindari tanggung jawab sepenuhnya",
      "Komunikasi terapeutik disertai pengakuan batas kompetensi"
    ],
    "correct": 4,
    "answerText": "Komunikasi terapeutik disertai pengakuan batas kompetensi",
    "explanation": "Perawat harus memberi informasi dalam lingkup kompetensi dan berkolaborasi untuk hal di luar kewenangannya. Ini menjaga kejujuran dan keselamatan.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 378,
    "text": "Dalam teori Peplau, hubungan perawat-pasien terutama dipandang sebagai...",
    "options": [
      "Proses biologis tanpa komunikasi",
      "Hubungan administratif yang hanya berorientasi pada tugas",
      "Pemberian tindakan teknis tanpa keterlibatan pasien",
      "Hubungan keluarga yang berlangsung tanpa batas",
      "Proses interpersonal yang terapeutik dan berkembang melalui fase-fase hubungan"
    ],
    "correct": 4,
    "answerText": "Proses interpersonal yang terapeutik dan berkembang melalui fase-fase hubungan",
    "explanation": "Peplau menempatkan hubungan interpersonal sebagai inti keperawatan. Interaksi profesional dapat membantu pasien memahami masalah dan mengembangkan kemampuan mengatasinya.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 379,
    "text": "Urutan fase hubungan interpersonal dalam teori Peplau yang tepat adalah...",
    "options": [
      "Identifikasi, orientasi, resolusi, dan kerja",
      "Resolusi, identifikasi, orientasi, dan kerja",
      "Orientasi, identifikasi, kerja, dan resolusi",
      "Orientasi, kerja, resolusi, dan identifikasi",
      "Kerja, orientasi, identifikasi, dan resolusi"
    ],
    "correct": 2,
    "answerText": "Orientasi, identifikasi, kerja, dan resolusi",
    "explanation": "Fase dimulai dengan orientasi, dilanjutkan identifikasi kebutuhan dan bantuan, fase kerja untuk memanfaatkan sumber daya, kemudian resolusi saat hubungan diakhiri.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 380,
    "text": "[Kasus] Perawat memasuki ruang pasien sambil memikirkan konflik pribadi. Ia berhenti sejenak, mengatur emosinya, dan memusatkan perhatian pada pasien. Hal ini merupakan contoh...",
    "options": [
      "Perilaku surrogate",
      "Penolakan tanggung jawab",
      "Fase resolusi",
      "Pengalihan perhatian pasien",
      "Persiapan diri dan kesadaran diri sebelum interaksi terapeutik"
    ],
    "correct": 4,
    "answerText": "Persiapan diri dan kesadaran diri sebelum interaksi terapeutik",
    "explanation": "Keadaan diri perawat memengaruhi kualitas interaksi. Refleksi dan pengelolaan emosi membantu perawat hadir secara profesional.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 381,
    "text": "[Kasus] Pasien merasa perawat terlalu mirip dengan orang yang pernah menyakitinya, sehingga ia sulit percaya. Perawat tidak membantah perasaan itu, tetapi mengeksplorasi pengalaman pasien secara aman. Langkah ini membantu...",
    "options": [
      "Menghapus seluruh batas hubungan",
      "Memaksa pasien segera percaya",
      "Mengalihkan fokus dari kebutuhan pasien",
      "Memahami makna pengalaman pasien dalam hubungan saat ini",
      "Menetapkan diagnosis tanpa pengkajian"
    ],
    "correct": 3,
    "answerText": "Memahami makna pengalaman pasien dalam hubungan saat ini",
    "explanation": "Pengalaman relasional sebelumnya dapat memengaruhi respons pasien terhadap perawat. Eksplorasi yang empatik membantu membangun hubungan berdasarkan pengalaman nyata.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 382,
    "text": "[Kasus] Dalam fase orientasi, pasien belum memahami tujuan perawatan. Perawat sebaiknya terlebih dahulu...",
    "options": [
      "Memulai tindakan tanpa persetujuan",
      "Menjelaskan peran, tujuan awal, dan membantu pasien mengidentifikasi masalah yang perlu dibahas",
      "Mengakhiri hubungan karena pasien belum kooperatif",
      "Menyerahkan seluruh komunikasi kepada keluarga",
      "Langsung membahas resolusi hubungan"
    ],
    "correct": 1,
    "answerText": "Menjelaskan peran, tujuan awal, dan membantu pasien mengidentifikasi masalah yang perlu dibahas",
    "explanation": "Orientasi membantu pasien memahami situasi, kebutuhan, dan peran masing-masing. Penjelasan awal membuat hubungan lebih jelas dan aman.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 383,
    "text": "[Kasus] Seorang pasien meminta perawat menyimpan rahasia bahwa ia tidak mengikuti terapi, tetapi informasi tersebut relevan dengan keselamatan. Perawat sebaiknya...",
    "options": [
      "Mengunggah cerita pasien sebagai edukasi tanpa izin",
      "Menyebarkan informasi kepada semua pengunjung",
      "Mengabaikan risiko karena diminta pasien",
      "Menjanjikan rahasia mutlak dalam semua keadaan",
      "Menjelaskan batas kerahasiaan dan menyampaikan informasi yang diperlukan melalui jalur profesional"
    ],
    "correct": 4,
    "answerText": "Menjelaskan batas kerahasiaan dan menyampaikan informasi yang diperlukan melalui jalur profesional",
    "explanation": "Kerahasiaan penting, tetapi tidak berarti menyembunyikan informasi yang diperlukan untuk keselamatan dan koordinasi pelayanan. Perawat menjelaskan batasnya dan membatasi pengungkapan sesuai kebutuhan.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 384,
    "text": "[Kasus] Perawat selalu menyebut pasien “kasus diabetes di bed 4” tanpa nama atau cerita pribadi saat diskusi klinis resmi. Praktik komunikasi yang baik adalah...",
    "options": [
      "Menyebarkan diagnosis pasien di area publik",
      "Membagikan cerita pasien di media sosial",
      "Menggunakan identitas seperlunya dalam konteks profesional dan tetap menjaga martabat pasien",
      "Menghindari identifikasi pasien bahkan dalam dokumentasi resmi",
      "Menggunakan julukan yang merendahkan"
    ],
    "correct": 2,
    "answerText": "Menggunakan identitas seperlunya dalam konteks profesional dan tetap menjaga martabat pasien",
    "explanation": "Dalam komunikasi klinis, identitas dan data harus digunakan sesuai kebutuhan pelayanan, dengan tetap menjaga martabat, privasi, dan kerahasiaan pasien.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 385,
    "text": "[Kasus] Perawat menyadari mulai merasa terlalu protektif kepada seorang pasien dan ingin membuat keputusan atas nama pasien. Risiko yang perlu dicegah adalah...",
    "options": [
      "Hubungan terapeutik yang semakin objektif",
      "Pemenuhan kebutuhan informasi",
      "Komunikasi yang semakin setara",
      "Batas profesional menjadi kabur dan otonomi pasien berkurang",
      "Peningkatan kemampuan pasien mengambil keputusan"
    ],
    "correct": 3,
    "answerText": "Batas profesional menjadi kabur dan otonomi pasien berkurang",
    "explanation": "Sikap terlalu protektif dapat menggeser fokus dari kebutuhan pasien ke kebutuhan emosional perawat. Batas profesional dan otonomi pasien harus dijaga.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 386,
    "text": "[Kasus] Pasien dengan gangguan pendengaran tidak merespons instruksi lisan. Perawat mendekat, mengurangi kebisingan, memastikan alat bantu berfungsi, dan menggunakan komunikasi tertulis. Tindakan tersebut menunjukkan...",
    "options": [
      "Adaptasi komunikasi berdasarkan kebutuhan individual pasien",
      "Pasien tidak mampu berpartisipasi",
      "Perawat menghindari hubungan interpersonal",
      "Fase resolusi lebih cepat",
      "Komunikasi harus selalu verbal"
    ],
    "correct": 0,
    "answerText": "Adaptasi komunikasi berdasarkan kebutuhan individual pasien",
    "explanation": "Hubungan terapeutik memerlukan komunikasi yang dapat diakses oleh pasien. Adaptasi cara penyampaian meningkatkan pemahaman dan partisipasi.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 387,
    "text": "[Kasus] Pada akhir rawat inap, perawat mengajak pasien meninjau tujuan yang tercapai, strategi yang dapat diterapkan di rumah, dan perasaan pasien tentang perpisahan. Hal ini sesuai dengan...",
    "options": [
      "Fase identifikasi",
      "Fase resolusi",
      "Fase orientasi",
      "Fase kerja awal",
      "Peran stranger"
    ],
    "correct": 1,
    "answerText": "Fase resolusi",
    "explanation": "Resolusi mencakup peninjauan pencapaian dan pengakhiran hubungan secara terencana. Pasien dibantu melanjutkan kemampuan di luar hubungan dengan perawat.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 388,
    "text": "[Kasus] Perawat menanyakan, “Apa yang paling mengkhawatirkan Bapak saat ini?” dibanding “Bapak tidak takut, kan?” Pertanyaan pertama lebih terapeutik karena...",
    "options": [
      "Mengalihkan tanggung jawab kepada pasien",
      "Menghindari komunikasi empatik",
      "Bersifat terbuka dan memberi ruang bagi pengalaman pasien",
      "Mengandung asumsi bahwa pasien tidak takut",
      "Memaksa jawaban ya atau tidak"
    ],
    "correct": 2,
    "answerText": "Bersifat terbuka dan memberi ruang bagi pengalaman pasien",
    "explanation": "Pertanyaan terbuka memungkinkan pasien menyampaikan pengalaman dengan kata-katanya sendiri, sedangkan pertanyaan mengarahkan dapat membatasi atau memengaruhi jawaban.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 389,
    "text": "[Kasus] Perawat mengakhiri hubungan tanpa memberi penjelasan, padahal pasien masih bergantung pada pertemuan berikutnya. Kekurangan utama tindakan ini adalah...",
    "options": [
      "Perawat menggunakan keheningan terapeutik",
      "Pasien telah menguasai seluruh strategi koping",
      "Hubungan sudah pasti mencapai resolusi",
      "Pasien diberi terlalu banyak otonomi",
      "Pengakhiran tidak direncanakan sehingga kesinambungan dan kesiapan pasien terganggu"
    ],
    "correct": 4,
    "answerText": "Pengakhiran tidak direncanakan sehingga kesinambungan dan kesiapan pasien terganggu",
    "explanation": "Resolusi perlu dilakukan secara terencana. Mengakhiri hubungan secara mendadak dapat meninggalkan kebutuhan yang belum ditangani dan mengganggu rasa aman.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 390,
    "text": "[Kasus] Selama telekonsultasi, perawat melihat orang lain berada di belakang pasien dan dapat mendengar pembicaraan. Perawat sebaiknya...",
    "options": [
      "Menganggap kehadiran pihak lain tidak relevan",
      "Memastikan pasien berada di tempat yang cukup privat atau meminta persetujuan sebelum melanjutkan",
      "Merekam pihak ketiga secara diam-diam",
      "Tetap membahas data sensitif tanpa bertanya",
      "Membagikan layar berisi data pasien"
    ],
    "correct": 1,
    "answerText": "Memastikan pasien berada di tempat yang cukup privat atau meminta persetujuan sebelum melanjutkan",
    "explanation": "Privasi komunikasi harus dipastikan pada pelayanan jarak jauh. Pasien perlu diberi kesempatan memilih apakah percakapan dapat dilanjutkan di hadapan orang lain.",
    "chapter": "BAB 13",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 391,
    "text": "[Kasus] Rumah sakit menemukan keterlambatan pemberian obat terjadi berulang pada beberapa ruang. Tim tidak langsung menyalahkan satu perawat, tetapi menelusuri alur resep, farmasi, distribusi, dan dokumentasi. Pendekatan ini mencerminkan...",
    "options": [
      "Pendekatan sistem yang menilai keterkaitan bagian-bagian dalam menghasilkan keluaran",
      "Pendekatan individual yang mengabaikan proses",
      "Pendekatan yang menghapus tanggung jawab profesional",
      "Pendekatan tertutup tanpa umpan balik",
      "Pendekatan yang hanya menilai karakter pasien"
    ],
    "correct": 0,
    "answerText": "Pendekatan sistem yang menilai keterkaitan bagian-bagian dalam menghasilkan keluaran",
    "explanation": "Pendekatan sistem melihat hasil sebagai akibat interaksi berbagai komponen. Menelusuri alur lintas unit membantu menemukan penyebab proses, bukan hanya menunjuk individu.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 392,
    "text": "[Kasus] Dalam unit rawat, data pasien masuk, perawat melakukan pengkajian dan intervensi, lalu kondisi pasien dievaluasi saat pulang. Secara sederhana, pengkajian dan intervensi merupakan bagian dari...",
    "options": [
      "Input",
      "Batas sistem",
      "Umpan balik saja",
      "Lingkungan luar saja",
      "Proses sistem"
    ],
    "correct": 4,
    "answerText": "Proses sistem",
    "explanation": "Input adalah sumber daya atau informasi yang masuk, proses adalah kegiatan pengolahan, dan output/outcome merupakan hasil. Pengkajian serta intervensi terjadi dalam proses pelayanan.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 393,
    "text": "[Kasus] Sebuah puskesmas menerima pasien, tenaga kesehatan, obat, alat, dan data rujukan sebagai sumber daya. Dalam model sistem, komponen tersebut termasuk...",
    "options": [
      "Input",
      "Umpan balik",
      "Hasil jangka panjang",
      "Output",
      "Batas organisasi"
    ],
    "correct": 0,
    "answerText": "Input",
    "explanation": "Input mencakup sumber daya dan informasi yang diperlukan agar sistem bekerja, misalnya tenaga, fasilitas, pasien, obat, dan data.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 394,
    "text": "[Kasus] Setelah perubahan alur triase, rumah sakit mengukur waktu tunggu dan kejadian pasien yang terlambat ditangani. Data ini digunakan untuk memperbaiki proses berikutnya. Fungsi data tersebut adalah...",
    "options": [
      "Umpan balik",
      "Batas tertutup",
      "Input yang tidak terkait",
      "Pengganti seluruh proses",
      "Hasil yang tidak dapat ditindaklanjuti"
    ],
    "correct": 0,
    "answerText": "Umpan balik",
    "explanation": "Umpan balik memberi informasi tentang kinerja sistem dan digunakan untuk penyesuaian. Pengukuran waktu tunggu dan keselamatan membantu perbaikan berkelanjutan.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 395,
    "text": "[Kasus] Unit rawat menetapkan bahwa pelayanan pasien dari ruang operasi sampai ruang pemulihan termasuk tanggung jawab alur tertentu, sedangkan proses laboratorium berada pada unit lain. Penetapan cakupan tersebut berkaitan dengan...",
    "options": [
      "Output klinis",
      "Batas sistem",
      "Umpan balik positif",
      "Efikasi diri",
      "Proses adaptasi pasien"
    ],
    "correct": 1,
    "answerText": "Batas sistem",
    "explanation": "Batas sistem menentukan apa yang termasuk dalam sistem dan apa yang berada di luar cakupan. Batas yang jelas membantu mengidentifikasi tanggung jawab dan hubungan antarunit.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 396,
    "text": "[Kasus] Rumah sakit menerima perubahan kebijakan pemerintah, keluhan pasien, dan perkembangan teknologi, lalu menyesuaikan prosedur pelayanan. Hal ini menunjukkan sistem bersifat...",
    "options": [
      "Tidak memiliki lingkungan",
      "Terisolasi",
      "Tertutup sepenuhnya",
      "Terbuka",
      "Tidak dapat berubah"
    ],
    "correct": 3,
    "answerText": "Terbuka",
    "explanation": "Sistem terbuka berinteraksi dengan lingkungan dan dapat menerima informasi atau sumber daya dari luar. Respons terhadap kebijakan, keluhan, dan teknologi mencerminkan interaksi tersebut.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 397,
    "text": "[Kasus] Sebuah alat pemantau bekerja dengan prosedur tetap dan hampir tidak berinteraksi dengan lingkungan di luar parameter yang ditetapkan. Dalam klasifikasi sederhana, sistem yang relatif tidak bertukar informasi dengan lingkungan disebut...",
    "options": [
      "Umpan balik positif",
      "Sistem adaptif kompleks",
      "Sistem tertutup",
      "Subsistem sosial",
      "Sistem terbuka"
    ],
    "correct": 2,
    "answerText": "Sistem tertutup",
    "explanation": "Sistem tertutup secara konseptual memiliki pertukaran dengan lingkungan yang sangat terbatas. Dalam pelayanan kesehatan nyata, sistem biasanya memiliki tingkat keterbukaan tertentu.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 398,
    "text": "[Kasus] Perawat menyusun peta proses dari pendaftaran, triase, pemeriksaan, tindakan, hingga pulang untuk mengetahui titik keterlambatan. Alat analisis yang digunakan adalah...",
    "options": [
      "Analisis transendensi",
      "Sistem kompensasi",
      "Pemetaan proses",
      "Pengukuran afek aktivitas",
      "Fase identifikasi"
    ],
    "correct": 2,
    "answerText": "Pemetaan proses",
    "explanation": "Pemetaan proses menggambarkan urutan aktivitas dan perpindahan antarbagian. Dengan peta tersebut, hambatan dan pengulangan kerja dapat lebih mudah dikenali.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 399,
    "text": "[Kasus] Setelah menerapkan pengingat elektronik, kepatuhan dokumentasi meningkat. Tim kemudian memantau apakah peningkatan tersebut mengurangi kesalahan komunikasi. Tahap ini menunjukkan...",
    "options": [
      "Penggantian input dengan output",
      "Pemisahan komponen dari konteks",
      "Penutupan sistem tanpa evaluasi",
      "Penghapusan kebutuhan pemantauan",
      "Evaluasi dampak intervensi dan penggunaan umpan balik untuk penyempurnaan sistem"
    ],
    "correct": 4,
    "answerText": "Evaluasi dampak intervensi dan penggunaan umpan balik untuk penyempurnaan sistem",
    "explanation": "Perubahan proses perlu dievaluasi terhadap hasil yang relevan. Data dampak menjadi umpan balik untuk menentukan apakah intervensi perlu dipertahankan atau disesuaikan.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 400,
    "text": "[Kasus] Jumlah pasien meningkat, tetapi jumlah perawat, tempat tidur, dan alat tidak berubah. Akibatnya waktu tunggu dan beban kerja meningkat. Analisis sistem yang paling tepat adalah...",
    "options": [
      "Jumlah pasien tidak memengaruhi sistem",
      "Umpan balik tidak diperlukan saat sumber daya terbatas",
      "Ketidakseimbangan antara input dan tuntutan proses dapat menurunkan kinerja sistem",
      "Masalah hanya berkaitan dengan perilaku pasien",
      "Output selalu meningkat saat input pasien bertambah"
    ],
    "correct": 2,
    "answerText": "Ketidakseimbangan antara input dan tuntutan proses dapat menurunkan kinerja sistem",
    "explanation": "Sistem memerlukan kecukupan dan kesesuaian input untuk menjalankan proses. Pertambahan beban tanpa penyesuaian sumber daya dapat menurunkan mutu, efisiensi, dan keselamatan.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 401,
    "text": "[Kasus] Puskesmas dan rumah sakit sering kehilangan informasi saat pasien dirujuk. Perbaikan paling sistemik adalah...",
    "options": [
      "Meminta pasien mengulang seluruh riwayat setiap kali tanpa dokumen",
      "Membangun standar komunikasi dan mekanisme serah terima informasi antar fasilitas",
      "Menambah formulir yang tidak saling terhubung",
      "Mengurangi komunikasi antar fasilitas",
      "Menyalahkan pasien karena berpindah tempat"
    ],
    "correct": 1,
    "answerText": "Membangun standar komunikasi dan mekanisme serah terima informasi antar fasilitas",
    "explanation": "Rujukan adalah interaksi antarbagian dalam sistem pelayanan. Standar komunikasi dan dokumentasi lintas fasilitas membantu menjaga kesinambungan dan mengurangi kehilangan informasi.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 402,
    "text": "[Kasus] Kepala ruang menemukan bahwa perubahan satu jadwal obat memengaruhi waktu pemeriksaan, ketersediaan perawat, dan istirahat pasien. Hal ini mengilustrasikan...",
    "options": [
      "Saling ketergantungan antar komponen sistem",
      "Proses tidak dipengaruhi keputusan",
      "Sistem hanya memiliki satu variabel",
      "Setiap komponen bekerja tanpa hubungan",
      "Umpan balik selalu bersifat negatif"
    ],
    "correct": 0,
    "answerText": "Saling ketergantungan antar komponen sistem",
    "explanation": "Dalam sistem, perubahan pada satu bagian dapat memengaruhi bagian lain. Memahami ketergantungan mencegah solusi lokal yang justru menciptakan masalah baru.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 403,
    "text": "[Kasus] Sebuah kebijakan baru mempercepat pelayanan di satu unit, tetapi membuat antrean lebih panjang di unit berikutnya. Kesimpulan yang paling tepat adalah...",
    "options": [
      "Keberhasilan lokal pasti berarti sistem berhasil",
      "Perbaikan satu subsistem perlu dievaluasi terhadap dampaknya pada keseluruhan sistem",
      "Semua subsistem harus dihapus",
      "Antrean unit lain tidak relevan",
      "Kinerja tidak dapat diukur"
    ],
    "correct": 1,
    "answerText": "Perbaikan satu subsistem perlu dievaluasi terhadap dampaknya pada keseluruhan sistem",
    "explanation": "Sistem memiliki bagian yang saling terhubung. Efisiensi lokal dapat memindahkan hambatan ke bagian lain sehingga indikator sistem secara keseluruhan perlu diperiksa.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 404,
    "text": "[Kasus] Tim perawat mengidentifikasi penyebab insiden melalui analisis faktor manusia, alat, lingkungan, komunikasi, dan prosedur. Tujuan pendekatan ini adalah...",
    "options": [
      "Menghindari pembelajaran dari insiden",
      "Menyembunyikan kegagalan proses",
      "Memahami kontribusi berbagai faktor terhadap kejadian dan merancang pencegahan sistemik",
      "Menganggap insiden tidak berkaitan dengan desain sistem",
      "Menentukan satu orang yang harus selalu disalahkan"
    ],
    "correct": 2,
    "answerText": "Memahami kontribusi berbagai faktor terhadap kejadian dan merancang pencegahan sistemik",
    "explanation": "Insiden sering muncul dari interaksi berbagai faktor. Analisis sistem membantu menemukan kondisi yang memungkinkan kesalahan serta merancang penghalang keselamatan.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 405,
    "text": "[Kasus] Ketika terjadi lonjakan pasien, unit mampu mengatur ulang alur, berkoordinasi dengan unit lain, dan mempertahankan layanan esensial. Kemampuan ini menunjukkan...",
    "options": [
      "Umpan balik yang diabaikan",
      "Sistem tertutup",
      "Kegagalan input permanen",
      "Batas yang tidak fleksibel",
      "Resiliensi sistem"
    ],
    "correct": 4,
    "answerText": "Resiliensi sistem",
    "explanation": "Resiliensi adalah kemampuan sistem menyerap gangguan, beradaptasi, dan tetap menjalankan fungsi penting. Koordinasi serta pengaturan ulang proses membantu mempertahankan layanan.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 406,
    "text": "Sistem adaptif kompleks paling tepat digambarkan sebagai sistem yang...",
    "options": [
      "Terdiri dari banyak unsur yang saling berinteraksi dan dapat menghasilkan pola yang tidak selalu mudah diprediksi",
      "Tidak memiliki umpan balik",
      "Tidak dipengaruhi lingkungan",
      "Selalu mengikuti hubungan sebab-akibat satu arah yang sederhana",
      "Hanya memiliki satu komponen dan satu tujuan"
    ],
    "correct": 0,
    "answerText": "Terdiri dari banyak unsur yang saling berinteraksi dan dapat menghasilkan pola yang tidak selalu mudah diprediksi",
    "explanation": "Sistem adaptif kompleks mempunyai banyak aktor dan hubungan yang saling memengaruhi. Pola keseluruhan dapat muncul dari interaksi yang tidak selalu linear.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "konsep-aplikasi"
  },
  {
    "id": 407,
    "text": "[Kasus] Rumah sakit menetapkan indikator angka infeksi, tetapi tidak menelusuri proses kebersihan tangan dan kepatuhan sterilisasi. Kekurangan pendekatan ini adalah...",
    "options": [
      "Menggunakan umpan balik secara berlebihan",
      "Menilai keseluruhan sistem terlalu rinci",
      "Mengukur terlalu banyak faktor penyebab",
      "Fokus pada hasil tanpa cukup menganalisis proses yang menghasilkan hasil tersebut",
      "Melibatkan input dan proses sekaligus"
    ],
    "correct": 3,
    "answerText": "Fokus pada hasil tanpa cukup menganalisis proses yang menghasilkan hasil tersebut",
    "explanation": "Indikator hasil penting, tetapi perbaikan memerlukan pemahaman proses yang memengaruhinya. Tanpa menilai proses, intervensi penyebab sulit ditetapkan.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 408,
    "text": "[Kasus] Tim ingin mengetahui mengapa pasien jatuh lebih sering pada malam hari. Mereka mengumpulkan data pencahayaan, rasio staf, jenis obat, kondisi pasien, dan waktu pemantauan. Ini merupakan...",
    "options": [
      "Penilaian hasil tanpa konteks",
      "Analisis multi faktor dalam sistem",
      "Penghapusan variabel lingkungan",
      "Pengukuran satu variabel yang terisolasi",
      "Penerapan teori kenyamanan saja"
    ],
    "correct": 1,
    "answerText": "Analisis multi faktor dalam sistem",
    "explanation": "Kejadian keselamatan dipengaruhi faktor pasien, staf, lingkungan, dan proses. Mengumpulkan berbagai informasi membantu memahami pola dan hubungan.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 409,
    "text": "[Kasus] Sebuah program edukasi pasien menghasilkan peningkatan pengetahuan, tetapi perilaku perawatan di rumah tidak berubah. Evaluasi sistem sebaiknya...",
    "options": [
      "Menghentikan pemantauan setelah pasien pulang",
      "Menyimpulkan edukasi tidak berguna karena satu indikator",
      "Menganggap pengetahuan selalu otomatis mengubah perilaku",
      "Memeriksa apakah proses edukasi, dukungan setelah pulang, dan hambatan lingkungan mendukung penerapan pengetahuan",
      "Mengganti semua input tanpa pengkajian"
    ],
    "correct": 3,
    "answerText": "Memeriksa apakah proses edukasi, dukungan setelah pulang, dan hambatan lingkungan mendukung penerapan pengetahuan",
    "explanation": "Hasil pengetahuan belum tentu langsung menjadi perilaku. Sistem perlu memastikan adanya kesempatan, dukungan, tindak lanjut, serta lingkungan yang memungkinkan tindakan.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 410,
    "text": "[Kasus] Perawat komunitas melakukan pemetaan hubungan antara keluarga, kader, puskesmas, sekolah, dan pemerintah desa untuk mengendalikan penyakit. Pendekatan sistem membantu karena...",
    "options": [
      "Setiap lembaga harus bekerja sendiri",
      "Kesehatan komunitas hanya ditentukan individu yang sakit",
      "Masalah kesehatan komunitas dipengaruhi hubungan antara banyak subsistem",
      "Perubahan satu subsistem tidak pernah memengaruhi lainnya",
      "Sumber daya masyarakat tidak relevan"
    ],
    "correct": 2,
    "answerText": "Masalah kesehatan komunitas dipengaruhi hubungan antara banyak subsistem",
    "explanation": "Komunitas terdiri dari aktor dan subsistem yang saling berhubungan. Pemetaan membantu memahami peran, aliran informasi, dan peluang koordinasi.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 411,
    "text": "[Kasus] Di sebuah desa, laporan penyakit terlambat sampai ke puskesmas sehingga respons wabah tertunda. Komponen sistem yang perlu diperbaiki terlebih dahulu adalah...",
    "options": [
      "Pemisahan total antara warga dan puskesmas",
      "Penghapusan batas kerja",
      "Jumlah istilah dalam laporan",
      "Aliran informasi dan mekanisme umpan balik antar bagian",
      "Warna gedung pelayanan"
    ],
    "correct": 3,
    "answerText": "Aliran informasi dan mekanisme umpan balik antar bagian",
    "explanation": "Informasi yang terlambat menghambat respons sistem. Saluran pelaporan dan umpan balik yang jelas membantu sistem mendeteksi perubahan serta bertindak tepat waktu.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 412,
    "text": "[Kasus] Perawat menggunakan diagram sebab-akibat untuk menelusuri faktor yang berkontribusi terhadap keterlambatan tindakan. Alat tersebut terutama membantu...",
    "options": [
      "Menentukan diagnosis medis secara otomatis",
      "Mengorganisasi kemungkinan penyebab dari suatu masalah proses",
      "Menggantikan pengkajian pasien",
      "Menghilangkan kebutuhan diskusi tim",
      "Memprediksi hasil tanpa data"
    ],
    "correct": 1,
    "answerText": "Mengorganisasi kemungkinan penyebab dari suatu masalah proses",
    "explanation": "Diagram sebab-akibat membantu tim mengelompokkan dan menelaah penyebab potensial, misalnya manusia, metode, alat, lingkungan, dan komunikasi.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 413,
    "text": "[Kasus] Dalam pendekatan sistem, hasil pelayanan yang diharapkan bukan hanya jumlah pasien yang selesai dilayani, tetapi juga keselamatan, kesinambungan, dan mutu pengalaman. Ini menunjukkan pentingnya...",
    "options": [
      "Mengukur input sebagai satu-satunya hasil",
      "Membatasi keberhasilan pada kecepatan",
      "Mengabaikan pengalaman pasien",
      "Menghapus indikator mutu",
      "Mendefinisikan outcome secara multidimensional sesuai tujuan pelayanan"
    ],
    "correct": 4,
    "answerText": "Mendefinisikan outcome secara multidimensional sesuai tujuan pelayanan",
    "explanation": "Outcome perlu mencerminkan tujuan pelayanan. Volume dan kecepatan saja tidak cukup jika keselamatan, kesinambungan, dan mutu tidak terjaga.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 414,
    "text": "[Kasus] Umpan balik menunjukkan bahwa waktu tunggu menurun, tetapi keluhan pasien meningkat karena komunikasi menjadi terburu-buru. Keputusan tim yang paling tepat adalah...",
    "options": [
      "Mempertahankan proses karena satu indikator membaik",
      "Menghentikan semua evaluasi",
      "Mengutamakan kecepatan tanpa memperhatikan pasien",
      "Meninjau ulang desain proses agar efisiensi tidak mengorbankan komunikasi dan mutu",
      "Menghapus indikator keluhan"
    ],
    "correct": 3,
    "answerText": "Meninjau ulang desain proses agar efisiensi tidak mengorbankan komunikasi dan mutu",
    "explanation": "Indikator yang berbeda dapat menunjukkan trade-off. Perbaikan sistem harus menyeimbangkan efisiensi dengan mutu dan pengalaman pasien.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 415,
    "text": "[Kasus] Kepala ruangan mengubah pembagian tugas tanpa berkonsultasi dengan bagian farmasi. Akibatnya distribusi obat terganggu. Pelajaran sistemik yang tepat adalah...",
    "options": [
      "Sistem yang baik tidak memerlukan komunikasi",
      "Koordinasi hanya diperlukan setelah masalah terjadi",
      "Semua keputusan harus dibuat pasien",
      "Perubahan proses lintas unit perlu melibatkan pemangku kepentingan terkait",
      "Keputusan satu unit tidak berdampak pada unit lain"
    ],
    "correct": 3,
    "answerText": "Perubahan proses lintas unit perlu melibatkan pemangku kepentingan terkait",
    "explanation": "Stakeholder lintas unit memiliki informasi dan sumber daya yang saling bergantung. Melibatkan mereka sejak perencanaan mengurangi risiko konsekuensi yang tidak diantisipasi.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 416,
    "text": "[Kasus] Dalam evaluasi, suatu perbaikan berhasil pada minggu pertama tetapi kemudian kembali ke pola lama. Tim menetapkan pemantauan, penanggung jawab, dan mekanisme tindak lanjut. Ini menunjukkan...",
    "options": [
      "Sistem tidak dipengaruhi kebiasaan kerja",
      "Hasil awal selalu menjamin keberlanjutan",
      "Perubahan sistem cukup diumumkan satu kali",
      "Evaluasi hanya diperlukan sebelum perubahan",
      "Perlunya menjaga perubahan sistem melalui pemantauan dan umpan balik berkelanjutan"
    ],
    "correct": 4,
    "answerText": "Perlunya menjaga perubahan sistem melalui pemantauan dan umpan balik berkelanjutan",
    "explanation": "Keberlanjutan membutuhkan pemantauan dan penyesuaian. Tanpa penanggung jawab dan umpan balik, proses mudah kembali ke kondisi sebelumnya.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 417,
    "text": "[Kasus] Ketika pasien berpindah dari rawat inap ke pelayanan rumah, informasi obat, kondisi terakhir, dan rencana tindak lanjut harus menyertai pasien. Ini menekankan outcome berupa...",
    "options": [
      "Peningkatan jumlah formulir tanpa tujuan",
      "Kesinambungan pelayanan antar setting",
      "Penutupan sistem saat pasien pulang",
      "Ketergantungan pada ingatan pasien saja",
      "Pengurangan komunikasi lintas layanan"
    ],
    "correct": 1,
    "answerText": "Kesinambungan pelayanan antar setting",
    "explanation": "Perpindahan setting merupakan titik rawan hilangnya informasi. Serah terima yang terstruktur menjaga kesinambungan, keamanan obat, dan tindak lanjut.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 418,
    "text": "[Kasus] Tim puskesmas membuat perubahan jadwal imunisasi setelah mempertimbangkan akses transportasi, jam kerja orang tua, ketersediaan vaksin, dan tenaga. Keputusan ini mencerminkan...",
    "options": [
      "Perencanaan sistem dengan mempertimbangkan input, proses, dan lingkungan",
      "Keputusan berdasarkan satu variabel saja",
      "Pendekatan tertutup tanpa konteks",
      "Pengabaian faktor masyarakat",
      "Fokus hanya pada output masa lalu"
    ],
    "correct": 0,
    "answerText": "Perencanaan sistem dengan mempertimbangkan input, proses, dan lingkungan",
    "explanation": "Kinerja program dipengaruhi sumber daya, proses, dan konteks. Menyesuaikan jadwal dengan keadaan warga dapat memperbaiki akses sekaligus tetap memperhatikan ketersediaan.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 419,
    "text": "[Kasus] Setelah sistem pengingat dipasang, petugas menerima terlalu banyak notifikasi hingga sebagian besar diabaikan. Analisis yang paling tepat adalah...",
    "options": [
      "Sistem tidak memiliki batas kapasitas",
      "Beban kognitif tidak relevan",
      "Umpan balik atau informasi yang berlebihan dapat menambah beban dan menurunkan efektivitas sistem",
      "Masalah hanya terjadi pada pasien",
      "Semakin banyak notifikasi selalu semakin aman"
    ],
    "correct": 2,
    "answerText": "Umpan balik atau informasi yang berlebihan dapat menambah beban dan menurunkan efektivitas sistem",
    "explanation": "Desain sistem perlu mempertimbangkan kapasitas pengguna dan relevansi informasi. Notifikasi berlebihan dapat menimbulkan kelelahan alarm dan mengurangi perhatian pada peringatan penting.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  },
  {
    "id": 420,
    "text": "[Kasus] Perawat mengusulkan agar formulir pengkajian baru diujicobakan pada satu unit, dikumpulkan umpan balik, lalu direvisi sebelum diterapkan luas. Strategi ini paling menggambarkan...",
    "options": [
      "Penggantian evaluasi dengan asumsi",
      "Pengabaian risiko implementasi",
      "Penutupan saluran umpan balik",
      "Perubahan menyeluruh tanpa uji coba",
      "Implementasi bertahap disertai pembelajaran dan penyesuaian sistem"
    ],
    "correct": 4,
    "answerText": "Implementasi bertahap disertai pembelajaran dan penyesuaian sistem",
    "explanation": "Uji coba terbatas memberi kesempatan mengenali masalah sebelum perubahan diperluas. Umpan balik membantu penyesuaian agar solusi sesuai alur kerja.",
    "chapter": "BAB 14",
    "pack": "per-bab",
    "type": "studi-kasus"
  }
];

export const uasStudyBab6To14Questions = [
  {
    "id": 421,
    "text": "[Kasus] Pasien pascaoperasi sulit tidur karena lampu lorong menyala terang sepanjang malam. Perawat menutup tirai dan mengatur pencahayaan tanpa mengurangi keselamatan observasi. Prinsip Nightingale yang paling tampak adalah...",
    "options": [
      "Membatasi semua interaksi pasien dengan lingkungan",
      "Menganggap cahaya tidak berpengaruh terhadap pemulihan",
      "Menggantikan seluruh kebutuhan pasien dengan teknologi",
      "Mengelola lingkungan agar mendukung pemulihan dan istirahat",
      "Mengutamakan tindakan invasif daripada kondisi ruang"
    ],
    "correct": 3,
    "answerText": "Mengelola lingkungan agar mendukung pemulihan dan istirahat",
    "explanation": "Nightingale menempatkan lingkungan sebagai faktor penting dalam pemulihan. Pencahayaan perlu diatur sesuai kebutuhan istirahat, namun keselamatan dan observasi tetap dijaga.",
    "chapter": "BAB 6",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 422,
    "text": "[Kasus] Di ruang rawat ditemukan bau tidak sedap, tempat sampah penuh, dan lantai lembap. Perawat mengoordinasikan pembuangan sampah, pembersihan, dan pengeringan area. Tindakan ini terutama mengarah pada...",
    "options": [
      "Penguatan garis pertahanan normal",
      "Peningkatan efikasi diri pasien",
      "Fasilitasi hubungan interpersonal",
      "Pemberian dukungan edukatif untuk kemandirian",
      "Kebersihan lingkungan dan pengendalian kondisi yang mengganggu kesehatan"
    ],
    "correct": 4,
    "answerText": "Kebersihan lingkungan dan pengendalian kondisi yang mengganggu kesehatan",
    "explanation": "Nightingale menekankan kebersihan ruang dan lingkungan sebagai faktor yang dapat memperburuk atau mendukung kesehatan. Pengelolaan sampah, kelembapan, dan kebersihan mengurangi kondisi yang merugikan.",
    "chapter": "BAB 6",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 423,
    "text": "[Kasus] Pasien mengeluh mual karena aroma makanan dari ruang sebelah. Perawat mencari sumber bau dan memperbaiki ventilasi. Keputusan ini sejalan dengan pemikiran Nightingale bahwa...",
    "options": [
      "Udara dan bau lingkungan dapat memengaruhi kenyamanan serta kondisi pasien",
      "Perawat harus menghindari pengamatan perubahan lingkungan",
      "Lingkungan hanya berarti hubungan sosial",
      "Ventilasi tidak termasuk tanggung jawab perawatan",
      "Bau hanya perlu diatasi bila pasien meminta obat"
    ],
    "correct": 0,
    "answerText": "Udara dan bau lingkungan dapat memengaruhi kenyamanan serta kondisi pasien",
    "explanation": "Nightingale memasukkan udara segar dan ventilasi sebagai faktor lingkungan. Menghilangkan sumber bau dan memperbaiki sirkulasi dapat membantu kenyamanan pasien.",
    "chapter": "BAB 6",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 424,
    "text": "[Kasus] Seorang pasien diare tinggal di ruang dengan akses air bersih terbatas. Perawat mengutamakan ketersediaan air aman untuk minum dan kebersihan. Aspek lingkungan yang sedang diprioritaskan adalah...",
    "options": [
      "Penerimaan peran sosial",
      "Dukungan interpersonal",
      "Air bersih",
      "Komitmen terhadap aktivitas fisik",
      "Pencapaian transendensi"
    ],
    "correct": 2,
    "answerText": "Air bersih",
    "explanation": "Air bersih merupakan salah satu unsur lingkungan penting dalam teori Nightingale. Ketersediaannya berkaitan dengan hidrasi dan kebersihan.",
    "chapter": "BAB 6",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 425,
    "text": "[Kasus] Pasien mengeluh haus, tetapi gelas minumnya sering kosong karena letaknya jauh dari jangkauan. Perawat menempatkan air pada posisi aman dan mudah dijangkau. Prinsip yang paling sesuai adalah...",
    "options": [
      "Menghindari bantuan sederhana karena tidak bersifat teknis",
      "Menganggap kehausan sebagai masalah psikologis semata",
      "Meminta pasien beradaptasi tanpa mengubah lingkungan",
      "Menambah tindakan tanpa mengkaji hambatan",
      "Menyesuaikan lingkungan dengan kebutuhan nyata pasien"
    ],
    "correct": 4,
    "answerText": "Menyesuaikan lingkungan dengan kebutuhan nyata pasien",
    "explanation": "Lingkungan perlu diatur agar mendukung kebutuhan pasien. Akses minum yang aman dan mudah dijangkau merupakan penyesuaian praktis yang dapat mencegah hambatan pemenuhan kebutuhan.",
    "chapter": "BAB 6",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 426,
    "text": "[Kasus] Seorang pasien mengeluh suara percakapan petugas mengganggu tidur. Perawat mengingatkan tim untuk mengurangi kebisingan, terutama pada jam istirahat. Ini menunjukkan perhatian terhadap...",
    "options": [
      "Peningkatan beban sensorik",
      "Pengabaian kenyamanan psikologis",
      "Pemisahan pasien dari seluruh komunikasi",
      "Pengurangan dukungan keluarga",
      "Pengendalian kebisingan sebagai bagian dari lingkungan pemulihan"
    ],
    "correct": 4,
    "answerText": "Pengendalian kebisingan sebagai bagian dari lingkungan pemulihan",
    "explanation": "Nightingale menganggap kebisingan sebagai faktor lingkungan yang dapat mengganggu istirahat. Mengelola suara membantu menjaga kenyamanan dan pemulihan.",
    "chapter": "BAB 6",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 427,
    "text": "[Kasus] Perawat melihat pasien tampak lebih nyaman setelah tempat tidur dirapikan, seprai diganti, dan posisi bantal disesuaikan. Hal tersebut menegaskan pentingnya...",
    "options": [
      "Pencegahan semua stresor melalui edukasi",
      "Penggunaan teori sistem saja",
      "Penentuan nilai spiritual pasien",
      "Pengaturan peran sosial pasien",
      "Kebersihan dan penataan tempat tidur"
    ],
    "correct": 4,
    "answerText": "Kebersihan dan penataan tempat tidur",
    "explanation": "Kerapian, kebersihan, dan kenyamanan tempat tidur merupakan bagian dari lingkungan langsung pasien. Hal sederhana dapat memengaruhi kenyamanan dan istirahat.",
    "chapter": "BAB 6",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 428,
    "text": "[Kasus] Seorang pasien menolak makan karena makanan datang dalam keadaan dingin dan tidak menarik. Perawat berkoordinasi agar makanan disajikan sesuai suhu serta kondisi pasien. Fokus teori Nightingale yang relevan adalah...",
    "options": [
      "Mewajibkan pasien menghabiskan semua makanan",
      "Pemenuhan nutrisi dengan memperhatikan penyajian dan lingkungan makan",
      "Mengutamakan aturan dapur daripada respons pasien",
      "Mengganti makanan tanpa menilai kebutuhan diet",
      "Menganggap nutrisi tidak berkaitan dengan keperawatan lingkungan"
    ],
    "correct": 1,
    "answerText": "Pemenuhan nutrisi dengan memperhatikan penyajian dan lingkungan makan",
    "explanation": "Nightingale memperhatikan nutrisi dan bagaimana lingkungan mendukung pasien untuk makan. Penyajian yang sesuai dapat membantu asupan tanpa mengabaikan diet yang ditetapkan.",
    "chapter": "BAB 6",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 429,
    "text": "[Kasus] Perawat mencatat bahwa pasien lebih sering batuk ketika jendela ditutup dan ruangan terasa pengap. Sebelum mengambil tindakan, perawat memeriksa kondisi ventilasi, suhu, serta kemungkinan paparan yang membahayakan. Ini menunjukkan penggunaan...",
    "options": [
      "Asumsi bahwa jendela harus selalu dibuka tanpa pertimbangan",
      "Keputusan berdasarkan kebiasaan pribadi perawat",
      "Pengabaian data pasien",
      "Observasi sistematis terhadap kondisi lingkungan dan respons pasien",
      "Fokus hanya pada diagnosis medis"
    ],
    "correct": 3,
    "answerText": "Observasi sistematis terhadap kondisi lingkungan dan respons pasien",
    "explanation": "Nightingale menekankan observasi terhadap pasien dan lingkungan. Tindakan lingkungan harus disesuaikan dengan kondisi klinis, keamanan, dan respons pasien, bukan aturan kaku.",
    "chapter": "BAB 6",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 430,
    "text": "[Kasus] Pada bangsal dengan pasien imunosupresi, perawat mengatur kebersihan permukaan yang sering disentuh dan alur pembuangan linen kotor. Tindakan ini memperlihatkan bahwa...",
    "options": [
      "Lingkungan fisik dapat menjadi sumber risiko yang perlu dikelola",
      "Kebersihan cukup dilakukan ketika tampak kotor",
      "Semua penyakit berasal dari kualitas udara",
      "Perawatan lingkungan tidak relevan bagi pasien rentan",
      "Pencegahan hanya menjadi tugas petugas kebersihan"
    ],
    "correct": 0,
    "answerText": "Lingkungan fisik dapat menjadi sumber risiko yang perlu dikelola",
    "explanation": "Lingkungan fisik yang tidak terkelola dapat meningkatkan paparan risiko. Perawat berperan mengidentifikasi dan mengoordinasikan tindakan pencegahan di area perawatan.",
    "chapter": "BAB 6",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 431,
    "text": "[Kasus] Pasien bekerja di lahan pertanian dan terpapar panas serta debu. Perawat mengkaji akses air, tempat berteduh, pakaian pelindung, dan kebiasaan istirahat. Pengembangan teori Nightingale pada konteks ini menekankan...",
    "options": [
      "Pengabaian konteks pekerjaan karena teori hanya untuk rumah sakit",
      "Pemberian edukasi tanpa menilai kondisi lapangan",
      "Penggantian peran perawat oleh aturan industri",
      "Fokus pada penyakit setelah muncul saja",
      "Keterkaitan kondisi lingkungan kerja dengan kesehatan manusia"
    ],
    "correct": 4,
    "answerText": "Keterkaitan kondisi lingkungan kerja dengan kesehatan manusia",
    "explanation": "Prinsip lingkungan dapat diterapkan pada berbagai konteks, termasuk tempat kerja. Penilaian paparan, air, panas, dan perlindungan membantu mengidentifikasi kondisi yang memengaruhi kesehatan.",
    "chapter": "BAB 6",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 432,
    "text": "[Kasus] Perawat mengubah posisi pasien agar memperoleh cahaya alami pada siang hari, tetapi memastikan pasien tidak silau. Prinsip yang digunakan adalah...",
    "options": [
      "Memanfaatkan cahaya secara sesuai dengan kebutuhan individual",
      "Menghindari cahaya alami bagi seluruh pasien",
      "Menganggap cahaya hanya berfungsi untuk melihat",
      "Menggunakan cahaya sebanyak mungkin tanpa batas",
      "Membiarkan pasien menyesuaikan diri tanpa bantuan"
    ],
    "correct": 0,
    "answerText": "Memanfaatkan cahaya secara sesuai dengan kebutuhan individual",
    "explanation": "Cahaya merupakan salah satu faktor lingkungan yang diperhatikan Nightingale. Pengaturan perlu disesuaikan agar memberi manfaat tanpa menimbulkan silau atau mengganggu istirahat.",
    "chapter": "BAB 6",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 433,
    "text": "[Kasus] Dalam evaluasi pasien, perawat membandingkan kondisi sebelum dan sesudah ruangan dibersihkan serta ventilasi diperbaiki. Tujuan pengamatan ini adalah...",
    "options": [
      "Membuktikan satu intervensi pasti menyembuhkan penyakit",
      "Menyatakan lingkungan sebagai satu-satunya penyebab penyakit",
      "Menggantikan pengkajian seluruh kebutuhan pasien",
      "Menilai hubungan perubahan lingkungan dengan respons pasien",
      "Menentukan hasil tanpa data"
    ],
    "correct": 3,
    "answerText": "Menilai hubungan perubahan lingkungan dengan respons pasien",
    "explanation": "Observasi sebelum-sesudah dapat membantu perawat menilai dampak penyesuaian lingkungan. Hasilnya perlu ditafsirkan bersama faktor klinis lain dan tidak boleh dianggap sebagai bukti sebab tunggal.",
    "chapter": "BAB 6",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 434,
    "text": "[Kasus] Pada malam hari, keluarga ingin menyalakan televisi keras-keras untuk menemani pasien. Perawat menjelaskan kebutuhan istirahat dan menawarkan alternatif suara pelan dengan persetujuan pasien. Keputusan ini mencerminkan...",
    "options": [
      "Menyeimbangkan dukungan sosial dengan kebutuhan lingkungan yang tenang",
      "Menghindari komunikasi terapeutik",
      "Menganggap suara tidak pernah memengaruhi istirahat",
      "Mementingkan kenyamanan keluarga daripada pasien",
      "Melarang keluarga terlibat dalam perawatan"
    ],
    "correct": 0,
    "answerText": "Menyeimbangkan dukungan sosial dengan kebutuhan lingkungan yang tenang",
    "explanation": "Lingkungan sosial juga perlu dikelola secara bijak. Perawat tidak harus memutus dukungan keluarga, tetapi membantu menyesuaikannya agar tidak mengganggu istirahat pasien.",
    "chapter": "BAB 6",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 435,
    "text": "[Kasus] Pasien mengeluh mual ketika bau desinfektan sangat kuat setelah pembersihan. Perawat mengoordinasikan pemilihan waktu dan ventilasi yang tepat tanpa mengurangi standar kebersihan. Ini merupakan contoh...",
    "options": [
      "Mengganti seluruh perawatan dengan terapi relaksasi",
      "Menghapus prosedur kebersihan",
      "Penyesuaian praktik kebersihan agar tetap aman dan dapat ditoleransi pasien",
      "Menilai keluhan sebagai ketidakpatuhan pasien",
      "Membiarkan paparan karena pasien harus terbiasa"
    ],
    "correct": 2,
    "answerText": "Penyesuaian praktik kebersihan agar tetap aman dan dapat ditoleransi pasien",
    "explanation": "Prinsip lingkungan harus diterapkan dengan memperhatikan respons pasien. Kebersihan tetap dijaga, tetapi waktu, ventilasi, dan cara pelaksanaan dapat disesuaikan.",
    "chapter": "BAB 6",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 436,
    "text": "[Kasus] Pasien dengan gangguan mobilitas tidak dapat membuka jendela sendiri. Perawat memeriksa apakah ventilasi ruangan memadai dan meminta bantuan fasilitas bila diperlukan. Peran perawat dalam kerangka Nightingale adalah...",
    "options": [
      "Mengalihkan tanggung jawab kepada pasien",
      "Mengupayakan kondisi lingkungan yang mendukung ketika pasien tidak mampu mengubahnya sendiri",
      "Mengabaikan lingkungan karena pasien tidak mandiri",
      "Menunggu pasien mengeluhkan semua masalah",
      "Memusatkan intervensi hanya pada obat"
    ],
    "correct": 1,
    "answerText": "Mengupayakan kondisi lingkungan yang mendukung ketika pasien tidak mampu mengubahnya sendiri",
    "explanation": "Perawat bertanggung jawab memperhatikan kondisi lingkungan dan melakukan penyesuaian yang diperlukan. Ketidakmampuan pasien mengubah lingkungan justru meningkatkan kebutuhan bantuan perawat.",
    "chapter": "BAB 6",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 437,
    "text": "Dalam teori Nightingale, lingkungan yang baik terutama dipandang sebagai...",
    "options": [
      "Kondisi yang dapat dimanipulasi untuk membantu proses pemulihan alami tubuh",
      "Komponen yang hanya berisi hubungan interpersonal",
      "Faktor yang tidak berkaitan dengan kesehatan",
      "Pengganti seluruh proses biologis tubuh",
      "Kumpulan aturan yang sama untuk semua pasien"
    ],
    "correct": 0,
    "answerText": "Kondisi yang dapat dimanipulasi untuk membantu proses pemulihan alami tubuh",
    "explanation": "Lingkungan yang mendukung membantu pasien menggunakan kemampuan pemulihan tubuhnya. Perawat mengatur faktor seperti udara, kebersihan, cahaya, suara, nutrisi, dan tempat tidur.",
    "chapter": "BAB 6",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 438,
    "text": "[Kasus] Pasien pneumonia dapat makan sendiri, tetapi cepat lelah saat mandi dan berpakaian. Perawat membantu hanya pada aktivitas yang belum mampu dilakukan. Prinsip Henderson yang paling sesuai adalah...",
    "options": [
      "Mengutamakan kenyamanan perawat daripada kemampuan pasien",
      "Mengambil alih seluruh aktivitas meskipun pasien mampu",
      "Membantu pemenuhan kebutuhan sampai pasien memperoleh kembali kemandirian",
      "Membatasi pasien melakukan aktivitas mandiri",
      "Menunda bantuan sampai pasien gagal melakukan semua aktivitas"
    ],
    "correct": 2,
    "answerText": "Membantu pemenuhan kebutuhan sampai pasien memperoleh kembali kemandirian",
    "explanation": "Henderson menekankan bantuan untuk memenuhi kebutuhan dasar agar individu memperoleh kembali kemandirian secepat mungkin. Bantuan diberikan sesuai kekurangan kekuatan, kemauan, atau pengetahuan.",
    "chapter": "BAB 7",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 439,
    "text": "[Kasus] Pasien pascastroke memahami cara menggunakan alat bantu berjalan, tetapi belum memiliki kekuatan cukup untuk berpindah. Menurut Henderson, bantuan perawat terutama menggantikan kekurangan...",
    "options": [
      "Kemauan",
      "Pengetahuan",
      "Dukungan organisasi",
      "Nilai budaya",
      "Kekuatan"
    ],
    "correct": 4,
    "answerText": "Kekuatan",
    "explanation": "Henderson menjelaskan bantuan perawat ketika individu kurang memiliki kekuatan, kemauan, atau pengetahuan. Dalam kasus ini, kendala yang dijelaskan adalah kekuatan fisik.",
    "chapter": "BAB 7",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 440,
    "text": "[Kasus] Pasien diabetes sebenarnya mampu menjaga pola makan, tetapi tidak memahami kandungan gula pada label pangan. Bantuan perawat terutama ditujukan untuk memenuhi kekurangan...",
    "options": [
      "Pengetahuan",
      "Kemauan untuk hidup",
      "Lingkungan fisik",
      "Kekuatan otot",
      "Peran sosial"
    ],
    "correct": 0,
    "answerText": "Pengetahuan",
    "explanation": "Kurangnya pemahaman label pangan menunjukkan kekurangan pengetahuan. Edukasi dan latihan membaca label dapat membantu pasien mengambil keputusan mandiri.",
    "chapter": "BAB 7",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 441,
    "text": "[Kasus] Pasien depresi menyatakan tidak memiliki semangat untuk mandi meskipun secara fisik mampu. Setelah membangun motivasi secara bertahap, pasien mulai berpartisipasi. Kebutuhan yang dibantu terutama berkaitan dengan...",
    "options": [
      "Kemauan",
      "Ketersediaan alat",
      "Pengetahuan prosedural",
      "Kekuatan fisik",
      "Peran keluarga"
    ],
    "correct": 0,
    "answerText": "Kemauan",
    "explanation": "Henderson menyoroti kemauan sebagai salah satu unsur yang dapat membatasi kemandirian. Dukungan perawat membantu pasien menemukan kembali motivasi tanpa memaksa.",
    "chapter": "BAB 7",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 442,
    "text": "[Kasus] Pasien dirawat di ruang isolasi dan merasa tidak memiliki kesempatan berkomunikasi dengan keluarga. Perawat menjadwalkan panggilan video yang aman. Kebutuhan Henderson yang paling relevan adalah...",
    "options": [
      "Mempertahankan suhu tubuh",
      "Menghindari bahaya lingkungan",
      "Berkomunikasi dengan orang lain dan mengekspresikan emosi atau kebutuhan",
      "Memilih pakaian yang sesuai",
      "Belajar dan memuaskan rasa ingin tahu saja"
    ],
    "correct": 2,
    "answerText": "Berkomunikasi dengan orang lain dan mengekspresikan emosi atau kebutuhan",
    "explanation": "Kebutuhan berkomunikasi mencakup menyampaikan perasaan, kebutuhan, ketakutan, dan pendapat. Teknologi dapat membantu memenuhi kebutuhan tersebut bila privasi dijaga.",
    "chapter": "BAB 7",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 443,
    "text": "[Kasus] Pasien lansia dapat makan sendiri tetapi tidak mampu memotong makanan karena tremor. Perawat memotong makanan lalu membiarkan pasien menyuap sendiri. Intervensi ini menunjukkan...",
    "options": [
      "Penggantian seluruh fungsi pasien",
      "Tindakan yang tidak sesuai karena perawat seharusnya tidak membantu",
      "Bantuan parsial yang mempertahankan kemampuan pasien",
      "Pengabaian kebutuhan nutrisi",
      "Ketergantungan total sebagai tujuan perawatan"
    ],
    "correct": 2,
    "answerText": "Bantuan parsial yang mempertahankan kemampuan pasien",
    "explanation": "Perawat memberikan bantuan sesuai bagian yang tidak mampu dilakukan pasien, sambil mempertahankan kemampuan yang masih ada. Ini mendukung kemandirian dan harga diri.",
    "chapter": "BAB 7",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 444,
    "text": "[Kasus] Pasien akan pulang dan mampu melakukan perawatan luka setelah demonstrasi serta latihan. Evaluasi paling sesuai dengan tujuan Henderson adalah...",
    "options": [
      "Pasien meminta perawat tetap melakukan seluruh perawatan",
      "Pasien menjalankan tindakan tanpa memahami keselamatan",
      "Pasien mampu melakukan aktivitas perawatan yang sebelumnya membutuhkan bantuan",
      "Pasien tidak lagi bertanya kepada tenaga kesehatan",
      "Pasien menghafal istilah tanpa mampu mempraktikkan"
    ],
    "correct": 2,
    "answerText": "Pasien mampu melakukan aktivitas perawatan yang sebelumnya membutuhkan bantuan",
    "explanation": "Tujuan bantuan adalah kemandirian. Demonstrasi dan latihan perlu diikuti penilaian kemampuan melakukan tindakan dengan benar dan aman.",
    "chapter": "BAB 7",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 445,
    "text": "[Kasus] Pasien beragama tertentu meminta waktu untuk menjalankan ibadah sebelum prosedur yang dapat dijadwalkan. Perawat mengatur waktu dengan tetap memperhatikan keamanan klinis. Kebutuhan yang diperhatikan adalah...",
    "options": [
      "Beribadah sesuai keyakinan dan nilai",
      "Menghindari bahaya fisik saja",
      "Beristirahat dan tidur",
      "Memilih pakaian sesuai suhu",
      "Makan dan minum"
    ],
    "correct": 0,
    "answerText": "Beribadah sesuai keyakinan dan nilai",
    "explanation": "Salah satu kebutuhan dasar Henderson berkaitan dengan beribadah sesuai keyakinan. Perawat perlu menghormati kebutuhan spiritual selama tidak menimbulkan risiko yang tidak dapat diterima.",
    "chapter": "BAB 7",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 446,
    "text": "[Kasus] Pasien merasa tidak berguna karena tidak dapat bekerja selama pemulihan. Perawat mengajak pasien memilih aktivitas ringan yang sesuai kemampuannya dan memberi rasa pencapaian. Kebutuhan Henderson yang paling terkait adalah...",
    "options": [
      "Mempertahankan suhu tubuh",
      "Makan dan minum cukup",
      "Menghindari bahaya",
      "Bernapas secara normal",
      "Bekerja sehingga merasa mencapai sesuatu"
    ],
    "correct": 4,
    "answerText": "Bekerja sehingga merasa mencapai sesuatu",
    "explanation": "Henderson memasukkan kebutuhan untuk bekerja atau melakukan aktivitas yang memberi rasa pencapaian. Aktivitas perlu disesuaikan dengan kemampuan dan kondisi pasien.",
    "chapter": "BAB 7",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 447,
    "text": "[Kasus] Perawat mengajarkan pasien menggunakan teknik batuk efektif, lalu meminta pasien mempraktikkan kembali. Kebutuhan dasar yang dituju secara langsung adalah...",
    "options": [
      "Berkomunikasi",
      "Beribadah sesuai keyakinan",
      "Bekerja dan merasa mencapai sesuatu",
      "Bernapas secara normal",
      "Berpakaian dan membuka pakaian"
    ],
    "correct": 3,
    "answerText": "Bernapas secara normal",
    "explanation": "Latihan batuk efektif membantu pasien membersihkan jalan napas dan mendukung fungsi pernapasan. Ini berhubungan langsung dengan kebutuhan bernapas secara normal.",
    "chapter": "BAB 7",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 448,
    "text": "[Kasus] Pasien mengalami demam dan menggigil. Perawat menyesuaikan pakaian serta suhu ruangan dan memantau respons tubuh. Kebutuhan yang paling dekat dengan intervensi tersebut adalah...",
    "options": [
      "Memilih aktivitas rekreasi",
      "Belajar dan memuaskan rasa ingin tahu",
      "Berkomunikasi dengan orang lain",
      "Mempertahankan suhu tubuh dalam batas normal dengan menyesuaikan pakaian dan lingkungan",
      "Bekerja dan mencapai sesuatu"
    ],
    "correct": 3,
    "answerText": "Mempertahankan suhu tubuh dalam batas normal dengan menyesuaikan pakaian dan lingkungan",
    "explanation": "Henderson memasukkan pengaturan suhu tubuh melalui penyesuaian pakaian dan lingkungan. Pemantauan memastikan tindakan sesuai respons pasien.",
    "chapter": "BAB 7",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 449,
    "text": "[Kasus] Pasien baru pertama kali menggunakan inhaler dan belum tahu teknik yang benar. Perawat menjelaskan, mendemonstrasikan, lalu meminta pasien mengulang. Dalam tujuan Henderson, tindakan ini terutama...",
    "options": [
      "Menggantikan seluruh tindakan pasien selamanya",
      "Memusatkan asuhan pada kenyamanan perawat",
      "Mengatasi kekurangan pengetahuan agar pasien lebih mandiri",
      "Meningkatkan ketergantungan terhadap tenaga kesehatan",
      "Mengurangi kebutuhan pemahaman pasien"
    ],
    "correct": 2,
    "answerText": "Mengatasi kekurangan pengetahuan agar pasien lebih mandiri",
    "explanation": "Henderson mengarahkan perawat untuk membantu ketika pasien kurang pengetahuan. Demonstrasi dan return demonstration meningkatkan kemampuan mandiri.",
    "chapter": "BAB 7",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 450,
    "text": "[Kasus] Pasien rawat inap tidak bergerak sepanjang hari karena tidak ada kegiatan yang sesuai. Perawat mengatur aktivitas rekreasi sederhana sesuai kondisi. Kebutuhan yang disentuh adalah...",
    "options": [
      "Mempertahankan suhu tubuh",
      "Bernapas secara normal",
      "Menghindari komunikasi",
      "Menghilangkan seluruh tanggung jawab",
      "Bermain atau berpartisipasi dalam berbagai bentuk rekreasi"
    ],
    "correct": 4,
    "answerText": "Bermain atau berpartisipasi dalam berbagai bentuk rekreasi",
    "explanation": "Henderson memasukkan kebutuhan rekreasi. Aktivitas yang sesuai dapat mendukung kesejahteraan dan mengurangi kebosanan selama perawatan.",
    "chapter": "BAB 7",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 451,
    "text": "[Kasus] Pasien tidak bisa tidur karena jadwal pemeriksaan dan suara bising berulang. Perawat menata jadwal tindakan yang dapat diatur dan mengurangi gangguan. Kebutuhan yang sedang diprioritaskan adalah...",
    "options": [
      "Tidur dan istirahat",
      "Beribadah",
      "Bekerja dan mencapai sesuatu",
      "Belajar dan rasa ingin tahu",
      "Memilih pakaian"
    ],
    "correct": 0,
    "answerText": "Tidur dan istirahat",
    "explanation": "Tidur dan istirahat merupakan kebutuhan dasar. Mengurangi gangguan yang dapat dicegah membantu pasien memperoleh istirahat yang cukup.",
    "chapter": "BAB 7",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 452,
    "text": "[Kasus] Pasien tidak memakai alas kaki ketika berjalan ke kamar mandi karena tidak mengetahui risiko terpeleset. Perawat menjelaskan dan menyiapkan alas kaki antiselip. Kebutuhan Henderson yang paling relevan adalah...",
    "options": [
      "Berkomunikasi dengan orang lain",
      "Mencapai prestasi kerja",
      "Menghindari bahaya di lingkungan dan mencegah cedera",
      "Menyalurkan spiritualitas",
      "Memenuhi kebutuhan rekreasi"
    ],
    "correct": 2,
    "answerText": "Menghindari bahaya di lingkungan dan mencegah cedera",
    "explanation": "Menghindari bahaya termasuk kebutuhan dasar yang berkaitan dengan keselamatan. Edukasi dan penataan alat bantu menurunkan risiko cedera.",
    "chapter": "BAB 7",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 453,
    "text": "[Kasus] Perawat selalu memandikan pasien meskipun pasien mampu mandi sendiri dengan kursi khusus. Akibatnya pasien kehilangan kesempatan berlatih. Kritik yang paling sesuai berdasarkan Henderson adalah...",
    "options": [
      "Bantuan berlebihan dapat menghambat kemandirian pasien",
      "Kemandirian tidak termasuk tujuan asuhan",
      "Pasien sebaiknya tidak melakukan aktivitas selama dirawat",
      "Perawat harus selalu mengambil alih kebutuhan dasar",
      "Semua pasien harus menerima bantuan dengan jumlah sama"
    ],
    "correct": 0,
    "answerText": "Bantuan berlebihan dapat menghambat kemandirian pasien",
    "explanation": "Henderson menekankan kemandirian. Bantuan yang tidak diperlukan dapat mengurangi kesempatan pasien mempertahankan atau membangun kembali kemampuan.",
    "chapter": "BAB 7",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 454,
    "text": "[Kasus] Pasien memiliki kebiasaan berpakaian tertentu karena budaya dan merasa tidak nyaman dengan pilihan yang disediakan. Perawat berdiskusi untuk mencari pakaian yang aman dan sesuai. Sikap ini menunjukkan bahwa...",
    "options": [
      "Budaya tidak berkaitan dengan praktik sehari-hari",
      "Pasien wajib mengikuti pilihan pribadi perawat",
      "Perawat dapat mengabaikan kenyamanan selama pakaian tersedia",
      "Kebutuhan dasar selalu memiliki cara pemenuhan yang identik",
      "Pemenuhan kebutuhan dasar harus mempertimbangkan preferensi dan nilai individu"
    ],
    "correct": 4,
    "answerText": "Pemenuhan kebutuhan dasar harus mempertimbangkan preferensi dan nilai individu",
    "explanation": "Kebutuhan berpakaian merupakan kebutuhan dasar, tetapi cara pemenuhannya dapat dipengaruhi budaya, nilai, kenyamanan, dan kondisi fisik pasien.",
    "chapter": "BAB 7",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 455,
    "text": "[Kasus] Pasien gagal jantung memahami anjuran pembatasan cairan, tetapi tidak mampu mengatur catatan minum harian dan membutuhkan bantuan penuh pada tahap awal. Sistem keperawatan Orem yang paling sesuai adalah...",
    "options": [
      "Sistem rujukan komunitas",
      "Sistem dukungan-edukasi",
      "Sistem kompensasi sebagian",
      "Sistem penguatan adaptasi",
      "Sistem kompensasi penuh"
    ],
    "correct": 4,
    "answerText": "Sistem kompensasi penuh",
    "explanation": "Dalam sistem kompensasi penuh, perawat melakukan sebagian besar atau seluruh tindakan perawatan diri yang belum dapat dilakukan pasien. Tingkat bantuan dievaluasi kembali sesuai kemampuan.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 456,
    "text": "[Kasus] Pasien pascaoperasi mampu menyikat gigi dan makan, tetapi membutuhkan bantuan untuk berpindah dan mandi. Sistem Orem yang paling sesuai adalah...",
    "options": [
      "Sistem kompensasi sebagian",
      "Sistem kompensasi penuh",
      "Sistem dukungan-edukasi saja",
      "Sistem pengawasan tanpa bantuan",
      "Tidak memerlukan sistem keperawatan"
    ],
    "correct": 0,
    "answerText": "Sistem kompensasi sebagian",
    "explanation": "Pasien masih mampu melakukan sebagian kebutuhan perawatan diri, tetapi membutuhkan bantuan pada kegiatan tertentu. Perawat dan pasien berbagi tindakan sesuai kemampuan.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 457,
    "text": "[Kasus] Pasien hipertensi secara fisik mampu mengukur tekanan darah dan menyiapkan obat, tetapi belum memahami cara melakukannya dengan benar. Perawat mengajar serta membimbing. Sistem Orem yang paling sesuai adalah...",
    "options": [
      "Sistem kompensasi sebagian",
      "Sistem dukungan-edukasi",
      "Sistem kompensasi penuh",
      "Sistem isolasi",
      "Sistem substitusi permanen"
    ],
    "correct": 1,
    "answerText": "Sistem dukungan-edukasi",
    "explanation": "Pada sistem dukungan-edukasi, pasien mampu melakukan tindakan perawatan diri tetapi membutuhkan pengetahuan, bimbingan, atau dukungan agar dapat melakukannya dengan benar.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 458,
    "text": "[Kasus] Kebutuhan pasien untuk makan, minum, istirahat, dan menjaga keseimbangan aktivitas-istirahat dianalisis dalam teori Orem sebagai...",
    "options": [
      "Kebutuhan perawatan diri perkembangan",
      "Kebutuhan penyimpangan kesehatan",
      "Kebutuhan supervisi klinis",
      "Kebutuhan perawatan diri universal",
      "Kebutuhan terapeutik khusus rumah sakit"
    ],
    "correct": 3,
    "answerText": "Kebutuhan perawatan diri universal",
    "explanation": "Kebutuhan universal berlaku bagi manusia secara umum, seperti udara, air, makanan, eliminasi, aktivitas-istirahat, interaksi sosial, dan pencegahan bahaya.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 459,
    "text": "[Kasus] Remaja mengalami kesulitan menyesuaikan diri dengan perubahan pubertas dan tanggung jawab baru. Dalam teori Orem, kebutuhan ini termasuk...",
    "options": [
      "Kebutuhan kompensasi penuh",
      "Kebutuhan perawatan diri perkembangan",
      "Kebutuhan penyimpangan kesehatan",
      "Kebutuhan organisasi",
      "Kebutuhan universal semata"
    ],
    "correct": 1,
    "answerText": "Kebutuhan perawatan diri perkembangan",
    "explanation": "Kebutuhan perkembangan berkaitan dengan tahap kehidupan dan perubahan yang perlu dihadapi individu. Pubertas dan perubahan tanggung jawab merupakan contoh situasi perkembangan.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 460,
    "text": "[Kasus] Pasien baru didiagnosis diabetes dan harus belajar memantau gula darah serta mengelola pengobatan akibat kondisi penyakitnya. Ini terutama termasuk...",
    "options": [
      "Kebutuhan perkembangan normal",
      "Kebutuhan universal",
      "Kebutuhan perawatan diri akibat penyimpangan kesehatan",
      "Kebutuhan interaksi sosial saja",
      "Kebutuhan lingkungan fisik semata"
    ],
    "correct": 2,
    "answerText": "Kebutuhan perawatan diri akibat penyimpangan kesehatan",
    "explanation": "Kebutuhan penyimpangan kesehatan muncul akibat penyakit atau penanganannya, termasuk mencari bantuan, memahami terapi, dan menyesuaikan perilaku dengan kondisi kesehatan.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 461,
    "text": "[Kasus] Perawat menilai pasien mampu melakukan perawatan diri sebanyak dua tindakan dari lima tindakan yang dibutuhkan. Perbandingan yang menunjukkan adanya kesenjangan disebut...",
    "options": [
      "Kebutuhan rekreasi",
      "Umpan balik sistem",
      "Efikasi diri",
      "Defisit perawatan diri",
      "Perilaku promosi kesehatan"
    ],
    "correct": 3,
    "answerText": "Defisit perawatan diri",
    "explanation": "Defisit perawatan diri terjadi ketika kemampuan perawatan diri tidak mencukupi tuntutan perawatan diri terapeutik. Kesenjangan tersebut menjadi alasan perlunya bantuan keperawatan.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 462,
    "text": "[Kasus] Pasien memiliki kemampuan merawat diri, tetapi kebutuhan perawatan selama sakit lebih besar daripada kemampuan yang tersedia. Dalam teori Orem, kebutuhan total tersebut dikenal sebagai...",
    "options": [
      "Sistem dukungan-edukasi",
      "Tuntutan perawatan diri terapeutik",
      "Agensi perawatan diri",
      "Agen perawatan dependen",
      "Faktor pengondisian dasar"
    ],
    "correct": 1,
    "answerText": "Tuntutan perawatan diri terapeutik",
    "explanation": "Tuntutan perawatan diri terapeutik merupakan keseluruhan tindakan yang perlu dilakukan untuk memenuhi kebutuhan perawatan diri pada kondisi tertentu. Perawat membandingkannya dengan kemampuan pasien.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 463,
    "text": "[Kasus] Seorang ayah merawat anak dengan disabilitas dan melakukan tindakan perawatan yang belum mampu dilakukan anak. Dalam konsep Orem, ayah tersebut menjalankan peran...",
    "options": [
      "Agen perawatan diri pasien",
      "Agen perawatan dependen",
      "Faktor lingkungan nonmanusia",
      "Perawat profesional secara otomatis",
      "Sistem kompensasi penuh"
    ],
    "correct": 1,
    "answerText": "Agen perawatan dependen",
    "explanation": "Agen perawatan dependen adalah orang yang memberikan perawatan kepada individu yang bergantung, misalnya orang tua yang membantu anak. Peran ini berbeda dari kemampuan perawatan diri individu sendiri.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 464,
    "text": "[Kasus] Pasien mampu menyuntik insulin tetapi ragu karena takut jarum. Perawat mendemonstrasikan teknik, memberi kesempatan latihan, dan memberikan dukungan. Kebutuhan yang paling tepat adalah...",
    "options": [
      "Mengalihkan seluruh tanggung jawab kepada keluarga",
      "Dukungan dan edukasi untuk meningkatkan kemampuan perawatan diri",
      "Menganggap pasien tidak memiliki kapasitas belajar",
      "Mengambil alih semua tindakan secara permanen",
      "Menghentikan terapi karena pasien ragu"
    ],
    "correct": 1,
    "answerText": "Dukungan dan edukasi untuk meningkatkan kemampuan perawatan diri",
    "explanation": "Pasien memiliki kemampuan dasar tetapi memerlukan bimbingan dan dukungan. Sistem dukungan-edukasi meningkatkan kemampuan agar pasien dapat melakukan tindakan dengan aman.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 465,
    "text": "[Kasus] Perawat menilai usia, status perkembangan, kondisi kesehatan, pola keluarga, sumber daya, dan lingkungan pasien sebelum menentukan bantuan. Dalam Orem, faktor-faktor ini disebut...",
    "options": [
      "Kebutuhan universal yang tidak berubah",
      "Sistem kompensasi penuh",
      "Faktor pengondisian dasar",
      "Tuntutan perawatan terapeutik",
      "Hasil promosi kesehatan"
    ],
    "correct": 2,
    "answerText": "Faktor pengondisian dasar",
    "explanation": "Faktor pengondisian dasar memengaruhi kebutuhan dan kemampuan perawatan diri, misalnya usia, tahap perkembangan, kesehatan, keluarga, sumber daya, serta lingkungan.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 466,
    "text": "[Kasus] Pasien lanjut usia tinggal sendiri dan tidak memiliki akses mudah untuk membeli alat bantu mandi. Perawat menilai kemampuan merawat diri tidak hanya berdasarkan kondisi tubuh, tetapi juga sumber daya. Ini tepat karena...",
    "options": [
      "Sumber daya tidak memengaruhi perawatan diri",
      "Kemampuan perawatan diri dipengaruhi faktor individu dan konteks lingkungan",
      "Orem hanya menilai kekuatan fisik",
      "Pasien harus memenuhi semua tuntutan tanpa dukungan",
      "Kebutuhan perawatan diri sama sekali tidak dipengaruhi keluarga"
    ],
    "correct": 1,
    "answerText": "Kemampuan perawatan diri dipengaruhi faktor individu dan konteks lingkungan",
    "explanation": "Teori Orem mempertimbangkan faktor pengondisian dasar dan sumber daya. Hambatan akses dapat memengaruhi kemampuan nyata seseorang untuk memenuhi kebutuhan perawatan diri.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 467,
    "text": "[Kasus] Perawat menganggap pasien gagal karena tidak menjalankan perawatan diri, padahal instruksi terlalu rumit dan tidak disesuaikan kemampuan literasinya. Perbaikan paling sesuai adalah...",
    "options": [
      "Menghentikan pendidikan kesehatan",
      "Meningkatkan tuntutan tanpa pengkajian",
      "Mengganti seluruh keputusan pasien",
      "Menyimpulkan pasien tidak mau sembuh",
      "Menilai ulang kemampuan dan menyederhanakan dukungan-edukasi sesuai pasien"
    ],
    "correct": 4,
    "answerText": "Menilai ulang kemampuan dan menyederhanakan dukungan-edukasi sesuai pasien",
    "explanation": "Defisit tidak boleh dinilai secara moral. Perawat perlu menilai kemampuan dan tuntutan secara objektif, kemudian menyesuaikan sistem bantuan serta cara edukasi.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 468,
    "text": "[Kasus] Pasien pascastroke mampu mengambil keputusan dan melakukan latihan tangan, tetapi memerlukan bantuan saat berpindah tempat tidur ke kursi. Apa yang sebaiknya dilakukan perawat?",
    "options": [
      "Mengambil alih semua aktivitas tanpa penilaian",
      "Menilai pasien hanya dari diagnosis stroke",
      "Menghentikan seluruh aktivitas perawatan diri",
      "Menyusun bantuan parsial pada aktivitas yang belum mampu dilakukan sambil mempertahankan latihan mandiri",
      "Membiarkan pasien berpindah tanpa bantuan agar cepat mandiri"
    ],
    "correct": 3,
    "answerText": "Menyusun bantuan parsial pada aktivitas yang belum mampu dilakukan sambil mempertahankan latihan mandiri",
    "explanation": "Sistem kompensasi sebagian memungkinkan pembagian tindakan antara pasien dan perawat. Kemampuan yang masih ada tetap digunakan dan bantuan diberikan pada bagian yang belum aman dilakukan.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 469,
    "text": "[Kasus] Pasien yang menjalani dialisis belum memahami pembatasan cairan dan tanda kelebihan cairan. Perawat menjelaskan alasan dan meminta pasien menyusun pencatatan harian. Fokus intervensi adalah...",
    "options": [
      "Menghilangkan kebutuhan evaluasi",
      "Meningkatkan pengetahuan dan kemampuan untuk memenuhi kebutuhan perawatan diri terkait penyakit",
      "Menggantikan fungsi ginjal pasien",
      "Mengurangi semua kegiatan sosial",
      "Memberi kompensasi penuh meskipun pasien mampu"
    ],
    "correct": 1,
    "answerText": "Meningkatkan pengetahuan dan kemampuan untuk memenuhi kebutuhan perawatan diri terkait penyakit",
    "explanation": "Kondisi dialisis menimbulkan kebutuhan perawatan diri terkait penyimpangan kesehatan. Edukasi dan latihan pencatatan dapat meningkatkan kemampuan pasien mengelola kondisi.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 470,
    "text": "[Kasus] Pasien mengatakan sanggup merawat luka, tetapi keluarga khawatir dan selalu mengambil alih. Perawat perlu...",
    "options": [
      "Memutuskan bahwa pasien tidak kompeten hanya berdasarkan kekhawatiran keluarga",
      "Melarang keluarga membantu sama sekali",
      "Mengkaji kemampuan pasien dan mendiskusikan pembagian bantuan yang mendukung keselamatan serta kemandirian",
      "Membiarkan konflik tanpa klarifikasi",
      "Menerima pengambilalihan keluarga tanpa mengkaji pasien"
    ],
    "correct": 2,
    "answerText": "Mengkaji kemampuan pasien dan mendiskusikan pembagian bantuan yang mendukung keselamatan serta kemandirian",
    "explanation": "Penentuan sistem keperawatan harus berdasarkan kemampuan dan kebutuhan pasien, bukan asumsi pihak lain. Keluarga dapat menjadi pendukung tanpa menghilangkan kemandirian pasien.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 471,
    "text": "[Kasus] Setelah edukasi, pasien dapat melakukan perawatan kaki diabetes secara mandiri dan benar. Perawat mengurangi intensitas bantuan tetapi tetap menjadwalkan evaluasi. Hal ini menunjukkan...",
    "options": [
      "Sistem bantuan dapat berubah seiring peningkatan agensi perawatan diri",
      "Peningkatan kemampuan berarti penyakit sudah sembuh",
      "Edukasi hanya berhasil jika pasien bergantung pada perawat",
      "Sistem kompensasi penuh harus dipertahankan seumur hidup",
      "Perawat tidak lagi perlu menilai risiko"
    ],
    "correct": 0,
    "answerText": "Sistem bantuan dapat berubah seiring peningkatan agensi perawatan diri",
    "explanation": "Kemampuan perawatan diri dapat meningkat, sehingga jenis dan jumlah bantuan dapat disesuaikan. Evaluasi tetap diperlukan untuk memastikan tindakan aman dan konsisten.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 472,
    "text": "Konsep agensi perawatan diri dalam teori Orem mengacu pada...",
    "options": [
      "Kemampuan keluarga menentukan terapi tanpa pasien",
      "Sistem administrasi pelayanan",
      "Jumlah tindakan yang harus dilakukan perawat",
      "Kumpulan kebutuhan rumah sakit",
      "Kemampuan individu untuk melakukan tindakan perawatan diri"
    ],
    "correct": 4,
    "answerText": "Kemampuan individu untuk melakukan tindakan perawatan diri",
    "explanation": "Agensi perawatan diri adalah kemampuan individu untuk terlibat dalam tindakan yang diperlukan guna memenuhi kebutuhan perawatan diri.",
    "chapter": "BAB 8",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 473,
    "text": "[Kasus] Pasien yang baru diamputasi mengeluh sulit menerima perubahan bentuk tubuh dan menghindari bertemu teman. Dalam model adaptasi Roy, perawat perlu menilai respons pada mode...",
    "options": [
      "Fisiologis",
      "Fungsi peran",
      "Konsep diri",
      "Interdependensi",
      "Umpan balik organisasi"
    ],
    "correct": 2,
    "answerText": "Konsep diri",
    "explanation": "Mode konsep diri berkaitan dengan keyakinan, perasaan, dan citra individu terhadap dirinya. Perubahan tubuh dapat memengaruhi identitas dan penerimaan diri.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 474,
    "text": "[Kasus] Setelah menjadi ibu baru, seorang pasien merasa kesulitan menjalankan peran sebagai orang tua sekaligus kembali bekerja. Mode adaptasi Roy yang paling langsung terkait adalah...",
    "options": [
      "Fisiologis",
      "Konsep diri fisik semata",
      "Stimulus residual",
      "Interdependensi saja",
      "Fungsi peran"
    ],
    "correct": 4,
    "answerText": "Fungsi peran",
    "explanation": "Mode fungsi peran menilai bagaimana individu menjalankan peran dalam keluarga, pekerjaan, dan masyarakat. Perubahan peran dapat menjadi tantangan adaptasi.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 475,
    "text": "[Kasus] Pasien mengalami sesak, perubahan pola tidur, dan kelelahan. Perawat mengkaji oksigenasi, nutrisi, aktivitas, serta istirahat. Pengkajian ini terutama berada pada mode...",
    "options": [
      "Hubungan terapeutik",
      "Konsep diri",
      "Fisiologis",
      "Interdependensi",
      "Fungsi peran"
    ],
    "correct": 2,
    "answerText": "Fisiologis",
    "explanation": "Mode fisiologis mencakup kebutuhan dan proses fisik, seperti oksigenasi, nutrisi, eliminasi, aktivitas, istirahat, dan perlindungan.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 476,
    "text": "[Kasus] Pasien merasa tidak mendapat dukungan dari keluarga setelah didiagnosis penyakit kronis. Perawat mengeksplorasi hubungan pasien dengan orang terdekat dan sumber dukungan. Mode yang paling relevan adalah...",
    "options": [
      "Regulator",
      "Konsep diri",
      "Fungsi peran",
      "Fisiologis",
      "Interdependensi"
    ],
    "correct": 4,
    "answerText": "Interdependensi",
    "explanation": "Mode interdependensi berhubungan dengan memberi dan menerima kasih sayang, perhatian, serta dukungan. Hubungan dengan orang terdekat menjadi fokus pengkajian.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 477,
    "text": "[Kasus] Pasien baru mengetahui bahwa dirinya harus menjalani operasi. Informasi operasi menjadi pemicu yang paling langsung dihadapi pasien saat itu. Dalam model Roy, hal tersebut disebut...",
    "options": [
      "Respons adaptif",
      "Mekanisme regulator",
      "Stimulus fokal",
      "Stimulus kontekstual",
      "Stimulus residual"
    ],
    "correct": 2,
    "answerText": "Stimulus fokal",
    "explanation": "Stimulus fokal adalah rangsangan utama yang paling langsung dihadapi individu. Faktor lain tetap dapat memengaruhi respons, tetapi stimulus fokal menjadi pusat situasi saat ini.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 478,
    "text": "[Kasus] Selain diagnosis kanker, pasien menghadapi biaya perjalanan, pekerjaan yang terganggu, dan dukungan keluarga yang terbatas. Faktor-faktor yang menyertai stimulus utama ini dikategorikan sebagai...",
    "options": [
      "Respons regulator",
      "Stimulus kontekstual",
      "Mode fisiologis",
      "Stimulus residual",
      "Stimulus fokal"
    ],
    "correct": 1,
    "answerText": "Stimulus kontekstual",
    "explanation": "Stimulus kontekstual adalah faktor lain yang turut memengaruhi situasi dan respons terhadap stimulus utama, seperti kondisi sosial, ekonomi, dan dukungan.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 479,
    "text": "[Kasus] Pasien sangat takut terhadap rumah sakit karena pengalaman masa kecil yang tidak pernah diceritakan secara jelas. Perawat menduga pengalaman tersebut memengaruhi respons tetapi belum dapat dipastikan. Ini paling dekat dengan...",
    "options": [
      "Stimulus kontekstual yang terukur",
      "Stimulus fokal",
      "Kebutuhan universal",
      "Respons adaptif",
      "Stimulus residual"
    ],
    "correct": 4,
    "answerText": "Stimulus residual",
    "explanation": "Stimulus residual merupakan faktor yang pengaruhnya belum jelas atau sulit diukur, tetapi mungkin turut memengaruhi respons adaptasi individu.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 480,
    "text": "[Kasus] Pasien mengalami nyeri setelah pembedahan. Perawat mengkaji respons tubuh, tekanan darah, pola tidur, dan respons emosional sebelum menetapkan prioritas. Tahap awal proses Roy yang tercermin adalah...",
    "options": [
      "Mengkaji perilaku atau respons adaptasi pasien",
      "Menentukan intervensi sebelum mengkaji",
      "Mengabaikan stimulus di sekitar pasien",
      "Mengakhiri proses setelah diagnosis medis",
      "Menilai hasil tanpa tujuan"
    ],
    "correct": 0,
    "answerText": "Mengkaji perilaku atau respons adaptasi pasien",
    "explanation": "Proses keperawatan Roy dimulai dengan pengkajian perilaku pada mode adaptasi. Setelah itu perawat mengidentifikasi stimulus dan menetapkan diagnosis serta intervensi.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 481,
    "text": "[Kasus] Pasien memakai teknik napas dan dukungan keluarga sehingga mampu menghadapi nyeri dengan lebih baik. Dalam model Roy, hasil ini menunjukkan...",
    "options": [
      "Stimulus residual",
      "Respons maladaptif permanen",
      "Respons adaptif",
      "Stimulus fokal",
      "Kegagalan mekanisme koping"
    ],
    "correct": 2,
    "answerText": "Respons adaptif",
    "explanation": "Respons adaptif membantu integritas dan penyesuaian individu terhadap perubahan. Evaluasi perlu melihat apakah strategi tersebut mendukung fungsi dan kesejahteraan pasien.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 482,
    "text": "[Kasus] Perawat melihat pasien menolak fisioterapi karena takut jatuh. Ia mengkaji pengalaman jatuh sebelumnya, kondisi kekuatan otot, dan dukungan keluarga. Alasan tindakan ini sesuai Roy adalah...",
    "options": [
      "Perilaku pasien selalu berdiri sendiri",
      "Stimulus tidak perlu dikaji setelah observasi",
      "Satu mode adaptasi sudah cukup untuk semua kasus",
      "Intervensi harus sama untuk semua pasien",
      "Respons dipahami dengan menelaah stimulus yang memengaruhinya"
    ],
    "correct": 4,
    "answerText": "Respons dipahami dengan menelaah stimulus yang memengaruhinya",
    "explanation": "Roy menekankan bahwa perilaku dipengaruhi stimulus fokal, kontekstual, dan residual. Menilai faktor tersebut membantu memilih intervensi yang sesuai.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 483,
    "text": "[Kasus] Pasien penyakit ginjal merasa dirinya tidak berguna karena harus berhenti sementara dari pekerjaannya. Selain masalah fisik, perawat membahas peran keluarga dan pekerjaan yang berubah. Ini merupakan penerapan Roy yang...",
    "options": [
      "Menilai beberapa mode adaptasi yang saling berkaitan",
      "Membatasi pengkajian pada mode fisiologis",
      "Mengganti adaptasi dengan kepatuhan mutlak",
      "Menganggap semua masalah berasal dari diagnosis medis",
      "Menghindari interaksi dengan keluarga"
    ],
    "correct": 0,
    "answerText": "Menilai beberapa mode adaptasi yang saling berkaitan",
    "explanation": "Model Roy memandang individu sebagai sistem adaptif dengan beberapa mode. Kondisi fisik dapat memengaruhi konsep diri dan fungsi peran sehingga pengkajian perlu menyeluruh.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 484,
    "text": "[Kasus] Pasien mampu beradaptasi secara fisik, tetapi masih sulit menerima perubahan identitas setelah penyakit. Rencana perawat yang paling tepat adalah...",
    "options": [
      "Menganggap adaptasi telah selesai karena kondisi fisik membaik",
      "Menghindari percakapan tentang citra tubuh",
      "Memberi dukungan untuk mengeksplorasi perasaan dan membangun kembali konsep diri",
      "Memaksa pasien kembali ke peran lama",
      "Mengulang latihan fisik tanpa mengkaji masalah psikologis"
    ],
    "correct": 2,
    "answerText": "Memberi dukungan untuk mengeksplorasi perasaan dan membangun kembali konsep diri",
    "explanation": "Keberhasilan pada mode fisiologis tidak otomatis berarti adaptasi pada konsep diri telah tercapai. Perawat perlu mengidentifikasi mode yang masih menunjukkan respons maladaptif.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 485,
    "text": "[Kasus] Seorang pasien baru pindah ke kota untuk terapi dan kehilangan jaringan pertemanan. Perawat membantu menghubungkannya dengan kelompok dukungan pasien. Intervensi tersebut terutama mendukung mode...",
    "options": [
      "Konsep diri fisik",
      "Regulator neuroendokrin",
      "Fungsi eliminasi",
      "Fisiologis",
      "Interdependensi"
    ],
    "correct": 4,
    "answerText": "Interdependensi",
    "explanation": "Kelompok dukungan dapat membantu pasien membangun hubungan dan menerima dukungan sosial. Hal ini relevan dengan mode interdependensi.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 486,
    "text": "[Kasus] Perawat menetapkan tujuan bahwa pasien dapat melakukan aktivitas harian dengan tingkat kelelahan yang lebih terkontrol. Dalam pendekatan Roy, tujuan ini diarahkan untuk...",
    "options": [
      "Menetapkan ketergantungan pada perawat",
      "Menghilangkan semua stimulus kontekstual",
      "Mengubah seluruh peran keluarga",
      "Meningkatkan respons adaptif pada mode fisiologis",
      "Menghentikan proses pengkajian"
    ],
    "correct": 3,
    "answerText": "Meningkatkan respons adaptif pada mode fisiologis",
    "explanation": "Tujuan keperawatan dalam model Roy diarahkan pada peningkatan adaptasi. Aktivitas dengan kelelahan terkendali merupakan indikator perbaikan fungsi fisik.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 487,
    "text": "[Kasus] Setelah intervensi, perawat menilai ulang respons pasien dan menemukan bahwa masalah baru muncul setelah perubahan terapi. Langkah yang paling sesuai dengan Roy adalah...",
    "options": [
      "Mempertahankan rencana tanpa evaluasi",
      "Mengulang siklus pengkajian respons dan stimulus untuk menyesuaikan intervensi",
      "Menilai hanya data awal",
      "Menganggap perubahan sebagai kesalahan pasien",
      "Menghentikan pengamatan karena intervensi telah diberikan"
    ],
    "correct": 1,
    "answerText": "Mengulang siklus pengkajian respons dan stimulus untuk menyesuaikan intervensi",
    "explanation": "Model Roy bersifat dinamis dan evaluatif. Perubahan situasi perlu dikaji ulang karena stimulus dan respons dapat berubah sepanjang proses adaptasi.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 488,
    "text": "Mekanisme regulator dalam model adaptasi Roy terutama berkaitan dengan...",
    "options": [
      "Hubungan perawat dengan pasien",
      "Pengaturan peran pekerjaan",
      "Penilaian sadar dan proses kognitif semata",
      "Pemberian dukungan sosial",
      "Proses respons otomatis melalui jalur fisiologis dan saraf-endokrin"
    ],
    "correct": 4,
    "answerText": "Proses respons otomatis melalui jalur fisiologis dan saraf-endokrin",
    "explanation": "Regulator adalah mekanisme koping yang melibatkan respons fisiologis otomatis, seperti jalur saraf, kimiawi, dan endokrin. Mekanisme cognator lebih terkait proses kognitif-emosional.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 489,
    "text": "Mekanisme cognator dalam model Roy terutama melibatkan...",
    "options": [
      "Faktor input sistem pelayanan",
      "Proses persepsi, pembelajaran, penilaian, dan emosi",
      "Pembagian sumber daya rumah sakit",
      "Pengaturan ventilasi ruangan",
      "Respons saraf dan endokrin otomatis saja"
    ],
    "correct": 1,
    "answerText": "Proses persepsi, pembelajaran, penilaian, dan emosi",
    "explanation": "Cognator merujuk pada proses kognitif dan emosional yang digunakan individu untuk memproses stimulus, misalnya persepsi, pembelajaran, penilaian, dan emosi.",
    "chapter": "BAB 9",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 490,
    "text": "[Kasus] Pasien mengalami stres akibat diagnosis baru, konflik keluarga, dan masalah pekerjaan. Perawat menilai faktor fisik, psikologis, sosial budaya, perkembangan, dan spiritual. Ini mencerminkan pandangan Neuman bahwa klien adalah...",
    "options": [
      "Individu yang hanya dipengaruhi faktor biologis",
      "Sistem terbuka dengan variabel yang saling berinteraksi",
      "Kumpulan gejala yang tidak dipengaruhi lingkungan",
      "Sistem tertutup yang tidak berubah",
      "Penerima tindakan tanpa respons"
    ],
    "correct": 1,
    "answerText": "Sistem terbuka dengan variabel yang saling berinteraksi",
    "explanation": "Neuman memandang klien sebagai sistem terbuka dan dinamis. Variabel fisiologis, psikologis, sosiokultural, perkembangan, dan spiritual saling memengaruhi.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 491,
    "text": "[Kasus] Pasien merasa cemas karena takut kehilangan pekerjaan akibat penyakitnya. Stresor yang terutama berasal dari dalam diri pasien termasuk...",
    "options": [
      "Stresor interpersonal",
      "Stresor intrapersonal",
      "Rekonstitusi",
      "Garis pertahanan fleksibel",
      "Stresor ekstrapersonal"
    ],
    "correct": 1,
    "answerText": "Stresor intrapersonal",
    "explanation": "Stresor intrapersonal berasal dari dalam individu, misalnya kecemasan atau konflik internal. Stresor interpersonal muncul dalam hubungan, sedangkan ekstrapersonal berasal dari luar individu dan relasi dekat.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 492,
    "text": "[Kasus] Dua anggota keluarga pasien terus berdebat mengenai keputusan perawatan sehingga pasien mengalami tekanan. Kategori stresor yang paling sesuai adalah...",
    "options": [
      "Stresor intrapersonal",
      "Garis resistensi",
      "Stresor ekstrapersonal",
      "Faktor fisiologis bawaan saja",
      "Stresor interpersonal"
    ],
    "correct": 4,
    "answerText": "Stresor interpersonal",
    "explanation": "Konflik antara individu dengan orang lain merupakan stresor interpersonal. Konflik dapat memengaruhi stabilitas sistem klien.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 493,
    "text": "[Kasus] Pasien kehilangan tempat tinggal akibat bencana dan harus berpindah ke pengungsian. Perubahan lingkungan eksternal tersebut terutama merupakan...",
    "options": [
      "Garis pertahanan normal",
      "Stresor interpersonal",
      "Stresor intrapersonal",
      "Stresor ekstrapersonal",
      "Respons adaptif"
    ],
    "correct": 3,
    "answerText": "Stresor ekstrapersonal",
    "explanation": "Stresor ekstrapersonal berasal dari luar individu, seperti kondisi ekonomi, bencana, atau perubahan lingkungan. Faktor ini dapat memengaruhi stabilitas klien secara luas.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 494,
    "text": "[Kasus] Sebelum jatuh sakit, pasien memiliki pola tidur dan tingkat kecemasan yang relatif stabil. Kondisi dasar yang menjadi tingkat keseimbangan klien tersebut disebut...",
    "options": [
      "Garis pertahanan normal",
      "Stresor fokal",
      "Garis resistensi",
      "Garis pertahanan fleksibel",
      "Sistem dukungan-edukasi"
    ],
    "correct": 0,
    "answerText": "Garis pertahanan normal",
    "explanation": "Garis pertahanan normal mencerminkan tingkat stabilitas atau pola kesehatan klien yang biasa. Perubahan dari kondisi tersebut membantu menilai dampak stresor.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 495,
    "text": "[Kasus] Pasien memiliki strategi koping, dukungan keluarga, dan kebiasaan relaksasi yang membantu mencegah stresor menembus kondisi stabilnya. Lapisan perlindungan yang dapat berubah ini disebut...",
    "options": [
      "Garis pertahanan normal",
      "Output sistem",
      "Garis resistensi",
      "Garis pertahanan fleksibel",
      "Mode fungsi peran"
    ],
    "correct": 3,
    "answerText": "Garis pertahanan fleksibel",
    "explanation": "Garis pertahanan fleksibel merupakan lapisan perlindungan luar yang dinamis dan dapat dipengaruhi kondisi saat itu. Tujuannya membantu melindungi garis pertahanan normal dari stresor.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 496,
    "text": "[Kasus] Stresor berhasil menembus garis pertahanan normal, lalu sistem klien mengaktifkan mekanisme internal untuk melawan dampaknya. Mekanisme ini disebut...",
    "options": [
      "Garis pertahanan normal",
      "Garis resistensi",
      "Stimulus kontekstual",
      "Garis pertahanan fleksibel",
      "Komitmen tindakan"
    ],
    "correct": 1,
    "answerText": "Garis resistensi",
    "explanation": "Garis resistensi adalah mekanisme internal yang diaktifkan ketika stresor menembus garis pertahanan normal. Mekanisme tersebut membantu mempertahankan struktur dasar klien.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 497,
    "text": "[Kasus] Puskesmas mengadakan edukasi manajemen stres dan imunisasi sebelum terjadi gangguan kesehatan pada kelompok berisiko. Tingkat pencegahan Neuman yang paling sesuai adalah...",
    "options": [
      "Pemulihan setelah krisis saja",
      "Rekonstitusi",
      "Pencegahan sekunder",
      "Pencegahan tersier",
      "Pencegahan primer"
    ],
    "correct": 4,
    "answerText": "Pencegahan primer",
    "explanation": "Pencegahan primer dilakukan sebelum reaksi terhadap stresor terjadi, dengan memperkuat garis pertahanan dan mengurangi paparan risiko.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 498,
    "text": "[Kasus] Pasien mengalami reaksi akut setelah stresor muncul. Perawat melakukan deteksi dini, mengkaji gejala, dan memberikan tindakan segera. Ini termasuk...",
    "options": [
      "Pencegahan tersier",
      "Pencegahan sekunder",
      "Penguatan garis fleksibel saja",
      "Penghapusan stresor residual",
      "Pencegahan primer"
    ],
    "correct": 1,
    "answerText": "Pencegahan sekunder",
    "explanation": "Pencegahan sekunder dilakukan setelah reaksi terhadap stresor mulai terjadi, dengan fokus pada pengenalan dini dan pengobatan untuk mengurangi dampak.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 499,
    "text": "[Kasus] Setelah pasien melewati fase akut, perawat membantu rehabilitasi dan mencegah kekambuhan agar pasien kembali stabil. Tingkat pencegahan yang paling sesuai adalah...",
    "options": [
      "Garis fleksibel",
      "Stresor intrapersonal",
      "Pencegahan tersier",
      "Pencegahan primer",
      "Pencegahan sekunder"
    ],
    "correct": 2,
    "answerText": "Pencegahan tersier",
    "explanation": "Pencegahan tersier berfokus pada pemeliharaan stabilitas, rehabilitasi, dan pencegahan gangguan berulang setelah perawatan fase akut.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 500,
    "text": "[Kasus] Setelah dirawat karena krisis asma, pasien kembali beraktivitas tetapi masih membutuhkan pemantauan dan penyesuaian rencana. Dalam teori Neuman, proses kembali menuju stabilitas disebut...",
    "options": [
      "Garis pertahanan fleksibel",
      "Pencegahan primer",
      "Komitmen perilaku",
      "Rekonstitusi",
      "Stresor interpersonal"
    ],
    "correct": 3,
    "answerText": "Rekonstitusi",
    "explanation": "Rekonstitusi adalah proses penyesuaian atau pemulihan sistem setelah bereaksi terhadap stresor. Tingkat stabilitas setelahnya dapat lebih tinggi, sama, atau lebih rendah daripada sebelumnya.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 501,
    "text": "[Kasus] Perawat hanya menilai tekanan darah pasien yang mengalami kecemasan berat dan mengabaikan masalah keluarga serta kondisi ekonomi. Kekurangan pendekatan tersebut menurut Neuman adalah...",
    "options": [
      "Mengutamakan semua faktor selain fisiologis",
      "Terlalu banyak mempertimbangkan lingkungan",
      "Menggunakan pencegahan primer secara berlebihan",
      "Tidak mengkaji variabel klien dan stresor secara menyeluruh",
      "Mengukur stabilitas sistem secara berulang"
    ],
    "correct": 3,
    "answerText": "Tidak mengkaji variabel klien dan stresor secara menyeluruh",
    "explanation": "Neuman menekankan banyak variabel dan jenis stresor yang saling berinteraksi. Pengkajian hanya satu aspek berisiko melewatkan faktor penting yang mengganggu stabilitas.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 502,
    "text": "[Kasus] Perawat mengadakan konseling keluarga sebelum pasien memulai kemoterapi untuk mengurangi konflik dan memperkuat dukungan. Dalam kerangka Neuman, intervensi ini paling tepat dipahami sebagai...",
    "options": [
      "Pencegahan tersier karena rehabilitasi telah dimulai",
      "Garis resistensi yang sama dengan stresor",
      "Pencegahan sekunder karena pasien pasti sudah mengalami reaksi",
      "Pencegahan primer yang memperkuat pertahanan sebelum reaksi stresor muncul",
      "Rekonstitusi setelah gangguan selesai"
    ],
    "correct": 3,
    "answerText": "Pencegahan primer yang memperkuat pertahanan sebelum reaksi stresor muncul",
    "explanation": "Intervensi sebelum reaksi stresor terjadi merupakan pencegahan primer. Penguatan dukungan keluarga dapat membantu garis pertahanan klien.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 503,
    "text": "[Kasus] Pasien menyatakan nyeri hebat dan tekanan darah meningkat setelah konflik keluarga. Perawat memberikan intervensi untuk mengendalikan reaksi yang sudah muncul. Fokus utamanya adalah...",
    "options": [
      "Pencegahan sekunder",
      "Peningkatan garis pertahanan fleksibel sebelum stresor",
      "Pencegahan tersier",
      "Pencegahan primer",
      "Pengembangan teori promosi kesehatan"
    ],
    "correct": 0,
    "answerText": "Pencegahan sekunder",
    "explanation": "Reaksi terhadap stresor telah terjadi, sehingga intervensi untuk mengurangi respons dan dampaknya termasuk pencegahan sekunder.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 504,
    "text": "[Kasus] Perawat komunitas membantu warga membangun jaringan dukungan dan rencana pemulihan setelah banjir. Tujuan sistemik tindakan tersebut adalah...",
    "options": [
      "Mengabaikan dampak lingkungan setelah bencana",
      "Membatasi dukungan pada individu tanpa keluarga",
      "Memperkuat kemampuan komunitas untuk pulih dan mempertahankan stabilitas setelah stresor",
      "Mengganti semua sistem pelayanan formal",
      "Meniadakan seluruh kemungkinan stresor di masa depan"
    ],
    "correct": 2,
    "answerText": "Memperkuat kemampuan komunitas untuk pulih dan mempertahankan stabilitas setelah stresor",
    "explanation": "Dukungan komunitas setelah stresor membantu proses pemulihan dan rekonstitusi. Stabilitas sistem dapat dipertahankan melalui sumber daya dan koordinasi.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 505,
    "text": "[Kasus] Perawat menemukan kecemasan pasien berkaitan dengan ketidakpastian hasil pemeriksaan, bukan konflik keluarga atau masalah tempat tinggal. Kategori stresor yang paling dominan adalah...",
    "options": [
      "Garis pertahanan fleksibel",
      "Ekstrapersonal",
      "Intrapersonal",
      "Interpersonal",
      "Garis resistensi"
    ],
    "correct": 2,
    "answerText": "Intrapersonal",
    "explanation": "Kecemasan yang dialami sebagai respons internal individu termasuk stresor intrapersonal. Perawat tetap perlu memeriksa faktor lain yang mungkin berkontribusi.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 506,
    "text": "[Kasus] Pasien menerima dukungan dari kelompok sebaya, tetapi harus menghadapi biaya transportasi tinggi untuk datang ke layanan. Kedua faktor tersebut menunjukkan bahwa...",
    "options": [
      "Hanya satu jenis stresor yang dapat muncul pada satu waktu",
      "Dukungan kelompok selalu menghilangkan seluruh stresor",
      "Faktor interpersonal dan ekstrapersonal dapat hadir bersamaan dan memengaruhi sistem",
      "Biaya transportasi termasuk variabel fisiologis",
      "Pengkajian harus memilih salah satu faktor dan mengabaikan lainnya"
    ],
    "correct": 2,
    "answerText": "Faktor interpersonal dan ekstrapersonal dapat hadir bersamaan dan memengaruhi sistem",
    "explanation": "Model Neuman mengakui berbagai stresor dapat berinteraksi. Dukungan sosial dapat menjadi sumber daya, sementara hambatan biaya tetap memengaruhi stabilitas dan akses.",
    "chapter": "BAB 10",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 507,
    "text": "[Kasus] Pasien pascaoperasi melaporkan nyeri berkurang setelah posisi diubah dan analgesik diberikan. Dalam teori Kolcaba, bentuk kenyamanan yang dicapai adalah...",
    "options": [
      "Rekonstitusi",
      "Relief",
      "Transcendence",
      "Ease",
      "Adaptasi peran"
    ],
    "correct": 1,
    "answerText": "Relief",
    "explanation": "Relief adalah keadaan ketika kebutuhan kenyamanan tertentu telah dipenuhi, misalnya nyeri berkurang setelah intervensi yang sesuai.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 508,
    "text": "[Kasus] Pasien kanker merasa lebih tenang setelah perawat menjelaskan prosedur dengan jelas dan keluarga mendampingi. Pasien tidak memiliki satu keluhan spesifik, tetapi merasa lebih tenteram. Ini paling dekat dengan...",
    "options": [
      "Transcendence",
      "Kompensasi penuh",
      "Ease",
      "Stimulus residual",
      "Relief"
    ],
    "correct": 2,
    "answerText": "Ease",
    "explanation": "Ease menggambarkan keadaan tenang, tenteram, atau nyaman. Penjelasan dan dukungan dapat meningkatkan ketenangan meskipun tidak berfokus pada satu gejala khusus.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 509,
    "text": "[Kasus] Pasien dengan penyakit kronis masih mengalami keterbatasan, tetapi mampu menemukan makna dan tetap terlibat dalam kegiatan yang bernilai baginya. Bentuk kenyamanan ini disebut...",
    "options": [
      "Transcendence",
      "Pencegahan primer",
      "Kompensasi sebagian",
      "Ease",
      "Relief"
    ],
    "correct": 0,
    "answerText": "Transcendence",
    "explanation": "Transcendence adalah kemampuan melampaui atau menghadapi tantangan meskipun ketidaknyamanan belum sepenuhnya hilang. Pasien tetap dapat menjalankan hal yang bermakna.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 510,
    "text": "[Kasus] Perawat mengkaji nyeri, mual, rasa lelah, dan suhu tubuh pasien. Dalam teori Kolcaba, aspek kenyamanan yang dikaji adalah konteks...",
    "options": [
      "Fisik",
      "Psikospiritual",
      "Lingkungan",
      "Sosiokultural",
      "Organisasional"
    ],
    "correct": 0,
    "answerText": "Fisik",
    "explanation": "Konteks fisik berkaitan dengan sensasi tubuh dan fungsi fisiologis seperti nyeri, mual, kelelahan, serta suhu.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 511,
    "text": "[Kasus] Pasien takut kehilangan harapan dan mempertanyakan makna penyakitnya. Perawat memberi ruang untuk berbicara serta mendukung keyakinan pasien. Konteks kenyamanan yang terutama disentuh adalah...",
    "options": [
      "Lingkungan",
      "Sosiokultural saja",
      "Fisik",
      "Psikospiritual",
      "Input sistem"
    ],
    "correct": 3,
    "answerText": "Psikospiritual",
    "explanation": "Konteks psikospiritual mencakup makna hidup, harga diri, identitas, keyakinan, dan hubungan dengan diri sendiri. Dukungan perlu mengikuti nilai pasien.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 512,
    "text": "[Kasus] Pasien meminta anggota keluarga hadir saat edukasi karena keputusan perawatan biasanya dibahas bersama. Perawat mengakomodasi dengan persetujuan pasien. Konteks kenyamanan yang paling relevan adalah...",
    "options": [
      "Sosiokultural",
      "Regulator",
      "Psikospiritual semata",
      "Lingkungan fisik saja",
      "Fisik"
    ],
    "correct": 0,
    "answerText": "Sosiokultural",
    "explanation": "Konteks sosiokultural mencakup hubungan sosial, keluarga, budaya, dan faktor interpersonal. Pelibatan keluarga sesuai preferensi pasien dapat meningkatkan kenyamanan.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 513,
    "text": "[Kasus] Pasien mengeluh ruang terlalu dingin, lampu menyilaukan, dan suara alat mengganggu. Perawat menyesuaikan suhu, cahaya, dan kebisingan. Intervensi ini terutama berada pada konteks...",
    "options": [
      "Lingkungan",
      "Psikospiritual",
      "Fisik semata",
      "Fungsi peran",
      "Sosiokultural"
    ],
    "correct": 0,
    "answerText": "Lingkungan",
    "explanation": "Konteks lingkungan mencakup kondisi sekitar yang memengaruhi kenyamanan, seperti suhu, pencahayaan, suara, dan suasana ruang.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 514,
    "text": "[Kasus] Perawat memberikan analgesik sesuai instruksi, mengatur posisi tubuh, dan memantau respons. Dalam teori Kolcaba, tindakan yang secara langsung memenuhi kebutuhan kenyamanan ini termasuk...",
    "options": [
      "Intervensi teknis",
      "Komitmen tindakan",
      "Coaching",
      "Pencegahan tersier",
      "Comfort food for the soul"
    ],
    "correct": 0,
    "answerText": "Intervensi teknis",
    "explanation": "Intervensi teknis mencakup tindakan klinis yang membantu memenuhi kebutuhan fisik dan kenyamanan, seperti manajemen nyeri, pemantauan, dan pengaturan posisi.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 515,
    "text": "[Kasus] Perawat mengajarkan pasien teknik relaksasi dan menjelaskan apa yang akan terjadi selama prosedur. Bentuk intervensi yang paling tepat adalah...",
    "options": [
      "Coaching",
      "Garis pertahanan fleksibel",
      "Stimulus kontekstual",
      "Comfort food for the soul saja",
      "Intervensi teknis saja"
    ],
    "correct": 0,
    "answerText": "Coaching",
    "explanation": "Coaching meliputi edukasi, dukungan, pengarahan, dan bantuan untuk mempersiapkan pasien menghadapi situasi. Penjelasan dan relaksasi dapat meningkatkan rasa kendali.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 516,
    "text": "[Kasus] Perawat menyediakan waktu bagi pasien untuk mendengarkan musik rohani pilihan pasien dan berbicara dengan orang yang dipercaya. Dalam istilah Kolcaba, ini paling dekat dengan...",
    "options": [
      "Comfort food for the soul",
      "Coaching",
      "Kebutuhan universal Orem",
      "Pencegahan sekunder",
      "Intervensi teknis"
    ],
    "correct": 0,
    "answerText": "Comfort food for the soul",
    "explanation": "Comfort food for the soul merupakan bentuk intervensi yang menenangkan jiwa dan memenuhi kebutuhan emosional atau spiritual sesuai pilihan pasien.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 517,
    "text": "[Kasus] Pasien merasa nyaman setelah beberapa intervensi, tetapi tetap membutuhkan penguatan untuk menjalani pengobatan. Perawat mengevaluasi kenyamanan sekaligus kemampuan pasien menghadapi tantangan. Ini menunjukkan bahwa teori Kolcaba...",
    "options": [
      "Menganggap kenyamanan hanya berarti bebas nyeri",
      "Hanya menilai hasil organisasi",
      "Menggantikan seluruh penilaian klinis dengan perasaan nyaman",
      "Tidak hanya berfokus pada hilangnya gejala, tetapi juga kemampuan menghadapi kondisi",
      "Tidak memperhatikan pengalaman pasien"
    ],
    "correct": 3,
    "answerText": "Tidak hanya berfokus pada hilangnya gejala, tetapi juga kemampuan menghadapi kondisi",
    "explanation": "Kolcaba mengenali relief, ease, dan transcendence. Kenyamanan dapat berarti kebutuhan spesifik terpenuhi, rasa tenteram, atau kemampuan melampaui tantangan yang masih ada.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 518,
    "text": "[Kasus] Pasien merasa nyaman secara fisik tetapi terus cemas karena tidak memahami proses pemulangan. Perawat memberikan penjelasan tentang obat, tanda bahaya, dan jadwal kontrol. Tujuan kenyamanan yang paling langsung adalah...",
    "options": [
      "Mengubah penyakit menjadi kondisi tanpa gejala",
      "Mengganti semua kebutuhan sosial",
      "Meningkatkan beban informasi tanpa batas",
      "Meningkatkan ease melalui rasa tenang dan pemahaman",
      "Mencapai relief fisik saja"
    ],
    "correct": 3,
    "answerText": "Meningkatkan ease melalui rasa tenang dan pemahaman",
    "explanation": "Edukasi yang jelas dapat mengurangi ketidakpastian dan meningkatkan ketenangan. Ini terutama mendukung ease, walau juga dapat mempersiapkan pasien menghadapi tantangan setelah pulang.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 519,
    "text": "[Kasus] Perawat memberikan makanan yang disesuaikan dengan diet medis dan preferensi pasien karena pasien kehilangan nafsu makan. Tindakan ini paling tepat dipahami sebagai...",
    "options": [
      "Tindakan yang selalu dilarang karena kenyamanan bukan tujuan keperawatan",
      "Intervensi psikospiritual semata",
      "Intervensi kenyamanan yang mempertimbangkan kebutuhan fisik serta pengalaman pasien",
      "Pemberian makanan tanpa mempertimbangkan keamanan diet",
      "Penggantian pengkajian nutrisi"
    ],
    "correct": 2,
    "answerText": "Intervensi kenyamanan yang mempertimbangkan kebutuhan fisik serta pengalaman pasien",
    "explanation": "Teori kenyamanan mendorong pemenuhan kebutuhan dengan tetap memperhatikan keamanan dan kondisi pasien. Preferensi dapat dipertimbangkan sepanjang sesuai kebutuhan klinis.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 520,
    "text": "[Kasus] Setelah kebutuhan kenyamanan pasien terpenuhi, pasien lebih siap terlibat dalam latihan dan edukasi. Dalam kerangka Kolcaba, kenyamanan dapat...",
    "options": [
      "Mendukung perilaku kesehatan dan pemulihan",
      "Menghilangkan faktor organisasi",
      "Menghapus kebutuhan evaluasi",
      "Menjamin kesembuhan bagi semua pasien",
      "Menggantikan seluruh terapi medis"
    ],
    "correct": 0,
    "answerText": "Mendukung perilaku kesehatan dan pemulihan",
    "explanation": "Kenyamanan dapat meningkatkan kesiapan pasien untuk berpartisipasi dalam perilaku kesehatan. Hasil klinis tetap dipengaruhi banyak faktor dan harus dievaluasi.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 521,
    "text": "[Kasus] Manajer ruang rawat menilai apakah kebijakan rumah sakit, pelatihan petugas, serta sumber daya mendukung pelayanan yang nyaman bagi pasien. Hal ini mengarah pada konsep...",
    "options": [
      "Kompensasi sebagian",
      "Stimulus fokal",
      "Fase orientasi",
      "Integritas institusi",
      "Agensi perawatan diri"
    ],
    "correct": 3,
    "answerText": "Integritas institusi",
    "explanation": "Kolcaba menghubungkan kenyamanan pasien dengan integritas institusi. Kebijakan dan sumber daya organisasi dapat mendukung atau menghambat penerapan intervensi kenyamanan.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 522,
    "text": "[Kasus] Pasien menganggap musik keras menenangkan, sedangkan pasien sekamar merasa terganggu. Perawat mencari pengaturan yang menghormati preferensi keduanya. Prinsip yang paling tepat adalah...",
    "options": [
      "Perawat harus mengutamakan pasien yang paling banyak bicara",
      "Kenyamanan hanya diukur dari suhu ruangan",
      "Preferensi pasien harus diabaikan demi keseragaman",
      "Satu bentuk kenyamanan selalu berlaku bagi semua pasien",
      "Kebutuhan kenyamanan bersifat individual dan dipengaruhi konteks lingkungan serta orang lain"
    ],
    "correct": 4,
    "answerText": "Kebutuhan kenyamanan bersifat individual dan dipengaruhi konteks lingkungan serta orang lain",
    "explanation": "Pengalaman nyaman berbeda antarindividu dan dapat berinteraksi dengan kebutuhan orang lain. Perawat perlu mencari penyesuaian yang aman, adil, dan menghormati preferensi.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 523,
    "text": "Comfort Theory Kolcaba termasuk teori keperawatan tingkat menengah karena...",
    "options": [
      "Menjelaskan seluruh sistem kesehatan secara universal",
      "Hanya berupa daftar prosedur teknis",
      "Tidak memiliki konsep yang dapat diukur",
      "Berfokus pada konsep kenyamanan dengan hubungan yang dapat diterapkan dan diuji dalam praktik",
      "Mencakup seluruh filsafat kehidupan tanpa konsep terarah"
    ],
    "correct": 3,
    "answerText": "Berfokus pada konsep kenyamanan dengan hubungan yang dapat diterapkan dan diuji dalam praktik",
    "explanation": "Teori tingkat menengah memiliki cakupan lebih terbatas dan konsep yang lebih dekat dengan praktik serta dapat diteliti. Teori Kolcaba berpusat pada kenyamanan dan konteksnya.",
    "chapter": "BAB 11",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 524,
    "text": "[Kasus] Pasien mengetahui manfaat berhenti merokok, tetapi mengatakan rokok menjadi cara utama mengurangi stres. Menurut Pender, perawat perlu terlebih dahulu...",
    "options": [
      "Menghentikan pembahasan karena pasien belum siap",
      "Menganggap pengetahuan yang cukup pasti menghasilkan tindakan",
      "Meminta keluarga mengambil alih semua keputusan",
      "Mengidentifikasi hambatan dan perasaan yang terkait dengan perilaku sebelum menyusun strategi perubahan",
      "Meningkatkan ancaman komplikasi tanpa menggali alasan pasien"
    ],
    "correct": 3,
    "answerText": "Mengidentifikasi hambatan dan perasaan yang terkait dengan perilaku sebelum menyusun strategi perubahan",
    "explanation": "Persepsi hambatan dan afek terhadap perilaku dapat memengaruhi keputusan. Pengkajian perlu mengetahui fungsi rokok bagi pasien agar strategi yang dipilih realistis.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 525,
    "text": "[Kasus] Seorang mahasiswa ingin makan lebih sehat, tetapi kantin kampus hanya menyediakan pilihan terbatas. Dalam model Pender, tindakan paling sesuai adalah...",
    "options": [
      "Menyimpulkan mahasiswa tidak memiliki efikasi diri",
      "Mengganti tujuan pasien dengan target yang ditetapkan perawat",
      "Mencari pilihan realistis dan mempertimbangkan perubahan situasi yang membatasi pilihan sehat",
      "Meminta mahasiswa tidak makan sampai tersedia menu ideal",
      "Menjelaskan manfaat makanan sehat berulang tanpa membahas akses"
    ],
    "correct": 2,
    "answerText": "Mencari pilihan realistis dan mempertimbangkan perubahan situasi yang membatasi pilihan sehat",
    "explanation": "Pengaruh situasional dapat menjadi hambatan nyata. Intervensi promosi kesehatan perlu mempertimbangkan kondisi lingkungan dan sumber daya yang benar-benar tersedia.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 526,
    "text": "[Kasus] Pasien berhasil menjalankan program jalan kaki ketika ditemani tetangga, tetapi berhenti ketika tetangga pindah. Perawat membantu pasien menemukan kelompok jalan kaki lain. Intervensi ini terutama menguatkan...",
    "options": [
      "Dukungan interpersonal",
      "Tuntutan bersaing yang tidak dapat dikendalikan",
      "Perilaku masa lalu yang tidak berubah",
      "Manfaat yang dirasakan",
      "Faktor biologis"
    ],
    "correct": 0,
    "answerText": "Dukungan interpersonal",
    "explanation": "Dukungan sosial dan modeling merupakan pengaruh interpersonal. Menghubungkan pasien dengan kelompok baru dapat mempertahankan motivasi dan komitmen.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 527,
    "text": "[Kasus] Pasien mengatakan, “Saya yakin mampu memasak menu sehat tiga kali seminggu karena sudah pernah melakukannya.” Pernyataan ini terutama mencerminkan...",
    "options": [
      "Pengaruh situasional",
      "Tuntutan bersaing",
      "Hambatan yang dirasakan",
      "Efikasi diri",
      "Afek negatif"
    ],
    "correct": 3,
    "answerText": "Efikasi diri",
    "explanation": "Efikasi diri adalah keyakinan mampu melakukan perilaku. Pengalaman berhasil sebelumnya dapat memperkuat keyakinan tersebut.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 528,
    "text": "[Kasus] Pasien memilih latihan peregangan dibanding lari karena merasa lebih nyaman dan menikmati kegiatan itu. Perawat mendukung pilihan tersebut setelah menilai keamanan klinis. Konsep Pender yang penting di sini adalah...",
    "options": [
      "Afek positif terkait aktivitas dan preferensi perilaku",
      "Kebutuhan penyimpangan kesehatan",
      "Garis resistensi",
      "Stresor ekstrapersonal",
      "Fase kerja terapeutik"
    ],
    "correct": 0,
    "answerText": "Afek positif terkait aktivitas dan preferensi perilaku",
    "explanation": "Perasaan menyenangkan terkait aktivitas dapat meningkatkan kemungkinan perilaku diulang. Pilihan yang aman dan disukai dapat mendukung komitmen.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 529,
    "text": "[Kasus] Pasien menyetujui target olahraga, tetapi setiap sore harus mengantar orang tua ke terapi. Kewajiban rutin yang sulit dihindari tersebut paling tepat dipahami sebagai...",
    "options": [
      "Afek positif",
      "Pengaruh modeling",
      "Manfaat yang dirasakan",
      "Tuntutan bersaing yang tidak dapat dikendalikan",
      "Efikasi diri rendah"
    ],
    "correct": 3,
    "answerText": "Tuntutan bersaing yang tidak dapat dikendalikan",
    "explanation": "Tuntutan bersaing yang tidak dapat dikendalikan adalah kewajiban yang sulit ditunda dan dapat menghambat perilaku yang direncanakan. Jadwal perlu disusun ulang secara realistis.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 530,
    "text": "[Kasus] Pasien ingin tidur lebih awal, tetapi terus memilih bermain gim karena lebih menyenangkan pada saat itu. Dalam model Pender, pilihan yang bersaing dan relatif dapat dikendalikan ini adalah...",
    "options": [
      "Tuntutan yang tidak dapat dikendalikan",
      "Kebutuhan universal",
      "Preferensi bersaing yang dapat dikendalikan",
      "Stimulus residual",
      "Faktor perkembangan"
    ],
    "correct": 2,
    "answerText": "Preferensi bersaing yang dapat dikendalikan",
    "explanation": "Preferensi bersaing yang dapat dikendalikan berupa pilihan spontan atau kesukaan lain yang dapat dikelola. Perawat dapat membantu pasien merancang batas dan pengingat.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 531,
    "text": "[Kasus] Pasien pernah gagal mengurangi konsumsi garam karena keluarga selalu menyediakan makanan asin. Perawat menyarankan diskusi keluarga dan modifikasi menu bersama. Hal ini dilakukan karena...",
    "options": [
      "Norma dan dukungan interpersonal dapat memengaruhi perilaku kesehatan",
      "Perilaku sehat selalu terjadi tanpa pengaruh lingkungan",
      "Pengalaman masa lalu tidak relevan",
      "Keluarga tidak termasuk faktor dalam model Pender",
      "Perilaku hanya ditentukan pengetahuan individu"
    ],
    "correct": 0,
    "answerText": "Norma dan dukungan interpersonal dapat memengaruhi perilaku kesehatan",
    "explanation": "Keluarga dapat membentuk norma, dukungan, dan kebiasaan yang memengaruhi perilaku. Mengajak keluarga dapat mengubah konteks sosial menjadi lebih mendukung.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 532,
    "text": "[Kasus] Perawat mengukur keberhasilan program aktivitas bukan hanya dari jumlah pasien yang hadir saat edukasi, tetapi juga dari konsistensi aktivitas setelah program. Alasan utamanya adalah...",
    "options": [
      "Perilaku promosi kesehatan aktual merupakan hasil yang ingin ditingkatkan",
      "Model Pender tidak memperhatikan perilaku nyata",
      "Semua pasien wajib mencapai hasil identik",
      "Kehadiran edukasi selalu sama dengan perubahan perilaku",
      "Pengetahuan tidak perlu dievaluasi"
    ],
    "correct": 0,
    "answerText": "Perilaku promosi kesehatan aktual merupakan hasil yang ingin ditingkatkan",
    "explanation": "Keikutsertaan edukasi merupakan proses, sedangkan perilaku promosi kesehatan merupakan hasil yang diharapkan. Evaluasi harus melihat tindakan nyata dan keberlanjutannya.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 533,
    "text": "[Kasus] Pasien menetapkan target mengurangi minuman manis, tetapi tidak memiliki strategi ketika membeli makan siang. Perawat membantu menyusun pilihan minuman pengganti dan pengingat. Ini memperkuat...",
    "options": [
      "Pengaruh interpersonal negatif",
      "Perilaku terdahulu saja",
      "Komitmen terhadap rencana tindakan",
      "Stimulus residual",
      "Kondisi fisiologis"
    ],
    "correct": 2,
    "answerText": "Komitmen terhadap rencana tindakan",
    "explanation": "Komitmen terhadap rencana tindakan menjadi lebih kuat ketika pasien memiliki strategi spesifik untuk situasi yang mungkin muncul. Perencanaan memudahkan niat diterapkan.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 534,
    "text": "[Kasus] Dua orang dengan usia dan diagnosis sama memiliki kebiasaan, nilai, dan sumber daya yang berbeda. Perawat merancang strategi promosi kesehatan yang tidak sama persis. Hal ini mencerminkan...",
    "options": [
      "Kesalahan karena semua pasien harus menerima strategi seragam",
      "Pengabaian model Pender",
      "Fokus hanya pada penyakit",
      "Pengaruh faktor personal dan pengalaman terhadap perilaku",
      "Penerapan standar yang tidak konsisten"
    ],
    "correct": 3,
    "answerText": "Pengaruh faktor personal dan pengalaman terhadap perilaku",
    "explanation": "Faktor personal, pengalaman, dan konteks memengaruhi perilaku. Penyesuaian strategi adalah bagian dari perencanaan yang berpusat pada individu, selama tujuan keselamatan tetap dijaga.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 535,
    "text": "[Kasus] Pasien merasa berjalan kaki tidak memberikan manfaat karena tidak segera menurunkan berat badan. Perawat membantu pasien melihat manfaat lain seperti stamina, kualitas tidur, dan suasana hati. Ini menargetkan...",
    "options": [
      "Persepsi manfaat dari perilaku",
      "Tuntutan bersaing",
      "Efikasi diri semata",
      "Pengaruh situasional",
      "Persepsi hambatan"
    ],
    "correct": 0,
    "answerText": "Persepsi manfaat dari perilaku",
    "explanation": "Manfaat yang dirasakan merupakan keuntungan yang diyakini akan diperoleh dari tindakan. Menjelaskan manfaat yang bermakna dan realistis dapat membantu memperkuat motivasi.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 536,
    "text": "[Kasus] Pasien ingin mengikuti program kesehatan, tetapi lokasi kegiatan jauh dan tidak ada transportasi umum. Perawat menghubungkan pasien dengan kegiatan di lingkungan rumah. Intervensi ini terutama mengurangi...",
    "options": [
      "Perilaku terdahulu",
      "Efikasi diri secara langsung",
      "Afek positif",
      "Manfaat yang dirasakan",
      "Hambatan situasional terhadap perilaku"
    ],
    "correct": 4,
    "answerText": "Hambatan situasional terhadap perilaku",
    "explanation": "Akses dan jarak merupakan pengaruh situasional yang dapat menghambat perilaku. Memindahkan kegiatan lebih dekat dapat membuat pilihan sehat lebih mudah dilakukan.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 537,
    "text": "[Kasus] Setelah pasien menetapkan target, perawat menanyakan “apa yang mungkin mengganggu rencana ini?” dan “siapa yang dapat membantu?” Tujuan pertanyaan tersebut adalah...",
    "options": [
      "Membuktikan pasien tidak memiliki komitmen",
      "Menilai hasil akhir sebelum tindakan dilakukan",
      "Mengantisipasi tuntutan bersaing dan mengidentifikasi dukungan sebelum pelaksanaan",
      "Menghapus kebutuhan pengkajian faktor personal",
      "Meminta perawat menentukan seluruh keputusan"
    ],
    "correct": 2,
    "answerText": "Mengantisipasi tuntutan bersaing dan mengidentifikasi dukungan sebelum pelaksanaan",
    "explanation": "Komitmen dapat terganggu oleh tuntutan bersaing. Mengidentifikasi hambatan dan dukungan sejak awal membantu pasien merencanakan respons yang mungkin dilakukan.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 538,
    "text": "[Kasus] Pasien memiliki keyakinan rendah karena belum pernah berolahraga. Perawat merencanakan aktivitas ringan dengan durasi singkat dan meningkatkan target setelah berhasil. Strategi ini bertujuan...",
    "options": [
      "Mengabaikan kondisi fisik pasien",
      "Meningkatkan persepsi hambatan",
      "Membangun efikasi diri melalui pengalaman keberhasilan bertahap",
      "Mengurangi pengaruh interpersonal",
      "Mengganti tujuan kesehatan"
    ],
    "correct": 2,
    "answerText": "Membangun efikasi diri melalui pengalaman keberhasilan bertahap",
    "explanation": "Pengalaman keberhasilan bertahap dapat meningkatkan keyakinan diri. Target harus realistis, aman, dan disesuaikan kondisi pasien.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 539,
    "text": "Dalam Health Promotion Model, perilaku promosi kesehatan terutama dipahami sebagai hasil interaksi...",
    "options": [
      "Diagnosis medis dan terapi farmakologis semata",
      "Stresor, garis pertahanan, dan pencegahan",
      "Pengalaman dan karakteristik individu, persepsi kognitif-afektif, pengaruh interpersonal-situasional, serta komitmen tindakan",
      "Kebutuhan dasar dan sistem kompensasi saja",
      "Fase orientasi, identifikasi, kerja, dan resolusi"
    ],
    "correct": 2,
    "answerText": "Pengalaman dan karakteristik individu, persepsi kognitif-afektif, pengaruh interpersonal-situasional, serta komitmen tindakan",
    "explanation": "Pender menjelaskan perilaku promosi kesehatan melalui beberapa kelompok faktor yang saling berhubungan. Karena itu, edukasi perlu mempertimbangkan individu dan konteksnya.",
    "chapter": "BAB 12",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  },
  {
    "id": 540,
    "text": "[Kasus] Pasien telah memahami masalahnya dan mulai mempercayai perawat, kemudian menyepakati tujuan mengelola kecemasan melalui latihan relaksasi. Perubahan hubungan ini terutama menunjukkan...",
    "options": [
      "Fase resolusi",
      "Fase identifikasi",
      "Fase kerja",
      "Tahap pemulihan fisiologis",
      "Fase orientasi"
    ],
    "correct": 1,
    "answerText": "Fase identifikasi",
    "explanation": "Dalam fase identifikasi, pasien mulai mengenali kebutuhan bantuan dan menentukan tujuan bersama. Hubungan bergerak dari pengenalan awal menuju keterlibatan aktif.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 541,
    "text": "[Kasus] Perawat dan pasien menjalankan latihan koping, mengevaluasi respons, dan menyesuaikan strategi berdasarkan hasil. Aktivitas ini terutama berlangsung pada fase...",
    "options": [
      "Pra-interaksi",
      "Orientasi",
      "Resolusi",
      "Kerja",
      "Identifikasi"
    ],
    "correct": 3,
    "answerText": "Kerja",
    "explanation": "Fase kerja merupakan tahap ketika pasien memanfaatkan sumber daya dan hubungan terapeutik untuk mencapai tujuan. Intervensi dan evaluasi strategi berlangsung pada tahap ini.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 542,
    "text": "[Kasus] Pasien belum mengenal perawat dan tampak ragu menyampaikan masalah. Perawat memperkenalkan diri, menjelaskan kerahasiaan, batas hubungan, dan tujuan pertemuan. Tindakan ini paling sesuai dengan fase...",
    "options": [
      "Kerja",
      "Orientasi",
      "Penilaian hasil saja",
      "Resolusi",
      "Identifikasi"
    ],
    "correct": 1,
    "answerText": "Orientasi",
    "explanation": "Orientasi membangun dasar hubungan, memperjelas peran, dan membantu pasien mengenali masalah. Kejelasan awal dapat meningkatkan rasa aman dan kepercayaan.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 543,
    "text": "[Kasus] Pasien akan pulang dan hubungan perawatan akan berakhir. Perawat meninjau tujuan, mengakui kemajuan, serta membahas tindak lanjut. Ini adalah ciri fase...",
    "options": [
      "Kerja awal",
      "Resolusi",
      "Pengalihan peran",
      "Identifikasi",
      "Orientasi"
    ],
    "correct": 1,
    "answerText": "Resolusi",
    "explanation": "Resolusi menandai penyelesaian hubungan profesional secara terencana. Peninjauan tujuan dan rencana lanjutan membantu pasien melanjutkan kemampuan secara mandiri.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 544,
    "text": "[Kasus] Pasien meminta penjelasan singkat mengenai istilah hasil pemeriksaan yang belum dipahami. Perawat menerangkan makna istilah dalam batas kompetensi dan membantu pasien menyusun pertanyaan untuk dokter. Peran Peplau yang menonjol adalah...",
    "options": [
      "Surrogate",
      "Stranger",
      "Pemimpin informal keluarga",
      "Counselor",
      "Resource person"
    ],
    "correct": 4,
    "answerText": "Resource person",
    "explanation": "Perawat sebagai resource person menyediakan informasi yang relevan dan membantu pasien memahami situasi. Untuk hal di luar kewenangan, perawat mengarahkan kepada tenaga yang tepat.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 545,
    "text": "[Kasus] Pasien marah karena jadwal tindakan berubah. Perawat tidak membalas secara defensif, melainkan membantu pasien mengungkapkan perasaan dan mengidentifikasi kebutuhan informasi. Peran yang menonjol adalah...",
    "options": [
      "Wali pengganti",
      "Konselor",
      "Pengambil keputusan atas nama pasien",
      "Petugas pencatat",
      "Stranger"
    ],
    "correct": 1,
    "answerText": "Konselor",
    "explanation": "Peran konselor membantu pasien memahami pengalaman emosional dan menemukan cara menghadapi situasi. Respons tidak menghakimi membuka ruang komunikasi terapeutik.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 546,
    "text": "[Kasus] Perawat menerima pasien baru dengan sopan dan tidak membawa asumsi negatif dari laporan singkat sebelumnya. Sikap ini paling sesuai dengan peran...",
    "options": [
      "Surrogate",
      "Stranger",
      "Pemimpin",
      "Konselor",
      "Pendidik"
    ],
    "correct": 1,
    "answerText": "Stranger",
    "explanation": "Sebagai stranger, perawat menerima pasien secara hormat sebagai individu yang baru dikenal. Penilaian perlu didasarkan pada interaksi dan data, bukan prasangka.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 547,
    "text": "[Kasus] Pasien menganggap perawat sebagai pengganti figur orang tua dan meminta perhatian pribadi di luar konteks pelayanan. Perawat mengakui perasaan pasien tetapi menjaga batas. Ini berkaitan dengan peran...",
    "options": [
      "Resource person",
      "Pendidik",
      "Stranger",
      "Pemimpin",
      "Surrogate"
    ],
    "correct": 4,
    "answerText": "Surrogate",
    "explanation": "Peran surrogate dapat muncul ketika pasien menghubungkan perawat dengan figur yang bermakna baginya. Perawat perlu memahami dinamika itu tanpa mengubah hubungan menjadi relasi pribadi.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 548,
    "text": "[Kasus] Perawat membantu pasien menyusun langkah harian, mendorong partisipasi, dan mengoordinasikan tujuan dengan tim. Peran yang paling menonjol adalah...",
    "options": [
      "Surrogate",
      "Resource person",
      "Penerima keputusan",
      "Pemimpin",
      "Stranger"
    ],
    "correct": 3,
    "answerText": "Pemimpin",
    "explanation": "Perawat sebagai pemimpin membantu proses kolaboratif dan mendukung partisipasi pasien. Kepemimpinan dalam hubungan terapeutik bukan berarti mengambil alih semua keputusan.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 549,
    "text": "[Kasus] Perawat merasa pasien tertentu sangat menyenangkan karena mengingatkannya pada saudara sendiri. Ia menyadari dapat memberikan perhatian berlebih dan meminta supervisi. Hal ini menunjukkan...",
    "options": [
      "Fase resolusi otomatis",
      "Penggunaan peran surrogate oleh pasien",
      "Komunikasi yang perlu dihindari",
      "Kebutuhan untuk memutus hubungan tanpa evaluasi",
      "Kesadaran diri untuk mencegah respons pribadi mengganggu hubungan terapeutik"
    ],
    "correct": 4,
    "answerText": "Kesadaran diri untuk mencegah respons pribadi mengganggu hubungan terapeutik",
    "explanation": "Kesadaran diri membantu perawat mengenali reaksi pribadi yang dapat memengaruhi objektivitas. Supervisi atau refleksi membantu menjaga batas dan keadilan pelayanan.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 550,
    "text": "[Kasus] Pasien menyampaikan pengalaman traumatis dan perawat mulai merasa kewalahan. Apa respons profesional yang paling tepat?",
    "options": [
      "Menghentikan pasien secara kasar",
      "Tetap mendengarkan dengan empatik, menjaga batas kompetensi, dan mencari dukungan klinis bila diperlukan",
      "Menceritakan pengalaman pribadi untuk mengalihkan perhatian",
      "Memberikan janji bahwa semua masalah akan selesai",
      "Membahas cerita pasien dengan orang yang tidak terlibat"
    ],
    "correct": 1,
    "answerText": "Tetap mendengarkan dengan empatik, menjaga batas kompetensi, dan mencari dukungan klinis bila diperlukan",
    "explanation": "Perawat perlu menunjukkan empati tanpa mengambil peran di luar kompetensi. Dukungan klinis atau supervisi diperlukan bila situasi menimbulkan beban yang memengaruhi pelayanan.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 551,
    "text": "[Kasus] Pada konsultasi daring, pasien menjawab dari tempat umum dan orang lain dapat mendengar percakapan. Perawat sebaiknya...",
    "options": [
      "Mengirim data lengkap ke akun pribadi",
      "Melanjutkan pembahasan karena teknologi dianggap aman",
      "Meminta pasien menyebutkan diagnosis dengan suara keras",
      "Menunda pembahasan sensitif sampai privasi dapat dipastikan atau pasien menyetujui pengaturan yang aman",
      "Menganggap privasi bukan bagian hubungan terapeutik"
    ],
    "correct": 3,
    "answerText": "Menunda pembahasan sensitif sampai privasi dapat dipastikan atau pasien menyetujui pengaturan yang aman",
    "explanation": "Komunikasi jarak jauh tetap harus menjaga kerahasiaan dan privasi. Perawat memastikan lingkungan yang sesuai sebelum membahas informasi sensitif.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 552,
    "text": "[Kasus] Pasien berkali-kali berkata “Saya tidak tahu harus mulai dari mana.” Perawat bertanya terbuka tentang hal yang paling mengganggu saat ini dan memberi waktu untuk menjawab. Teknik ini bertujuan...",
    "options": [
      "Mengarahkan pasien pada jawaban tertentu",
      "Membantu pasien memulai eksplorasi pengalaman dan mengidentifikasi masalah",
      "Mengakhiri fase orientasi tanpa pengkajian",
      "Mengambil keputusan menggantikan pasien",
      "Menghindari keterlibatan emosional"
    ],
    "correct": 1,
    "answerText": "Membantu pasien memulai eksplorasi pengalaman dan mengidentifikasi masalah",
    "explanation": "Pertanyaan terbuka memberi ruang bagi pasien menyusun cerita dan mengidentifikasi hal yang dianggap penting. Ini mendukung komunikasi terapeutik dan penentuan tujuan.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 553,
    "text": "[Kasus] Perawat berkata, “Saya bisa memahami bahwa situasi ini terasa berat; apa bagian yang paling sulit bagi Anda?” Respons tersebut terutama menunjukkan...",
    "options": [
      "Konfrontasi yang menghakimi",
      "Jaminan palsu",
      "Pengabaian emosi",
      "Empati disertai eksplorasi pengalaman pasien",
      "Simpati yang mengalihkan fokus ke perawat"
    ],
    "correct": 3,
    "answerText": "Empati disertai eksplorasi pengalaman pasien",
    "explanation": "Empati mengakui pengalaman pasien tanpa mengambil alih cerita. Pertanyaan lanjutan membantu pasien mengeksplorasi pengalaman secara lebih mendalam.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 554,
    "text": "[Kasus] Pasien meminta perawat menjadi teman dekat setelah pulang dan terus mengirim pesan pribadi. Perawat perlu...",
    "options": [
      "Menerima hubungan personal untuk menjaga kepercayaan",
      "Menyebarkan pesan pasien kepada rekan kerja yang tidak terkait",
      "Mengabaikan semua kebutuhan tindak lanjut",
      "Membalas pesan setiap saat dengan akun pribadi",
      "Menjelaskan batas profesional dan menyampaikan jalur komunikasi tindak lanjut yang resmi"
    ],
    "correct": 4,
    "answerText": "Menjelaskan batas profesional dan menyampaikan jalur komunikasi tindak lanjut yang resmi",
    "explanation": "Batas profesional menjaga fokus hubungan terapeutik dan melindungi kedua pihak. Kebutuhan tindak lanjut tetap difasilitasi melalui kanal pelayanan yang tepat.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 555,
    "text": "[Kasus] Pasien tidak lagi memerlukan bantuan langsung tetapi khawatir berpisah dari perawat. Perawat mengakui perasaan tersebut dan mengulas keterampilan yang dapat digunakan setelah pulang. Ini paling sesuai dengan...",
    "options": [
      "Fase orientasi yang baru dimulai",
      "Persiapan resolusi dan peningkatan kemandirian pasien",
      "Penggantian hubungan profesional dengan pertemanan",
      "Penguatan ketergantungan",
      "Pengabaian respons emosional"
    ],
    "correct": 1,
    "answerText": "Persiapan resolusi dan peningkatan kemandirian pasien",
    "explanation": "Pengakhiran hubungan dapat memunculkan emosi. Membahas kemajuan, strategi mandiri, dan tindak lanjut membantu pasien menjalani resolusi secara sehat.",
    "chapter": "BAB 13",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 556,
    "text": "[Kasus] Unit menerima laporan insiden setelah pergantian shift. Tim memetakan kapan informasi diterima, siapa yang mencatat, dan bagaimana pesan diteruskan. Komponen sistem yang terutama dianalisis adalah...",
    "options": [
      "Batas fisik gedung",
      "Outcome jangka panjang saja",
      "Kebutuhan spiritual pasien",
      "Input klinis saja",
      "Alur proses dan komunikasi antarkomponen"
    ],
    "correct": 4,
    "answerText": "Alur proses dan komunikasi antarkomponen",
    "explanation": "Informasi melewati beberapa tahap dan aktor. Pemetaan alur membantu menemukan titik kehilangan atau keterlambatan data dalam proses sistem.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 557,
    "text": "[Kasus] Rumah sakit menilai jumlah tenaga, obat, tempat tidur, dan alat sebelum membuka layanan baru. Dalam model input-proses-output, komponen tersebut termasuk...",
    "options": [
      "Outcome",
      "Output",
      "Proses",
      "Umpan balik",
      "Input"
    ],
    "correct": 4,
    "answerText": "Input",
    "explanation": "Tenaga, obat, tempat tidur, dan alat merupakan sumber daya yang masuk ke sistem dan digunakan dalam proses pelayanan.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 558,
    "text": "[Kasus] Setelah alur baru diterapkan, tim memantau jumlah kesalahan, waktu tunggu, dan pengalaman pasien untuk memutuskan perbaikan berikutnya. Data ini berfungsi sebagai...",
    "options": [
      "Batas sistem",
      "Umpan balik",
      "Input",
      "Lingkungan tetap",
      "Subsistem terpisah"
    ],
    "correct": 1,
    "answerText": "Umpan balik",
    "explanation": "Umpan balik memberi informasi mengenai kinerja dan hasil yang digunakan untuk menyesuaikan sistem. Pemantauan memungkinkan perbaikan berdasarkan data.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 559,
    "text": "[Kasus] Klinik mengubah sistem pendaftaran, tetapi pasien tetap mengalami antrean karena proses verifikasi di laboratorium menjadi titik hambatan baru. Kesimpulan sistemik yang tepat adalah...",
    "options": [
      "Antrean tidak perlu diukur",
      "Perubahan pada satu subsistem dapat memindahkan hambatan ke subsistem lain",
      "Setiap bagian selalu bekerja secara independen",
      "Keberhasilan pendaftaran membuktikan seluruh sistem membaik",
      "Laboratorium berada di luar sistem pelayanan"
    ],
    "correct": 1,
    "answerText": "Perubahan pada satu subsistem dapat memindahkan hambatan ke subsistem lain",
    "explanation": "Komponen sistem saling bergantung. Perbaikan lokal perlu dinilai terhadap dampak pada keseluruhan alur agar tidak memindahkan bottleneck.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 560,
    "text": "[Kasus] Rumah sakit membuat jalur komunikasi dengan dinas kesehatan untuk menerima peringatan penyakit menular dan menyesuaikan pelayanan. Ini menunjukkan...",
    "options": [
      "Sistem tanpa batas",
      "Proses yang tidak membutuhkan input",
      "Sistem yang tidak mempunyai subsistem",
      "Sistem tertutup yang tidak menerima pengaruh luar",
      "Sistem terbuka yang bertukar informasi dengan lingkungan"
    ],
    "correct": 4,
    "answerText": "Sistem terbuka yang bertukar informasi dengan lingkungan",
    "explanation": "Sistem terbuka berinteraksi dengan lingkungannya dan dapat menyesuaikan diri terhadap informasi atau perubahan dari luar.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 561,
    "text": "[Kasus] Manajer menilai suatu perubahan berhasil karena waktu pelayanan turun, tetapi tidak mengukur kesalahan dan kepuasan pasien. Kekurangan evaluasi tersebut adalah...",
    "options": [
      "Terlalu banyak indikator yang diukur",
      "Waktu pelayanan tidak dapat menjadi indikator",
      "Sistem tidak boleh memiliki tujuan",
      "Outcome dinilai terlalu sempit dan belum mencerminkan mutu secara menyeluruh",
      "Input tidak perlu dipertimbangkan"
    ],
    "correct": 3,
    "answerText": "Outcome dinilai terlalu sempit dan belum mencerminkan mutu secara menyeluruh",
    "explanation": "Kecepatan hanyalah salah satu aspek hasil. Penilaian mutu perlu mencakup keselamatan, efektivitas, kesinambungan, dan pengalaman pasien sesuai tujuan layanan.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 562,
    "text": "[Kasus] Dalam rapat, perawat, farmasi, dokter, dan petugas administrasi bersama-sama merancang perubahan distribusi obat. Alasan sistemik pelibatan lintas unit adalah...",
    "options": [
      "Kolaborasi memperlambat semua proses",
      "Setiap pemangku kepentingan memiliki informasi dan peran yang saling berkaitan",
      "Setiap subsistem sebaiknya bekerja tanpa komunikasi",
      "Proses distribusi tidak dipengaruhi administrasi",
      "Keputusan hanya perlu dibuat oleh unit yang paling cepat"
    ],
    "correct": 1,
    "answerText": "Setiap pemangku kepentingan memiliki informasi dan peran yang saling berkaitan",
    "explanation": "Alur distribusi obat melibatkan banyak bagian. Pelibatan stakeholder membantu mengantisipasi konsekuensi dan menjaga kesesuaian perubahan dengan proses nyata.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 563,
    "text": "[Kasus] Setelah terjadi gangguan listrik, unit mampu menggunakan prosedur cadangan, mengalihkan layanan penting, dan memulihkan fungsi secara bertahap. Kemampuan ini disebut...",
    "options": [
      "Output langsung",
      "Batas tetap",
      "Resiliensi sistem",
      "Sistem tertutup",
      "Umpan balik negatif saja"
    ],
    "correct": 2,
    "answerText": "Resiliensi sistem",
    "explanation": "Resiliensi adalah kemampuan sistem menyerap gangguan, beradaptasi, dan memulihkan fungsi penting. Prosedur cadangan dan koordinasi mendukung kemampuan tersebut.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 564,
    "text": "[Kasus] Perawat ingin memperbaiki keterlambatan pengkajian. Ia membuat diagram urutan kerja dan menandai titik pasien menunggu paling lama. Teknik yang digunakan adalah...",
    "options": [
      "Pemetaan proses",
      "Pengkajian stimulus residual",
      "Pengukuran efikasi diri",
      "Penilaian kenyamanan transcendence",
      "Penilaian fase resolusi"
    ],
    "correct": 0,
    "answerText": "Pemetaan proses",
    "explanation": "Pemetaan proses menggambarkan tahapan dan perpindahan pekerjaan. Titik tunggu dapat terlihat sehingga tim dapat menentukan area perbaikan.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 565,
    "text": "[Kasus] Penambahan formulir keselamatan membuat perawat mengulang data yang sama di tiga sistem sehingga waktu bersama pasien berkurang. Evaluasi perbaikan yang tepat adalah...",
    "options": [
      "Meminta pasien mengisi semua catatan klinis",
      "Menilai kembali desain sistem agar pengumpulan data tidak menciptakan duplikasi dan beban baru",
      "Menganggap duplikasi sebagai tanda mutu",
      "Menambahkan formulir keempat agar semua unit memiliki salinan",
      "Menghapus seluruh dokumentasi keselamatan"
    ],
    "correct": 1,
    "answerText": "Menilai kembali desain sistem agar pengumpulan data tidak menciptakan duplikasi dan beban baru",
    "explanation": "Perubahan sistem perlu memperhatikan konsekuensi yang tidak diinginkan. Duplikasi dapat meningkatkan beban dan mengurangi waktu pelayanan sehingga desain perlu disederhanakan.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 566,
    "text": "[Kasus] Di sebuah puskesmas, perubahan jadwal imunisasi meningkatkan jumlah kehadiran tetapi mengurangi ketersediaan petugas untuk layanan lain. Analisis yang paling tepat adalah...",
    "options": [
      "Memisahkan jadwal imunisasi dari sumber daya tenaga",
      "Mengabaikan dampak pada layanan lain",
      "Menganggap hasil positif satu indikator cukup",
      "Menilai trade-off dan dampak perubahan terhadap keseluruhan sistem",
      "Menilai program hanya dari kehadiran imunisasi"
    ],
    "correct": 3,
    "answerText": "Menilai trade-off dan dampak perubahan terhadap keseluruhan sistem",
    "explanation": "Sistem memiliki sumber daya terbatas dan saling ketergantungan. Peningkatan kinerja satu layanan harus dianalisis bersama dampaknya pada layanan lain.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 567,
    "text": "[Kasus] Tim membuat indikator waktu respons, angka kejadian, dan keluhan pasien sebelum perubahan diterapkan, lalu mengukurnya kembali. Cara ini membantu...",
    "options": [
      "Membuktikan semua perubahan selalu berhasil",
      "Menggantikan umpan balik dengan dugaan",
      "Menentukan penyebab tanpa analisis",
      "Membandingkan kondisi awal dengan hasil perubahan secara terukur",
      "Menghilangkan kebutuhan pengkajian proses"
    ],
    "correct": 3,
    "answerText": "Membandingkan kondisi awal dengan hasil perubahan secara terukur",
    "explanation": "Data dasar memungkinkan tim membandingkan kondisi sebelum dan sesudah intervensi. Pengukuran yang konsisten mendukung penilaian efektivitas perubahan.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 568,
    "text": "[Kasus] Setiap unit memiliki target internal yang tercapai, tetapi pasien harus mengulang riwayat dan menunggu lama saat berpindah unit. Prioritas perbaikan seharusnya...",
    "options": [
      "Menilai tiap unit secara terpisah saja",
      "Memperbaiki integrasi dan kesinambungan alur lintas unit",
      "Meminta pasien menjadi penghubung utama tanpa dukungan",
      "Menambah target masing-masing unit tanpa koordinasi",
      "Mengurangi informasi yang dibagikan saat serah terima"
    ],
    "correct": 1,
    "answerText": "Memperbaiki integrasi dan kesinambungan alur lintas unit",
    "explanation": "Hasil sistem bergantung pada koordinasi antarbagian. Integrasi informasi dan alur dapat memperbaiki pengalaman pasien yang melintasi beberapa unit.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 569,
    "text": "[Kasus] Sistem pemberitahuan otomatis menghasilkan banyak alarm yang tidak relevan sehingga petugas mengabaikan peringatan penting. Masalah ini menunjukkan perlunya...",
    "options": [
      "Menganggap kelelahan alarm tidak memengaruhi sistem",
      "Memaksimalkan jumlah alarm tanpa seleksi",
      "Menyesuaikan informasi dan umpan balik agar relevan dengan kapasitas pengguna",
      "Menyerahkan pemilahan alarm kepada pasien",
      "Menghilangkan seluruh peringatan keselamatan"
    ],
    "correct": 2,
    "answerText": "Menyesuaikan informasi dan umpan balik agar relevan dengan kapasitas pengguna",
    "explanation": "Informasi berlebihan dapat menurunkan perhatian terhadap sinyal penting. Sistem perlu mengatur ambang, prioritas, dan relevansi notifikasi agar umpan balik berguna.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "studi-kasus"
  },
  {
    "id": 570,
    "text": "Dalam sebuah sistem pelayanan, subsistem paling tepat dipahami sebagai...",
    "options": [
      "Unit yang sepenuhnya terpisah dan tidak berinteraksi",
      "Seluruh hasil akhir sistem",
      "Satu prosedur yang tidak memengaruhi pelayanan lain",
      "Informasi dari lingkungan saja",
      "Bagian yang menjalankan fungsi tertentu dan berhubungan dengan bagian lain dalam sistem yang lebih besar"
    ],
    "correct": 4,
    "answerText": "Bagian yang menjalankan fungsi tertentu dan berhubungan dengan bagian lain dalam sistem yang lebih besar",
    "explanation": "Subsistem merupakan bagian dari sistem yang lebih besar. Fungsi setiap bagian perlu dipahami bersama hubungan dan ketergantungannya dengan bagian lain.",
    "chapter": "BAB 14",
    "pack": "uas-belajar",
    "type": "konsep-aplikasi"
  }
];

export const uasPracticeBab6To14Questions = [
  {
    "id": 571,
    "text": "[Kasus] Pasien dengan penyakit paru dirawat di ruangan yang pengap. Keluarga meminta jendela selalu ditutup karena takut udara luar masuk, sedangkan perawat juga mengetahui kualitas udara luar sedang buruk. Keputusan paling sesuai dengan prinsip Nightingale adalah...",
    "options": [
      "Mengutamakan keinginan keluarga tanpa menilai kebutuhan pasien",
      "Menggunakan pewangi untuk menutupi udara pengap",
      "Membuka jendela terus-menerus tanpa melihat paparan",
      "Menutup seluruh ventilasi dan mengabaikan kualitas udara ruangan",
      "Menilai keamanan udara luar dan kualitas ventilasi, lalu memilih cara sirkulasi udara yang aman bagi pasien"
    ],
    "correct": 4,
    "answerText": "Menilai keamanan udara luar dan kualitas ventilasi, lalu memilih cara sirkulasi udara yang aman bagi pasien",
    "explanation": "Nightingale menekankan udara segar dan lingkungan sehat, tetapi penerapannya harus mempertimbangkan keselamatan dan kondisi nyata. Prinsipnya bukan membuka jendela secara kaku, melainkan memastikan sirkulasi yang sesuai.",
    "chapter": "BAB 6",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 572,
    "text": "[Kasus] Seorang pasien pascaoperasi sulit beristirahat karena petugas sering membangunkan untuk tindakan yang sebenarnya dapat dijadwalkan bersamaan. Tindakan prioritas perawat adalah...",
    "options": [
      "Memberikan obat tidur tanpa menilai penyebab gangguan",
      "Memindahkan pasien tanpa pengkajian",
      "Menghilangkan seluruh pemantauan pasien",
      "Mengatur jadwal kegiatan yang dapat digabung agar periode istirahat lebih terlindungi",
      "Meminta pasien menerima gangguan karena itu bagian rumah sakit"
    ],
    "correct": 3,
    "answerText": "Mengatur jadwal kegiatan yang dapat digabung agar periode istirahat lebih terlindungi",
    "explanation": "Nightingale menekankan pentingnya istirahat dan pengendalian gangguan lingkungan. Pengaturan jadwal mengurangi interupsi tanpa mengorbankan tindakan yang wajib dilakukan.",
    "chapter": "BAB 6",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 573,
    "text": "[Kasus] Pasien dengan mobilitas terbatas mengalami iritasi kulit karena seprai lembap setelah berkeringat. Intervensi yang paling langsung sesuai prinsip lingkungan Nightingale adalah...",
    "options": [
      "Memberi edukasi tentang efikasi diri",
      "Mengabaikan kondisi tempat tidur selama tanda vital stabil",
      "Mengganti seprai yang lembap dan menjaga tempat tidur tetap bersih serta kering",
      "Memusatkan tindakan pada dukungan sosial",
      "Meminta pasien menyesuaikan diri dengan kelembapan"
    ],
    "correct": 2,
    "answerText": "Mengganti seprai yang lembap dan menjaga tempat tidur tetap bersih serta kering",
    "explanation": "Kebersihan dan penataan tempat tidur termasuk faktor lingkungan langsung. Mengganti linen yang lembap membantu menjaga kenyamanan dan mencegah masalah kulit.",
    "chapter": "BAB 6",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 574,
    "text": "[Kasus] Perawat ingin mengurangi bau menyengat di ruang rawat. Ia mengusulkan menyemprot pewangi kuat setiap jam. Penilaian paling tepat terhadap usulan ini adalah...",
    "options": [
      "Paling tepat karena Nightingale menyarankan semua bau ditutupi pewangi",
      "Belum tentu tepat karena perlu menghilangkan sumber bau dan memastikan bahan tidak mengganggu pasien",
      "Tidak perlu mempertimbangkan respons pasien",
      "Bau ruangan hanya masalah estetika dan tidak berkaitan dengan perawatan",
      "Pewangi lebih penting daripada kebersihan sumber bau"
    ],
    "correct": 1,
    "answerText": "Belum tentu tepat karena perlu menghilangkan sumber bau dan memastikan bahan tidak mengganggu pasien",
    "explanation": "Perhatian Nightingale adalah kualitas lingkungan yang mendukung pemulihan, bukan sekadar menutupi bau. Sumber bau dan kemungkinan iritasi perlu diatasi dengan cara aman.",
    "chapter": "BAB 6",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 575,
    "text": "[Kasus] Pasien tidak menghabiskan makanan karena jadwal makan bertepatan dengan tindakan perawatan. Tim mengubah koordinasi waktu agar pasien dapat makan dalam kondisi nyaman. Hal ini paling sesuai dengan...",
    "options": [
      "Memaksa pasien makan tanpa menilai situasi",
      "Menambah suplemen tanpa pengkajian",
      "Menganggap asupan hanya tanggung jawab dapur",
      "Menghapus jadwal tindakan yang wajib",
      "Mengatur faktor lingkungan dan rutinitas agar mendukung pemenuhan nutrisi"
    ],
    "correct": 4,
    "answerText": "Mengatur faktor lingkungan dan rutinitas agar mendukung pemenuhan nutrisi",
    "explanation": "Nightingale memberi perhatian pada nutrisi dan keadaan yang memungkinkan pasien makan. Koordinasi waktu merupakan penyesuaian lingkungan pelayanan untuk mendukung kebutuhan pasien.",
    "chapter": "BAB 6",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 576,
    "text": "[Kasus] Ketika mengevaluasi kondisi kamar, perawat mendapati pasien lebih nyaman setelah tingkat kebisingan dikurangi tetapi masih mengeluh nyeri. Kesimpulan paling tepat adalah...",
    "options": [
      "Lingkungan merupakan satu-satunya penyebab semua keluhan",
      "Keluhan nyeri tidak relevan setelah kamar nyaman",
      "Penurunan kebisingan membuktikan pasien tidak lagi membutuhkan intervensi",
      "Teori Nightingale melarang penggunaan intervensi lain",
      "Perbaikan lingkungan membantu sebagian kebutuhan, tetapi masalah nyeri tetap perlu dikaji dan ditangani"
    ],
    "correct": 4,
    "answerText": "Perbaikan lingkungan membantu sebagian kebutuhan, tetapi masalah nyeri tetap perlu dikaji dan ditangani",
    "explanation": "Lingkungan merupakan faktor penting tetapi bukan satu-satunya aspek perawatan. Perawat perlu mengevaluasi respons dan tetap menangani kebutuhan lain seperti nyeri.",
    "chapter": "BAB 6",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 577,
    "text": "[Kasus] Pasien mampu berpakaian sendiri tetapi lambat karena kelemahan satu tangan. Perawat ingin menyelesaikan perawatan dengan cepat dan berniat memakaikan semua pakaian. Pilihan paling sesuai Henderson adalah...",
    "options": [
      "Menganggap kecepatan lebih penting daripada kemandirian",
      "Menunda berpakaian sampai pasien pulih penuh",
      "Memberi bantuan pada bagian yang sulit dan menyediakan waktu agar pasien tetap melakukan bagian yang mampu",
      "Meminta keluarga melakukan semua aktivitas",
      "Memakaikan seluruh pakaian agar jadwal tidak terlambat"
    ],
    "correct": 2,
    "answerText": "Memberi bantuan pada bagian yang sulit dan menyediakan waktu agar pasien tetap melakukan bagian yang mampu",
    "explanation": "Henderson mengarahkan bantuan untuk memenuhi kekurangan kekuatan, kemauan, atau pengetahuan. Bagian yang masih mampu dilakukan pasien perlu dipertahankan demi kemandirian.",
    "chapter": "BAB 7",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 578,
    "text": "[Kasus] Pasien dapat mengikuti instruksi latihan, tetapi tidak mau mencoba karena pernah jatuh. Perawat memulai latihan dengan pendampingan dan target kecil setelah menilai keamanan. Unsur yang terutama dibantu adalah...",
    "options": [
      "Kekuatan karena pasien tidak mampu bergerak sama sekali",
      "Kemauan yang dipengaruhi rasa takut, sambil memperhatikan kemampuan fisik",
      "Kebutuhan rekreasi karena latihan dianggap hiburan",
      "Kebutuhan spiritual karena pasien pernah jatuh",
      "Pengetahuan karena pasien tidak memahami instruksi"
    ],
    "correct": 1,
    "answerText": "Kemauan yang dipengaruhi rasa takut, sambil memperhatikan kemampuan fisik",
    "explanation": "Pasien memahami instruksi, sehingga masalah utama adalah kesiapan atau kemauan yang terhambat rasa takut. Pendekatan bertahap dan aman dapat mendukung keterlibatan tanpa mengabaikan kondisi fisik.",
    "chapter": "BAB 7",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 579,
    "text": "[Kasus] Perawat merancang pemulangan pasien dengan menilai kemampuan bernapas, makan, eliminasi, bergerak, tidur, berpakaian, berkomunikasi, beribadah, bekerja, rekreasi, belajar, menjaga suhu, dan menghindari bahaya. Landasan pengkajiannya adalah...",
    "options": [
      "Empat mode adaptasi Roy",
      "Empat belas kebutuhan dasar Henderson",
      "Tiga sistem keperawatan Orem",
      "Empat konteks kenyamanan Kolcaba",
      "Lima variabel klien Neuman"
    ],
    "correct": 1,
    "answerText": "Empat belas kebutuhan dasar Henderson",
    "explanation": "Daftar tersebut menggambarkan 14 kebutuhan dasar dalam teori Henderson. Pengkajian membantu menemukan bagian kebutuhan yang belum mampu dipenuhi secara mandiri.",
    "chapter": "BAB 7",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 580,
    "text": "[Kasus] Pasien mampu memahami edukasi perawatan stoma, tetapi penglihatan yang menurun membuatnya kesulitan melihat langkah-langkah kecil. Pilihan perawat paling sesuai adalah...",
    "options": [
      "Menyerahkan seluruh perawatan kepada keluarga",
      "Menganggap pasien tidak memiliki kemauan",
      "Menyesuaikan alat bantu dan demonstrasi agar pengetahuan pasien dapat diterapkan secara mandiri",
      "Mengulang penjelasan verbal yang sama tanpa modifikasi",
      "Menghapus tujuan kemandirian"
    ],
    "correct": 2,
    "answerText": "Menyesuaikan alat bantu dan demonstrasi agar pengetahuan pasien dapat diterapkan secara mandiri",
    "explanation": "Kebutuhan bantuan dapat berkaitan dengan kekuatan, kemauan, atau pengetahuan, tetapi juga harus melihat kondisi yang menghalangi pelaksanaan. Adaptasi alat dan demonstrasi membantu pasien mempraktikkan pengetahuan.",
    "chapter": "BAB 7",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 581,
    "text": "[Kasus] Pasien ingin tetap melakukan ibadah, tetapi jadwal prosedur berulang kali mengganggu. Prosedur tidak bersifat darurat dan dapat dijadwalkan ulang. Respons yang tepat adalah...",
    "options": [
      "Meminta pasien menunda seluruh ibadah sampai pulang",
      "Menganggap ibadah tidak termasuk kebutuhan dasar",
      "Memindahkan keputusan kepada keluarga tanpa melibatkan pasien",
      "Mengabaikan permintaan karena prosedur selalu lebih utama",
      "Mengatur jadwal yang menghormati kebutuhan spiritual selama tetap aman secara klinis"
    ],
    "correct": 4,
    "answerText": "Mengatur jadwal yang menghormati kebutuhan spiritual selama tetap aman secara klinis",
    "explanation": "Henderson memasukkan kebutuhan beribadah sesuai keyakinan. Penyesuaian jadwal yang aman menghormati kebutuhan individu dan martabatnya.",
    "chapter": "BAB 7",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 582,
    "text": "[Kasus] Pasien menguasai perawatan diri di rumah, tetapi saat dirawat ia ingin semua tindakan dilakukan perawat karena merasa lebih nyaman. Apa respons yang paling sesuai dengan Henderson?",
    "options": [
      "Menerima ketergantungan penuh tanpa pengkajian",
      "Mengeksplorasi alasan pasien dan mendorong partisipasi sesuai kemampuan tanpa memaksakan",
      "Menolak semua bantuan karena pasien pernah mandiri",
      "Melakukan semua tindakan tanpa menjelaskan tujuan",
      "Menghentikan perawatan sampai pasien berubah"
    ],
    "correct": 1,
    "answerText": "Mengeksplorasi alasan pasien dan mendorong partisipasi sesuai kemampuan tanpa memaksakan",
    "explanation": "Henderson mengutamakan kemandirian, tetapi bantuan harus peka terhadap kondisi dan kemauan pasien. Perawat perlu memahami alasan pasien serta mendorong partisipasi yang realistis.",
    "chapter": "BAB 7",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 583,
    "text": "[Kasus] Pasien mengalami penurunan kesadaran dan belum dapat memenuhi kebutuhan makan, kebersihan, serta eliminasi. Perawat melakukan hampir seluruh tindakan perawatan diri. Sistem Orem yang tepat adalah...",
    "options": [
      "Kompensasi penuh",
      "Perawatan diri universal tanpa bantuan",
      "Agen perawatan dependen saja",
      "Dukungan-edukasi",
      "Kompensasi sebagian"
    ],
    "correct": 0,
    "answerText": "Kompensasi penuh",
    "explanation": "Pasien tidak mampu melakukan tindakan perawatan diri, sehingga perawat melakukan sebagian besar atau seluruh tindakan yang dibutuhkan. Ini sesuai sistem kompensasi penuh.",
    "chapter": "BAB 8",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 584,
    "text": "[Kasus] Pasien pascastroke mampu makan dan menyikat gigi, tetapi membutuhkan bantuan mandi dan berpindah. Perawat mengajak pasien tetap melakukan aktivitas yang dikuasai. Dasar pemilihan sistem adalah...",
    "options": [
      "Pasien sudah sepenuhnya mandiri",
      "Kesenjangan kemampuan perawatan diri hanya pada sebagian kebutuhan",
      "Perawat harus selalu mengambil alih untuk mempercepat pemulihan",
      "Semua pasien stroke membutuhkan kompensasi penuh",
      "Kebutuhan pasien termasuk perkembangan normal saja"
    ],
    "correct": 1,
    "answerText": "Kesenjangan kemampuan perawatan diri hanya pada sebagian kebutuhan",
    "explanation": "Sistem kompensasi sebagian dipilih ketika pasien mampu memenuhi beberapa kebutuhan tetapi membutuhkan bantuan pada lainnya. Kemampuan yang ada tetap dipertahankan.",
    "chapter": "BAB 8",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 585,
    "text": "[Kasus] Pasien baru mendapat resep obat jangka panjang. Ia mampu menelan obat tetapi tidak tahu waktu dan dosis yang benar. Intervensi utama perawat adalah...",
    "options": [
      "Meminta keluarga membuat keputusan tanpa melibatkan pasien",
      "Memberikan obat tanpa penjelasan untuk seterusnya",
      "Mengambil alih seluruh aktivitas harian pasien",
      "Mengajarkan jadwal dan cara penggunaan obat serta memeriksa pemahaman pasien",
      "Menganggap pasien tidak mampu melakukan perawatan diri"
    ],
    "correct": 3,
    "answerText": "Mengajarkan jadwal dan cara penggunaan obat serta memeriksa pemahaman pasien",
    "explanation": "Pasien memiliki kemampuan fisik, tetapi pengetahuan belum memadai. Sistem dukungan-edukasi paling tepat karena perawat membantu pasien belajar melakukan perawatan diri.",
    "chapter": "BAB 8",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 586,
    "text": "[Kasus] Pasien mengatakan tidak mampu membeli alat untuk perawatan luka di rumah. Perawat menyimpulkan bahwa masalah ini semata-mata kekurangan kemauan. Penilaian yang lebih tepat adalah...",
    "options": [
      "Perawat tidak perlu menilai faktor ekonomi",
      "Defisit perawatan diri selalu merupakan pilihan pasien",
      "Akses alat tidak berpengaruh terhadap tindakan",
      "Kemampuan perawatan diri hanya ditentukan motivasi",
      "Sumber daya dan kondisi lingkungan merupakan faktor pengondisian yang dapat memengaruhi kemampuan perawatan diri"
    ],
    "correct": 4,
    "answerText": "Sumber daya dan kondisi lingkungan merupakan faktor pengondisian yang dapat memengaruhi kemampuan perawatan diri",
    "explanation": "Orem memasukkan sumber daya dan lingkungan sebagai faktor pengondisian dasar. Hambatan finansial dapat membuat tindakan perawatan diri tidak dapat dilakukan meskipun pasien memiliki kemauan dan pengetahuan.",
    "chapter": "BAB 8",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 587,
    "text": "[Kasus] Pasien dapat melakukan perawatan diri tetapi membutuhkan pengawasan awal untuk memastikan teknik injeksi benar. Setelah beberapa kali latihan, pasien mampu melakukannya secara aman. Perubahan intervensi terbaik adalah...",
    "options": [
      "Menganggap satu keberhasilan menjamin tidak ada risiko",
      "Mengurangi bantuan bertahap dan tetap mengevaluasi kemampuan serta keselamatan",
      "Meningkatkan bantuan ketika kemampuan meningkat",
      "Meneruskan pengambilalihan tindakan sepenuhnya",
      "Menghentikan semua tindak lanjut"
    ],
    "correct": 1,
    "answerText": "Mengurangi bantuan bertahap dan tetap mengevaluasi kemampuan serta keselamatan",
    "explanation": "Sistem dukungan-edukasi dapat disesuaikan seiring peningkatan agensi perawatan diri. Pengawasan diturunkan sesuai kemampuan tetapi evaluasi keselamatan tetap diperlukan.",
    "chapter": "BAB 8",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 588,
    "text": "[Kasus] Anak dengan kebutuhan khusus belum mampu mengelola kebersihan diri, dan orang tua menjalankan perawatan setiap hari. Dalam Orem, kemampuan orang tua sebagai pemberi bantuan disebut...",
    "options": [
      "Sistem kompensasi sebagian otomatis",
      "Faktor penyimpangan kesehatan",
      "Agen perawatan dependen",
      "Tuntutan perawatan terapeutik anak",
      "Agen perawatan diri anak"
    ],
    "correct": 2,
    "answerText": "Agen perawatan dependen",
    "explanation": "Agen perawatan dependen adalah orang yang melakukan tindakan perawatan bagi individu yang bergantung. Orang tua dapat menjalankan peran ini sesuai kebutuhan anak.",
    "chapter": "BAB 8",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 589,
    "text": "[Kasus] Pasien mengalami kelemahan setelah stroke dan khawatir tidak dapat kembali menjadi pencari nafkah keluarga. Perawat menyusun pengkajian aktivitas fisik sekaligus perubahan peran. Pendekatan Roy paling tepat karena...",
    "options": [
      "Mode fungsi peran tidak relevan setelah sakit",
      "Semua masalah pasien termasuk mode fisiologis",
      "Perawat hanya perlu mengidentifikasi stimulus fokal",
      "Respons pasien perlu dikaji pada beberapa mode adaptasi yang saling berkaitan",
      "Dukungan keluarga menggantikan pengkajian adaptasi"
    ],
    "correct": 3,
    "answerText": "Respons pasien perlu dikaji pada beberapa mode adaptasi yang saling berkaitan",
    "explanation": "Roy memandang individu sebagai sistem adaptif dengan empat mode. Gangguan fisik dapat memengaruhi fungsi peran dan konsep diri sehingga perlu dikaji secara luas.",
    "chapter": "BAB 9",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 590,
    "text": "[Kasus] Pasien mengetahui diagnosis hari ini, sementara konflik keluarga dan biaya terapi sudah berlangsung berbulan-bulan. Dalam pengkajian stimulus Roy, diagnosis baru paling tepat dikategorikan sebagai...",
    "options": [
      "Stimulus kontekstual",
      "Stimulus residual",
      "Mekanisme cognator",
      "Stimulus fokal",
      "Respons adaptif"
    ],
    "correct": 3,
    "answerText": "Stimulus fokal",
    "explanation": "Diagnosis yang baru diterima merupakan rangsangan utama yang paling langsung dihadapi pasien. Konflik dan biaya dapat menjadi stimulus kontekstual.",
    "chapter": "BAB 9",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 591,
    "text": "[Kasus] Pasien sulit tidur karena percaya bahwa setiap rasa nyeri menandakan penyakitnya memburuk, meskipun pemeriksaan belum menunjukkan hal tersebut. Perawat mengeksplorasi keyakinan dan penilaian pasien. Mekanisme Roy yang paling terkait adalah...",
    "options": [
      "Cognator",
      "Regulator",
      "Sistem kompensasi penuh",
      "Garis pertahanan normal",
      "Proses input-output"
    ],
    "correct": 0,
    "answerText": "Cognator",
    "explanation": "Cognator berkaitan dengan persepsi, pembelajaran, penilaian, dan emosi. Keyakinan pasien tentang makna nyeri merupakan bagian dari proses kognitif yang memengaruhi respons.",
    "chapter": "BAB 9",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 592,
    "text": "[Kasus] Setelah mendapat dukungan, pasien mulai kembali berinteraksi dengan teman dan menerima bantuan keluarga. Mode adaptasi yang paling jelas membaik adalah...",
    "options": [
      "Fisiologis",
      "Regulator",
      "Fungsi eliminasi",
      "Konsep diri fisik",
      "Interdependensi"
    ],
    "correct": 4,
    "answerText": "Interdependensi",
    "explanation": "Interdependensi menilai hubungan saling memberi dan menerima dukungan, kasih sayang, serta perhatian. Perubahan interaksi sosial menunjukkan adaptasi pada mode tersebut.",
    "chapter": "BAB 9",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 593,
    "text": "[Kasus] Pasien menunjukkan respons yang tidak adaptif pada mode konsep diri, sedangkan fungsi fisiologis stabil. Evaluasi perawat sebaiknya...",
    "options": [
      "Memusatkan intervensi pada respons maladaptif yang teridentifikasi dan tetap memantau mode lain",
      "Menyimpulkan seluruh adaptasi pasien gagal",
      "Mengabaikan masalah karena tanda vital normal",
      "Menganggap semua mode harus membaik bersamaan",
      "Mengulang intervensi fisiologis yang tidak berkaitan"
    ],
    "correct": 0,
    "answerText": "Memusatkan intervensi pada respons maladaptif yang teridentifikasi dan tetap memantau mode lain",
    "explanation": "Roy memungkinkan pengkajian mode secara spesifik namun saling terkait. Intervensi diprioritaskan sesuai respons maladaptif, sementara pengkajian tetap menyeluruh.",
    "chapter": "BAB 9",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 594,
    "text": "[Kasus] Pasien kembali bekerja dengan penyesuaian tugas setelah rehabilitasi. Perawat mengevaluasi apakah peran baru tersebut dapat dijalankan tanpa memperburuk kondisi. Fokus evaluasi ini adalah...",
    "options": [
      "Garis resistensi",
      "Interdependensi semata",
      "Adaptasi pada mode fungsi peran",
      "Stimulus residual",
      "Mode fisiologis saja"
    ],
    "correct": 2,
    "answerText": "Adaptasi pada mode fungsi peran",
    "explanation": "Mode fungsi peran berhubungan dengan menjalankan peran dalam keluarga, pekerjaan, dan masyarakat. Penyesuaian tugas merupakan bagian dari proses adaptasi peran.",
    "chapter": "BAB 9",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 595,
    "text": "[Kasus] Pasien mengalami stres karena nyeri, ketegangan dengan pasangan, dan biaya pengobatan. Perawat menyusun intervensi yang mencakup pengendalian nyeri, konseling, dan bantuan akses layanan. Kekuatan pendekatan Neuman adalah...",
    "options": [
      "Menggunakan satu jenis pencegahan untuk semua tahap",
      "Menyelesaikan stresor eksternal tanpa menilai kondisi individu",
      "Menganggap hanya nyeri yang dapat mengganggu stabilitas",
      "Mengabaikan sumber daya pasien",
      "Melihat berbagai stresor dan variabel klien sebagai faktor yang saling memengaruhi stabilitas"
    ],
    "correct": 4,
    "answerText": "Melihat berbagai stresor dan variabel klien sebagai faktor yang saling memengaruhi stabilitas",
    "explanation": "Neuman mengkaji sistem klien secara menyeluruh. Stresor intrapersonal, interpersonal, dan ekstrapersonal dapat berinteraksi, sehingga intervensi perlu sesuai sumber gangguan.",
    "chapter": "BAB 10",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 596,
    "text": "[Kasus] Sebelum terjadi reaksi stres, perawat komunitas memberikan pendidikan, skrining faktor risiko, dan dukungan pengelolaan stres. Ini merupakan...",
    "options": [
      "Pencegahan primer",
      "Pencegahan tersier",
      "Rekonstitusi",
      "Garis resistensi",
      "Pencegahan sekunder"
    ],
    "correct": 0,
    "answerText": "Pencegahan primer",
    "explanation": "Pencegahan primer bertujuan memperkuat pertahanan dan mengurangi kemungkinan reaksi terhadap stresor sebelum gangguan muncul.",
    "chapter": "BAB 10",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 597,
    "text": "[Kasus] Pasien telah menunjukkan gejala gangguan tidur dan tekanan darah meningkat setelah konflik berkepanjangan. Perawat segera melakukan pengkajian dan intervensi untuk membatasi reaksi. Ini termasuk...",
    "options": [
      "Pencegahan primer",
      "Pemulihan organisasi",
      "Pencegahan sekunder",
      "Garis pertahanan fleksibel",
      "Pencegahan tersier"
    ],
    "correct": 2,
    "answerText": "Pencegahan sekunder",
    "explanation": "Pencegahan sekunder dilakukan ketika reaksi terhadap stresor sudah terjadi. Fokusnya deteksi dini, penanganan, dan pembatasan dampak.",
    "chapter": "BAB 10",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 598,
    "text": "[Kasus] Setelah keluar dari fase akut, pasien mengikuti program rehabilitasi untuk menjaga stabilitas dan mengurangi risiko gangguan berulang. Hal ini termasuk...",
    "options": [
      "Pencegahan primer",
      "Penguatan stresor",
      "Pencegahan sekunder",
      "Pelanggaran garis normal",
      "Pencegahan tersier"
    ],
    "correct": 4,
    "answerText": "Pencegahan tersier",
    "explanation": "Pencegahan tersier dilakukan setelah fase akut untuk mempertahankan stabilitas, mendukung rehabilitasi, dan mencegah kekambuhan.",
    "chapter": "BAB 10",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 599,
    "text": "[Kasus] Pasien memiliki dukungan keluarga dan strategi koping yang baik, tetapi mengalami gangguan setelah bencana merusak rumahnya. Faktor perlindungan sebelum stresor menembus stabilitas paling dekat dengan...",
    "options": [
      "Pencegahan tersier",
      "Garis resistensi",
      "Stimulus residual",
      "Garis pertahanan fleksibel",
      "Garis pertahanan normal"
    ],
    "correct": 3,
    "answerText": "Garis pertahanan fleksibel",
    "explanation": "Garis pertahanan fleksibel merupakan perlindungan luar yang dapat berubah dan membantu mencegah stresor mengganggu kondisi stabil klien. Dukungan dan koping dapat memperkuatnya.",
    "chapter": "BAB 10",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 600,
    "text": "[Kasus] Setelah stresor melewati garis pertahanan normal, respons internal klien bekerja untuk melindungi struktur dasarnya. Komponen yang sedang diaktifkan adalah...",
    "options": [
      "Garis resistensi",
      "Mode fungsi peran",
      "Output",
      "Garis pertahanan fleksibel",
      "Garis pertahanan normal"
    ],
    "correct": 0,
    "answerText": "Garis resistensi",
    "explanation": "Garis resistensi menjadi mekanisme internal ketika stresor menembus garis pertahanan normal. Mekanisme ini membantu klien mempertahankan stabilitas.",
    "chapter": "BAB 10",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 601,
    "text": "[Kasus] Pasien meminta analgesik karena nyeri tajam. Setelah obat dan reposisi, nyeri turun dari 8 menjadi 3. Jenis kenyamanan yang terutama tercapai adalah...",
    "options": [
      "Rekonstitusi",
      "Relief",
      "Adaptasi",
      "Ease",
      "Transcendence"
    ],
    "correct": 1,
    "answerText": "Relief",
    "explanation": "Relief adalah pemenuhan kebutuhan kenyamanan spesifik. Penurunan nyeri setelah tindakan merupakan contoh relief.",
    "chapter": "BAB 11",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 602,
    "text": "[Kasus] Pasien masih mengalami sesak ringan, tetapi tetap mampu menjalani aktivitas yang bermakna setelah mendapat dukungan dan strategi koping. Jenis kenyamanan yang paling sesuai adalah...",
    "options": [
      "Ease",
      "Transcendence",
      "Relief",
      "Pencegahan primer",
      "Input"
    ],
    "correct": 1,
    "answerText": "Transcendence",
    "explanation": "Transcendence menggambarkan kemampuan menghadapi atau melampaui tantangan meskipun ketidaknyamanan belum sepenuhnya hilang. Fokusnya bukan hanya menghilangkan gejala.",
    "chapter": "BAB 11",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 603,
    "text": "[Kasus] Pasien merasa tenang setelah mengetahui rencana pemulangan dan memahami siapa yang dapat dihubungi bila ada masalah. Bentuk kenyamanan yang terutama dicapai adalah...",
    "options": [
      "Ease",
      "Sistem kompensasi penuh",
      "Relief",
      "Transcendence",
      "Garis resistensi"
    ],
    "correct": 0,
    "answerText": "Ease",
    "explanation": "Ease merupakan rasa tenteram dan nyaman. Informasi yang jelas dapat mengurangi ketidakpastian dan meningkatkan ketenangan pasien.",
    "chapter": "BAB 11",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 604,
    "text": "[Kasus] Perawat menggabungkan manajemen nyeri, edukasi prosedur, serta dukungan spiritual sesuai permintaan pasien. Keputusan ini paling sesuai dengan teori Kolcaba karena...",
    "options": [
      "Semua intervensi harus berupa tindakan teknis",
      "Satu tindakan cukup untuk semua konteks",
      "Kenyamanan hanya berkaitan dengan fisik",
      "Intervensi kenyamanan dapat diarahkan pada berbagai konteks dan jenis kebutuhan pasien",
      "Dukungan spiritual menggantikan pengkajian klinis"
    ],
    "correct": 3,
    "answerText": "Intervensi kenyamanan dapat diarahkan pada berbagai konteks dan jenis kebutuhan pasien",
    "explanation": "Kolcaba melihat kenyamanan pada konteks fisik, psikospiritual, sosiokultural, dan lingkungan. Berbagai bentuk intervensi dapat dikombinasikan sesuai kebutuhan individual.",
    "chapter": "BAB 11",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 605,
    "text": "[Kasus] Rumah sakit menyediakan kursi tidur bagi keluarga, pelatihan komunikasi empatik, dan kebijakan privasi karena pasien merasa lebih nyaman ketika keluarga dapat mendampingi secara tepat. Konsep yang terkait dengan dukungan organisasi adalah...",
    "options": [
      "Garis pertahanan fleksibel",
      "Integritas institusi",
      "Stimulus fokal",
      "Agen perawatan dependen",
      "Relief"
    ],
    "correct": 1,
    "answerText": "Integritas institusi",
    "explanation": "Integritas institusi berkaitan dengan organisasi yang mendukung penerapan perawatan berorientasi kenyamanan melalui kebijakan, sumber daya, dan lingkungan pelayanan.",
    "chapter": "BAB 11",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 606,
    "text": "[Kasus] Pasien setuju untuk berjalan setiap pagi, tetapi tidak memiliki rasa percaya diri karena pernah gagal setelah dua hari. Strategi perawat yang paling sesuai adalah...",
    "options": [
      "Mengingatkan pasien bahwa kegagalan berarti kurang disiplin",
      "Menetapkan target lebih tinggi agar pasien terpaksa berubah",
      "Menggunakan ancaman komplikasi sebagai satu-satunya motivasi",
      "Memulai dari target kecil yang aman agar pasien memperoleh pengalaman berhasil",
      "Mengabaikan pengalaman sebelumnya"
    ],
    "correct": 3,
    "answerText": "Memulai dari target kecil yang aman agar pasien memperoleh pengalaman berhasil",
    "explanation": "Target kecil memungkinkan pengalaman keberhasilan yang dapat memperkuat efikasi diri. Pender menilai pengalaman terdahulu dan keyakinan kemampuan sebagai faktor penting.",
    "chapter": "BAB 12",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 607,
    "text": "[Kasus] Pasien memiliki pengetahuan yang baik tentang diet, tetapi pilihan makanan sehat tidak tersedia di tempat kerjanya. Komponen yang paling perlu ditangani adalah...",
    "options": [
      "Manfaat yang dirasakan",
      "Pengaruh situasional dan hambatan lingkungan",
      "Efikasi diri semata",
      "Perilaku sebelumnya saja",
      "Afek terkait aktivitas"
    ],
    "correct": 1,
    "answerText": "Pengaruh situasional dan hambatan lingkungan",
    "explanation": "Pengetahuan tidak menghapus hambatan akses. Kondisi tempat kerja merupakan pengaruh situasional yang dapat membatasi penerapan perilaku sehat.",
    "chapter": "BAB 12",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 608,
    "text": "[Kasus] Setelah mengetahui pasien lebih suka aktivitas bersama teman, perawat menghubungkannya dengan kelompok senam yang sesuai kondisi. Tindakan ini terutama memanfaatkan...",
    "options": [
      "Pengaruh interpersonal dan dukungan sosial",
      "Faktor biologis",
      "Perilaku terdahulu",
      "Tuntutan bersaing yang tak terkendali",
      "Hambatan finansial saja"
    ],
    "correct": 0,
    "answerText": "Pengaruh interpersonal dan dukungan sosial",
    "explanation": "Kelompok dapat memberikan dukungan dan modeling, yang termasuk pengaruh interpersonal dalam model Pender.",
    "chapter": "BAB 12",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 609,
    "text": "[Kasus] Pasien menetapkan target “hidup sehat” tetapi tidak dapat menentukan tindakan. Perawat membantu menyusun jadwal, frekuensi, dan cara memulai. Komponen yang diperkuat adalah...",
    "options": [
      "Komitmen terhadap rencana tindakan",
      "Perilaku masa lalu",
      "Manfaat yang dirasakan",
      "Faktor personal biologis",
      "Afek negatif"
    ],
    "correct": 0,
    "answerText": "Komitmen terhadap rencana tindakan",
    "explanation": "Komitmen perlu diterjemahkan menjadi rencana konkret agar dapat dilaksanakan. Jadwal dan frekuensi membantu membuat target operasional.",
    "chapter": "BAB 12",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 610,
    "text": "[Kasus] Pasien tidak melakukan aktivitas karena setelah pulang kerja ia harus merawat anggota keluarga yang sakit. Dalam model Pender, kondisi tersebut terutama menggambarkan...",
    "options": [
      "Manfaat aktivitas",
      "Preferensi bersaing yang dapat dikendalikan",
      "Afek yang berhubungan dengan aktivitas",
      "Efikasi diri positif",
      "Tuntutan bersaing yang tidak dapat dikendalikan"
    ],
    "correct": 4,
    "answerText": "Tuntutan bersaing yang tidak dapat dikendalikan",
    "explanation": "Kewajiban merawat anggota keluarga dapat menjadi tuntutan yang sulit ditunda dan mengganggu rencana perilaku sehat. Strategi perlu mempertimbangkan jadwal dan dukungan.",
    "chapter": "BAB 12",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 611,
    "text": "[Kasus] Pasien baru bertemu perawat dan bertanya siapa yang bertanggung jawab atas perawatan. Perawat memperkenalkan diri, menjelaskan peran, dan menanyakan kebutuhan pasien. Fase yang tepat adalah...",
    "options": [
      "Orientasi",
      "Resolusi",
      "Follow-up",
      "Identifikasi",
      "Kerja"
    ],
    "correct": 0,
    "answerText": "Orientasi",
    "explanation": "Pada fase orientasi, perawat dan pasien mulai mengenal, memperjelas peran, serta mengidentifikasi alasan untuk membangun hubungan terapeutik.",
    "chapter": "BAB 13",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 612,
    "text": "[Kasus] Pasien dan perawat telah menyepakati tujuan dan mulai menjalankan latihan koping yang dievaluasi setiap hari. Fase yang paling tepat adalah...",
    "options": [
      "Orientasi",
      "Resolusi",
      "Kerja",
      "Identifikasi",
      "Pra-interaksi"
    ],
    "correct": 2,
    "answerText": "Kerja",
    "explanation": "Fase kerja berisi penggunaan sumber daya dan hubungan untuk mencapai tujuan. Pelaksanaan serta evaluasi latihan koping termasuk kegiatan fase ini.",
    "chapter": "BAB 13",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 613,
    "text": "[Kasus] Pasien menganggap perawat seperti anaknya sendiri dan mulai meminta bantuan pribadi di luar pelayanan. Perawat memahami perasaan itu tetapi tidak memenuhi permintaan personal. Peran yang paling relevan untuk dipahami adalah...",
    "options": [
      "Pemimpin",
      "Pendidik",
      "Surrogate",
      "Resource person",
      "Stranger"
    ],
    "correct": 2,
    "answerText": "Surrogate",
    "explanation": "Peran surrogate muncul ketika pasien menghubungkan perawat dengan figur penting lain. Pemahaman terhadap dinamika tersebut harus disertai batas hubungan profesional.",
    "chapter": "BAB 13",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 614,
    "text": "[Kasus] Pasien menjelaskan kecemasannya, lalu perawat mengajak pasien mengidentifikasi pemicu dan cara mengatasi. Respons ini terutama menunjukkan peran...",
    "options": [
      "Surrogate",
      "Resource person saja",
      "Stranger",
      "Konselor",
      "Pemimpin administratif"
    ],
    "correct": 3,
    "answerText": "Konselor",
    "explanation": "Konselor membantu pasien mengeksplorasi perasaan dan makna pengalaman. Proses tersebut dapat mendukung pemahaman serta strategi koping.",
    "chapter": "BAB 13",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 615,
    "text": "[Kasus] Perawat ingin membahas hasil pemeriksaan melalui panggilan video, tetapi pasien sedang berada di kendaraan umum. Langkah pertama yang paling tepat adalah...",
    "options": [
      "Menganggap komunikasi daring tidak memerlukan batas profesional",
      "Meneruskan pembahasan agar konsultasi tidak terlambat",
      "Meminta pasien mengaktifkan pengeras suara",
      "Menunda pembahasan sensitif sampai identitas dan privasi komunikasi dapat dipastikan",
      "Mengirim hasil pemeriksaan ke grup keluarga tanpa izin"
    ],
    "correct": 3,
    "answerText": "Menunda pembahasan sensitif sampai identitas dan privasi komunikasi dapat dipastikan",
    "explanation": "Privasi dan verifikasi identitas merupakan bagian penting hubungan terapeutik dalam telehealth. Informasi sensitif harus dibahas melalui cara dan tempat yang aman.",
    "chapter": "BAB 13",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 616,
    "text": "[Kasus] Rumah sakit mengubah jadwal pemeriksaan laboratorium sehingga waktu tunggu turun, tetapi jumlah kesalahan pemberian hasil meningkat. Kesimpulan terbaik adalah...",
    "options": [
      "Evaluasi perlu menilai dampak perubahan pada beberapa outcome, bukan hanya waktu tunggu",
      "Kesalahan hasil tidak berkaitan dengan sistem",
      "Perubahan berhasil karena satu indikator membaik",
      "Indikator keselamatan tidak diperlukan jika efisiensi naik",
      "Tim harus mempertahankan proses tanpa revisi"
    ],
    "correct": 0,
    "answerText": "Evaluasi perlu menilai dampak perubahan pada beberapa outcome, bukan hanya waktu tunggu",
    "explanation": "Sistem memiliki tujuan yang beragam. Perbaikan efisiensi tidak dapat dianggap berhasil bila keselamatan menurun; beberapa indikator perlu dianalisis bersama.",
    "chapter": "BAB 14",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 617,
    "text": "[Kasus] Pasien menerima pelayanan dari puskesmas, rumah sakit, dan layanan rumah. Informasi obat tidak tersampaikan saat perpindahan. Titik lemah sistem terutama berada pada...",
    "options": [
      "Kualitas input obat saja",
      "Outcome klinis yang tidak mungkin dinilai",
      "Koordinasi dan aliran informasi antar subsistem",
      "Faktor personal pasien semata",
      "Batas sistem yang terlalu luas"
    ],
    "correct": 2,
    "answerText": "Koordinasi dan aliran informasi antar subsistem",
    "explanation": "Kesinambungan pelayanan bergantung pada pertukaran informasi antar bagian. Serah terima yang terstruktur membantu mencegah kehilangan informasi saat pasien berpindah layanan.",
    "chapter": "BAB 14",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 618,
    "text": "[Kasus] Saat terjadi lonjakan pasien, rumah sakit mengaktifkan prosedur darurat, menambah koordinasi, dan memprioritaskan layanan penting. Kemampuan sistem ini paling tepat disebut...",
    "options": [
      "Output rutin",
      "Sistem tertutup",
      "Input tetap",
      "Resiliensi",
      "Umpan balik pasif"
    ],
    "correct": 3,
    "answerText": "Resiliensi",
    "explanation": "Resiliensi adalah kemampuan sistem menghadapi gangguan, beradaptasi, dan mempertahankan fungsi penting. Respons terkoordinasi membantu menjaga layanan esensial.",
    "chapter": "BAB 14",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 619,
    "text": "[Kasus] Kepala ruangan ingin mengetahui mengapa proses pemulangan tertunda. Ia menggambarkan urutan keputusan dokter, farmasi, edukasi, administrasi, dan transportasi. Metode yang digunakan adalah...",
    "options": [
      "Pengukuran ease Kolcaba",
      "Pengkajian mode adaptasi",
      "Fase resolusi Peplau",
      "Analisis stimulus Roy",
      "Pemetaan proses"
    ],
    "correct": 4,
    "answerText": "Pemetaan proses",
    "explanation": "Pemetaan proses membantu melihat aktivitas, urutan, dan titik tunggu lintas unit. Hal ini memudahkan identifikasi penyebab keterlambatan.",
    "chapter": "BAB 14",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  },
  {
    "id": 620,
    "text": "[Kasus] Sistem pengingat mengirim terlalu banyak pesan yang sama sehingga perawat mulai mengabaikannya. Perbaikan yang paling tepat adalah...",
    "options": [
      "Mengirim pesan ke semua pihak tanpa seleksi",
      "Menambah tahapan persetujuan yang tidak perlu",
      "Mengatur relevansi, prioritas, dan frekuensi notifikasi berdasarkan risiko",
      "Menghapus seluruh peringatan keselamatan",
      "Menggandakan semua notifikasi"
    ],
    "correct": 2,
    "answerText": "Mengatur relevansi, prioritas, dan frekuensi notifikasi berdasarkan risiko",
    "explanation": "Notifikasi berlebihan menambah beban dan dapat menyebabkan kelelahan alarm. Umpan balik perlu relevan, diprioritaskan, dan sesuai kapasitas pengguna.",
    "chapter": "BAB 14",
    "pack": "uas-latihan",
    "type": "studi-kasus"
  }
];

// Gabungkan 30 soal awal + 15 soal tambahan buku/tokoh pada setiap BAB 8–14 (TM 9–15 -> 45 soal/bab)
export const chapterQuestionsByChapter = Object.fromEntries(
  Object.entries(baseChapterQuestionsByChapter).map(([chapterKey, list]) => {
    const extra = tambahanQuestionsByChapter[chapterKey] || [];
    return [chapterKey, [...list, ...extra]];
  })
);

export const chapterQuestions = Object.values(chapterQuestionsByChapter).flat();
void baseChapterQuestions;

const UAS_BAB8_TO_14_SET = new Set(['BAB 8', 'BAB 9', 'BAB 10', 'BAB 11', 'BAB 12', 'BAB 13', 'BAB 14']);

// 150 Soal Bahan Belajar UAS murni cakupan BAB 8–14 (TM 9–15):
// 116 soal UAS belajar BAB 8–14 + 34 soal tambahan tokoh, sumber teoritis, aplikasi buku & konsep sistem dari BAB 8–14
const baseUasStudyBab8To14 = uasStudyBab6To14Questions.filter((q) => UAS_BAB8_TO_14_SET.has(q.chapter));
const extraForUasStudy34 = [
  ...tambahanQuestionsByChapter['BAB 8'].slice(0, 5),
  ...tambahanQuestionsByChapter['BAB 9'].slice(0, 5),
  ...tambahanQuestionsByChapter['BAB 10'].slice(0, 5),
  ...tambahanQuestionsByChapter['BAB 11'].slice(0, 5),
  ...tambahanQuestionsByChapter['BAB 12'].slice(0, 5),
  ...tambahanQuestionsByChapter['BAB 13'].slice(0, 5),
  ...tambahanQuestionsByChapter['BAB 14'].slice(0, 4),
];
export const uasStudyQuestions = [
  ...baseUasStudyBab8To14,
  ...extraForUasStudy34.map((q) => ({ ...q, pack: 'uas-belajar' })),
];

// 50 Soal Simulasi UAS murni cakupan BAB 8–14 (TM 9–15):
// 38 soal simulasi BAB 8–14 + 12 soal simulasi tambahan dari BAB 8–14
const baseUasPracticeBab8To14 = uasPracticeBab6To14Questions.filter((q) => UAS_BAB8_TO_14_SET.has(q.chapter));
const extraForUasPractice12 = [
  ...tambahanQuestionsByChapter['BAB 8'].slice(10, 12),
  ...tambahanQuestionsByChapter['BAB 9'].slice(6, 8),
  ...tambahanQuestionsByChapter['BAB 10'].slice(4, 6),
  ...tambahanQuestionsByChapter['BAB 11'].slice(5, 7),
  ...tambahanQuestionsByChapter['BAB 12'].slice(2, 4),
  ...tambahanQuestionsByChapter['BAB 13'].slice(4, 5),
  ...tambahanQuestionsByChapter['BAB 14'].slice(5, 6),
];
export const uasPracticeQuestions = [
  ...baseUasPracticeBab8To14,
  ...extraForUasPractice12.map((q) => ({ ...q, pack: 'uas-latihan' })),
];

export const questions = [
  ...chapterQuestions,
  ...uasStudyBab6To14Questions,
  ...uasPracticeBab6To14Questions,
];

export default questions;
