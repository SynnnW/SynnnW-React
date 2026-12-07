// src/data/quiziz/anfis200.js
// Bank 200 Soal HOTS ANFIS (Anatomi & Fisiologi) untuk kuis khusus prodi lain.
// Dilengkapi pemetaan struktur anatomi & histologi per soal (highlight kuning + dukungan 3D/2D).
// Catatan audit kunci: ID 11 (correct -> 1) dan ID 19 (correct -> 4) diselaraskan dengan pembahasannya.

export const ANFIS_SECTIONS = [
  {
    "id": "indera1",
    "title": "Sistem Indera 1 (Mata & Kulit)",
    "range": [
      1,
      20
    ]
  },
  {
    "id": "indera2",
    "title": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "range": [
      21,
      40
    ]
  },
  {
    "id": "reproduksi",
    "title": "Sistem Reproduksi",
    "range": [
      41,
      65
    ]
  },
  {
    "id": "respirasi",
    "title": "Sistem Respirasi",
    "range": [
      66,
      95
    ]
  },
  {
    "id": "urinaria",
    "title": "Sistem Urinaria",
    "range": [
      96,
      130
    ]
  },
  {
    "id": "endokrin",
    "title": "Sistem Endokrin",
    "range": [
      131,
      180
    ]
  },
  {
    "id": "usus_besar",
    "title": "Praktikum Usus Besar & Histologi",
    "range": [
      181,
      200
    ]
  }
];

export const ANFIS_200_QUESTIONS = [
  {
    "id": 1,
    "section": "indera1",
    "sectionTitle": "Sistem Indera 1 (Mata & Kulit)",
    "text": "Seorang pasien mengalami gangguan pada bagian mata yang seharusnya mengubah rangsangan cahaya menjadi impuls saraf. Pemeriksaan menunjukkan bahwa cahaya dapat masuk melalui kornea dan pupil, tetapi informasi visual tidak dapat diteruskan sebagaimana mestinya. Struktur yang paling berkaitan dengan gangguan tersebut adalah...",
    "options": [
      "Kornea yang memfokuskan cahaya sebelum memasuki mata",
      "Retina yang menerima cahaya dan membentuk impuls saraf",
      "Iris yang mengendalikan diameter pupil sesuai intensitas cahaya",
      "Sklera yang mempertahankan bentuk bola mata dari kerusakan",
      "Koroid yang memasok nutrisi dan oksigen ke jaringan retina"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nRetina merupakan lapisan terdalam mata yang menerima cahaya, mengubahnya menjadi impuls saraf, kemudian menghantarkannya menuju saraf optik. Kornea dan pupil berperan dalam jalur masuk cahaya, tetapi bukan tempat utama penerimaan dan pengubahan rangsangan cahaya menjadi impuls.",
    "visual": {
      "diagram": "eye",
      "part": "retina",
      "label": "Retina (Lapisan Fotoreseptor)",
      "meshes": [
        "eye_cornea_l",
        "eye_iris_l",
        "eye_lens_l",
        "eye_sclera_l",
        "eye_choroid_l",
        "eye_retina_l",
        "optic_nerve_l"
      ],
      "selectedMesh": "eye_retina_l"
    }
  },
  {
    "id": 2,
    "section": "indera1",
    "sectionTitle": "Sistem Indera 1 (Mata & Kulit)",
    "text": "Ketika seseorang berpindah dari ruangan terang menuju ruangan yang redup, mata melakukan penyesuaian agar cahaya yang masuk dapat disesuaikan dengan kondisi lingkungan. Struktur yang secara langsung mengendalikan perubahan diameter pupil adalah...",
    "options": [
      "Retina dengan mengubah bentuk fotoreseptornya",
      "Kornea dengan meningkatkan jumlah cahaya yang diteruskan",
      "Iris dengan mengendalikan diameter pupil",
      "Lensa dengan mengubah transparansi permukaannya",
      "Sklera dengan mengubah ukuran bola mata"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nIris merupakan bagian berpigmen yang terletak di belakang kornea dan berfungsi mengendalikan diameter pupil. Perubahan diameter pupil membantu mengatur banyak atau sedikitnya cahaya yang masuk ke dalam mata.",
    "visual": {
      "diagram": "eye",
      "part": "iris",
      "label": "Iris & Pupil",
      "meshes": [
        "eye_cornea_l",
        "eye_iris_l",
        "eye_lens_l",
        "eye_sclera_l",
        "eye_retina_l"
      ],
      "selectedMesh": "eye_iris_l"
    }
  },
  {
    "id": 3,
    "section": "indera1",
    "sectionTitle": "Sistem Indera 1 (Mata & Kulit)",
    "text": "Seorang mahasiswa mengamati lingkungan dengan pencahayaan sangat rendah. Ia masih dapat membedakan bentuk benda, tetapi kemampuan mengenali warna menjadi terbatas. Jenis fotoreseptor yang terutama berperan pada kondisi tersebut adalah...",
    "options": [
      "Sel kerucut yang bekerja optimal pada cahaya terang",
      "Sel retina yang bertugas mempertahankan bentuk bola mata",
      "Sel batang yang berperan mendeteksi cahaya dalam kondisi redup",
      "Sel koroid yang mengatur suplai darah menuju retina",
      "Sel kornea yang membantu memfokuskan cahaya"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nMateri membagi fotoreseptor menjadi sel batang dan sel kerucut. Sel batang berperan dalam mendeteksi cahaya pada suasana kurang cahaya, sedangkan sel kerucut berfungsi pada suasana terang.",
    "visual": {
      "diagram": "eye",
      "part": "retina",
      "label": "Retina (Sel Batang / Penglihatan Redup)",
      "meshes": [
        "eye_sclera_l",
        "eye_choroid_l",
        "eye_retina_l",
        "optic_nerve_l"
      ],
      "selectedMesh": "eye_retina_l"
    }
  },
  {
    "id": 4,
    "section": "indera1",
    "sectionTitle": "Sistem Indera 1 (Mata & Kulit)",
    "text": "Seorang pasien mengalami gangguan pada bagian paling depan mata sehingga cahaya yang masuk tidak dapat difokuskan dengan baik. Bagian tersebut juga berfungsi melindungi mata dari kotoran dan benda asing. Struktur yang mengalami gangguan adalah...",
    "options": [
      "Iris yang menentukan warna mata dan diameter pupil",
      "Kornea yang melindungi mata sekaligus memfokuskan cahaya",
      "Retina yang menerima rangsangan dari lingkungan",
      "Vitreous humor yang mempertahankan bentuk bola mata",
      "Koroid yang menyediakan oksigen bagi retina"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nKornea merupakan bagian bening di bagian depan mata. Fungsinya melindungi mata dari kotoran dan benda asing serta membantu memfokuskan cahaya yang akan masuk ke dalam mata.",
    "visual": {
      "diagram": "eye",
      "part": "cornea",
      "label": "Kornea",
      "meshes": [
        "eye_cornea_l",
        "eye_iris_l",
        "eye_lens_l",
        "eye_sclera_l"
      ],
      "selectedMesh": "eye_cornea_l"
    }
  },
  {
    "id": 5,
    "section": "indera1",
    "sectionTitle": "Sistem Indera 1 (Mata & Kulit)",
    "text": "Seorang pasien mengalami gangguan pada cairan yang mengisi ruang antara lensa dan retina. Setelah pemeriksaan, ditemukan bahwa bentuk bola mata kurang dapat dipertahankan dan posisi retina tidak stabil. Komponen yang paling mungkin mengalami gangguan adalah...",
    "options": [
      "Aqueous humor yang memberikan nutrisi pada kornea",
      "Air mata yang menjaga kelembapan permukaan mata",
      "Cairan koroid yang mengalirkan darah ke retina",
      "Cairan pupil yang mengatur jumlah cahaya masuk",
      "Vitreous humor yang mempertahankan bentuk mata dan posisi retina"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nVitreous humor merupakan cairan yang terletak di antara lensa dan retina. Materi menjelaskan bahwa cairan ini membantu mempertahankan bentuk bola mata serta menahan retina agar tetap berada pada posisinya.",
    "visual": {
      "diagram": "eye",
      "part": "vitreous",
      "label": "Vitreous Humor (Antara Lensa & Retina)",
      "meshes": [
        "eye_l"
      ],
      "selectedMesh": "eye_l"
    }
  },
  {
    "id": 6,
    "section": "indera1",
    "sectionTitle": "Sistem Indera 1 (Mata & Kulit)",
    "text": "Dalam pemeriksaan mata, seorang mahasiswa diminta menjelaskan bagian yang memiliki banyak pembuluh darah dan berfungsi memasok oksigen serta nutrisi ke retina. Struktur tersebut bukan bagian yang menerima rangsangan cahaya secara langsung. Struktur yang dimaksud adalah...",
    "options": [
      "Sklera yang menjadi lapisan pelindung terluar",
      "Pupil yang mengatur jumlah cahaya masuk",
      "Lensa yang mengatur fokus cahaya",
      "Kornea yang membantu pembiasan cahaya",
      "Koroid yang kaya pembuluh darah untuk memasok retina"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nKoroid merupakan bagian mata yang mengandung pembuluh darah. Fungsinya memasok nutrisi dan oksigen ke retina, sehingga kebutuhan jaringan retina dapat terpenuhi.",
    "visual": {
      "diagram": "eye",
      "part": "choroid",
      "label": "Koroid (Vaskularisasi Retina)",
      "meshes": [
        "eye_sclera_l",
        "eye_choroid_l",
        "eye_retina_l"
      ],
      "selectedMesh": "eye_choroid_l"
    }
  },
  {
    "id": 7,
    "section": "indera1",
    "sectionTitle": "Sistem Indera 1 (Mata & Kulit)",
    "text": "Seseorang mengalami gangguan pada komponen bening di dalam mata yang menyediakan nutrisi bagi kornea dan lensa. Gangguan tersebut tidak secara langsung berkaitan dengan fotoreseptor maupun pengaturan diameter pupil. Komponen yang dimaksud adalah...",
    "options": [
      "Vitreous humor yang mempertahankan posisi retina",
      "Aqueous humor yang menyediakan nutrisi bagi kornea dan lensa",
      "Sklera yang melindungi bola mata dari kerusakan mekanis",
      "Iris yang mengatur intensitas cahaya masuk",
      "Retina yang mengubah cahaya menjadi impuls saraf"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nAqueous humor merupakan cairan bening yang mengandung nutrisi bagi lensa dan kornea. Fungsi tersebut berbeda dari vitreous humor yang berperan mempertahankan bentuk bola mata.",
    "visual": {
      "diagram": "eye",
      "part": "aqueous",
      "label": "Aqueous Humor (Bilik Depan)",
      "meshes": [
        "eye_cornea_l",
        "eye_iris_l",
        "eye_lens_l"
      ],
      "selectedMesh": "eye_cornea_l"
    }
  },
  {
    "id": 8,
    "section": "indera1",
    "sectionTitle": "Sistem Indera 1 (Mata & Kulit)",
    "text": "Ketika debu masuk ke lingkungan sekitar mata, tubuh memiliki mekanisme perlindungan untuk mempertahankan kelembapan permukaan mata sekaligus membantu membersihkan kotoran. Struktur aksesori yang menghasilkan dan mengalirkan air mata adalah...",
    "options": [
      "Alis mata yang menghalangi keringat",
      "Sklera yang mempertahankan bentuk bola mata",
      "Kelopak mata yang membatasi permukaan mata",
      "Kornea yang membantu memfokuskan cahaya",
      "Aparatus lakrimal yang menghasilkan dan mengalirkan air mata"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nAparatus lakrimal berfungsi menghasilkan dan mengalirkan air mata agar permukaan mata tetap lembap. Kelopak mata berfungsi melindungi mata dari kekeringan dan debu, sedangkan alis membantu melindungi mata dari keringat.",
    "visual": {
      "diagram": "eye_accessory",
      "part": "lacrimal",
      "label": "Aparatus Lakrimal",
      "meshes": [
        "eye_l"
      ],
      "selectedMesh": "eye_l"
    }
  },
  {
    "id": 9,
    "section": "indera1",
    "sectionTitle": "Sistem Indera 1 (Mata & Kulit)",
    "text": "Seorang pasien mengalami gangguan pada struktur aksesori mata yang normalnya membantu melindungi mata dari debu dan kekeringan melalui gerakan menutup permukaan mata. Struktur yang mengalami gangguan adalah...",
    "options": [
      "Alis yang melindungi mata dari keringat",
      "Aparatus lakrimal yang menghasilkan air mata",
      "Kelopak mata yang melindungi mata dari debu dan kekeringan",
      "Koroid yang menyediakan nutrisi bagi retina",
      "Pupil yang mengatur intensitas cahaya"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nKelopak mata atau palpebrae berfungsi melindungi mata dari debu dan kekeringan. Alis juga melindungi area mata, tetapi fungsi utamanya dalam materi adalah menghalangi keringat.",
    "visual": {
      "diagram": "eye_accessory",
      "part": "eyelid",
      "label": "Kelopak Mata (Palpebrae)",
      "meshes": [
        "eye_l"
      ],
      "selectedMesh": "eye_l"
    }
  },
  {
    "id": 10,
    "section": "indera1",
    "sectionTitle": "Sistem Indera 1 (Mata & Kulit)",
    "text": "Pada pemeriksaan anatomi, dosen menunjuk lapisan putih yang membentuk bagian luar bola mata. Mahasiswa diminta mengidentifikasi struktur yang menjaga bentuk mata, melindungi dari kerusakan mekanis, dan menjadi tempat melekatnya otot penggerak bola mata. Jawaban yang benar adalah...",
    "options": [
      "Sklera",
      "Retina",
      "Koroid",
      "Kornea",
      "Iris"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nSklera merupakan lapisan yang membantu menjaga bentuk bola mata, melindungi mata dari kerusakan mekanis, dan menjadi tempat melekatnya otot ekstrinsik yang menggerakkan bola mata.",
    "visual": {
      "diagram": "eye",
      "part": "sclera",
      "label": "Sklera (Lapisan Luar Bola Mata)",
      "meshes": [
        "eye_sclera_l",
        "eye_cornea_l",
        "eye_choroid_l"
      ],
      "selectedMesh": "eye_sclera_l"
    }
  },
  {
    "id": 11,
    "section": "indera1",
    "sectionTitle": "Sistem Indera 1 (Mata & Kulit)",
    "text": "Seorang mahasiswa diminta menyusun lapisan epidermis kulit berdasarkan urutan dari bagian paling luar hingga paling dalam. Urutan yang sesuai dengan materi adalah...",
    "options": [
      "Stratum basale, spinosum, granulosum, lusidum, korneum",
      "Stratum korneum, lusidum, granulosum, spinosum, basale",
      "Stratum granulosum, korneum, spinosum, basale, lusidum",
      "Stratum lusidum, basale, korneum, granulosum, spinosum",
      "Stratum spinosum, korneum, basale, lusidum, granulosum"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nUrutan lapisan epidermis dari luar ke dalam adalah stratum korneum, stratum lusidum, stratum granulosum, stratum spinosum, dan stratum basale. Susunan ini membantu mahasiswa mengenali lapisan epidermis berdasarkan kedalamannya.",
    "visual": {
      "diagram": "skin",
      "part": "epidermis",
      "label": "Epidermis (5 Stratum: Korneum → Basale)",
      "meshes": [
        "skin"
      ],
      "selectedMesh": "skin"
    }
  },
  {
    "id": 12,
    "section": "indera1",
    "sectionTitle": "Sistem Indera 1 (Mata & Kulit)",
    "text": "Seorang pasien mengalami perubahan kelenturan kulit akibat gangguan pada lapisan yang mengandung serat elastis, retikular, dan kolagen. Lapisan tersebut juga mengandung pembuluh darah, sel-sel imunitas kulit, dan folikel rambut. Struktur yang dimaksud adalah...",
    "options": [
      "Stratum korneum pada epidermis",
      "Lapisan hipodermis",
      "Lapisan stratum basale",
      "Lapisan epidermis secara keseluruhan",
      "Lapisan dermis"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nDermis merupakan lapisan kedua kulit yang terdiri dari pars papilare dan pars retikulare. Dermis mengandung serat elastis, retikular, kolagen, pembuluh darah, folikel rambut, dan komponen lain yang membantu mempertahankan kelenturan serta kondisi kulit.",
    "visual": {
      "diagram": "skin",
      "part": "dermis",
      "label": "Lapisan Dermis",
      "meshes": [
        "skin"
      ],
      "selectedMesh": "skin"
    }
  },
  {
    "id": 13,
    "section": "indera1",
    "sectionTitle": "Sistem Indera 1 (Mata & Kulit)",
    "text": "Seseorang mengalami gangguan pada lapisan kulit yang berada di bawah dermis. Hasil pemeriksaan menunjukkan berkurangnya jaringan lemak dan kemampuan tubuh mempertahankan panas. Lapisan yang kemungkinan mengalami gangguan adalah...",
    "options": [
      "Stratum spinosum",
      "Stratum basale",
      "Pars papilare dermis",
      "Hipodermis",
      "Stratum granulosum"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nHipodermis merupakan lapisan ketiga kulit yang berada di bawah dermis. Lapisan ini mengandung jaringan ikat longgar serta jaringan lemak dan berfungsi sebagai isolator panas tubuh.",
    "visual": {
      "diagram": "skin",
      "part": "hypodermis",
      "label": "Hipodermis (Subkutis)",
      "meshes": [
        "skin"
      ],
      "selectedMesh": "skin"
    }
  },
  {
    "id": 14,
    "section": "indera1",
    "sectionTitle": "Sistem Indera 1 (Mata & Kulit)",
    "text": "Seorang mahasiswa mengamati bahwa saat suhu tubuh meningkat, kulit mengeluarkan keringat sebagai bagian dari pengaturan suhu. Kelenjar yang bertanggung jawab terhadap proses tersebut adalah...",
    "options": [
      "Kelenjar lakrimal yang menghasilkan cairan pelindung",
      "Kelenjar sebasea yang mengeluarkan sebum",
      "Kelenjar mammae yang menghasilkan ASI",
      "Kelenjar adrenal yang menghasilkan hormon",
      "Kelenjar keringat yang berperan dalam pengaturan suhu tubuh"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nKelenjar keringat memiliki peranan dalam pengaturan suhu tubuh. Kelenjar ini berbeda dari kelenjar sebasea yang menghasilkan substansi berminyak berupa sebum untuk melembapkan kulit.",
    "visual": {
      "diagram": "skin",
      "part": "sweat_gland",
      "label": "Kelenjar Keringat (Termoregulasi)",
      "meshes": [
        "skin"
      ],
      "selectedMesh": "skin"
    }
  },
  {
    "id": 15,
    "section": "indera1",
    "sectionTitle": "Sistem Indera 1 (Mata & Kulit)",
    "text": "Seorang pasien memiliki kulit yang mudah terasa kering akibat berkurangnya substansi berminyak yang normalnya membantu menahan penguapan berlebihan. Komponen kulit yang paling berkaitan dengan kondisi tersebut adalah...",
    "options": [
      "Kelenjar keringat yang mengatur suhu tubuh",
      "Kelenjar sebasea yang menghasilkan sebum",
      "Folikel rambut yang membentuk batang rambut",
      "Sel imunitas yang terdapat di dermis",
      "Jaringan lemak yang terdapat pada hipodermis"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nKelenjar sebasea menghasilkan sebum yang mengandung antara lain trigliserida dan kolesterol. Sebum membantu melembapkan kulit serta menahan evaporasi berlebihan agar kulit tidak kering.",
    "visual": {
      "diagram": "skin",
      "part": "sebaceous_gland",
      "label": "Kelenjar Sebasea (Sekresi Sebum)",
      "meshes": [
        "skin"
      ],
      "selectedMesh": "skin"
    }
  },
  {
    "id": 16,
    "section": "indera1",
    "sectionTitle": "Sistem Indera 1 (Mata & Kulit)",
    "text": "Pada pemeriksaan histologi kulit, ditemukan jaringan yang tersusun atas dua bagian, yaitu pars papilare dan pars retikulare. Jaringan tersebut juga mengandung serat kolagen serta pembuluh darah. Identifikasi yang paling tepat adalah...",
    "options": [
      "Epidermis yang terdiri dari lima strata",
      "Hipodermis yang didominasi jaringan lemak",
      "Dermis yang memiliki dua bagian utama",
      "Stratum korneum yang berada paling luar",
      "Stratum basale yang berada paling dalam pada epidermis"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nDermis terdiri dari pars papilare dan pars retikulare. Lapisan ini mengandung serat elastis, retikular, kolagen, pembuluh darah, folikel rambut, serta sel-sel imunitas kulit.",
    "visual": {
      "diagram": "skin",
      "part": "dermis",
      "label": "Dermis (Pars Papilare & Pars Retikulare)",
      "meshes": [
        "skin"
      ],
      "selectedMesh": "skin"
    }
  },
  {
    "id": 17,
    "section": "indera1",
    "sectionTitle": "Sistem Indera 1 (Mata & Kulit)",
    "text": "Seorang pasien mengalami gangguan pada fungsi perlindungan kulit sehingga jaringan di bawahnya lebih mudah terpapar gesekan, agen infeksi, dan zat kimia. Kondisi ini menunjukkan bahwa kulit normalnya berfungsi untuk...",
    "options": [
      "Menghasilkan hormon yang mengendalikan seluruh metabolisme",
      "Melakukan pertukaran oksigen dan karbon dioksida",
      "Mengatur produksi sel darah di sumsum tulang",
      "Melindungi otot, tulang, dan organ dari berbagai gangguan",
      "Membentuk enzim untuk mencerna seluruh zat makanan"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nKulit merupakan organ terluar yang membatasi tubuh dengan lingkungan. Salah satu fungsinya adalah melindungi otot, tulang, dan organ tubuh dari gangguan mekanis, agen infeksi, serta paparan zat kimia.",
    "visual": null
  },
  {
    "id": 18,
    "section": "indera1",
    "sectionTitle": "Sistem Indera 1 (Mata & Kulit)",
    "text": "Dalam suatu kasus, seorang pasien mengalami kesulitan mempertahankan suhu tubuh karena fungsi kulit terganggu. Berdasarkan materi, fungsi kulit yang secara langsung berkaitan dengan kondisi tersebut adalah...",
    "options": [
      "Menganalisis bentuk dan intensitas cahaya",
      "Menjaga suhu tubuh tetap stabil",
      "Mengatur tekanan filtrasi di ginjal",
      "Menghasilkan impuls untuk pendengaran",
      "Menghasilkan hormon reproduksi"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nKulit mempunyai fungsi menjaga suhu tubuh tetap stabil. Selain itu, kulit berfungsi sebagai pelindung tubuh dari gangguan mekanis, zat kimia, dan agen infeksi.",
    "visual": null
  },
  {
    "id": 19,
    "section": "indera1",
    "sectionTitle": "Sistem Indera 1 (Mata & Kulit)",
    "text": "Seorang mahasiswa menjelaskan bahwa kulit merupakan batas terluar tubuh dengan lingkungan. Ia kemudian menyebutkan lapisan yang secara anatomi berada paling dalam di antara tiga lapisan utama kulit. Lapisan yang dimaksud adalah...",
    "options": [
      "Epidermis",
      "Stratum korneum",
      "Dermis",
      "Stratum granulosum",
      "Hipodermis"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nTiga lapisan utama kulit adalah epidermis, dermis, dan hipodermis. Epidermis berada paling luar, dermis merupakan lapisan kedua, sedangkan hipodermis merupakan lapisan ketiga yang terletak di bawah dermis.",
    "visual": {
      "diagram": "skin",
      "part": "hypodermis",
      "label": "Hipodermis (Lapisan Terdalam Kulit)",
      "meshes": [
        "skin"
      ],
      "selectedMesh": "skin"
    }
  },
  {
    "id": 20,
    "section": "indera1",
    "sectionTitle": "Sistem Indera 1 (Mata & Kulit)",
    "text": "Dalam pemeriksaan kulit, ditemukan penurunan produksi sebum. Mahasiswa diminta membedakan fungsi kelenjar yang menghasilkan sebum dengan kelenjar yang membantu pengaturan suhu tubuh. Pernyataan yang paling tepat adalah...",
    "options": [
      "Keduanya menghasilkan cairan yang sama untuk melindungi kulit",
      "Kelenjar keringat menghasilkan sebum, sedangkan sebasea menghasilkan keringat",
      "Sebasea mengatur suhu, sedangkan keringat mengatur warna kulit",
      "Sebasea menghasilkan sebum, sedangkan keringat membantu pengaturan suhu",
      "Keduanya hanya berfungsi menghasilkan lapisan pelindung dari debu"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nKelenjar sebasea menghasilkan sebum yang melembapkan kulit dan menahan penguapan berlebihan. Kelenjar keringat berperan dalam pengaturan suhu tubuh. Keduanya memiliki jenis sekresi dan fungsi yang berbeda.",
    "visual": {
      "diagram": "skin",
      "part": "sebaceous_gland",
      "label": "Kelenjar Sebasea vs Kelenjar Keringat",
      "meshes": [
        "skin"
      ],
      "selectedMesh": "skin"
    }
  },
  {
    "id": 21,
    "section": "indera2",
    "sectionTitle": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "text": "Seorang pasien masih dapat bernapas melalui hidung, tetapi kemampuan mengenali aroma makanan mengalami penurunan. Pemeriksaan menunjukkan adanya gangguan pada jalur penghantaran informasi bau menuju otak. Saraf yang paling berkaitan dengan proses tersebut adalah...",
    "options": [
      "Saraf olfaktorius",
      "Saraf optikus",
      "Saraf vestibulokoklear",
      "Saraf trigeminus",
      "Saraf fasialis"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nSaraf olfaktorius merupakan saraf yang berperan dalam sensasi penciuman. Partikel bau berikatan dengan reseptor olfaktori, kemudian menghasilkan sinyal elektrik yang dihantarkan melalui saraf olfaktorius menuju olfactory bulb dan diteruskan ke otak.",
    "visual": {
      "diagram": "nose",
      "part": "olfactory_nerve",
      "label": "Saraf Olfaktorius (N. I)",
      "meshes": [
        "nasal_concha",
        "cranial_nerves"
      ],
      "selectedMesh": "cranial_nerves"
    }
  },
  {
    "id": 22,
    "section": "indera2",
    "sectionTitle": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "text": "Seseorang memasuki ruangan yang memiliki aroma kuat. Partikel bau kemudian berikatan dengan reseptor pada epitel olfaktori dan menimbulkan rangsangan. Urutan penghantaran informasi yang paling sesuai dengan materi adalah...",
    "options": [
      "Olfactory bulb → reseptor → saraf olfaktorius → otak",
      "Saraf optik → retina → reseptor → korteks",
      "Reseptor olfaktori → saraf olfaktorius → olfactory bulb → otak",
      "Reseptor lidah → saraf olfaktorius → koklea → otak",
      "Epitel hidung → saraf pendengaran → olfactory bulb → otak"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nPartikel bau terlebih dahulu berikatan dengan reseptor pada epitel olfaktori. Sel reseptor kemudian teraktivasi, menghasilkan sinyal elektrik yang dihantarkan melalui saraf olfaktorius menuju olfactory bulb dan selanjutnya diteruskan ke otak.",
    "visual": {
      "diagram": "nose",
      "part": "olfactory_pathway",
      "label": "Epitel Olfaktori → Saraf → Olfactory Bulb",
      "meshes": [
        "nasal_concha",
        "cranial_nerves"
      ],
      "selectedMesh": "nasal_concha"
    }
  },
  {
    "id": 23,
    "section": "indera2",
    "sectionTitle": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "text": "Seorang mahasiswa memeriksa preparat hidung dan menemukan adanya rambut-rambut halus pada rongga hidung. Berdasarkan materi, fungsi utama struktur tersebut adalah...",
    "options": [
      "Menghasilkan impuls untuk mengenali rasa",
      "Menggetarkan gelombang suara sebelum masuk ke telinga",
      "Mengatur diameter saluran napas bagian bawah",
      "Menyerap atau menyaring kotoran yang masuk bersama udara",
      "Menghasilkan hormon untuk mengontrol pernapasan"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nRongga hidung memiliki rambut halus yang berfungsi menyerap atau menyaring kotoran yang masuk melalui sistem pernapasan. Hidung juga berfungsi sebagai organ penciuman dan saluran udara.",
    "visual": {
      "diagram": "nose",
      "part": "nasal_hairs",
      "label": "Rambut Halus / Vestibulum Hidung",
      "meshes": [
        "nasal_concha"
      ],
      "selectedMesh": "nasal_concha"
    }
  },
  {
    "id": 24,
    "section": "indera2",
    "sectionTitle": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "text": "Seorang mahasiswa diminta menjelaskan mengapa lidah dapat menjalankan beberapa peranan sekaligus. Ia menyebutkan fungsi sebagai alat pengecap, organ pencernaan, dan organ yang membantu proses berbicara. Pernyataan tersebut menunjukkan bahwa...",
    "options": [
      "Lidah hanya memiliki fungsi untuk membedakan rasa makanan",
      "Lidah merupakan organ yang hanya berperan saat proses menelan",
      "Lidah memiliki fungsi sensorik sekaligus berperan dalam pencernaan dan berbicara",
      "Lidah berfungsi menggantikan peranan gigi dalam seluruh proses pencernaan",
      "Lidah merupakan bagian dari sistem pernapasan yang menghasilkan udara"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nMateri menjelaskan tiga fungsi utama lidah, yaitu sebagai indra perasa, organ pencernaan yang membantu mencerna dan menelan makanan, serta organ yang berperan dalam proses berbicara.",
    "visual": null
  },
  {
    "id": 25,
    "section": "indera2",
    "sectionTitle": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "text": "Ketika memeriksa permukaan lidah, mahasiswa menemukan papila dengan bentuk menyerupai jamur yang tersebar di antara deretan papila filiformis. Jenis papila yang sedang diamati adalah...",
    "options": [
      "Papila vallate yang berbentuk seperti huruf V",
      "Papila foliat yang terdapat di bagian lateral",
      "Papila filiformis yang tersebar di seluruh permukaan",
      "Papila circumvallate yang berada di ujung lidah",
      "Papila fungiformis yang bentuknya menyerupai jamur"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nPapila fungiformis terletak menyebar di antara deretan filiformis dan memiliki bentuk menyerupai jamur. Papila circumvallate berbentuk seperti huruf V dan terletak di bagian terminal.",
    "visual": {
      "diagram": "tongue",
      "part": "fungiform",
      "label": "Papila Fungiformis",
      "meshes": [
        "tongue"
      ],
      "selectedMesh": "tongue"
    }
  },
  {
    "id": 26,
    "section": "indera2",
    "sectionTitle": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "text": "Seorang mahasiswa mengamati bagian ujung lidah dan membandingkannya dengan bagian pangkal. Berdasarkan pembagian daerah sensitif rasa pada materi, rasa yang terutama dikaitkan dengan bagian ujung atau apeks lidah adalah...",
    "options": [
      "Rasa pahit",
      "Rasa asam",
      "Rasa manis",
      "Rasa pedas",
      "Rasa gurih"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nPada pembagian daerah sensitif rasa yang disajikan dalam PPT, rasa manis ditempatkan pada ujung atau apeks lidah. Rasa asin berada pada ujung dan sisi kanan-kiri, rasa asam di sisi kanan-kiri, sedangkan rasa pahit pada bagian pangkal.",
    "visual": {
      "diagram": "tongue",
      "part": "sweet_apex",
      "label": "Apeks Lidah (Area Rasa Manis)",
      "meshes": [
        "tongue"
      ],
      "selectedMesh": "tongue"
    }
  },
  {
    "id": 27,
    "section": "indera2",
    "sectionTitle": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "text": "Ketika melakukan pengamatan, mahasiswa menemukan papila yang terletak pada bagian terminal lidah dengan bentuk menyerupai huruf V. Struktur yang dimaksud adalah...",
    "options": [
      "Papila fungiformis",
      "Papila filiformis",
      "Papila foliat",
      "Papila circumvallate atau vallate",
      "Papila basalis"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nPapila circumvallate atau vallate terletak pada bagian terminal lidah dan mempunyai bentuk seperti huruf V. Papila fungiformis berbentuk jamur, sedangkan filiformis menyebar di seluruh permukaan.",
    "visual": {
      "diagram": "tongue",
      "part": "circumvallate",
      "label": "Papila Circumvallata (Bentuk V)",
      "meshes": [
        "tongue"
      ],
      "selectedMesh": "tongue"
    }
  },
  {
    "id": 28,
    "section": "indera2",
    "sectionTitle": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "text": "Seorang pasien mengalami penurunan kemampuan mengecap berbagai rasa. Mahasiswa diminta mengidentifikasi struktur yang menjadi dasar pengenalan berbagai macam rasa pada lidah. Struktur yang paling tepat adalah...",
    "options": [
      "Alveolus",
      "Membran basilaris",
      "Papila",
      "Olfactory bulb",
      "Membran timpani"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nMateri menjelaskan bahwa segala macam rasa dapat dikenali karena adanya papila. Sebagian besar papila memiliki taste bud yang menjadi tempat interaksi zat dengan reseptor pengecap.",
    "visual": {
      "diagram": "tongue",
      "part": "papillae",
      "label": "Papila & Taste Buds",
      "meshes": [
        "tongue"
      ],
      "selectedMesh": "tongue"
    }
  },
  {
    "id": 29,
    "section": "indera2",
    "sectionTitle": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "text": "Ketika seseorang memakan makanan tertentu, zat di dalam makanan berinteraksi dengan reseptor pengecap. Rangsangan kemudian diubah menjadi sinyal yang diteruskan ke sistem saraf pusat. Proses perubahan rangsangan menjadi sinyal tersebut disebut...",
    "options": [
      "Filtrasi",
      "Reabsorpsi",
      "Ventilasi",
      "Peristaltik",
      "Transduksi sinyal"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nDalam proses pengecapan, substansi berikatan dengan reseptor pada taste bud. Interaksi ini memicu signal transduction, kemudian rangsangan diteruskan melalui sistem saraf pusat sehingga seseorang dapat merasakan makanan dan minuman.",
    "visual": null
  },
  {
    "id": 30,
    "section": "indera2",
    "sectionTitle": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "text": "Seorang mahasiswa diminta mengidentifikasi bagian lidah berdasarkan anatomi dasar. Ia menemukan bagian paling depan yang disebut juga ujung lidah. Nama bagian tersebut adalah...",
    "options": [
      "Fundus linguae",
      "Radix linguae",
      "Corpus linguae",
      "Apex linguae",
      "Sulcus terminalis"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nBagian-bagian lidah dalam materi terdiri dari pangkal lidah, badan lidah, dan apex atau ujung lidah. Apex merupakan bagian ujung lidah.",
    "visual": {
      "diagram": "tongue",
      "part": "sweet_apex",
      "label": "Apex Linguae (Ujung Lidah)",
      "meshes": [
        "tongue"
      ],
      "selectedMesh": "tongue"
    }
  },
  {
    "id": 31,
    "section": "indera2",
    "sectionTitle": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "text": "Seorang pasien dapat mendengar suara dari lingkungan, tetapi mengalami gangguan ketika getaran harus diteruskan dari telinga luar menuju telinga dalam. Bagian telinga yang paling berkaitan dengan penghantaran bunyi melalui tiga tulang pendengaran adalah...",
    "options": [
      "Telinga luar",
      "Telinga tengah",
      "Telinga dalam",
      "Organ Corti",
      "Skala media"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nTelinga tengah berfungsi menghantarkan bunyi dari telinga luar menuju telinga dalam. Bagian ini terdiri atas tiga tulang pendengaran, yaitu malleus, incus, dan stapes.",
    "visual": {
      "diagram": "ear",
      "part": "middle_ear",
      "label": "Telinga Tengah (Kavum Timpani & Osikula)"
    }
  },
  {
    "id": 32,
    "section": "indera2",
    "sectionTitle": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "text": "Saat suara berasal dari lingkungan luar, bagian telinga yang pertama kali menerima dan mengarahkan rangsangan bunyi menuju saluran telinga adalah...",
    "options": [
      "Organ Corti yang menangkap getaran cairan koklea",
      "Stapes yang meneruskan getaran ke koklea",
      "Membran timpani yang menghasilkan persepsi suara",
      "Koklea yang mengumpulkan suara dari lingkungan",
      "Pinna atau auricle yang mengumpulkan suara menuju saluran telinga"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nPinna atau auricle merupakan daun telinga yang berbentuk kartilago terbalut kulit. Fungsinya mengumpulkan suara dan mengarahkannya menuju external acoustic meatus atau saluran telinga.",
    "visual": {
      "diagram": "ear",
      "part": "pinna",
      "label": "Pinna / Auricle (Daun Telinga)"
    }
  },
  {
    "id": 33,
    "section": "indera2",
    "sectionTitle": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "text": "Seorang mahasiswa melihat preparat telinga dan menemukan tiga tulang kecil yang tersusun dalam telinga tengah. Urutan nama tulang pendengaran tersebut dari bagian luar menuju bagian dalam adalah...",
    "options": [
      "Stapes → malleus → incus",
      "Incus → stapes → malleus",
      "Malleus → incus → stapes",
      "Malleus → stapes → incus",
      "Incus → malleus → stapes"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nTelinga tengah terdiri dari tiga tulang pendengaran, yaitu malleus, incus, dan stapes. Ketiganya menghantarkan getaran suara dari membran timpani menuju telinga dalam.",
    "visual": {
      "diagram": "ear",
      "part": "ossicles",
      "label": "Tulang Pendengaran (Malleus · Incus · Stapes)"
    }
  },
  {
    "id": 34,
    "section": "indera2",
    "sectionTitle": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "text": "Seorang pasien mengalami gangguan pada membran yang menjadi batas antara telinga luar dan telinga tengah. Membran tersebut normalnya menerima gelombang bunyi dan mengalami getaran. Struktur yang dimaksud adalah...",
    "options": [
      "Membran basilaris",
      "Membran timpani",
      "Membran oval koklea",
      "Membran skala vestibuli",
      "Membran organ olfaktori"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nMembran timpani merupakan batas yang memisahkan telinga luar dari telinga tengah. Fungsinya menerima gelombang bunyi dan bergetar sebagai tahap awal penghantaran suara menuju tulang pendengaran.",
    "visual": {
      "diagram": "ear",
      "part": "tympanic_membrane",
      "label": "Membran Timpani (Gendang Telinga)"
    }
  },
  {
    "id": 35,
    "section": "indera2",
    "sectionTitle": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "text": "Pemeriksaan struktur telinga menunjukkan adanya tiga kompartemen longitudinal yang berisi cairan di dalam koklea. Mahasiswa diminta menyebutkan ketiga kompartemen tersebut. Jawaban yang tepat adalah...",
    "options": [
      "Skala media, vestibulum, dan saluran telinga",
      "Skala timpani, pinna, dan skala media",
      "Skala vestibuli, skala media, dan skala timpani",
      "Malleus, incus, dan stapes",
      "Koklea, vestibula, dan membran timpani"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nKoklea memiliki tiga kompartemen longitudinal, yaitu skala vestibuli, skala media, dan skala timpani. Ketiganya berisi cairan yang berperan dalam proses penerimaan dan penghantaran getaran suara.",
    "visual": {
      "diagram": "cochlea",
      "part": "compartments",
      "label": "3 Kompartemen Koklea (Skala Vestibuli, Media & Timpani)"
    }
  },
  {
    "id": 36,
    "section": "indera2",
    "sectionTitle": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "text": "Pada suatu pemeriksaan anatomi telinga, ditemukan bahwa cairan pada dua kompartemen koklea memiliki jenis yang sama, sedangkan kompartemen ketiga memiliki jenis cairan berbeda. Pernyataan yang sesuai dengan materi adalah...",
    "options": [
      "Skala vestibuli dan timpani berisi perilimfe, sedangkan media berisi endolimfe",
      "Skala media dan timpani berisi perilimfe, sedangkan vestibuli berisi endolimfe",
      "Ketiga skala berisi endolimfe dengan konsentrasi berbeda",
      "Ketiga skala berisi perilimfe tanpa perbedaan komposisi",
      "Skala vestibuli berisi endolimfe, sedangkan dua lainnya berisi darah"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nCairan pada skala vestibuli dan skala timpani disebut perilimfe. Sementara itu, cairan yang terdapat pada skala media disebut endolimfe. Perbedaan ini merupakan bagian dari struktur fungsional koklea.",
    "visual": {
      "diagram": "cochlea",
      "part": "fluids",
      "label": "Perilimfe & Endolimfe Koklea"
    }
  },
  {
    "id": 37,
    "section": "indera2",
    "sectionTitle": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "text": "Seorang mahasiswa mengamati bagian koklea yang mengandung reseptor pendengaran dan terletak di atas membran basilaris. Struktur yang sedang diamati adalah...",
    "options": [
      "Membran timpani",
      "Pinna",
      "Malleus",
      "Organ Corti",
      "Saluran akustik eksternal"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nOrgan Corti terdiri dari reseptor pendengaran dan terletak pada membran basilaris. Bagian ini berperan dalam mengubah rangsangan mekanis akibat getaran menjadi sinyal yang dapat diteruskan ke sistem saraf pusat.",
    "visual": {
      "diagram": "cochlea",
      "part": "organ_of_corti",
      "label": "Organ Corti (pada Membran Basilaris)"
    }
  },
  {
    "id": 38,
    "section": "indera2",
    "sectionTitle": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "text": "Seorang pasien mengalami gangguan pendengaran setelah proses penghantaran bunyi berjalan normal dari daun telinga, saluran telinga, membran timpani, dan tulang pendengaran. Namun, rangsangan tidak dapat diproses secara optimal pada bagian yang menerima getaran di telinga dalam. Struktur yang paling berkaitan adalah...",
    "options": [
      "Pinna",
      "External acoustic meatus",
      "Malleus",
      "Membran timpani",
      "Koklea dan organ Corti"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nTelinga dalam terdiri dari koklea dan organ Corti. Bagian ini menerima getaran yang dihantarkan telinga tengah, kemudian pergerakan cairan koklea menggerakkan sel rambut sehingga terjadi pelepasan neurotransmiter dan persepsi suara.",
    "visual": {
      "diagram": "ear",
      "part": "inner_ear",
      "label": "Telinga Dalam (Koklea & Organ Corti)"
    }
  },
  {
    "id": 39,
    "section": "indera2",
    "sectionTitle": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "text": "Dalam suatu kasus, gelombang bunyi telah mencapai telinga tengah dan menyebabkan tulang pendengaran bergetar. Tahap berikutnya yang paling sesuai dengan proses pendengaran pada materi adalah...",
    "options": [
      "Gelombang langsung diteruskan ke papila lidah",
      "Cairan koklea bergerak dan menyebabkan pergerakan sel rambut",
      "Rangsangan diteruskan menuju reseptor olfaktori",
      "Air mata dihasilkan untuk memperkuat gelombang bunyi",
      "Cairan vitreous humor berubah menjadi impuls suara"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nSetelah getaran dihantarkan melalui tulang pendengaran, terjadi pergerakan cairan dalam koklea. Pergerakan tersebut menggerakkan sel rambut, memicu pelepasan neurotransmiter, dan akhirnya menghasilkan persepsi suara.",
    "visual": {
      "diagram": "cochlea",
      "part": "hair_cells",
      "label": "Sel Rambut & Pergerakan Cairan Koklea"
    }
  },
  {
    "id": 40,
    "section": "indera2",
    "sectionTitle": "Sistem Indera 2 (Hidung, Lidah & Telinga)",
    "text": "Seorang mahasiswa diminta membandingkan fungsi tiga bagian telinga. Ia menyimpulkan bahwa telinga luar menerima bunyi, telinga tengah menghantarkan getaran, sedangkan telinga dalam menerima getaran dari telinga tengah. Pernyataan tersebut menunjukkan pembagian fungsi berdasarkan...",
    "options": [
      "Letak dan peranan masing-masing bagian telinga",
      "Perbedaan jenis hormon pada setiap bagian telinga",
      "Jumlah papila yang terdapat dalam organ pendengaran",
      "Jenis cairan yang terdapat pada rongga hidung",
      "Perbedaan jumlah tulang pada seluruh organ indera"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nTelinga luar menerima rangsangan bunyi dari lingkungan. Telinga tengah menghantarkan bunyi melalui tulang pendengaran, sedangkan telinga dalam menerima getaran yang diteruskan dari telinga tengah melalui koklea dan organ Corti.",
    "visual": {
      "diagram": "ear",
      "part": "all_parts",
      "label": "Telinga Luar, Tengah & Dalam"
    }
  },
  {
    "id": 41,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Seorang pria menjalani pemeriksaan kesuburan. Hasil pemeriksaan menunjukkan bahwa produksi sperma dan hormon testosteron mengalami penurunan akibat gangguan pada organ penghasilnya. Organ yang paling mungkin mengalami gangguan adalah...",
    "options": [
      "Testis yang menghasilkan sperma dan testosteron",
      "Epididimis yang menyimpan sperma sementara",
      "Vas deferens yang menghubungkan epididimis dengan uretra",
      "Vesika seminalis yang menghasilkan cairan mengandung fruktosa",
      "Kelenjar prostat yang menghasilkan cairan bersifat basa"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nTestis merupakan kelenjar kelamin laki-laki yang berfungsi menghasilkan sperma dan hormon testosteron. Epididimis memiliki fungsi menyimpan sperma sementara serta membantu proses pematangan sperma melalui penyerapan cairan.",
    "visual": {
      "diagram": "repro_male",
      "part": "testis",
      "label": "Testis",
      "meshes": [
        "testis",
        "prostate",
        "reproductive",
        "bladder"
      ],
      "selectedMesh": "testis"
    }
  },
  {
    "id": 42,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Dalam pemeriksaan saluran reproduksi pria, ditemukan adanya sperma yang telah diproduksi oleh testis tetapi tidak mengalami proses penyimpanan sementara dan pengentalan sebagaimana normalnya. Bagian yang paling mungkin mengalami gangguan adalah...",
    "options": [
      "Vasa eferentia yang menghubungkan saluran reproduksi",
      "Uretra yang mengalirkan urine dan sperma",
      "Epididimis yang menyimpan dan membantu pengentalan sperma",
      "Penis yang berfungsi memasukkan sperma ke saluran reproduksi wanita",
      "Vesika seminalis yang menghasilkan cairan semen"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nEpididimis berfungsi mengabsorpsi cairan sehingga sperma menjadi lebih kental serta menyimpannya sementara selama kurang lebih tiga minggu. Gangguan pada bagian ini dapat menghambat fungsi penyimpanan sperma.",
    "visual": {
      "diagram": "repro_male",
      "part": "epididymis",
      "label": "Epididimis",
      "meshes": [
        "testis",
        "reproductive"
      ],
      "selectedMesh": "testis"
    }
  },
  {
    "id": 43,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Seorang mahasiswa diminta menelusuri jalur sperma setelah disimpan sementara di epididimis. Ia menemukan saluran yang menghubungkan epididimis dengan uretra pada penis dan pada ujungnya terdapat saluran ejakulasi. Struktur yang dimaksud adalah...",
    "options": [
      "Vasa eferentia",
      "Vesika seminalis",
      "Vas deferens",
      "Kelenjar prostat",
      "Kelenjar Cowper"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nVas deferens merupakan saluran yang menghubungkan epididimis dengan uretra pada penis. Pada bagian ujungnya terdapat saluran ejakulasi. Vasa eferentia memiliki fungsi menampung sperma sebelum masuk ke epididimis.",
    "visual": {
      "diagram": "repro_male",
      "part": "vas_deferens",
      "label": "Vas Deferens",
      "meshes": [
        "reproductive",
        "testis",
        "prostate"
      ],
      "selectedMesh": "reproductive"
    }
  },
  {
    "id": 44,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Dalam suatu kasus, cairan semen memiliki kandungan nutrisi yang kurang memadai untuk mendukung sperma sebelum membuahi ovum. Kelenjar yang menghasilkan cairan mengandung fruktosa, asam askorbat, dan asam amino kemungkinan mengalami gangguan. Kelenjar tersebut adalah...",
    "options": [
      "Kelenjar prostat",
      "Kelenjar Cowper",
      "Testis",
      "Vesika seminalis",
      "Epididimis"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nVesika seminalis menghasilkan cairan lendir yang mengandung fruktosa, asam askorbat, dan asam amino. Cairan ini menjadi makanan sekaligus pelindung sperma sebelum membuahi ovum.",
    "visual": {
      "diagram": "repro_male",
      "part": "seminal_vesicle",
      "label": "Vesika Seminalis",
      "meshes": [
        "reproductive",
        "prostate",
        "bladder"
      ],
      "selectedMesh": "reproductive"
    }
  },
  {
    "id": 45,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Seorang pria mengalami gangguan pada kelenjar tambahan reproduksi yang menyebabkan cairan semen kurang mampu menetralkan kondisi asam pada cairan vagina. Akibatnya, pergerakan sperma menjadi kurang optimal. Kelenjar yang kemungkinan mengalami gangguan adalah...",
    "options": [
      "Vesika seminalis yang menyediakan fruktosa",
      "Kelenjar Cowper yang menghasilkan cairan pelicin",
      "Epididimis yang menyimpan sperma sementara",
      "Testis yang menghasilkan hormon testosteron",
      "Kelenjar prostat yang menghasilkan cairan basa"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nKelenjar prostat menghasilkan cairan bersifat basa yang berfungsi menetralkan sifat asam pada cairan vagina sehingga sperma dapat bergerak lebih aktif. Fungsi ini berbeda dengan vesika seminalis dan kelenjar Cowper.",
    "visual": {
      "diagram": "repro_male",
      "part": "prostate",
      "label": "Kelenjar Prostat",
      "meshes": [
        "prostate",
        "bladder",
        "reproductive"
      ],
      "selectedMesh": "prostate"
    }
  },
  {
    "id": 46,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Dalam pemeriksaan organ reproduksi pria, ditemukan gangguan pada pengeluaran cairan pelicin yang normalnya dihasilkan oleh kelenjar tambahan. Bagian yang paling sesuai dengan gambaran tersebut adalah...",
    "options": [
      "Kelenjar Cowper atau bulbouretralis",
      "Vesika seminalis",
      "Kelenjar prostat",
      "Testis",
      "Epididimis"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nKelenjar Cowper atau bulbouretralis berfungsi menghasilkan cairan pelicin. Vesika seminalis menghasilkan cairan yang mengandung nutrisi bagi sperma, sedangkan prostat menghasilkan cairan basa.",
    "visual": {
      "diagram": "repro_male",
      "part": "cowper",
      "label": "Kelenjar Cowper (Bulbouretralis)",
      "meshes": [
        "prostate",
        "reproductive"
      ],
      "selectedMesh": "reproductive"
    }
  },
  {
    "id": 47,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Pada proses fertilisasi, sperma harus mampu menembus lapisan pelindung ovum. Bagian kepala sperma memiliki komponen yang mengandung enzim untuk membantu proses tersebut. Komponen yang dimaksud adalah...",
    "options": [
      "Badan sperma yang kaya mitokondria",
      "Ekor sperma yang menghasilkan cairan semen",
      "Akrosom yang mengandung enzim untuk menembus pelindung ovum",
      "Nukleus yang menghasilkan hormon reproduksi",
      "Epididimis yang membantu pergerakan sperma"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nAkrosom merupakan bagian sperma yang mengandung enzim untuk membantu menembus lapisan pelindung ovum. Badan sperma memiliki banyak mitokondria yang menghasilkan energi untuk pergerakan sperma.",
    "visual": {
      "diagram": "sperm",
      "part": "acrosome",
      "label": "Akrosom (Enzim Penembus Ovum)"
    }
  },
  {
    "id": 48,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Seorang mahasiswa mengamati struktur sperma dan menemukan bagian yang memiliki banyak mitokondria. Ia diminta menghubungkan struktur tersebut dengan fungsi fisiologisnya. Hubungan yang paling tepat adalah...",
    "options": [
      "Menghasilkan enzim untuk membentuk hormon testosteron",
      "Membantu penyimpanan sperma dalam saluran reproduksi",
      "Menghasilkan cairan basa untuk menetralkan vagina",
      "Menghasilkan energi yang diperlukan untuk pergerakan sperma",
      "Menghasilkan nutrisi untuk perkembangan ovum"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nBadan sperma banyak mengandung mitokondria yang berfungsi menghasilkan energi untuk pergerakan sperma. Sementara itu, akrosom mengandung enzim untuk membantu menembus lapisan pelindung ovum.",
    "visual": {
      "diagram": "sperm",
      "part": "midpiece",
      "label": "Badan Sperma (Mitokondria Penghasil ATP)"
    }
  },
  {
    "id": 49,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Seorang pasien mengalami gangguan pada organ reproduksi wanita yang menyebabkan produksi ovum serta sekresi estrogen dan progesteron menurun. Organ yang kemungkinan mengalami gangguan adalah...",
    "options": [
      "Uterus",
      "Vagina",
      "Oviduk",
      "Ovarium",
      "Serviks"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nOvarium merupakan kelenjar kelamin wanita yang memproduksi ovum serta menyekresi hormon estrogen dan progesteron. Uterus menjadi tempat perkembangan embrio, sedangkan oviduk menyalurkan sel telur menuju uterus.",
    "visual": {
      "diagram": "repro_female",
      "part": "ovary",
      "label": "Ovarium",
      "meshes": [
        "ovary_l",
        "ovary_r",
        "fallopian_tubes",
        "uterus",
        "vagina"
      ],
      "selectedMesh": "ovary_l"
    }
  },
  {
    "id": 50,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Pada pemeriksaan sistem reproduksi wanita, ditemukan gangguan pada saluran yang seharusnya membawa sel telur menuju uterus melalui gerakan peristaltik dan bantuan silia pada dindingnya. Struktur yang dimaksud adalah...",
    "options": [
      "Uterus",
      "Ovarium",
      "Vagina",
      "Vulva",
      "Oviduk atau tuba Fallopii"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nOviduk atau tuba Fallopii berfungsi menyalurkan sel telur ke uterus. Pergerakan tersebut dibantu gerakan peristaltik dan silia pada dinding saluran.",
    "visual": {
      "diagram": "repro_female",
      "part": "fallopian",
      "label": "Oviduk / Tuba Fallopii",
      "meshes": [
        "ovary_l",
        "ovary_r",
        "fallopian_tubes",
        "uterus",
        "vagina"
      ],
      "selectedMesh": "fallopian_tubes"
    }
  },
  {
    "id": 51,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Seorang mahasiswa diminta menentukan organ reproduksi wanita yang menjadi tempat perkembangan embrio. Ia juga menjelaskan bahwa organ tersebut dapat mengalami pembesaran volume yang sangat besar selama kehamilan. Organ yang dimaksud adalah...",
    "options": [
      "Uterus",
      "Ovarium",
      "Oviduk",
      "Vagina",
      "Labium minor"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nUterus atau rahim merupakan tempat berkembangnya embrio. Dalam materi disebutkan bahwa volume uterus dapat mengembang hingga sekitar 500 kali selama kehamilan.",
    "visual": {
      "diagram": "repro_female",
      "part": "uterus",
      "label": "Uterus (Rahim)",
      "meshes": [
        "ovary_l",
        "ovary_r",
        "fallopian_tubes",
        "uterus",
        "vagina"
      ],
      "selectedMesh": "uterus"
    }
  },
  {
    "id": 52,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Seorang mahasiswa mempelajari fungsi vagina dan diminta memilih pernyataan yang tidak menyimpang dari materi. Pernyataan yang paling tepat adalah...",
    "options": [
      "Menghasilkan ovum dan hormon estrogen",
      "Menjadi saluran pengeluaran urine pada wanita",
      "Menjadi tempat penis saat kopulasi dan jalan keluar bayi saat kelahiran",
      "Menyimpan sperma selama tiga minggu",
      "Menghasilkan cairan basa untuk menetralkan cairan vagina"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nVagina merupakan tempat penis pada saat kopulasi dan menjadi jalan keluar bayi pada proses kelahiran. Ovarium menghasilkan ovum dan hormon, sedangkan uretra merupakan saluran pengeluaran urine.",
    "visual": {
      "diagram": "repro_female",
      "part": "vagina",
      "label": "Vagina",
      "meshes": [
        "uterus",
        "vagina",
        "fallopian_tubes"
      ],
      "selectedMesh": "vagina"
    }
  },
  {
    "id": 53,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Pada pemeriksaan anatomi, seorang mahasiswa diminta mengidentifikasi bagian genitalia luar wanita yang terdiri dari labium mayor dan labium minor. Struktur yang dimaksud adalah...",
    "options": [
      "Oviduk",
      "Vulva",
      "Uterus",
      "Ovarium",
      "Vagina"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nVulva merupakan bagian organ kelamin luar wanita yang terdiri atas labium mayor atau bibir besar serta labium minor atau bibir kecil. Bagian lain dalam materi meliputi klitoris, lubang saluran kencing, dan lubang vagina.",
    "visual": {
      "diagram": "repro_female",
      "part": "vulva",
      "label": "Vulva (Genitalia Eksterna)",
      "meshes": [
        "vagina",
        "uterus"
      ],
      "selectedMesh": "vagina"
    }
  },
  {
    "id": 54,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Seorang wanita tidak mengalami fertilisasi setelah proses ovulasi. Berdasarkan materi, korpus luteum kemudian mengalami perubahan menjadi korpus albicans. Dampak utama perubahan tersebut terhadap siklus menstruasi adalah...",
    "options": [
      "Produksi estrogen dan progesteron meningkat terus-menerus",
      "Endometrium semakin menebal dan tidak mengalami perubahan",
      "Kadar hormon reproduksi meningkat sehingga menstruasi tertunda",
      "Produksi estrogen dan progesteron berhenti sehingga endometrium meluruh",
      "Ovarium berhenti menghasilkan ovum secara permanen"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nJika fertilisasi tidak terjadi, korpus luteum akan mengkerut menjadi korpus albicans. Produksi estrogen dan progesteron terhenti, sehingga penurunan kedua hormon tersebut menyebabkan peluruhan endometrium yang ditandai perdarahan menstruasi.",
    "visual": null
  },
  {
    "id": 55,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Dalam pemeriksaan siklus menstruasi, seorang mahasiswa diminta mengidentifikasi fase yang terjadi setelah fase folikuler dan sebelum fase luteal. Fase yang dimaksud adalah...",
    "options": [
      "Fase menstruasi",
      "Fase implantasi",
      "Fase pascamenopause",
      "Fase proliferasi akhir",
      "Fase ovulasi"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nMateri menyebutkan fase menstruasi, fase praovulasi atau folikuler, fase ovulasi, dan fase luteal atau pascaovulasi. Fase ovulasi berada setelah fase folikuler dan sebelum fase luteal.",
    "visual": null
  },
  {
    "id": 56,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Seorang mahasiswa menjelaskan bahwa proses reproduksi seksual diawali dengan pertemuan dua gamet yang kemudian menghasilkan zigot. Kombinasi sel yang tepat untuk proses fertilisasi tersebut adalah...",
    "options": [
      "Ovum dan sperma",
      "Ovum dan korpus luteum",
      "Sperma dan endometrium",
      "Ovarium dan uterus",
      "Folikel dan epididimis"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nFertilisasi merupakan proses penyatuan ovum dan sperma sehingga terbentuk zigot. Materi menjelaskan bahwa reproduksi manusia berlangsung secara seksual dengan melibatkan dua jenis kelamin.",
    "visual": null
  },
  {
    "id": 57,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Pada proses pembentukan sel kelamin wanita, mahasiswa mengamati diagram oogenesis. Proses tersebut berkaitan dengan pembentukan gamet wanita yang nantinya dapat berperan dalam fertilisasi. Sel kelamin yang dihasilkan melalui proses tersebut adalah...",
    "options": [
      "Sperma",
      "Testosteron",
      "Ovum",
      "Semen",
      "Zigot"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nOogenesis merupakan proses pembentukan sel kelamin wanita atau ovum. Berbeda dari spermatogenesis yang menghasilkan sperma, oogenesis berlangsung dalam sistem reproduksi wanita.",
    "visual": null
  },
  {
    "id": 58,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Seorang pasien didiagnosis mengalami kriptokordisme. Berdasarkan materi sistem reproduksi, kondisi tersebut paling tepat diartikan sebagai...",
    "options": [
      "Peradangan pada kelenjar prostat",
      "Gangguan penyimpanan sperma dalam epididimis",
      "Peradangan pada saluran reproduksi wanita",
      "Kegagalan testis turun dari rongga perut menuju skrotum",
      "Pertumbuhan jaringan endometrium di luar uterus"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nKriptokordisme merupakan kondisi gagal turunnya testis dari rongga perut menuju skrotum sewaktu lahir. Kondisi ini berbeda dari orkitis yang merupakan peradangan testis.",
    "visual": {
      "diagram": "repro_male",
      "part": "testis",
      "label": "Testis (Gagal Turun ke Skrotum)",
      "meshes": [
        "testis",
        "reproductive"
      ],
      "selectedMesh": "testis"
    }
  },
  {
    "id": 59,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Seorang pria mengalami peradangan pada testis setelah terinfeksi Mumpsvirus. Berdasarkan materi, istilah gangguan yang paling sesuai adalah...",
    "options": [
      "Epididimitis",
      "Prostatitis",
      "Infertilitas",
      "Endometriosis",
      "Orkitis"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nOrkitis merupakan peradangan pada testis yang dalam materi dikaitkan dengan Mumpsvirus. Epididimitis adalah peradangan epididimis, sedangkan prostatitis merupakan peradangan kelenjar prostat.",
    "visual": {
      "diagram": "repro_male",
      "part": "testis",
      "label": "Testis (Orkitis)",
      "meshes": [
        "testis",
        "reproductive"
      ],
      "selectedMesh": "testis"
    }
  },
  {
    "id": 60,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Seorang wanita mengalami nyeri saat menstruasi. Pemeriksaan menemukan adanya jaringan endometrium yang tumbuh di luar uterus. Kondisi tersebut dikenal sebagai...",
    "options": [
      "Amenore",
      "Endometriosis",
      "PMS",
      "Kriptokordisme",
      "Epididimitis"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nEndometriosis merupakan kondisi adanya jaringan endometrium di luar uterus yang dapat menyebabkan rasa nyeri saat menstruasi. Amenore berarti tidak terjadinya menstruasi dalam waktu yang lama.",
    "visual": {
      "diagram": "repro_female",
      "part": "uterus_ectopic",
      "label": "Endometrium Ektopik di Luar Uterus",
      "meshes": [
        "uterus",
        "ovary_l",
        "fallopian_tubes"
      ],
      "selectedMesh": "uterus"
    }
  },
  {
    "id": 61,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Seorang pasien tidak mengalami menstruasi dalam waktu yang lama. Berdasarkan materi gangguan sistem reproduksi, kondisi tersebut paling tepat disebut...",
    "options": [
      "Infertilitas",
      "PMS",
      "Orkitis",
      "Amenore",
      "Endometriosis"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nAmenore adalah tidak terjadinya menstruasi dalam waktu yang lama. Istilah ini berbeda dari infertilitas yang berkaitan dengan ketidakmampuan menghasilkan gamet atau keturunan.",
    "visual": null
  },
  {
    "id": 62,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Seorang pria mengalami peradangan pada epididimis setelah infeksi bakteri. Berdasarkan materi, dua agen penyebab yang dikaitkan dengan kondisi tersebut adalah...",
    "options": [
      "HIV dan Herpes simplex virus",
      "Neisseria gonorrhoeae dan Treponema pallidum",
      "Mumpsvirus dan HIV",
      "E. coli dan Chlamydia",
      "Mycobacterium tuberculosis dan Candida"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nEpididimitis merupakan peradangan epididimis yang dalam materi dikaitkan dengan E. coli dan Chlamydia. Kondisi ini harus dibedakan dari orkitis dan prostatitis berdasarkan organ yang mengalami peradangan.",
    "visual": {
      "diagram": "repro_male",
      "part": "epididymis",
      "label": "Epididimis (Epididimitis)",
      "meshes": [
        "testis",
        "reproductive"
      ],
      "selectedMesh": "testis"
    }
  },
  {
    "id": 63,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Dalam suatu pemeriksaan kesehatan reproduksi, seorang pasien didiagnosis mengalami gonorrhea. Berdasarkan tabel penyakit menular seksual pada materi, penyebab penyakit tersebut adalah...",
    "options": [
      "HIV",
      "Treponema pallidum",
      "Herpes simplex virus",
      "Chlamydia trachomatis",
      "Neisseria gonorrhoeae"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nGonorrhea atau gonore disebabkan oleh bakteri Neisseria gonorrhoeae. Materi juga mencantumkan Chlamydia trachomatis sebagai penyebab chlamydia dan Treponema pallidum sebagai penyebab sifilis.",
    "visual": null
  },
  {
    "id": 64,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Seorang mahasiswa membandingkan beberapa penyakit menular seksual. Ia menemukan bahwa HIV dikaitkan dengan penurunan sistem imun tubuh. Penyakit yang dimaksud dalam tabel adalah...",
    "options": [
      "Sifilis",
      "Herpes genital",
      "Chlamydia",
      "Gonorrhea",
      "AIDS"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nMateri mencantumkan HIV sebagai penyebab AIDS dan menjelaskan akibatnya berupa penurunan sistem imun tubuh. Sementara itu, gonorrhea, sifilis, chlamydia, dan herpes genital memiliki penyebab yang berbeda.",
    "visual": null
  },
  {
    "id": 65,
    "section": "reproduksi",
    "sectionTitle": "Sistem Reproduksi",
    "text": "Seorang wanita mengalami gangguan emosi, rasa sakit, dan nyeri yang muncul berkaitan dengan peningkatan hormon kelamin. Berdasarkan materi, kondisi ini paling tepat dikategorikan sebagai...",
    "options": [
      "Endometriosis",
      "PMS atau pre-menstrual syndrome",
      "Amenore",
      "Infertilitas",
      "Prostatitis"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nPre-menstrual syndrome atau PMS merupakan gangguan yang dapat melibatkan emosi, rasa sakit, dan nyeri akibat meningkatnya hormon kelamin. Endometriosis berkaitan dengan jaringan endometrium yang tumbuh di luar uterus.",
    "visual": null
  },
  {
    "id": 66,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Seorang pasien mengalami kelainan pada paru-paru kanan. Hasil pemeriksaan anatomi menunjukkan bahwa salah satu lobus paru tidak dapat diidentifikasi akibat perubahan struktur. Secara normal, paru-paru kanan terdiri dari...",
    "options": [
      "Lobus superior, medius, dan inferior",
      "Lobus superior dan inferior saja",
      "Lobus anterior dan posterior",
      "Lobus medial dan lateral saja",
      "Lobus superior, inferior, dan apikal"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nParu kanan memiliki tiga lobus, yaitu superior, medius, dan inferior. Paru kiri memiliki dua lobus, yaitu superior dan inferior, yang dipisahkan oleh fissura oblique.",
    "visual": {
      "diagram": "respiratory",
      "part": "lung_right_lobes",
      "label": "Paru Kanan (3 Lobus: Superior, Medius, Inferior)",
      "meshes": [
        "lung_r",
        "lung_l",
        "trachea",
        "bronchi"
      ],
      "selectedMesh": "lung_r"
    }
  },
  {
    "id": 67,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Seorang mahasiswa membandingkan anatomi paru kanan dan kiri. Ia menemukan bahwa paru kiri hanya memiliki dua lobus. Struktur yang memisahkan lobus pada paru kiri adalah...",
    "options": [
      "Fissura transversa",
      "Fissura horizontal",
      "Fissura oblique",
      "Fissura vertikal",
      "Fissura median"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nParu kiri dibagi menjadi lobus superior dan inferior oleh fissura oblique. Paru kanan memiliki tiga lobus yang dipisahkan oleh fissura transversa atau horizontal dan fissura oblique.",
    "visual": {
      "diagram": "respiratory",
      "part": "lung_left_fissure",
      "label": "Paru Kiri & Fissura Oblique",
      "meshes": [
        "lung_r",
        "lung_l",
        "trachea",
        "bronchi"
      ],
      "selectedMesh": "lung_l"
    }
  },
  {
    "id": 68,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Pada pemeriksaan rongga dada ditemukan selaput yang melapisi permukaan paru dan berlanjut dengan selaput yang melapisi dinding dada, diafragma, perikardium, serta mediastinum. Kedua lapisan tersebut secara berurutan adalah...",
    "options": [
      "Pleura parietalis dan pleura visceralis",
      "Pleura visceralis dan pleura parietalis",
      "Perikardium dan pleura visceralis",
      "Diafragma dan pleura parietalis",
      "Peritoneum dan pleura visceralis"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nSetiap paru dilapisi pleura visceralis yang bersambung dengan pleura parietalis. Pleura parietalis melapisi dinding dada, diafragma, perikardium, dan mediastinum.",
    "visual": {
      "diagram": "respiratory",
      "part": "pleura",
      "label": "Pleura Visceralis & Parietalis",
      "meshes": [
        "lung_r",
        "lung_l",
        "ribs_l",
        "ribs_r"
      ],
      "selectedMesh": "lung_l"
    }
  },
  {
    "id": 69,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Seorang pasien mengalami gangguan pada permukaan pelumas antara paru-paru dan dinding dada. Ketika inspirasi dan ekspirasi berlangsung, gesekan meningkat. Komponen yang secara normal membantu mengurangi gesekan tersebut adalah...",
    "options": [
      "Cairan alveolus",
      "Mukus bronkus",
      "Cairan pleura pada ruang pleura",
      "Cairan darah pada kapiler",
      "Sekresi kelenjar hidung"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nRuang pleura merupakan ruang yang sangat tipis dan dilubrikasi oleh cairan pleura. Cairan ini membantu menghindari gesekan antara paru-paru dan dinding dada selama pernapasan.",
    "visual": {
      "diagram": "respiratory",
      "part": "pleura",
      "label": "Ruang Pleura (Cairan Pelumas)",
      "meshes": [
        "lung_r",
        "lung_l"
      ],
      "selectedMesh": "lung_r"
    }
  },
  {
    "id": 70,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Seorang mahasiswa mengalami kesulitan membedakan persarafan pleura. Pernyataan yang paling sesuai dengan materi mengenai persarafan kedua lapisan pleura adalah...",
    "options": [
      "Pleura visceralis dipersarafi oleh nervus intercostalis",
      "Pleura parietalis tidak memiliki persarafan sensorik",
      "Keduanya hanya dipersarafi oleh nervus optikus",
      "Pleura parietalis dipersarafi nervus intercostalis dan frenikus, sedangkan visceralis tidak memiliki inervasi sensorik",
      "Pleura visceralis dan parietalis selalu memiliki persarafan yang sama"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nMateri menyebutkan bahwa pleura parietalis dipersarafi oleh nervus intercostalis dan nervus frenikus. Pleura visceralis tidak memiliki inervasi sensorik.",
    "visual": null
  },
  {
    "id": 71,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Seorang pasien mengalami gangguan pada saluran pernapasan pertama yang memiliki dua lubang dan dipisahkan oleh septum nasi. Selain menyalurkan udara, bagian ini juga membantu menyaring udara yang masuk. Organ yang dimaksud adalah...",
    "options": [
      "Faring",
      "Trakea",
      "Laring",
      "Bronkus",
      "Hidung"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nHidung merupakan saluran udara pertama yang mempunyai dua lubang yang dipisahkan septum nasi. Di dalamnya terdapat bulu-bulu untuk menyaring udara, debu, dan kotoran.",
    "visual": {
      "diagram": "nose",
      "part": "nasal_hairs",
      "label": "Rongga Hidung & Septum Nasi",
      "meshes": [
        "nasal_concha"
      ],
      "selectedMesh": "nasal_concha"
    }
  },
  {
    "id": 72,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Udara yang masuk melalui hidung perlu mengalami proses penghangatan sebelum menuju saluran pernapasan berikutnya. Struktur di dalam hidung yang berperan dalam proses tersebut adalah...",
    "options": [
      "Konka nasalis",
      "Septum nasi",
      "Rambut hidung",
      "Sinus maksilaris",
      "Lobus paru"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nMateri menjelaskan bahwa konka nasalis, yaitu inferior, media, dan bagian posterior yang dicantumkan dalam PPT, membantu menghangatkan udara. Rambut hidung berperan menyaring debu dan kotoran.",
    "visual": {
      "diagram": "nose",
      "part": "concha",
      "label": "Konka Nasalis",
      "meshes": [
        "nasal_concha"
      ],
      "selectedMesh": "nasal_concha"
    }
  },
  {
    "id": 73,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Seorang mahasiswa mengamati saluran berotot yang berjalan dari dasar tengkorak menuju persambungan dengan esofagus. Bagian ini juga terbagi menjadi nasofaring, orofaring, dan laringofaring. Organ yang dimaksud adalah...",
    "options": [
      "Trakea",
      "Laring",
      "Faring",
      "Bronkiolus",
      "Alveolus"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nFaring merupakan pipa berotot yang berjalan dari dasar tengkorak hingga bersambung dengan esofagus. Faring terbagi menjadi nasofaring, orofaring, dan laringofaring.",
    "visual": {
      "diagram": "airway_upper",
      "part": "pharynx",
      "label": "Faring",
      "meshes": [
        "nasal_concha",
        "pharynx",
        "larynx",
        "trachea"
      ],
      "selectedMesh": "pharynx"
    }
  },
  {
    "id": 74,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Ketika makanan dan udara melewati saluran yang memiliki hubungan dengan sistem pencernaan dan pernapasan, mahasiswa diminta mengidentifikasi bagian faring yang berperan sebagai persimpangan kedua jalur tersebut. Bagian yang dimaksud adalah...",
    "options": [
      "Nasofaring",
      "Laringofaring",
      "Orofaring",
      "Trakea",
      "Bronkus utama"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nOrofaring merupakan bagian faring yang menjadi gabungan atau persimpangan sistem respirasi dan pencernaan. Karena itu, bagian ini berhubungan dengan jalur udara maupun makanan.",
    "visual": {
      "diagram": "airway_upper",
      "part": "oropharynx",
      "label": "Orofaring (Persimpangan Napas & Cerna)",
      "meshes": [
        "pharynx",
        "larynx"
      ],
      "selectedMesh": "pharynx"
    }
  },
  {
    "id": 75,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Seorang pasien mengalami gangguan pembentukan suara. Pemeriksaan menunjukkan adanya gangguan pada saluran udara yang menghubungkan faring dengan trakea dan memiliki pita suara pada bagian dalamnya. Struktur yang mengalami gangguan adalah...",
    "options": [
      "Faring",
      "Hidung",
      "Bronkus",
      "Alveolus",
      "Laring"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nLaring merupakan saluran udara yang menghubungkan faring dengan trakea. Selain berfungsi sebagai saluran udara, laring juga berperan dalam pembentukan suara karena memiliki pita suara.",
    "visual": {
      "diagram": "airway_upper",
      "part": "larynx",
      "label": "Laring (Pita Suara)",
      "meshes": [
        "pharynx",
        "larynx",
        "trachea"
      ],
      "selectedMesh": "larynx"
    }
  },
  {
    "id": 76,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Seorang mahasiswa mengamati bahwa suatu saluran udara mempunyai cincin tulang rawan untuk mempertahankan jalan napas agar tetap terbuka. Bagian dalamnya dilapisi sel bersilia yang membantu mengeluarkan benda asing. Struktur tersebut adalah...",
    "options": [
      "Bronkiolus",
      "Trakea",
      "Alveolus",
      "Faring",
      "Pleura"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nTrakea merupakan lanjutan laring yang dibentuk oleh sekitar 16–20 cincin tulang rawan. Lapisan dalamnya memiliki sel bersilia yang membantu mengeluarkan benda asing yang masuk bersama udara inspirasi.",
    "visual": {
      "diagram": "respiratory",
      "part": "trachea",
      "label": "Trakea (16–20 Cincin Kartilago)",
      "meshes": [
        "larynx",
        "trachea",
        "bronchi",
        "lung_l",
        "lung_r"
      ],
      "selectedMesh": "trachea"
    }
  },
  {
    "id": 77,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Seorang pasien mengalami aspirasi benda asing. Berdasarkan struktur anatomi bronkus, benda asing yang terhirup lebih mudah masuk ke bronkus kanan karena bronkus kanan memiliki karakteristik...",
    "options": [
      "Lebih kecil dan lebih panjang dari bronkus kiri",
      "Tidak memiliki percabangan menuju lobus paru",
      "Memiliki lebih banyak lapisan pleura",
      "Lebih besar dan lebih pendek daripada bronkus kiri",
      "Tidak terhubung dengan trakea"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nBronkus kanan lebih besar dan lebih pendek dibanding bronkus kiri. Materi menjelaskan bahwa karakteristik tersebut menyebabkan benda asing yang terinhalasi lebih mudah masuk ke bronkus kanan.",
    "visual": {
      "diagram": "respiratory",
      "part": "bronchus_right",
      "label": "Bronkus Kanan (Lebih Besar & Pendek)",
      "meshes": [
        "trachea",
        "bronchi",
        "lung_r",
        "lung_l"
      ],
      "selectedMesh": "bronchi"
    }
  },
  {
    "id": 78,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Dalam pemeriksaan anatomi paru, mahasiswa diminta menyusun percabangan saluran pernapasan setelah bronkus utama. Urutan yang sesuai dengan materi adalah...",
    "options": [
      "Bronkus lobaris → bronkus segmental → bronkiolus respiratorius → alveoli",
      "Alveoli → bronkus utama → bronkus lobaris → trakea",
      "Bronkiolus → faring → bronkus segmental → alveoli",
      "Trakea → alveoli → bronkus lobaris → bronkus utama",
      "Laring → bronkus segmental → hidung → alveoli"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nJalan napas bercabang dari bronkus utama menjadi bronkus lobaris, bronkus segmental, kemudian bronkiolus respiratorius hingga mencapai alveoli. Urutan ini menggambarkan percabangan menuju bagian pertukaran gas.",
    "visual": {
      "diagram": "alveoli",
      "part": "bronchial_tree",
      "label": "Percabangan Bronkus ke Alveoli",
      "meshes": [
        "trachea",
        "bronchi",
        "lung_l"
      ],
      "selectedMesh": "bronchi"
    }
  },
  {
    "id": 79,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Seorang mahasiswa diminta menentukan tempat terjadinya pertukaran oksigen dan karbon dioksida. Ia mengetahui bahwa saluran napas atas dan jalan napas hingga bronkiolus terminal tidak berperan dalam pertukaran gas. Lokasi pertukaran gas yang tepat adalah...",
    "options": [
      "Rongga hidung",
      "Faring",
      "Laring",
      "Trakea",
      "Alveoli"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nPertukaran gas berlangsung di alveoli. Saluran napas atas serta jalan napas sampai bronkiolus terminal berperan sebagai jalur dan pengondisi udara, bukan sebagai lokasi utama pertukaran oksigen dan karbon dioksida.",
    "visual": {
      "diagram": "alveoli",
      "part": "alveolus",
      "label": "Alveoli (Pertukaran O₂ & CO₂)",
      "meshes": [
        "bronchi",
        "lung_r",
        "lung_l"
      ],
      "selectedMesh": "lung_r"
    }
  },
  {
    "id": 80,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Dalam suatu kasus, seseorang memiliki gangguan pada pengeluaran benda asing yang masuk bersama udara inspirasi. Gangguan tersebut berkaitan dengan kerusakan sel bersilia yang terdapat di bagian dalam saluran pernapasan. Struktur yang paling tepat adalah...",
    "options": [
      "Membran pleura",
      "Trakea",
      "Alveolus",
      "Diafragma",
      "Koklea"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nBagian dalam trakea dilapisi selaput lendir yang memiliki sel bersilia. Silia membantu mengeluarkan benda asing yang masuk bersama udara inspirasi sehingga jalan napas tetap terlindungi.",
    "visual": {
      "diagram": "respiratory",
      "part": "trachea",
      "label": "Silia Mukosa Trakea",
      "meshes": [
        "larynx",
        "trachea",
        "bronchi"
      ],
      "selectedMesh": "trachea"
    }
  },
  {
    "id": 81,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Seorang pasien mengalami kesulitan mengembangkan rongga dada saat inspirasi. Mahasiswa diminta mengidentifikasi otot yang normalnya mengangkat iga saat proses inspirasi. Otot yang paling tepat adalah...",
    "options": [
      "M. intercostalis eksternus",
      "M. intercostalis internus",
      "Otot abdomen",
      "Otot polos bronkiolus",
      "Otot sfingter"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nM. intercostalis eksternus berfungsi mengangkat iga pada saat inspirasi. Sementara itu, M. intercostalis internus berperan menurunkan iga dan otot abdomen membantu menarik iga ke bawah.",
    "visual": {
      "diagram": "respiratory_muscles",
      "part": "intercostals_ext",
      "label": "M. Intercostalis Eksternus (Mengangkat Iga)",
      "meshes": [
        "intercostals_l",
        "intercostals_r",
        "ribs_l",
        "ribs_r",
        "diaphragm"
      ],
      "selectedMesh": "intercostals_r"
    }
  },
  {
    "id": 82,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Pada proses pernapasan, terdapat otot yang berperan mengangkat sternum sehingga membantu memperbesar rongga dada. Otot tersebut adalah...",
    "options": [
      "M. intercostalis internus",
      "M. rectus abdominis",
      "M. sternokleidomastoid",
      "M. trapezius",
      "M. masseter"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nM. sternokleidomastoid merupakan salah satu otot respirasi yang berfungsi mengangkat sternum. Bersama otot pernapasan lainnya, otot ini membantu perubahan volume rongga dada.",
    "visual": {
      "diagram": "respiratory_muscles",
      "part": "sternocleidomastoid",
      "label": "M. Sternokleidomastoid & Sternum",
      "meshes": [
        "sternum",
        "ribs_l",
        "ribs_r",
        "diaphragm"
      ],
      "selectedMesh": "sternum"
    }
  },
  {
    "id": 83,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Seorang mahasiswa sedang membandingkan fungsi otot interkostal eksternus dan internus. Pernyataan yang tepat sesuai materi adalah...",
    "options": [
      "Keduanya hanya berfungsi mengangkat sternum",
      "Otot eksternus menurunkan iga, internus mengangkat iga",
      "Keduanya tidak terlibat dalam perubahan volume rongga dada",
      "Otot eksternus mengangkat iga, sedangkan internus menurunkan iga",
      "Otot eksternus mengatur tekanan darah, sedangkan internus mengatur suhu"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nM. intercostalis eksternus berfungsi mengangkat iga, sedangkan M. intercostalis internus berfungsi menurunkan iga. Perbedaan fungsi ini berkaitan dengan perubahan ukuran rongga dada selama inspirasi dan ekspirasi.",
    "visual": {
      "diagram": "respiratory_muscles",
      "part": "intercostals_both",
      "label": "M. Intercostalis Eksternus vs Internus",
      "meshes": [
        "intercostals_l",
        "intercostals_r",
        "ribs_l",
        "ribs_r"
      ],
      "selectedMesh": "intercostals_l"
    }
  },
  {
    "id": 84,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Seorang pasien menarik napas. Otot pernapasan berkontraksi, iga dan sternum terangkat, volume rongga toraks meningkat, dan diafragma mendatar. Peristiwa yang sedang terjadi adalah...",
    "options": [
      "Ekspirasi paksa",
      "Relaksasi paru",
      "Inspirasi",
      "Pengosongan alveolus",
      "Respirasi selular"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nInspirasi terjadi ketika otot pernapasan berkontraksi, mengangkat iga dan sternum, serta memperbesar volume rongga toraks. Diafragma menjadi lebih mendatar sehingga paru mengembang dan tekanan intra-alveolar menurun.",
    "visual": {
      "diagram": "respiratory_muscles",
      "part": "diaphragm_in",
      "label": "Diafragma Mendatar & Toraks Mengembang",
      "meshes": [
        "lung_l",
        "lung_r",
        "diaphragm",
        "ribs_l",
        "ribs_r"
      ],
      "selectedMesh": "diaphragm"
    }
  },
  {
    "id": 85,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Ketika seseorang mengembuskan napas, otot pernapasan mengalami relaksasi dan volume rongga toraks mengecil. Perubahan tekanan yang terjadi di dalam alveolus menyebabkan...",
    "options": [
      "Udara masuk karena tekanan alveolus turun",
      "Udara keluar karena tekanan intra-alveolar meningkat",
      "Pertukaran gas berhenti sepenuhnya",
      "Oksigen berpindah menuju rongga hidung",
      "Volume rongga toraks semakin membesar"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nPada ekspirasi, relaksasi otot pernapasan mempersempit rongga toraks dan menurunkan volume paru. Tekanan intra-alveolar meningkat sehingga udara bergerak keluar menuju lingkungan.",
    "visual": null
  },
  {
    "id": 86,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Seorang mahasiswa menyatakan bahwa udara masuk ke paru karena tekanan di alveolus lebih rendah dibanding tekanan atmosfer. Perbedaan tekanan tersebut terjadi akibat perubahan volume rongga toraks pada saat...",
    "options": [
      "Ekspirasi ketika paru mengempis",
      "Inspirasi ketika paru mengembang",
      "Respirasi selular ketika oksigen digunakan",
      "Difusi ketika karbon dioksida keluar",
      "Transpor ketika oksigen berikatan dengan hemoglobin"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nPada inspirasi, rongga toraks membesar sehingga volume paru meningkat. Tekanan intra-alveolar turun sampai lebih rendah dari tekanan atmosfer, sehingga udara masuk melalui saluran pernapasan.",
    "visual": null
  },
  {
    "id": 87,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Dalam pembelajaran fisiologi, dosen meminta mahasiswa membedakan ventilasi pulmonar dan respirasi eksternal. Pernyataan yang tepat untuk menggambarkan respirasi eksternal adalah...",
    "options": [
      "Penggunaan oksigen oleh sel untuk menghasilkan energi",
      "Pergerakan udara keluar dan masuk paru",
      "Pertukaran gas antara kapiler alveolus dan udara alveolus",
      "Pengiriman oksigen dari darah menuju sel jaringan",
      "Penggunaan nutrisi untuk membentuk glukosa"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nRespirasi eksternal merupakan difusi O2 dan CO2 melalui membran kapiler alveolus. Ventilasi pulmonar adalah pergerakan udara masuk dan keluar paru, sedangkan respirasi selular berkaitan dengan penggunaan oksigen oleh sel.",
    "visual": null
  },
  {
    "id": 88,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Seorang mahasiswa mengamati pertukaran oksigen dan karbon dioksida antara darah kapiler dan jaringan tubuh. Proses tersebut berbeda dari pertukaran gas yang terjadi antara alveolus dan kapiler paru. Proses yang dimaksud adalah...",
    "options": [
      "Ventilasi pulmonar",
      "Respirasi eksternal",
      "Respirasi internal",
      "Respirasi alveolar",
      "Inspirasi pulmonar"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nRespirasi internal merupakan difusi O2 dan CO2 antara sel darah dan sel jaringan tubuh. Respirasi eksternal terjadi antara udara alveolus dan darah kapiler paru, sedangkan ventilasi adalah pergerakan udara masuk dan keluar paru.",
    "visual": null
  },
  {
    "id": 89,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Sel-sel tubuh menggunakan oksigen untuk menghasilkan energi dan melepaskan produk oksidasi berupa CO2 serta H2O. Peristiwa tersebut termasuk dalam proses...",
    "options": [
      "Respirasi eksternal",
      "Ventilasi pulmonar",
      "Respirasi internal",
      "Respirasi selular",
      "Difusi kapiler"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nRespirasi selular merupakan penggunaan O2 oleh sel untuk produksi energi dan pelepasan produk oksidasi berupa CO2 serta H2O. Proses ini berbeda dari pertukaran gas antara alveolus dan darah.",
    "visual": null
  },
  {
    "id": 90,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Pada suatu pemeriksaan, tekanan parsial oksigen di udara alveolar lebih tinggi dibandingkan tekanan parsial oksigen pada darah terdeoksigenasi dalam kapiler paru. Berdasarkan prinsip difusi, arah perpindahan oksigen yang benar adalah...",
    "options": [
      "Dari darah kapiler menuju udara alveolar",
      "Dari udara alveolar menuju darah kapiler paru",
      "Dari jaringan paru menuju rongga pleura",
      "Dari vena sistemik menuju atmosfer",
      "Dari bronkus menuju dinding dada"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nMolekul gas berdifusi dari daerah bertekanan parsial tinggi menuju daerah bertekanan parsial rendah. Karena PO2 alveolus lebih tinggi dibanding darah terdeoksigenasi di kapiler paru, oksigen berdifusi dari alveolus ke darah.",
    "visual": null
  },
  {
    "id": 91,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Seorang pasien mengalami gangguan pertukaran gas akibat peningkatan ketebalan membran respirasi. Berdasarkan faktor yang memengaruhi difusi dalam materi, dampak utama kondisi tersebut adalah...",
    "options": [
      "Peningkatan kecepatan difusi gas",
      "Peningkatan jumlah alveoli secara langsung",
      "Terhambatnya pertukaran gas melalui membran respirasi",
      "Peningkatan produksi surfaktan secara otomatis",
      "Peningkatan kapasitas difusi tanpa perubahan lain"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nKetebalan membran respirasi memengaruhi difusi gas. Semakin tebal membran, pertukaran gas normal dapat terganggu karena gas harus melewati lapisan yang lebih tebal.",
    "visual": null
  },
  {
    "id": 92,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Seorang pasien mengalami kerusakan sebagian besar dinding alveolus. Akibatnya, luas permukaan pertukaran gas menurun dan proses difusi menjadi terganggu. Kondisi yang paling sesuai dengan materi adalah...",
    "options": [
      "Pneumonia",
      "Asma bronkiale",
      "Tuberkulosis",
      "Emfisema kronis",
      "Faringitis"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nEmfisema kronis dalam materi dikaitkan dengan dua perubahan utama, yaitu tersumbatnya aliran udara melalui bronkiolus terminalis dan rusaknya sebagian besar dinding alveolus.",
    "visual": {
      "diagram": "alveoli",
      "part": "emphysema",
      "label": "Kerusakan Dinding Alveolus (Emfisema)",
      "meshes": [
        "lung_l",
        "lung_r",
        "bronchi"
      ],
      "selectedMesh": "lung_l"
    }
  },
  {
    "id": 93,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Seorang pasien mengalami infeksi akut pada paru yang menyebabkan alveoli terisi cairan. Kondisi tersebut menurunkan luas permukaan membran respirasi dan kapasitas difusi. Gangguan yang paling tepat adalah...",
    "options": [
      "Emfisema",
      "Asma bronkiale",
      "Pneumonia",
      "Kriptokordisme",
      "Endometriosis"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nPneumonia merupakan proses inflamasi infeksius akut yang dapat disebabkan bakteri, jamur, virus, atau zat kimia. Kondisi ini menyebabkan alveoli terisi cairan sehingga luas permukaan membran respirasi dan kapasitas difusi menurun.",
    "visual": {
      "diagram": "alveoli",
      "part": "pneumonia",
      "label": "Alveoli Terisi Cairan (Pneumonia)",
      "meshes": [
        "lung_l",
        "lung_r",
        "bronchi"
      ],
      "selectedMesh": "lung_r"
    }
  },
  {
    "id": 94,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Seorang pasien mengalami hipersensitivitas terhadap benda asing di udara. Pemeriksaan menunjukkan edema dinding bronkiolus, sekresi mukus kental, dan spasme otot polos bronkiolus. Gangguan tersebut sesuai dengan...",
    "options": [
      "Tuberkulosis paru",
      "Pneumonia",
      "Emfisema kronis",
      "Asma bronkiale",
      "Pleuritis"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nAsma bronkiale dalam materi disebabkan hipersensitivitas alergi terhadap benda asing di udara. Dampaknya meliputi edema pada dinding bronkiolus, sekresi mukus kental, dan spasme otot polos bronkiolus.",
    "visual": {
      "diagram": "alveoli",
      "part": "asthma",
      "label": "Spasme & Edema Bronkiolus (Asma)",
      "meshes": [
        "bronchi",
        "trachea"
      ],
      "selectedMesh": "bronchi"
    }
  },
  {
    "id": 95,
    "section": "respirasi",
    "sectionTitle": "Sistem Respirasi",
    "text": "Seorang pasien mengalami infeksi paru menahun yang disebabkan oleh Mycobacterium tuberculosis. Penyakit tersebut ditandai dengan pembentukan granuloma pada jaringan yang terinfeksi. Diagnosis yang sesuai dengan materi adalah...",
    "options": [
      "Pneumonia",
      "Asma bronkiale",
      "Tuberkulosis paru",
      "Emfisema kronis",
      "Bronkiektasis"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nTuberkulosis paru merupakan penyakit infeksi bakteri menahun yang disebabkan oleh Mycobacterium tuberculosis. Materi menjelaskan bahwa penyakit ini ditandai pembentukan granuloma pada jaringan yang terinfeksi.",
    "visual": null
  },
  {
    "id": 96,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang pasien mengalami gangguan pada organ yang bertugas memproduksi urine. Pemeriksaan menunjukkan bahwa organ tersebut juga berperan dalam keseimbangan cairan, elektrolit, dan asam-basa. Organ yang dimaksud adalah...",
    "options": [
      "Ginjal",
      "Ureter",
      "Vesika urinaria",
      "Uretra",
      "Sfingter uretra"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nGinjal berfungsi memproduksi urine serta membantu mengontrol keseimbangan cairan, elektrolit, dan asam-basa. Ureter mengalirkan urine, vesika urinaria menyimpan urine, sedangkan uretra mengeluarkannya dari tubuh.",
    "visual": {
      "diagram": "urinary_tract",
      "part": "kidney",
      "label": "Ginjal",
      "meshes": [
        "kidney_l",
        "kidney_r",
        "ureter_l",
        "ureter_r",
        "bladder",
        "urethra"
      ],
      "selectedMesh": "kidney_l"
    }
  },
  {
    "id": 97,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang pasien mengalami gangguan pada saluran yang menghubungkan ginjal dengan kandung kemih. Urine masih dapat diproduksi oleh ginjal, tetapi proses pengalirannya menuju kandung kemih mengalami hambatan. Struktur yang paling mungkin mengalami gangguan adalah...",
    "options": [
      "Uretra",
      "Vesika urinaria",
      "Ureter",
      "Pelvis renalis",
      "Kapsula fibrosa"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nUreter merupakan saluran fibromuskular yang mengalirkan urine dari ginjal menuju vesika urinaria. Terdapat dua ureter yang masing-masing menghubungkan satu ginjal dengan kandung kemih.",
    "visual": {
      "diagram": "urinary_tract",
      "part": "ureter",
      "label": "Ureter",
      "meshes": [
        "kidney_l",
        "kidney_r",
        "ureter_l",
        "ureter_r",
        "bladder"
      ],
      "selectedMesh": "ureter_l"
    }
  },
  {
    "id": 98,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang pasien mengalami penurunan kemampuan menyimpan urine untuk sementara sebelum dikeluarkan melalui saluran kemih. Organ yang mengalami gangguan berdasarkan fungsi tersebut adalah...",
    "options": [
      "Ginjal",
      "Ureter",
      "Uretra",
      "Vesika urinaria",
      "Glomerulus"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nVesika urinaria atau kandung kemih berfungsi menampung urine untuk sementara. Ginjal memproduksi urine, ureter mengalirkannya menuju kandung kemih, sedangkan uretra menyalurkan urine ke luar tubuh.",
    "visual": {
      "diagram": "urinary_tract",
      "part": "bladder",
      "label": "Vesika Urinaria (Kandung Kemih)",
      "meshes": [
        "kidney_l",
        "kidney_r",
        "ureter_l",
        "ureter_r",
        "bladder",
        "urethra"
      ],
      "selectedMesh": "bladder"
    }
  },
  {
    "id": 99,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Dalam pemeriksaan sistem urinaria, seorang mahasiswa diminta mengidentifikasi saluran yang berjalan dari leher kandung kemih menuju lubang luar tubuh. Fungsi utamanya adalah menyalurkan urine keluar dari tubuh. Struktur yang dimaksud adalah...",
    "options": [
      "Ureter",
      "Pelvis renalis",
      "Tubulus kolektivus",
      "Kandung kemih",
      "Uretra"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nUretra merupakan saluran membranosa sempit yang berpangkal pada kandung kemih dan berjalan dari leher vesika urinaria menuju lubang luar tubuh. Fungsinya mengalirkan urine keluar tubuh.",
    "visual": {
      "diagram": "urinary_tract",
      "part": "urethra",
      "label": "Uretra",
      "meshes": [
        "bladder",
        "urethra",
        "ureter_l",
        "ureter_r"
      ],
      "selectedMesh": "urethra"
    }
  },
  {
    "id": 100,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang mahasiswa diminta menjelaskan mengapa ginjal memiliki peranan ekskretori sekaligus metabolik. Ia menyebutkan bahwa ginjal tidak hanya menghasilkan urine, tetapi juga berperan dalam sintesis beberapa hormon. Pernyataan yang paling tepat adalah...",
    "options": [
      "Ginjal hanya membuang air tanpa mengatur elektrolit",
      "Ginjal menghasilkan empedu dan enzim pencernaan",
      "Ginjal mengatur pembentukan sel darah merah melalui produksi insulin",
      "Ginjal berperan dalam sekresi renin, eritropoietin, dan metabolisme vitamin D",
      "Ginjal memproduksi hormon tiroid untuk mengatur metabolisme basal"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nSelain fungsi ekskretori untuk mengeluarkan sisa metabolisme, ginjal memiliki fungsi metabolik. Materi menyebutkan sintesis atau sekresi hormon eritropoietin dan renin serta metabolisme vitamin D.",
    "visual": null
  },
  {
    "id": 101,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang mahasiswa melakukan identifikasi posisi ginjal pada tubuh manusia. Ia menemukan bahwa ginjal kanan secara normal berada sedikit lebih rendah dibandingkan ginjal kiri. Faktor anatomi yang menjelaskan keadaan tersebut adalah...",
    "options": [
      "Ginjal kanan berukuran lebih kecil dari ginjal kiri",
      "Ginjal kiri memiliki lebih banyak jaringan lemak",
      "Ginjal kanan terdorong oleh lobus kanan hati",
      "Ginjal kiri terletak di bawah kandung kemih",
      "Ginjal kanan berada di dalam rongga pelvis"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nGinjal kanan secara normal terletak sekitar 1–2 cm lebih rendah dibandingkan ginjal kiri karena terdorong oleh lobus kanan hati. Kedua ginjal berada di bagian posterior abdomen.",
    "visual": {
      "diagram": "urinary_tract",
      "part": "kidney_right_lower",
      "label": "Ginjal Kanan (Lebih Rendah di Bawah Hati)",
      "meshes": [
        "liver",
        "kidney_r",
        "kidney_l"
      ],
      "selectedMesh": "kidney_r"
    }
  },
  {
    "id": 102,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Pada pemeriksaan anatomi, ginjal ditemukan berada di belakang rongga abdomen dan pada dinding posterior abdomen. Posisi anatomis tersebut disebut...",
    "options": [
      "Intraperitoneal",
      "Subkutan",
      "Intrapleural",
      "Retroperitoneal",
      "Intratorakal"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nGinjal terletak retroperitoneal, yaitu di belakang peritoneum pada dinding posterior abdomen. Dalam materi, ginjal disebut berada sekitar ketinggian vertebra torakal XII hingga vertebra lumbal III.",
    "visual": {
      "diagram": "urinary_tract",
      "part": "kidney",
      "label": "Ginjal (Posisi Retroperitoneal)",
      "meshes": [
        "kidney_l",
        "kidney_r",
        "spine_lumbar"
      ],
      "selectedMesh": "kidney_r"
    }
  },
  {
    "id": 103,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang mahasiswa mengamati potongan anatomi ginjal dan menemukan lapisan terluar yang menyelubungi organ tersebut. Lapisan ini berfungsi sebagai pembungkus ginjal. Struktur yang dimaksud adalah...",
    "options": [
      "Korteks ginjal",
      "Medula ginjal",
      "Pelvis ginjal",
      "Papila renalis",
      "Kapsula fibrosa"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nKapsula fibrosa merupakan lapisan terluar yang mengelilingi ginjal. Korteks berada di bagian luar jaringan ginjal, medula berada lebih dalam, sedangkan pelvis merupakan ruang berbentuk corong yang berhubungan dengan ureter.",
    "visual": {
      "diagram": "kidney_cross",
      "part": "capsule",
      "label": "Kapsula Fibrosa",
      "meshes": [
        "organ_kidney_isolated"
      ],
      "selectedMesh": "organ_kidney_isolated"
    }
  },
  {
    "id": 104,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Dalam pengamatan struktur ginjal, seorang mahasiswa menemukan bagian yang berwarna lebih pucat dan mengandung corpusculi renalis serta tubuli contorti. Bagian yang sedang diamati adalah...",
    "options": [
      "Pelvis renalis",
      "Korteks ginjal",
      "Medula ginjal",
      "Papila renalis",
      "Kaliks mayor"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nKorteks ginjal merupakan bagian luar yang tampak lebih pucat. Di dalamnya terdapat corpusculi renalis, tubuli contorti, serta permulaan tubulus kolektivus.",
    "visual": {
      "diagram": "kidney_cross",
      "part": "cortex",
      "label": "Korteks Ginjal",
      "meshes": [
        "organ_kidney_isolated"
      ],
      "selectedMesh": "organ_kidney_isolated"
    }
  },
  {
    "id": 105,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang mahasiswa memeriksa bagian dalam ginjal yang tersusun dari piramida renalis. Puncak piramida mengarah ke hilum dan berakhir pada kaliks. Bagian ginjal yang dimaksud adalah...",
    "options": [
      "Medula ginjal",
      "Korteks ginjal",
      "Kapsula fibrosa",
      "Kapsula Bowman",
      "Tubulus proksimal"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nMedula ginjal merupakan bagian dalam yang tersusun dari sekitar 15–16 piramida renalis. Puncak piramida mengarah ke hilum dan berakhir di kaliks yang berhubungan dengan pelvis renalis.",
    "visual": {
      "diagram": "kidney_cross",
      "part": "medulla",
      "label": "Medula (Piramida Renalis)",
      "meshes": [
        "organ_kidney_isolated"
      ],
      "selectedMesh": "organ_kidney_isolated"
    }
  },
  {
    "id": 106,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang pasien mengalami gangguan pada ruang ginjal berbentuk corong yang mengumpulkan urine sebelum dialirkan menuju ureter. Struktur yang paling sesuai dengan deskripsi tersebut adalah...",
    "options": [
      "Korteks ginjal",
      "Kapsula fibrosa",
      "Glomerulus",
      "Pelvis ginjal",
      "Loop of Henle"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nPelvis ginjal merupakan ruang kosong berbentuk corong di bagian dalam ginjal yang berhubungan langsung dengan ureter. Struktur ini menjadi jalur pengumpulan urine sebelum diteruskan ke kandung kemih.",
    "visual": {
      "diagram": "kidney_cross",
      "part": "pelvis",
      "label": "Pelvis Ginjal",
      "meshes": [
        "organ_kidney_isolated"
      ],
      "selectedMesh": "organ_kidney_isolated"
    }
  },
  {
    "id": 107,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Dalam pemeriksaan mikroskopis, seorang mahasiswa diminta mengidentifikasi unit fungsional ginjal. Unit tersebut terdiri dari glomerulus dan tubulus ginjal serta diperkirakan berjumlah sekitar 1,3 juta pada setiap ginjal. Struktur yang dimaksud adalah...",
    "options": [
      "Nefron",
      "Pelvis renalis",
      "Kaliks minor",
      "Kapsula fibrosa",
      "Ureter"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nNefron merupakan unit fungsional ginjal. Materi memperkirakan terdapat sekitar 1,3 juta nefron pada setiap ginjal. Nefron tersusun atas glomerulus dan tubulus ginjal.",
    "visual": {
      "diagram": "nephron",
      "part": "all",
      "label": "Unit Fungsional Nefron",
      "meshes": [
        "physio_renal_filtration"
      ],
      "selectedMesh": "physio_renal_filtration"
    }
  },
  {
    "id": 108,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang mahasiswa membandingkan dua jenis nefron. Ia menemukan bahwa sebagian besar nefron berada pada dua pertiga bagian luar korteks dan memiliki loop Henle pendek. Jenis nefron yang dimaksud adalah...",
    "options": [
      "Nefron juxtamedullary",
      "Nefron kortikal",
      "Nefron medularis",
      "Nefron papilaris",
      "Nefron pelvis"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nNefron kortikal berada pada dua pertiga bagian luar korteks, jumlahnya sekitar 85%, dan memiliki loop Henle pendek yang dikelilingi kapiler peritubular.",
    "visual": {
      "diagram": "nephron",
      "part": "cortical_nephron",
      "label": "Nefron Kortikal (Loop Pendek)",
      "meshes": [
        "organ_kidney_isolated"
      ],
      "selectedMesh": "organ_kidney_isolated"
    }
  },
  {
    "id": 109,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Dalam pengamatan jaringan ginjal, ditemukan glomerulus yang berukuran lebih besar dan loop Henle yang lebih panjang serta berada dekat medula. Jenis nefron yang paling tepat adalah...",
    "options": [
      "Nefron kortikal",
      "Nefron superfisial",
      "Nefron papilaris",
      "Nefron juxtamedullary",
      "Nefron kapsular"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nNefron juxtamedullary terletak dekat medula, jumlahnya sekitar 15%, memiliki glomerulus lebih besar, dan loop Henle lebih panjang. Kapiler yang mengelilinginya disebut vasa recta.",
    "visual": {
      "diagram": "nephron",
      "part": "juxtamedullary",
      "label": "Nefron Juxtamedullary (Loop Panjang)",
      "meshes": [
        "organ_kidney_isolated"
      ],
      "selectedMesh": "organ_kidney_isolated"
    }
  },
  {
    "id": 110,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang mahasiswa mengikuti aliran darah menuju glomerulus. Darah memasuki kapiler glomerulus melalui pembuluh yang membawa darah ke dalam glomerulus. Pembuluh tersebut adalah...",
    "options": [
      "Arteriol eferen",
      "Arteriol aferen",
      "Vena renalis",
      "Arteri arcuata",
      "Vena interlobularis"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nDarah masuk ke kapiler glomerulus melalui arteriol aferen dan keluar melalui arteriol eferen. Perbedaan jalur masuk dan keluar ini penting dalam mempertahankan tekanan hidrostatik yang mendukung proses filtrasi.",
    "visual": {
      "diagram": "nephron",
      "part": "afferent_arteriole",
      "label": "Arteriol Aferen",
      "meshes": [
        "physio_renal_filtration"
      ],
      "selectedMesh": "physio_renal_filtration"
    }
  },
  {
    "id": 111,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Pada suatu pemeriksaan, terjadi peningkatan tekanan hidrostatik di dalam kapiler glomerulus. Akibatnya, air dan ion-ion bergerak menuju kapsula Bowman. Proses fisiologis yang sedang berlangsung adalah...",
    "options": [
      "Sekresi tubulus",
      "Reabsorpsi tubulus",
      "Filtrasi glomerulus",
      "Mikturisi",
      "Peristaltik ureter"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nFiltrasi glomerulus terjadi ketika tekanan dalam kapiler glomerulus mendorong air dan zat terlarut melewati membran filtrasi menuju kapsula Bowman. Arteriol aferen dan eferen berperan dalam pengaturan tekanan di glomerulus.",
    "visual": {
      "diagram": "nephron",
      "part": "glomerulus",
      "label": "Glomerulus (Filtrasi)",
      "meshes": [
        "physio_renal_filtration"
      ],
      "selectedMesh": "physio_renal_filtration"
    }
  },
  {
    "id": 112,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Mahasiswa mengamati suatu bagian kapsula Bowman yang terdiri dari sel podosit pada lapisan viseral. Sel tersebut membantu proses filtrasi di ginjal. Struktur yang dimaksud berhubungan paling langsung dengan...",
    "options": [
      "Penyimpanan urine di kandung kemih",
      "Penyaluran urine melalui ureter",
      "Kontraksi otot dinding kandung kemih",
      "Proses filtrasi glomerulus",
      "Pengeluaran urine melalui uretra"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nSel podosit terdapat pada lapisan viseral kapsula Bowman dan membantu proses filtrasi glomerulus. Hasil filtrasi berupa cairan yang menyerupai plasma, tetapi tidak mengandung sel darah dan protein bermolekul besar.",
    "visual": {
      "diagram": "nephron",
      "part": "bowman",
      "label": "Kapsula Bowman & Sel Podosit",
      "meshes": [
        "physio_renal_filtration"
      ],
      "selectedMesh": "physio_renal_filtration"
    }
  },
  {
    "id": 113,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Pada tahap awal pembentukan urine, filtrasi glomerulus tidak membedakan antara zat yang masih diperlukan tubuh dan zat sisa. Karena itu, glukosa dan asam amino yang ikut tersaring perlu dikembalikan ke darah melalui proses...",
    "options": [
      "Sekresi tubulus",
      "Filtrasi ulang",
      "Peristaltik",
      "Mikturisi",
      "Reabsorpsi tubulus"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nFiltrasi glomerulus menyaring air serta zat terlarut tanpa membedakan seluruh kebutuhan tubuh dan zat sisa. Zat yang masih diperlukan, seperti glukosa dan asam amino, perlu direabsorpsi kembali ke darah melalui tubulus ginjal.",
    "visual": {
      "diagram": "nephron",
      "part": "pct",
      "label": "Tubulus (Reabsorpsi Glukosa & Asam Amino)",
      "meshes": [
        "physio_renal_filtration"
      ],
      "selectedMesh": "physio_renal_filtration"
    }
  },
  {
    "id": 114,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang pasien mengalami gangguan pada proses pengembalian air dan molekul yang masih diperlukan tubuh dari hasil filtrasi menuju darah. Tahapan pembentukan urine yang mengalami gangguan adalah...",
    "options": [
      "Filtrasi glomerulus",
      "Sekresi tubulus",
      "Reabsorpsi tubulus",
      "Mikturisi",
      "Pengaliran uretra"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nReabsorpsi tubulus merupakan proses pengambilan kembali air dan molekul hasil filtrasi untuk dikembalikan ke darah melalui kapiler peritubular. Proses ini membantu mempertahankan zat yang masih dibutuhkan tubuh.",
    "visual": {
      "diagram": "nephron",
      "part": "pct",
      "label": "Tubulus (Reabsorpsi Air & Molekul)",
      "meshes": [
        "physio_renal_filtration"
      ],
      "selectedMesh": "physio_renal_filtration"
    }
  },
  {
    "id": 115,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Dalam suatu kasus, zat seperti kreatinin, ion H+, dan K+ perlu dikeluarkan ke dalam tubulus meskipun tidak seluruhnya terfiltrasi di glomerulus. Proses yang berperan dalam pengeluaran zat tersebut adalah...",
    "options": [
      "Reabsorpsi tubulus",
      "Filtrasi glomerulus",
      "Sekresi tubulus",
      "Peristaltik ureter",
      "Mikturisi"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nSekresi tubulus bertujuan mengeluarkan kreatinin, ion H+, K+, dan zat lain yang tidak terfiltrasi di glomerulus. Zat tersebut dipindahkan dari kapiler di sekitar tubulus menuju cairan tubulus untuk dikeluarkan melalui urine.",
    "visual": {
      "diagram": "nephron",
      "part": "dct",
      "label": "Tubulus Distal (Sekresi Kreatinin, H⁺, K⁺)",
      "meshes": [
        "physio_renal_filtration"
      ],
      "selectedMesh": "physio_renal_filtration"
    }
  },
  {
    "id": 116,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang mahasiswa memeriksa jalur filtrat setelah meninggalkan glomerulus. Urutan bagian tubulus yang paling tepat sebelum cairan masuk ke tubulus kolektivus adalah...",
    "options": [
      "Tubulus distal → loop of Henle → tubulus proksimal",
      "Loop of Henle → tubulus proksimal → tubulus distal",
      "Tubulus kolektivus → tubulus proksimal → glomerulus",
      "Tubulus proksimal → loop of Henle → tubulus distal",
      "Kapsula fibrosa → pelvis renalis → tubulus proksimal"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nUrutan nefron setelah glomerulus adalah tubulus proksimal, loop of Henle, tubulus distal, dan tubulus kolektivus. Urutan ini menggambarkan jalur filtrat selama mengalami proses reabsorpsi dan sekresi.",
    "visual": {
      "diagram": "nephron",
      "part": "pathway",
      "label": "Alur Filtrat: PCT → Loop Henle → DCT",
      "meshes": [
        "physio_renal_filtration"
      ],
      "selectedMesh": "physio_renal_filtration"
    }
  },
  {
    "id": 117,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Dalam pengamatan struktur nefron, mahasiswa menemukan bagian tubulus yang berkelok-kelok dan menampung hasil filtrasi dari glomerulus. Bagian tersebut adalah...",
    "options": [
      "Tubulus kontortus proksimal",
      "Tubulus kontortus distal",
      "Duktus papilaris",
      "Tubulus kolektivus",
      "Pelvis renalis"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nTubulus proksimal menampung hasil filtrasi glomerulus dan memiliki bentuk berkelok-kelok yang disebut tubulus contortus proximalis. Setelah itu filtrat mengalir menuju loop of Henle.",
    "visual": {
      "diagram": "nephron",
      "part": "pct",
      "label": "Tubulus Kontortus Proksimal (PCT)",
      "meshes": [
        "physio_renal_filtration"
      ],
      "selectedMesh": "physio_renal_filtration"
    }
  },
  {
    "id": 118,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang mahasiswa mengidentifikasi bagian nefron yang merupakan kelanjutan dari tubulus proksimal dan tidak berkelok, tetapi membentuk lengkungan dengan bagian menurun serta menaik. Struktur tersebut adalah...",
    "options": [
      "Tubulus distal",
      "Kapsula Bowman",
      "Duktus papilaris",
      "Pelvis renalis",
      "Loop of Henle"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nLoop of Henle merupakan kelanjutan tubulus proksimal yang tidak berkelok dan terdiri dari pars descendens serta pars ascendens. Pertemuan keduanya membentuk lengkungan yang disebut ansa Henle.",
    "visual": {
      "diagram": "nephron",
      "part": "loop_henle",
      "label": "Loop of Henle (Descendens & Ascendens)",
      "meshes": [
        "physio_renal_filtration"
      ],
      "selectedMesh": "physio_renal_filtration"
    }
  },
  {
    "id": 119,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang pasien mengalami gangguan pada mekanisme reabsorpsi air dan garam yang sangat bergantung pada konsentrasi natrium. Hormon yang turut memengaruhi proses reabsorpsi tersebut dalam materi adalah...",
    "options": [
      "Insulin dan glukagon",
      "ADH dan aldosteron",
      "Estrogen dan progesteron",
      "TSH dan ACTH",
      "Prolaktin dan oksitosin"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nReabsorpsi air dan garam pada tubulus ginjal dipengaruhi oleh gradien osmosis serta hormon aldosteron dan ADH. Materi juga menjelaskan bahwa proses reabsorpsi sangat bergantung pada konsentrasi ion Na+.",
    "visual": null
  },
  {
    "id": 120,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Dalam pemeriksaan laboratorium urine, ditemukan adanya glukosa. Berdasarkan materi sistem urinaria, keberadaan glukosa dalam urine dapat dikaitkan dengan kondisi...",
    "options": [
      "Infeksi saluran kemih",
      "Hipertensi",
      "Diabetes melitus",
      "Perdarahan saluran kemih",
      "Kelaparan saja"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nMateri mencantumkan glukosa sebagai zat yang tidak normal berada dalam urine dan mengaitkannya dengan diabetes melitus. Protein dikaitkan dengan hipertensi, badan keton dengan kelaparan atau diabetes, leukosit dengan infeksi saluran kemih, dan eritrosit dengan perdarahan.",
    "visual": null
  },
  {
    "id": 121,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang pasien mengalami infeksi saluran kemih. Pada pemeriksaan urine ditemukan peningkatan leukosit. Berdasarkan materi, temuan tersebut paling tepat diartikan sebagai...",
    "options": [
      "Komponen normal utama yang menyusun urine",
      "Penanda bahwa tubuh mengalami peningkatan filtrasi protein",
      "Zat hasil pemecahan hemoglobin yang selalu ditemukan",
      "Bahan yang berkaitan dengan infeksi pada saluran kemih",
      "Indikator bahwa urine mengalami peningkatan kadar glukosa"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nMateri menyebutkan leukosit sebagai salah satu bahan yang tidak normal ditemukan dalam urine dan mengaitkannya dengan urinary tract infection atau infeksi saluran kemih.",
    "visual": null
  },
  {
    "id": 122,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang pasien mengalami gangguan ginjal dan ditemukan protein dalam urine. Berdasarkan daftar bahan abnormal pada materi, kondisi tersebut dikaitkan dengan...",
    "options": [
      "Diabetes melitus",
      "Kelaparan",
      "Infeksi virus",
      "Perdarahan saluran kemih",
      "Hipertensi"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nMateri mencantumkan protein sebagai bahan yang tidak normal ditemukan dalam urine dan mengaitkannya dengan hipertensi. Glukosa dikaitkan dengan diabetes melitus, sedangkan leukosit berkaitan dengan infeksi saluran kemih.",
    "visual": null
  },
  {
    "id": 123,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Dalam pemeriksaan urine, ditemukan peningkatan badan keton. Mahasiswa diminta menentukan kondisi yang dapat dikaitkan dengan temuan tersebut berdasarkan materi. Jawaban yang tepat adalah...",
    "options": [
      "Kelaparan atau diabetes melitus",
      "Hipertensi saja",
      "Infeksi bakteri saluran kemih saja",
      "Perdarahan pada uretra saja",
      "Gangguan pendengaran"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nBadan keton merupakan salah satu bahan yang tidak normal berada dalam urine. Materi mengaitkan keberadaannya dengan kondisi kelaparan atau diabetes melitus.",
    "visual": null
  },
  {
    "id": 124,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang mahasiswa mengamati komposisi urine normal. Ia menemukan bahwa sebagian besar kandungan urine berupa air, sementara sisanya terdiri dari larutan organik, anorganik, pigmen, dan toksin. Persentase air yang sesuai dengan materi adalah...",
    "options": [
      "50–55%",
      "65–70%",
      "75–80%",
      "85–90%",
      "95–96%"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nMateri mencantumkan bahwa urine mengandung sekitar 95–96% air dan sekitar 4% larutan. Larutan organik meliputi urea, amonia, kreatin, serta asam urat, sedangkan larutan anorganik mencakup berbagai elektrolit.",
    "visual": null
  },
  {
    "id": 125,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang pasien memiliki gangguan pada organ yang menampung urine sementara. Pemeriksaan menunjukkan bahwa organ tersebut berbentuk seperti buah pir atau kendi dan berada di rongga panggul di belakang simfisis pubis. Organ tersebut adalah...",
    "options": [
      "Ureter",
      "Vesika urinaria",
      "Ginjal",
      "Uretra",
      "Pelvis renalis"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nVesika urinaria berbentuk seperti buah pir atau kendi dan terletak di rongga panggul, tepatnya di belakang simfisis pubis. Fungsinya menampung urine sementara dengan kapasitas yang dicantumkan dalam materi sekitar 200–400 cc.",
    "visual": {
      "diagram": "urinary_tract",
      "part": "bladder",
      "label": "Vesika Urinaria (Belakang Simfisis Pubis)",
      "meshes": [
        "bladder",
        "pelvis",
        "urethra"
      ],
      "selectedMesh": "bladder"
    }
  },
  {
    "id": 126,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Pada pemeriksaan kandung kemih yang sedang terisi urine, mahasiswa diminta mengidentifikasi bagian atas yang akan naik ketika vesika urinaria mengembang. Bagian yang dimaksud adalah...",
    "options": [
      "Apeks",
      "Basis",
      "Fundus",
      "Leher uretra",
      "Meatus urinarius"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nMateri menyebutkan bahwa bagian bawah vesika urinaria disebut basis, sedangkan bagian atas disebut fundus. Fundus akan naik ketika kandung kemih memekar karena terisi urine.",
    "visual": {
      "diagram": "urinary_tract",
      "part": "bladder_fundus",
      "label": "Fundus Vesika Urinaria",
      "meshes": [
        "bladder",
        "urethra"
      ],
      "selectedMesh": "bladder"
    }
  },
  {
    "id": 127,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang mahasiswa diminta membandingkan uretra pria dan wanita. Ia menemukan bahwa uretra pada wanita memiliki panjang lebih pendek dibandingkan uretra pada pria. Pernyataan yang sesuai dengan materi adalah...",
    "options": [
      "Uretra wanita sekitar 17–22,5 cm, sedangkan pria 2,5–3,5 cm",
      "Uretra wanita sekitar 2,5–3,5 cm, sedangkan pria 17–22,5 cm",
      "Uretra kedua jenis kelamin memiliki panjang yang sama",
      "Uretra pria lebih pendek karena hanya berfungsi mengalirkan urine",
      "Uretra wanita lebih panjang karena mengalirkan urine dan semen"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nMateri mencantumkan panjang uretra wanita sekitar 2,5–3,5 cm, sedangkan pria sekitar 17–22,5 cm. Materi juga menekankan bahwa uretra pria memiliki fungsi dalam pengaliran urine dan sistem reproduksi.",
    "visual": {
      "diagram": "urinary_tract",
      "part": "urethra",
      "label": "Perbandingan Panjang Uretra Wanita & Pria",
      "meshes": [
        "bladder",
        "urethra",
        "prostate"
      ],
      "selectedMesh": "urethra"
    }
  },
  {
    "id": 128,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang pasien pria mengalami gangguan pada saluran yang berjalan melalui prostat dan penis serta digunakan untuk mengalirkan urine dan semen. Bagian uretra yang disebutkan dalam materi adalah...",
    "options": [
      "Uretra pars prostatica, pars membranosa, dan pars kavernosa",
      "Uretra pars kortikalis, pars medularis, dan pars pelvis",
      "Uretra pars anterior, posterior, dan inferior",
      "Uretra pars renalis, pars ureteris, dan pars vesikalis",
      "Uretra pars superior, pars media, dan pars terminal"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nUretra pria terdiri dari tiga bagian, yaitu pars prostatica, pars membranosa, dan pars kavernosa. Uretra pria berjalan melalui bagian tengah prostat dan menuju penis serta digunakan sebagai saluran urine dan sistem reproduksi.",
    "visual": {
      "diagram": "urinary_tract",
      "part": "urethra",
      "label": "3 Segmen Uretra Pria",
      "meshes": [
        "bladder",
        "urethra",
        "prostate"
      ],
      "selectedMesh": "urethra"
    }
  },
  {
    "id": 129,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang mahasiswa diminta membandingkan fungsi uretra wanita dan pria. Pernyataan yang paling tepat berdasarkan materi adalah...",
    "options": [
      "Uretra wanita menyalurkan urine dan semen",
      "Uretra pria hanya berfungsi menyalurkan urine",
      "Uretra wanita berfungsi menyalurkan urine, sedangkan pria menyalurkan urine dan semen",
      "Uretra pria tidak berhubungan dengan kandung kemih",
      "Uretra wanita berfungsi menyimpan urine sebelum dikeluarkan"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nUretra pada wanita hanya berfungsi menyalurkan urine ke bagian luar tubuh. Uretra pada pria memiliki fungsi ganda, yaitu sebagai saluran pengeluaran urine dan bagian dari sistem reproduksi.",
    "visual": {
      "diagram": "urinary_tract",
      "part": "urethra",
      "label": "Uretra Pria vs Wanita",
      "meshes": [
        "bladder",
        "urethra",
        "prostate"
      ],
      "selectedMesh": "urethra"
    }
  },
  {
    "id": 130,
    "section": "urinaria",
    "sectionTitle": "Sistem Urinaria",
    "text": "Seorang pasien merasakan keinginan untuk berkemih setelah kandung kemih terisi urine. Rangsangan tersebut terjadi akibat peningkatan tekanan pada dinding kandung kemih dan aktivasi reseptor regangan. Struktur sensorik yang memulai proses tersebut adalah...",
    "options": [
      "Fotoreseptor",
      "Reseptor regangan atau stretch receptors",
      "Kemoreseptor olfaktori",
      "Reseptor pengecap",
      "Reseptor suara"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nAkumulasi urine menyebabkan distensi kandung kemih dan mengaktifkan stretch receptors. Impuls kemudian dikirim ke micturition center di pons sehingga memulai refleks mikturisi.",
    "visual": {
      "diagram": "urinary_tract",
      "part": "bladder",
      "label": "Stretch Receptors Dinding Kandung Kemih",
      "meshes": [
        "bladder",
        "urethra"
      ],
      "selectedMesh": "bladder"
    }
  },
  {
    "id": 131,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien mengalami gangguan pada sistem pengendali tubuh yang bekerja menggunakan hormon yang dilepaskan langsung ke aliran darah. Sistem tersebut berperan mengatur pertumbuhan, metabolisme, reproduksi, dan homeostasis. Sistem yang dimaksud adalah...",
    "options": [
      "Sistem saraf tepi",
      "Sistem muskuloskeletal",
      "Sistem endokrin",
      "Sistem integumen",
      "Sistem limfatik"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nSistem endokrin terdiri dari kelenjar tanpa saluran yang menghasilkan hormon. Hormon masuk ke aliran darah dan memengaruhi organ atau jaringan target untuk mengatur fungsi tubuh serta mempertahankan homeostasis.",
    "visual": null
  },
  {
    "id": 132,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Dalam suatu diskusi, mahasiswa menjelaskan perbedaan mekanisme komunikasi sistem endokrin dan sistem saraf. Pernyataan yang paling tepat adalah...",
    "options": [
      "Endokrin menggunakan hormon, sedangkan saraf menggunakan neurotransmiter",
      "Endokrin menggunakan impuls mekanis, sedangkan saraf menggunakan hormon",
      "Keduanya hanya menggunakan hormon yang sama",
      "Sistem saraf tidak terlibat dalam pengaturan homeostasis",
      "Sistem endokrin hanya mengatur respons yang berlangsung sangat cepat"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nSistem endokrin bekerja menggunakan hormon, sedangkan sistem saraf menggunakan neurotransmiter yang dihasilkan ujung saraf. Keduanya bekerja sama dalam mengontrol dan memadukan fungsi tubuh untuk mempertahankan homeostasis.",
    "visual": null
  },
  {
    "id": 133,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien mengalami gangguan metabolisme energi karena kadar hormon tiroid tidak mencukupi. Berdasarkan fungsi sistem endokrin pada materi, hormon yang berkaitan dengan peningkatan metabolisme basal adalah...",
    "options": [
      "Insulin",
      "Aldosteron",
      "ADH",
      "Hormon tiroid",
      "Oksitosin"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nSistem endokrin berperan sebagai regulator metabolisme energi. Materi memberikan contoh bahwa metabolisme basal dapat meningkat karena hormon tiroid.",
    "visual": null
  },
  {
    "id": 134,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien mengalami perubahan keseimbangan natrium, kalium, air, serta asam-basa. Dosen meminta mahasiswa mengidentifikasi hormon yang berkaitan dengan fungsi homeostasis ion pada materi. Pasangan hormon yang tepat adalah...",
    "options": [
      "Estrogen dan progesteron",
      "Prolaktin dan oksitosin",
      "TSH dan ACTH",
      "Insulin dan melatonin",
      "Aldosteron dan ADH"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nMateri menjelaskan bahwa sistem endokrin membantu mempertahankan keseimbangan natrium, kalium, air, serta asam-basa. Hormon yang disebut berkaitan dengan fungsi ini adalah aldosteron dan hormon antidiuretik atau ADH.",
    "visual": null
  },
  {
    "id": 135,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang mahasiswa membandingkan kelenjar eksokrin dan endokrin. Ia menemukan bahwa satu jenis kelenjar melepaskan sekresinya melalui duktus menuju permukaan tubuh atau lumen organ. Ciri tersebut menunjukkan kelenjar...",
    "options": [
      "Eksokrin",
      "Endokrin",
      "Neuroendokrin",
      "Hipofisis posterior",
      "Paratiroid"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nKelenjar eksokrin melepaskan sekresinya melalui duktus menuju permukaan tubuh, lumen, atau organ internal. Contohnya kelenjar keringat, kelenjar mammae, serta berbagai kelenjar yang bermuara ke saluran pencernaan.",
    "visual": null
  },
  {
    "id": 136,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang mahasiswa mengamati kelenjar yang tidak memiliki saluran keluar. Hormon yang dihasilkan langsung masuk ke aliran darah dan didistribusikan menuju berbagai organ sasaran. Kelenjar tersebut digolongkan sebagai...",
    "options": [
      "Kelenjar eksokrin",
      "Kelenjar endokrin",
      "Kelenjar sebasea",
      "Kelenjar saliva",
      "Kelenjar keringat"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nKelenjar endokrin tidak mempunyai duktus ekskretorius. Hormon yang dihasilkan langsung masuk ke aliran darah dan memengaruhi pertumbuhan, metabolisme, reproduksi, serta fungsi tubuh lainnya.",
    "visual": null
  },
  {
    "id": 137,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang mahasiswa mengamati bahwa hormon tertentu harus berikatan dengan reseptor untuk menimbulkan perubahan fungsi sel target. Berdasarkan materi, lokasi reseptor hormon peptida dan hormon berbahan dasar lipid secara berurutan adalah...",
    "options": [
      "Keduanya hanya terdapat di inti sel",
      "Keduanya hanya terdapat pada membran sel",
      "Hormon peptida berada di dalam sel, sedangkan lipid di membran",
      "Hormon peptida pada membran sel, sedangkan hormon lipid di dalam sel",
      "Hormon peptida berada pada sitoplasma, sedangkan lipid pada darah"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nMateri menjelaskan bahwa reseptor hormon peptida berada pada membran sel. Sementara itu, reseptor hormon berbahan dasar lipid berada di dalam sel. Ikatan hormon dengan reseptor memicu perubahan reaksi kimia atau metabolik pada sel target.",
    "visual": null
  },
  {
    "id": 138,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Dalam pemeriksaan pola sekresi hormon, seorang mahasiswa menemukan hormon yang kadarnya meningkat pada pagi hari dan menurun pada malam hari. Pola sekresi yang sesuai dengan materi tersebut adalah...",
    "options": [
      "Sekresi pulsatif",
      "Sekresi diurnal atau sirkadian",
      "Sekresi siklik bulanan",
      "Sekresi variabel tanpa pola",
      "Sekresi antagonistik"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nSekresi diurnal atau sirkadian merupakan pola naik dan turun hormon dalam periode 24 jam. Contohnya kortisol yang kadarnya meningkat pada pagi hari dan menurun pada malam hari.",
    "visual": null
  },
  {
    "id": 139,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang mahasiswa mengamati perubahan kadar estrogen yang naik dan turun dalam siklus bulanan. Berdasarkan pola sekresi hormon pada materi, kondisi tersebut termasuk...",
    "options": [
      "Sekresi diurnal",
      "Sekresi konstan",
      "Sekresi pulsatif saja",
      "Sekresi siklik",
      "Sekresi antagonistik"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nSekresi siklik merupakan pola sekresi hormon yang naik dan turun dalam periode tertentu, contohnya estrogen. Perubahan kadar estrogen berkaitan dengan siklus menstruasi.",
    "visual": null
  },
  {
    "id": 140,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien mengalami perubahan kadar hormon paratiroid setelah kadar kalsium serum berubah. Pola sekresi hormon yang bergantung pada kadar substrat atau zat tertentu tersebut disebut...",
    "options": [
      "Diurnal",
      "Siklik",
      "Variabel dan bergantung pada kadar zat lain",
      "Konstan",
      "Sinergistik"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nMateri menjelaskan sekresi variabel sebagai pola yang tergantung pada kadar substrat lainnya. PTH menjadi contoh karena sekresinya dipengaruhi kadar kalsium dalam serum.",
    "visual": null
  },
  {
    "id": 141,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Dua hormon bekerja secara bersamaan dan menghasilkan dampak yang lebih besar dibandingkan jika masing-masing bekerja sendiri. Interaksi hormon tersebut disebut...",
    "options": [
      "Efek antagonistik",
      "Efek inhibisi",
      "Umpan balik negatif",
      "Efek sinergistik",
      "Sekresi diurnal"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nEfek sinergistik terjadi ketika dua hormon bekerja bersama sehingga menghasilkan dampak yang lebih besar. Efek antagonistik terjadi ketika aksi satu hormon menghambat aksi hormon lainnya.",
    "visual": null
  },
  {
    "id": 142,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Dalam pengaturan homeostasis, terdapat dua hormon yang memiliki aksi saling berlawanan. Satu hormon meningkatkan suatu respons, sedangkan hormon lain menghambat atau melawan respons tersebut. Interaksi ini disebut...",
    "options": [
      "Efek sinergistik",
      "Efek tropik",
      "Sekresi siklik",
      "Sekresi diurnal",
      "Efek antagonistik"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nEfek antagonistik merupakan interaksi ketika satu hormon menghambat atau melawan aksi hormon lainnya. Contoh yang dibahas dalam materi adalah hubungan insulin dan glukagon dalam pengaturan glukosa darah.",
    "visual": null
  },
  {
    "id": 143,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien mengalami gangguan koordinasi antara sistem saraf dan sistem endokrin. Pemeriksaan menunjukkan adanya gangguan pada pusat pengendali yang menghubungkan sistem saraf otonom dengan aktivitas kelenjar endokrin. Struktur yang paling berkaitan adalah...",
    "options": [
      "Kelenjar adrenal",
      "Kelenjar tiroid",
      "Pankreas",
      "Hipotalamus",
      "Kelenjar paratiroid"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nHipotalamus menghubungkan sistem saraf otonom dengan sistem endokrin. Hipotalamus bersama hipofisis mengatur aktivitas sebagian besar kelenjar endokrin serta membantu mempertahankan homeostasis.",
    "visual": {
      "diagram": "endocrine_brain",
      "part": "hypothalamus",
      "label": "Hipotalamus",
      "meshes": [
        "hypothalamus",
        "pituitary",
        "thalamus"
      ],
      "selectedMesh": "hypothalamus"
    }
  },
  {
    "id": 144,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Mahasiswa mengamati pembuluh darah kecil yang membawa sekret hipotalamus menuju hipofisis anterior. Jalur vaskular ini memiliki peranan penting dalam pengaturan sekresi hormon hipofisis. Struktur yang dimaksud adalah...",
    "options": [
      "Sistem portal hipotalamus-hipofisis",
      "Arteri renalis",
      "Sistem portal hepatik",
      "Vena cava inferior",
      "Kapiler peritubular"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nSistem portal hipotalamus-hipofisis merupakan pembuluh darah kecil yang membawa sekret atau hormon hipotalamus menuju hipofisis anterior. Jalur ini memungkinkan hormon pelepas dan penghambat mengontrol aktivitas hipofisis.",
    "visual": {
      "diagram": "endocrine_brain",
      "part": "portal_system",
      "label": "Sistem Portal Hipotalamus–Hipofisis",
      "meshes": [
        "hypothalamus",
        "pituitary"
      ],
      "selectedMesh": "pituitary"
    }
  },
  {
    "id": 145,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang mahasiswa menjelaskan bahwa hipotalamus mengendalikan hipofisis melalui hormon pelepas dan hormon penghambat. Mekanisme pengendalian tersebut terutama berkaitan dengan bagian hipofisis...",
    "options": [
      "Lobus posterior melalui impuls otot",
      "Lobus anterior melalui kerja hormonal",
      "Lobus posterior melalui sistem portal",
      "Lobus intermediate melalui kelenjar tiroid",
      "Sel kromofob melalui hormon pankreas"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nHipofisis anterior dikontrol oleh kerja hormonal melalui sistem portal hipotalamus-hipofisis. Sementara itu, bagian posterior dikontrol melalui kerja saraf dan menyimpan serta melepaskan hormon yang dihasilkan hipotalamus.",
    "visual": {
      "diagram": "endocrine_brain",
      "part": "anterior_pituitary",
      "label": "Adenohipofisis (Lobus Anterior)",
      "meshes": [
        "hypothalamus",
        "pituitary"
      ],
      "selectedMesh": "pituitary"
    }
  },
  {
    "id": 146,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Dalam suatu pemeriksaan anatomi, mahasiswa diminta mengidentifikasi letak kelenjar hipofisis. Struktur ini berada di bawah hipotalamus, pada suatu lekukan tulang di dasar tengkorak. Lokasi yang tepat adalah...",
    "options": [
      "Sella tursika pada os sphenoidalis",
      "Foramen magnum pada tulang oksipital",
      "Rongga orbital pada tulang frontal",
      "Sinus maksilaris pada tulang maksila",
      "Canalis vertebralis pada vertebra torakalis"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nKelenjar hipofisis terletak pada sella tursika, yaitu lekukan os sphenoidalis di dasar tengkorak dan berada di bawah hipotalamus. Bentuknya oval dan berukuran kurang lebih sebesar kacang polong.",
    "visual": {
      "diagram": "endocrine_brain",
      "part": "pituitary_sella",
      "label": "Hipofisis pada Sella Tursika (Os Sphenoidalis)",
      "meshes": [
        "hypothalamus",
        "pituitary"
      ],
      "selectedMesh": "pituitary"
    }
  },
  {
    "id": 147,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang mahasiswa menjelaskan bahwa kelenjar hipofisis dibagi menjadi lobus anterior, posterior, dan intermediate. Bagian yang terdiri dari jaringan saraf sehingga disebut neurohipofisis adalah...",
    "options": [
      "Lobus anterior",
      "Lobus intermediate",
      "Adenohipofisis",
      "Lobus posterior",
      "Sel somatotrof"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nLobus posterior hipofisis terdiri dari jaringan saraf dan disebut neurohipofisis. Lobus anterior disebut adenohipofisis dan merupakan bagian terbesar, sedangkan lobus intermediate berada di antara kedua lobus.",
    "visual": {
      "diagram": "endocrine_brain",
      "part": "posterior_pituitary",
      "label": "Neurohipofisis (Lobus Posterior)",
      "meshes": [
        "hypothalamus",
        "pituitary"
      ],
      "selectedMesh": "pituitary"
    }
  },
  {
    "id": 148,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien mengalami gangguan pelepasan ADH dan oksitosin. Dalam materi, bagian hipofisis yang menyimpan dan melepaskan kedua hormon tersebut, tetapi tidak memproduksinya sendiri, adalah...",
    "options": [
      "Adenohipofisis",
      "Lobus intermediate",
      "Lobus anterior",
      "Korteks adrenal",
      "Neurohipofisis"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nNeurohipofisis atau hipofisis posterior tidak menghasilkan ADH dan oksitosin. Bagian ini hanya menyimpan serta melepaskan hormon yang dibuat oleh sel neurosekretori hipotalamus.",
    "visual": {
      "diagram": "endocrine_brain",
      "part": "posterior_pituitary",
      "label": "Neurohipofisis (Pelepas ADH & Oksitosin)",
      "meshes": [
        "hypothalamus",
        "pituitary"
      ],
      "selectedMesh": "pituitary"
    }
  },
  {
    "id": 149,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Pada pemeriksaan jaringan hipofisis anterior, ditemukan sel besar dengan granula sekretori yang menghasilkan somatotropin atau hormon pertumbuhan. Jenis sel yang dimaksud adalah...",
    "options": [
      "Sel lactotroph",
      "Sel thyrotroph",
      "Sel gonadotroph",
      "Sel kortikotrof",
      "Sel somatotrof"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nSel somatotrof merupakan sel hipofisis anterior yang menghasilkan hormon pertumbuhan atau somatotropin. Sel lactotroph menghasilkan prolaktin, sel thyrotroph menghasilkan TSH, dan sel gonadotroph menghasilkan FSH serta LH.",
    "visual": {
      "diagram": "endocrine_brain",
      "part": "anterior_pituitary",
      "label": "Sel Somatotrof (Hipofisis Anterior)",
      "meshes": [
        "hypothalamus",
        "pituitary"
      ],
      "selectedMesh": "pituitary"
    }
  },
  {
    "id": 150,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang mahasiswa mengamati sel hipofisis anterior yang menghasilkan prolaktin. Sel tersebut berhubungan dengan fungsi laktasi pada kelenjar mammae. Jenis sel yang dimaksud adalah...",
    "options": [
      "Somatotroph",
      "Thyrotroph",
      "Lactotroph",
      "Gonadotroph",
      "Kortikotrof"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nSel lactotroph menghasilkan prolaktin atau laktogen. Hormon prolaktin berperan dalam merangsang laktasi atau produksi ASI pada kelenjar mammae.",
    "visual": {
      "diagram": "endocrine_brain",
      "part": "anterior_pituitary",
      "label": "Sel Lactotroph (Hipofisis Anterior)",
      "meshes": [
        "hypothalamus",
        "pituitary"
      ],
      "selectedMesh": "pituitary"
    }
  },
  {
    "id": 151,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Dalam pemeriksaan jaringan hipofisis, mahasiswa menemukan sel yang menghasilkan FSH dan LH. Hormon tersebut berkaitan dengan fungsi reproduksi pada pria maupun wanita. Sel yang menghasilkan kedua hormon tersebut adalah...",
    "options": [
      "Sel somatotrof",
      "Sel lactotroph",
      "Sel thyrotroph",
      "Sel kortikotrof",
      "Sel gonadotroph"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nSel gonadotroph menghasilkan FSH dan LH. Pada laki-laki, keduanya berkaitan dengan spermatogenesis dan produksi testosteron, sedangkan pada perempuan berperan dalam perkembangan folikel, ovulasi, serta fungsi korpus luteum.",
    "visual": {
      "diagram": "endocrine_brain",
      "part": "anterior_pituitary",
      "label": "Sel Gonadotroph (Hipofisis Anterior)",
      "meshes": [
        "hypothalamus",
        "pituitary"
      ],
      "selectedMesh": "pituitary"
    }
  },
  {
    "id": 152,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien mengalami penurunan stimulasi kelenjar tiroid akibat rendahnya sekresi TSH. Hormon TSH normalnya diproduksi oleh sel hipofisis anterior yang disebut...",
    "options": [
      "Somatotroph",
      "Lactotroph",
      "Thyrotroph",
      "Gonadotroph",
      "Sel kromofob"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nSel thyrotroph menghasilkan thyroid stimulating hormone atau TSH. Hormon ini merangsang pertumbuhan dan aktivitas kelenjar tiroid sehingga produksi T3 dan T4 meningkat.",
    "visual": {
      "diagram": "endocrine_brain",
      "part": "anterior_pituitary",
      "label": "Sel Thyrotroph (Hipofisis Anterior)",
      "meshes": [
        "hypothalamus",
        "pituitary"
      ],
      "selectedMesh": "pituitary"
    }
  },
  {
    "id": 153,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang mahasiswa mempelajari aksis hipotalamus-hipofisis-tiroid. Ketika kadar hormon tiroid dalam darah menurun, hipotalamus memberikan rangsangan awal melalui pelepasan hormon...",
    "options": [
      "TRH",
      "ACTH",
      "ADH",
      "FSH",
      "PTH"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nPada aksis hipotalamus-hipofisis-tiroid, rendahnya kadar T3 dan T4 merangsang hipotalamus melepaskan TRH. TRH kemudian merangsang hipofisis anterior melepaskan TSH, yang selanjutnya menstimulasi kelenjar tiroid.",
    "visual": null
  },
  {
    "id": 154,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien memiliki kadar T3 dan T4 yang tinggi dalam darah. Sebagai bagian dari mekanisme umpan balik negatif, respons yang seharusnya terjadi pada hipofisis anterior adalah...",
    "options": [
      "Meningkatkan pelepasan TSH tanpa batas",
      "Menghentikan seluruh produksi hormon hipofisis",
      "Meningkatkan produksi ADH dan oksitosin",
      "Mengurangi sekresi TSH",
      "Meningkatkan sekresi prolaktin dan GH"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nKadar hormon tiroid yang meningkat memberikan umpan balik negatif sehingga sekresi TSH dikurangi. Mekanisme ini membantu mempertahankan kadar hormon tiroid dalam batas yang sesuai.",
    "visual": null
  },
  {
    "id": 155,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien mengalami stres dan kadar glukokortikoid dalam darah menurun. Tubuh kemudian mengaktifkan aksis hipotalamus-hipofisis-adrenal. Hormon yang dikeluarkan hipotalamus untuk memulai rangkaian tersebut adalah...",
    "options": [
      "TRH",
      "GnRH",
      "GHRH",
      "CRH",
      "PRH"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nPada aksis HPA, hipotalamus menghasilkan CRH atau corticotropin releasing hormone. CRH merangsang hipofisis anterior melepaskan ACTH, lalu ACTH menstimulasi korteks adrenal untuk menghasilkan kortisol.",
    "visual": null
  },
  {
    "id": 156,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien mengalami stres berat yang menyebabkan peningkatan kebutuhan hormon kortisol. Hormon dari hipofisis anterior yang merangsang pertumbuhan dan fungsi korteks adrenal serta meningkatkan pelepasan kortisol adalah...",
    "options": [
      "TSH",
      "FSH",
      "LH",
      "Prolaktin",
      "ACTH"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nACTH merupakan hormon adrenokortikotropik yang merangsang pertumbuhan dan fungsi korteks adrenal. Hormon ini berperan penting dalam pengaturan produksi dan pelepasan kortisol.",
    "visual": null
  },
  {
    "id": 157,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pria mengalami penurunan hormon yang normalnya merangsang sel Leydig pada testis untuk menghasilkan testosteron. Hormon hipofisis yang mengalami penurunan adalah...",
    "options": [
      "FSH",
      "TSH",
      "LH",
      "Prolaktin",
      "ADH"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nLH pada laki-laki menstimulasi sel Leydig di testis untuk menghasilkan testosteron. FSH memiliki fungsi berbeda, yaitu mempertahankan dan merangsang spermatogenesis.",
    "visual": null
  },
  {
    "id": 158,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien pria mengalami gangguan spermatogenesis. Berdasarkan fungsi gonadotropin pada materi, hormon hipofisis yang berperan mempertahankan dan merangsang proses tersebut adalah...",
    "options": [
      "LH",
      "FSH",
      "ACTH",
      "TSH",
      "MSH"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nFSH pada laki-laki berfungsi mempertahankan dan merangsang spermatogenesis. Sementara itu, LH menstimulasi sel interstisial atau sel Leydig untuk mengeluarkan testosteron.",
    "visual": null
  },
  {
    "id": 159,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang wanita mengalami gangguan perkembangan folikel dan penurunan sekresi estrogen. Hormon hipofisis anterior yang normalnya merangsang perkembangan folikel dan sekresi estrogen adalah...",
    "options": [
      "ACTH",
      "TSH",
      "ADH",
      "FSH",
      "Prolaktin"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nFSH pada perempuan merangsang perkembangan folikel dan sekresi estrogen. Hormon ini juga menstimulasi produksi gamet berupa ovum.",
    "visual": null
  },
  {
    "id": 160,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang wanita mengalami gangguan ovulasi dan pemeliharaan korpus luteum. Berdasarkan materi, hormon hipofisis yang berkaitan langsung dengan kedua proses tersebut adalah...",
    "options": [
      "LH",
      "TSH",
      "ACTH",
      "ADH",
      "GH"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nLH pada perempuan menyebabkan ovulasi serta mempertahankan dan merangsang fungsi korpus luteum. FSH terutama merangsang perkembangan folikel dan sekresi estrogen.",
    "visual": null
  },
  {
    "id": 161,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang anak mengalami gangguan pertumbuhan tulang dan otot rangka. Pemeriksaan menunjukkan rendahnya hormon non-tropik yang bekerja langsung pada berbagai jaringan dan merangsang pertumbuhan serta pembelahan sel. Hormon tersebut adalah...",
    "options": [
      "Prolaktin",
      "TSH",
      "ACTH",
      "ADH",
      "Growth hormone"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nGrowth hormone atau GH merupakan hormon non-tropik yang bekerja langsung pada jaringan. Fungsinya menstimulasi pertumbuhan dan pembelahan sel, khususnya tulang dan otot rangka, serta mempertahankan massa keduanya.",
    "visual": null
  },
  {
    "id": 162,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang mahasiswa mempelajari pengaturan sekresi hormon pertumbuhan. Ia menemukan bahwa sekresi GH dipengaruhi oleh satu hormon pelepas dan dihambat oleh hormon penghambat dari hipotalamus. Pasangan yang benar adalah...",
    "options": [
      "TRH dan TSH",
      "GHRH dan somatostatin",
      "CRH dan ACTH",
      "GnRH dan LH",
      "PRH dan prolaktin"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nGHRH dari hipotalamus merangsang pelepasan growth hormone. Sebaliknya, somatostatin atau GHIH menghambat sekresi GH. Hubungan tersebut menunjukkan pengaturan hormon melalui sinyal stimulasi dan inhibisi.",
    "visual": null
  },
  {
    "id": 163,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang ibu setelah melahirkan mengalami peningkatan produksi ASI. Hormon yang secara langsung menstimulasi laktasi atau produksi ASI adalah...",
    "options": [
      "Oksitosin",
      "Aldosteron",
      "Prolaktin",
      "Kortisol",
      "Kalsitonin"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nProlaktin merupakan hormon non-tropik yang menstimulasi laktasi atau produksi ASI. Oksitosin memiliki fungsi berbeda, yaitu merangsang kontraksi sel mioepitelial payudara sehingga ASI dapat keluar.",
    "visual": null
  },
  {
    "id": 164,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang ibu menyusui mengalami peningkatan rangsangan akibat isapan bayi. Berdasarkan materi, kondisi tersebut dapat meningkatkan sekresi hormon yang berfungsi merangsang produksi ASI. Hormon yang dimaksud adalah...",
    "options": [
      "ACTH",
      "PTH",
      "TSH",
      "Prolaktin",
      "Aldosteron"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nSekresi prolaktin dirangsang oleh PRH dan isapan bayi. Sebaliknya, peningkatan dopamin atau PIH serta peningkatan kadar prolaktin dalam darah dapat menghambat sekresinya.",
    "visual": null
  },
  {
    "id": 165,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang mahasiswa mengamati peningkatan pigmentasi kulit akibat stimulasi pembentukan melanin pada melanosit. Hormon yang memiliki efek tersebut adalah...",
    "options": [
      "GH",
      "MSH",
      "TSH",
      "ADH",
      "PTH"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nMelanocyte stimulating hormone atau MSH merupakan hormon non-tropik yang meningkatkan pigmentasi kulit dengan merangsang melanin pada melanosit. Dalam materi, sekresinya berkaitan dengan CRH dan dihambat oleh peningkatan kortisol.",
    "visual": null
  },
  {
    "id": 166,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien mengalami dehidrasi sehingga tekanan osmotik darah meningkat. Hipotalamus merespons perubahan tersebut dengan meningkatkan sekresi hormon yang membantu ginjal mempertahankan air. Hormon yang dimaksud adalah...",
    "options": [
      "Prolaktin",
      "TSH",
      "ADH",
      "FSH",
      "MSH"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nADH atau vasopresin membantu mempertahankan cairan dengan meningkatkan permeabilitas air pada tubulus distal dan duktus kolektivus ginjal. Saat tekanan osmotik meningkat, sekresi ADH juga meningkat sehingga reabsorpsi air bertambah dan produksi urine menurun.",
    "visual": null
  },
  {
    "id": 167,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien mengonsumsi cairan dalam jumlah banyak sehingga tekanan osmotik darah menurun. Berdasarkan mekanisme pengaturan ADH, respons yang seharusnya terjadi adalah...",
    "options": [
      "Sekresi ADH meningkat dan produksi urine menurun",
      "Sekresi ADH menurun dan jumlah air yang direabsorpsi berkurang",
      "Sekresi ADH meningkat dan reabsorpsi air berhenti",
      "Sekresi aldosteron meningkat tanpa perubahan ADH",
      "Sekresi oksitosin meningkat sehingga urine tertahan"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nKetika tekanan osmotik menurun, seperti setelah asupan cairan banyak, sekresi ADH berkurang. Akibatnya, lebih sedikit air direabsorpsi sehingga lebih banyak urine dapat dihasilkan.",
    "visual": null
  },
  {
    "id": 168,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien mengalami gangguan mekanisme kontraksi uterus saat persalinan. Hormon hipofisis posterior yang meningkatkan kontraksi otot polos uterus dan bekerja melalui mekanisme umpan balik positif adalah...",
    "options": [
      "ADH",
      "TSH",
      "ACTH",
      "Oksitosin",
      "PTH"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nOksitosin dilepaskan dari hipofisis posterior dan menstimulasi kontraksi otot polos uterus saat persalinan. Mekanisme pelepasannya termasuk umpan balik positif karena kontraksi meningkatkan rangsangan pelepasan oksitosin hingga proses kelahiran selesai.",
    "visual": null
  },
  {
    "id": 169,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang ibu menyusui memiliki produksi ASI yang cukup, tetapi pengeluaran ASI dari payudara mengalami gangguan. Hormon yang berperan dalam kontraksi sel mioepitelial sehingga ASI keluar adalah...",
    "options": [
      "Prolaktin",
      "Oksitosin",
      "Insulin",
      "Glukagon",
      "Kortisol"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nOksitosin merangsang kontraksi sel mioepitelial pada payudara sehingga ASI keluar melalui isapan mulut bayi. Prolaktin terutama merangsang produksi ASI, sehingga keduanya memiliki fungsi yang berbeda.",
    "visual": null
  },
  {
    "id": 170,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang mahasiswa mempelajari anatomi kelenjar tiroid. Ia menemukan bahwa kelenjar ini berbentuk seperti kupu-kupu dan terdiri dari dua lobus yang dihubungkan oleh suatu bagian tengah. Bagian penghubung tersebut disebut...",
    "options": [
      "Isthmus",
      "Korteks",
      "Medula",
      "Kapsula",
      "Hilus"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nKelenjar tiroid berbentuk seperti kupu-kupu dan terdiri atas lobus kanan serta lobus kiri yang dihubungkan oleh isthmus. Kelenjar ini terletak di bagian depan leher, di sekitar trakea dan di bawah kartilago krikoid.",
    "visual": {
      "diagram": "thyroid",
      "part": "isthmus",
      "label": "Isthmus Kelenjar Tiroid"
    }
  },
  {
    "id": 171,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien mengalami gangguan pada sel kelenjar tiroid yang menghasilkan T3 dan T4. Sel yang normalnya mensintesis kedua hormon tersebut adalah...",
    "options": [
      "Sel parafolikular",
      "Sel C",
      "Sel folikel tiroid",
      "Sel alfa pankreas",
      "Sel delta pankreas"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nSel folikel tiroid menghasilkan hormon T4 atau tiroksin dan T3 atau triyodotironin. Sementara itu, sel parafolikular atau sel C menghasilkan kalsitonin yang berperan dalam homeostasis kalsium.",
    "visual": {
      "diagram": "thyroid",
      "part": "follicle_cells",
      "label": "Sel Folikel Tiroid (Penghasil T₃ & T₄)"
    }
  },
  {
    "id": 172,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Pada preparat histologi tiroid terlihat folikel yang dilapisi epitel kubus. Bagian lumen folikel berisi koloid yang menjadi tempat sintesis dan penyimpanan hormon tiroid. Komponen utama koloid tersebut adalah...",
    "options": [
      "Albumin",
      "Hemoglobin",
      "Kolagen",
      "Tiroglobulin",
      "Fibrinogen"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nKoloid dalam folikel tiroid mengandung tiroglobulin. Materi menjelaskan bahwa koloid merupakan tempat hormon tiroid disintesis dan disimpan sebelum hormon dilepaskan ke sirkulasi.",
    "visual": {
      "diagram": "thyroid",
      "part": "colloid",
      "label": "Koloid Folikel Tiroid (Tiroglobulin)"
    }
  },
  {
    "id": 173,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang mahasiswa mempelajari pengaturan kadar kalsium. Ia menemukan bahwa terdapat empat kelenjar kecil yang berada di bagian posterior tiroid dan menghasilkan hormon yang sekresinya dipengaruhi langsung oleh kadar kalsium darah. Kelenjar tersebut adalah...",
    "options": [
      "Kelenjar adrenal",
      "Kelenjar hipofisis",
      "Kelenjar pankreas",
      "Kelenjar tiroid",
      "Kelenjar paratiroid"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nKelenjar paratiroid berjumlah empat dan terletak di posterior kelenjar tiroid. Kelenjar ini menghasilkan PTH yang sekresinya meningkat ketika kadar kalsium dalam darah menurun.",
    "visual": {
      "diagram": "thyroid",
      "part": "parathyroid",
      "label": "4 Kelenjar Paratiroid (Posterior Tiroid)"
    }
  },
  {
    "id": 174,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien mengalami penurunan kadar kalsium darah. Kelenjar paratiroid merespons kondisi tersebut dengan meningkatkan hormon yang membantu mempertahankan konsentrasi kalsium. Hormon tersebut adalah...",
    "options": [
      "Kalsitonin",
      "PTH atau parathormon",
      "Insulin",
      "Glukagon",
      "ADH"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nParathormon atau PTH dihasilkan oleh kelenjar paratiroid. Jika kadar kalsium darah menurun, sekresi PTH meningkat untuk membantu mempertahankan kadar kalsium melalui pengaruh pada ginjal, usus, dan tulang.",
    "visual": null
  },
  {
    "id": 175,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang mahasiswa membandingkan fungsi PTH dengan kalsitonin. Ia menemukan bahwa salah satu hormon diproduksi oleh sel parafolikuler tiroid dan memiliki efek berlawanan terhadap PTH dalam pengaturan kalsium darah. Hormon yang dimaksud adalah...",
    "options": [
      "Tiroksin",
      "TSH",
      "Kalsitonin",
      "Aldosteron",
      "Kortisol"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nKalsitonin dihasilkan oleh sel parafolikuler atau sel C kelenjar tiroid. Fungsinya menurunkan kadar kalsium darah dan bekerja berlawanan dengan kerja parathormon.",
    "visual": null
  },
  {
    "id": 176,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien mengalami gangguan pada kelenjar yang berada di bagian atas ginjal dan memiliki dua komponen endokrin, yaitu korteks serta medula. Kelenjar yang dimaksud adalah...",
    "options": [
      "Kelenjar tiroid",
      "Kelenjar paratiroid",
      "Kelenjar hipofisis",
      "Kelenjar adrenal",
      "Kelenjar pineal"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nKelenjar adrenal atau suprarenal merupakan sepasang organ kecil berbentuk triangular yang terletak di ujung atas ginjal. Kelenjar ini memiliki dua komponen endokrin yaitu korteks dan medula.",
    "visual": {
      "diagram": "adrenal",
      "part": "adrenal",
      "label": "Kelenjar Adrenal (Suprarenal di Atas Ginjal)",
      "meshes": [
        "adrenal_l",
        "adrenal_r",
        "kidney_l",
        "kidney_r"
      ],
      "selectedMesh": "adrenal_l"
    }
  },
  {
    "id": 177,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien mengalami gangguan pada sekresi hormon katekolamin akibat kerusakan bagian dalam kelenjar adrenal. Bagian adrenal yang normalnya menghasilkan epinefrin dan norepinefrin adalah...",
    "options": [
      "Korteks adrenal",
      "Medula adrenal",
      "Zona glomerulosa",
      "Kelenjar paratiroid",
      "Korteks tiroid"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nMedula adrenal menghasilkan katekolamin berupa epinefrin dan norepinefrin. Korteks adrenal menghasilkan kelompok hormon adrenokortikal, seperti glukokortikoid, mineralokortikoid, androgen, dan estrogen.",
    "visual": {
      "diagram": "adrenal",
      "part": "medulla",
      "label": "Medula Adrenal (Katekolamin)",
      "meshes": [
        "adrenal_l",
        "adrenal_r",
        "kidney_l"
      ],
      "selectedMesh": "adrenal_l"
    }
  },
  {
    "id": 178,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien mengalami peningkatan kadar glukosa darah akibat efek hormon yang meningkatkan glukoneogenesis dan melawan efek insulin. Hormon tersebut berasal dari korteks adrenal dan dikenal sebagai...",
    "options": [
      "Aldosteron",
      "ADH",
      "Oksitosin",
      "Kortisol",
      "Kalsitonin"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nKortisol merupakan glukokortikoid yang merangsang glukoneogenesis dan melawan efek insulin sehingga dapat meningkatkan kadar glukosa darah. Kortisol juga memengaruhi metabolisme protein dan lemak serta respons imun.",
    "visual": {
      "diagram": "adrenal",
      "part": "cortex",
      "label": "Korteks Adrenal (Kortisol)",
      "meshes": [
        "adrenal_l",
        "adrenal_r"
      ],
      "selectedMesh": "adrenal_l"
    }
  },
  {
    "id": 179,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien mengalami gangguan keseimbangan natrium dan kalium akibat penurunan hormon mineralokortikoid. Hormon yang normalnya merangsang reabsorpsi natrium dan ekskresi kalium di ginjal adalah...",
    "options": [
      "Kortisol",
      "Epinefrin",
      "Aldosteron",
      "Insulin",
      "Prolaktin"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nAldosteron merupakan mineralokortikoid yang merangsang reabsorpsi natrium dan ekskresi kalium melalui urine. Reabsorpsi natrium juga disertai retensi air sehingga aldosteron berperan dalam pengaturan volume dan tekanan darah.",
    "visual": {
      "diagram": "adrenal",
      "part": "cortex",
      "label": "Korteks Adrenal (Aldosteron)",
      "meshes": [
        "adrenal_l",
        "adrenal_r"
      ],
      "selectedMesh": "adrenal_l"
    }
  },
  {
    "id": 180,
    "section": "endokrin",
    "sectionTitle": "Sistem Endokrin",
    "text": "Seorang pasien mengalami peningkatan kadar glukosa darah setelah makan. Pankreas memberikan respons dengan meningkatkan sekresi hormon yang membantu memasukkan glukosa ke dalam sel untuk digunakan sebagai energi. Hormon tersebut adalah...",
    "options": [
      "Glukagon",
      "Somatostatin",
      "Kalsitonin",
      "Insulin",
      "Aldosteron"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nInsulin diproduksi oleh sel beta pankreas. Peningkatan glukosa darah merangsang sekresi insulin sehingga glukosa dapat masuk ke sel, digunakan sebagai energi, dan disimpan dalam bentuk cadangan.",
    "visual": {
      "diagram": "pancreas",
      "part": "islets",
      "label": "Pankreas (Sel Beta Pulau Langerhans)",
      "meshes": [
        "pancreas"
      ],
      "selectedMesh": "pancreas"
    }
  },
  {
    "id": 181,
    "section": "usus_besar",
    "sectionTitle": "Praktikum Usus Besar & Histologi",
    "text": "Dalam praktikum anatomi, seorang mahasiswa mengamati bagian pertama usus besar yang berbentuk seperti kantong dan terletak di area pertemuan ileum dengan kolon. Struktur yang dimaksud adalah...",
    "options": [
      "Kolon transversum",
      "Kolon sigmoid",
      "Rektum",
      "Sekum",
      "Kanalis analis"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nSekum atau cecum merupakan bagian awal usus besar yang berbentuk seperti kantong dan berada di daerah pertemuan ileum dengan kolon. Struktur ini berdekatan dengan katup ileosekal dan apendiks vermiformis.",
    "visual": {
      "diagram": "colon",
      "part": "cecum",
      "label": "Sekum (Cecum)",
      "meshes": [
        "colon",
        "appendix",
        "small_intestine",
        "rectum"
      ],
      "selectedMesh": "colon"
    }
  },
  {
    "id": 182,
    "section": "usus_besar",
    "sectionTitle": "Praktikum Usus Besar & Histologi",
    "text": "Seorang mahasiswa menelusuri jalur isi saluran pencernaan dari sekum menuju bagian atas abdomen sebelum melintasi rongga abdomen secara horizontal. Bagian usus besar yang pertama kali dilewati setelah sekum adalah...",
    "options": [
      "Kolon asendens",
      "Kolon desendens",
      "Kolon sigmoid",
      "Rektum",
      "Kanalis analis"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nKolon asendens merupakan bagian kolon yang naik dari sekum menuju fleksura kolika kanan atau fleksura hepatika. Setelah itu, jalur dilanjutkan menuju kolon transversum.",
    "visual": {
      "diagram": "colon",
      "part": "ascending",
      "label": "Kolon Asendens",
      "meshes": [
        "colon",
        "appendix",
        "rectum"
      ],
      "selectedMesh": "colon"
    }
  },
  {
    "id": 183,
    "section": "usus_besar",
    "sectionTitle": "Praktikum Usus Besar & Histologi",
    "text": "Dalam pemeriksaan gambar usus besar, mahasiswa menemukan bagian kolon yang berjalan melintang dari sisi kanan menuju sisi kiri abdomen. Bagian tersebut adalah...",
    "options": [
      "Kolon asendens",
      "Kolon transversum",
      "Kolon desendens",
      "Kolon sigmoid",
      "Rektum"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nKolon transversum merupakan bagian usus besar yang berjalan secara horizontal atau melintang dari sisi kanan menuju sisi kiri abdomen. Struktur ini berada di antara kolon asendens dan desendens.",
    "visual": {
      "diagram": "colon",
      "part": "transverse",
      "label": "Kolon Transversum",
      "meshes": [
        "colon",
        "rectum"
      ],
      "selectedMesh": "colon"
    }
  },
  {
    "id": 184,
    "section": "usus_besar",
    "sectionTitle": "Praktikum Usus Besar & Histologi",
    "text": "Seorang mahasiswa melihat gambar anatomi kolon dan menemukan bagian yang berjalan turun pada sisi kiri abdomen setelah melewati fleksura kolika kiri. Bagian tersebut adalah...",
    "options": [
      "Kolon transversum",
      "Kolon asendens",
      "Sekum",
      "Kolon sigmoid",
      "Kolon desendens"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nKolon desendens merupakan bagian kolon yang berjalan turun pada sisi kiri abdomen setelah fleksura kolika kiri atau splenic flexure. Bagian ini berlanjut menuju kolon sigmoid.",
    "visual": {
      "diagram": "colon",
      "part": "descending",
      "label": "Kolon Desendens",
      "meshes": [
        "colon",
        "rectum"
      ],
      "selectedMesh": "colon"
    }
  },
  {
    "id": 185,
    "section": "usus_besar",
    "sectionTitle": "Praktikum Usus Besar & Histologi",
    "text": "Seorang mahasiswa mengamati bagian kolon yang berbentuk seperti huruf S dan menjadi penghubung antara kolon desendens dengan rektum. Struktur yang dimaksud adalah...",
    "options": [
      "Kolon sigmoid",
      "Sekum",
      "Kolon transversum",
      "Kolon asendens",
      "Fleksura hepatika"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nKolon sigmoid merupakan bagian kolon berbentuk seperti huruf S yang menghubungkan kolon desendens dengan rektum. Bagian ini menjadi salah satu struktur utama dalam rangkaian anatomi usus besar.",
    "visual": {
      "diagram": "colon",
      "part": "sigmoid",
      "label": "Kolon Sigmoid",
      "meshes": [
        "colon",
        "rectum"
      ],
      "selectedMesh": "colon"
    }
  },
  {
    "id": 186,
    "section": "usus_besar",
    "sectionTitle": "Praktikum Usus Besar & Histologi",
    "text": "Dalam praktikum, mahasiswa mengidentifikasi struktur yang menjadi bagian akhir usus besar sebelum berlanjut menuju lubang pengeluaran. Bagian tersebut berfungsi sebagai bagian akhir saluran sebelum kanalis analis. Struktur yang dimaksud adalah...",
    "options": [
      "Sekum",
      "Kolon asendens",
      "Rektum",
      "Kolon transversum",
      "Kolon desendens"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nRektum merupakan bagian akhir usus besar sebelum berlanjut ke kanalis analis. Dalam gambar anatomi praktikum, rektum ditunjukkan berada di bawah kolon sigmoid.",
    "visual": {
      "diagram": "colon",
      "part": "rectum",
      "label": "Rektum",
      "meshes": [
        "colon",
        "rectum",
        "anal_sphincter"
      ],
      "selectedMesh": "rectum"
    }
  },
  {
    "id": 187,
    "section": "usus_besar",
    "sectionTitle": "Praktikum Usus Besar & Histologi",
    "text": "Seorang mahasiswa mengamati hubungan antara ileum dan usus besar. Terdapat struktur berbentuk katup yang berada pada pertemuan kedua bagian tersebut. Struktur tersebut disebut...",
    "options": [
      "Sfingter anal eksternal",
      "Katup ileosekal",
      "Fleksura hepatika",
      "Apendiks vermiformis",
      "Taenia coli"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nKatup ileosekal atau ileocecal valve berada pada pertemuan ileum dan sekum. Struktur ini ditampilkan pada gambar anatomi usus besar dalam materi praktikum.",
    "visual": {
      "diagram": "colon",
      "part": "ileocecal_valve",
      "label": "Katup Ileosekal",
      "meshes": [
        "small_intestine",
        "colon",
        "appendix"
      ],
      "selectedMesh": "small_intestine"
    }
  },
  {
    "id": 188,
    "section": "usus_besar",
    "sectionTitle": "Praktikum Usus Besar & Histologi",
    "text": "Pada gambar anatomi usus besar, terdapat struktur kecil menyerupai tonjolan berbentuk seperti cacing yang melekat pada sekum. Struktur yang dimaksud adalah...",
    "options": [
      "Apendiks vermiformis",
      "Kolon sigmoid",
      "Fleksura splenika",
      "Taenia coli",
      "Kanalis analis"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nApendiks vermiformis merupakan struktur berbentuk seperti cacing yang melekat pada sekum. Struktur ini dapat dikenali melalui gambar anatomi usus besar pada slide praktikum.",
    "visual": {
      "diagram": "colon",
      "part": "appendix",
      "label": "Apendiks Vermiformis",
      "meshes": [
        "appendix",
        "colon",
        "small_intestine"
      ],
      "selectedMesh": "appendix"
    }
  },
  {
    "id": 189,
    "section": "usus_besar",
    "sectionTitle": "Praktikum Usus Besar & Histologi",
    "text": "Seorang mahasiswa diminta menentukan nama pertemuan kolon transversum dengan kolon desendens pada sisi kiri abdomen. Struktur tersebut dikenal sebagai...",
    "options": [
      "Fleksura hepatika",
      "Fleksura kolika kanan",
      "Fleksura ileosekal",
      "Fleksura splenika atau left colic flexure",
      "Fleksura sigmoid"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nFleksura splenika atau left colic flexure merupakan lekukan pada sisi kiri yang menghubungkan kolon transversum dan kolon desendens. Pada sisi kanan terdapat right colic flexure atau fleksura hepatika.",
    "visual": {
      "diagram": "colon",
      "part": "splenic_flexure",
      "label": "Fleksura Splenika (Left Colic Flexure)",
      "meshes": [
        "colon",
        "rectum"
      ],
      "selectedMesh": "colon"
    }
  },
  {
    "id": 190,
    "section": "usus_besar",
    "sectionTitle": "Praktikum Usus Besar & Histologi",
    "text": "Dalam gambar anatomi kolon, mahasiswa menemukan lekukan yang terletak di sisi kanan abdomen dan berhubungan dengan area hati. Nama struktur tersebut adalah...",
    "options": [
      "Fleksura splenika",
      "Fleksura sigmoid",
      "Fleksura hepatika",
      "Fleksura ileosekal",
      "Fleksura rektal"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nFleksura hepatika atau right colic flexure merupakan lekukan pada pertemuan kolon asendens dengan kolon transversum di sisi kanan abdomen. Nama hepatika berkaitan dengan letaknya di dekat hati.",
    "visual": {
      "diagram": "colon",
      "part": "hepatic_flexure",
      "label": "Fleksura Hepatika (Right Colic Flexure)",
      "meshes": [
        "colon",
        "rectum"
      ],
      "selectedMesh": "colon"
    }
  },
  {
    "id": 191,
    "section": "usus_besar",
    "sectionTitle": "Praktikum Usus Besar & Histologi",
    "text": "Seorang mahasiswa mengamati gambar struktur usus besar dan menemukan tonjolan-tonjolan seperti kantong pada permukaan kolon. Struktur tersebut dikenal sebagai...",
    "options": [
      "Vili intestinalis",
      "Haustra",
      "Mikrovili",
      "Plicae circulares",
      "Folikel limfoid"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nHaustra merupakan tonjolan atau kantong-kantong pada permukaan kolon yang terlihat pada gambar anatomi usus besar. Struktur ini menjadi salah satu ciri khas yang ditandai dalam materi praktikum.",
    "visual": {
      "diagram": "colon",
      "part": "haustra",
      "label": "Haustra Kolon",
      "meshes": [
        "colon"
      ],
      "selectedMesh": "colon"
    }
  },
  {
    "id": 192,
    "section": "usus_besar",
    "sectionTitle": "Praktikum Usus Besar & Histologi",
    "text": "Pada preparat usus besar, mahasiswa melihat pita otot longitudinal yang diberi label khusus pada permukaan kolon. Struktur tersebut adalah...",
    "options": [
      "Taenia coli",
      "Haustra",
      "Mesokolon transversum",
      "Apendiks vermiformis",
      "Katup ileosekal"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nTaenia coli merupakan pita otot longitudinal yang ditampilkan pada gambar anatomi usus besar. Struktur ini berbeda dari haustra, yaitu tonjolan berbentuk kantong pada permukaan kolon.",
    "visual": {
      "diagram": "colon",
      "part": "taenia_coli",
      "label": "Taenia Coli (Pita Otot Longitudinal)",
      "meshes": [
        "colon"
      ],
      "selectedMesh": "colon"
    }
  },
  {
    "id": 193,
    "section": "usus_besar",
    "sectionTitle": "Praktikum Usus Besar & Histologi",
    "text": "Seorang mahasiswa diminta mengidentifikasi struktur kecil berupa tonjolan lemak yang melekat pada permukaan luar kolon. Struktur tersebut dikenal dengan nama...",
    "options": [
      "Haustra",
      "Taenia coli",
      "Epiploic appendages",
      "Apendiks vermiformis",
      "Mesokolon"
    ],
    "correct": 2,
    "explanation": "PEMBAHASAN:\nEpiploic appendages merupakan tonjolan kecil berisi jaringan lemak yang melekat pada permukaan luar kolon. Struktur ini ditandai secara khusus pada diagram anatomi usus besar.",
    "visual": {
      "diagram": "colon",
      "part": "epiploic",
      "label": "Epiploic Appendages",
      "meshes": [
        "colon"
      ],
      "selectedMesh": "colon"
    }
  },
  {
    "id": 194,
    "section": "usus_besar",
    "sectionTitle": "Praktikum Usus Besar & Histologi",
    "text": "Dalam praktikum, mahasiswa diminta menunjukkan lapisan atau struktur pada usus besar yang berupa lipatan penggantung dan berhubungan dengan kolon transversum. Struktur yang tampak pada gambar anatomi adalah...",
    "options": [
      "Mesokolon transversum",
      "Taenia coli",
      "Haustra",
      "Apendiks",
      "Sfingter anal"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nMesokolon transversum merupakan struktur penggantung kolon transversum yang ditandai pada diagram anatomi. Struktur ini perlu dibedakan dari taenia coli dan haustra yang merupakan ciri permukaan kolon.",
    "visual": {
      "diagram": "colon",
      "part": "mesocolon",
      "label": "Mesokolon Transversum",
      "meshes": [
        "colon"
      ],
      "selectedMesh": "colon"
    }
  },
  {
    "id": 195,
    "section": "usus_besar",
    "sectionTitle": "Praktikum Usus Besar & Histologi",
    "text": "Seorang mahasiswa mengamati preparat histologi usus besar dan menemukan sel yang berfungsi menyerap air. Pada gambar praktikum, sel tersebut ditunjukkan sebagai...",
    "options": [
      "Sel parietal",
      "Sel chief",
      "Sel goblet",
      "Sel absorptif",
      "Sel beta"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nGambar histologi pada materi praktikum menunjukkan absorptive cell sebagai sel yang menyerap air. Sel goblet memiliki fungsi berbeda, yaitu mensekresikan mukus.",
    "visual": {
      "diagram": "colon_histology",
      "part": "absorptive_cell",
      "label": "Sel Absorptif (Penyerap Air)"
    }
  },
  {
    "id": 196,
    "section": "usus_besar",
    "sectionTitle": "Praktikum Usus Besar & Histologi",
    "text": "Pada preparat histologi usus besar, mahasiswa menemukan sel yang menghasilkan mukus untuk melapisi permukaan saluran. Nama sel tersebut sesuai dengan label pada materi adalah...",
    "options": [
      "Sel absorptif",
      "Sel goblet",
      "Sel epitel kubus",
      "Sel parietal",
      "Sel podosit"
    ],
    "correct": 1,
    "explanation": "PEMBAHASAN:\nSel goblet pada gambar praktikum ditunjukkan sebagai sel yang mensekresikan mukus. Sementara itu, absorptive cell memiliki fungsi menyerap air.",
    "visual": {
      "diagram": "colon_histology",
      "part": "goblet_cell",
      "label": "Sel Goblet (Sekresi Mukus)"
    }
  },
  {
    "id": 197,
    "section": "usus_besar",
    "sectionTitle": "Praktikum Usus Besar & Histologi",
    "text": "Seorang mahasiswa mengamati gambar histologi usus besar dan melihat bagian berupa saluran atau kelenjar yang terbuka pada permukaan mukosa. Struktur tersebut diberi label sebagai...",
    "options": [
      "Intestinal gland",
      "Glomerulus",
      "Kapsula Bowman",
      "Folikel tiroid",
      "Kelenjar adrenal"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nPada gambar histologi usus besar, intestinal gland atau kelenjar intestinal ditampilkan sebagai struktur pada mukosa. Gambar juga memperlihatkan sel absorptif serta sel goblet sebagai komponen epitel.",
    "visual": {
      "diagram": "colon_histology",
      "part": "intestinal_gland",
      "label": "Intestinal Gland (Kelenjar Mukosa)"
    }
  },
  {
    "id": 198,
    "section": "usus_besar",
    "sectionTitle": "Praktikum Usus Besar & Histologi",
    "text": "Dalam praktikum, mahasiswa diminta mengidentifikasi lapisan jaringan yang berada di bawah muscularis mucosae pada gambar histologi usus besar. Struktur tersebut adalah...",
    "options": [
      "Mikrovili",
      "Epitel permukaan",
      "Lumen intestinal",
      "Submukosa",
      "Koloid"
    ],
    "correct": 3,
    "explanation": "PEMBAHASAN:\nSubmukosa merupakan lapisan jaringan yang ditunjukkan di bawah muscularis mucosae dalam gambar histologi usus besar. Lapisan tersebut berbeda dari epitel, kelenjar intestinal, dan komponen sel di permukaan.",
    "visual": {
      "diagram": "colon_histology",
      "part": "submucosa",
      "label": "Submukosa (Di Bawah Muscularis Mucosae)"
    }
  },
  {
    "id": 199,
    "section": "usus_besar",
    "sectionTitle": "Praktikum Usus Besar & Histologi",
    "text": "Seorang mahasiswa mengamati permukaan sel absorptif pada gambar histologi. Pada bagian apikal terlihat struktur sangat kecil yang disebut mikrovili. Struktur yang ditunjukkan tersebut berhubungan dengan...",
    "options": [
      "Penghantaran impuls saraf",
      "Pembentukan hormon tiroid",
      "Penyerapan udara inspirasi",
      "Kontraksi sel otot polos",
      "Permukaan sel absorptif"
    ],
    "correct": 4,
    "explanation": "PEMBAHASAN:\nMikrovili ditunjukkan pada permukaan sel absorptif dalam gambar histologi usus besar. Materi juga memberi label bahwa sel absorptif berperan menyerap air, sedangkan sel goblet menghasilkan mukus.",
    "visual": {
      "diagram": "colon_histology",
      "part": "microvilli",
      "label": "Mikrovili pada Permukaan Sel Absorptif"
    }
  },
  {
    "id": 200,
    "section": "usus_besar",
    "sectionTitle": "Praktikum Usus Besar & Histologi",
    "text": "Dalam praktikum anatomi, mahasiswa diminta membedakan bagian akhir usus besar dengan struktur yang mengontrol pengeluaran melalui lubang anus. Bagian yang ditunjukkan pada gambar sebagai otot pengendali di sekitar saluran anus adalah...",
    "options": [
      "Sfingter anal eksternal",
      "Katup ileosekal",
      "Taenia coli",
      "Fleksura hepatika",
      "Epiploic appendages"
    ],
    "correct": 0,
    "explanation": "PEMBAHASAN:\nSfingter anal eksternal merupakan struktur otot yang ditandai pada gambar di sekitar bagian akhir saluran anus. Struktur ini berbeda dari rektum dan kanalis analis yang merupakan bagian dari jalur anatomi usus besar.",
    "visual": {
      "diagram": "colon",
      "part": "anal_sphincter",
      "label": "Sfingter Anal Eksternal",
      "meshes": [
        "colon",
        "rectum",
        "anal_sphincter"
      ],
      "selectedMesh": "anal_sphincter"
    }
  }
];
