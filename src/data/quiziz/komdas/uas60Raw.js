/*
 * KOMUNIKASI DASAR KEPERAWATAN — 60 SOAL HOTS UAS
 * Cakupan: kisi-kisi UAS yang diberikan pengguna (7 topik, bobot asli 50 soal)
 * Paket ini berisi 60 soal latihan dengan proporsi cakupan disesuaikan.
 * Format correct menggunakan indeks 0-4 (A-E).
 */

export const komdasUASBlueprint = [
  {
    "no": 1,
    "topic": "Perspektif, trend, dan isu komunikasi dalam pelayanan kesehatan",
    "examWeight": 8,
    "practiceQuestions": 10,
    "sourceTM": "TM 9"
  },
  {
    "no": 2,
    "topic": "Perspektif, trend, dan isu komunikasi dalam pelayanan kesehatan lingkup Agronursing",
    "examWeight": 8,
    "practiceQuestions": 10,
    "sourceTM": "TM 10"
  },
  {
    "no": 3,
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan klien",
    "examWeight": 7,
    "practiceQuestions": 8,
    "sourceTM": "TM 11"
  },
  {
    "no": 4,
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan keluarga",
    "examWeight": 7,
    "practiceQuestions": 8,
    "sourceTM": "TM 12"
  },
  {
    "no": 5,
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan kelompok",
    "examWeight": 6,
    "practiceQuestions": 7,
    "sourceTM": "TM 13"
  },
  {
    "no": 6,
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan perawat",
    "examWeight": 7,
    "practiceQuestions": 8,
    "sourceTM": "TM 14"
  },
  {
    "no": 7,
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan tenaga kesehatan lain",
    "examWeight": 7,
    "practiceQuestions": 9,
    "sourceTM": "TM 14 (penerapan komunikasi terstruktur lintas tim)"
  }
];

export const questions = [
  {
    "id": "KOMDAS-UAS-HOTS-001",
    "topic": "Perspektif, tren, dan isu komunikasi dalam pelayanan kesehatan",
    "subtopic": "Model transaksional sirkular",
    "sourceTM": "TM 9",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang perawat menjelaskan rencana perawatan kepada pasien. Ketika pasien tampak bingung dan mengerutkan dahi, perawat menghentikan penjelasan, mengganti istilah medis dengan bahasa sehari-hari, lalu meminta pasien menyampaikan kembali maksud informasi tersebut. Analisis yang paling tepat terhadap proses komunikasi tersebut adalah ....",
    "options": [
      "Komunikasi berlangsung secara mekanis karena respons pasien hanya digunakan untuk menilai keberhasilan media edukasi.",
      "Komunikasi berlangsung secara linear karena perawat menjadi pengirim utama dan pasien hanya menerima isi informasi.",
      "Komunikasi berlangsung secara sirkular sederhana karena umpan balik pasien tidak mengubah makna pesan yang disampaikan.",
      "Komunikasi berlangsung secara transaksional karena pesan dan respons kedua pihak saling memengaruhi dalam konteks interaksi.",
      "Komunikasi berlangsung secara satu arah karena perubahan kalimat tetap berasal dari keputusan perawat sebagai komunikator."
    ],
    "correct": 3,
    "answerText": "Komunikasi berlangsung secara transaksional karena pesan dan respons kedua pihak saling memengaruhi dalam konteks interaksi.",
    "explanation": "Model transaksional sirkular menempatkan perawat dan pasien sebagai pihak yang saling mengirim serta menerima pesan. Ekspresi bingung pasien menjadi umpan balik yang mengubah cara perawat menyampaikan informasi. Model linear tidak menggambarkan penyesuaian timbal balik tersebut."
  },
  {
    "id": "KOMDAS-UAS-HOTS-002",
    "topic": "Perspektif, tren, dan isu komunikasi dalam pelayanan kesehatan",
    "subtopic": "Perspektif organisasional dan interprofesional",
    "sourceTM": "TM 9",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Pasien dipindahkan dari ruang rawat ke unit intensif. Perawat pengirim menyampaikan informasi kepada perawat penerima, tetapi sebagian data penting tidak disampaikan karena keduanya menganggap informasi tersebut sudah tercatat di rekam medis elektronik. Risiko utama dari pola komunikasi ini adalah ....",
    "options": [
      "Terhambatnya komunikasi nonverbal karena perawat penerima tidak melihat ekspresi pasien pada saat perpindahan ruang.",
      "Berkurangnya empati interpersonal karena perawat lebih mengutamakan kelengkapan administrasi dibandingkan hubungan terapeutik.",
      "Meningkatnya beban emosional pasien karena seluruh komunikasi klinis harus dilakukan melalui media elektronik rumah sakit.",
      "Terputusnya kesinambungan informasi klinis karena dokumentasi tidak menggantikan serah terima langsung yang terstruktur.",
      "Menurunnya literasi kesehatan pasien karena informasi klinis hanya tersedia dalam bentuk dokumentasi tertulis antarunit."
    ],
    "correct": 3,
    "answerText": "Terputusnya kesinambungan informasi klinis karena dokumentasi tidak menggantikan serah terima langsung yang terstruktur.",
    "explanation": "Slide TM 9 menekankan komunikasi organisasional/interprofesional yang akurat, lengkap, ringkas, dan tepat waktu. Rekam medis mendukung pertukaran informasi, tetapi tidak menggantikan handover yang memastikan kondisi, rencana, dan tanggung jawab dipahami penerima."
  },
  {
    "id": "KOMDAS-UAS-HOTS-003",
    "topic": "Perspektif, tren, dan isu komunikasi dalam pelayanan kesehatan",
    "subtopic": "Literasi kesehatan dan misinformasi",
    "sourceTM": "TM 9",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang kader meminta perawat memeriksa infografik kesehatan yang akan disebarkan melalui grup warga. Infografik itu tampak meyakinkan, tetapi tidak mencantumkan penulis, tanggal, atau rujukan dan memuat klaim yang belum pernah dibahas dalam edukasi resmi. Langkah perawat yang paling tepat adalah ....",
    "options": [
      "Meminta kader membagikan materi tersebut hanya kepada warga yang sudah pernah mengikuti penyuluhan kesehatan di puskesmas pada situasi ini.",
      "Menganggap informasi itu benar karena desainnya profesional dan bahasanya mudah dimengerti oleh sebagian besar warga pada situasi ini.",
      "Mengganti istilah dalam infografik agar lebih sederhana tanpa memeriksa ketepatan isi dan dasar ilmiahnya terlebih dahulu pada situasi ini.",
      "Menyebarkan infografik lebih dahulu karena tampilannya jelas, lalu menambahkan sumber setelah warga mulai memberikan tanggapan pada situasi ini.",
      "Memeriksa asal, tanggal, dan bukti pendukung infografik sebelum menyetujui penyebaran, lalu memperbaiki atau menolak klaim yang tidak terverifikasi."
    ],
    "correct": 4,
    "answerText": "Memeriksa asal, tanggal, dan bukti pendukung infografik sebelum menyetujui penyebaran, lalu memperbaiki atau menolak klaim yang tidak terverifikasi.",
    "explanation": "TM 9 menekankan literasi kesehatan: kenali pemahaman pasien, sesuaikan penjelasan, lalu periksa pemahaman. Perawat perlu mengeksplorasi klaim dan meluruskannya secara berbasis bukti, bukan mempermalukan pasien atau langsung mengabaikan sumber informasi yang memengaruhi keputusannya."
  },
  {
    "id": "KOMDAS-UAS-HOTS-004",
    "topic": "Perspektif, tren, dan isu komunikasi dalam pelayanan kesehatan",
    "subtopic": "Perspektif teknologi dan digital",
    "sourceTM": "TM 9",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang perawat mengirim hasil pemeriksaan melalui portal pasien. Pasien membaca notifikasi, tetapi menafsirkan satu angka sebagai tanda bahwa penyakitnya memburuk. Ia tidak menemukan fitur untuk meminta klarifikasi. Tindakan komunikasi yang paling tepat adalah ....",
    "options": [
      "Menghubungi pasien melalui kanal yang dapat diakses, menjelaskan makna hasil dengan bahasa sederhana, lalu meminta pasien mengonfirmasi pemahamannya.",
      "Mengirim ulang notifikasi yang sama karena portal telah menyajikan angka pemeriksaan sesuai format standar fasilitas kesehatan pada situasi ini.",
      "Meminta pasien membaca artikel umum di internet agar dapat membandingkan angka pemeriksaan dengan informasi yang tersedia pada situasi ini.",
      "Meminta keluarga menafsirkan angka pemeriksaan karena mereka dapat membantu pasien memahami informasi yang dikirim melalui portal pada situasi ini.",
      "Menghentikan penggunaan portal bagi seluruh pasien karena satu kesalahan penafsiran menunjukkan media tersebut tidak sesuai untuk edukasi."
    ],
    "correct": 0,
    "answerText": "Menghubungi pasien melalui kanal yang dapat diakses, menjelaskan makna hasil dengan bahasa sederhana, lalu meminta pasien mengonfirmasi pemahamannya.",
    "explanation": "TM 9 menunjukkan teknologi memperluas kanal komunikasi, tetapi tidak menggantikan penilaian profesional. Strategi harus mempertimbangkan akses, keterbatasan media, keamanan data, dan apakah kondisi pasien membutuhkan pemeriksaan langsung."
  },
  {
    "id": "KOMDAS-UAS-HOTS-005",
    "topic": "Perspektif, tren, dan isu komunikasi dalam pelayanan kesehatan",
    "subtopic": "Periksa–sesuaikan–kenali literasi pasien",
    "sourceTM": "TM 9",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Dalam edukasi penggunaan inhaler, seorang perawat langsung memberikan brosur dan demonstrasi kepada pasien. Setelah edukasi, pasien mengikuti gerakan perawat tetapi ternyata sejak awal belum pernah menggunakan alat tersebut dan memiliki keterbatasan membaca. Langkah awal yang seharusnya dilakukan perawat adalah ....",
    "options": [
      "Mengenali pengetahuan awal, pengalaman, dan kebutuhan pemahaman pasien sebelum memilih bahasa serta media edukasi.",
      "Memeriksa pemahaman pasien dengan meminta pasien mengulangi demonstrasi setelah seluruh informasi selesai disampaikan.",
      "Mengulang demonstrasi dengan tempo lebih lambat karena kesalahan penggunaan alat terutama menunjukkan kurangnya perhatian pasien.",
      "Menyesuaikan media dengan mengganti brosur menjadi video tanpa terlebih dahulu mengidentifikasi kemampuan dan pengalaman pasien.",
      "Menyederhanakan instruksi menjadi beberapa kalimat singkat lalu meminta keluarga mengambil alih seluruh proses edukasi pasien."
    ],
    "correct": 0,
    "answerText": "Mengenali pengetahuan awal, pengalaman, dan kebutuhan pemahaman pasien sebelum memilih bahasa serta media edukasi.",
    "explanation": "Urutan pada slide literasi kesehatan adalah kenali, sesuaikan, lalu periksa. Perawat perlu mengetahui tingkat pengetahuan dan kemampuan pasien terlebih dahulu agar pemilihan bahasa, media, serta cara evaluasi tepat sasaran."
  },
  {
    "id": "KOMDAS-UAS-HOTS-006",
    "topic": "Perspektif, tren, dan isu komunikasi dalam pelayanan kesehatan",
    "subtopic": "Pemanfaatan AI dalam komunikasi kesehatan",
    "sourceTM": "TM 9",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Sebuah aplikasi kecerdasan buatan memberi ringkasan kondisi pasien dan menyarankan perubahan edukasi. Data yang dimasukkan ternyata berasal dari catatan lama yang belum diperbarui. Sikap profesional perawat yang paling tepat adalah ....",
    "options": [
      "Menggunakan rekomendasi aplikasi sebagai dasar utama karena sistem digital dapat mengolah informasi lebih banyak daripada perawat.",
      "Mengabaikan seluruh keluaran aplikasi dan melanjutkan edukasi lama karena informasi yang dihasilkan kecerdasan buatan tidak dapat dipercaya.",
      "Meminta pasien memilih rekomendasi yang paling sesuai karena pasien merupakan penerima informasi dan paling memahami kebutuhannya.",
      "Memverifikasi data dan keluaran aplikasi terhadap kondisi terkini serta sumber klinis sebelum informasi digunakan atau diteruskan.",
      "Meneruskan hasil aplikasi kepada pasien dengan catatan bahwa keputusan akhir tetap berada pada pasien dan keluarganya pada situasi ini."
    ],
    "correct": 3,
    "answerText": "Memverifikasi data dan keluaran aplikasi terhadap kondisi terkini serta sumber klinis sebelum informasi digunakan atau diteruskan.",
    "explanation": "Slide TM 9 menempatkan AI sebagai alat bantu, perawat sebagai human-in-the-loop, dan pasien sebagai penerima manfaat. Verifikasi mutlak diperlukan karena data salah atau usang dapat menghasilkan informasi yang tidak aman."
  },
  {
    "id": "KOMDAS-UAS-HOTS-007",
    "topic": "Perspektif, tren, dan isu komunikasi dalam pelayanan kesehatan",
    "subtopic": "Privasi dan batas profesional di media sosial",
    "sourceTM": "TM 9",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang perawat menulis kisah edukasi tentang pasien dengan kondisi yang jarang ditemukan di wilayahnya. Nama telah diganti, tetapi pekerjaan, tanggal kejadian, dan rincian kondisi masih memungkinkan warga setempat mengenali orang tersebut. Masalah utama pada unggahan itu adalah ....",
    "options": [
      "Meminta pasien menyetujui kembali unggahan setelah cerita disebarkan karena pasien dapat menolak bila merasa tidak nyaman.",
      "Gabungan rincian kontekstual masih dapat mengidentifikasi pasien sehingga penghilangan nama saja belum cukup melindungi kerahasiaannya.",
      "Menganggap cerita dapat dibagikan karena nama telah diubah dan tujuan unggahan adalah memberikan edukasi kepada masyarakat.",
      "Mencantumkan bahwa cerita telah dianonimkan agar pembaca memahami bahwa identitas pasien tidak dimaksudkan untuk dibuka.",
      "Membatasi komentar pembaca agar rincian kondisi pasien tidak berkembang menjadi pembahasan yang lebih luas di media sosial."
    ],
    "correct": 1,
    "answerText": "Gabungan rincian kontekstual masih dapat mengidentifikasi pasien sehingga penghilangan nama saja belum cukup melindungi kerahasiaannya.",
    "explanation": "TM 9 mengaitkan media sosial dengan akurasi sumber, privasi/kerahasiaan, dan batas profesional. Identitas dapat dikenali dari kombinasi gelang, ruang, serta konteks meskipun wajah tidak tampak."
  },
  {
    "id": "KOMDAS-UAS-HOTS-008",
    "topic": "Perspektif, tren, dan isu komunikasi dalam pelayanan kesehatan",
    "subtopic": "Kualitas komunikasi digital",
    "sourceTM": "TM 9",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Perawat mendokumentasikan edukasi melalui rekam kesehatan elektronik ketika pasien sedang bertanya. Pasien kemudian menyampaikan bahwa ia merasa tidak diperhatikan karena perawat terus menatap layar. Perbaikan yang paling tepat adalah ....",
    "options": [
      "Mengalihkan pertanyaan pasien kepada keluarga agar perawat dapat menyelesaikan pencatatan tanpa kehilangan informasi klinis pada situasi ini.",
      "Menghentikan seluruh dokumentasi elektronik selama interaksi karena perhatian kepada pasien tidak dapat berjalan bersamaan dengan pencatatan.",
      "Mengurangi kontak mata dan mempercepat pencatatan karena ketepatan dokumentasi lebih menentukan daripada kenyamanan komunikasi pasien.",
      "Menjelaskan penggunaan perangkat, menjaga kontak interpersonal, memberi jeda untuk mendengarkan, lalu melanjutkan dokumentasi secara akurat.",
      "Meminta pasien menunggu sampai semua data selesai dimasukkan agar perawat tidak melakukan kesalahan ketika membagi perhatian."
    ],
    "correct": 3,
    "answerText": "Menjelaskan penggunaan perangkat, menjaga kontak interpersonal, memberi jeda untuk mendengarkan, lalu melanjutkan dokumentasi secara akurat.",
    "explanation": "Teknologi mendukung pencatatan dan kesinambungan informasi, tetapi tidak boleh menghilangkan kehadiran terapeutik. Perawat perlu menjelaskan, mendengarkan, dan menjaga komunikasi sambil tetap memenuhi dokumentasi yang akurat."
  },
  {
    "id": "KOMDAS-UAS-HOTS-009",
    "topic": "Perspektif, tren, dan isu komunikasi dalam pelayanan kesehatan",
    "subtopic": "Model komunikasi dan konteks",
    "sourceTM": "TM 9",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Dalam konsultasi jarak jauh, pasien menjawab singkat karena anaknya berada di dekat telepon dan terus menyela. Perawat menduga pasien belum bebas menyampaikan masalah sensitif. Unsur kontekstual yang paling perlu dikaji sebelum melanjutkan komunikasi adalah ....",
    "options": [
      "Kecepatan penyampaian pesan oleh perawat karena percakapan yang singkat biasanya menunjukkan waktu komunikasi tidak mencukupi.",
      "Kesesuaian istilah medis yang digunakan perawat karena jawaban singkat terutama menunjukkan pasien tidak memahami isi pesan.",
      "Kondisi hubungan, privasi, dan lingkungan interaksi yang memengaruhi kemampuan pasien memberi umpan balik secara terbuka.",
      "Kredibilitas perangkat digital yang digunakan karena gangguan komunikasi lebih mungkin berasal dari kualitas jaringan telepon.",
      "Kelengkapan catatan elektronik yang sudah tersedia karena informasi terdokumentasi dapat menggantikan eksplorasi langsung."
    ],
    "correct": 2,
    "answerText": "Kondisi hubungan, privasi, dan lingkungan interaksi yang memengaruhi kemampuan pasien memberi umpan balik secara terbuka.",
    "explanation": "Model transaksional pada TM 9 memasukkan konteks, hubungan, gangguan, dan umpan balik. Kehadiran pihak ketiga dapat memengaruhi privasi dan keberanian pasien menyampaikan informasi, sehingga konteks perlu dikaji."
  },
  {
    "id": "KOMDAS-UAS-HOTS-010",
    "topic": "Perspektif, tren, dan isu komunikasi dalam pelayanan kesehatan",
    "subtopic": "Tanggung jawab komunikasi digital",
    "sourceTM": "TM 9",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang pasien mengirim pesan kepada akun pribadi perawat pada malam hari untuk menanyakan perubahan gejala. Perawat melihat pesan tersebut, tetapi akun itu bukan kanal resmi layanan. Respons paling tepat untuk menjaga kesinambungan dan batas profesional adalah ....",
    "options": [
      "Mengabaikan pesan karena komunikasi di luar jam kerja tidak termasuk tanggung jawab perawat dalam hubungan profesional pada situasi ini.",
      "Mengikuti prosedur kanal komunikasi resmi, menjelaskan batas penggunaan akun pribadi, dan memberi arahan eskalasi bila terdapat tanda kegawatan.",
      "Memindahkan percakapan ke akun media sosial lain yang lebih privat tanpa memberitahukan batas layanan kepada pasien pada situasi ini.",
      "Meminta pasien menunggu kunjungan berikutnya karena komunikasi tertulis tidak dapat digunakan untuk menilai keluhan kesehatan pada situasi ini.",
      "Membalas seluruh konsultasi klinis melalui akun pribadi agar pasien merasa dekat dan tidak perlu menghubungi fasilitas kesehatan."
    ],
    "correct": 1,
    "answerText": "Mengikuti prosedur kanal komunikasi resmi, menjelaskan batas penggunaan akun pribadi, dan memberi arahan eskalasi bila terdapat tanda kegawatan.",
    "explanation": "Slide TM 9 menekankan batas profesional dan tanggung jawab privasi saat memakai media digital. Perawat perlu menggunakan kanal yang ditetapkan institusi serta memberi arahan yang aman, terutama bila keluhan mengarah pada kegawatan."
  },
  {
    "id": "KOMDAS-UAS-HOTS-011",
    "topic": "Perspektif, tren, dan isu komunikasi dalam pelayanan kesehatan lingkup Agronursing",
    "subtopic": "Ruang lingkup Agronursing",
    "sourceTM": "TM 10",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Di wilayah perkebunan, program puskesmas selama ini hanya mengobati keluhan kulit setelah pekerja terpapar bahan kerja. Pengkajian lingkungan kerja, edukasi pencegahan, dan rehabilitasi belum dilakukan. Perubahan program yang paling sesuai dengan konsep Agronursing adalah ....",
    "options": [
      "Menambah jadwal rehabilitasi bagi pekerja yang sudah mengalami keluhan, tanpa mengubah pendekatan pencegahan di tempat kerja pada situasi ini.",
      "Memperluas layanan pengobatan keluhan kulit dengan menambah jam praktik, sementara pengkajian bahaya kerja dilakukan bila ada kasus berat pada situasi ini.",
      "Menyelenggarakan penyuluhan umum tentang kebersihan diri tanpa menghubungkannya dengan bahan kerja dan lingkungan produksi pada situasi ini.",
      "Mengintegrasikan pengkajian risiko pekerjaan, keselamatan dan kesehatan kerja, promosi, pencegahan penyakit, serta rehabilitasi sesuai lingkungan perkebunan.",
      "Membuat media informasi tentang penyakit kulit dan membagikannya kepada seluruh warga tanpa membedakan jenis pekerjaan untuk kasus tersebut."
    ],
    "correct": 3,
    "answerText": "Mengintegrasikan pengkajian risiko pekerjaan, keselamatan dan kesehatan kerja, promosi, pencegahan penyakit, serta rehabilitasi sesuai lingkungan perkebunan.",
    "explanation": "TM 10 mendefinisikan agronursing sebagai manajemen pelayanan dan asuhan keperawatan dalam pertanian, perkebunan, perikanan, peternakan, dan agroindustri. Fokusnya mencakup keselamatan kerja, promosi, pencegahan penyakit, dan rehabilitasi."
  },
  {
    "id": "KOMDAS-UAS-HOTS-012",
    "topic": "Perspektif, tren, dan isu komunikasi dalam pelayanan kesehatan lingkup Agronursing",
    "subtopic": "Risiko pekerjaan dan komunikasi",
    "sourceTM": "TM 10",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang pekerja penyemprot tanaman mengeluh pusing setelah bekerja. Ia mengatakan tidak memakai pelindung karena merasa sudah terbiasa dan menganggap gejala tersebut sebagai kelelahan biasa. Respons komunikasi perawat yang paling tepat adalah ....",
    "options": [
      "Menyampaikan larangan bekerja dengan pestisida karena kebiasaan pekerja menunjukkan rendahnya kepatuhan terhadap keselamatan kerja.",
      "Memberikan brosur umum tentang pola hidup sehat tanpa menanyakan paparan karena keluhan pusing belum membuktikan risiko pekerjaan.",
      "Menggali jenis pekerjaan, paparan, dan kebiasaan perlindungan tanpa menghakimi, kemudian mengaitkannya dengan risiko kesehatan kerja.",
      "Meminta pekerja mengikuti anjuran keluarga karena kebiasaan kerja lebih mudah diubah melalui dukungan orang terdekat pada situasi ini.",
      "Langsung menyimpulkan gejala disebabkan pestisida dan meminta pekerja menghentikan pekerjaan sebelum melakukan pengkajian lebih lanjut."
    ],
    "correct": 2,
    "answerText": "Menggali jenis pekerjaan, paparan, dan kebiasaan perlindungan tanpa menghakimi, kemudian mengaitkannya dengan risiko kesehatan kerja.",
    "explanation": "Komunikasi agronursing harus memahami risiko yang berasal dari pekerjaan dan perspektif masyarakat agrikultur. Pengkajian paparan dan kebiasaan perlu dilakukan sebelum menyimpulkan penyebab atau menentukan edukasi."
  },
  {
    "id": "KOMDAS-UAS-HOTS-013",
    "topic": "Perspektif, tren, dan isu komunikasi dalam pelayanan kesehatan lingkup Agronursing",
    "subtopic": "Tren perubahan iklim dan kesehatan lingkungan",
    "sourceTM": "TM 10",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Di wilayah pertanian, perubahan pola hujan menyebabkan jadwal kerja dan paparan panas petani berubah. Perawat merencanakan penyuluhan kesehatan. Pendekatan komunikasi yang paling sesuai dengan tren agronursing adalah ....",
    "options": [
      "Menunggu data penyakit menjadi lengkap sebelum berkomunikasi karena perubahan iklim belum tentu berdampak pada setiap pekerja pada situasi ini.",
      "Memusatkan penyuluhan pada penyakit yang sedang meningkat tanpa membahas hubungan kondisi kerja dan perubahan lingkungan pada situasi ini.",
      "Menggunakan materi standar yang sama untuk seluruh masyarakat karena pesan kesehatan dasar tidak berubah oleh kondisi lingkungan pada situasi ini.",
      "Mengutamakan penyebaran poster digital karena informasi lingkungan lebih mudah diterima melalui media dibandingkan diskusi langsung.",
      "Mengaitkan pesan kesehatan dengan perubahan lingkungan dan pola kerja setempat, lalu menyusun waktu serta contoh edukasi yang relevan bagi petani."
    ],
    "correct": 4,
    "answerText": "Mengaitkan pesan kesehatan dengan perubahan lingkungan dan pola kerja setempat, lalu menyusun waktu serta contoh edukasi yang relevan bagi petani.",
    "explanation": "Slide tren agronursing menyoroti perubahan iklim dan kesehatan lingkungan serta perlunya integrasi nilai lokal dengan pesan kesehatan. Pesan perlu kontekstual terhadap pola kerja dan kondisi setempat."
  },
  {
    "id": "KOMDAS-UAS-HOTS-014",
    "topic": "Perspektif, tren, dan isu komunikasi dalam pelayanan kesehatan lingkup Agronursing",
    "subtopic": "Komunikasi lintas budaya",
    "sourceTM": "TM 10",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang perawat memberikan edukasi keselamatan kerja kepada kelompok petani. Istilah yang digunakan dipahami berbeda oleh sebagian petani karena berasal dari latar bahasa dan kebiasaan yang berbeda. Tindakan paling tepat sebelum mengulang seluruh materi adalah ....",
    "options": [
      "Meminta seluruh peserta menggunakan istilah medis yang sama agar komunikasi menjadi seragam dan tidak menimbulkan perbedaan penafsiran.",
      "Menanyakan istilah yang dipahami kelompok, mengeksplorasi makna lokal, dan menyesuaikan pesan tanpa menganggap semua petani memiliki pemahaman sama.",
      "Mengganti bahasa lisan dengan selebaran tertulis karena perbedaan budaya lebih mudah diatasi melalui informasi tercetak pada situasi ini.",
      "Memilih satu tokoh kelompok untuk menjelaskan ulang tanpa memeriksa apakah makna pesan yang diterima sudah sesuai pada situasi ini.",
      "Mengulang materi dengan suara lebih keras karena hambatan utama dalam kelompok masyarakat agrikultur biasanya berkaitan dengan jarak."
    ],
    "correct": 1,
    "answerText": "Menanyakan istilah yang dipahami kelompok, mengeksplorasi makna lokal, dan menyesuaikan pesan tanpa menganggap semua petani memiliki pemahaman sama.",
    "explanation": "TM 10 mengidentifikasi komunikasi lintas budaya sebagai salah satu isu agronursing. Perawat perlu mengkaji makna istilah dan konteks lokal, bukan menggeneralisasi pemahaman seluruh kelompok."
  },
  {
    "id": "KOMDAS-UAS-HOTS-015",
    "topic": "Perspektif, tren, dan isu komunikasi dalam pelayanan kesehatan lingkup Agronursing",
    "subtopic": "Kesenjangan akses fasilitas kesehatan",
    "sourceTM": "TM 10",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Kelompok petani tinggal jauh dari fasilitas kesehatan. Penyuluhan sebelumnya hanya dilakukan pada jam kerja sehingga sebagian besar pekerja tidak hadir. Strategi komunikasi yang paling tepat adalah ....",
    "options": [
      "Menambah durasi penyuluhan pada jam yang sama agar pekerja memiliki lebih banyak waktu untuk datang setelah menyelesaikan pekerjaan.",
      "Menyampaikan pesan melalui keluarga pekerja tanpa melibatkan pekerja karena keluarga biasanya mengetahui kondisi pekerjaan sehari-hari.",
      "Mengurangi materi penyuluhan menjadi satu pesan utama agar kehadiran pekerja tidak lagi menjadi faktor penentu keberhasilan program.",
      "Memetakan waktu dan akses kelompok sasaran, kemudian mengatur kanal serta jadwal komunikasi yang sesuai dengan pola kerja masyarakat.",
      "Mengalihkan edukasi sepenuhnya ke aplikasi digital karena jarak geografis merupakan hambatan yang paling mudah diatasi dengan teknologi."
    ],
    "correct": 3,
    "answerText": "Memetakan waktu dan akses kelompok sasaran, kemudian mengatur kanal serta jadwal komunikasi yang sesuai dengan pola kerja masyarakat.",
    "explanation": "Isu agronursing meliputi jarak fasilitas kesehatan, kondisi sosial ekonomi, dan pemanfaatan media yang belum optimal. Solusi harus menyesuaikan karakteristik serta ketersediaan waktu sasaran."
  },
  {
    "id": "KOMDAS-UAS-HOTS-016",
    "topic": "Perspektif, tren, dan isu komunikasi dalam pelayanan kesehatan lingkup Agronursing",
    "subtopic": "Media edukasi dan kapabilitas sasaran",
    "sourceTM": "TM 10",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Pekerja agroindustri memiliki latar pendidikan beragam. Perawat menjelaskan penggunaan alat pelindung dengan istilah teknis dan membagikan lembar bacaan panjang. Sebagian peserta mengangguk tetapi tidak dapat menjelaskan kembali cara pemakaian. Evaluasi yang paling tepat adalah ....",
    "options": [
      "Menyerahkan edukasi kepada pengawas kerja karena pekerja lebih terbiasa mengikuti instruksi dari pihak yang mengatur pekerjaan.",
      "Mengulang penjelasan dengan susunan kalimat yang sama karena ketidakmampuan menjelaskan kembali menunjukkan kurangnya perhatian peserta.",
      "Menilai pekerja kurang berminat karena mereka sudah diberi bahan tertulis dan kesempatan untuk bertanya selama penyuluhan berlangsung.",
      "Menambah jumlah istilah teknis dalam materi agar pekerja dapat mengenali nama alat sesuai standar keselamatan kerja pada situasi ini.",
      "Menilai kembali kesesuaian media dan kejelasan pesan, lalu menggunakan demonstrasi serta meminta pekerja mempraktikkan langkah yang benar."
    ],
    "correct": 4,
    "answerText": "Menilai kembali kesesuaian media dan kejelasan pesan, lalu menggunakan demonstrasi serta meminta pekerja mempraktikkan langkah yang benar.",
    "explanation": "Fokus agronursing adalah keselamatan dan kesehatan kerja. Kapabilitas sasaran serta kejelasan pesan harus diperhitungkan; demonstrasi dan praktik dapat mengevaluasi pemahaman secara nyata."
  },
  {
    "id": "KOMDAS-UAS-HOTS-017",
    "topic": "Perspektif, tren, dan isu komunikasi dalam pelayanan kesehatan lingkup Agronursing",
    "subtopic": "Kondisi sosial ekonomi",
    "sourceTM": "TM 10",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang petani memahami anjuran penggunaan alat pelindung, tetapi menyatakan tidak mampu membeli perlengkapan yang disarankan. Perawat tetap mengulang pesan bahwa alat tersebut wajib digunakan. Perbaikan komunikasi yang paling tepat adalah ....",
    "options": [
      "Menggali kendala ekonomi secara spesifik dan mendiskusikan pilihan perlindungan yang realistis tanpa mengurangi prinsip keselamatan.",
      "Menekankan akibat buruk jika anjuran tidak dipenuhi agar petani terdorong mencari biaya untuk membeli perlengkapan tersebut.",
      "Menyampaikan bahwa keputusan membeli alat sepenuhnya menjadi tanggung jawab pekerja sehingga edukasi tidak perlu diubah.",
      "Menghapus pembahasan alat pelindung dari penyuluhan karena keterbatasan ekonomi membuat pesan keselamatan sulit diterapkan.",
      "Meminta petani meminjam perlengkapan milik pekerja lain tanpa menilai kecocokan, kondisi, dan cara penggunaan alat pada situasi ini."
    ],
    "correct": 0,
    "answerText": "Menggali kendala ekonomi secara spesifik dan mendiskusikan pilihan perlindungan yang realistis tanpa mengurangi prinsip keselamatan.",
    "explanation": "Kondisi sosial ekonomi merupakan isu komunikasi agronursing. Pesan yang efektif perlu mempertimbangkan kemampuan sasaran dan mencari alternatif yang layak, bukan sekadar mengulang instruksi ideal."
  },
  {
    "id": "KOMDAS-UAS-HOTS-018",
    "topic": "Perspektif, tren, dan isu komunikasi dalam pelayanan kesehatan lingkup Agronursing",
    "subtopic": "Kesehatan mental masyarakat agrikultur",
    "sourceTM": "TM 10",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang petani tampak menarik diri setelah gagal panen. Saat perawat melakukan kunjungan, ia mengatakan keluarganya terus menanyakan kerugian dan ia merasa menjadi beban. Fokus komunikasi yang paling sesuai dengan tren agronursing adalah ....",
    "options": [
      "Mengalihkan pembicaraan pada teknik bertani karena masalah emosional lebih tepat dibahas setelah kondisi ekonomi keluarga membaik.",
      "Mengeksplorasi pengalaman dan beban emosional petani secara empatik, kemudian mengidentifikasi dukungan serta kebutuhan tindak lanjut.",
      "Memberikan informasi tentang layanan kesehatan fisik terlebih dahulu karena program agronursing terutama berfokus pada risiko pekerjaan.",
      "Meminta anggota keluarga memberi nasihat agar petani memperoleh motivasi dari orang terdekat sebelum bertemu tenaga kesehatan.",
      "Meyakinkan petani bahwa kegagalan panen merupakan hal biasa agar ia tidak terus memikirkan masalah yang sedang dihadapi."
    ],
    "correct": 1,
    "answerText": "Mengeksplorasi pengalaman dan beban emosional petani secara empatik, kemudian mengidentifikasi dukungan serta kebutuhan tindak lanjut.",
    "explanation": "Slide TM 10 memuat kesehatan mental petani dan masyarakat lingkungan agrikultur sebagai bagian tren. Perawat perlu memberi ruang eksplorasi, empati, dan penilaian kebutuhan dukungan."
  },
  {
    "id": "KOMDAS-UAS-HOTS-019",
    "topic": "Perspektif, tren, dan isu komunikasi dalam pelayanan kesehatan lingkup Agronursing",
    "subtopic": "Integrasi nilai lokal",
    "sourceTM": "TM 10",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Dalam penyuluhan pencegahan penyakit akibat kerja, perawat mengetahui bahwa warga lebih percaya kepada tokoh kelompok tani daripada petugas luar. Cara memanfaatkan kondisi tersebut tanpa mengurangi tanggung jawab profesional adalah ....",
    "options": [
      "Menyerahkan seluruh penjelasan kesehatan kepada tokoh lokal karena penerimaan masyarakat lebih penting daripada konsistensi informasi klinis.",
      "Menggunakan tokoh lokal hanya untuk mengumpulkan peserta karena penyampaian pesan kesehatan harus berlangsung tanpa perantara.",
      "Melibatkan tokoh lokal sebagai mitra penyampaian pesan sambil memastikan isi informasi tetap akurat dan dapat dipertanggungjawabkan.",
      "Meminta tokoh lokal menentukan sendiri materi penyuluhan karena mereka lebih memahami kebutuhan warga daripada petugas kesehatan.",
      "Menghindari tokoh masyarakat agar informasi kesehatan disampaikan langsung oleh tenaga profesional tanpa pengaruh kebiasaan setempat."
    ],
    "correct": 2,
    "answerText": "Melibatkan tokoh lokal sebagai mitra penyampaian pesan sambil memastikan isi informasi tetap akurat dan dapat dipertanggungjawabkan.",
    "explanation": "Tren agronursing menekankan integrasi nilai lokal dengan pesan kesehatan. Tokoh lokal dapat membantu penerimaan pesan, tetapi akurasi dan tanggung jawab isi tetap pada tenaga kesehatan."
  },
  {
    "id": "KOMDAS-UAS-HOTS-020",
    "topic": "Perspektif, tren, dan isu komunikasi dalam pelayanan kesehatan lingkup Agronursing",
    "subtopic": "Penerapan asuhan sesuai konsep agronursing",
    "sourceTM": "TM 10",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Sebuah puskesmas memberikan edukasi kesehatan umum kepada pekerja perkebunan, tetapi tidak pernah mengkaji bahaya pekerjaan, kebiasaan penggunaan bahan kimia, atau lingkungan kerja. Kelemahan utama program tersebut adalah ....",
    "options": [
      "Program belum mengutamakan rehabilitasi karena pencegahan risiko pekerjaan bukan bagian dari fokus agronursing pada situasi ini.",
      "Program terlalu menekankan promosi kesehatan karena kebutuhan pekerja agrikultur terutama terletak pada layanan pengobatan setelah sakit.",
      "Program kurang menggunakan media digital karena komunikasi agronursing seharusnya dilakukan melalui sistem informasi jarak jauh.",
      "Program terlalu berorientasi pada individu karena pelayanan agronursing seharusnya hanya ditujukan pada kelompok pekerja pada situasi ini.",
      "Asuhan belum disesuaikan dengan ruang lingkup dan risiko agrikultur sehingga fokus keselamatan kerja serta pencegahan penyakit belum tercakup."
    ],
    "correct": 4,
    "answerText": "Asuhan belum disesuaikan dengan ruang lingkup dan risiko agrikultur sehingga fokus keselamatan kerja serta pencegahan penyakit belum tercakup.",
    "explanation": "Definisi dan fokus agronursing pada TM 10 menuntut perhatian pada karakteristik pekerjaan dan lingkungan agrikultur, termasuk keselamatan kerja, promosi, pencegahan penyakit, serta rehabilitasi."
  },
  {
    "id": "KOMDAS-UAS-HOTS-021",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan klien",
    "subtopic": "Verifikasi pemahaman",
    "sourceTM": "TM 11",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Menjelang pulang, seorang perawat memberikan edukasi jadwal penggunaan insulin kepada pasien diabetes. Pasien mengangguk dan menyatakan sudah memahami penjelasan. Saat diminta menyebutkan kembali jadwalnya, pasien justru menukar dosis pagi dengan dosis malam. Masalah utama komunikasi pada situasi tersebut adalah ....",
    "options": [
      "Perawat menggunakan media komunikasi yang tidak sesuai sehingga seluruh informasi tertulis tidak dapat dipahami pasien.",
      "Perawat belum membangun hubungan saling percaya sehingga pasien tidak berani menyampaikan ketidaksetujuan terhadap terapi.",
      "Perawat terlalu banyak menggunakan komunikasi nonverbal sehingga isi edukasi tidak diterima melalui saluran yang sesuai.",
      "Perawat belum memberikan kesempatan pasien mengekspresikan emosi sebelum menerima informasi mengenai pembatasan cairan.",
      "Perawat belum memverifikasi pemahaman pasien secara objektif meskipun pasien telah memberikan respons verbal positif."
    ],
    "correct": 4,
    "answerText": "Perawat belum memverifikasi pemahaman pasien secara objektif meskipun pasien telah memberikan respons verbal positif.",
    "explanation": "Pola kasus mengikuti gaya soal dosen di TM 11: respons verbal positif belum membuktikan pesan dipahami. Ketika pasien menukar jadwal dosis, perawat perlu memeriksa pemahaman secara objektif dengan klarifikasi atau teach-back, bukan langsung menganggap pasien tidak patuh."
  },
  {
    "id": "KOMDAS-UAS-HOTS-022",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan klien",
    "subtopic": "Empati dan klarifikasi informasi",
    "sourceTM": "TM 11",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang pasien dengan ulkus diabetikum mengatakan takut menjalani debridement karena mengira tindakan tersebut berarti kakinya akan diamputasi. Respons perawat yang paling tepat adalah ....",
    "options": [
      "Meyakinkan pasien bahwa tindakan tersebut aman dan tidak perlu dikhawatirkan sebelum meminta persetujuan untuk melanjutkan prosedur.",
      "Memvalidasi rasa takut pasien, menggali pemahamannya, kemudian menjelaskan perbedaan tindakan dengan bahasa yang mudah dimengerti.",
      "Menjelaskan seluruh tahapan tindakan secara rinci agar pasien mengetahui bahwa perawat telah memahami prosedur yang akan dilakukan.",
      "Mengalihkan pembicaraan pada keberhasilan pasien lain agar perhatian pasien tidak tertuju pada kemungkinan komplikasi tindakan.",
      "Meminta keluarga menjelaskan kembali informasi karena pasien yang cemas biasanya sulit memahami penjelasan tenaga kesehatan."
    ],
    "correct": 1,
    "answerText": "Memvalidasi rasa takut pasien, menggali pemahamannya, kemudian menjelaskan perbedaan tindakan dengan bahasa yang mudah dimengerti.",
    "explanation": "Pola contoh kasus TM 11 menekankan empati, validasi perasaan, dan klarifikasi miskonsepsi. Jaminan kosong atau pengalihan topik tidak menyelesaikan ketakutan yang mendasari respons pasien."
  },
  {
    "id": "KOMDAS-UAS-HOTS-023",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan klien",
    "subtopic": "Fase hubungan terapeutik",
    "sourceTM": "TM 11",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Dalam pertemuan terakhir, pasien mampu mendemonstrasikan keterampilan yang telah dipelajari. Perawat meninjau pencapaian tujuan, mengidentifikasi sumber dukungan setelah pasien pulang, dan menyepakati cara memperoleh bantuan bila kesulitan muncul kembali. Fase hubungan terapeutik yang sedang dijalankan adalah ....",
    "options": [
      "Terminasi, karena perawat mengevaluasi hubungan terapeutik dan menyiapkan keberlanjutan dukungan setelah interaksi berakhir.",
      "Kerja, karena perawat masih mengeksplorasi masalah pasien dan melaksanakan intervensi untuk mencapai tujuan asuhan.",
      "Identifikasi, karena pasien mulai mengenali peran perawat dan memilih bantuan yang dibutuhkan selama perawatan.",
      "Pra-interaksi, karena perawat menyusun rencana komunikasi sebelum memasuki hubungan langsung dengan pasien pada situasi ini.",
      "Orientasi, karena perawat kembali memperkenalkan hubungan profesional dan menentukan kebutuhan awal pasien pada situasi ini."
    ],
    "correct": 0,
    "answerText": "Terminasi, karena perawat mengevaluasi hubungan terapeutik dan menyiapkan keberlanjutan dukungan setelah interaksi berakhir.",
    "explanation": "TM 11 menampilkan fase Peplau berupa orientasi, kerja, dan terminasi. Penutupan hubungan, evaluasi, penghargaan, dan perencanaan dukungan lanjutan merupakan ciri terminasi."
  },
  {
    "id": "KOMDAS-UAS-HOTS-024",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan klien",
    "subtopic": "Pertanyaan terbuka dan eksplorasi",
    "sourceTM": "TM 11",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang pasien baru mengetahui diagnosis penyakit kronis dan tampak diam selama edukasi. Perawat ingin mengetahui kekhawatiran utama pasien tanpa mengarahkan jawabannya pada dugaan perawat. Pertanyaan yang paling tepat adalah ....",
    "options": [
      "“Bapak atau Ibu tidak perlu terlalu khawatir karena banyak pasien lain mampu menjalani pengobatan dengan baik.”",
      "“Bagian mana dari kondisi ini yang paling membuat Bapak atau Ibu khawatir, terutama terkait rencana perawatannya?”",
      "“Apakah Bapak atau Ibu sudah memahami bahwa pengobatan harus dilakukan secara teratur mulai sekarang?”",
      "“Bapak atau Ibu tentu takut penyakit ini akan mengubah seluruh aktivitas sehari-hari, bukan?” pada situasi ini.",
      "“Apakah keluarga sudah menjelaskan risiko penyakit ini sebelum Bapak atau Ibu datang ke rumah sakit?”"
    ],
    "correct": 1,
    "answerText": "“Bagian mana dari kondisi ini yang paling membuat Bapak atau Ibu khawatir, terutama terkait rencana perawatannya?”",
    "explanation": "Pertanyaan terbuka memberi ruang bagi pasien menentukan aspek yang ingin disampaikan. Alternatif lain mengandung asumsi, mengarahkan jawaban, atau memberi penenangan sebelum kekhawatiran pasien dipahami."
  },
  {
    "id": "KOMDAS-UAS-HOTS-025",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan klien",
    "subtopic": "Kesesuaian verbal dan nonverbal",
    "sourceTM": "TM 11",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang pasien mengatakan tidak merasa nyeri, tetapi terlihat meringis dan menarik anggota tubuh ketika perawat mendekat. Perawat hendak menafsirkan respons tersebut. Tindakan yang paling tepat adalah ....",
    "options": [
      "Mengabaikan ekspresi pasien karena gerakan menarik anggota tubuh dapat muncul sebagai kebiasaan tanpa makna klinis pada situasi ini.",
      "Mengutamakan jawaban verbal pasien karena pernyataan langsung lebih akurat daripada ekspresi yang dapat memiliki banyak makna.",
      "Mengamati ketidaksesuaian pesan verbal dan nonverbal, lalu mengklarifikasi pengalaman pasien dengan pertanyaan yang tidak menghakimi.",
      "Meminta keluarga menilai ekspresi pasien karena orang terdekat biasanya lebih memahami tanda nonverbal dibandingkan perawat.",
      "Menyimpulkan pasien menyembunyikan nyeri karena ekspresi wajah menunjukkan adanya perbedaan antara ucapan dan keadaan tubuh."
    ],
    "correct": 2,
    "answerText": "Mengamati ketidaksesuaian pesan verbal dan nonverbal, lalu mengklarifikasi pengalaman pasien dengan pertanyaan yang tidak menghakimi.",
    "explanation": "Komunikasi efektif menuntut perhatian pada pesan verbal dan nonverbal, tetapi ekspresi tidak boleh langsung dianggap sebagai bukti pasti. Klarifikasi menjaga ketepatan pengkajian dan menghargai pengalaman pasien."
  },
  {
    "id": "KOMDAS-UAS-HOTS-026",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan klien",
    "subtopic": "Asimetri kekuasaan",
    "sourceTM": "TM 11",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Pasien selalu menjawab “terserah perawat” ketika diminta menyetujui rencana edukasi. Setelah ditanya lebih lanjut, pasien mengaku takut dianggap sulit diatur bila menolak. Respons perawat yang paling tepat adalah ....",
    "options": [
      "Mengulang penjelasan rencana perawatan dengan lebih tegas agar pasien memahami bahwa kepatuhan merupakan bagian penting terapi.",
      "Menyerahkan seluruh keputusan kepada keluarga karena pasien tampak belum mampu menyampaikan keinginan secara mandiri.",
      "Meyakinkan pasien bahwa perawat selalu memilih tindakan terbaik sehingga pasien tidak perlu merasa ragu untuk menyetujui.",
      "Menegaskan hak pasien untuk bertanya dan menyampaikan pilihan, lalu mengundang pendapatnya tanpa memberi tekanan.",
      "Meminta pasien memilih salah satu rencana yang tersedia karena keputusan harus dibuat sebelum tindakan selanjutnya dilakukan."
    ],
    "correct": 3,
    "answerText": "Menegaskan hak pasien untuk bertanya dan menyampaikan pilihan, lalu mengundang pendapatnya tanpa memberi tekanan.",
    "explanation": "TM 11 menyebut asimetri kekuasaan dapat membuat pasien takut berbicara jujur. Perawat perlu menciptakan suasana aman, menghargai hak, dan melibatkan pasien dalam keputusan."
  },
  {
    "id": "KOMDAS-UAS-HOTS-027",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan klien",
    "subtopic": "Mendengarkan aktif dan parafrase",
    "sourceTM": "TM 11",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang pasien yang baru menjalani amputasi berkata, “Saya tidak tahu bagaimana menghadapi keluarga nanti. Mungkin mereka akan menganggap saya tidak berguna.” Ia menunduk dan berhenti berbicara. Respons perawat yang paling tepat adalah ....",
    "options": [
      "“Keluarga Bapak pasti tetap menerima keadaan ini, jadi sebaiknya Bapak tidak terlalu memikirkan penilaian mereka.” pada situasi ini.",
      "“Bapak tampaknya khawatir perubahan kondisi ini akan memengaruhi cara keluarga memandang Bapak. Apakah itu yang sedang Bapak rasakan?”",
      "“Bapak sebaiknya fokus pada latihan berjalan terlebih dahulu karena kemampuan mandiri dapat membantu meningkatkan rasa percaya diri.”",
      "“Bapak tidak perlu membicarakan hal itu sekarang karena perasaan seperti ini biasanya berkurang setelah masa pemulihan.”",
      "“Apakah keluarga sudah mengetahui rencana latihan yang akan Bapak jalani setelah kembali ke rumah nanti?” pada situasi ini."
    ],
    "correct": 1,
    "answerText": "“Bapak tampaknya khawatir perubahan kondisi ini akan memengaruhi cara keluarga memandang Bapak. Apakah itu yang sedang Bapak rasakan?”",
    "explanation": "Parafrase atau refleksi isi membantu memeriksa apakah perawat menangkap makna utama cerita. Pilihan lain memberi nasihat, menggali solusi terlalu dini, atau memberi penenangan yang belum menjawab kebutuhan pasien."
  },
  {
    "id": "KOMDAS-UAS-HOTS-028",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan klien",
    "subtopic": "Hambatan fisik dan penyesuaian komunikasi",
    "sourceTM": "TM 11",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang pasien pascastroke memahami instruksi sederhana tetapi kesulitan mengungkapkan jawaban secara lisan. Perawat perlu memastikan pilihan pasien sebelum tindakan dilakukan. Strategi komunikasi yang paling tepat adalah ....",
    "options": [
      "Mengulang pertanyaan yang sama beberapa kali dengan suara lebih keras sampai pasien dapat memberikan jawaban secara lisan pada situasi ini.",
      "Melanjutkan tindakan berdasarkan perkiraan perawat karena pasien sudah menunjukkan respons terhadap instruksi sederhana pada situasi ini.",
      "Memberi waktu respons, menggunakan pertanyaan atau alat bantu komunikasi yang sesuai, lalu mengonfirmasi kembali makna pilihan pasien sebelum bertindak.",
      "Menafsirkan gerak tubuh pasien sebagai persetujuan bila ia mengikuti sebagian besar instruksi yang diberikan perawat dalam konteks ini.",
      "Meminta keluarga menerjemahkan seluruh jawaban pasien karena kesulitan bicara membuat komunikasi langsung kurang dapat dipercaya pada situasi ini."
    ],
    "correct": 2,
    "answerText": "Memberi waktu respons, menggunakan pertanyaan atau alat bantu komunikasi yang sesuai, lalu mengonfirmasi kembali makna pilihan pasien sebelum bertindak.",
    "explanation": "Pada pasien dengan hambatan ekspresi verbal, perawat perlu menyesuaikan saluran komunikasi, memberi waktu yang cukup, menggunakan alat bantu yang sesuai, dan mengonfirmasi makna respons sebelum mengambil tindakan. Keluarga dapat mendukung, tetapi tidak otomatis menggantikan komunikasi langsung dengan pasien."
  },
  {
    "id": "KOMDAS-UAS-HOTS-029",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan keluarga",
    "subtopic": "Family Centered Care dan otonomi pasien",
    "sourceTM": "TM 12",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang pasien dewasa sadar penuh meminta agar informasi diagnosis tertentu tidak disampaikan kepada keluarganya terlebih dahulu. Keluarga mendesak perawat untuk menjelaskan semua hasil pemeriksaan. Penerapan Family Centered Care yang paling tepat adalah ....",
    "options": [
      "Meminta keluarga menentukan informasi yang perlu disampaikan karena mereka akan membantu pasien setelah kembali ke rumah.",
      "Menghormati pilihan pasien, mengklarifikasi informasi yang boleh dibagikan, dan melibatkan keluarga sesuai persetujuan pasien.",
      "Menyampaikan informasi kepada keluarga karena mereka merupakan sistem pendukung dan unit asuhan yang harus selalu dilibatkan.",
      "Menunda semua pembicaraan sampai pasien pulang agar konflik antara kebutuhan keluarga dan privasi pasien tidak terjadi.",
      "Menolak seluruh komunikasi dengan keluarga karena permintaan pasien berarti keluarga tidak dapat berpartisipasi dalam asuhan."
    ],
    "correct": 1,
    "answerText": "Menghormati pilihan pasien, mengklarifikasi informasi yang boleh dibagikan, dan melibatkan keluarga sesuai persetujuan pasien.",
    "explanation": "FCC menekankan martabat dan respek, berbagi informasi, partisipasi, serta kolaborasi. Pelibatan keluarga dilakukan dengan menghormati pilihan dan privasi pasien, bukan menghapus otonominya."
  },
  {
    "id": "KOMDAS-UAS-HOTS-030",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan keluarga",
    "subtopic": "Keluarga sebagai unit of care",
    "sourceTM": "TM 12",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang pasien akan pulang dengan kebutuhan perawatan jangka panjang. Istri bersedia merawat, anak mengatur biaya, tetapi anggota keluarga berbeda pendapat tentang pembagian tugas dan kemampuan masing-masing. Fokus pengkajian komunikasi keluarga yang paling tepat adalah ....",
    "options": [
      "Meminta anggota keluarga yang paling dominan menetapkan pembagian tugas karena keputusan keluarga lebih mudah dijalankan melalui satu pemimpin.",
      "Menunda pembahasan peran keluarga sampai pasien mengalami kesulitan agar kebutuhan dukungan dapat dinilai berdasarkan kejadian nyata.",
      "Mengidentifikasi peran, kemampuan, beban, dan sumber dukungan tiap anggota agar keluarga dapat menyusun pembagian perawatan yang realistis.",
      "Membatasi pengkajian pada pasien karena pembagian tugas keluarga bukan bagian dari komunikasi dalam asuhan keperawatan pada situasi ini.",
      "Memilih satu anggota keluarga sebagai penanggung jawab tunggal agar perbedaan pendapat tidak memperlambat proses pemulangan pasien."
    ],
    "correct": 2,
    "answerText": "Mengidentifikasi peran, kemampuan, beban, dan sumber dukungan tiap anggota agar keluarga dapat menyusun pembagian perawatan yang realistis.",
    "explanation": "TM 12 menegaskan keluarga adalah sistem sosial terkecil yang saling memengaruhi dan bukan sekadar pengunjung. Keluarga menjadi sumber dukungan, pengambil keputusan, serta mitra asuhan."
  },
  {
    "id": "KOMDAS-UAS-HOTS-031",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan keluarga",
    "subtopic": "Kolaborasi dalam FCC",
    "sourceTM": "TM 12",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang pasien meminta istrinya mengikuti diskusi rencana pulang. Istri kemudian menjawab semua pertanyaan dan memilih tindakan tanpa memberi kesempatan pasien menyampaikan prioritasnya. Respons perawat yang paling tepat adalah ....",
    "options": [
      "Kolaborasi, karena perawat telah melibatkan keluarga sehingga keputusan bersama sudah dapat dianggap tercapai pada situasi ini.",
      "Kontinuitas komunikasi, karena rencana perawatan belum disampaikan kembali dalam pertemuan yang dijadwalkan berikutnya pada situasi ini.",
      "Berbagi informasi, karena perawat seharusnya tidak menyampaikan rencana sebelum keluarga menanyakan penjelasan klinis pada situasi ini.",
      "Martabat dan respek, karena seluruh keputusan keluarga perlu diterima tanpa mempertimbangkan perbedaan pendapat pasien pada situasi ini.",
      "Mengundang pasien menyampaikan prioritasnya terlebih dahulu, kemudian memfasilitasi istri berkontribusi sebagai mitra sesuai pilihan pasien."
    ],
    "correct": 4,
    "answerText": "Mengundang pasien menyampaikan prioritasnya terlebih dahulu, kemudian memfasilitasi istri berkontribusi sebagai mitra sesuai pilihan pasien.",
    "explanation": "FCC mencakup martabat dan respek, berbagi informasi, partisipasi, dan kolaborasi. Keterlibatan keluarga tidak berarti menggantikan suara pasien atau menyerahkan seluruh keputusan kepada keluarga."
  },
  {
    "id": "KOMDAS-UAS-HOTS-032",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan keluarga",
    "subtopic": "Menyampaikan berita buruk",
    "sourceTM": "TM 12",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang keluarga bertanya apakah pasien dapat pulang esok hari. Hasil pemeriksaan terbaru justru menunjukkan kondisi memburuk dan dokter meminta keluarga bersiap menerima perubahan rencana. Sebelum memberi rincian, tindakan komunikasi awal yang paling tepat adalah ....",
    "options": [
      "Memastikan privasi, menanyakan pemahaman dan harapan keluarga saat ini, lalu menyiapkan penyampaian informasi yang jujur secara bertahap.",
      "Meminta satu anggota keluarga menerima informasi di lorong lalu menyebarkannya sendiri kepada anggota keluarga lain pada situasi ini.",
      "Menunda seluruh penjelasan sampai keluarga tidak lagi menunjukkan emosi agar pesan dapat diterima secara rasional pada situasi ini.",
      "Menyampaikan seluruh informasi secepat mungkin agar keluarga memperoleh gambaran lengkap sebelum kondisi pasien berubah kembali.",
      "Memulai dengan angka dan istilah klinis agar keluarga memahami tingkat keparahan sebelum diberi kesempatan bertanya pada situasi ini."
    ],
    "correct": 0,
    "answerText": "Memastikan privasi, menanyakan pemahaman dan harapan keluarga saat ini, lalu menyiapkan penyampaian informasi yang jujur secara bertahap.",
    "explanation": "TM 12 menyebut penyampaian berita buruk perlu tempat privat, persiapan, penyampaian bertahap, dan waktu bagi keluarga untuk merespons. Emosi bukan alasan mengabaikan komunikasi."
  },
  {
    "id": "KOMDAS-UAS-HOTS-033",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan keluarga",
    "subtopic": "Komunikasi dengan keluarga berduka",
    "sourceTM": "TM 12",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Keluarga pasien yang meninggal terus menangis dan belum mampu menjawab pertanyaan perawat mengenai dokumen administrasi. Respons perawat yang paling sesuai adalah ....",
    "options": [
      "Meminta keluarga berhenti menangis sebentar agar perawat dapat menyampaikan informasi penting secara lebih teratur.",
      "Memberikan nasihat untuk tetap kuat demi anggota keluarga lain sebelum mengeksplorasi kebutuhan emosional yang dirasakan.",
      "Menunjukkan kehadiran, mendengarkan tanpa menghakimi, memberi waktu berduka, dan menunda penjelasan yang tidak mendesak.",
      "Menyampaikan bahwa keluarga harus ikhlas karena semua proses kehidupan memiliki akhir yang tidak dapat dihindari.",
      "Menjelaskan seluruh prosedur administrasi agar keluarga memiliki aktivitas yang dapat mengalihkan perhatian dari kesedihan."
    ],
    "correct": 2,
    "answerText": "Menunjukkan kehadiran, mendengarkan tanpa menghakimi, memberi waktu berduka, dan menunda penjelasan yang tidak mendesak.",
    "explanation": "Slide situasi khusus TM 12 menekankan presence, mendengarkan tanpa menghakimi, dan menghindari basa-basi berlebihan saat keluarga berduka."
  },
  {
    "id": "KOMDAS-UAS-HOTS-034",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan keluarga",
    "subtopic": "Keluarga dalam situasi krisis",
    "sourceTM": "TM 12",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Setelah menerima kabar bahwa pasien perlu dipindahkan ke ruang intensif, keluarga panik dan mengajukan banyak pertanyaan sekaligus. Perawat hanya memiliki waktu singkat sebelum proses pemindahan. Strategi awal yang paling tepat adalah ....",
    "options": [
      "Menggunakan kalimat tenang dan ringkas, menyampaikan informasi paling penting terlebih dahulu, lalu memastikan keluarga memahami langkah berikutnya.",
      "Mengajak keluarga berdiskusi panjang mengenai penyebab kondisi pasien sebelum perawat memulai tindakan pemindahan ke ruang intensif.",
      "Memberikan seluruh rincian prosedur pemindahan secara lengkap agar keluarga tidak memiliki pertanyaan tambahan selama proses berlangsung.",
      "Meminta keluarga menunjuk satu orang yang akan menjawab semua pertanyaan agar komunikasi menjadi lebih singkat dan terkendali pada situasi ini.",
      "Menghentikan komunikasi sementara sampai keluarga tenang karena informasi klinis sulit diterima ketika anggota keluarga panik pada situasi ini."
    ],
    "correct": 0,
    "answerText": "Menggunakan kalimat tenang dan ringkas, menyampaikan informasi paling penting terlebih dahulu, lalu memastikan keluarga memahami langkah berikutnya.",
    "explanation": "TM 12 menyebut komunikasi dalam krisis perlu tenang, singkat, dan berfokus pada informasi paling penting terlebih dahulu. Setelah itu perawat dapat memberi ruang pertanyaan dan tindak lanjut."
  },
  {
    "id": "KOMDAS-UAS-HOTS-035",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan keluarga",
    "subtopic": "Hambatan bahasa dan budaya keluarga",
    "sourceTM": "TM 12",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Keluarga pasien meminta perawat tidak membicarakan diagnosis tertentu di depan pasien karena menurut kebiasaan keluarga, informasi tersebut dapat membuat pasien kehilangan harapan. Pasien justru bertanya langsung tentang hasil pemeriksaannya. Respons yang paling tepat adalah ....",
    "options": [
      "Membahas hasil hanya dengan keluarga lebih dahulu meskipun pasien sudah menanyakan informasi tentang kondisinya demi kesinambungan komunikasi.",
      "Menunda pembahasan tanpa batas sampai keluarga menyetujui cara penyampaian yang mereka anggap paling aman sebagai bagian dari proses ini.",
      "Mengeksplorasi alasan budaya keluarga, menanyakan preferensi pasien secara sensitif, dan menyusun penyampaian informasi yang tetap menghormati hak pasien.",
      "Menyampaikan seluruh informasi tanpa mengeksplorasi kekhawatiran keluarga atau menyiapkan respons terhadap reaksi pasien pada situasi ini.",
      "Mengikuti permintaan keluarga untuk menyembunyikan informasi karena mereka lebih memahami cara pasien menerima kabar yang sulit pada situasi ini."
    ],
    "correct": 2,
    "answerText": "Mengeksplorasi alasan budaya keluarga, menanyakan preferensi pasien secara sensitif, dan menyusun penyampaian informasi yang tetap menghormati hak pasien.",
    "explanation": "TM 12 menekankan kepekaan terhadap latar budaya dan preferensi keluarga, tetapi perawat tidak boleh berasumsi bahwa budaya keluarga otomatis sama dengan keinginan pasien. Eksplorasi preferensi pasien secara sensitif membantu menjaga penghormatan, partisipasi, dan hak pasien atas informasi."
  },
  {
    "id": "KOMDAS-UAS-HOTS-036",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan keluarga",
    "subtopic": "Teknik komunikasi terapeutik dengan keluarga",
    "sourceTM": "TM 12",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Dalam diskusi perawatan, seorang anak pasien terus menjawab pertanyaan sebelum anggota keluarga lain diberi kesempatan berbicara. Perawat ingin mengetahui kebutuhan seluruh keluarga tanpa mempermalukan anak tersebut. Strategi paling tepat adalah ....",
    "options": [
      "Membiarkan anak menjawab karena anggota keluarga yang paling aktif biasanya paling memahami kebutuhan pasien dan keluarganya.",
      "Meminta anak tersebut meninggalkan ruangan agar anggota keluarga lain dapat menyampaikan pendapat tanpa pengaruh dirinya.",
      "Mengalihkan pertanyaan kepada pasien saja karena komunikasi keluarga sebaiknya tidak melibatkan lebih dari satu anggota.",
      "Mengatur giliran bicara secara sopan, mengundang anggota lain menyampaikan pandangan, dan mengklarifikasi peran setiap anggota.",
      "Menghentikan diskusi dan menjadwalkan pertemuan lain agar setiap anggota keluarga memiliki waktu untuk menyiapkan jawaban."
    ],
    "correct": 3,
    "answerText": "Mengatur giliran bicara secara sopan, mengundang anggota lain menyampaikan pandangan, dan mengklarifikasi peran setiap anggota.",
    "explanation": "Komunikasi keluarga perlu memberi ruang partisipasi dan mendengarkan aktif. Perawat berperan menjaga interaksi tetap terbuka, bukan membiarkan satu suara mendominasi atau mempermalukan anggota."
  },
  {
    "id": "KOMDAS-UAS-HOTS-037",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan kelompok",
    "subtopic": "Kelompok kecil dan kelompok besar",
    "sourceTM": "TM 13",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Perawat akan memberikan edukasi kepada delapan pasien hipertensi. Tujuan kegiatan adalah mengidentifikasi kesulitan masing-masing pasien dalam membatasi garam dan memberi kesempatan bertanya. Bentuk komunikasi kelompok yang paling sesuai adalah ....",
    "options": [
      "Kelompok kecil yang berlangsung dialogis, memberi umpan balik verbal, serta membuka diskusi dan tanya jawab antar peserta.",
      "Kelompok preskriptif dengan prosedur administratif, karena peserta harus melewati tahapan formal sebelum dapat mengajukan pertanyaan.",
      "Kelompok sosial dengan interaksi bebas, karena pasien dapat saling bertukar pengalaman tanpa tujuan edukasi yang terstruktur.",
      "Kelompok sekunder dengan ikatan emosional rendah, karena peserta tidak perlu membangun hubungan personal selama kegiatan.",
      "Kelompok besar dengan penyampaian linier, karena informasi kesehatan lebih mudah diseragamkan melalui komunikasi satu arah."
    ],
    "correct": 0,
    "answerText": "Kelompok kecil yang berlangsung dialogis, memberi umpan balik verbal, serta membuka diskusi dan tanya jawab antar peserta.",
    "explanation": "TM 13 membedakan kelompok kecil yang dialogis dan memiliki umpan balik serta diskusi, dari kelompok besar yang cenderung linier dan satu arah."
  },
  {
    "id": "KOMDAS-UAS-HOTS-038",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan kelompok",
    "subtopic": "Jenis kelompok berdasarkan tujuan",
    "sourceTM": "TM 13",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Sekelompok lansia dengan penyakit kronis bertemu secara berkala untuk berbagi pengalaman, saling mendukung, dan membantu anggota beradaptasi dengan perubahan kondisi. Jenis kelompok yang paling sesuai adalah ....",
    "options": [
      "Kelompok terapeutik, karena tujuan utamanya membantu anggota beradaptasi dan mengatasi masalah yang dialami.",
      "Kelompok edukasi, karena tujuan utamanya menyampaikan informasi dan keterampilan tertentu melalui kegiatan pembelajaran.",
      "Kelompok sosial, karena tujuan utamanya meningkatkan interaksi antarindividu tanpa fokus khusus pada proses adaptasi.",
      "Kelompok kerja, karena tujuan utamanya meningkatkan koordinasi dan kolaborasi anggota dalam menyelesaikan tugas pelayanan.",
      "Diskusi kelompok terfokus, karena tujuan utamanya membahas satu topik tertentu untuk memperoleh pandangan dari peserta."
    ],
    "correct": 0,
    "answerText": "Kelompok terapeutik, karena tujuan utamanya membantu anggota beradaptasi dan mengatasi masalah yang dialami.",
    "explanation": "Tabel penerapan TM 13 menyebut kelompok terapeutik membantu individu beradaptasi dan mengatasi masalah; kelompok edukasi berfokus pada informasi/keterampilan, kelompok kerja pada kolaborasi, dan kelompok sosial pada interaksi."
  },
  {
    "id": "KOMDAS-UAS-HOTS-039",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan kelompok",
    "subtopic": "Gaya konflik menghindar",
    "sourceTM": "TM 13",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Dua unit berselisih mengenai jadwal penggunaan ruang edukasi. Isu tersebut tidak mendesak dan tidak memengaruhi keselamatan pasien. Koordinator menunda pembahasan sampai agenda pelayanan yang lebih penting selesai, tanpa memaksakan keputusan saat emosi sedang tinggi. Gaya konflik yang tampak adalah ....",
    "options": [
      "Kolaboratif, karena koordinator mengajak kedua unit merancang jadwal yang memenuhi kebutuhan masing-masing pada situasi ini.",
      "Kompetitif, karena setiap anggota mempertahankan kepentingan sendiri untuk memperoleh keputusan yang dianggap paling tepat.",
      "Kompromis, karena masing-masing pihak mengurangi sebagian tuntutan untuk mencapai kesepakatan yang dapat diterima.",
      "Akomodatif, karena satu pihak mendahulukan kepentingan pihak lain demi mempertahankan hubungan kerja pada situasi ini.",
      "Menghindar, karena pembahasan ditunda sementara untuk menghindari konflik pada isu yang berprioritas rendah dan tidak mendesak."
    ],
    "correct": 4,
    "answerText": "Menghindar, karena pembahasan ditunda sementara untuk menghindari konflik pada isu yang berprioritas rendah dan tidak mendesak.",
    "explanation": "Gaya menghindar tampak ketika isu yang tidak mendesak ditunda sementara agar perhatian dapat diberikan pada prioritas yang lebih penting. Strategi ini tidak tepat untuk masalah keselamatan yang membutuhkan tindakan segera. Kolaborasi, kompromi, dan akomodasi melibatkan bentuk keterlibatan atau konsesi yang berbeda."
  },
  {
    "id": "KOMDAS-UAS-HOTS-040",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan kelompok",
    "subtopic": "Membedakan kompromi dan kolaborasi",
    "sourceTM": "TM 13",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Dua unit meminta waktu penggunaan alat simulasi yang sama. Karena alat hanya tersedia satu sesi, masing-masing menyetujui durasi yang lebih pendek daripada permintaan awal agar keduanya tetap dapat menggunakannya. Gaya konflik yang paling tepat adalah ....",
    "options": [
      "Kompromis, karena kedua pihak membuat konsesi untuk memperoleh kesepakatan yang cukup dapat diterima dalam waktu terbatas.",
      "Menghindar, karena kedua pihak memilih tidak membahas perbedaan dan membiarkan jadwal ditentukan oleh keadaan pada situasi ini.",
      "Akomodatif, karena salah satu pihak mengalah dan menerima keputusan yang lebih sesuai dengan kepentingan pihak lainnya.",
      "Kompetitif, karena kedua pihak berusaha mempertahankan tuntutan awal sampai salah satu memperoleh keputusan yang diinginkan.",
      "Kolaboratif, karena kedua pihak menggali seluruh kepentingan mendasar untuk merancang solusi yang memaksimalkan kebutuhan bersama."
    ],
    "correct": 0,
    "answerText": "Kompromis, karena kedua pihak membuat konsesi untuk memperoleh kesepakatan yang cukup dapat diterima dalam waktu terbatas.",
    "explanation": "Kompromi ditandai konsesi dari kedua pihak untuk memperoleh titik tengah. Kolaborasi lebih dalam karena berupaya mengintegrasikan kepentingan menjadi solusi bersama."
  },
  {
    "id": "KOMDAS-UAS-HOTS-041",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan kelompok",
    "subtopic": "Konformitas dan keselamatan",
    "sourceTM": "TM 13",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Dalam kelompok edukasi diabetes, hampir seluruh peserta menyatakan tidak perlu memeriksa kaki setiap hari. Seorang peserta sebenarnya pernah mengalami luka, tetapi mengurungkan pendapat karena tidak ingin berbeda dari kelompok. Fenomena yang paling tepat adalah ....",
    "options": [
      "Polarisasi, yaitu kecenderungan pendapat kelompok bergerak menjadi lebih ekstrem setelah interaksi memperkuat posisi awal.",
      "Konformitas, yaitu perubahan sikap atau perilaku individu karena tekanan norma dan pendapat kelompok pada situasi ini.",
      "Kohesi kelompok, yaitu keterikatan antaranggota yang mendorong mereka menjaga hubungan dan tujuan bersama pada situasi ini.",
      "Kepemimpinan demokratis, yaitu proses pengambilan keputusan yang memberi kesempatan setara kepada seluruh anggota kelompok.",
      "Fasilitas sosial, yaitu peningkatan kelancaran pekerjaan individu karena kehadiran orang lain dalam kegiatan kelompok."
    ],
    "correct": 1,
    "answerText": "Konformitas, yaitu perubahan sikap atau perilaku individu karena tekanan norma dan pendapat kelompok pada situasi ini.",
    "explanation": "TM 13 mendefinisikan konformitas sebagai perubahan perilaku atau kepercayaan untuk mengikuti norma akibat tekanan kelompok. Peserta menahan pendapat pribadi agar sesuai dengan mayoritas."
  },
  {
    "id": "KOMDAS-UAS-HOTS-042",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan kelompok",
    "subtopic": "Polarisasi kelompok",
    "sourceTM": "TM 13",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Dalam kelompok diskusi, peserta awalnya mendukung pembatasan konsumsi gula secara wajar. Setelah saling menguatkan pengalaman, kelompok menyimpulkan bahwa semua sumber karbohidrat harus dihindari sepenuhnya, jauh lebih ekstrem daripada sikap awal peserta. Fenomena tersebut adalah ....",
    "options": [
      "Akomodasi, karena anggota mengurangi tuntutan pribadi untuk menjaga kesepakatan dengan pihak lain pada situasi ini.",
      "Kohesi, karena anggota merasa terikat secara emosional dan mempertahankan hubungan baik dengan kelompoknya.",
      "Konformitas, karena anggota mengubah perilaku pribadi agar sesuai dengan norma yang dianggap berlaku di kelompok.",
      "Fasilitas sosial, karena kehadiran anggota lain meningkatkan kelancaran individu dalam melaksanakan kegiatan kelompok.",
      "Polarisasi, karena interaksi kelompok memperkuat kecenderungan posisi awal hingga keputusan menjadi lebih ekstrem."
    ],
    "correct": 4,
    "answerText": "Polarisasi, karena interaksi kelompok memperkuat kecenderungan posisi awal hingga keputusan menjadi lebih ekstrem.",
    "explanation": "Polarisasi dalam TM 13 adalah pergeseran ke posisi yang lebih ekstrem karena diskusi dan penguatan pendapat. Konformitas lebih menekankan penyesuaian terhadap norma kelompok."
  },
  {
    "id": "KOMDAS-UAS-HOTS-043",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan kelompok",
    "subtopic": "Fasilitasi partisipasi kelompok",
    "sourceTM": "TM 13",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Dalam diskusi rencana kegiatan kelompok, anggota telah sepakat bahwa kehadiran peserta menurun. Sebelum memilih solusi, fasilitator ingin menjaga proses pemecahan masalah tetap sistematis. Langkah berikutnya setelah masalah dikenali dan dijelaskan adalah ....",
    "options": [
      "Membagi tugas pelaksanaan sebelum kelompok menghasilkan serta menilai beberapa gagasan penyelesaian.",
      "Membuat keputusan akhir terlebih dahulu agar pembahasan tidak melebar ke berbagai kemungkinan solusi.",
      "Melaksanakan satu usulan secara langsung sebelum membandingkannya dengan kebutuhan dan sumber daya kelompok.",
      "Memilih gagasan yang dinilai paling bermanfaat sebelum meminta anggota mengusulkan alternatif penyelesaian.",
      "Menumbuhkan beberapa gagasan penyelesaian dari anggota sebelum menilai manfaat dan kelayakan tiap usulan."
    ],
    "correct": 4,
    "answerText": "Menumbuhkan beberapa gagasan penyelesaian dari anggota sebelum menilai manfaat dan kelayakan tiap usulan.",
    "explanation": "Urutan pemecahan masalah dalam TM 13 adalah mengenali dan menjelaskan masalah, menumbuhkan gagasan, memilih gagasan yang paling bermanfaat, lalu membuat keputusan. Karena masalah telah dikenali dan dijelaskan, langkah berikutnya adalah menghasilkan beberapa alternatif sebelum memilih."
  },
  {
    "id": "KOMDAS-UAS-HOTS-044",
    "topic": "Komunikasi interpersonal efektif dalam hubungan antarperawat",
    "subtopic": "Asertif dibandingkan agresif dan pasif",
    "sourceTM": "TM 14",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang perawat merasa pembagian pasien pada shiftnya melebihi kemampuan tim sehingga pemantauan berisiko terlambat. Ia menyampaikan data beban kerja, menjelaskan dampaknya, dan meminta penyesuaian tanpa menyalahkan rekan. Gaya komunikasi yang ditunjukkan adalah ....",
    "options": [
      "Agresif, karena perawat menuduh koordinator sengaja membebani tim dan menuntut perubahan dengan nada menyalahkan pada situasi ini.",
      "Pasif, karena perawat menerima pembagian pasien tanpa menyampaikan risiko pemantauan yang dapat terlambat pada situasi ini.",
      "Pasif-agresif, karena perawat mengeluhkan pembagian pasien kepada rekan lain tetapi tidak menyampaikan masalah kepada koordinator.",
      "Asertif, karena perawat menyampaikan pendapat dan kebutuhan secara jelas sambil tetap menghargai pihak lain pada situasi ini.",
      "Akomodatif, karena perawat menawarkan mengambil pasien tambahan demi menjaga hubungan meskipun beban tim sudah berlebih."
    ],
    "correct": 3,
    "answerText": "Asertif, karena perawat menyampaikan pendapat dan kebutuhan secara jelas sambil tetap menghargai pihak lain pada situasi ini.",
    "explanation": "TM 14 membedakan pasif, agresif, pasif-agresif, dan asertif. Asertif berarti jelas dan jujur, tetap menghargai pihak lain, serta berorientasi pada keselamatan."
  },
  {
    "id": "KOMDAS-UAS-HOTS-045",
    "topic": "Komunikasi interpersonal efektif dalam hubungan antarperawat",
    "subtopic": "Skrip DESC",
    "sourceTM": "TM 14",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang perawat sering menerima laporan pasien yang terlambat dari rekan satu shift. Ia ingin menyampaikan keberatan secara terstruktur tanpa menyerang pribadi rekannya. Urutan komunikasi yang paling sesuai dengan skrip DESC adalah ....",
    "options": [
      "Menyatakan perasaan terlebih dahulu, meminta rekan mengubah kebiasaan, menilai dampak, lalu mengulang kejadian yang pernah terjadi.",
      "Menggambarkan perilaku secara objektif, menyatakan perasaan, menyebut perubahan spesifik, lalu menjelaskan konsekuensi yang diharapkan.",
      "Menjelaskan akibat yang mungkin muncul, menyampaikan tuntutan, menyebut perasaan, lalu membandingkan perilaku dengan standar tim.",
      "Menentukan kesalahan rekan, menyampaikan kritik, meminta pengakuan, lalu menjelaskan akibat apabila kesalahan kembali dilakukan.",
      "Mengumpulkan bukti kejadian, meminta atasan menegur rekan, menyampaikan perasaan, lalu menetapkan sanksi yang diperlukan."
    ],
    "correct": 1,
    "answerText": "Menggambarkan perilaku secara objektif, menyatakan perasaan, menyebut perubahan spesifik, lalu menjelaskan konsekuensi yang diharapkan.",
    "explanation": "DESC terdiri dari Describe, Express, Specify, Consequences: gambarkan perilaku, ungkapkan perasaan, sebutkan perubahan spesifik, dan jelaskan konsekuensi yang diharapkan. Urutan ini menjaga umpan balik tetap objektif dan konstruktif."
  },
  {
    "id": "KOMDAS-UAS-HOTS-046",
    "topic": "Komunikasi interpersonal efektif dalam hubungan antarperawat",
    "subtopic": "Two-Challenge Rule",
    "sourceTM": "TM 14",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang perawat dua kali mengingatkan bahwa identitas pada gelang pasien tidak sesuai dengan formulir produk darah. Petugas senior tetap meminta prosedur dilanjutkan dan tindakan segera dimulai. Langkah berikutnya yang paling sesuai dengan Two-Challenge Rule adalah ....",
    "options": [
      "Mengulang kekhawatiran dengan kalimat yang lebih halus sampai rekan merasa nyaman untuk mempertimbangkan informasi tersebut.",
      "Menghentikan komunikasi dan mencatat ketidaksesuaian setelah tindakan dilakukan agar evaluasi dapat dilakukan oleh atasan.",
      "Menggunakan skrip DESC untuk membahas hubungan kerja terlebih dahulu sebelum memutuskan apakah tindakan perlu ditunda.",
      "Meminta anggota tim lain menyampaikan pendapat yang sama tanpa memberi tahu pihak yang bertanggung jawab terhadap tindakan.",
      "Meningkatkan eskalasi melalui jalur keselamatan atau rantai komando karena dua penyampaian kekhawatiran belum memperoleh respons."
    ],
    "correct": 4,
    "answerText": "Meningkatkan eskalasi melalui jalur keselamatan atau rantai komando karena dua penyampaian kekhawatiran belum memperoleh respons.",
    "explanation": "Slide TM 14 menyebut Two-Challenge Rule digunakan ketika kekhawatiran minimal dua kali belum direspons. Bila keselamatan tetap terancam, masalah perlu dieskalasi melalui jalur yang berlaku."
  },
  {
    "id": "KOMDAS-UAS-HOTS-047",
    "topic": "Komunikasi interpersonal efektif dalam hubungan antarperawat",
    "subtopic": "CUS",
    "sourceTM": "TM 14",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Saat menyiapkan tindakan, seorang perawat melihat kondisi yang menurutnya dapat membahayakan pasien. Ia menyampaikan, “Saya khawatir dengan kondisi ini; saya tidak nyaman melanjutkan; ini merupakan masalah keselamatan pasien.” Pola komunikasi yang digunakan adalah ....",
    "options": [
      "I-PASS, karena perawat merangkum tingkat kegawatan, ringkasan pasien, tindakan, antisipasi, serta sintesis penerima.",
      "CUS, karena perawat secara bertahap menandai kekhawatiran, ketidaknyamanan, dan isu keselamatan secara eksplisit.",
      "DESC, karena perawat menggambarkan perilaku, mengungkapkan perasaan, menentukan perubahan, dan menjelaskan konsekuensinya.",
      "Read-back, karena perawat mengulangi instruksi yang diterima untuk memastikan pesan telah dicatat dengan benar.",
      "SBAR, karena perawat menyampaikan situasi, latar belakang, penilaian, dan rekomendasi kepada anggota tim lain."
    ],
    "correct": 1,
    "answerText": "CUS, karena perawat secara bertahap menandai kekhawatiran, ketidaknyamanan, dan isu keselamatan secara eksplisit.",
    "explanation": "CUS terdiri dari Concerned, Uncomfortable, dan Safety issue. Fungsinya menandai eskalasi kekhawatiran keselamatan, bukan format handover atau umpan balik DESC."
  },
  {
    "id": "KOMDAS-UAS-HOTS-048",
    "topic": "Komunikasi interpersonal efektif dalam hubungan antarperawat",
    "subtopic": "Closed-loop communication",
    "sourceTM": "TM 14",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Perawat A memberikan instruksi lisan, “Berikan insulin enam unit sesuai instruksi yang telah diverifikasi.” Perawat B mengulangi, “Insulin enam unit, benar?” Perawat A menjawab, “Benar.” Mekanisme komunikasi tersebut paling tepat disebut ....",
    "options": [
      "DESC, karena kedua perawat menyampaikan pesan secara jelas dan menyepakati konsekuensi dari tindakan yang akan dilakukan.",
      "CUS, karena pengirim dan penerima sama-sama menandai kekhawatiran untuk mencegah terjadinya masalah keselamatan pasien.",
      "Terbentuk komunikasi tertutup karena penerima mengulang instruksi dan pengirim mengonfirmasi bahwa pengulangan tersebut tepat.",
      "I-PASS, karena penerima menyintesis informasi klinis dan mengulang seluruh rencana tindakan sebelum pergantian shift.",
      "Two-Challenge Rule, karena penerima meminta penegasan ulang sebelum mengikuti instruksi yang berasal dari rekan kerja."
    ],
    "correct": 2,
    "answerText": "Terbentuk komunikasi tertutup karena penerima mengulang instruksi dan pengirim mengonfirmasi bahwa pengulangan tersebut tepat.",
    "explanation": "Closed-loop pada TM 14 melibatkan pengirim, penerima yang mengulangi pesan, lalu pengirim mengonfirmasi. Mekanisme ini memastikan instruksi diterima sebagaimana dimaksud."
  },
  {
    "id": "KOMDAS-UAS-HOTS-049",
    "topic": "Komunikasi interpersonal efektif dalam hubungan antarperawat",
    "subtopic": "Perilaku disruptif dan kekerasan horizontal",
    "sourceTM": "TM 14",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Perawat baru berulang kali dipermalukan di depan tim, informasi penting tidak diberikan kepadanya, dan pertanyaannya ditanggapi dengan sarkasme. Ia mulai takut bertanya saat menerima handover. Respons institusi yang paling sesuai dengan materi TM 14 adalah ....",
    "options": [
      "Menerapkan kebijakan tanpa toleransi terhadap perilaku disruptif, menyediakan jalur pelaporan jelas, dan membangun budaya adil serta aman secara psikologis.",
      "Menyelesaikan persoalan melalui percakapan informal saja agar hubungan antarperawat tidak terganggu oleh proses pelaporan institusi pada situasi ini.",
      "Meminta perawat baru menyesuaikan diri dengan budaya unit karena tekanan kerja dapat memengaruhi cara senior menyampaikan informasi pada situasi ini.",
      "Mewajibkan perawat baru mengikuti senior terlebih dahulu agar komunikasi menjadi lebih lancar setelah hubungan kerja terbentuk pada situasi ini.",
      "Memindahkan perawat baru dari unit tersebut karena perubahan lingkungan kerja lebih cepat dilakukan daripada mengubah perilaku tim pada situasi ini."
    ],
    "correct": 0,
    "answerText": "Menerapkan kebijakan tanpa toleransi terhadap perilaku disruptif, menyediakan jalur pelaporan jelas, dan membangun budaya adil serta aman secara psikologis.",
    "explanation": "TM 14 mengidentifikasi perilaku disruptif seperti merendahkan, mengabaikan, bergosip, sarkasme, dan menolak membantu. Respons institusi yang dicantumkan adalah kebijakan tanpa toleransi, jalur pelaporan jelas, serta budaya adil."
  },
  {
    "id": "KOMDAS-UAS-HOTS-050",
    "topic": "Komunikasi interpersonal efektif dalam hubungan antarperawat",
    "subtopic": "Handover dan risiko kehilangan informasi",
    "sourceTM": "TM 14",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Pada akhir handover, perawat pengirim telah menyebutkan identitas pasien, kondisi terkini, riwayat relevan, dan rekomendasi. Namun penerima tidak diminta merangkum kembali atau menyampaikan pertanyaan. Unsur kualitas handover yang paling belum dipastikan adalah ....",
    "options": [
      "Menurunnya literasi kesehatan pasien karena serah terima antarperawat tidak menggunakan media edukasi yang mudah dipahami pasien pada situasi ini.",
      "Penurunan kohesi kelompok karena perawat penerima tidak terlibat dalam penyusunan keputusan bersama selama pergantian shift pada situasi ini.",
      "Meningkatnya konflik interpersonal karena gaya komunikasi pengirim dan penerima belum mencapai kesepakatan mengenai pembagian tugas.",
      "Berkurangnya privasi pasien karena komunikasi dilakukan melalui telepon meskipun tidak ada informasi identitas yang disampaikan pada situasi ini.",
      "Pemahaman penerima belum terverifikasi karena belum ada kesempatan bertanya, klarifikasi, atau sintesis kembali terhadap informasi yang diserahkan."
    ],
    "correct": 4,
    "answerText": "Pemahaman penerima belum terverifikasi karena belum ada kesempatan bertanya, klarifikasi, atau sintesis kembali terhadap informasi yang diserahkan.",
    "explanation": "TM 14 menyebut handover sebagai titik rawan kehilangan informasi, terutama saat pergantian shift, transfer unit, interupsi, dan tekanan waktu. Handover harus standar, interaktif, dan memungkinkan pertanyaan."
  },
  {
    "id": "KOMDAS-UAS-HOTS-051",
    "topic": "Komunikasi interpersonal efektif dalam hubungan antarperawat",
    "subtopic": "Keterampilan umpan balik konstruktif",
    "sourceTM": "TM 14",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang perawat senior menilai dokumentasi junior kurang jelas. Ia berkata, “Catatan tentang respons pasien setelah intervensi belum menunjukkan perubahan yang spesifik. Mari kita lengkapi data waktunya dan respons yang teramati.” Ciri komunikasi efektif yang paling menonjol adalah ....",
    "options": [
      "Kesetaraan, karena senior tidak menggunakan perbedaan pengalaman ketika menyampaikan evaluasi kepada anggota tim pada situasi ini.",
      "Empati, karena senior mengakui perasaan junior dan berusaha memahami alasan dokumentasi belum lengkap pada situasi ini.",
      "Umpan balik konstruktif, karena masukan berfokus pada perilaku atau hasil kerja spesifik dan menyebut perbaikan yang dapat dilakukan.",
      "Kepercayaan, karena senior memberikan tanggung jawab kepada junior untuk memperbaiki catatan tanpa melakukan pengawasan.",
      "Keterbukaan, karena senior menerima kritik dan masukan dari junior mengenai standar dokumentasi di unit pelayanan pada situasi ini."
    ],
    "correct": 2,
    "answerText": "Umpan balik konstruktif, karena masukan berfokus pada perilaku atau hasil kerja spesifik dan menyebut perbaikan yang dapat dilakukan.",
    "explanation": "Slide komponen komunikasi efektif antarperawat menekankan umpan balik yang spesifik, tepat waktu, berfokus pada perilaku, bukan pribadi, dan disertai solusi."
  },
  {
    "id": "KOMDAS-UAS-HOTS-052",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan tenaga kesehatan lain",
    "subtopic": "SBAR — Situation dan Background",
    "sourceTM": "TM 14",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang perawat menghubungi dokter karena pasien mengalami sesak dengan frekuensi napas meningkat. Setelah menyebut identitas pasien, perawat mengatakan, “Pasien dirawat karena PPOK sejak dua hari lalu dan memiliki riwayat hipertensi.” Bagian SBAR yang sedang disampaikan adalah ....",
    "options": [
      "Recommendation, karena perawat sedang meminta dokter melakukan tindakan tertentu untuk mengatasi masalah pasien.",
      "Situation, karena perawat sedang menyampaikan masalah akut yang menjadi alasan utama komunikasi dengan dokter.",
      "Assessment, karena perawat sedang menginterpretasikan temuan klinis dan menentukan tingkat perubahan kondisi pasien.",
      "Background, karena perawat menyampaikan riwayat dan informasi relevan yang melatarbelakangi kondisi pasien saat ini.",
      "Read-back, karena perawat sedang memastikan dokter menerima informasi yang disampaikan melalui telepon."
    ],
    "correct": 3,
    "answerText": "Background, karena perawat menyampaikan riwayat dan informasi relevan yang melatarbelakangi kondisi pasien saat ini.",
    "explanation": "SBAR pada TM 9 dan TM 14 membedakan Situation sebagai masalah terkini, Background sebagai riwayat relevan, Assessment sebagai penilaian perawat, dan Recommendation sebagai usulan atau permintaan."
  },
  {
    "id": "KOMDAS-UAS-HOTS-053",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan tenaga kesehatan lain",
    "subtopic": "SBAR — Assessment dan Recommendation",
    "sourceTM": "TM 14",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Ketika melaporkan penurunan kondisi pasien kepada dokter, perawat menyampaikan, “Saturasi oksigen turun menjadi 88%, pasien tampak gelisah, dan suara napas terdengar melemah.” Setelah itu ia berkata, “Mohon evaluasi pasien sekarang dan pertimbangkan penyesuaian terapi oksigen.” Urutan komponen yang disampaikan adalah ....",
    "options": [
      "Assessment kemudian Background, karena temuan objektif merupakan konteks yang menjelaskan riwayat perawatan pasien.",
      "Recommendation kemudian Assessment, karena permintaan evaluasi menjadi inti laporan sebelum perawat menyebutkan data pendukung.",
      "Assessment kemudian Recommendation, karena perawat menyampaikan hasil penilaian sebelum mengajukan tindakan yang diharapkan.",
      "Background kemudian Situation, karena perawat menyebut riwayat klinis sebelum menjelaskan kondisi yang sedang berlangsung.",
      "Situation kemudian Background, karena penurunan saturasi menjadi masalah utama dan terapi oksigen merupakan riwayat tindakan."
    ],
    "correct": 2,
    "answerText": "Assessment kemudian Recommendation, karena perawat menyampaikan hasil penilaian sebelum mengajukan tindakan yang diharapkan.",
    "explanation": "Dalam SBAR, data dan penilaian kondisi pasien masuk Assessment, sedangkan permintaan atau usulan tindakan masuk Recommendation. Urutan kasus mengikuti A lalu R."
  },
  {
    "id": "KOMDAS-UAS-HOTS-054",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan tenaga kesehatan lain",
    "subtopic": "I-SBAR-R dan read-back",
    "sourceTM": "TM 14",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Pada serah terima melalui telepon, perawat menyebutkan nama dan perannya, identitas pasien, situasi, latar belakang, penilaian, serta rekomendasi. Setelah menerima instruksi, perawat mengulang informasi penting untuk dikonfirmasi. Format yang paling sesuai adalah ....",
    "options": [
      "I-PASS, karena format ini terdiri dari identifikasi, situasi, latar belakang, penilaian, rekomendasi, dan konfirmasi penerima.",
      "CUS, karena format ini mengharuskan penerima mengulangi kekhawatiran sebelum menyampaikan rekomendasi klinis kepada dokter.",
      "DESC, karena format ini menyusun informasi menjadi deskripsi, ekspresi, permintaan spesifik, dan konsekuensi tindakan.",
      "SBAR, karena seluruh komponennya sudah mencakup identitas pengirim dan konfirmasi ulang instruksi melalui telepon.",
      "I-SBAR-R, karena format ini menambahkan identifikasi di awal dan read-back untuk mengonfirmasi pesan yang diterima."
    ],
    "correct": 4,
    "answerText": "I-SBAR-R, karena format ini menambahkan identifikasi di awal dan read-back untuk mengonfirmasi pesan yang diterima.",
    "explanation": "Slide TM 14 membandingkan SBAR, I-SBARR, dan I-PASS. I-SBAR-R menambahkan Identify pada awal, diikuti SBAR dan read-back sebagai konfirmasi."
  },
  {
    "id": "KOMDAS-UAS-HOTS-055",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan tenaga kesehatan lain",
    "subtopic": "I-PASS — synthesis by receiver",
    "sourceTM": "TM 14",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Dalam serah terima antarunit, perawat penerima merangkum kembali tingkat kegawatan, ringkasan pasien, daftar tindakan, serta situasi yang perlu diantisipasi. Ia kemudian meminta klarifikasi terhadap bagian yang belum jelas. Unsur I-PASS yang paling menonjol adalah ....",
    "options": [
      "Patient summary, karena penerima sedang merangkum riwayat dan kondisi pasien sebagai bagian utama serah terima pada situasi ini.",
      "Synthesis by receiver, karena penerima menggabungkan informasi yang diterima dan mengonfirmasi pemahamannya kepada pengirim.",
      "Action list, karena penerima sedang mengidentifikasi tindakan yang harus dilaksanakan oleh petugas pada shift berikutnya.",
      "Situation awareness and contingency, karena penerima sedang mengenali kemungkinan perubahan kondisi serta rencana bila hal itu terjadi.",
      "Illness severity, karena penerima sedang menentukan tingkat kegawatan pasien sebelum informasi klinis lainnya disampaikan."
    ],
    "correct": 1,
    "answerText": "Synthesis by receiver, karena penerima menggabungkan informasi yang diterima dan mengonfirmasi pemahamannya kepada pengirim.",
    "explanation": "I-PASS memiliki lima komponen: Illness severity, Patient summary, Action list, Situation awareness and contingency, dan Synthesis by receiver. Mengulang serta mengklarifikasi informasi merupakan sintesis penerima."
  },
  {
    "id": "KOMDAS-UAS-HOTS-056",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan tenaga kesehatan lain",
    "subtopic": "Memilih format komunikasi terstruktur",
    "sourceTM": "TM 14",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Seorang perawat harus melakukan serah terima rutin antarshift yang membutuhkan ringkasan kondisi, tindakan yang harus dilakukan, antisipasi perubahan, serta kesempatan bagi penerima untuk merangkum kembali. Format yang paling sesuai berdasarkan penekanan materi adalah ....",
    "options": [
      "DESC, karena format ini membantu anggota tim menyampaikan umpan balik dan keberatan secara objektif kepada rekan kerja.",
      "CUS, karena format ini menyediakan urutan komunikasi ketika anggota tim perlu meningkatkan kekhawatiran terhadap keselamatan pasien.",
      "I-PASS, karena komponennya secara eksplisit memuat tingkat kegawatan, ringkasan, daftar tindakan, antisipasi, dan sintesis penerima.",
      "SBAR, karena format ini menyusun situasi, latar belakang, penilaian, dan rekomendasi secara ringkas untuk eskalasi klinis.",
      "I-SBAR-R, karena format ini menambahkan identifikasi dan read-back pada laporan situasi, latar belakang, penilaian, serta rekomendasi."
    ],
    "correct": 2,
    "answerText": "I-PASS, karena komponennya secara eksplisit memuat tingkat kegawatan, ringkasan, daftar tindakan, antisipasi, dan sintesis penerima.",
    "explanation": "Slide perbandingan TM 14 mengaitkan I-PASS dengan handover antarshift/unit yang memuat illness severity, patient summary, action list, situation awareness/contingency, dan synthesis by receiver."
  },
  {
    "id": "KOMDAS-UAS-HOTS-057",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan tenaga kesehatan lain",
    "subtopic": "Eskalasi kekhawatiran kepada profesi lain",
    "sourceTM": "TM 14",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Perawat melaporkan perubahan kondisi pasien kepada dokter, tetapi respons yang diterima hanya “nanti saya lihat” tanpa kepastian. Kondisi pasien semakin memburuk dan kekhawatiran awal belum terjawab. Tindakan komunikasi yang paling tepat adalah ....",
    "options": [
      "Mengulangi kekhawatiran secara tegas dan spesifik, menyebut risiko keselamatan, lalu melakukan eskalasi melalui jalur yang berlaku.",
      "Menunggu dokter datang karena kewenangan menentukan tindakan klinis berada pada dokter yang menerima laporan dari perawat.",
      "Mencatat respons dokter dan menunggu pergantian shift agar tenaga kesehatan berikutnya dapat mengevaluasi perubahan kondisi.",
      "Mengirim ulang laporan yang sama melalui pesan tertulis tanpa mengubah tingkat urgensi atau meminta konfirmasi penerimaan.",
      "Meminta keluarga menghubungi dokter secara langsung karena keterlibatan keluarga dapat mempercepat penerimaan informasi klinis."
    ],
    "correct": 0,
    "answerText": "Mengulangi kekhawatiran secara tegas dan spesifik, menyebut risiko keselamatan, lalu melakukan eskalasi melalui jalur yang berlaku.",
    "explanation": "TM 14 menekankan CUS dan Two-Challenge Rule untuk menyampaikan kekhawatiran keselamatan serta eskalasi bila tidak ditanggapi. Hierarki tidak boleh menghalangi komunikasi keselamatan."
  },
  {
    "id": "KOMDAS-UAS-HOTS-058",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan tenaga kesehatan lain",
    "subtopic": "Kolaborasi antarprofesi dan kesetaraan",
    "sourceTM": "TM 14",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Dalam diskusi rencana pulang, perawat, dokter, dan ahli gizi memiliki pandangan berbeda. Perawat menyampaikan data kebutuhan pasien, mendengarkan pertimbangan profesi lain, lalu menyepakati pembagian tindak lanjut yang jelas. Prinsip komunikasi yang paling sesuai adalah ....",
    "options": [
      "Konformitas, karena anggota tim perlu menyesuaikan pendapat dengan keputusan mayoritas agar koordinasi pelayanan tidak terganggu.",
      "Penghindaran, karena perbedaan pendapat antarprofesi sebaiknya disimpan agar hubungan kerja tetap berlangsung secara harmonis.",
      "Kompetisi, karena setiap profesi perlu mempertahankan lingkup kewenangannya sebelum menyepakati pembagian tindak lanjut.",
      "Kolaborasi dan kesetaraan, karena kontribusi tiap profesi dihargai serta keputusan diarahkan pada tujuan dan keselamatan pasien.",
      "Akomodasi, karena perawat perlu mengikuti keputusan profesi dengan kewenangan klinis tertinggi agar rencana cepat disepakati."
    ],
    "correct": 3,
    "answerText": "Kolaborasi dan kesetaraan, karena kontribusi tiap profesi dihargai serta keputusan diarahkan pada tujuan dan keselamatan pasien.",
    "explanation": "TM 14 menekankan kesetaraan, kolaborasi, kepercayaan, keterbukaan, dan fokus pada tujuan tim serta keselamatan pasien. Perbedaan profesi tidak boleh menghilangkan kontribusi anggota lain."
  },
  {
    "id": "KOMDAS-UAS-HOTS-059",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan tenaga kesehatan lain",
    "subtopic": "Bahasa standar dan singkatan",
    "sourceTM": "TM 14",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Saat serah terima kepada tenaga kesehatan lain, perawat menggunakan singkatan lokal yang tidak dikenal oleh penerima. Penerima mengangguk, tetapi kemudian menjalankan tindakan yang berbeda dari maksud pengirim. Perbaikan paling tepat adalah ....",
    "options": [
      "Mempertahankan singkatan yang biasa digunakan unit pengirim, kemudian meminta penerima menyesuaikan diri dengan kebiasaan dokumentasi.",
      "Mengganti seluruh komunikasi lisan dengan catatan tertulis karena dokumentasi mengurangi perbedaan penafsiran antarprofesi.",
      "Meminta penerima menanyakan arti singkatan setelah serah terima selesai agar proses perpindahan informasi tidak terganggu.",
      "Menggunakan istilah dan singkatan baku, menyampaikan informasi secara spesifik, lalu meminta penerima mengonfirmasi pemahamannya.",
      "Mengurangi informasi serah terima pada bagian paling penting agar penerima tidak terbebani istilah teknis yang belum dikenal."
    ],
    "correct": 3,
    "answerText": "Menggunakan istilah dan singkatan baku, menyampaikan informasi secara spesifik, lalu meminta penerima mengonfirmasi pemahamannya.",
    "explanation": "TM 14 mencantumkan singkatan tidak baku dan istilah ambigu sebagai hambatan. Komunikasi terstruktur menuntut istilah jelas, konfirmasi, dan penerima diberi kesempatan bertanya."
  },
  {
    "id": "KOMDAS-UAS-HOTS-060",
    "topic": "Komunikasi efektif dalam hubungan interpersonal dengan tenaga kesehatan lain",
    "subtopic": "Akuntabilitas dan tindak lanjut lintas profesi",
    "sourceTM": "TM 14",
    "difficulty": "HOTS",
    "type": "studi_kasus",
    "question": "Setelah konferensi kasus, setiap profesi menyetujui rencana tindak lanjut. Namun, tidak ada pihak yang memastikan siapa melakukan tindakan tertentu dan kapan hasilnya dilaporkan. Kelemahan utama komunikasi tim tersebut adalah ....",
    "options": [
      "Rekomendasi dan pembagian tanggung jawab belum dinyatakan secara spesifik sehingga kesinambungan tindak lanjut tidak terjamin.",
      "Hubungan interpersonal belum cukup dekat sehingga anggota tim belum memiliki kepercayaan untuk menyampaikan pendapat dalam rapat.",
      "Komunikasi nonverbal belum digunakan secara optimal sehingga penerima tidak dapat memahami pesan yang disampaikan secara lisan.",
      "Keputusan tim terlalu demokratis karena setiap profesi diberi kesempatan menyampaikan pendapat sebelum rencana ditentukan.",
      "Informasi latar belakang belum lengkap karena riwayat kesehatan pasien seharusnya disampaikan setelah pembagian tugas selesai."
    ],
    "correct": 0,
    "answerText": "Rekomendasi dan pembagian tanggung jawab belum dinyatakan secara spesifik sehingga kesinambungan tindak lanjut tidak terjamin.",
    "explanation": "Komunikasi profesional perlu akuntabilitas dan tindak lanjut yang jelas. Dalam format terstruktur, rekomendasi/action list harus menyebut tindakan, penanggung jawab, dan waktu agar tidak terjadi kehilangan informasi."
  }
];

export const komdasUASQuestions = questions;
export const questionCount = questions.length;
export const answerKeyDistribution = questions.reduce((acc, q) => {
  const letter = String.fromCharCode(65 + q.correct);
  acc[letter] = (acc[letter] || 0) + 1;
  return acc;
}, { A: 0, B: 0, C: 0, D: 0, E: 0 });

export default questions;
