// src/data/quiziz/ikm/ujianSulit50.js
// Paket 50 Soal Ujian Paling Sulit (HOTS C4–C5) Ilmu Kesehatan Masyarakat (IKM · Prodi Gizi Klinik)
// Distribusi: TM 1 (6), TM 2 (6), TM 3 (6), TM 4 (6), TM 5 (6), TM 6 (6), TM 7 (7), TM 8 (7) = 50 Soal.
// Kunci jawaban A–E seimbang ketat (10×0, 10×1, 10×2, 10×3, 10×4), tanpa pola berulang,
// setiap soal memiliki pembahasan unik + analisis khusus tiap opsi A–E (optionExplanations).

export const IKM_UJIAN_SULIT_50 = [
  {
    "id": 2001,
    "tm": 1,
    "materiTag": "TM 1 · Manajemen Yankes",
    "materiSub": "HOTS · Sistem Input–Impact & 6M",
    "visual": {
      "diagram": "manajemen_6m_poace",
      "part": "system",
      "label": "Alur Sistem Manajemen Input → Process → Output → Outcome → Impact"
    },
    "text": "Dinas Kesehatan melaporkan: (1) tersedia 12 antropometri kit dan 4 nutrisionis baru, (2) 92% balita terukur berat dan tingginya setiap bulan, (3) 68% ibu balita mampu menyusun menu MP-ASI tinggi protein hewani, (4) prevalensi stunting kabupaten turun dari 22% menjadi 15% dalam tiga tahun. Urutan komponen sistem yang tepat untuk data (1)–(4) adalah:",
    "options": [
      "Input – Process – Output – Outcome",
      "Input – Output – Impact – Outcome",
      "Process – Output – Outcome – Impact",
      "Input – Output – Outcome – Impact",
      "Resource – Process – Impact – Output"
    ],
    "correct": 3,
    "explanation": "Alat dan SDM (1) adalah Input; cakupan pengukuran balita 92% (2) adalah Output layanan langsung; perubahan perilaku ibu menyusun MP-ASI (3) adalah Outcome; sedangkan penurunan prevalensi stunting jangka panjang (4) merupakan Impact.",
    "optionExplanations": [
      "Keliru karena cakupan 92% balita terukur sudah berupa keluaran (Output), bukan lagi Process, dan turunnya stunting adalah Impact.",
      "Keliru karena perilaku ibu menyusun MP-ASI adalah Outcome jangka menengah, sedangkan penurunan stunting adalah Impact jangka panjang.",
      "Keliru karena ketersediaan alat dan tenaga (1) merupakan Input, bukan kegiatan pelaksanaan (Process).",
      "Tepat: (1) sumber daya = Input, (2) cakupan layanan = Output, (3) perubahan perilaku = Outcome, (4) derajat kesehatan jangka panjang = Impact.",
      "Keliru karena istilah baku sistem layanan kesehatan memakai Input–Process–Output–Outcome–Impact dan urutannya tidak cocok."
    ]
  },
  {
    "id": 2002,
    "tm": 1,
    "materiTag": "TM 1 · Manajemen Yankes",
    "materiSub": "HOTS · Analisis Kegagalan POACE",
    "visual": {
      "diagram": "manajemen_6m_poace",
      "part": "poace",
      "label": "Diagnosis Tahap Kritis pada Siklus POACE"
    },
    "text": "Program suplementasi TTD remaja putri di 8 SMA sudah memiliki rencana anggaran lengkap, pembagian tugas guru UKS jelas, dan tablet terdistribusi tepat waktu. Namun, setelah 4 bulan diketahui 70% siswi membuang tablet karena tidak pernah ada pencatatan minum bersama mingguan dan tidak ada pengecekan stok berkala oleh petugas. Fungsi POACE yang paling lemah pada kasus ini adalah:",
    "options": [
      "Planning dan Organizing karena tujuan program belum disusun",
      "Controlling karena pengawasan kepatuhan berjalan tidak terukur",
      "Organizing dan Actuating karena distribusi tablet terlambat",
      "Planning saja karena kebutuhan anggaran sekolah belum dihitung",
      "Market analysis saja karena siswi SMA bukan sasaran program TTD"
    ],
    "correct": 1,
    "explanation": "Planning, Organizing, dan distribusi awal (Actuating) sudah terlaksana, tetapi ketiadaan pemantauan rutin dan pencatatan kepatuhan selama 4 bulan merupakan kegagalan fungsi Controlling (pengawasan dan pengendalian).",
    "optionExplanations": [
      "Keliru karena soal menegaskan rencana anggaran (Planning) dan pembagian tugas (Organizing) telah tersusun lengkap.",
      "Tepat: Controlling berfungsi memantau kesesuaian pelaksanaan dengan standar secara berkala agar penyimpangan segera terkoreksi.",
      "Keliru karena tablet justru disebutkan sudah terdistribusi tepat waktu ke seluruh sekolah sasaran.",
      "Keliru karena anggaran sudah lengkap; masalahnya adalah tidak adanya pemantauan selama pelaksanaan.",
      "Keliru karena remaja putri SMA justru merupakan sasaran prioritas suplementasi TTD pencegahan anemia."
    ]
  },
  {
    "id": 2003,
    "tm": 1,
    "materiTag": "TM 1 · Manajemen Yankes",
    "materiSub": "HOTS · Matriks Efektivitas vs Efisiensi",
    "text": "Bandingkan dua klinik gizi: Klinik A mencapai 95% target penurunan HbA1c pasien DM tetapi biaya operasional per pasien 2,5 kali lipat standar akibat pemeriksaan berulang yang tidak perlu; Klinik B mencapai 94% target penurunan HbA1c dengan biaya 15% di bawah pagu tanpa mengurangi mutu konseling. Penilaian manajerial paling akurat adalah:",
    "options": [
      "Klinik B tidak efisien karena menekan anggaran di bawah pagu standar",
      "Klinik A efisien namun tidak efektif; Klinik B efektif namun boros",
      "Klinik A dan Klinik B sama-sama gagal karena target belum 100%",
      "Klinik A lebih unggul karena persentase capaian 1% lebih tinggi",
      "Klinik A efektif namun tidak efisien; Klinik B efektif sekaligus efisien"
    ],
    "correct": 4,
    "explanation": "Efektivitas diukur dari ketercapaian tujuan (keduanya ~94–95% sehingga efektif), sedangkan efisiensi diukur dari hematnya pemakaian sumber daya; Klinik A boros (tidak efisien) sedangkan Klinik B hemat biaya dengan hasil setara (efisien).",
    "optionExplanations": [
      "Keliru karena menggunakan biaya lebih rendah tanpa mengorbankan mutu klinis adalah definisi efisiensi yang optimal.",
      "Keliru karena biaya 2,5× lipat standar jelas tidak efisien, dan Klinik B justru hemat 15% di bawah pagu.",
      "Keliru karena capaian 94–95% pada target klinis merupakan keberhasilan efektivitas tinggi tanpa harus selalu mutlak 100%.",
      "Keliru secara manajerial karena selisih 1% tidak sebanding dengan pemborosan biaya 250% akibat tes berulang yang tidak perlu.",
      "Tepat: Klinik A mencapai tujuan (efektif) dengan pemborosan biaya (tidak efisien), sementara Klinik B mencapai tujuan sekaligus hemat sumber daya."
    ]
  },
  {
    "id": 2004,
    "tm": 1,
    "materiTag": "TM 1 · Manajemen Yankes",
    "materiSub": "HOTS · Integrasi 6M di Layanan Gizi",
    "text": "Sebuah klinik pratama memiliki dokter, ahli gizi, dan dana memadai, tetapi angka kunjungan ulang konseling diet sangat rendah karena jam buka klinik hanya pukul 08.00–11.00 saat mayoritas pekerja kantor sedang rapat dan lokasi tidak memiliki petunjuk layanan. Unsur 6M yang paling perlu direvisi pengelola klinik adalah:",
    "options": [
      "Method dan Market karena jadwal layanan tidak sesuai profil sasaran",
      "Material dan Machine karena bahan edukasi diet kurang lengkap",
      "Man dan Money karena tenaga gizi belum ditambah jumlahnya",
      "Machine dan Money karena belum membeli alat bioimpedance baru",
      "Man dan Material karena dokter belum menulis resep suplemen"
    ],
    "correct": 0,
    "explanation": "Kesesuaian tata cara/jadwal operasional adalah unsur Method, sedangkan pemetaan kebutuhan dan aksesibilitas kelompok sasaran pengguna jasa adalah unsur Market; keduanya harus diselaraskan agar kunjungan ulang meningkat.",
    "optionExplanations": [
      "Tepat: penyesuaian sistem jadwal layanan (Method) dengan kebutuhan pekerja kantor sebagai pengguna layanan (Market) menjawab akar masalah.",
      "Keliru karena hambatan utama bukan ketiadaan bahan atau mesin, melainkan jam layanan dan jangkauan sasaran.",
      "Keliru karena soal secara eksplisit menyatakan SDM (Man) dan dana (Money) klinik sudah memadai.",
      "Keliru karena pembelian alat mahal tidak menyelesaikan bentrokan jam buka dengan jam kerja sasaran.",
      "Keliru karena rendahnya kunjungan konseling tidak disebabkan kurangnya resep suplemen oleh dokter."
    ]
  },
  {
    "id": 2005,
    "tm": 1,
    "materiTag": "TM 1 · Manajemen Yankes",
    "materiSub": "HOTS · Stratifikasi Layanan Primer–Sekunder–Tersier",
    "visual": {
      "diagram": "manajemen_6m_poace",
      "part": "tingkatan",
      "label": "Stratifikasi 3 Tingkatan Pelayanan Kesehatan"
    },
    "text": "Seorang anak usia 4 tahun dengan gizi buruk komplikasi penyakit jantung bawaan kompleks dan gagal napas awalnya ditemukan oleh kader saat penimbangan rutin, lalu distabilisasi awal di Puskesmas, dirujuk ke RSUD Tipe C untuk rawat inap dokter spesialis anak, dan akhirnya dikirim ke RS Tipe A untuk bedah kardiotoraks anak. Alur tersebut mencerminkan urutan jenjang layanan:",
    "options": [
      "Sekunder → Primer → Tersier → Rehabilitatif",
      "Tersier → Sekunder → Primer → Komunitas",
      "Primer (UKBM & FKTP) → Sekunder (Spesialistik) → Tersier (Subspesialistik)",
      "Sekunder (Kader & Puskesmas) → Tersier (RSUD C) → Primer (RS A)",
      "Subspesialistik → Spesialistik dasar → Promotif tingkat desa"
    ],
    "correct": 2,
    "explanation": "Penemuan kader Posyandu dan stabilisasi Puskesmas adalah layanan Primer, penanganan dokter spesialis anak di RSUD Tipe C adalah layanan Sekunder, dan bedah kardiotoraks anak di RS Tipe A adalah layanan Tersier.",
    "optionExplanations": [
      "Keliru karena Posyandu dan Puskesmas berada pada jenjang Primer, bukan Sekunder.",
      "Keliru karena urutan alur rujukan bergerak dari primer ke tersier, bukan sebaliknya.",
      "Tepat: kasus bergerak logis dari jejaring primer (Posyandu–Puskesmas) menuju sekunder (RS C spesialis) hingga tersier (RS A subspesialis).",
      "Keliru karena kader/Puskesmas bukan layanan sekunder dan RS Tipe A merupakan layanan tersier, bukan primer.",
      "Keliru karena urutan tersebut terbalik dari puncak ke dasar."
    ]
  },
  {
    "id": 2006,
    "tm": 1,
    "materiTag": "TM 1 · Manajemen Yankes",
    "materiSub": "HOTS · Evaluating vs Controlling",
    "text": "Pada akhir tahun anggaran, tim manajemen Puskesmas membandingkan capaian prevalensi anemia ibu hamil tahun ini (18%) terhadap baseline tahun lalu (27%) serta menganalisis apakah strategi edukasi kelas ibu hamil perlu dipertahankan atau diganti pada RUK tahun depan. Perbedaan mendasar kegiatan ini dibandingkan Controlling rutin bulanan adalah:",
    "options": [
      "Controlling dilakukan setahun sekali sedangkan Evaluating dilakukan setiap hari kerja",
      "Kegiatan ini berupa Organizing yang menetapkan struktur organisasi baru di awal semester",
      "Kegiatan ini berupa Actuating yang menggerakkan kader turun langsung ke lapangan",
      "Kegiatan ini hanya mengumpulkan data Input tanpa melihat perubahan Outcome",
      "Kegiatan ini berupa Evaluating yang menilai dampak akhir untuk siklus perencanaan berikutnya"
    ],
    "correct": 4,
    "explanation": "Controlling berlangsung kontinu saat program berjalan untuk mengoreksi deviasi operasional, sedangkan Evaluating dilakukan periodik/di akhir siklus guna menilai hasil/dampak program sebagai dasar perbaikan Planning periode berikutnya.",
    "optionExplanations": [
      "Keliru karena justru terbalik: Controlling dilakukan secara berkala/kontinu selama proses, sedangkan Evaluating komprehensif di akhir siklus.",
      "Keliru karena Organizing berkaitan dengan pembagian kerja dan struktur wewenang, bukan penilaian dampak akhir tahun.",
      "Keliru karena Actuating adalah penggerakan pelaksanaan harian, bukan evaluasi dampak komparatif tahunan.",
      "Keliru karena prevalensi anemia 27% → 18% adalah indikator Outcome/Impact, bukan sekadar data Input.",
      "Tepat: membandingkan capaian akhir terhadap baseline untuk menentukan keberlanjutan strategi RUK adalah hakikat Evaluating."
    ]
  },
  {
    "id": 2007,
    "tm": 2,
    "materiTag": "TM 2 · Posyandu & ILP",
    "materiSub": "HOTS · Batas Kewenangan Kader pada Meja 1–5",
    "visual": {
      "diagram": "posyandu_5meja_ilp",
      "part": "5meja",
      "label": "Pembagian Peran Kader (Meja 1–4) vs Nakes (Meja 5)"
    },
    "text": "Saat hari buka Posyandu balita, seorang ibu meminta suntik KB 3 bulan dan imunisasi DPT-HB-HiB untuk bayinya usia 3 bulan, sementara bidan desa terlambat hadir 45 menit. Kader senior menawarkan menyuntikkan KB terlebih dahulu agar antrean tidak menumpuk. Tindakan paling sesuai prosedur Posyandu adalah:",
    "options": [
      "Memperbolehkan kader senior menyuntik KB asal memakai spuit steril baru",
      "Menunda pelayanan suntik KB dan imunisasi hingga bidan hadir di Meja 5, sembari kader menyelesaikan Meja 1–4",
      "Mengalihkan suntik KB ke Meja 4 penyuluhan agar tidak mengganggu penimbangan",
      "Memberikan imunisasi oleh kader lalu menunggu bidan khusus untuk suntik KB",
      "Menutup seluruh layanan Meja 1–4 hingga dokter Puskesmas tiba di lokasi"
    ],
    "correct": 1,
    "explanation": "Pada Posyandu, kader hanya berwenang melaksanakan Meja 1–4 dan layanan KB non-injeksi (kondom/pil ulangan). Suntik KB serta imunisasi merupakan tindakan medis Meja 5 yang mutlak hanya boleh dilakukan tenaga kesehatan (bidan/perawat).",
    "optionExplanations": [
      "Keliru dan berbahaya: kader tidak memiliki kewenangan legal maupun klinis untuk melakukan tindakan injeksi.",
      "Tepat: kader menuntaskan pendaftaran, penimbangan, pencatatan KMS, dan penyuluhan (Meja 1–4), sedangkan tindakan suntik menunggu bidan di Meja 5.",
      "Keliru karena Meja 4 khusus penyuluhan perorangan/PMT, bukan tempat tindakan injeksi KB.",
      "Keliru karena imunisasi suntik DPT-HB-HiB sama-sama merupakan wewenang eksklusif tenaga kesehatan di Meja 5.",
      "Keliru karena Meja 1–4 adalah wewenang kader yang tetap dapat berjalan tanpa harus menunggu dokter Puskesmas."
    ]
  },
  {
    "id": 2008,
    "tm": 2,
    "materiTag": "TM 2 · Posyandu & ILP",
    "materiSub": "HOTS · Posbindu PTM & Pemeriksaan Khusus",
    "visual": {
      "diagram": "posyandu_5meja_ilp",
      "part": "posbindu",
      "label": "Alur Skrining Faktor Risiko di Posbindu PTM"
    },
    "text": "Di Posbindu PTM Kelurahan Mawar, seorang perempuan usia 42 tahun datang dengan riwayat merokok pasif, lingkar perut 92 cm, TD 146/92 mmHg, GDS 212 mg/dL, dan ingin sekaligus menjalani pemeriksaan IVA. Evaluasi pengelompokan risiko serta pelaksana pemeriksaan IVA yang benar adalah:",
    "options": [
      "Merokok pasif = faktor melekat; IVA dapat dilakukan kader terlatih di meja pengukuran",
      "Usia 42 tahun = faktor perilaku; IVA tidak termasuk ruang lingkup deteksi dini PTM",
      "GDS 212 mg/dL = faktor lingkungan; IVA dilakukan bersamaan penimbangan BB dan TB",
      "Lingkar perut 92 cm & TD 146/92 = faktor antara; IVA hanya boleh dilakukan bidan/dokter terlatih di ruang khusus",
      "Hipertensi & obesitas sentral = faktor genetik murni; IVA cukup diganti pengukuran Peakflowmeter"
    ],
    "correct": 3,
    "explanation": "Dalam konsep Posbindu PTM, obesitas sentral, hipertensi, dan hiperglikemia adalah faktor risiko antara (kondisi fisiologis yang memicu PTM seperti stroke/DM/PJK), sedangkan pemeriksaan IVA merupakan deteksi dini kanker leher rahim yang wajib dilakukan oleh bidan atau dokter terlatih di ruang tertutup.",
    "optionExplanations": [
      "Keliru karena paparan asap rokok adalah faktor lingkungan/perilaku, dan kader tidak berwenang melakukan pemeriksaan IVA.",
      "Keliru karena usia adalah faktor melekat yang tidak dapat diubah, dan IVA termasuk paket deteksi dini PTM pada perempuan.",
      "Keliru karena GDS tinggi merupakan faktor risiko antara/metabolik, dan IVA memerlukan pemeriksaan spekulum steril tertutup.",
      "Tepat: obesitas sentral dan peningkatan TD tergolong faktor antara PTM, serta IVA wajib dilaksanakan tenaga kesehatan terlatih (bidan/dokter).",
      "Keliru karena Peakflowmeter digunakan untuk mengukur arus puncak ekspirasi (paru/asma/PPOK), bukan pengganti IVA."
    ]
  },
  {
    "id": 2009,
    "tm": 2,
    "materiTag": "TM 2 · Posyandu & ILP",
    "materiSub": "HOTS · Posyandu Remaja & 5 Langkah",
    "visual": {
      "diagram": "posyandu_5meja_ilp",
      "part": "remaja",
      "label": "5 Langkah Kegiatan Posyandu Remaja (Usia 10–18 Tahun)"
    },
    "text": "Seorang remaja putri usia 15 tahun dengan disabilitas netra datang ke Posyandu Remaja bersama ibunya. Setelah mengisi daftar hadir dan kuesioner kecerdasan majemuk di Langkah 1, pengukuran di Langkah 2 menemukan LILA 21,5 cm dan konjungtiva pucat. Tindak lanjut yang tepat pada Langkah 3, 4, dan 5 secara berurutan adalah:",
    "options": [
      "Mencatat hasil di buku register (L3) → konseling gizi, skrining anemia & TTD oleh nakes (L4) → KIE PKHS/gizi seimbang inklusif (L5)",
      "Menolak kepesertaan karena layanan khusus remaja non-disabilitas; merujuk langsung ke RS Tipe A",
      "Langsung memberikan tablet tambah darah di Langkah 2 tanpa pencatatan register dan KIE",
      "Melakukan imunisasi BCG di Langkah 3 → pencatatan KMS balita di Langkah 4 → senam lansia di Langkah 5",
      "Mencatat di SIP Posyandu Balita (L3) → pemeriksaan IVA oleh kader (L4) → pembagian pil KB (L5)"
    ],
    "correct": 0,
    "explanation": "Posyandu Remaja melayani usia 10–18 tahun secara inklusif (termasuk remaja disabilitas) melalui 5 langkah: L1 Daftar+kuesioner, L2 Ukur (BB/TB/TD/LILA/LP/anemia), L3 Catat di buku register, L4 Yankes (konseling/TTD/rujukan nakes), dan L5 KIE/PKHS/aktivitas fisik.",
    "optionExplanations": [
      "Tepat: mengikuti urutan resmi Langkah 3 (pencatatan register), Langkah 4 (pelayanan kesehatan & TTD untuk indikasi KEK/anemia), dan Langkah 5 (KIE/PKHS).",
      "Keliru karena Posyandu Remaja secara eksplisit bersifat inklusif bagi seluruh remaja usia 10–18 tahun termasuk penyandang disabilitas.",
      "Keliru karena melewati pencatatan register (Langkah 3) serta meniadakan edukasi kelompok/PKHS (Langkah 5).",
      "Keliru karena imunisasi BCG, KMS balita, dan senam lansia bukan bagian dari paket Posyandu Remaja.",
      "Keliru karena pemeriksaan IVA dan pil KB bukan layanan standar bagi remaja 15 tahun yang belum menikah di Posyandu Remaja."
    ]
  },
  {
    "id": 2010,
    "tm": 2,
    "materiTag": "TM 2 · Posyandu & ILP",
    "materiSub": "HOTS · Transformasi Posyandu Era ILP",
    "visual": {
      "diagram": "posyandu_5meja_ilp",
      "part": "ilp",
      "label": "Integrasi Layanan Primer (ILP) Seluruh Siklus Hidup"
    },
    "text": "Sebelum era ILP, Desa Suka Makmur menyelenggarakan Posyandu Balita di minggu ke-1, Posyandu Remaja di minggu ke-2, Posbindu PTM di minggu ke-3, dan Posyandu Lansia di minggu ke-4 dengan kader serta pencatatan terpisah. Setelah transformasi Posyandu Era ILP, perubahan tata kelola yang paling prinsipil adalah:",
    "options": [
      "Menghapus seluruh peran kader dan menggantinya 100% dengan kunjungan ke RSUD",
      "Memfokuskan Posyandu kembali hanya pada penimbangan bayi 0–11 bulan seperti tahun 1984",
      "Mengintegrasikan layanan seluruh siklus hidup dalam satu Posyandu terpadu yang terhubung ke Pustu plus kunjungan rumah terjadwal",
      "Menghentikan seluruh layanan di luar gedung dan memusatkan skrining hanya di Dinas Kesehatan",
      "Memisahkan sumber pendanaan agar masyarakat tidak lagi terlibat dalam kegiatan swadaya"
    ],
    "correct": 2,
    "explanation": "Transformasi Posyandu Era Integrasi Layanan Primer (ILP) menyatukan layanan lintas siklus hidup (ibu hamil/nifas, bayi/balita, usia sekolah/remaja, usia produktif, lansia) di satu Posyandu terpadu, terintegrasi dengan Pustu, serta diperkuat kunjungan rumah terjadwal oleh kader.",
    "optionExplanations": [
      "Keliru karena ILP justru memperkuat kompetensi kader (25 kompetensi dasar) di tingkat desa, bukan menghapus peran kader.",
      "Keliru karena ILP memperluas cakupan ke seluruh siklus hidup, bukan menyempitkannya kembali ke bayi semata.",
      "Tepat: inti Posyandu ILP adalah layanan satu atap seluruh siklus hidup, koordinasi dengan Pustu, dan kunjungan rumah terjadwal untuk sasaran mangkir/berisiko.",
      "Keliru karena ILP justru mendekatkan layanan ke tingkat dusun/desa melalui Posyandu dan kunjungan rumah.",
      "Keliru karena kemandirian dan partisipasi masyarakat/swadaya tetap menjadi fondasi UKBM."
    ]
  },
  {
    "id": 2011,
    "tm": 2,
    "materiTag": "TM 2 · Posyandu & ILP",
    "materiSub": "HOTS · Sejarah, Pembiayaan & SIP/SIM Posyandu",
    "text": "Seorang mahasiswa gizi klinik menganalisis laporan historis Posyandu: pada 1975 lahir embrio PKMD di Banjarnegara, lalu tahun 1984 diterbitkan SKB tiga instansi untuk mengintegrasikan layanan di satu tempat. Kini, agar operasional Posyandu mandiri tidak berhenti saat dana desa terlambat cair, sumber dana yang dikelola langsung melalui unit usaha kader bersama warga disebut:",
    "options": [
      "Dana kapitasi JKN khusus layanan RS rujukan tersier",
      "Dana retribusi wajib pemeriksaan dokter spesialis di Puskesmas",
      "Bantuan operasional khusus rumah sakit swasta berbentuk PT",
      "Sistem Informasi Posyandu (SIP) berbasis register bulanan",
      "Kelompok Usaha Bersama (KUB) sebagai salah satu pilar pendanaan UKBM"
    ],
    "correct": 4,
    "explanation": "Pendanaan Posyandu bersumber dari swadaya masyarakat, sektor swasta/CSR, Kelompok Usaha Bersama (KUB) yang dikelola kader/warga untuk menopang kemandirian finansial, serta dukungan anggaran pemerintah.",
    "optionExplanations": [
      "Keliru karena dana kapitasi JKN dikelola FKTP (Puskesmas/klinik), bukan unit usaha kader desa.",
      "Keliru karena Puskesmas tidak memungut retribusi dokter spesialis untuk membiayai Posyandu.",
      "Keliru karena operasional RS swasta berbentuk PT bukan skema pendanaan mandiri Posyandu.",
      "Keliru karena SIP adalah sistem pencatatan dan pelaporan data Posyandu, bukan sumber pendanaan.",
      "Tepat: KUB merupakan mekanisme penggalian dana produktif oleh masyarakat/kader agar keberlanjutan Posyandu tidak bergantung penuh pada anggaran pemerintah."
    ]
  },
  {
    "id": 2012,
    "tm": 2,
    "materiTag": "TM 2 · Posyandu & ILP",
    "materiSub": "HOTS · Imunisasi Dasar <1 Tahun di Posyandu",
    "text": "Saat audit buku KIA di Meja 3 Posyandu, kader menemukan bayi berusia 10 bulan baru menerima imunisasi Hepatitis B (HB0), BCG, Polio, dan DPT-HB-HiB lengkap, namun belum menerima satu jenis imunisasi wajib dasar sebelum usia 1 tahun. Imunisasi yang belum diterima bayi tersebut adalah:",
    "options": [
      "Vaksin Meningitis wajib bagi seluruh bayi sebelum usia 12 bulan",
      "Vaksin HPV dosis penguat yang diwajibkan bagi bayi usia 6 bulan",
      "Imunisasi Campak (MR) usia 9 bulan sebagai pelengkap 5 imunisasi dasar <1 tahun",
      "Vaksinasi TTD oral harian bagi seluruh bayi berusia di atas 9 bulan",
      "Booster DPT usia sekolah dasar kelas 1 (BIAS)"
    ],
    "correct": 2,
    "explanation": "Lima imunisasi dasar lengkap bayi usia <1 tahun di Posyandu terdiri atas Hepatitis B, Polio, BCG, DPT-HB-HiB, dan Campak (diberikan pada usia 9 bulan). Karena keempat lainnya sudah lengkap, yang belum diterima adalah Campak.",
    "optionExplanations": [
      "Keliru karena meningitis bukan bagian dari 5 imunisasi dasar wajib rutin bayi di Posyandu.",
      "Keliru karena vaksin HPV diberikan pada anak perempuan usia sekolah dasar (kelas 5–6), bukan bayi 6 bulan.",
      "Tepat: Campak (MR) pada usia 9 bulan melengkapi 5 imunisasi dasar lengkap bayi di bawah 1 tahun.",
      "Keliru karena TTD adalah suplementasi zat besi (bukan imunisasi) dan tidak diberikan harian pada bayi 9 bulan.",
      "Keliru karena BIAS menyasar anak usia sekolah dasar, bukan bayi usia 10 bulan."
    ]
  },
  {
    "id": 2013,
    "tm": 3,
    "materiTag": "TM 3 · Puskesmas",
    "materiSub": "HOTS · 6 Prinsip Penyelenggaraan Puskesmas",
    "visual": {
      "diagram": "puskesmas_basicsix",
      "part": "prinsip",
      "label": "6 Prinsip Penyelenggaraan & Kategori Wilayah Puskesmas"
    },
    "text": "Puskesmas di wilayah kepulauan memanfaatkan perahu pusling berbahan bakar hemat untuk menjangkau 4 pulau terluar, menggerakkan kader lokal membangun jamban sehat, dan memetakan seluruh rumah tangga di wilayah kerjanya agar tidak ada keluarga terlewat. Tiga prinsip penyelenggaraan Puskesmas yang paling menonjol dalam praktik tersebut secara berurutan adalah:",
    "options": [
      "Teknologi tepat guna – Kemandirian masyarakat – Pertanggungjawaban wilayah",
      "Kemandirian masyarakat – Paradigma sakit – Sentralisasi rumah sakit",
      "Pertanggungjawaban wilayah – Swakelola dapur – Rujukan tersier",
      "Ketersediaan akses – Pelimpahan wewenang – Akreditasi RS tipe A",
      "Paradigma sehat – Outsourcing – Pembiayaan privat komersial"
    ],
    "correct": 0,
    "explanation": "Perahu pusling hemat sesuai kondisi kepulauan mencerminkan Teknologi Tepat Guna; penggerakan warga membangun jamban mencerminkan Kemandirian Masyarakat; dan pemetaan seluruh rumah tangga wilayah kerja mencerminkan Pertanggungjawaban Wilayah.",
    "optionExplanations": [
      "Tepat: ketiga contoh langsung memetakan prinsip Teknologi tepat guna, Kemandirian masyarakat, dan Pertanggungjawaban wilayah sesuai Permenkes 43/2019.",
      "Keliru karena Puskesmas menganut Paradigma Sehat (bukan paradigma sakit) dan tidak berprinsip sentralisasi rumah sakit.",
      "Keliru karena swakelola dapur dan rujukan tersier bukan termasuk 6 prinsip penyelenggaraan Puskesmas.",
      "Keliru karena akreditasi RS tipe A bukan prinsip operasional Puskesmas.",
      "Keliru karena outsourcing dan pembiayaan privat komersial tidak termasuk prinsip Puskesmas."
    ]
  },
  {
    "id": 2014,
    "tm": 3,
    "materiTag": "TM 3 · Puskesmas",
    "materiSub": "HOTS · Perbedaan UPGK, UPGI, Kelainan Gizi & SKPG",
    "visual": {
      "diagram": "puskesmas_basicsix",
      "part": "gizi_prog",
      "label": "Empat Kegiatan Gizi Puskesmas (UPGK, UPGI, Kelainan Gizi, SKPG)"
    },
    "text": "Seorang nutrisionis Puskesmas melaksanakan empat kegiatan dalam satu bulan: (P) membina menu seimbang di pondok pesantren dan panti asuhan, (Q) melaksanakan survei cepat status gizi saat terjadi gagal panen, (R) memantau 10 keluarga menuju status KADARZI, dan (S) menatalaksana balita gizi buruk serta distribusi kapsul yodium di daerah GAKY. Pemetaan program gizi yang tepat adalah:",
    "options": [
      "P = UPGK; Q = UPGI; R = SKPG; S = Kelainan Gizi",
      "P = Penanggulangan Kelainan Gizi; Q = UPGK; R = SKPG; S = UPGI",
      "P = SKPG; Q = UPGK; R = UPGI; S = Promosi Kesehatan Umum",
      "P = UPGI; Q = SKPG; R = UPGK; S = Penanggulangan Kelainan Gizi",
      "P = UPGI; Q = UPGK; R = Penanggulangan Kelainan Gizi; S = SKPG"
    ],
    "correct": 3,
    "explanation": "Pembinaan gizi di institusi (sekolah/pesantren/panti/pabrik) = UPGI (P); survei cepat & kewaspadaan pangan/gizi saat krisis = SKPG (Q); pembinaan keluarga menuju KADARZI = UPGK (R); dan penanggulangan gizi buruk/GAKY/KVA = Kelainan Gizi (S).",
    "optionExplanations": [
      "Keliru karena pembinaan pesantren/panti adalah UPGI (Institusi), bukan UPGK (Keluarga), dan survei cepat gagal panen adalah SKPG.",
      "Keliru karena seluruh pasangan program dan lokus sasarannya tertukar.",
      "Keliru karena SKPG bukan pembinaan gizi pondok pesantren dan UPGI bukan pembinaan keluarga KADARZI.",
      "Tepat: P (pesantren/panti) = UPGI, Q (survei cepat gagal panen) = SKPG, R (KADARZI) = UPGK, dan S (gizi buruk/GAKY) = Kelainan Gizi.",
      "Keliru karena Q (survei cepat krisis pangan) adalah SKPG dan R (KADARZI) adalah UPGK."
    ]
  },
  {
    "id": 2015,
    "tm": 3,
    "materiTag": "TM 3 · Puskesmas",
    "materiSub": "HOTS · Siklus Manajemen Puskesmas P1–P2–P3",
    "visual": {
      "diagram": "puskesmas_basicsix",
      "part": "p123",
      "label": "Manajemen Puskesmas P1 (Perencanaan), P2 (Lokmin) & P3 (PKP)"
    },
    "text": "Dalam rapat Lokakarya Mini (Lokmin) triwulanan lintas sektor bersama camat dan kepala desa, Kepala Puskesmas memaparkan capaian imunisasi yang tertinggal di dua desa lalu menyepakati penjadwalan ulang pos pelayanan bersama perangkat desa. Tahap manajemen Puskesmas dan sifat hubungan kerja dengan kecamatan yang tampak pada skenario tersebut adalah:",
    "options": [
      "P1 (Perencanaan) dengan hubungan pertanggungjawaban administratif vertikal",
      "P2 (Penggerakan & Pelaksanaan) dengan hubungan koordinasi lintas sektor",
      "P3 (Penilaian Kinerja Akhir Tahun) dengan hubungan kemitraan FKRTL",
      "P1 (RUK tahunan) dengan hubungan pembinaan teknis dari rumah sakit tipe B",
      "P3 (Audit keuangan) dengan hubungan subordinasi struktural di bawah camat"
    ],
    "correct": 1,
    "explanation": "Lokakarya Mini (bulanan intern maupun triwulanan lintas sektor) adalah instrumen utama P2 (Penggerakan dan Pelaksanaan). Hubungan kerja Puskesmas dengan pemerintah kecamatan dan lintas sektor bersifat koordinasi (sedangkan pertanggungjawaban ke Dinas Kesehatan).",
    "optionExplanations": [
      "Keliru karena Lokmin triwulanan adalah P2 (bukan P1) dan hubungan pertanggungjawaban vertikal Puskesmas adalah ke Dinkes, bukan kecamatan.",
      "Tepat: Lokmin lintas sektor merupakan bagian dari P2 dan hubungan dengan kecamatan bersifat koordinatif lintas sektor.",
      "Keliru karena P3 adalah pengawasan, pengendalian, dan penilaian kinerja (PKP), serta kecamatan bukan FKRTL.",
      "Keliru karena rapat evaluasi operasional lintas sektor bukan penyusunan RUK tahunan dan bukan pembinaan RS tipe B.",
      "Keliru karena Puskesmas secara struktural bertanggung jawab ke Dinas Kesehatan Kabupaten/Kota, bukan subordinat camat."
    ]
  },
  {
    "id": 2016,
    "tm": 3,
    "materiTag": "TM 3 · Puskesmas",
    "materiSub": "HOTS · UKM vs UKP & Basic Six Programs",
    "text": "Seorang pasien dewasa datang ke poli Puskesmas dengan keluhan diare cair, lalu dokter memberi terapi oralit dan zink (Tindakan X). Keesokan harinya, tim sanitarian dan gizi Puskesmas melakukan inspeksi kualitas air sumur warga dan penyuluhan cuci tangan di RT pasien (Tindakan Y). Klasifikasi tepat untuk Tindakan X dan Y dalam fungsi Puskesmas adalah:",
    "options": [
      "X = UKP Tingkat Pertama (kuratif individu); Y = UKM Esensial (kesling & promkes)",
      "X = UKM Esensial; Y = UKP Tingkat Pertama",
      "X dan Y sama-sama termasuk pelayanan tersier rujukan FKRTL",
      "X = Surveilens SKPG; Y = Pengadaan makanan swakelola",
      "X = UKM Pengembangan; Y = UKP Spesialistik sekunder"
    ],
    "correct": 0,
    "explanation": "Pengobatan klinis perorangan (oralit dan zink bagi pasien di poli) adalah UKP Tingkat Pertama, sedangkan inspeksi kualitas air lingkungan dan penyuluhan masyarakat di RT termasuk UKM Esensial (bagian Basic Six: Kesling & Promkes).",
    "optionExplanations": [
      "Tepat: Puskesmas memadukan UKP tingkat pertama untuk individu sakit dan UKM esensial yang mengutamakan promotif-preventif komunitas.",
      "Keliru karena terbalik: pengobatan individu di poli adalah UKP, sedangkan intervensi lingkungan dan warga adalah UKM.",
      "Keliru karena kedua tindakan dikerjakan di jenjang pelayanan primer (Puskesmas), bukan tersier FKRTL.",
      "Keliru karena terapi diare individu bukan SKPG dan inspeksi sumur warga bukan penyelenggaraan makanan.",
      "Keliru karena kesling dan promkes adalah UKM Esensial (wajib/Basic Six), dan Puskesmas tidak menyelenggarakan UKP spesialistik sekunder."
    ]
  },
  {
    "id": 2017,
    "tm": 3,
    "materiTag": "TM 3 · Puskesmas",
    "materiSub": "HOTS · Hubungan Kerja 4 Jejaring Puskesmas",
    "text": "Puskesmas Melati menjalin interaksi dengan empat pihak: (1) Dinas Kesehatan Kabupaten, (2) Klinik Pratama Swasta di kecamatan yang sama, (3) RSUD Kabupaten, dan (4) Kantor Kecamatan. Pola hubungan kerja resmi Puskesmas terhadap keempat pihak tersebut secara berurutan adalah:",
    "options": [
      "Kemitraan – Pertanggungjawaban – Koordinasi – Rujukan",
      "Rujukan vertikal – Pertanggungjawaban – Kemitraan – Pengawasan mutlak",
      "Koordinasi – Rujukan – Pertanggungjawaban – Kemitraan",
      "Subordinasi – Subordinasi – Kemitraan – Pembinaan langsung",
      "Pertanggungjawaban & pembinaan – Kemitraan Strata I – Kerja sama rujukan – Koordinasi"
    ],
    "correct": 4,
    "explanation": "Sesuai materi struktur hubungan kerja Puskesmas: (1) Dinkes = pertanggungjawaban & pembinaan, (2) Faskes Strata I swasta = kemitraan, (3) FKRTL/RSUD = kerja sama rujukan, dan (4) Kecamatan/lintas sektor = koordinasi.",
    "optionExplanations": [
      "Keliru karena hubungan dengan Dinkes bukan sekadar kemitraan setara melainkan pertanggungjawaban, dan klinik pratama bukan atasan pembina.",
      "Keliru karena Dinkes bukan fasilitas rujukan klinis vertikal dan kecamatan tidak diawasi mutlak oleh Puskesmas.",
      "Keliru karena Dinkes bukan sekadar koordinasi dan RSUD bukan tempat pertanggungjawaban struktural Puskesmas.",
      "Keliru karena klinik pratama adalah mitra Strata I, bukan subordinat struktural Puskesmas.",
      "Tepat: memetakan keempat pola hubungan kerja resmi Puskesmas secara persis dan berurutan."
    ]
  },
  {
    "id": 2018,
    "tm": 3,
    "materiTag": "TM 3 · Puskesmas",
    "materiSub": "HOTS · Kategori Wilayah Permenkes 43/2019 & Pelaporan Gizi",
    "text": "Berdasarkan Permenkes No. 43 Tahun 2019, sebuah Puskesmas berada di wilayah pegunungan dengan akses transportasi sangat sulit, penduduk jarang, dan rasio tenaga kesehatan minimal. Selain itu, nutrisionis wajib menyusun administrasi pencatatan program gizi. Klasifikasi wilayah dan frekuensi pencatatan-pelaporan gizi Puskesmas ke Dinkes adalah:",
    "options": [
      "Puskesmas Perkotaan; pencatatan tahunan dan pelaporan lima tahunan",
      "Puskesmas Pedesaan; pencatatan triwulanan tanpa laporan ke Dinkes",
      "Puskesmas Terpencil/Sangat Terpencil; pencatatan harian dan pelaporan bulanan ke Dinkes",
      "Puskesmas Sekunder; pencatatan mingguan dan pelaporan langsung ke Kemenkes",
      "Puskesmas Rujukan Regional; pencatatan saat terjadi KLB saja"
    ],
    "correct": 2,
    "explanation": "Permenkes 43/2019 membagi karakteristik wilayah Puskesmas menjadi Perkotaan, Pedesaan, Terpencil, dan Sangat Terpencil. Dalam kegiatan gizi Puskesmas, pencatatan dilakukan setiap hari (harian) dan dilaporkan setiap bulan (bulanan) ke Dinas Kesehatan.",
    "optionExplanations": [
      "Keliru karena wilayah pegunungan sulit akses bukan Puskesmas Perkotaan, dan pelaporan gizi tidak lima tahunan.",
      "Keliru karena laporan rutin gizi wajib dikirim bulanan ke Dinkes sebagai dasar kewaspadaan gizi daerah.",
      "Tepat: kondisi akses sangat sulit masuk kategori Terpencil/Sangat Terpencil, dengan sistem administrasi catat harian & lapor bulanan ke Dinkes.",
      "Keliru karena tidak ada istilah Puskesmas Sekunder dan alur pelaporan berjenjang lewat Dinkes Kabupaten/Kota.",
      "Keliru karena pencatatan program gizi berjalan rutin setiap hari, bukan hanya menunggu KLB."
    ]
  },
  {
    "id": 2019,
    "tm": 4,
    "materiTag": "TM 4 · RS & PGRS",
    "materiSub": "HOTS · 4 Langkah PAGT & 3 Domain Diagnosis Gizi",
    "visual": {
      "diagram": "rs_pagt_makanan",
      "part": "pagt",
      "label": "4 Langkah PAGT (ADIME) & 3 Domain Diagnosis Gizi"
    },
    "text": "Pasien pasca-stroke rawat inap mengalami disfagia berat, asupan energi 3 hari terakhir hanya 45% kebutuhan, albumin 2,7 g/dL, serta keluarga percaya pasien dilarang mengonsumsi ikan karena takut luka dalam sulit sembuh. Dalam langkah Diagnosis Gizi PAGT (PES), pernyataan masalah \"asupan oral inadekuat\", \"gangguan menelan\", dan \"keyakinan keliru terkait makanan\" berturut-turut masuk ke domain:",
    "options": [
      "Klinis – Asupan – Perilaku/Lingkungan",
      "Asupan (NI) – Klinis (NC) – Perilaku dan Lingkungan (NB)",
      "Perilaku/Lingkungan – Klinis – Asupan",
      "Assesmen – Intervensi – Monitoring Evaluasi",
      "Klinis – Perilaku/Lingkungan – Asupan"
    ],
    "correct": 1,
    "explanation": "Diagnosis Gizi dalam PAGT memiliki 3 domain: Asupan/Intake (asupan oral inadekuat), Klinis/Clinical (gangguan menelan/disfagia & biokimia), serta Perilaku–Lingkungan/Behavioral-Environmental (mitos/keyakinan keliru keluarga tentang ikan).",
    "optionExplanations": [
      "Keliru karena asupan oral inadekuat adalah domain Asupan (NI), bukan Klinis, dan disfagia adalah domain Klinis (NC).",
      "Tepat: urutannya persis NI (Asupan) → NC (Klinis) → NB (Perilaku dan Lingkungan).",
      "Keliru karena asupan energi 45% adalah masalah domain Asupan, bukan Perilaku/Lingkungan.",
      "Keliru karena Assesmen, Intervensi, dan Monev adalah langkah besar PAGT, bukan 3 domain Diagnosis Gizi.",
      "Keliru karena keyakinan keliru keluarga termasuk domain Perilaku/Lingkungan (terakhir), bukan kedua."
    ]
  },
  {
    "id": 2020,
    "tm": 4,
    "materiTag": "TM 4 · RS & PGRS",
    "materiSub": "HOTS · Evaluasi 3 Sistem Penyelenggaraan Makanan RS",
    "visual": {
      "diagram": "rs_pagt_makanan",
      "part": "makanan",
      "label": "3 Sistem Penyelenggaraan Makanan RS & Alur 8 Tahap"
    },
    "text": "RSUD Tipe B menghadapi keterbatasan tenaga juru masak untuk memproduksi 450 porsi diet reguler setiap hari, namun pihak RS tetap ingin memegang kendali penuh atas perencanaan menu, pengawasan mutu diet khusus (DM, ginjal, cair sonde), dan sarana dapur utama. Sistem penyelenggaraan makanan RS yang paling rasional dipilih manajemen adalah:",
    "options": [
      "Swakelola penuh tanpa melibatkan penyedia eksternal sama sekali",
      "Menghapus instalasi gizi dan meminta keluarga pasien memasak sendiri di bangsal",
      "Diborongkan penuh (full outsourcing) termasuk penyerahan wewenang asuhan gizi klinis",
      "Sistem Kombinasi: sebagian produksi dikerjasamakan jasa boga, sementara kendali menu/diet khusus & supervisi tetap di RS",
      "Menyerahkan seluruh anggaran dan standar diet kepada pihak katering tanpa evaluasi RS"
    ],
    "correct": 3,
    "explanation": "Sistem Kombinasi memadukan kelebihan swakelola dan outsourcing: RS memanfaatkan mitra jasa boga untuk menutupi kekurangan tenaga produksi massal, sambil mempertahankan kendali penuh ahli gizi RS terhadap perencanaan menu, diet khusus klinis, dan pengawasan mutu.",
    "optionExplanations": [
      "Keliru karena soal menegaskan RS kekurangan tenaga juru masak untuk 450 porsi harian sehingga swakelola murni sulit memenuhi kapasitas.",
      "Keliru karena penyelenggaraan makanan pasien rawat inap adalah standar wajib pelayanan RS (PGRS).",
      "Keliru karena full outsourcing melepaskan kendali operasional dapur utama, dan asuhan gizi klinis tidak boleh diserahkan ke katering.",
      "Tepat: Sistem Kombinasi memungkinkan pembagian peran efektif antara kapasitas mitra boga dan kendali mutu klinis instalasi gizi RS.",
      "Keliru karena standar diet dan evaluasi mutu tidak boleh dilepaskan tanpa kendali instalasi gizi RS."
    ]
  },
  {
    "id": 2021,
    "tm": 4,
    "materiTag": "TM 4 · RS & PGRS",
    "materiSub": "HOTS · Kewenangan RD vs TRD dalam PGRS 2013",
    "visual": {
      "diagram": "rs_pagt_makanan",
      "part": "rd_trd",
      "label": "Pembagian Kewenangan Registered Dietitian (RD) vs TRD"
    },
    "text": "Di ruang ICU sebuah RS Tipe A, seorang pasien sepsis dengan gagal ginjal akut dan malnutrisi berat memerlukan penyusunan diagnosis gizi kompleks serta modifikasi preskripsi diet enteral-parenteral bersama dokter spesialis. Tenaga gizi yang berwenang mengambil keputusan asuhan gizi klinis mandiri pada kasus risiko tinggi tersebut dan kualifikasinya adalah:",
    "options": [
      "Technical Registered Dietitian (TRD) lulusan D3 Gizi tanpa supervisi",
      "Tenaga pramusaji dapur yang sudah bekerja lebih dari lima tahun",
      "Registered Dietitian (RD) lulusan Sarjana Gizi + Pendidikan Profesi Dietisien (S.Gz., Dietisien)",
      "Kader Posyandu terlatih yang diperbantukan di instalasi gizi RS",
      "Mahasiswa semester awal tanpa surat tanda registrasi profesi"
    ],
    "correct": 2,
    "explanation": "Sesuai PGRS 2013, pasien dengan masalah gizi kompleks/berisiko tinggi (seperti sepsis dan gagal ginjal akut di ICU) menjadi kewenangan Registered Dietitian (RD) yang telah menempuh pendidikan profesi dietisien; TRD (lulusan D3) berwenang pada asuhan gizi standar/tanpa komplikasi berat atau membantu di bawah supervisi RD.",
    "optionExplanations": [
      "Keliru karena TRD (D3 Gizi) berperan pada kasus tidak kompleks atau bekerja dalam kolaborasi/supervisi RD pada kasus berat.",
      "Keliru karena pramusaji bertugas pada distribusi penyajian makanan, bukan penentuan preskripsi diet klinis.",
      "Tepat: RD memiliki kewenangan penuh menangani asuhan gizi klinis kompleks/kritis secara kolaboratif bersama dokter spesialis.",
      "Keliru karena kader Posyandu bekerja di UKBM masyarakat, bukan pada asuhan gizi intensif ICU.",
      "Keliru karena mahasiswa belum memiliki STR dan kewenangan legal praktik klinis mandiri."
    ]
  },
  {
    "id": 2022,
    "tm": 4,
    "materiTag": "TM 4 · RS & PGRS",
    "materiSub": "HOTS · UU 44/2009, Permenkes 30/2019 & Publik vs Privat",
    "visual": {
      "diagram": "rs_pagt_makanan",
      "part": "rs_uu",
      "label": "UU 44/2009, Klasifikasi Permenkes 30/2019 & Status RS"
    },
    "text": "Seorang peneliti kebijakan membandingkan dua RS: RS X dikelola pemerintah daerah dengan pola fleksibilitas pengelolaan keuangan BLUD serta memiliki klasifikasi RSU Kelas B, sedangkan RS Y dimiliki korporasi berbadan hukum PT dan mengkhususkan diri pada layanan ibu dan anak berklasifikasi Kelas C. Pernyataan legal yang paling tepat berdasarkan UU 44/2009 dan Permenkes 30/2019 adalah:",
    "options": [
      "UU 44/2009 menghapus fungsi sosial RS sejak bergeser ke era utilitarian",
      "RS Y bebas menolak pasien gawat darurat karena berbadan hukum PT profit",
      "RSK menurut Permenkes 30/2019 memiliki kelas A, B, C, dan D sama persis dengan RSU",
      "RS X tidak wajib menyediakan layanan gawat darurat karena bukan RS Kelas A",
      "RS X = RS Publik (non-profit/BLUD); RS Y = RSK Privat berbentuk PT yang tetap wajib menjalankan fungsi sosial"
    ],
    "correct": 4,
    "explanation": "RS milik pemerintah daerah dengan pola BLUD adalah RS Publik (nirlaba), sedangkan RS milik swasta berbentuk PT adalah RS Privat. Sesuai Permenkes 30/2019, RSU terdiri dari Kelas A–D dan RSK terdiri dari Kelas A–C. Berdasarkan UU No. 44/2009, semua RS (publik maupun privat) wajib berasaskan Pancasila, menyelenggarakan layanan paripurna (rawat inap, rawat jalan, gawat darurat), dan menjalankan fungsi sosial.",
    "optionExplanations": [
      "Keliru karena meskipun RS berkembang dari orientasi normatif ke utilitarian, UU 44/2009 tetap mewajibkan fungsi sosial kemanusiaan.",
      "Keliru karena setiap RS wajib menyediakan pelayanan gawat darurat tanpa diskriminasi demi keselamatan nyawa.",
      "Keliru karena berdasarkan Permenkes 30/2019, RSU diklasifikasikan Kelas A–D sedangkan RSK hanya Kelas A–C.",
      "Keliru karena pelayanan paripurna (rawat inap, rawat jalan, gawat darurat) wajib ada di seluruh kelas RS.",
      "Tepat: mengidentifikasi status kepemilikan/pengelolaan RS X dan RS Y serta menegaskan kewajiban fungsi sosial seluruh RS menurut UU 44/2009."
    ]
  },
  {
    "id": 2023,
    "tm": 4,
    "materiTag": "TM 4 · RS & PGRS",
    "materiSub": "HOTS · Sejarah RS Indonesia & Orientasi Normatif–Utilitarian",
    "text": "Pada masa kolonial Belanda di Indonesia, didirikan rumah sakit khusus bagi warga pribumi dan masyarakat miskin dengan layanan gratis di Batavia (Jakarta) yang menjadi cikal bakal RS rujukan nasional besar. Rumah sakit historis tersebut dan pergeseran filosofis organisasi RS modern yang tepat adalah:",
    "options": [
      "RS VOC 1626 khusus tentara; bergeser dari utilitarian komersial menuju sepenuhnya gratis tanpa akuntansi",
      "CBZ (Centrale Burgerlijke Ziekeninrichting); bergeser dari semata normatif (amal sosial) menuju utilitarian (manajemen efisien & mutu berkelanjutan)",
      "RS Raffles 1811; bergeser dari sistem swakelola menuju pelarangan RS swasta",
      "Posyandu PKMD 1975; bergeser dari UKBM menuju badan usaha PT",
      "Klinik Pratama Hindia; bergeser dari fungsi sosial menuju penghapusan layanan rawat jalan"
    ],
    "correct": 1,
    "explanation": "Centrale Burgerlijke Ziekeninrichting (CBZ) di Jakarta didirikan untuk melayani masyarakat pribumi/miskin secara gratis. Dalam perkembangannya, organisasi RS bergeser dari sekadar lembaga normatif (amal/kemanusiaan) menuju pendekatan utilitarian yang memadukan misi sosial dengan tata kelola manajemen modern yang efisien dan bermutu.",
    "optionExplanations": [
      "Keliru karena RS VOC 1626 awalnya diperuntukkan bagi tentara/pegawai VOC, bukan layanan gratis pribumi.",
      "Tepat: CBZ Jakarta adalah tonggak layanan gratis pribumi/miskin, dan RS modern bertransformasi dari normatif menuju utilitarian tanpa menanggalkan fungsi sosial.",
      "Keliru karena Raffles bukan pendiri CBZ dan tidak ada pelarangan RS swasta.",
      "Keliru karena PKMD 1975 adalah cikal bakal Posyandu (TM 2), bukan sejarah rumah sakit kolonial.",
      "Keliru karena layanan rawat jalan justru menjadi pilar wajib pelayanan paripurna RS."
    ]
  },
  {
    "id": 2024,
    "tm": 4,
    "materiTag": "TM 4 · RS & PGRS",
    "materiSub": "HOTS · Urutan 8 Tahap Penyelenggaraan Makanan & Litbang Gizi",
    "text": "Audit instalasi gizi menemukan tingginya sisa makanan lunak (42% terbuang) pada pasien pasca-operasi. Tim gizi merancang penelitian terapan mulai dari penyusunan proposal, pengujian modifikasi tekstur-bumbu, hingga laporan evaluasi, sekaligus meninjau ulang titik kritis antara proses pengolahan dan penyajian ke bangsal. Kegiatan penelitian ini masuk ruang lingkup ... serta titik kritis yang ditinjau adalah tahap ...:",
    "options": [
      "Litbang Penyelenggaraan Makanan; tahap Distribusi dan Evaluasi sisa makanan",
      "Litbang Rawat Jalan; tahap Perencanaan Anggaran awal tahun",
      "Asuhan Gizi Rawat Jalan; tahap Pengadaan bahan kering di gudang",
      "Surveilens KLB Puskesmas; tahap Penerimaan bahan basah dari rekanan",
      "Skrining Posbindu PTM; tahap Pemasakan lauk hewani di dapur"
    ],
    "correct": 0,
    "explanation": "Riset modifikasi tekstur-bumbu untuk menekan sisa makanan pasien rawat inap merupakan ruang lingkup Litbang Gizi bidang Penyelenggaraan Makanan (alur: Proposal → Pelaksanaan → Laporan). Tahap antara pengolahan dan pasien adalah Distribusi, yang dilanjutkan Evaluasi (termasuk audit sisa makanan/plate waste).",
    "optionExplanations": [
      "Tepat: modifikasi menu/sisa makanan termasuk Litbang Penyelenggaraan Makanan, dan titik setelah masak hingga diterima pasien adalah Distribusi & Evaluasi.",
      "Keliru karena pasien pasca-operasi adalah pasien rawat inap dan masalahnya bukan penyusunan anggaran awal tahun.",
      "Keliru karena pengadaan gudang terjadi jauh sebelum pemasakan dan tidak menjelaskan 42% sisa makanan pasca-masak.",
      "Keliru karena ini adalah layanan instalasi gizi rumah sakit (PGRS), bukan surveilens KLB Puskesmas.",
      "Keliru karena skrining Posbindu PTM dilakukan di komunitas untuk deteksi PTM, bukan di dapur RS."
    ]
  },
  {
    "id": 2025,
    "tm": 5,
    "materiTag": "TM 5 · Pemberdayaan",
    "materiSub": "HOTS · Evaluasi 5 Prinsip Pemberdayaan WHO/Haldane",
    "visual": {
      "diagram": "pemberdayaan_5tahap",
      "part": "prinsip",
      "label": "5 Prinsip Pemberdayaan Masyarakat (WHO 2020 & Haldane 2019)"
    },
    "text": "Sebuah lembaga donor membagikan paket bubur bayi instan gratis selama 3 bulan di Desa X tanpa melibatkan tokoh desa dalam analisis masalah, lalu program berhenti total ketika masa kontrak donor selesai dan angka gizi kurang kembali naik. Prinsip pemberdayaan masyarakat yang paling telak dilanggar oleh program tersebut adalah:",
    "options": [
      "Prinsip sentralisasi instruksi dan ketergantungan bantuan luar",
      "Prinsip rujukan vertikal dan pembiayaan outsourcing",
      "Prinsip delegasi medis dan kerahasiaan data klinis",
      "Prinsip berbasis kebutuhan lokal, kemandirian, dan keberlanjutan",
      "Prinsip pengawasan satu arah oleh donor tanpa indikator"
    ],
    "correct": 3,
    "explanation": "Pemberdayaan sejati (WHO 2020; Haldane 2019) menempatkan masyarakat sebagai pelaku utama melalui 5 prinsip: berbasis kebutuhan, kesetaraan & kemitraan, kemandirian, keberlanjutan, dan monitoring partisipatif. Bantuan top-down tanpa pelibatan warga melanggar berbasis kebutuhan, kemandirian, dan keberlanjutan.",
    "optionExplanations": [
      "Keliru karena sentralisasi dan ketergantungan justru bertentangan dengan hakikat pemberdayaan masyarakat.",
      "Keliru karena rujukan vertikal dan outsourcing bukan prinsip pemberdayaan komunitas.",
      "Keliru karena delegasi medis merupakan konsep hukum klinis, bukan prinsip pemberdayaan masyarakat.",
      "Tepat: tidak melibatkan warga melanggar berbasis kebutuhan & kesetaraan, sedangkan berhentinya program saat bantuan habis menunjukkan gagalnya kemandirian & keberlanjutan.",
      "Keliru karena monitoring dalam pemberdayaan harus bersifat partisipatif bersama masyarakat, bukan satu arah."
    ]
  },
  {
    "id": 2026,
    "tm": 5,
    "materiTag": "TM 5 · Pemberdayaan",
    "materiSub": "HOTS · 4 Kriteria Prioritisasi Masalah (Tahap 2)",
    "visual": {
      "diagram": "pemberdayaan_5tahap",
      "part": "tahapan",
      "label": "Siklus 5 Tahapan Pemberdayaan Masyarakat"
    },
    "text": "Hasil musyawarah desa (Tahap 1) memunculkan tiga isu: (I) 35 balita mengalami weight faltering dengan risiko stunting tinggi, (II) kurangnya papan nama gang, dan (III) keinginan membangun panggung hiburan dusun. Tim fasilitator bersama warga sepakat memilih isu (I) setelah menimbang tingkat kegawatan, besar kerugian jangka panjang, banyaknya balita terdampak, serta ketersediaan bahan pangan lokal dan kader. Keempat kriteria Tahap 2 Prioritisasi yang digunakan adalah:",
    "options": [
      "Biaya termurah, perintah kepala dinas, viralitas media, dan lama acara",
      "Urgensi, dampak, jumlah terdampak, dan ketersediaan sumber daya",
      "Input, process, output, dan impact rumah sakit",
      "Umur kader, jarak Puskesmas, tarif layanan, dan jumlah kendaraan",
      "Sensitivitas alat, spesifisitas tes, nilai CFR, dan Attack Rate"
    ],
    "correct": 1,
    "explanation": "Pada Tahap 2 Siklus Pemberdayaan (Prioritisasi Masalah), penetapan masalah prioritas dinilai berdasarkan 4 kriteria utama: urgensi (kegawatan), dampak yang ditimbulkan, jumlah kelompok terdampak, serta ketersediaan sumber daya lokal.",
    "optionExplanations": [
      "Keliru karena keputusan pemberdayaan tidak didasarkan pada viralitas media atau sekadar instruksi sepihak.",
      "Tepat: kegawatan = urgensi, kerugian jangka panjang = dampak, 35 balita = jumlah terdampak, dan pangan lokal/kader = sumber daya.",
      "Keliru karena Input–Impact adalah kerangka evaluasi sistem manajemen layanan, bukan kriteria prioritisasi masalah komunitas.",
      "Keliru karena keempat unsur tersebut bukan kriteria pemilihan prioritas masalah kesehatan masyarakat.",
      "Keliru karena CFR dan Attack Rate adalah indikator epidemiologi wabah (TM 7)."
    ]
  },
  {
    "id": 2027,
    "tm": 5,
    "materiTag": "TM 5 · Pemberdayaan",
    "materiSub": "HOTS · Pembedaan 5 Strategi Pemberdayaan",
    "visual": {
      "diagram": "pemberdayaan_5tahap",
      "part": "strategi",
      "label": "5 Strategi Pemberdayaan Masyarakat"
    },
    "text": "Untuk menekan angka anemia dan stunting di Desa Harapan, nutrisionis melakukan empat aksi: (1) melatih 20 kader menyusun menu lokal ikan patin dan kelor, (2) membentuk kelompok ibu peduli gizi di tiap RW, (3) menggandeng KUD dan UMKM lokal memasok telur murah, dan (4) mendorong Kepala Desa menerbitkan Perdes alokasi 10% Dana Desa untuk PMT lokal. Urutan strategi pemberdayaan yang tepat untuk aksi (1)–(4) adalah:",
    "options": [
      "Community Advocacy – Capacity Building – Community Organizing – Partnership",
      "Partnership – Community Organizing – Community Advocacy – Capacity Building",
      "Community Development – Community Advocacy – Capacity Building – Organizing",
      "Capacity Building – Community Organizing – Partnership & Networking – Community Advocacy",
      "Community Organizing – Capacity Building – Community Advocacy – Partnership"
    ],
    "correct": 3,
    "explanation": "(1) Pelatihan keterampilan kader = Capacity Building; (2) Pembentukan kelompok warga terstruktur = Community Organizing; (3) Jejaring kerja sama dengan KUD/UMKM = Partnership & Networking; (4) Mendorong terbitnya kebijakan Perdes Dana Desa = Community Advocacy.",
    "optionExplanations": [
      "Keliru karena melatih keterampilan kader adalah Capacity Building, bukan Community Advocacy.",
      "Keliru karena urutan aksi (1) pelatihan bukan Partnership dan (4) Perdes bukan Capacity Building.",
      "Keliru karena pembentukan kelompok RW adalah Community Organizing dan kerja sama KUD/UMKM bukan Capacity Building.",
      "Tepat: keempat aksi terpetakan secara presisi ke Capacity Building, Community Organizing, Partnership & Networking, dan Community Advocacy.",
      "Keliru karena aksi (1) adalah pelatihan skill (Capacity Building) dan aksi (2) adalah pengorganisasian kelompok (Community Organizing)."
    ]
  },
  {
    "id": 2028,
    "tm": 5,
    "materiTag": "TM 5 · Pemberdayaan",
    "materiSub": "HOTS · Program Nyata: DASHAT vs P2L vs Desa Siaga",
    "visual": {
      "diagram": "pemberdayaan_5tahap",
      "part": "program",
      "label": "4 Program Nyata Pemberdayaan Gizi (Posyandu, P2L, Desa Siaga, DASHAT)"
    },
    "text": "Sebuah desa lokus stunting merancang program terpadu: pekarangan rumah warga ditanami bayam, tomat, dan budidaya lele dalam ember (Program A); hasilnya diolah bersama ibu hamil KEK dan ibu baduta di dapur komunitas menjadi menu bergizi seimbang berbasis pangan lokal (Program B); sementara pemuda desa membentuk tim donor darah serta ambulans desa untuk kegawatdaruratan ibu bersalin (Program C). Pasangan program yang tepat adalah:",
    "options": [
      "A = DASHAT; B = Desa Siaga; C = P2L",
      "A = P2L; B = Desa Siaga; C = DASHAT",
      "A = Desa Siaga; B = P2L; C = Posbindu PTM",
      "A = Posyandu Remaja; B = P2L; C = DASHAT",
      "A = Pekarangan Pangan Lestari (P2L); B = Dapur Sehat Atasi Stunting (DASHAT); C = Desa Siaga"
    ],
    "correct": 4,
    "explanation": "Pemanfaatan pekarangan untuk tanaman sayur/ikan keluarga adalah P2L (Pekarangan Pangan Lestari); pengolahan pangan lokal bersama di dapur komunitas bagi keluarga berisiko stunting adalah DASHAT (Dapur Sehat Atasi Stunting); dan kesiapsiagaan donor darah/ambulans warga adalah Desa Siaga.",
    "optionExplanations": [
      "Keliru karena menanam di pekarangan adalah P2L (bukan DASHAT) dan tim donor darah/ambulans adalah Desa Siaga (bukan P2L).",
      "Keliru karena program B (dapur olah menu stunting) adalah DASHAT, sedangkan program C (ambulans/donor darah) adalah Desa Siaga.",
      "Keliru karena penanaman sayur pekarangan bukan Desa Siaga dan ambulans bersalin bukan Posbindu PTM.",
      "Keliru karena ketiganya tidak cocok dengan definisi dan sasaran masing-masing program.",
      "Tepat: P2L menyuplai bahan pangan pekarangan, DASHAT mengolahnya untuk sasaran risiko stunting, dan Desa Siaga menyiapkan respons darurat."
    ]
  },
  {
    "id": 2029,
    "tm": 5,
    "materiTag": "TM 5 · Pemberdayaan",
    "materiSub": "HOTS · Indikator Monitoring & Evaluasi Partisipatif",
    "text": "Setelah 6 sesi demo masak MP-ASI lokal (Tahap 4 Pelaksanaan), tim pemberdayaan melakukan evaluasi Tahap 5. Data menunjukkan 90% ibu hadir (X), skor pre-post test pengetahuan gizi naik dari 55 menjadi 86 (Y), namun kunjungan rumah menunjukkan hanya 30% ibu yang benar-benar mempraktikkan tekstur MP-ASI sesuai usia di rumah (Z). Analisis indikator Monev pemberdayaan dan langkah koreksi paling tepat adalah:",
    "options": [
      "Indikator praktik (Z) tidak relevan dinilai dalam pemberdayaan masyarakat",
      "Program sudah sukses mutlak karena kehadiran 90% adalah satu-satunya indikator Monev",
      "Indikator kehadiran (X) dan pengetahuan (Y) tinggi, namun indikator praktik (Z) rendah sehingga perlu pendampingan rumah dan pemecahan hambatan praktis",
      "Skor pengetahuan 86 membuktikan bahwa seluruh ibu otomatis telah mengubah perilaku memasak",
      "Kegiatan demo masak harus dihentikan total dan diganti pembagian uang tunai tanpa edukasi"
    ],
    "correct": 2,
    "explanation": "Tahap 5 Monitoring dan Evaluasi pemberdayaan mengukur tiga indikator bertingkat: tingkat kehadiran, peningkatan pengetahuan, dan perubahan praktik nyata. Kesenjangan antara pengetahuan (86) dan praktik (30%) menandakan perlunya pendampingan langsung untuk mengatasi hambatan domestik/ekonomi/waktu.",
    "optionExplanations": [
      "Keliru karena perubahan praktik nyata justru merupakan tujuan puncak pemberdayaan gizi.",
      "Keliru karena kehadiran tinggi tidak otomatis menjamin perubahan perilaku makan balita di rumah.",
      "Tepat: membedakan ketiga indikator Monev (kehadiran, pengetahuan, praktik) dan menyasar langsung gap perilaku di tingkat rumah tangga.",
      "Keliru karena data menunjukkan kontras jelas: pengetahuan 86 namun praktik baru 30%.",
      "Keliru karena pembagian uang tunai tanpa pendampingan justru merusak prinsip kemandirian dan keberlanjutan."
    ]
  },
  {
    "id": 2030,
    "tm": 5,
    "materiTag": "TM 5 · Pemberdayaan",
    "materiSub": "HOTS · Unsur Perencanaan Tahap 3 & Praktikum GKL Polije",
    "text": "Kelompok mahasiswa Gizi Klinik Polije merencanakan praktikum edukasi pemberdayaan ibu balita tentang MP-ASI lokal. Pada Tahap 3 Perencanaan, mereka baru menuliskan \"tujuan, metode demo masak, dan jadwal pelaksanaan\", lalu berencana membuat video dokumentasi landscape berdurasi 12 menit. Komponen perencanaan yang masih kurang serta koreksi format video praktikum yang benar adalah:",
    "options": [
      "Masih kurang sasaran, penanggung jawab (PJ), dan indikator keberhasilan; video praktikum berformat portrait durasi 1–2 menit",
      "Perencanaan sudah lengkap seluruhnya; video praktikum wajib berformat landscape minimal 15 menit",
      "Masih kurang anggaran RS dan nomor STR; video praktikum tidak boleh menampilkan masyarakat",
      "Masih kurang data CFR wabah; video praktikum berdurasi 30 menit tanpa suara",
      "Hanya kurang tanda tangan bupati; video praktikum berbentuk slide teks tanpa audio"
    ],
    "correct": 0,
    "explanation": "Tahap 3 Perencanaan Pemberdayaan wajib memuat 6 unsur: tujuan, sasaran, metode, jadwal, penanggung jawab (PJ), dan indikator keberhasilan. Sesuai pedoman praktikum GKL Polije pada PPT TM 5, luaran video edukasi pemberdayaan berformat portrait (vertikal) berdurasi ringkas 1–2 menit.",
    "optionExplanations": [
      "Tepat: melengkapi 3 unsur perencanaan yang terlewat (sasaran, PJ, indikator) sekaligus meluruskan spesifikasi video portrait 1–2 menit.",
      "Keliru karena masih ada 3 komponen perencanaan yang hilang dan durasi 12–15 menit melanggar ketentuan ringkas 1–2 menit.",
      "Keliru karena pemberdayaan komunitas tidak mensyaratkan anggaran RS/STR dan justru melibatkan partisipasi masyarakat.",
      "Keliru karena CFR wabah adalah indikator TM 7 dan durasi 30 menit terlalu panjang.",
      "Keliru karena persetujuan bupati tidak wajib untuk rencana praktikum mahasiswa dan formatnya adalah video portrait 1–2 menit."
    ]
  },
  {
    "id": 2031,
    "tm": 6,
    "materiTag": "TM 6 · Sistem Rujukan",
    "materiSub": "HOTS · Rujukan Horizontal vs Vertikal vs Parsial",
    "visual": {
      "diagram": "rujukan_berjenjang",
      "part": "jenis_arah",
      "label": "Perbedaan Rujukan Horizontal, Vertikal (Naik/Balik) & Parsial"
    },
    "text": "Analisis tiga situasi di bawah ini: (1) Puskesmas A mengirim sampel dahak suspek TB ke laboratorium RSUD Tipe C untuk pemeriksaan TCM dalam satu episode pelayanan tanpa memindahkan pasiennya; (2) Klinik Pratama B mengirim pasien ke Puskesmas C yang setara karena mesin EKG di Klinik B sedang rusak sementara; (3) RSUD Tipe B mengirim kembali pasien hipertensi yang sudah terkontrol stabil ke Puskesmas asal untuk pemantauan rutin. Jenis rujukan (1)–(3) berturut-turut adalah:",
    "options": [
      "Vertikal naik – Parsial – Horizontal",
      "Vertikal rujuk balik – Horizontal menetap – Parsial",
      "Horizontal – Vertikal naik – Parsial",
      "Kesehatan masyarakat – Medik pengetahuan – Rujukan operasional",
      "Parsial – Horizontal (keterbatasan sementara) – Vertikal rujuk balik"
    ],
    "correct": 4,
    "explanation": "(1) Pengiriman spesimen/pemeriksaan penunjang saja dalam 1 episode layanan = Rujukan Parsial; (2) Pengiriman antar-faskes setingkat (FKTP→FKTP) karena alat rusak sementara = Rujukan Horizontal; (3) Pengembalian pasien stabil dari FKRTL ke FKTP = Rujukan Vertikal Rujuk Balik.",
    "optionExplanations": [
      "Keliru karena pengiriman sampel dahak saja tanpa memindahkan pasien adalah Rujukan Parsial, bukan vertikal penuh.",
      "Keliru karena urutan (1) dan (3) tertukar serta kerusakan EKG termasuk keterbatasan sementara, bukan menetap.",
      "Keliru karena (1) lintas jenjang khusus penunjang adalah Parsial dan (2) antar-FKTP setara adalah Horizontal.",
      "Keliru karena ketiga kasus adalah rujukan medik/klinis antar-faskes, bukan rujukan kesehatan masyarakat.",
      "Tepat: (1) Parsial (spesimen/penunjang), (2) Horizontal (antar-FKTP setara akibat alat rusak sementara), (3) Vertikal rujuk balik (FKRTL → FKTP)."
    ]
  },
  {
    "id": 2032,
    "tm": 6,
    "materiTag": "TM 6 · Sistem Rujukan",
    "materiSub": "HOTS · Rujukan Medik vs Rujukan Kesehatan Masyarakat",
    "visual": {
      "diagram": "rujukan_berjenjang",
      "part": "medik_kesmas",
      "label": "Rujukan Medik (3 Jenis) vs Rujukan Kesmas (3 Jenis)"
    },
    "text": "Ketika terjadi keracunan massal di sebuah kecamatan, Dinas Kesehatan Kabupaten mengerahkan mobil laboratorium keliling kualitas air (A), mengirimkan tim ahli epidemiologi lapangan untuk membantu investigasi (B), dan menyalurkan logistik reagen serta bantuan dana darurat lapangan (C). Sementara itu, Puskesmas mengirim 5 pasien syok ke IGD RSUD (D). Klasifikasi yang tepat adalah:",
    "options": [
      "A, B, C = Rujukan Kesehatan Masyarakat (Sarana/Teknologi/Operasional); D = Rujukan Medik (Penderita)",
      "A dan D = Rujukan Medik; B dan C = Rujukan Parsial laboratorium",
      "A, B, C, dan D seluruhnya adalah Rujukan Medik Bahan Pemeriksaan",
      "A = Rujukan Horizontal; B = Rujukan Balik; C = Rujukan Pasien; D = Rujukan Kesmas",
      "D = Rujukan Kesehatan Masyarakat karena terjadi saat keracunan massal"
    ],
    "correct": 0,
    "explanation": "Rujukan Kesehatan Masyarakat (upaya promotif-preventif komunitas) terdiri dari rujukan Sarana (mobil lab/reagen), Teknologi (metode/alat), dan Operasional (tenaga ahli/dana lapangan). Sebaliknya, pengiriman 5 pasien syok ke IGD untuk terapi klinis adalah Rujukan Medik (jenis Penderita).",
    "optionExplanations": [
      "Tepat: membedakan secara presisi dukungan publik/lingkungan (Rujukan Kesmas) dari transfer pasien sakit untuk pengobatan (Rujukan Medik Penderita).",
      "Keliru karena mobil lab lingkungan bukan rujukan medik individu dan dukungan tim/dana operasional bukan rujukan parsial.",
      "Keliru karena tidak ada pengiriman sampel klinis pasien ke laboratorium pada A–D.",
      "Keliru karena D adalah pengiriman pasien gawat darurat ke RSUD (Rujukan Medik), bukan Kesmas.",
      "Keliru karena walau pemicunya KLB, pengiriman individu sakit ke IGD RSUD untuk pengobatan kuratif tetap masuk Rujukan Medik."
    ]
  },
  {
    "id": 2033,
    "tm": 6,
    "materiTag": "TM 6 · Sistem Rujukan",
    "materiSub": "HOTS · 5 Level Prevention Leavell & Clark",
    "visual": {
      "diagram": "rujukan_berjenjang",
      "part": "leavell",
      "label": "5 Level Prevention Leavell & Clark dalam Sistem Rujukan"
    },
    "text": "Seorang pasien DM tipe 2 yang mengalami ulkus diabetikum menjalani debridemen luka dan pengaturan diet tinggi protein di RS Tipe C agar tidak berujung amputasi kaki (Tindakan 1). Setelah sembuh dari amputasi pada pasien lain, tim multidisiplin melakukan pemasangan prostesis dan latihan berjalan agar pasien kembali bekerja (Tindakan 2). Level pencegahan Leavell & Clark untuk Tindakan 1 dan Tindakan 2 adalah:",
    "options": [
      "Tindakan 1 = Health Promotion; Tindakan 2 = Specific Protection",
      "Tindakan 1 = Early Diagnosis; Tindakan 2 = Specific Protection",
      "Tindakan 1 = Disability Limitation (pembatasan kecacatan); Tindakan 2 = Rehabilitation",
      "Tindakan 1 = Specific Protection; Tindakan 2 = Early Diagnosis & Prompt Treatment",
      "Tindakan 1 = Rehabilitation; Tindakan 2 = Disability Limitation"
    ],
    "correct": 2,
    "explanation": "Tindakan medis/gizi intensif pada komplikasi berat (ulkus) untuk mencegah kecacatan permanen (amputasi) adalah Level 4: Disability Limitation. Pemulihan fungsi pasca-kecacatan (prostesis & latihan kerja) adalah Level 5: Rehabilitation.",
    "optionExplanations": [
      "Keliru karena Health Promotion dan Specific Protection dilakukan pada fase pre-patogenesis (sebelum penyakit terjadi).",
      "Keliru karena pasien sudah masuk fase komplikasi lanjut (ulkus), bukan skrining dini.",
      "Tepat: mencegah amputasi pada ulkus adalah Disability Limitation, sedangkan pemulihan pasca-amputasi dengan prostesis adalah Rehabilitation.",
      "Keliru karena keduanya berada pada fase patogenesis lanjut dan pasca-penyakit, bukan perlindungan spesifik.",
      "Keliru karena urutannya terbalik antara Level 4 (Disability Limitation) dan Level 5 (Rehabilitation)."
    ]
  },
  {
    "id": 2034,
    "tm": 6,
    "materiTag": "TM 6 · Sistem Rujukan",
    "materiSub": "HOTS · Kompetensi FKRTL Sekunder vs Tersier (Subspesialis)",
    "visual": {
      "diagram": "rujukan_berjenjang",
      "part": "skema",
      "label": "Skema Berjenjang Masyarakat → FKTP → Sekunder → Tersier"
    },
    "text": "Seorang lansia 72 tahun dengan diabetes melitus berkomplikasi nefropati berat, sindrom geriatri kompleks, dan keganasan hematologi memerlukan tata laksana terpadu oleh dokter Sp.PD-KEMD, Sp.PD-KGer (Geriatri), dan Sp.PD-KHOM (Hemato-Onkologi). Di sisi lain, anak berkebutuhan khusus (ABK) membutuhkan perawatan gigi komprehensif oleh Sp.KGA subspesialis ABK. Jenjang fasilitas kesehatan yang tepat untuk kedua kasus tersebut adalah:",
    "options": [
      "FKTP (Puskesmas/Klinik Pratama) karena termasuk penyakit kronis biasa",
      "FKRTL Sekunder (RS Tipe D) karena cukup ditangani dokter umum jaga",
      "Posyandu Lansia dan Posyandu Remaja berbasis kader desa",
      "FKRTL Tersier (RS Tipe A/Rujukan Nasional) dengan kompetensi subspesialistik",
      "Rujukan Horizontal antar-bidan praktik swasta di tingkat desa"
    ],
    "correct": 3,
    "explanation": "Sesuai PPT TM 6 Sistem Rujukan, layanan subspesialis seperti Sp.PD-KEMD, Geriatri, Hemato-Onkologi, serta subspesialis Kedokteran Gigi Anak (ABK/Tumbuh Kembang/Jaringan Keras-Lunak) dan Konservasi Gigi (Restorasi/Endodontik) berada pada jenjang FKRTL Tersier.",
    "optionExplanations": [
      "Keliru karena FKTP hanya menangani kompetensi dokter umum/gigi dasar dan 144 diagnosis non-spesialistik.",
      "Keliru karena FKRTL Sekunder menangani dokter spesialis dasar, belum mencakup subspesialis konsultan kompleks.",
      "Keliru karena Posyandu merupakan UKBM promotif-preventif berbasis kader, bukan layanan subspesialistik.",
      "Tepat: layanan subspesialis konsultan penyakit dalam dan KGA ABK merupakan domain FKRTL Tersier.",
      "Keliru karena bidan praktik swasta berada pada jejaring primer KIA, bukan subspesialis geriatri/onkologi/KGA."
    ]
  },
  {
    "id": 2035,
    "tm": 6,
    "materiTag": "TM 6 · Sistem Rujukan",
    "materiSub": "HOTS · 5 Manfaat Rujukan Horizontal (Peserta vs FKTP)",
    "text": "Klinik Pratama Harapan bekerja sama dengan Puskesmas terdekat melalui skema Rujukan Horizontal untuk layanan pemeriksaan laboratorium dasar dan USG obstetri. Dari sudut pandang manajemen sistem rujukan, pembagian manfaat yang benar bagi Peserta JKN dan bagi FKTP adalah:",
    "options": [
      "Peserta wajib membayar tarif RS Tipe A; FKTP dibebaskan dari seluruh pelaporan BPJS",
      "Peserta mendapat akses lebih dekat, hemat biaya/waktu, & mutu tetap terjaga; FKTP terhindar dari beban investasi alat mendadak & dapat menjaga kontinuitas layanan",
      "Peserta harus melewati 3 RSUD sebelum ke Puskesmas; FKTP kehilangan seluruh peserta terdaftarnya",
      "Peserta hanya boleh dirujuk saat gawat darurat; FKTP dilarang bekerja sama dengan jejaring setara",
      "Hanya menguntungkan RS Tipe A tanpa memberi manfaat operasional bagi FKTP maupun peserta"
    ],
    "correct": 1,
    "explanation": "PPT TM 6 merinci 5 manfaat rujukan horizontal: 3 manfaat bagi peserta (akses layanan tetap dekat/cepat, biaya dan waktu efisien, mutu terjaga tanpa antre panjang di RS) dan 2 manfaat bagi FKTP (efisiensi pemanfaatan sarana/SDM antar-FKTP serta menjaga kesinambungan pelayanan meski ada keterbatasan sementara/menetap).",
    "optionExplanations": [
      "Keliru karena rujukan horizontal justru mencegah peserta mengeluarkan biaya tinggi ke RS tersier dan tetap wajib tercatat di sistem.",
      "Tepat: merangkum manfaat ganda bagi peserta (akses, efisiensi waktu/biaya, mutu) sekaligus bagi FKTP (efisiensi sumber daya & kontinuitas layanan).",
      "Keliru karena rujukan horizontal berlangsung antar-FKTP tanpa melewati RSUD dan tidak memindahkan kepesertaan secara permanen.",
      "Keliru karena rujukan horizontal memang dirancang untuk mengatasi keterbatasan sarana/SDM antar-FKTP non-gawat darurat.",
      "Keliru karena pihak yang paling langsung terbantu adalah peserta dan FKTP pengirim/penerima."
    ]
  },
  {
    "id": 2036,
    "tm": 6,
    "materiTag": "TM 6 · Sistem Rujukan",
    "materiSub": "HOTS · Hambatan Sistem Rujukan, Self-Referral & Fraud JKN",
    "text": "Di sebuah kabupaten, antrean poli rawat jalan RSD dr. Soebandi membludak hingga 60% berisi kasus ringan yang seharusnya tuntas di Puskesmas. Investigasi menemukan tiga penyebab: warga merasa birokrasi rujukan berbelit lalu langsung datang sendiri ke RS, stok obat hipertensi di beberapa FKTP sering kosong, dan ditemukan manipulasi kode klaim untuk menaikkan tarif paket layanan. Fenomena tersebut berturut-turut mencerminkan hambatan:",
    "options": [
      "Transformasi ILP, integrasi Pustu, dan akreditasi paripurna rumah sakit",
      "Rujukan balik ideal, surplus anggaran Puskesmas, dan audit klinis transparan",
      "Keberhasilan promotif primer, efisiensi rujukan parsial, dan kepatuhan kode etik",
      "Self-referral akibat persepsi birokrasi, keterbatasan SDM/obat FKTP, dan potensi fraud klaim JKN",
      "Penerapan Leavell & Clark Level 1, 2, dan 3 secara sempurna"
    ],
    "correct": 3,
    "explanation": "PPT TM 6 menyoroti tiga hambatan nyata sistem rujukan di Indonesia (termasuk ilustrasi antrean loket BPJS RSD dr. Soebandi): birokrasi rumit yang memicu self-referral (pasien langsung ke RS), keterbatasan SDM/obat/alat di FKTP, serta risiko fraud/kecurangan klaim JKN.",
    "optionExplanations": [
      "Keliru karena ketiganya adalah hambatan sistem rujukan, bukan capaian positif ILP atau akreditasi.",
      "Keliru karena membludaknya kasus ringan di RS justru menandakan kegagalan fungsi gatekeeper FKTP, bukan rujukan balik ideal.",
      "Keliru karena manipulasi kode klaim jelas pelanggaran etik/hukum (fraud), bukan kepatuhan etik.",
      "Tepat: ketiga akar masalah dalam kasus tepat menggambarkan self-referral, keterbatasan kapasitas FKTP, dan fraud klaim JKN.",
      "Keliru karena menumpuknya pasien di RS akibat self-referral tidak mencerminkan penerapan 5 level pencegahan yang ideal."
    ]
  },
  {
    "id": 2037,
    "tm": 7,
    "materiTag": "TM 7 · Wabah & Surveilens",
    "materiSub": "HOTS · Perhitungan Attack Rate (AR) & CFR",
    "visual": {
      "diagram": "wabah_ar_cfr_klb",
      "part": "rumus",
      "label": "Rumus Attack Rate (AR) & Case Fatality Rate (CFR)"
    },
    "text": "Pada acara hajatan Desa Sukorejo yang dihadiri 250 tamu, sebanyak 160 orang mengonsumsi gulai kambing dan 90 orang tidak mengonsumsinya. Dalam 24 jam, terdapat 64 orang sakit diare-muntah berat di antara pemakan gulai (dengan 4 orang meninggal), serta 6 orang sakit di antara yang tidak makan gulai (0 meninggal). Berapakah Food-Specific Attack Rate pada kelompok pemakan gulai dan Case Fatality Rate (CFR) pada kelompok tersebut?",
    "options": [
      "AR = 25,6% dan CFR = 1,6%",
      "AR = 64,0% dan CFR = 4,0%",
      "AR = 40,0% dan CFR = 6,25%",
      "AR = 28,0% dan CFR = 5,71%",
      "AR = 36,0% dan CFR = 2,5%"
    ],
    "correct": 2,
    "explanation": "Food-Specific AR kelompok pemakan gulai = (kasus pada kelompok terpapar / populasi berisiko terpapar) × 100% = (64 / 160) × 100% = 40,0%. CFR kelompok tersebut = (jumlah meninggal / jumlah kasus) × 100% = (4 / 64) × 100% = 6,25%.",
    "optionExplanations": [
      "Keliru karena membagi 64 dengan total 250 tamu (64/250 = 25,6%), padahal denominator food-specific AR adalah 160 pemakan gulai.",
      "Keliru karena menganggap jumlah absolut kasus (64) dan kematian (4) langsung sebagai persentase tanpa pembagian denominator.",
      "Tepat: AR = 64/160 × 100% = 40,0%, dan CFR = 4/64 × 100% = 6,25%.",
      "Keliru karena 70/250 = 28% dan 4/70 = 5,71% adalah AR dan CFR keseluruhan seluruh tamu, bukan khusus kelompok pemakan gulai.",
      "Keliru karena 90/250 = 36% adalah proporsi yang tidak makan gulai, bukan Attack Rate."
    ]
  },
  {
    "id": 2038,
    "tm": 7,
    "materiTag": "TM 7 · Wabah & Surveilens",
    "materiSub": "HOTS · Evaluasi 4 Kriteria Penetapan KLB",
    "visual": {
      "diagram": "wabah_ar_cfr_klb",
      "part": "klb",
      "label": "4 Kriteria Resmi Penetapan Kejadian Luar Biasa (KLB)"
    },
    "text": "Empat Puskesmas melaporkan data surveilens DBD bulan ini: Puskesmas P mencatat kenaikan kasus 3 minggu berturut-turut (5 → 8 → 13 kasus); Puskesmas Q mencatat 12 kasus (periode sama tahun lalu 5 kasus); Puskesmas R mencatat CFR naik dari 2% menjadi 3,4%; Puskesmas S mencatat rata-rata kasus stabil 4 kasus/bulan sama dengan 2 tahun terakhir. Puskesmas manakah yang MEMENUHI kriteria KLB?",
    "options": [
      "Puskesmas P, Q, dan R memenuhi kriteria KLB; hanya Puskesmas S yang belum",
      "Hanya Puskesmas Q dan S",
      "Hanya Puskesmas P saja",
      "Hanya Puskesmas R karena melihat angka kematian saja",
      "Keempat Puskesmas P, Q, R, dan S seluruhnya memenuhi kriteria KLB"
    ],
    "correct": 0,
    "explanation": "Empat kriteria KLB (Permenkes 1501/2010): (1) timbul penyakit menular baru, (2) kenaikan kasus terus-menerus selama 3 kurun waktu berturut-turut (Puskesmas P: 5→8→13 ✓), (3) kenaikan ≥2× dibanding periode sebelumnya (Puskesmas Q: 12 vs 5 = 2,4× ✓), (4) CFR naik ≥50% (Puskesmas R: 2% → 3,4% adalah kenaikan 70% ✓). Hanya Puskesmas S yang stabil endemis.",
    "optionExplanations": [
      "Tepat: P memenuhi kriteria 3 kurun waktu berturut-turut, Q memenuhi kenaikan ≥2×, dan R memenuhi kenaikan CFR ≥50% (dari 2% ke 3,4% = +70%).",
      "Keliru karena Puskesmas S stabil (tidak naik), sedangkan Puskesmas P dan R jelas memenuhi syarat KLB.",
      "Keliru karena Puskesmas Q (naik 2,4× ≥ 2×) dan Puskesmas R (CFR naik 70% ≥ 50%) juga memenuhi kriteria resmi KLB.",
      "Keliru karena kriteria KLB bukan hanya kenaikan CFR, melainkan cukup salah satu dari 4 kriteria terpenuhi.",
      "Keliru karena Puskesmas S menunjukkan pola stabil 4 kasus/bulan (endemi terkendali), sehingga bukan KLB."
    ]
  },
  {
    "id": 2039,
    "tm": 7,
    "materiTag": "TM 7 · Wabah & Surveilens",
    "materiSub": "HOTS · Endemi vs Epidemi vs Pandemi vs KLB",
    "visual": {
      "diagram": "wabah_ar_cfr_klb",
      "part": "istilah",
      "label": "Pembedaan Endemi, KLB, Epidemi & Pandemi"
    },
    "text": "Di Kabupaten A, malaria selalu ditemukan 3–5 kasus setiap bulan sepanjang tahun selama satu dekade (Kondisi 1). Tiba-tiba pada bulan November, di satu kecamatan muncul 32 kasus kolera dalam 4 hari pascabanjir (Kondisi 2). Sementara itu, sebuah varian baru virus pernapasan menyebar cepat melampaui batas negara dan benua di seluruh dunia (Kondisi 3). Istilah epidemiologi yang tepat untuk Kondisi 1, 2, dan 3 adalah:",
    "options": [
      "Epidemi – Endemi – KLB",
      "Sporadis – Endemi – KLB",
      "KLB – Pandemi – Endemi",
      "Pandemi – Endemi – Epidemi",
      "Endemi – KLB/Wabah lokal – Pandemi"
    ],
    "correct": 4,
    "explanation": "Penyakit yang menetap stabil pada frekuensi biasa di suatu wilayah = Endemi (1); lonjakan mendadak kasus penyakit potensial wabah (kolera) di wilayah terbatas = KLB/Wabah lokal (2); penyebaran penyakit lintas negara dan benua secara global = Pandemi (3).",
    "optionExplanations": [
      "Keliru karena frekuensi stabil 3–5 kasus/bulan selama 10 tahun adalah Endemi, bukan Epidemi.",
      "Keliru karena kasus rutin setiap bulan selama 10 tahun menunjukkan endemisitas, bukan kejadian sporadis sesekali.",
      "Keliru karena urutan definisi ketiganya tertukar total.",
      "Keliru karena kasus stabil di satu kabupaten tidak disebut Pandemi.",
      "Tepat: (1) Endemi (menetap stabil), (2) KLB/Wabah lokal (lonjakan mendadak kolera), (3) Pandemi (skala lintas benua/global)."
    ]
  },
  {
    "id": 2040,
    "tm": 7,
    "materiTag": "TM 7 · Wabah & Surveilens",
    "materiSub": "HOTS · Analisis Person–Place–Time & Common Source Outbreak",
    "text": "Investigasi di Dusun Krajan menemukan 40 warga terserang diare akut dalam kurun 1 minggu, seluruhnya memiliki masa inkubasi 1–3 hari setelah menghadiri kenduri pada hari Minggu sore, dengan sebaran lintas umur dan jenis kelamin yang mengonsumsi hidangan yang sama. Berdasarkan analisis Person–Place–Time, kesimpulan pola penularan yang paling akurat adalah:",
    "options": [
      "Penyakit degeneratif kronis akibat faktor genetik keturunan dusun",
      "Common source outbreak (sumber paparan tunggal/sama dari makanan kenduri)",
      "Propagated outbreak jangka panjang yang menular lewat gigitan nyamuk",
      "Endemi stabil tanpa kaitan dengan paparan waktu dan tempat tertentu",
      "Kesalahan pencatatan karena tidak menyerang satu kelompok umur saja"
    ],
    "correct": 1,
    "explanation": "Puncak kasus serentak dalam rentang satu masa inkubasi (1–3 hari) setelah paparan acara/makanan bersama pada satu lokasi (Dusun Krajan) lintas umur merupakan ciri khas Common Source Outbreak (sumber paparan bersama).",
    "optionExplanations": [
      "Keliru karena diare akut 40 orang dalam 1 minggu adalah kejadian infeksi/intoksikasi akut, bukan degeneratif kronis.",
      "Tepat: kesamaan paparan tempat-waktu (kenduri) dan klaster masa inkubasi serentak 1–3 hari menunjuk pada common source outbreak.",
      "Keliru karena tidak ada pola gelombang berulang penularan vektor nyamuk dan paparan terikat satu acara makan.",
      "Keliru karena lonjakan 40 kasus mendadak dalam seminggu di satu dusun jelas bukan endemi stabil.",
      "Keliru karena paparan makanan bersama justru wajar mengenai semua kelompok umur yang mengonsumsinya."
    ]
  },
  {
    "id": 2041,
    "tm": 7,
    "materiTag": "TM 7 · Wabah & Surveilens",
    "materiSub": "HOTS · Urutan 9 Tahapan Penyelidikan Epidemiologi (PE)",
    "visual": {
      "diagram": "wabah_ar_cfr_klb",
      "part": "pe_surveilens",
      "label": "9 Tahapan Penyelidikan Epidemiologi & Surveilens"
    },
    "text": "Tim gerak cepat Puskesmas menerima laporan 18 siswa SD muntah hebat setelah jajan di kantin. Sebelum merumuskan hipotesis agen penyebab dan menguji hubungannya secara analitik, tiga langkah awal paling krusial dalam 9 Tahapan Penyelidikan Epidemiologi (PE) yang wajib dipastikan lebih dahulu adalah:",
    "options": [
      "Konfirmasi diagnosis & kebenaran KLB → menetapkan definisi kasus & pencarian kasus → deskripsi Person–Place–Time",
      "Menutup sekolah selamanya → menulis artikel jurnal → mengevaluasi anggaran tahun depan",
      "Melakukan uji chi-square hipotesis → langsung memberi antibiotik massal → baru memeriksa apakah KLB benar terjadi",
      "Menyusun rekomendasi jangka panjang → mengabaikan definisi kasus → menghentikan pengambilan sampel",
      "Membentuk panitia pameran → menghitung CFR tahunan → menyusun Perdes desa"
    ],
    "correct": 0,
    "explanation": "Dalam 9 Tahapan PE, langkah awal yang berurutan sebelum pengujian hipotesis adalah: persiapan lapangan, konfirmasi diagnosis dan kebenaran adanya KLB, penetapan definisi kasus serta penemuan kasus secara aktif, lalu analisis deskriptif menurut Orang–Tempat–Waktu (Person–Place–Time).",
    "optionExplanations": [
      "Tepat: konfirmasi KLB, definisi/pencarian kasus, dan deskripsi Person–Place–Time menjadi fondasi sebelum merumuskan dan menguji hipotesis.",
      "Keliru karena penutupan permanen dan publikasi jurnal bukan langkah awal investigasi lapangan.",
      "Keliru karena pengujian hipotesis analitik tidak mungkin sahih tanpa definisi kasus dan konfirmasi KLB terlebih dahulu.",
      "Keliru karena tanpa definisi kasus dan sampel, sumber penularan tidak dapat dibuktikan secara ilmiah.",
      "Keliru karena tidak satu pun langkah tersebut termasuk tahapan penyelidikan epidemiologi."
    ]
  },
  {
    "id": 2042,
    "tm": 7,
    "materiTag": "TM 7 · Wabah & Surveilens",
    "materiSub": "HOTS · Survey vs Surveilens (Thacker 2010 & Lapau 2013)",
    "text": "Seorang peneliti melakukan pengukuran status gizi dan riwayat diare pada 300 balita di Kecamatan B satu kali pada bulan Juni untuk skripsi (Kegiatan 1). Sementara itu, Puskesmas mengumpulkan laporan kasus mingguan diare, campak, dan gizi buruk dari seluruh bidan desa secara kontinu sepanjang tahun, menganalisis trennya, dan segera mengirim umpan balik tindakan ke desa (Kegiatan 2). Perbedaan mendasar Kegiatan 1 dan Kegiatan 2 adalah:",
    "options": [
      "Kegiatan 1 = Surveilens berkelanjutan; Kegiatan 2 = Survey sesaat",
      "Kegiatan 2 bukan surveilens karena tidak memerlukan umpan balik/diseminasi ke lapangan",
      "Kegiatan 1 dan 2 sama persis karena keduanya sama-sama mengumpulkan data balita",
      "Kegiatan 1 = Survey (potret sesaat/cross-sectional); Kegiatan 2 = Surveilens (sistematis, terus-menerus, disertai diseminasi tepat waktu untuk aksi)",
      "Kegiatan 1 otomatis dapat mendeteksi KLB mingguan di bulan Desember"
    ],
    "correct": 3,
    "explanation": "Menurut Thacker (2010) dan Lapau (2013), Surveilens Epidemiologi bersifat sistematis, rutin/terus-menerus, terintegrasi analisis, dan WAJIB diikuti diseminasi informasi tepat waktu kepada pengambil keputusan (information for action); sedangkan Survey hanya memotret kondisi pada satu waktu tertentu (sesaat).",
    "optionExplanations": [
      "Keliru karena definisi Survey dan Surveilens terbalik sepenuhnya.",
      "Keliru karena diseminasi tepat waktu kepada pihak yang membutuhkan aksi justru elemen wajib dalam definisi Thacker (2010).",
      "Keliru karena pengumpulan data satu kali tidak membangun sistem deteksi dini tren berkelanjutan.",
      "Tepat: membedakan sifat sesaat pada Survey (Kegiatan 1) dari sifat kontinu + diseminasi untuk aksi pada Surveilens (Kegiatan 2).",
      "Keliru karena data bulan Juni saja tidak dapat memantau kejadian mendadak pada bulan Desember."
    ]
  },
  {
    "id": 2043,
    "tm": 7,
    "materiTag": "TM 7 · Wabah & Surveilens",
    "materiSub": "HOTS · Regulasi Penyakit Potensial Wabah & 5 Dampak Wabah",
    "text": "Berdasarkan Permenkes No. 1501 Tahun 2010 (selaras Permenkes 82/2014), sekelompok penyakit menular tertentu ditetapkan berpotensi menimbulkan wabah sehingga wajib dilaporkan cepat dalam 24 jam. Manakah kelompok yang seluruhnya termasuk penyakit potensial wabah tersebut beserta 5 dimensi dampak wabah yang tepat?",
    "options": [
      "Osteoartritis, katarak, miopia, gout; berdampak hanya pada sektor kesehatan",
      "Kolera, Pes, DBD, Campak, Polio, Difteri, Malaria, Hepatitis; berdampak pada Kesehatan, Sosial, Ekonomi, Pendidikan, dan Pelayanan Kesehatan",
      "Diabetes melitus, hipertensi, obesitas, gastritis; berdampak pada genetik saja",
      "Karies gigi, dermatitis ringan, presbiopia, skabies; berdampak hanya pada pendidikan",
      "Asma bronkial, alergi susu, migrain, anemia ringan; berdampak pada pariwisata saja"
    ],
    "correct": 1,
    "explanation": "Permenkes 1501/2010 menetapkan penyakit menular tertentu yang dapat menimbulkan wabah antara lain Kolera, Pes, DBD, Campak, Polio, Difteri, Malaria, dan Hepatitis. PPT TM 7 merinci 5 dimensi dampak wabah: Kesehatan, Sosial, Ekonomi, Pendidikan, dan beban Pelayanan Kesehatan.",
    "optionExplanations": [
      "Keliru karena keempatnya adalah penyakit tidak menular degeneratif/refraksi, bukan penyakit menular potensial wabah.",
      "Tepat: seluruh 8 penyakit tercantum dalam daftar Permenkes 1501/2010 dan kelima dimensi dampak sesuai materi TM 7.",
      "Keliru karena PTM kronis tidak termasuk penyakit menular potensial wabah akut.",
      "Keliru karena keempatnya bukan penyakit wajib lapor KLB wabah Permenkes 1501/2010.",
      "Keliru karena kondisi alergi/metabolik/nyeri kepala tersebut bukan penyakit menular potensial wabah."
    ]
  },
  {
    "id": 2044,
    "tm": 8,
    "materiTag": "TM 8 · Gizi Masyarakat",
    "materiSub": "HOTS · Diagnosa Banding Kwashiorkor vs Marasmus & UNICEF",
    "visual": {
      "diagram": "gizi_triple_1000hpk",
      "part": "kep_stunting",
      "label": "KEP (Kwashiorkor vs Marasmus) & Bagan UNICEF"
    },
    "text": "Dua balita dirawat di ruang pemulihan gizi: Balita A (18 bulan) mengalami edema pitting pada kedua punggung kaki, wajah membulat (moon face), rambut kusam kemerahan mudah dicabut, dan asupan sangat kurang protein; Balita B (14 bulan) tampak sangat kurus (wasting berat), wajah seperti orang tua (old man’s face), perut cekung, iga gambang menonjol, kulit pantat keriput (baggy pants), tanpa edema. Analisis klinis dan penyebab langsung menurut Bagan UNICEF adalah:",
    "options": [
      "Balita A = Marasmus; Balita B = Kwashiorkor; penyebab langsung hanya kemiskinan",
      "Balita A = Kwashiorkor; Balita B = Marasmus; penyebab langsung = krisis politik ekonomi",
      "Balita A dan B sama-sama obesitas sentral akibat konsumsi UPF",
      "Balita A = Hidden hunger yodium; Balita B = Anemia defisiensi B12; penyebab langsung = sanitasi saja",
      "Balita A = Kwashiorkor (defisiensi protein dominan); Balita B = Marasmus (defisiensi energi kronis); penyebab langsung = asupan makanan tidak adekuat & penyakit infeksi"
    ],
    "correct": 4,
    "explanation": "Edema kaki, moon face, dan rambut merah kusam mudah dicabut adalah tanda khas Kwashiorkor (defisiensi protein); sedangkan old man’s face, iga kelihatan, perut cekung, baggy pants, dan tanpa edema adalah tanda khas Marasmus (defisiensi energi). Pada Bagan UNICEF, penyebab langsung KEP/gizi kurang adalah asupan makanan inadekuat dan penyakit infeksi.",
    "optionExplanations": [
      "Keliru karena diagnosis Kwashiorkor dan Marasmus tertukar, dan kemiskinan adalah penyebab akar/pokok, bukan penyebab langsung.",
      "Keliru karena krisis politik-ekonomi berada pada lapisan akar masalah (basic causes) Bagan UNICEF, bukan penyebab langsung.",
      "Keliru karena kedua balita mengalami kekurangan energi-protein berat (KEP), bukan kelebihan gizi.",
      "Keliru karena gejala klinis tersebut khas KEP berat dan sanitasi adalah penyebab tidak langsung dalam Bagan UNICEF.",
      "Tepat: membedakan ciri patognomonik Kwashiorkor vs Marasmus sekaligus menepatkan 2 penyebab langsung pada Bagan UNICEF."
    ]
  },
  {
    "id": 2045,
    "tm": 8,
    "materiTag": "TM 8 · Gizi Masyarakat",
    "materiSub": "HOTS · Triple Burden, Intervensi Spesifik (30%) vs Sensitif (70%)",
    "visual": {
      "diagram": "gizi_triple_1000hpk",
      "part": "spesifik_sensitif",
      "label": "Intervensi Gizi Spesifik (~30%) vs Sensitif (~70%)"
    },
    "text": "Kabupaten Z memiliki prevalensi stunting 19,8%, anemia ibu hamil tinggi, sekaligus obesitas anak usia 5–12 tahun mencapai 19,7%. Pemda menetapkan dua paket program menuju target stunting nasional 14,2% (2029): Paket I (TTD ibu hamil, PMT ibu hamil KEK, ASI eksklusif, MP-ASI protein hewani, imunisasi PCV/Rotavirus) dan Paket II (penyediaan air minum aman, sanitasi jamban sehat, jaminan kesehatan JKN, pendidikan perempuan, dan ketahanan pangan). Evaluasi yang tepat adalah:",
    "options": [
      "Kabupaten Z mengalami Triple Burden; Paket I = Intervensi Sensitif (~70%) dan Paket II = Intervensi Spesifik (~30%)",
      "Stunting tidak mungkin terjadi pada keluarga mampu sehingga Paket II cukup fokus bantuan tunai",
      "Kabupaten Z mengalami Triple Burden; Paket I = Intervensi Spesifik (~30%, sektor kesehatan) dan Paket II = Intervensi Sensitif (~70%, lintas sektor)",
      "Target penurunan stunting nasional 2029 adalah 37,6% mengikuti angka Riskesdas 2013",
      "Akar bersama Triple Burden adalah tingginya kepadatan zat gizi (high nutrient density) pada jajanan modern"
    ],
    "correct": 2,
    "explanation": "Koeksistensi undernutrition (stunting), hidden hunger (anemia), dan overnutrition (obesitas) disebut Triple Burden of Malnutrition (berakar pada low nutrient density). Paket I menyasar penyebab langsung oleh sektor kesehatan = Intervensi Spesifik (~30% kontribusi), sedangkan Paket II menyasar penyebab tidak langsung lintas sektor = Intervensi Sensitif (~70% kontribusi).",
    "optionExplanations": [
      "Keliru karena persentase dan label Spesifik (~30%) vs Sensitif (~70%) tertukar.",
      "Keliru karena materi TM 8 menegaskan stunting juga dapat terjadi pada keluarga mampu akibat pola asuh, MP-ASI tidak adekuat, dan infeksi berulang.",
      "Tepat: mengidentifikasi Triple Burden sekaligus membedakan secara presisi Intervensi Spesifik (~30%) dan Sensitif (~70%).",
      "Keliru karena 37,6% adalah angka historis 2013 yang turun ke 21,6% (2022) dan 19,8% (2024–2025) menuju target 14,2% pada 2029.",
      "Keliru karena akar Triple Burden justru konsumsi pangan rendah kepadatan zat gizi (low nutrient density), bukan high nutrient density."
    ]
  },
  {
    "id": 2046,
    "tm": 8,
    "materiTag": "TM 8 · Gizi Masyarakat",
    "materiSub": "HOTS · 1000 HPK (280+180+540 Hari) & Transisi Tekstur MP-ASI",
    "visual": {
      "diagram": "gizi_triple_1000hpk",
      "part": "1000hpk",
      "label": "Rincian 1000 HPK & Transisi Tekstur MP-ASI"
    },
    "text": "Seorang nutrisionis mengedukasi ibu tentang jendela emas 1000 Hari Pertama Kehidupan (HPK) beserta transisi pemberian makan bayi-baduta agar terhindar dari weight faltering. Rincian pembagian hari 1000 HPK, syarat minimal ANC & USG kehamilan, serta urutan tekstur MP-ASI yang benar adalah:",
    "options": [
      "180 hari hamil + 280 hari (0–6 bln) + 540 hari (6–24 bln); ANC ≥2× tanpa USG; MP-ASI langsung makanan padat usia 4 bulan",
      "280 hari hamil + 180 hari (0–6 bln ASI eksklusif) + 540 hari (6–24 bln); ANC ≥6× (≥2× USG); MP-ASI 6–8 bln lumat → 8–12 bln lembek/semi padat → 12–24 bln padat keluarga",
      "280 hari hamil + 360 hari ASI eksklusif + 360 hari MP-ASI; ANC ≥4×; MP-ASI hanya bubur encer sampai usia 24 bulan",
      "300 hari hamil + 200 hari menyusui + 500 hari balita; ANC cukup 1× saat melahirkan; MP-ASI bebas gula garam mulai 3 bulan",
      "280 hari hamil + 180 hari MP-ASI dini + 540 hari susu formula; tidak memerlukan pemantauan antropometri rutin"
    ],
    "correct": 1,
    "explanation": "1000 HPK terdiri atas 280 hari masa kehamilan + 180 hari usia 0–6 bulan (ASI eksklusif) + 540 hari usia 6–24 bulan (ASI + MP-ASI bertahap: 6–8 bulan lumat, 8–12 bulan lembek/semi padat, 12–24 bulan makanan padat keluarga). Pada fase hamil, target layanan kunci mencakup ANC minimal 6× termasuk minimal 2× USG oleh dokter.",
    "optionExplanations": [
      "Keliru karena masa kehamilan 280 hari (bukan 180), ANC minimal 6×, dan MP-ASI dimulai usia 6 bulan (bukan 4 bulan).",
      "Tepat: seluruh angka 280+180+540 hari, standar ANC ≥6× dengan ≥2× USG, serta eskalasi tekstur MP-ASI 6–8 → 8–12 → 12–24 bulan presisi sesuai PPT TM 8.",
      "Keliru karena ASI eksklusif berlangsung 6 bulan (180 hari), bukan 360 hari, dan bubur encer hingga 24 bulan memicu defisit energi.",
      "Keliru karena rincian hari, frekuensi ANC, dan usia mulai MP-ASI seluruhnya menyimpang dari pedoman 1000 HPK.",
      "Keliru karena 0–6 bulan adalah periode ASI eksklusif (bukan MP-ASI dini) dan antropometri standar wajib dipantau rutin."
    ]
  },
  {
    "id": 2047,
    "tm": 8,
    "materiTag": "TM 8 · Gizi Masyarakat",
    "materiSub": "HOTS · Cut-off Hb Anemia, Dampak & Strategi MUDAH",
    "visual": {
      "diagram": "hl_blum_germas",
      "part": "anemia_mudah",
      "label": "Cut-off Hb Anemia & Strategi Konsumsi TTD MUDAH"
    },
    "text": "Hasil pemeriksaan Hb empat pasien di Puskesmas adalah: (1) Balita usia 3 tahun Hb 10,6 g/dL; (2) Ibu hamil trimester II Hb 10,8 g/dL; (3) Remaja putri usia 16 tahun Hb 11,5 g/dL; (4) Laki-laki dewasa usia 30 tahun Hb 12,4 g/dL. Selain itu, ibu hamil tersebut biasa minum TTD bersama teh manis hangat setelah makan. Kesimpulan status anemia dan koreksi sesuai akronim MUDAH adalah:",
    "options": [
      "Keempat pasien mengalami anemia sesuai cut-off masing-masing (<11, <11, <12, <13 g/dL); TTD wajib diminum dengan air putih/jus jeruk (vitamin C) dan menghindari teh/kopi/susu",
      "Hanya balita dan ibu hamil yang anemia; TTD boleh diminum bersama teh manis hangat",
      "Hanya laki-laki dewasa yang anemia; akronim H pada MUDAH berarti Harus minum susu hangat",
      "Remaja putri tidak anemia karena batas normal WUS adalah ≥10 g/dL; TTD cukup diminum saat pusing",
      "Keempat pasien normal karena batas anemia universal seluruh kelompok umur adalah <10 g/dL"
    ],
    "correct": 0,
    "explanation": "Cut-off anemia Hb: Balita & Ibu Hamil <11 g/dL (10,6 & 10,8 = anemia ✓); Anak sekolah & WUS/remaja putri <12 g/dL (11,5 = anemia ✓); Laki-laki dewasa <13 g/dL (12,4 = anemia ✓). Sesuai akronim MUDAH: M (Minum TTD teratur), U (Upayakan dengan air putih/jeruk), D (Dampingi sumber vitamin C), A (Asupan makanan kaya zat besi), H (Hindari teh, kopi, dan susu saat minum TTD karena tanin/kafein/kalsium menghambat absorpsi Fe).",
    "optionExplanations": [
      "Tepat: seluruh keempat ambang batas cut-off Hb terverifikasi anemia dan koreksi kebiasaan minum teh sesuai prinsip MUDAH.",
      "Keliru karena remaja putri (<12) dan laki-laki dewasa (<13) juga anemia, serta teh menghambat penyerapan zat besi.",
      "Keliru karena keempat pasien berada di bawah cut-off masing-masing, dan huruf H berarti Hindari teh/kopi/susu.",
      "Keliru karena cut-off WUS/remaja putri adalah <12 g/dL dan TTD pencegahan diminum teratur, bukan hanya saat pusing.",
      "Keliru karena cut-off Hb berbeda menurut usia, jenis kelamin, dan status kehamilan (11 / 12 / 13 g/dL)."
    ]
  },
  {
    "id": 2048,
    "tm": 8,
    "materiTag": "TM 8 · Gizi Masyarakat",
    "materiSub": "HOTS · Teori H.L. Blum (1974) & Paradigma Sehat",
    "visual": {
      "diagram": "hl_blum_germas",
      "part": "hl_blum",
      "label": "4 Determinan Derajat Kesehatan H.L. Blum (1974)"
    },
    "text": "Sebuah kota membangun dua RS mewah berteknologi canggih, tetapi prevalensi obesitas dan hipertensi warganya tetap melonjak karena tidak ada trotoar aman untuk berjalan kaki, lingkungan dipenuhi gerai minuman berpemanis (SSB) dan UPF murah, serta budaya sedentari tinggi. Ditinjau dari Teori H.L. Blum (1974) dan Paradigma Sehat, penjelasan paling tepat atas kegagalan tersebut adalah:",
    "options": [
      "H.L. Blum menyatakan faktor Pelayanan Kesehatan memiliki bobot 85% dibanding faktor perilaku",
      "Faktor genetik adalah penentu tunggal sehingga pembangunan RS maupun perubahan gaya hidup tidak berguna",
      "Paradigma Sehat mengharuskan seluruh anggaran dialihkan untuk memperbanyak tempat tidur ICU",
      "Derajat kesehatan terutama ditentukan oleh faktor Lingkungan dan Perilaku, bukan semata megahnya Pelayanan Kesehatan kuratif",
      "Obesitas dan hipertensi hanya dapat ditekan melalui tindakan bedah di RS Tipe A"
    ],
    "correct": 3,
    "explanation": "Menurut Teori H.L. Blum (1974), derajat kesehatan dipengaruhi 4 determinan dengan urutan pengaruh terbesar: Lingkungan, Perilaku, Pelayanan Kesehatan, dan Genetik/Keturunan. Paradigma Sehat memprioritaskan intervensi hulu (promotif-preventif pada lingkungan dan perilaku), bukan semata pelayanan kuratif di RS.",
    "optionExplanations": [
      "Keliru karena justru Lingkungan dan Perilaku memiliki kontribusi jauh lebih dominan daripada Pelayanan Kesehatan.",
      "Keliru karena genetik adalah determinan terkecil dan modifikasi lingkungan-perilaku terbukti efektif mencegah PTM.",
      "Keliru karena pemusatan anggaran di ICU mencerminkan Paradigma Sakit (kuratif), bukan Paradigma Sehat.",
      "Tepat: Lingkungan (obesogenic environment) dan Perilaku (sedentari & pola makan) merupakan dua determinan terbesar derajat kesehatan menurut H.L. Blum.",
      "Keliru karena pencegahan primer melalui pengaturan lingkungan pangan dan aktivitas fisik jauh lebih efektif di tingkat populasi."
    ]
  },
  {
    "id": 2049,
    "tm": 8,
    "materiTag": "TM 8 · Gizi Masyarakat",
    "materiSub": "HOTS · Obesitas SKI 2023, 4 Prinsip & 4 Kebijakan Pengendalian",
    "visual": {
      "diagram": "hl_blum_germas",
      "part": "obesitas",
      "label": "Data Obesitas SKI 2023, 4 Prinsip & Kebijakan Pengendalian"
    },
    "text": "Data SKI 2023 mencatat prevalensi kelebihan berat badan/obesitas anak 5–12 tahun sebesar 19,7%, remaja 13–15 tahun sebesar 16%, dan pada kelompok pekerjaan dewasa tertinggi ditemukan pada PNS/TNI/Polri/BUMN (32%) sedangkan terendah pada pelajar (12,9%). Paket kebijakan pemerintah dan 4 prinsip pengelolaan berat badan seimbang yang paling komprehensif dalam materi IKM adalah:",
    "options": [
      "Diet ekstrem tanpa karbohidrat dan melarang semua olahraga berat di sekolah",
      "Hanya membagikan obat pelangsing gratis di Posyandu Remaja tanpa regulasi pangan",
      "4 prinsip (pola makan, aktivitas fisik, manajemen emosi/stres, pola tidur) + 4 kebijakan (batasi iklan/akses UPF, batasi waktu gawai, penguatan GERMAS, cukai/pajak minuman berpemanis SSB)",
      "Mewajibkan seluruh pegawai PNS/BUMN menjalani operasi bariatrik massal",
      "Menghapus program sarapan bersama agar anak tidak mengonsumsi kalori pagi hari"
    ],
    "correct": 2,
    "explanation": "PPT TM 8 merinci pengendalian obesitas berbasis 4 prinsip perilaku sehat (pengaturan makan, aktivitas fisik, pengelolaan emosi/stres, dan kualitas tidur) serta 4 kebijakan struktural pemerintah (pengendalian UPF, pembatasan screen time/gawai, penguatan GERMAS, dan kebijakan cukai/pajak minuman berpemanis dalam kemasan/SSB).",
    "optionExplanations": [
      "Keliru karena diet ekstrem tidak berkelanjutan dan olahraga justru pilar penting keseimbangan energi.",
      "Keliru karena obat pelangsing bukan strategi kesehatan masyarakat primer dan tidak menyentuh lingkungan pangan.",
      "Tepat: memadukan keempat prinsip gaya hidup (makan, fisik, emosi/stres, tidur) dengan keempat kebijakan struktural pengendalian obesitas.",
      "Keliru karena operasi bariatrik adalah intervensi klinis sangat selektif, bukan kebijakan populasi.",
      "Keliru karena melewatkan sarapan justru memicu pola makan kompensasi tinggi kalori dan UPF di siang hari."
    ]
  },
  {
    "id": 2050,
    "tm": 8,
    "materiTag": "TM 8 · Gizi Masyarakat",
    "materiSub": "HOTS · 7 GERMAS, 10 PHBS Sekolah & 4 Pilar AKSI Bergizi",
    "visual": {
      "diagram": "hl_blum_germas",
      "part": "germas_phbs",
      "label": "7 Langkah GERMAS, 10 PHBS Sekolah & 4 Pilar AKSI Bergizi"
    },
    "text": "Sebuah SMP merancang program kesehatan rutin setiap hari Jumat pagi dengan rangkaian: (1) senam bersama 30 menit, (2) sarapan bergizi seimbang bersama dari bekal rumah, (3) edukasi gizi oleh tim Puskesmas, dan (4) minum TTD serentak bagi seluruh siswi; sekaligus memperketat kantin jajanan sehat, CTPS, PSN, serta bebas rokok. Rangkaian kegiatan hari Jumat tersebut merupakan implementasi utuh dari:",
    "options": [
      "Rujukan Horizontal antar-klinik pratama untuk pemeriksaan laboratorium",
      "Pelayanan kuratif spesialistik FKRTL Sekunder di lingkungan sekolah",
      "Program Penyelenggaraan Makanan RS sistem diborongkan penuh (outsourcing)",
      "Surveilens aktif penyakit potensial wabah Permenkes 1501/2010",
      "4 Pilar Gerakan AKSI Bergizi (1 hari/minggu) yang bersinergi dengan PHBS tatanan sekolah & GERMAS"
    ],
    "correct": 4,
    "explanation": "Empat rangkaian setiap minggu (senam bersama, sarapan bergizi, edukasi gizi, dan minum TTD serentak bagi remaja putri) adalah 4 Pilar Gerakan AKSI Bergizi di sekolah (dilaksanakan 1 hari/minggu), yang berjalan sinergis dengan 10 indikator PHBS sekolah (kantin sehat, CTPS, PSN, tidak merokok) dan 7 langkah GERMAS.",
    "optionExplanations": [
      "Keliru karena tidak ada transfer pasien atau spesimen antar-FKTP dalam skenario tersebut.",
      "Keliru karena ini merupakan program promotif-preventif berbasis sekolah, bukan layanan kuratif FKRTL.",
      "Keliru karena sarapan bekal siswa bukan penyelenggaraan makanan instalasi gizi rumah sakit.",
      "Keliru karena program ini menyasar pencegahan anemia & gizi remaja, bukan penyelidikan wabah akut.",
      "Tepat: keempat kegiatan persis mencakup 4 Pilar AKSI Bergizi ditambah indikator PHBS sekolah dan perilaku GERMAS."
    ]
  }
];
