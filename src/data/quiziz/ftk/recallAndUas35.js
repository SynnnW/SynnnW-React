// src/data/quiziz/ftk/recallAndUas35.js
// 1) Bacaan Mengingat Sebelum Ujian FTK (7 Materi UAS: BAB 8–14 / TM 9–15) — ringkas, sederhana per tokoh.
// 2) Paket 35 Soal UAS Sulit (HOTS C4–C5) FTK — 5 soal × 7 materi dengan panjang opsi A–E seimbang
//    serta label materi/tokoh eksplisit di setiap soal.

export const FTK_QUICK_RECALL = {
  "subject": "Falsafah & Teori Keperawatan (FTK)",
  "subtitle": "Bacaan cepat 5 menit sebelum masuk ruang UAS — 7 materi inti BAB 8–14 (TM 9–15).",
  "items": [
    {
      "id": "bab08",
      "code": "BAB 8 · TM 9",
      "title": "Dorothea E. Orem",
      "theory": "Self-Care Deficit Nursing Theory (SCDNT)",
      "portrait": "/assets/ftk-tokoh/orem.png",
      "oneLiner": "Perawat masuk saat kemampuan merawat diri pasien (Self-Care Agency) kalah oleh kebutuhan rawat dirinya (Therapeutic Self-Care Demand).",
      "keyPoints": [
        "3 Sistem Keperawatan: Wholly Compensatory (pasien lumpuh/koma, perawat kerjakan 100%), Partly Compensatory (pasien dan perawat berbagi tugas), Supportive-Educative (pasien mampu bertindak, hanya butuh edukasi/dukungan keputusan).",
        "3 Kebutuhan Self-Care (Requisites): Universal (udara, air, makan, eliminasi, istirahat-aktivitas, interaksi-solitude, cegah bahaya), Developmental (tumbuh kembang, kehamilan, menopause, kehilangan), Health Deviation (kebutuhan baru akibat sakit/terapi/obat).",
        "5 Metode Bantuan Orem: bertindak untuk orang lain, membimbing, mendukung, menciptakan lingkungan kondusif, dan mengajarkan."
      ],
      "examTrap": "Jangan tertukar Partly Compensatory vs Supportive-Educative: jika pasien secara fisik masih bisa menyuntik insulin sendiri dan cuma butuh diajarkan cara + dosis, itu Supportive-Educative, bukan Partly Compensatory."
    },
    {
      "id": "bab09",
      "code": "BAB 9 · TM 10",
      "title": "Sister Callista Roy",
      "theory": "Roy Adaptation Model (RAM)",
      "portrait": "/assets/ftk-tokoh/roy.png",
      "oneLiner": "Manusia adalah sistem adaptif yang merespons 3 jenis stimulus lewat koping Regulator & Kognator, lalu tampak pada 4 mode adaptasi.",
      "keyPoints": [
        "3 Stimulus: Fokal (pemicu utama paling langsung saat ini, mis. nyeri luka operasi), Kontekstual (faktor lain yang terbukti memperberat/memperingan, mis. ruangan bising/dukungan keluarga), Residual (faktor latar belakang yang efeknya belum pasti terukur, mis. keyakinan masa lalu).",
        "2 Subsistem Koping: Regulator (otomatis/fisiologis: saraf, hormon, imun) vs Kognator (berpikir/emosi: persepsi, belajar, penilaian, regulasi emosi).",
        "4 Mode Adaptasi: Fisiologis (oksigen, nutrisi, cairan, proteksi), Konsep Diri (citra tubuh, harga diri), Fungsi Peran (peran primer/sekunder/tersier), dan Interdependensi (kasih sayang, hubungan orang terdekat)."
      ],
      "examTrap": "Cek selalu beda Kontekstual vs Residual: kalau pengaruhnya sudah jelas dan terkonfirmasi pada pasien saat ini = Kontekstual; kalau masih berupa dugaan latar belakang budaya/pengalaman lama yang belum dipastikan = Residual."
    },
    {
      "id": "bab10",
      "code": "BAB 10 · TM 11",
      "title": "Betty Neuman",
      "theory": "Neuman Systems Model & Garis Pertahanan",
      "portrait": "/assets/ftk-tokoh/neuman.png",
      "oneLiner": "Klien adalah inti energi yang dilindungi 3 lapisan garis pertahanan terhadap stresor; perawat menjaga stabilitas lewat pencegahan Primer, Sekunder, dan Tersier.",
      "keyPoints": [
        "3 Garis Pertahanan (dari luar ke dalam): Garis Pertahanan Fleksibel (tameng dinamis terluar, berubah cepat karena tidur/gizi), Garis Pertahanan Normal (kondisi sehat stabil harian), Garis Resistensi (benteng terakhir internal seperti sel imun sebelum inti rusak).",
        "3 Jenis Stresor: Intrapersonal (dari dalam diri: infeksi, cemas, nyeri), Interpersonal (hubungan dekat: konflik pasangan/keluarga), Ekstrapersonal (dari luar: PHK, biaya RS, bencana, kebijakan).",
        "3 Tingkat Pencegahan: Primer (sebelum stresor menembus garis normal, memperkuat tameng fleksibel), Sekunder (stresor sudah tembus & gejala muncul → terapi dini), Tersier (setelah stabil → rekonstitusi, rehabilitasi, cegah kambuh)."
      ],
      "examTrap": "Ingat urutan tameng Neuman: stresor menembus Fleksibel dulu → lalu Normal (gejala mulai muncul → Pencegahan Sekunder!) → baru mengancam Garis Resistensi. Jika belum ada gejala dan tujuannya menguatkan daya tahan = Primer."
    },
    {
      "id": "bab11",
      "code": "BAB 11 · TM 12",
      "title": "Katharine Kolcaba",
      "theory": "Comfort Theory · Taksonomi 12 Sel",
      "portrait": "/assets/ftk-tokoh/kolcaba.png",
      "oneLiner": "Kenyamanan holistik dipetakan lewat matriks 3 tipe kenyamanan (Relief, Ease, Transcendence) × 4 konteks (Fisik, Psikospiritual, Lingkungan, Sosiokultural).",
      "keyPoints": [
        "3 Tipe Kenyamanan: Relief (kebutuhan spesifik terpenuhi sehingga lega dari distres, mis. nyeri mereda), Ease (rasa tenang, tenteram, bebas cemas), Transcendence (pasien mampu melampaui keterbatasan atau penderitaannya).",
        "4 Konteks Kenyamanan: Fisik (sensasi tubuh, nyeri, mual), Psikospiritual (makna hidup, keyakinan, harga diri), Lingkungan (cahaya, suhu, kebisingan, privasi), Sosiokultural (keluarga, tradisi, dukungan sosial, biaya).",
        "Alur Kerangka Kolcaba: Intervensi kenyamanan → Peningkatan kenyamanan → Perilaku mencari kesehatan (Health-Seeking Behaviors: internal, eksternal, atau peaceful death) → Integritas institusi."
      ],
      "examTrap": "Jangan tertukar Relief vs Ease vs Transcendence: mengatasi keluhan akut yang sedang mengganggu (mis. beri analgesik/ganti balutan basah) = Relief; mencegah kecemasan agar tenang = Ease; pasien tetap berdaya/berjuang melampaui sakit kronisnya = Transcendence."
    },
    {
      "id": "bab12",
      "code": "BAB 12 · TM 13",
      "title": "Nola J. Pender",
      "theory": "Health Promotion Model (HPM)",
      "portrait": "/assets/ftk-tokoh/pender.png",
      "oneLiner": "Orang bergerak hidup sehat bukan karena ditakut-takuti penyakit, melainkan karena melihat manfaat nyata, yakin mampu (self-efficacy), dan punya dukungan.",
      "keyPoints": [
        "Beda Utama HPM vs Health Belief Model: HPM secara sadar TIDAK menggunakan ketakutan/ancaman penyakit (perceived threat) sebagai pendorong utama karena kurang efektif jangka panjang pada remaja/dewasa.",
        "Kognisi & Afek Spesifik Perilaku (paling bisa diintervensi perawat!): Perceived Benefits (manfaat yang dirasakan), Perceived Barriers (hambatan), Perceived Self-Efficacy (keyakinan mampu), Activity-Related Affect (rasa senang saat melakukannya), Pengaruh Interpersonal & Situasional.",
        "Langkah Menuju Aksi: Komitmen pada rencana aksi (Commitment to a Plan of Action) bisa gagal jika ada tuntutan mendesak (Competing Demands, kendali rendah) atau pilihan menggiurkan (Competing Preferences, kendali tinggi)."
      ],
      "examTrap": "Bedakan Competing Demands vs Competing Preferences: anak mendadak demam saat ibu mau olahraga = Competing Demand (kendali rendah); lebih memilih rebahan scroll HP daripada jogging = Competing Preference (kendali tinggi)."
    },
    {
      "id": "bab13",
      "code": "BAB 13 · TM 14",
      "title": "Hildegard E. Peplau",
      "theory": "Interpersonal Relations in Nursing",
      "portrait": "/assets/ftk-tokoh/peplau.png",
      "oneLiner": "Keperawatan adalah proses interpersonal terapeutik antara perawat dan klien yang tumbuh bersama melalui 4 fase relasi dan 6 peran perawat.",
      "keyPoints": [
        "4 Fase Berurutan: Orientasi (kenalan, bangun percaya, klarifikasi masalah awal) → Identifikasi (klien memilih orang yang bisa membantunya, mulai merasa berdaya/bergantung) → Eksploitasi (klien memanfaatkan penuh semua layanan & potensi untuk pulih) → Resolusi (kebutuhan terpenuhi, pemutusan ikatan terapeutik secara sehat menuju kemandirian).",
        "6 Peran Perawat Peplau: Stranger (menerima tanpa prasangka), Resource Person (beri info akurat), Teacher (mengajarkan keterampilan), Leader (memimpin kolaborasi demokratis), Surrogate (figur pengganti ayah/ibu/saudara sementara), Counselor (membantu klien memahami perasaan/pengalaman saat ini).",
        "4 Tingkat Kecemasan Peplau: Ringan (waspada tajam, bagus untuk belajar), Sedang (fokus menyempit, masih bisa diarahkan), Berat (fokus sangat sempit pada detail kecil, butuh arahan singkat), Panik (hilang kendali, tak mampu berpikir logis)."
      ],
      "examTrap": "Di fase Eksploitasi, klien sudah aktif memakai layanan RS & belajar mandiri (bukan baru kenalan!). Saat klien memproyeksikan perawat seperti ibunya sendiri dan perawat membantu membedakan peran, itu peran Surrogate."
    },
    {
      "id": "bab14",
      "code": "BAB 14 · TM 15",
      "title": "Konsep & Pendekatan Sistem",
      "theory": "General Systems Theory (von Bertalanffy)",
      "portrait": null,
      "oneLiner": "Klien, keluarga, dan rumah sakit adalah sistem terbuka yang saling terhubung: perubahan pada satu subsistem pasti memengaruhi keseluruhan sistem.",
      "keyPoints": [
        "Alur Sistem: Input (data, energi, sumber daya masuk) → Proses/Throughput (pengolahan: asuhan/tindakan) → Output (luaran kesehatan/perilaku) → Feedback (umpan balik negatif untuk menstabilkan, positif untuk mendorong perubahan).",
        "Sistem Terbuka vs Tertutup: Manusia & layanan keperawatan adalah sistem TERBUKA karena terus bertukar energi/materi/informasi dengan lingkungan.",
        "Istilah Kunci Sistem: Holisme (keseluruhan lebih bermakna dari sekadar jumlah bagian), Equifinality (tujuan akhir sama bisa dicapai dari jalur awal berbeda), Entropi (kecenderungan sistem menuju kekacauan/kematian bila tak ada energi baru), Negentropi (energi masuk yang menjaga keteraturan/kesehatan)."
      ],
      "examTrap": "Jangan tertukar Feedback Negatif vs Positif: Feedback NEGATIF justru bersifat menstabilkan/korektif (seperti termostat menurunkan demam kembali normal), sedangkan Feedback POSITIF memperkuat perubahan menuju arah baru."
    }
  ],
  "cheatTableHead": [
    "Kata Kunci di Kasus Soal",
    "Langsung Arahkan ke Tokoh / Materi",
    "Fokus Utama yang Diuji"
  ],
  "cheatTableRows": [
    [
      "Self-Care Agency, Defisit, Wholly/Partly/Supportive-Educative",
      "BAB 8 · Dorothea E. Orem",
      "Tingkat bantuan sesuai defisit rawat diri"
    ],
    [
      "Stimulus Fokal/Kontekstual/Residual, Regulator/Kognator, 4 Mode",
      "BAB 9 · Sister Callista Roy",
      "Klasifikasi stimulus & mode adaptasi"
    ],
    [
      "Garis Fleksibel/Normal/Resistensi, Stresor Intra/Inter/Ekstra",
      "BAB 10 · Betty Neuman",
      "Lapisan tembus stresor & level pencegahan"
    ],
    [
      "Relief, Ease, Transcendence × Fisik/Psikospiritual/Lingkungan/Sosial",
      "BAB 11 · Katharine Kolcaba",
      "Taksonomi kenyamanan 12 sel"
    ],
    [
      "Self-Efficacy, Perceived Benefits/Barriers, Competing Demands, tanpa takut",
      "BAB 12 · Nola J. Pender",
      "Motivasi promosi kesehatan positif"
    ],
    [
      "Orientasi–Identifikasi–Eksploitasi–Resolusi, Surrogate, Kecemasan",
      "BAB 13 · Hildegard E. Peplau",
      "Fase hubungan interpersonal & peran"
    ],
    [
      "Input–Throughput–Output–Feedback, Equifinality, Entropi, Negentropi",
      "BAB 14 · Pendekatan Sistem",
      "Dinamika sistem terbuka keperawatan"
    ]
  ]
};

export const ftkUas35Hard = [
  {
    "id": 1,
    "materiTag": "BAB 8 (TM 9) · Dorothea E. Orem",
    "materiSub": "Self-Care Deficit Nursing Theory",
    "text": "Seorang pasien pascastroke hemiparesis kanan mampu makan dengan tangan kiri bila makanan sudah dipotongkan, tetapi belum mampu memandikan tubuh bagian bawah dan mengenakan pakaian sendiri. Perawat memfasilitasi pemotongan lauk, membantu area tubuh yang tidak terjangkau, sambil melatih kemandirian tangan kirinya. Sistem keperawatan Orem yang paling tepat menggambarkan pembagian peran tersebut adalah...",
    "options": [
      "Partly Compensatory System karena perawat dan pasien berbagi peran pemenuhan kebutuhan",
      "Wholly Compensatory System karena pasien mengalami kelemahan motorik pascastroke",
      "Supportive-Educative System karena pasien hanya membutuhkan dorongan dan pengajaran",
      "Developmental Requisite System karena pasien sedang beradaptasi dengan fase hidup baru",
      "Universal Compensation System karena kebutuhan makan dan mandi bersifat fisiologis dasar"
    ],
    "correct": 0,
    "explanation": "Pada Partly Compensatory System, baik perawat maupun pasien sama-sama melakukan tindakan pemenuhan perawatan diri. Pasien mampu makan dengan tangan kiri sementara perawat mengompensasi bagian yang belum mampu ia lakukan."
  },
  {
    "id": 2,
    "materiTag": "BAB 8 (TM 9) · Dorothea E. Orem",
    "materiSub": "Self-Care Deficit Nursing Theory",
    "text": "Seorang ibu dengan diabetes melitus tipe 2 baru pulang dari rumah sakit. Kekuatan otot, penglihatan, dan kognisinya baik sehingga ia mampu menyuntik insulin sendiri, namun ia bingung menentukan rotasi lokasi suntikan dan cara menyesuaikan camilan saat olahraga. Perawat membuat jadwal latihan dan mendemonstrasikan rotasi area injeksi. Kategori sistem keperawatan Orem yang diterapkan adalah...",
    "options": [
      "Wholly Compensatory karena pemberian insulin berisiko tinggi menimbulkan hipoglikemia",
      "Partly Compensatory karena perawat harus menyuntikkan dosis pagi dan pasien dosis sore",
      "Dependent-Care Agency karena pengelolaan obat rutin wajib dialihkan sepenuhnya ke keluarga",
      "Supportive-Educative karena pasien mampu bertindak mandiri setelah mendapat bimbingan",
      "Health Deviation System karena diabetes melitus selalu membutuhkan bantuan fisik penuh"
    ],
    "correct": 3,
    "explanation": "Pasien memiliki kemampuan motorik dan kognitif penuh untuk melaksanakan tindakan, tetapi mengalami defisit pengetahuan/pengambilan keputusan. Dalam teori Orem, kondisi ini adalah ciri khas Supportive-Educative System."
  },
  {
    "id": 3,
    "materiTag": "BAB 8 (TM 9) · Dorothea E. Orem",
    "materiSub": "Self-Care Deficit Nursing Theory",
    "text": "Seorang pasien gagal ginjal kronis yang menjalani hemodialisis rutin harus membatasi asupan cairan harian, memantau berat badan interdialitik, serta mengenali tanda infeksi pada akses AV-shunt di lengannya. Dalam taksonomi Orem, rangkaian tuntutan perawatan diri yang muncul khusus akibat kondisi patologis dan terapi medis tersebut diklasifikasikan sebagai...",
    "options": [
      "Universal Self-Care Requisites",
      "Health Deviation Self-Care Requisites",
      "Developmental Self-Care Requisites",
      "Conditioning Basic Factor Requisites",
      "Supportive Agency Demand Requisites"
    ],
    "correct": 1,
    "explanation": "Health Deviation Self-Care Requisites muncul ketika seseorang mengalami sakit, cedera, atau menjalani diagnosis/terapi medis khusus (seperti pembatasan cairan hemodialisis dan perawatan akses AV-shunt)."
  },
  {
    "id": 4,
    "materiTag": "BAB 8 (TM 9) · Dorothea E. Orem",
    "materiSub": "Self-Care Deficit Nursing Theory",
    "text": "Seorang remaja putri usia 14 tahun yang sedang mengalami menarche sekaligus berduka karena ayahnya meninggal dunia tampak kesulitan menata rutinitas sekolah dan perawatan kebersihan menstruasinya. Ia tidak memiliki penyakit fisik kronis. Menurut klasifikasi kebutuhan perawatan diri Orem, tantangan utama klien tersebut paling tepat masuk ke dalam kelompok...",
    "options": [
      "Universal Self-Care Requisites",
      "Health Deviation Self-Care Requisites",
      "Therapeutic Agency Deficit Requisites",
      "Wholly Compensatory Demand Requisites",
      "Developmental Self-Care Requisites"
    ],
    "correct": 4,
    "explanation": "Developmental Self-Care Requisites berkaitan dengan proses transisi perkembangan hidup (seperti pubertas/menarche, kehamilan, menopause) serta peristiwa hidup yang memengaruhi perkembangan seperti kehilangan orang tua."
  },
  {
    "id": 5,
    "materiTag": "BAB 8 (TM 9) · Dorothea E. Orem",
    "materiSub": "Self-Care Deficit Nursing Theory",
    "text": "Seorang ayah lansia pascaoperasi katarak tinggal bersama anaknya yang berusia 30 tahun. Sang anak dilatih perawat cara meneteskan obat mata steril dengan benar dan menjaga jadwal kontrol karena sang ayah belum mampu melakukannya sendiri. Dalam konsep inti SCDNT Orem, kemampuan sang anak memenuhi kebutuhan perawatan diri ayahnya disebut sebagai...",
    "options": [
      "Nursing Agency Profesional",
      "Self-Care Agency Personal",
      "Dependent-Care Agency",
      "Therapeutic Care Demand",
      "Basic Conditioning Factor"
    ],
    "correct": 2,
    "explanation": "Orem membedakan Self-Care Agency (kemampuan merawat diri sendiri), Dependent-Care Agency (kemampuan keluarga/orang dewasa merawat anggota keluarga yang bergantung padanya), dan Nursing Agency (kemampuan profesional perawat)."
  },
  {
    "id": 6,
    "materiTag": "BAB 9 (TM 10) · Sister Callista Roy",
    "materiSub": "Roy Adaptation Model (RAM)",
    "text": "Seorang pasien pascaoperasi apendektomi mengeluh nyeri skala 7 pada luka insisi. Di ruang rawat kelas III yang ramai, suara pengunjung yang bising dan suhu kamar yang gerah terbukti membuatnya makin gelisah serta sulit tidur. Selain itu, perawat menduga pengalaman masa kecilnya saat melihat kakaknya dirawat mungkin ikut memengaruhi ketakutannya, meski belum dapat dipastikan. Urutan klasifikasi stimulus fokal, kontekstual, dan residual yang tepat adalah...",
    "options": [
      "Fokal: ruang bising; Kontekstual: nyeri insisi; Residual: suhu kamar yang gerah",
      "Fokal: nyeri insisi; Kontekstual: ruang bising dan gerah; Residual: dugaan trauma masa kecil",
      "Fokal: dugaan trauma masa kecil; Kontekstual: nyeri insisi; Residual: ruang bising dan gerah",
      "Fokal: nyeri insisi; Kontekstual: dugaan trauma masa kecil; Residual: ruang bising dan gerah",
      "Fokal: suhu kamar gerah; Kontekstual: dugaan trauma masa kecil; Residual: nyeri luka insisi"
    ],
    "correct": 1,
    "explanation": "Stimulus fokal adalah pemicu paling langsung (nyeri luka insisi), kontekstual adalah faktor lain yang terkonfirmasi memengaruhi respons saat ini (ruang bising dan gerah), sedangkan residual adalah faktor latar belakang yang pengaruhnya belum pasti terukur (dugaan trauma masa kecil)."
  },
  {
    "id": 7,
    "materiTag": "BAB 9 (TM 10) · Sister Callista Roy",
    "materiSub": "Roy Adaptation Model (RAM)",
    "text": "Saat seorang petani mengalami dehidrasi berat di ladang panas, tubuhnya secara otomatis meningkatkan sekresi hormon ADH, mempercepat denyut jantung, dan menurunkan produksi urin. Di saat yang sama, ia secara sadar memutuskan berteduh, menghitung jarak ke Puskesmas, dan menenangkan diri agar tidak panik. Pembagian dua subsistem koping Roy pada peristiwa tersebut adalah...",
    "options": [
      "Sekresi ADH termasuk Kognator, sedangkan keputusan berteduh termasuk Regulator",
      "Sekresi ADH dan keputusan berteduh sama-sama dikendalikan subsistem Regulator",
      "Sekresi ADH dan keputusan berteduh sama-sama dikendalikan subsistem Kognator",
      "Sekresi ADH termasuk mode Interdependensi, sedangkan berteduh termasuk Regulator",
      "Sekresi ADH termasuk Regulator, sedangkan keputusan berteduh termasuk Kognator"
    ],
    "correct": 4,
    "explanation": "Subsistem Regulator bekerja otomatis melalui jalur saraf, kimia, dan endokrin (ADH, takikardia), sedangkan subsistem Kognator bekerja melalui pemrosesan informasi, belajar, pengambilan keputusan, dan regulasi emosi."
  },
  {
    "id": 8,
    "materiTag": "BAB 9 (TM 10) · Sister Callista Roy",
    "materiSub": "Roy Adaptation Model (RAM)",
    "text": "Seorang pria 48 tahun yang baru menjalani amputasi bawah lutut akibat ulkus diabetik menolak bercermin, menutup kakinya rapat-rapat dengan selimut, dan berkata bahwa dirinya kini \"tidak utuh lagi sebagai manusia\". Ia tetap rutin minum obat dan menerima kunjungan istrinya. Mode adaptasi Roy yang paling utama mengalami gangguan pada pengkajian tersebut adalah...",
    "options": [
      "Mode Adaptasi Fisiologis",
      "Mode Adaptasi Fungsi Peran",
      "Mode Adaptasi Konsep Diri",
      "Mode Adaptasi Interdependensi",
      "Mode Adaptasi Regulator Primer"
    ],
    "correct": 2,
    "explanation": "Mode Konsep Diri (Self-Concept) mencakup physical self (citra tubuh/body image) dan personal self (harga diri). Penolakan melihat tubuh yang berubah dan perasaan \"tidak utuh\" merupakan gangguan utama pada mode Konsep Diri."
  },
  {
    "id": 9,
    "materiTag": "BAB 9 (TM 10) · Sister Callista Roy",
    "materiSub": "Roy Adaptation Model (RAM)",
    "text": "Seorang ibu rumah tangga yang sebelumnya menjadi tulang punggung usaha warung keluarga harus menjalani tirah baring dua bulan akibat fraktur pelvis. Ia tampak stres berat karena tidak bisa lagi memasak untuk anak-anaknya dan mengelola warung, sehingga merasa gagal menjalankan tanggung jawabnya di rumah. Dalam Roy Adaptation Model, permasalahan ini paling tepat dikaji pada...",
    "options": [
      "Mode Fungsi Peran — ketegangan peran sekunder keluarga",
      "Mode Fisiologis — subkomponen aktivitas dan istirahat",
      "Mode Konsep Diri — subkomponen citra fisik tubuh",
      "Mode Interdependensi — kehilangan figur kasih sayang",
      "Subsistem Regulator — gangguan respons neuroendokrin"
    ],
    "correct": 0,
    "explanation": "Mode Fungsi Peran berfokus pada peran seseorang di masyarakat/keluarga (peran primer berdasar usia/gender, peran sekunder seperti ibu/pencari nafkah, peran tersier seperti hobi/komunitas). Ketidakmampuan menjalankan tugas sebagai ibu dan pengelola warung adalah gangguan Fungsi Peran."
  },
  {
    "id": 10,
    "materiTag": "BAB 9 (TM 10) · Sister Callista Roy",
    "materiSub": "Roy Adaptation Model (RAM)",
    "text": "Seorang pasien lansia yang dirawat isolasi ruang penyakit menular selama 14 hari mulai menarik diri dan menangis karena merasa kesepian, tidak bisa dipeluk cucunya, serta merasa tidak ada lagi yang peduli padanya. Perawat memfasilitasi panggilan video rutin dengan keluarga dan membangun kehadiran empatik. Intervensi perawat tersebut secara khusus ditujukan untuk memulihkan...",
    "options": [
      "Mode Adaptasi Fisiologis",
      "Mode Adaptasi Konsep Diri",
      "Mode Adaptasi Fungsi Peran",
      "Mode Adaptasi Interdependensi",
      "Mode Adaptasi Stimulus Fokal"
    ],
    "correct": 3,
    "explanation": "Mode Interdependensi berfokus pada hubungan timbal balik memberi dan menerima kasih sayang, rasa hormat, dan nilai dengan significant others serta support system."
  },
  {
    "id": 11,
    "materiTag": "BAB 10 (TM 11) · Betty Neuman",
    "materiSub": "Neuman Systems Model",
    "text": "Seorang perawat komunitas melatih kelompok pekerja perkebunan yang masih sehat mengenai teknik peregangan ergonomis, pola tidur cukup, dan penggunaan APD pestisida agar daya tahan tubuh mereka tetap kuat sebelum terpapar gangguan kesehatan kerja. Dalam model sistem Betty Neuman, sasaran garis pertahanan dan tingkat pencegahan tindakan tersebut adalah...",
    "options": [
      "Memperbaiki Garis Pertahanan Normal melalui Pencegahan Sekunder",
      "Mengaktifkan Garis Resistensi Internal melalui Pencegahan Tersier",
      "Memperkuat Garis Pertahanan Fleksibel melalui Pencegahan Primer",
      "Melindungi Struktur Inti Energi melalui Pencegahan Sekunder",
      "Mendorong Rekonstitusi Sistem melalui Pencegahan Primer"
    ],
    "correct": 2,
    "explanation": "Pencegahan Primer dilakukan sebelum stresor menembus Garis Pertahanan Normal, dengan tujuan mengurangi risiko paparan dan memperluas/memperkuat Garis Pertahanan Fleksibel (tameng dinamis terluar)."
  },
  {
    "id": 12,
    "materiTag": "BAB 10 (TM 11) · Betty Neuman",
    "materiSub": "Neuman Systems Model",
    "text": "Seorang mahasiswa mengalami kurang tidur berhari-hari (stresor) hingga akhirnya Garis Pertahanan Fleksibel dan Normalnya tertembus, memicu demam 39°C, menggigil, serta peningkatan leukosit darah sebagai upaya tubuh melawan infeksi. Perawat segera memberi kompres hangat, cairan adekuat, dan kolaborasi terapi antibiotik dini. Posisi pertahanan yang sedang bekerja dan tingkat pencegahan yang dilakukan adalah...",
    "options": [
      "Garis Resistensi mulai teraktivasi sehingga diterapkan Pencegahan Sekunder",
      "Garis Fleksibel belum tertembus sehingga diterapkan Pencegahan Primer",
      "Struktur Inti sudah rusak permanen sehingga diterapkan Pencegahan Tersier",
      "Garis Normal tetap utuh sepenuhnya sehingga diterapkan Pencegahan Primer",
      "Rekonstitusi sudah tercapai penuh sehingga diterapkan Pencegahan Tersier"
    ],
    "correct": 0,
    "explanation": "Begitu gejala muncul, berarti stresor sudah menembus Garis Pertahanan Normal dan memicu Garis Resistensi (seperti respons imun/leukositosis). Intervensi dini untuk mengatasi gejala dan memperkuat garis resistensi disebut Pencegahan Sekunder."
  },
  {
    "id": 13,
    "materiTag": "BAB 10 (TM 11) · Betty Neuman",
    "materiSub": "Neuman Systems Model",
    "text": "Seorang pasien pascaserangan jantung akut telah melewati fase kritis di ICCU dan kondisinya kini stabil. Perawat menyusun program rehabilitasi jantung bertahap, modifikasi diet rendah lemak bersama keluarga, serta jadwal kontrol rutin agar stabilitas sistem terjaga dan serangan tidak berulang. Proses pemulihan dan tingkat pencegahan menurut Betty Neuman adalah...",
    "options": [
      "Stabilisasi Garis Fleksibel dalam Pencegahan Primer",
      "Deteksi Gejala Akut dalam Pencegahan Sekunder",
      "Eliminasi Stresor Awal dalam Pencegahan Primer",
      "Proses Rekonstitusi dalam Pencegahan Tersier",
      "Penetrasi Inti Energi dalam Pencegahan Sekunder"
    ],
    "correct": 3,
    "explanation": "Pencegahan Tersier berlangsung setelah terapi aktif/stabilisasi tercapai (rekonstitusi), bertujuan mempertahankan energi, mencegah kekambuhan, dan mengembalikan klien ke tingkat kesejahteraan optimal."
  },
  {
    "id": 14,
    "materiTag": "BAB 10 (TM 11) · Betty Neuman",
    "materiSub": "Neuman Systems Model",
    "text": "Seorang pasien PPOK mengalami eksaserbasi sesak napas (faktor A), bertengkar hebat dengan istrinya karena masalah pengasuhan anak (faktor B), dan sekaligus diberhentikan dari pabrik tempatnya bekerja karena penutupan perusahaan (faktor C). Pemetaan tiga sumber stresor Neuman yang tepat secara berurutan (A, B, C) adalah...",
    "options": [
      "A = Interpersonal; B = Intrapersonal; C = Ekstrapersonal",
      "A = Intrapersonal; B = Interpersonal; C = Ekstrapersonal",
      "A = Ekstrapersonal; B = Interpersonal; C = Intrapersonal",
      "A = Intrapersonal; B = Ekstrapersonal; C = Interpersonal",
      "A = Interpersonal; B = Ekstrapersonal; C = Intrapersonal"
    ],
    "correct": 1,
    "explanation": "Intrapersonal berasal dari dalam sistem klien (sesak napas/PPOK), Interpersonal berasal dari interaksi antarindividu dekat (konflik dengan istri), dan Ekstrapersonal berasal dari luar batas sistem sosial dekat (PHK akibat penutupan pabrik)."
  },
  {
    "id": 15,
    "materiTag": "BAB 10 (TM 11) · Betty Neuman",
    "materiSub": "Neuman Systems Model",
    "text": "Seorang pasien sepsis berat gagal merespons terapi sehingga garis fleksibel, garis normal, dan garis resistensinya seluruhnya gagal membendung stresor dan mengancam langsung kelangsungan hidup (struktur inti). Dalam diagram konsentris Betty Neuman, manakah pernyataan yang paling akurat mengenai karakteristik Garis Pertahanan Normal?",
    "options": [
      "Berubah cepat setiap jam mengikuti kualitas tidur dan kelelahan sesaat klien",
      "Berfungsi khusus mengaktifkan sel darah putih saat patogen masuk aliran darah",
      "Berisi faktor genetik dasar dan suhu inti tubuh yang tidak dapat dipengaruhi gaya hidup",
      "Hanya dimiliki klien yang belum pernah mengalami penyakit kronis sepanjang hidupnya",
      "Merupakan standar kesehatan stabil klien yang terbentuk dalam jangka waktu panjang"
    ],
    "correct": 4,
    "explanation": "Garis Pertahanan Normal merepresentasikan tingkat kesejahteraan stabil (baseline) klien yang berkembang dari waktu ke waktu. Garis yang berubah cepat harian adalah Garis Fleksibel, sedangkan respons imun internal adalah Garis Resistensi."
  },
  {
    "id": 16,
    "materiTag": "BAB 11 (TM 12) · Katharine Kolcaba",
    "materiSub": "Comfort Theory · Taksonomi 12 Sel",
    "text": "Seorang pasien pascabedah ortopedi mengeluh nyeri tajam skala 8 di tungkainya. Perawat memberikan analgesik sesuai program kolaborasi dan menopang tungkai dengan bantal ergonomis hingga 30 menit kemudian nyeri turun menjadi skala 2 dan pasien merasa sangat lega. Sel taksonomi kenyamanan Kolcaba yang tercapai dari tindakan tersebut adalah...",
    "options": [
      "Ease dalam Konteks Lingkungan",
      "Transcendence dalam Konteks Fisik",
      "Relief dalam Konteks Psikospiritual",
      "Relief dalam Konteks Fisik",
      "Ease dalam Konteks Sosiokultural"
    ],
    "correct": 3,
    "explanation": "Relief terjadi ketika kebutuhan spesifik yang sedang menimbulkan ketidaknyamanan akut (nyeri pascaoperasi) berhasil dipenuhi; karena sumbernya sensasi tubuh/nyeri, konteksnya adalah Fisik."
  },
  {
    "id": 17,
    "materiTag": "BAB 11 (TM 12) · Katharine Kolcaba",
    "materiSub": "Comfort Theory · Taksonomi 12 Sel",
    "text": "Menjelang tindakan kemoterapi pertamanya, seorang pasien kanker payudara tampak sangat tegang dan bertanya berkali-kali tentang apa yang akan ia rasakan. Perawat duduk sejajar, menjelaskan prosedur tahap demi tahap dengan suara tenang, dan menata ruang infus agar sejuk, redup, dan bebas gaduh sehingga pasien merasa damai dan tidak lagi cemas. Kombinasi tipe kenyamanan yang dominan dicapai adalah...",
    "options": [
      "Relief pada konteks fisik dan sosiokultural",
      "Ease pada konteks psikospiritual dan lingkungan",
      "Transcendence pada konteks fisik dan lingkungan",
      "Relief pada konteks lingkungan dan sosiokultural",
      "Transcendence pada konteks psikospiritual dan sosial"
    ],
    "correct": 1,
    "explanation": "Ease adalah keadaan tenang, tenteram, dan bebas dari kecemasan. Penjelasan tenang yang meredakan kecemasan menyasar konteks Psikospiritual, sementara penataan ruang redup-sejuk-tenang menyasar konteks Lingkungan."
  },
  {
    "id": 18,
    "materiTag": "BAB 11 (TM 12) · Katharine Kolcaba",
    "materiSub": "Comfort Theory · Taksonomi 12 Sel",
    "text": "Seorang pasien paraplegia akibat kecelakaan lalu lintas tetap merasakan keterbatasan gerak permanen pada kedua kakinya. Namun setelah pendampingan intensif perawat, ia mampu menerima kondisinya dengan penuh makna, termotivasi mengikuti latihan kursi roda adaptif, dan bertekad menjadi mentor bagi penyintas lain. Tipe kenyamanan Kolcaba yang tercermin pada kondisi pasien tersebut adalah...",
    "options": [
      "Relief — karena kelumpuhan kakinya telah teratasi secara fisik",
      "Ease — karena ruang rawat rehabilitasi sudah sangat tenang",
      "Institutional Integrity — karena rumah sakit meraih akreditasi baik",
      "Intervening Comfort — karena keluarga menggantikan semua aktivitasnya",
      "Transcendence — karena klien mampu melampaui keterbatasannya"
    ],
    "correct": 4,
    "explanation": "Transcendence adalah tingkat kenyamanan tertinggi dalam teori Kolcaba ketika pasien mampu bangkit dan melampaui rasa sakit, keterbatasan, atau penderitaan yang tidak dapat dihilangkan sepenuhnya."
  },
  {
    "id": 19,
    "materiTag": "BAB 11 (TM 12) · Katharine Kolcaba",
    "materiSub": "Comfort Theory · Taksonomi 12 Sel",
    "text": "Seorang pasien suku pedalaman merasa canggung dan terasing saat dirawat di rumah sakit kota karena aturan jam besuk membatasi kehadiran tetua adat dan keluarganya. Perawat mengadvokasi penyesuaian waktu kunjungan keluarga serta memfasilitasi doa bersama tanpa mengganggu protokol steril ruang rawat. Konteks kenyamanan Kolcaba yang terutama dipenuhi perawat adalah...",
    "options": [
      "Konteks Fisik Tubuh",
      "Konteks Psikospiritual",
      "Konteks Sosiokultural",
      "Konteks Lingkungan Fisik",
      "Konteks Institusional"
    ],
    "correct": 2,
    "explanation": "Konteks Sosiokultural dalam Comfort Theory mencakup hubungan interpersonal, dukungan keluarga, tradisi budaya, komunikasi sosial, serta tradisi komunitas yang bermakna bagi pasien."
  },
  {
    "id": 20,
    "materiTag": "BAB 11 (TM 12) · Katharine Kolcaba",
    "materiSub": "Comfort Theory · Taksonomi 12 Sel",
    "text": "Dalam kerangka konseptual teori kenyamanan Katharine Kolcaba, peningkatan kenyamanan pasien bukanlah tujuan akhir yang berdiri sendiri, melainkan mendorong munculnya Health-Seeking Behaviors (HSBs). Pada pasien kanker stadium terminal yang memilih perawatan paliatif di rumah agar dapat berpulang dengan tenang bersama keluarga, bentuk HSB yang dicapai disebut...",
    "options": [
      "Peaceful Death sebagai bagian HSB",
      "Internal Health-Seeking Behavior",
      "External Health-Seeking Behavior",
      "Institutional Integrity Outcome",
      "Best Practice Policy Outcome"
    ],
    "correct": 0,
    "explanation": "Kolcaba membagi Health-Seeking Behaviors (HSBs) menjadi tiga bentuk: Internal (mis. penyembuhan/imunitas membaik), External (mis. fungsi aktivitas meningkat), dan Peaceful Death (meninggal dengan tenang dan bermartabat pada pasien terminal)."
  },
  {
    "id": 21,
    "materiTag": "BAB 12 (TM 13) · Nola J. Pender",
    "materiSub": "Health Promotion Model (HPM)",
    "text": "Seorang perawat merancang program berhenti merokok untuk mahasiswa keperawatan berbasis Health Promotion Model (HPM) Nola Pender. Rekan timnya mengusulkan pemasangan poster seram bergambar paru-paru rusak parah sebagai strategi tunggal utama agar mahasiswa takut. Berdasarkan prinsip teoretis HPM Pender, alasan paling tepat untuk menolak pendekatan ancaman takut sebagai motivator utama adalah...",
    "options": [
      "HPM hanya dapat diterapkan pada pasien lansia yang sudah menderita penyakit kronis",
      "HPM mewajibkan sanksi denda finansial kampus agar perilaku sehat segera terbentuk",
      "HPM menganggap faktor biologis bawaan lebih menentukan daripada perubahan kognisi",
      "HPM menolak pelibatan dukungan teman sebaya dalam mengubah kebiasaan sehari-hari",
      "HPM tidak memakai rasa takut atau ancaman penyakit sebagai sumber motivasi utama"
    ],
    "correct": 4,
    "explanation": "Berbeda dari Health Belief Model, Nola Pender secara eksplisit mengecualikan \"fear/threat\" sebagai sumber motivasi utama dalam HPM karena dorongan ketakutan kurang efektif mempertahankan perilaku sehat jangka panjang, khususnya pada usia muda."
  },
  {
    "id": 22,
    "materiTag": "BAB 12 (TM 13) · Nola J. Pender",
    "materiSub": "Health Promotion Model (HPM)",
    "text": "Seorang karyawan kantoran usia 35 tahun sebenarnya mengetahui manfaat lari pagi bagi kesehatan jantungnya, tetapi ia ragu bisa konsisten karena merasa staminanya buruk dan belum pernah berhasil rutin berolahraga sebelumnya. Menurut HPM Pender, variabel kognisi spesifik perilaku yang paling krusial ditingkatkan perawat lewat target latihan mikro bertahap adalah...",
    "options": [
      "Perceived Benefits of Action",
      "Situational Influences",
      "Perceived Self-Efficacy",
      "Biological Personal Factors",
      "Prior Related Behavior"
    ],
    "correct": 2,
    "explanation": "Perceived Self-Efficacy adalah penilaian seseorang terhadap kapasitas dirinya untuk mengatur dan melaksanakan perilaku promosi kesehatan. Menetapkan target kecil yang mudah dicapai meningkatkan keyakinan diri (self-efficacy) sekaligus menurunkan persepsi hambatan."
  },
  {
    "id": 23,
    "materiTag": "BAB 12 (TM 13) · Nola J. Pender",
    "materiSub": "Health Promotion Model (HPM)",
    "text": "Ibu Rina telah berkomitmen mengikuti senam aerobik sore setiap Selasa dan Kamis. Pada hari Selasa, anaknya mendadak demam tinggi sehingga ia harus membawa anaknya ke klinik (situasi 1). Pada hari Kamis, anaknya sudah sehat, tetapi ia batal senam karena tergoda menonton episode terakhir drama favorit di ruang tamu (situasi 2). Analisis HPM Pender terhadap kedua penghambat tersebut adalah...",
    "options": [
      "Situasi 1 adalah Competing Demand; Situasi 2 adalah Competing Preference",
      "Situasi 1 adalah Competing Preference; Situasi 2 adalah Competing Demand",
      "Situasi 1 dan Situasi 2 keduanya termasuk Perceived Barriers situasional",
      "Situasi 1 dan Situasi 2 keduanya termasuk Activity-Related Affect negatif",
      "Situasi 1 adalah Interpersonal Influence; Situasi 2 adalah Prior Behavior"
    ],
    "correct": 0,
    "explanation": "Immediate Competing Demands adalah perilaku alternatif yang kendali individunya rendah (tanggung jawab mendadak seperti anak sakit/lembur kerja), sedangkan Immediate Competing Preferences adalah pilihan alternatif yang kendali individunya tinggi (memilih menonton drama/makan camilan manis)."
  },
  {
    "id": 24,
    "materiTag": "BAB 12 (TM 13) · Nola J. Pender",
    "materiSub": "Health Promotion Model (HPM)",
    "text": "Dalam kelas kebugaran komunitas, perawat memutar musik ceria, mengajak peserta berolahraga bersama sahabat dekat, dan memilih taman yang rindang sehingga peserta merasakan kegembiraan emosional selama dan sesudah latihan. Dalam komponen Behavior-Specific Cognitions and Affect milik Pender, perasaan positif yang muncul langsung saat melakukan aktivitas sehat tersebut disebut...",
    "options": [
      "Perceived Benefits of Action",
      "Commitment to a Plan of Action",
      "Personal Sociocultural Factors",
      "Activity-Related Affect Positif",
      "Health-Promoting Outcome State"
    ],
    "correct": 3,
    "explanation": "Activity-Related Affect adalah perasaan subjektif positif atau negatif yang terjadi sebelum, selama, dan sesudah melakukan perilaku sehat. Perasaan senang/nyaman ini sangat kuat mendorong pengulangan perilaku dan meningkatkan self-efficacy."
  },
  {
    "id": 25,
    "materiTag": "BAB 12 (TM 13) · Nola J. Pender",
    "materiSub": "Health Promotion Model (HPM)",
    "text": "Pada diagram Health Promotion Model (HPM) Nola Pender, komponen \"Karakteristik dan Pengalaman Individu\" mencakup perilaku terdahulu (Prior Related Behavior) dan faktor personal (biologis, psikologis, sosiokultural). Mengapa perawat tetap mengkaji faktor personal seperti usia atau genetik meskipun tidak bisa mengubahnya secara langsung?",
    "options": [
      "Karena faktor personal merupakan satu-satunya penentu komitmen rencana aksi klien",
      "Karena faktor personal membantu menyesuaikan intervensi pada variabel kognisi spesifik",
      "Karena faktor personal menggantikan peran dukungan keluarga dan lingkungan situasional",
      "Karena faktor personal wajib dihilangkan terlebih dahulu sebelum edukasi kesehatan dimulai",
      "Karena faktor personal langsung menentukan tingkat kecemasan klien selama konsultasi"
    ],
    "correct": 1,
    "explanation": "Faktor personal (seperti usia, IMT, latar budaya) sebagian besar tidak dapat dimodifikasi, tetapi memengaruhi persepsi manfaat, hambatan, dan self-efficacy. Mengkajinya membuat perawat bisa merancang intervensi promosi kesehatan yang realistis dan sesuai konteks klien."
  },
  {
    "id": 26,
    "materiTag": "BAB 13 (TM 14) · Hildegard E. Peplau",
    "materiSub": "Interpersonal Relations in Nursing",
    "text": "Seorang pasien gangguan kecemasan yang telah dirawat selama satu minggu mulai aktif memanfaatkan sesi konseling harian, berinisiatif bertanya tentang teknik relaksasi napas dalam, dan mencoba menerapkannya saat jantungnya berdebar sebelum jadwal kunjungan dokter. Berdasarkan empat fase hubungan interpersonal Peplau, kondisi pasien tersebut berada pada fase...",
    "options": [
      "Fase Eksploitasi — karena pasien aktif memanfaatkan seluruh layanan tersedia",
      "Fase Orientasi — karena pasien baru menyadari adanya kebutuhan bantuan",
      "Fase Identifikasi — karena pasien baru memilih perawat yang dipercayainya",
      "Fase Resolusi — karena pasien sedang memutuskan ikatan ketergantungan",
      "Fase Pra-Interaksi — karena perawat sedang mengevaluasi kesiapan dirinya"
    ],
    "correct": 0,
    "explanation": "Pada Fase Eksploitasi (Exploitation), pasien berusaha memperoleh nilai maksimal dari hubungan terapeutik dan seluruh fasilitas/layanan yang ditawarkan untuk mencapai pemulihan dan tujuan personalnya."
  },
  {
    "id": 27,
    "materiTag": "BAB 13 (TM 14) · Hildegard E. Peplau",
    "materiSub": "Interpersonal Relations in Nursing",
    "text": "Seorang pasien rawat inap yang sudah pulih secara klinis dan diizinkan pulang besok hari mendadak mengeluh pusing ringan dan berkata ingin memperpanjang rawat inap agar tetap bisa mengobrol dengan perawat setiap pagi. Perawat memvalidasi perasaannya, mengingatkan pencapaian kemandirian pasien selama dirawat, dan mengakhiri kontrak hubungan profesional dengan hangat. Fase Peplau yang sedang ditangani secara kritis adalah...",
    "options": [
      "Fase Orientasi",
      "Fase Identifikasi",
      "Fase Eksploitasi",
      "Fase Resolusi",
      "Fase Transisi"
    ],
    "correct": 3,
    "explanation": "Fase Resolusi (Terminasi) adalah tahap pelepasan ikatan ketergantungan secara bertahap ketika kebutuhan awal telah terpenuhi. Munculnya keluhan ringan menjelang pulang sering menjadi tanda kecemasan perpisahan yang harus diselesaikan secara terapeutik."
  },
  {
    "id": 28,
    "materiTag": "BAB 13 (TM 14) · Hildegard E. Peplau",
    "materiSub": "Interpersonal Relations in Nursing",
    "text": "Seorang pasien dewasa muda dengan depresi berbicara kepada perawat seniornya dengan nada manja sekaligus takut dimarahi, persis seperti sikapnya kepada ibu kandungnya yang otoriter. Perawat menyadari proyeksi tersebut, tetap bersikap hangat namun tegas menjaga batas profesional, serta membantu pasien melihat perbedaan antara perawat dan ibunya. Peran perawat menurut Peplau pada situasi ini adalah...",
    "options": [
      "Peran Stranger (Orang Asing)",
      "Peran Surrogate (Pengganti)",
      "Peran Resource (Narasumber)",
      "Peran Teacher (Pendidik Klien)",
      "Peran Leader (Pemimpin Tim)"
    ],
    "correct": 1,
    "explanation": "Dalam peran Surrogate (Pengganti), klien menempatkan perawat secara simbolis sebagai figur penting di masa lalunya (orang tua/saudara). Tugas perawat adalah membantu klien mengenali perbedaan tersebut dan bergerak menuju hubungan dewasa yang independen."
  },
  {
    "id": 29,
    "materiTag": "BAB 13 (TM 14) · Hildegard E. Peplau",
    "materiSub": "Interpersonal Relations in Nursing",
    "text": "Di ruang IGD, seorang pasien yang baru mendengar berita kecelakaan keluarganya tampak gemetar hebat, napas cepat, hanya terpaku pada satu kalimat yang diulang-ulang, dan tidak mampu menangkap penjelasan panjang dokter mengenai prosedur administrasi. Berdasarkan klasifikasi kecemasan Peplau, tingkat kecemasan dan strategi komunikasi paling tepat adalah...",
    "options": [
      "Kecemasan Ringan — berikan brosur tertulis panjang agar dipelajari mandiri",
      "Kecemasan Sedang — diskusikan seluruh rencana pemulihan jangka panjang segera",
      "Kecemasan Panik — tinggalkan pasien sendiri di ruangan agar menenangkan diri",
      "Kecemasan Adaptif — minta pasien mengambil keputusan medis kompleks saat itu juga",
      "Kecemasan Berat — gunakan kalimat singkat, tenang, konkret, dan kurangi stimulus"
    ],
    "correct": 4,
    "explanation": "Pada Kecemasan Berat (Severe Anxiety), lapang persepsi menyempit tajam sehingga klien hanya terpaku pada detail kecil dan gagal memproses informasi kompleks. Perawat harus hadir tenang, mengurangi stimulus, dan memakai kalimat singkat serta konkret."
  },
  {
    "id": 30,
    "materiTag": "BAB 13 (TM 14) · Hildegard E. Peplau",
    "materiSub": "Interpersonal Relations in Nursing",
    "text": "Peplau menempatkan peran Counselor (Konselor) sebagai salah satu peran terpenting dalam keperawatan psikiatri maupun umum. Manakah tindakan perawat di bawah ini yang paling mencerminkan peran Counselor dibandingkan peran Resource Person?",
    "options": [
      "Menjelaskan jam besuk rumah sakit dan prosedur pendaftaran BPJS di loket rawat jalan",
      "Memberikan daftar tertulis jadwal minum obat antihipertensi beserta efek samping umumnya",
      "Membantu pasien mengenali serta mengintegrasikan makna emosional dari penyakitnya saat ini",
      "Menyambut pasien baru dengan sopan tanpa prasangka pada pertemuan pertama di ruang rawat",
      "Memimpin rapat koordinasi bersama dokter dan ahli gizi untuk menyusun jadwal terapi pasien"
    ],
    "correct": 2,
    "explanation": "Resource Person berfokus menjawab pertanyaan faktual/prosedural secara spesifik, sedangkan Counselor berfokus membantu pasien memahami dan mengintegrasikan pengalaman emosional serta kejadian hidupnya saat ini agar mampu bertumbuh."
  },
  {
    "id": 31,
    "materiTag": "BAB 14 (TM 15) · Konsep & Pendekatan Sistem",
    "materiSub": "General Systems Theory (von Bertalanffy)",
    "text": "Sebuah klinik penyakit kronis menerima laporan bahwa angka kekambuhan pasien hipertensi meningkat 20% bulan lalu. Tim perawat langsung menelusuri penyebabnya, lalu memodifikasi alur edukasi kepatuhan obat dan mengingatkan jadwal kontrol lewat pesan singkat hingga angka kontrol tekanan darah kembali stabil ke target semula. Mekanisme kendali sistem yang bekerja pada siklus tersebut adalah...",
    "options": [
      "Umpan balik positif (Positive Feedback) yang memperbesar penyimpangan sistem",
      "Umpan balik negatif (Negative Feedback) yang mengoreksi sistem kembali stabil",
      "Proses entropi (Entropy) yang menghentikan seluruh pertukaran energi lingkungan",
      "Sistem tertutup (Closed System) yang menolak masukan informasi dari pasien luar",
      "Isolasi batas (Rigid Boundary) yang memisahkan subsistem klinik dari komunitas"
    ],
    "correct": 1,
    "explanation": "Dalam Teori Sistem Umum, Umpan Balik Negatif (Negative Feedback) berfungsi sebagai mekanisme korektif/penstabil untuk memperkecil penyimpangan dan mengembalikan sistem ke kondisi seimbang (steady state)."
  },
  {
    "id": 32,
    "materiTag": "BAB 14 (TM 15) · Konsep & Pendekatan Sistem",
    "materiSub": "General Systems Theory (von Bertalanffy)",
    "text": "Dua Puskesmas di kabupaten yang sama memiliki kondisi awal sangat berbeda: Puskesmas A berbasis wilayah kota dengan akses internet cepat, sedangkan Puskesmas B berada di daerah perkebunan pegunungan dengan jaringan terbatas. Melalui strategi intervensi yang berbeda (tele-edukasi di A dan kunjungan kader tatap muka di B), keduanya berhasil mencapai target cakupan imunisasi 95%. Prinsip sistem terbuka yang tergambar adalah...",
    "options": [
      "Entropi Sistem (Positive Entropy)",
      "Sistem Tertutup (Closed System)",
      "Diferensiasi Kaku (Rigid System)",
      "Reduksionisme (Linear Process)",
      "Ekuifinalitas (Equifinality)"
    ],
    "correct": 4,
    "explanation": "Equifinality adalah sifat khas sistem terbuka bahwa hasil akhir (goal) yang sama dapat dicapai dari kondisi awal yang berbeda dan melalui berbagai jalur/cara yang berbeda pula."
  },
  {
    "id": 33,
    "materiTag": "BAB 14 (TM 15) · Konsep & Pendekatan Sistem",
    "materiSub": "General Systems Theory (von Bertalanffy)",
    "text": "Sebuah ruang rawat inap selama bertahun-tahun menolak pelatihan pembaruan klinis, mengabaikan keluhan pasien, dan tidak pernah mengaudit angka infeksi nosokomial. Akibatnya, koordinasi antarshift makin kacau, motivasi perawat merosot, dan mutu pelayanan memburuk drastis. Dalam konsep Teori Sistem, kecenderungan sistem yang menutup diri menuju disorganisasi dan kemunduran tersebut disebut...",
    "options": [
      "Negentropi (Negative Entropy)",
      "Homeostasis (Steady State)",
      "Entropi (Positive Entropy)",
      "Sinergi Holistik (Synergy)",
      "Throughput (Proses Adaptif)"
    ],
    "correct": 2,
    "explanation": "Entropi adalah kecenderungan sistem (terutama jika batasnya terlalu tertutup dari input baru) menuju kekacauan, kehilangan energi, dan disorganisasi. Sebaliknya, Negentropi adalah pemasukan energi/informasi baru untuk menjaga keteraturan."
  },
  {
    "id": 34,
    "materiTag": "BAB 14 (TM 15) · Konsep & Pendekatan Sistem",
    "materiSub": "General Systems Theory (von Bertalanffy)",
    "text": "Dalam proses keperawatan yang dipandang melalui kacamata Pendekatan Sistem (Input → Throughput/Proses → Output → Feedback), seorang perawat sedang menganalisis data pengkajian, menegakkan diagnosis keperawatan, dan melaksanakan tindakan perawatan luka steril secara terstruktur. Aktivitas inti tersebut paling tepat diposisikan sebagai komponen...",
    "options": [
      "Throughput — karena terjadi pengolahan data dan pelaksanaan intervensi asuhan",
      "Input — karena seluruh tindakan klinis merupakan bahan mentah awal pasien",
      "Output — karena tindakan perawatan luka langsung berarti pasien sudah sembuh",
      "Boundary — karena perawat sedang memisahkan pasien dari lingkungan sosialnya",
      "Suprasistem — karena tindakan tersebut mencakup seluruh kebijakan kesehatan nasional"
    ],
    "correct": 0,
    "explanation": "Input adalah data pengkajian, keluhan, dan sumber daya; Throughput (Proses) adalah analisis diagnosis, perencanaan, dan implementasi tindakan keperawatan; Output adalah perubahan status kesehatan klien; dan Feedback adalah evaluasi respons klien."
  },
  {
    "id": 35,
    "materiTag": "BAB 14 (TM 15) · Konsep & Pendekatan Sistem",
    "materiSub": "General Systems Theory (von Bertalanffy)",
    "text": "Seorang ayah kepala keluarga mengalami stroke mendadak dan harus dirawat lama. Dampaknya tidak berhenti pada sistem saraf sang ayah saja: istrinya kelelahan menjaga di rumah sakit, prestasi sekolah anaknya menurun, dan penghasilan keluarga terhenti sementara. Prinsip pendekatan sistem yang paling tepat menjelaskan fenomena berantai dalam keluarga tersebut adalah...",
    "options": [
      "Setiap subsistem berdiri terpisah sehingga gangguan organ tidak memengaruhi peran sosial",
      "Batas sistem keluarga bersifat tertutup total sehingga tidak terpengaruh kondisi rumah sakit",
      "Pendekatan sistem hanya menilai aspek biologis sel tanpa memperhitungkan suprasistem ekonomi",
      "Interdependensi subsistem membuat perubahan satu bagian memengaruhi keseluruhan sistem",
      "Keseluruhan fungsi keluarga sama persis dengan penjumlahan kondisi kesehatan tiap individu"
    ],
    "correct": 3,
    "explanation": "Prinsip interdependensi dan holisme dalam Teori Sistem menegaskan bahwa semua subsistem saling bergantung dan keseluruhan lebih besar daripada sekadar penjumlahan bagian-bagiannya, sehingga sakitnya satu anggota memengaruhi seluruh keluarga."
  }
];
