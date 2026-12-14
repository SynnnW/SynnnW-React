// src/data/quiziz/kdk/kisiKisiTambahan.js
// 35 Soal Pelengkap Kisi-Kisi & Slide PDF Resmi KDK (KKA1101 — FKEP UNEJ)
// Menutup seluruh celah kisi-kisi UAS & materi PPT resmi TM 4, 5, 9, 10, 11, 13, dan 15:
//   - TM 4  (1 soal  · #431): Peran spesifik perawat Yankes Primer vs Sekunder vs Tersier
//   - TM 5  (4 soal  · #531–534): 9 Kompetensi Esensial, 6 Nilai Fundamental (+Caring), 3 Komponen Sosialisasi, Continuing Education
//   - TM 9  (2 soal  · #931–932): 6 Langkah Dilema Etik ANA 2020 (urut persis slide TM 9) & Ethics of Care Gilligan + Accountability
//   - TM 10 (11 soal · #1031–1041): Kewenangan Material/Formal, Kredensialing 3 th/Mitra Bestari/SPKK, Praktik Mandiri & Papan Nama,
//            Pelimpahan Program Pemerintah, Keadaan Keterbatasan Tertentu (3 wewenang & gugur), Pertolongan Pertama Darurat (4 tujuan & rujuk),
//            7 Legal Protections, The Incident Report, Sengketa Perdata (Litigasi right-based vs Non-Litigasi interest-based, PMH/Wanprestasi),
//            dan 4 Jenis Sanksi (Pidana, Perdata, Administratif, Etik)
//   - TM 11 (6 soal  · #1131–1136): Moral Distress, Moral Resilience, Prinsip Etik & Prinsip Advokasi, Komunikasi Advokasi,
//            Strategi Advokasi Tingkat Organisasi, dan 6 Karakteristik Perawat Advokat Efektif
//   - TM 13 (4 soal  · #1331–1334): 5 Jenis Kehilangan Slide 5, Abbreviated vs Unhealthy Grief Slide 8, 8 Faktor Berduka Slide 9 (Gender/Usia/Sebab),
//            dan Studi Kasus Slide 11 (Perempuan 58 th kehilangan suami 7 bulan)
//   - TM 15 (7 soal  · #1531–1537): 4 Konsep Kolaborasi Green & Johnson (2015), Domain Kompetensi IPEC v3 (2023), Strategi Komunikasi Call-out & Check-back,
//            4 Strategi Penerapan IPE-C (Institusional/Edukasi/Teknologi/Psikososial), Ronde di Sisi Tempat Tidur Pasien,
//            Peran 6 Profesi Kesehatan (termasuk Terapis Fisik-Okupasi & Psikolog), serta Tantangan & Mekanisme Pendukung IPE-IPC.
//
// Semua 35 soal disusun beropsi A–E seragam panjang rata (anti-tebak-panjang) & dibagikan ke Per-TM maupun Paket Pelengkap UAS.

export const soalTambahanPerTm = {
  // ── TM 4: Pelayanan Keperawatan dalam Sistem Yankes (1 soal: #431) ──
  4: [
    {
      id: 431,
      tm: 4,
      topic: 'Peran Spesifik Perawat di Pelayanan Kesehatan Primer vs Sekunder',
      question:
        'Seorang perawat Ners bertugas di Puskesmas (pelayanan kesehatan primer), sementara rekannya bekerja di bangsal penyakit dalam RSUD Tipe C (pelayanan kesehatan sekunder). Manakah perbandingan peran spesifik keduanya yang paling sesuai dengan materi TM 4 KDK?',
      options: [
        'Primer: promotor kesehatan, asuhan dasar, manajer kasus komunitas, & advokat warga; Sekunder: asuhan kompleks, kolaborator interdisipliner, edukator keluarga, & manajer kasus RS',
        'Primer: melakukan tindakan bedah minor spesialis & rawat ICU awal; Sekunder: menjalankan imunisasi posyandu balita & survei jamban rumah tangga di tingkat RT/RW',
        'Primer: hanya mengelola administrasi surat rujukan JKN tanpa memberi asuhan; Sekunder: hanya menjalankan instruksi dokter spesialis tanpa melakukan edukasi pulang pasien',
        'Primer: fokus pada terapi subspesialis onkologi serta transplantasi organ; Sekunder: fokus pada pencegahan primer masyarakat sehat tanpa layanan rawat inap pasien',
        'Primer: menggantikan kewenangan diagnosis dokter umum di klinik pratama; Sekunder: membawahi kebijakan rumah sakit rujukan nasional tipe A di tingkat provinsi',
      ],
      correctIndex: 0,
      explanation:
        'Slide TM 4 membedakan peran perawat di tingkat Primer (Puskesmas/Posyandu/Klinik Pratama: promotor/edukator, pemberi asuhan dasar, manajer kasus komunitas, advokat masyarakat) dan tingkat Sekunder (RS Tipe C/D dengan spesialis dasar & rawat inap: pemberi asuhan langsung kompleks, kolaborator interdisipliner, edukator pasien-keluarga, dan manajer kasus RS).',
    },
  ],

  // ── TM 5: Keperawatan sebagai Profesi (4 soal: #531–534) ──
  5: [
    {
      id: 531,
      tm: 5,
      topic: '9 Kompetensi Esensial Keperawatan sebagai Profesi (TM 5)',
      question:
        'Seorang perawat Ners di ruang rawat inap memanfaatkan sistem rekam medis elektronik untuk memantau tren tanda vital, menelaah jurnal terbaru guna menyusun SOP pencegahan jatuh, dan melibatkan keluarga dalam rencana perawatan. Berdasarkan 9 Kompetensi Esensial Keperawatan pada materi TM 5, tiga kompetensi yang tercermin berurutan adalah…',
      options: [
        'Informatika keperawatan, praktik berbasis bukti (EBP), & asuhan berpusat pasien',
        'Otonomi mutlak profesi, administrasi pembiayaan klaim, & kewenangan farmasi klinis',
        'Kompetensi delegatif medis, dokumentasi litigasi hukum, & pemasaran layanan RS',
        'Pengawasan struktural, kepatuhan perintah vertikal, & standarisasi alat medis',
        'Pendidikan vokasi dasar, pencatatan sensus harian, & penjadwalan jaga ruangan',
      ],
      correctIndex: 0,
      explanation:
        'Slide 12 TM 5 merinci 9 Kompetensi Esensial Keperawatan: (1) Asuhan berpusat pada pasien, (2) Kerja tim & kolaborasi interprofesional, (3) Praktik berbasis bukti (EBP), (4) Peningkatan kualitas layanan, (5) Informatika dalam keperawatan, (6) Keselamatan pasien, (7) Kepemimpinan & manajemen kasus, (8) Pemikiran kritis & penalaran klinis, serta (9) Edukasi kesehatan bagi pasien & keluarga.',
    },
    {
      id: 532,
      tm: 5,
      topic: '6 Nilai Fundamental Keperawatan sebagai Profesi (TM 5)',
      question:
        'Dalam kajian TM 5 tentang Keperawatan sebagai Profesi, terdapat 6 nilai fundamental yang menjadi jiwa praktik perawat, yaitu Altruisme, Otonomi, Martabat Manusia, Integritas, Keadilan, dan satu nilai khas inti keperawatan yang melengkapi kelima nilai esensial tersebut. Nilai keenam yang dimaksud serta contoh penerapannya adalah…',
      options: [
        'Caring — hadir empatik, peka kebutuhan holistik, & mendampingi pasien penuh kasih',
        'Kompetisi — mendorong perawat mengungguli rekan sejawat demi promosi jabatan cepat',
        'Paternalisme — menentukan pilihan terapi terbaik pasien tanpa meminta persetujuannya',
        'Kepatuhan buta — melaksanakan semua perintah lisan senior tanpa klarifikasi klinis',
        'Komersialisasi — mengutamakan tindakan berbiaya tinggi guna menaikkan pendapatan',
      ],
      correctIndex: 0,
      explanation:
        'Pada TM 5 Slide 11, 6 Nilai Fundamental Keperawatan sebagai Profesi mencakup Altruisme, Otonomi, Martabat Manusia, Integritas, Keadilan, dan Caring (kepedulian mendalam yang menjadi esensi praktik keperawatan).',
    },
    {
      id: 533,
      tm: 5,
      topic: '3 Komponen Sosialisasi Profesional Keperawatan (TM 5)',
      question:
        'Seorang mahasiswa keperawatan semester awal mulai membangun identitas profesionalnya melalui mata kuliah etika dan hukum, mengamati sikap sabar dosen serta perawat pembimbing klinik saat merawat pasien, lalu mempraktikkannya langsung di wahana rumah sakit. Tiga komponen sosialisasi profesional menurut materi TM 5 yang terlihat pada proses tersebut adalah…',
      options: [
        'Peran kurikulum, model peran (dosen & klinisi), & pengalaman praktik klinis',
        'Ujian kompetensi nasional, pengurusan izin praktik, & evaluasi beban kerja RS',
        'Pelatihan pemasaran RS, penguasaan alat medis, & pembagian insentif ruangan',
        'Sanksi administratif, sidang komite etik, & penyelesaian sengketa non-litigasi',
        'Kontrak kerja tetap, orientasi gaji pegawai, & audit keuangan fasilitas kesehatan',
      ],
      correctIndex: 0,
      explanation:
        'Slide 14 TM 5 menegaskan bahwa sosialisasi profesional membentuk identitas profesi sejak awal pendidikan melalui 3 komponen utama: (1) Peran kurikulum (pembelajaran etika & hukum), (2) Model peran (dosen dan perawat klinis sebagai teladan), serta (3) Pengalaman praktik klinis langsung.',
    },
    {
      id: 534,
      tm: 5,
      topic: 'Pembelajaran Berkelanjutan (Continuing Education) dalam Profesi Keperawatan',
      question:
        'Seorang perawat dengan pengalaman kerja 10 tahun merasa keterampilan klinisnya sudah cukup sehingga menolak mengikuti workshop teknologi ventilator baru, enggan membaca jurnal keperawatan, dan menghindari program mentorship dari rumah sakit serta PPNI. Prinsip profesi keperawatan pada TM 5 yang diabaikan perawat tersebut beserta dampaknya adalah…',
      options: [
        'Pembelajaran berkelanjutan — menghambat adaptasi teknologi & menurunkan mutu aman',
        'Sosialisasi awal mahasiswa — membatalkan gelar akademik profesi Ners yang dimiliki',
        'Kewenangan mandat medis — menghilangkan hak perawat memasang infus di bangsal',
        'Dimensi komersial profesi — mengurangi bonus tahunan seluruh unit keperawatan RS',
        'Otonomi administratif — menyebabkan surat tanda registrasi otomatis dicabut harian',
      ],
      correctIndex: 0,
      explanation:
        'Pembelajaran berkelanjutan (continuing education & professional development) melalui pendidikan formal, workshop, sertifikasi, konferensi, membaca jurnal, riset, dan mentorship (dengan dukungan PPNI & RS) adalah kunci adaptasi perawat terhadap perubahan sistem kesehatan, bukti ilmiah, dan teknologi demi menjaga mutu dan keselamatan pasien.',
    },
  ],

  // ── TM 9: Konsep Moral & Etika (2 soal: #931–932) ──
  9: [
    {
      id: 931,
      tm: 9,
      topic: '6 Tahapan Penyelesaian Dilema Etik (ANA, 2020) — Urutan Slide TM 9',
      question:
        'Saat menghadapi dilema etik terkait permintaan keluarga untuk merahasiakan prognosis buruk dari pasien sadar, perawat menerapkan 6 tahapan penyelesaian dilema etik menurut ANA (2020) sesuai materi TM 9. Urutan enam langkah yang paling tepat adalah…',
      options: [
        'Identifikasi masalah → Kumpulkan fakta → Analisis nilai → Pertimbangkan alternatif → Ambil keputusan → Evaluasi hasil',
        'Kumpulkan fakta → Ambil keputusan cepat → Identifikasi masalah → Analisis nilai → Evaluasi hasil → Pertimbangkan alternatif',
        'Analisis nilai → Identifikasi masalah → Pertimbangkan alternatif → Kumpulkan fakta → Evaluasi hasil → Ambil keputusan',
        'Identifikasi masalah → Pertimbangkan alternatif → Ambil keputusan → Kumpulkan fakta → Analisis nilai → Evaluasi hasil',
        'Kumpulkan fakta → Pertimbangkan alternatif → Identifikasi masalah → Ambil keputusan → Analisis nilai → Evaluasi hasil',
      ],
      correctIndex: 0,
      explanation:
        'Slide 23 TM 9 merinci 6 langkah penyelesaian dilema etik ANA (2020) secara berurutan: (1) Identifikasi masalah, (2) Kumpulkan fakta, (3) Analisis nilai, (4) Pertimbangkan alternatif, (5) Ambil keputusan, dan (6) Evaluasi hasil.',
    },
    {
      id: 932,
      tm: 9,
      topic: '8 Prinsip Etik (Accountability & Nonmaleficence) vs Ethics of Care (Gilligan)',
      question:
        'Seorang perawat menyadari bahwa ia terlambat mengecek kadar kalium pasien sebelum pemberian obat diuretik. Ia segera menahan obat agar tidak memperburuk hipokalemia pasien, melaporkannya jujur kepada dokter jaga, dan siap mempertanggungjawabkan kelalaiannya sesuai standar profesi. Pasangan dua prinsip etik (dari 8 prinsip etik TM 9) yang dijalankan berurutan adalah…',
      options: [
        'Nonmaleficence (cegah bahaya) & Accountability (tanggung gugat tindakan)',
        'Confidentiality (jaga rahasia) & Justice (pembagian sumber daya merata)',
        'Autonomy (hak pilih pasien) & Fidelity (menepati janji jadwal kunjungan)',
        'Veracity (berkata jujur) & Paternalisme (menentukan terapi sepihak)',
        'Beneficence (tindakan aktif) & Altruisme (mengabaikan standar prosedur)',
      ],
      correctIndex: 0,
      explanation:
        'Menahan obat untuk mencegah bahaya hipokalemia mencerminkan Nonmaleficence (tidak merugikan/mencegah cedera), sedangkan kesediaan mengakui dan mempertanggungjawabkan tindakan profesional secara terbuka mencerminkan Accountability (akuntabilitas/tanggung gugat) dalam 8 prinsip etik keperawatan TM 9.',
    },
  ],

  // ── TM 10: Aspek Legal dan Hukum dalam Keperawatan (11 soal: #1031–1041) ──
  10: [
    {
      id: 1031,
      tm: 10,
      topic: 'Kewenangan Material (SERKOM + STR) vs Kewenangan Formal (SIK / SIPP)',
      question:
        'Dalam kajian legalitas kewenangan perawat pada materi TM 10, seorang lulusan Ners yang sudah lulus uji kompetensi (memiliki SERKOM) dan mengantongi STR aktif tetapi belum mengurus SIPP di Dinas Kesehatan setempat sebenarnya baru memenuhi…',
      options: [
        'Kewenangan material saja; belum memiliki kewenangan formal untuk berpraktik sah',
        'Kewenangan formal penuh; sudah boleh membuka praktik mandiri tanpa izin lokal',
        'Kewenangan delegatif otomatis; boleh melakukan tindakan medis tanpa surat tertulis',
        'Kewenangan kredensialing RS; sudah otomatis memperoleh SPKK dari Mitra Bestari',
        'Kewenangan darurat permanen; boleh meresepkan obat keras di wilayah perkotaan',
      ],
      correctIndex: 0,
      explanation:
        'Slide TM 10 membedakan Kewenangan Material (pengakuan kompetensi keilmuan melalui SERKOM dan STR) dengan Kewenangan Formal (izin operasional nyata melalui SIK di instansi atau SIPP untuk praktik mandiri/kelompok). Tanpa SIPP, kewenangan formal belum terpenuhi sehingga perawat belum sah berpraktik.',
    },
    {
      id: 1032,
      tm: 10,
      topic: 'Alur Kredensialing Periodik (3 Tahun), Mitra Bestari, & SPKK',
      question:
        'Setelah mengantongi STR dan SIPP lalu bekerja di rumah sakit, seorang perawat wajib menjalani evaluasi ulang kewenangan klinis secara berkala agar rincian tindakan yang boleh dilakukannya tetap sah dan mutakhir. Berdasarkan alur legalitas TM 10, mekanisme evaluasi tersebut, penilainya, jangka waktunya, dan dokumen hasilnya adalah…',
      options: [
        'Kredensialing oleh Mitra Bestari setiap 3 tahun yang menghasilkan SPKK',
        'Uji kompetensi ulang oleh kampus setiap 1 tahun yang menghasilkan SERKOM',
        'Mediasi hukum oleh pengadilan setiap 5 tahun yang menghasilkan akta damai',
        'Audit keuangan oleh BPJS setiap 2 tahun yang menghasilkan nomor registrasi',
        'Pelatihan darurat oleh Puskesmas setiap 6 bulan yang menghasilkan lisensi obat',
      ],
      correctIndex: 0,
      explanation:
        'Sesuai alur legalitas di Slide TM 10 (PMK 49/2013 & UU Kesehatan): Kuliah → Ukom/SERKOM → Sumpah Ners → STR → SIPP → Kredensialing/Rekredensialing periodik setiap 3 tahun oleh Mitra Bestari di Komite Keperawatan RS → terbit Surat Penugasan Kerja Klinis (SPKK) beserta Rincian Kewenangan Klinis.',
    },
    {
      id: 1033,
      tm: 10,
      topic: 'Syarat Praktik Keperawatan Mandiri & Kewajiban Papan Nama',
      question:
        'Seorang perawat vokasi (D3 Keperawatan) yang memiliki STR dan pengalaman kerja 6 tahun berencana membuka klinik praktik keperawatan mandiri di rumahnya tanpa bekerja sama dengan fasilitas kesehatan lain. Berdasarkan ketentuan legalitas pada materi TM 10, analisis yang paling tepat adalah…',
      options: [
        'Belum memenuhi syarat karena praktik mandiri minimal berpendidikan Profesi Ners serta wajib SIPP dan papan nama',
        'Sudah memenuhi syarat penuh asalkan ia memasang papan nama di depan rumah dan memiliki surat rekomendasi RT',
        'Diperbolehkan selama ia hanya menerima pasien luka ringan dan tidak memasang papan nama agar tidak terdeteksi',
        'Sah secara hukum selama ia telah mengikuti seminar keperawatan nasional dan memiliki sertifikat pelatihan',
        'Diperbolehkan otomatis di bawah UU Kesehatan asalkan ia memiliki kartu keanggotaan organisasi profesi aktif',
      ],
      correctIndex: 0,
      explanation:
        'Pada materi TM 10 ditegaskan bahwa praktik keperawatan mandiri hanya dapat dilakukan oleh perawat berpendidikan minimal Profesi Ners yang memiliki STR dan SIPP praktik mandiri, serta wajib memasang papan nama praktik sesuai peraturan perundang-undangan.',
    },
    {
      id: 1034,
      tm: 10,
      topic: 'Pelimpahan Wewenang: Delegatif, Mandat, & Program Pemerintah',
      question:
        'Selain pelimpahan wewenang secara delegatif (tanggung jawab berpindah ke perawat profesi/vokasi terlatih) dan mandat (di bawah pengawasan dokter pemberi mandat), materi TM 10 juga mencantumkan bentuk penugasan khusus dari pemerintah seperti pemberian imunisasi massal polio nasional oleh perawat Puskesmas. Bentuk kewenangan tersebut termasuk…',
      options: [
        'Pelimpahan wewenang dalam rangka pelaksanaan program pemerintah',
        'Kewenangan mandiri mutlak tanpa memerlukan dasar regulasi tertulis',
        'Pelimpahan lisan informal yang cukup disetujui oleh kepala ruangan',
        'Kewenangan darurat penyelamatan nyawa pada kondisi henti jantung',
        'Praktik keperawatan komplementer berbasis terapi tradisional daerah',
      ],
      correctIndex: 0,
      explanation:
        'Slide TM 10 membagi pelimpahan wewenang menjadi pelimpahan dari tenaga medis (delegatif & mandat, keduanya wajib tertulis dan sesuai kompetensi) serta pelimpahan wewenang untuk melaksanakan tugas dalam program pemerintah (misalnya program imunisasi atau penanggulangan wabah) sesuai ketentuan peraturan.',
    },
    {
      id: 1035,
      tm: 10,
      topic: 'Kewenangan dalam Keadaan Keterbatasan Tertentu (Syarat & 3 Wewenang)',
      question:
        'Seorang perawat Ners ditugaskan di daerah kepulauan terpencil yang sama sekali tidak memiliki dokter maupun apoteker. Ia telah lulus pelatihan dan orientasi resmi dari Kepala Dinas Kesehatan Kabupaten. Tiga kewenangan sah yang dapat dijalankannya dalam keadaan keterbatasan tertentu menurut TM 10 adalah…',
      options: [
        'Pengobatan penyakit umum, merujuk sesuai sistem rujukan, & pelayanan kefarmasian terbatas',
        'Operasi bedah sesar darurat, penetapan visum forensik, & peracikan obat narkotika bebas',
        'Penerbitan surat kematian hukum, tindakan anestesi umum, & penjualan obat keras mandiri',
        'Diagnosis radiologi kompleks, kemoterapi intravena, & pengadaan alat bedah tanpa izin',
        'Pemberian antibiotik bebas tanpa pedoman, penolakan rujukan, & penentuan tarif RSUD',
      ],
      correctIndex: 0,
      explanation:
        'Slide 23–24 TM 10 menetapkan bahwa dalam keadaan keterbatasan tertentu (tidak ada tenaga medis/kefarmasian di suatu wilayah) dan perawat telah lulus orientasi/pelatihan Kadinkes Kab/Kota, perawat berwenang: (1) melakukan pengobatan penyakit umum, (2) merujuk pasien sesuai sistem rujukan, dan (3) melakukan pelayanan kefarmasian secara terbatas.',
    },
    {
      id: 1036,
      tm: 10,
      topic: 'Batas Berakhirnya Kewenangan Keadaan Keterbatasan Tertentu',
      question:
        'Setelah dua tahun menjalankan kewenangan keadaan keterbatasan tertentu di sebuah Puskesmas pembantu terpencil, Kementerian Kesehatan akhirnya menempatkan seorang dokter umum dan apoteker tetap di Puskesmas tersebut. Status hukum kewenangan pengobatan penyakit umum dan kefarmasian terbatas milik perawat tersebut menjadi…',
      options: [
        'Otomatis gugur/berakhir karena tenaga medis dan kefarmasian telah tersedia di wilayah itu',
        'Tetap berlaku seumur hidup karena sertifikat orientasi Kadinkes sudah pernah diterbitkan',
        'Berubah otomatis menjadi kewenangan mandiri penuh yang setara dengan izin praktik dokter',
        'Berlanjut selama lima tahun ke depan sampai masa berlaku SIPP perawat tersebut selesai',
        'Diperluas menjadi kewenangan membuka apotek pribadi di sebelah gedung Puskesmas desa',
      ],
      correctIndex: 0,
      explanation:
        'Kewenangan dalam keadaan keterbatasan tertentu bersifat sementara dan bersyarat: begitu di wilayah tersebut sudah tersedia tenaga medis dan/atau tenaga kefarmasian, kewenangan khusus tersebut otomatis gugur dan perawat kembali menjalankan kewenangan keperawatan normal (atau pelimpahan tertulis bila diperlukan).',
    },
    {
      id: 1037,
      tm: 10,
      topic: 'Pertolongan Pertama dalam Keadaan Darurat (4 Tujuan & Kewajiban Rujuk)',
      question:
        'Di sebuah pos kesehatan desa tanpa dokter, seorang petani datang dengan perdarahan hebat akibat luka bacok dan tanda syok hipovolemik. Perawat segera menghentikan perdarahan, memasang infus cairan kristaloid, dan memberi analgesik sesuai evaluasi keilmuannya. Menurut materi TM 10, empat tujuan sah pertolongan pertama keadaan darurat beserta kewajiban lanjutan perawat adalah…',
      options: [
        'Selamatkan nyawa, cegah kecacatan, kurangi nyeri, & stabilkan kondisi — lalu wajib merujuk pasien',
        'Sembuhkan luka tuntas di tempat, hemat biaya keluarga, & pulangkan pasien tanpa perlu rujukan',
        'Tunggu surat pelimpahan tertulis dokter dahulu agar perawat bebas dari tanggung jawab hukum',
        'Berikan terapi obat lengkap selama tujuh hari di pos desa sebelum menghubungi fasilitas rujukan',
        'Catat kronologi kecelakaan saja tanpa melakukan intervensi klinis karena tidak ada dokter jaga',
      ],
      correctIndex: 0,
      explanation:
        'Slide 25–26 TM 10 menegaskan bahwa dalam keadaan darurat, perawat dapat melakukan tindakan medis dan pemberian obat sesuai kompetensinya untuk 4 tujuan: (1) penyelamatan nyawa, (2) mencegah kecacatan lebih lanjut, (3) mengurangi rasa sakit, dan (4) menstabilkan kondisi klien — dan setelah dilakukan pertolongan pertama, perawat WAJIB merujuk pasien ke fasilitas pelayanan kesehatan yang lebih mampu.',
    },
    {
      id: 1038,
      tm: 10,
      topic: '7 Bentuk Perlindungan Hukum (Legal Protections) Perawat',
      question:
        'Dalam kajian perlindungan hukum keperawatan pada materi TM 10 (*Legal Protections*), selain bekerja sesuai Undang-Undang Kesehatan/PMK/SAK PPNI, menjalankan informed consent, memberi asuhan kompeten, dan mendokumentasikan secara akurat, instrumen perlindungan hukum tambahan yang secara spesifik melindungi perawat dari risiko klaim finansial ganti rugi serta pencatatan kejadian tak diharapkan adalah…',
      options: [
        'Professional Liability Insurance (asuransi profesi) & The Incident Report',
        'Surat pernyataan bebas tuntutan lisan & penghapusan catatan shift malam',
        'Kartu BPJS Ketenagakerjaan pribadi & perjanjian rahasia dengan keluarga',
        'Surat izin praktik sementara & pembatasan komunikasi dengan tim medis',
        'Papan nama praktik mandiri & pengalihan tanggung jawab penuh ke mahasiswa',
      ],
      correctIndex: 0,
      explanation:
        'Slide 27–31 TM 10 merinci 7 Legal Protections bagi perawat: (1) Act/UU Kesehatan/PMK/SAK PPNI, (2) Professional Liability Insurance, (3) Informed Consent, (4) Carrying Out a Physician’s Orders secara aman, (5) Providing Competent Nursing Care, (6) Documentation akurat, dan (7) The Incident Report.',
    },
    {
      id: 1039,
      tm: 10,
      topic: 'Fungsi & Aturan Penulisan The Incident Report (Laporan Insiden)',
      question:
        'Seorang pasien lansia terpeleset di kamar mandi bangsal namun tidak mengalami fraktur setelah diperiksa dokter. Perawat segera mengisi *Incident Report* (laporan insiden). Pernyataan yang PALING TEPAT mengenai kedudukan hukum dan tata cara pengisian *Incident Report* menurut prinsip perlindungan hukum TM 10 adalah…',
      options: [
        'Dokumen internal manajemen risiko RS yang ditulis faktual objektif & tidak dilampirkan di rekam medis pasien',
        'Bagian resmi rekam medis pasien yang harus ditempel di halaman depan dan dicatat bunyinya di CPPT',
        'Sarana mencari siapa perawat yang paling bersalah untuk langsung dijatuhi sanksi pemecatan oleh direktur',
        'Laporan berisi asumsi penyebab jatuh dari rumor ruangan yang diserahkan langsung kepada kuasa hukum pasien',
        'Formulir opsional yang hanya diisi bila pasien mengalami kematian atau mengajukan gugatan ke pengadilan',
      ],
      correctIndex: 0,
      explanation:
        'The Incident Report adalah dokumen internal manajemen risiko dan keselamatan pasien rumah sakit untuk analisis perbaikan sistem. Laporan harus ditulis objektif, faktual, bebas opini menyalahkan, TIDAK dilampirkan dalam rekam medis pasien, dan di rekam medis cukup dicatat fakta klinis kondisi serta tindakan pada pasien tanpa menulis "incident report telah dibuat".',
    },
    {
      id: 1040,
      tm: 10,
      topic: 'Penyelesaian Sengketa Hukum Perdata: Litigasi (Right-Based) vs Non-Litigasi (Interest-Based)',
      question:
        'Keluarga pasien menuntut ganti rugi finansial karena tindakan invasif dilakukan tanpa *informed consent* (Perbuatan Melanggar Hukum). Jika sengketa perdata ini diselesaikan di Pengadilan Negeri dibandingkan melalui jalur damai di luar pengadilan (ADR/mediasi), perbedaan fundamental kedua jalur menurut materi TM 10 adalah…',
      options: [
        'Litigasi bersifat right-based (pembuktian oleh penggugat, putusan menang-kalah); Non-Litigasi bersifat interest-based (win-win solution)',
        'Litigasi ditangani polisi dan jaksa penuntut umum; Non-Litigasi wajib menghasilkan hukuman penjara bagi perawat',
        'Litigasi tidak memerlukan saksi atau bukti dokumen; Non-Litigasi dilarang digunakan pada sengketa hukum perdata',
        'Litigasi selalu berfokus pada perdamaian tanpa hakim; Non-Litigasi selalu memaksa pencabutan STR oleh pengadilan',
        'Litigasi hanya berlaku untuk kasus wanprestasi; Non-Litigasi hanya berlaku untuk tindak pidana kelalaian berat',
      ],
      correctIndex: 0,
      explanation:
        'Slide 32–38 TM 10 menjelaskan bahwa sengketa perdata (berdasar Kelalaian, Perbuatan Melanggar Hukum/tanpa consent, atau Wanprestasi) dapat diselesaikan lewat: (1) Litigasi di Pengadilan Negeri — beban pembuktian di penggugat, bukti saksi/dokumen/ahli, berbasis hak (*right-based*), atau (2) Non-Litigasi/ADR — penyelesaian damai berbasis kepentingan (*interest-based / win-win*). Sebaliknya, perkara pidana hanya lewat jalur litigasi (Polisi → JPU → Pengadilan).',
    },
    {
      id: 1041,
      tm: 10,
      topic: '4 Jenis Sanksi dalam Praktik Keperawatan (Pidana, Perdata, Administratif, Etik)',
      question:
        'Perhatikan empat pelanggaran praktik keperawatan berikut: (1) berpraktik tanpa STR dan SIPP aktif, (2) mengunggah data privasi pasien ke media sosial, (3) kelalaian fatal pemberian obat yang menyebabkan pasien meninggal dunia, dan (4) kesalahan administrasi layanan yang menimbulkan kerugian finansial pasien. Pasangan jenis sanksi yang tepat secara berurutan menurut materi TM 10 adalah…',
      options: [
        'Administratif — Etik — Pidana — Perdata',
        'Pidana — Administratif — Perdata — Etik',
        'Etik — Perdata — Administratif — Pidana',
        'Perdata — Pidana — Etik — Administratif',
        'Administratif — Pidana — Etik — Perdata',
      ],
      correctIndex: 0,
      explanation:
        'Slide 39–40 TM 10 merinci 4 jenis sanksi: (1) Administratif (UU Kesehatan: teguran/pembekuan/pencabutan izin, mis. praktik tanpa STR/SIPP), (2) Etik (Kode Etik PPNI: teguran/pembinaan/pencabutan keanggotaan, mis. melanggar privasi pasien), (3) Pidana (KUHP/UU Kesehatan: penjara/denda, mis. kelalaian berat sebabkan kematian), dan (4) Perdata (KUHPerdata: ganti rugi finansial).',
    },
  ],

  // ── TM 11: Advokasi dalam Keperawatan (6 soal: #1131–1136) ──
  11: [
    {
      id: 1131,
      tm: 11,
      topic: 'Konsep Moral Distress dalam Advokasi Keperawatan',
      question:
        'Seorang perawat ICU mengetahui secara jelas bahwa pasien terminal dengan nyeri berat seharusnya segera mendapat terapi paliatif dan pengendalian nyeri optimal sesuai haknya. Namun karena kebijakan birokrasi ruangan yang kaku dan penolakan sepihak dokter senior, perawat tidak dapat melaksanakannya sehingga mengalami tekanan batin berat dan kelelahan emosional. Kondisi yang dialami perawat tersebut paling tepat disebut…',
      options: [
        'Moral distress — tahu tindakan etis yang benar tetapi terhambat kendala eksternal',
        'Dilema etik murni — bingung memilih di antara dua opsi yang sama-sama benar',
        'Paternalisme klinis — mengambil alih keputusan pasien demi kenyamanan staf medis',
        'Burnout teknis — kelelahan fisik semata akibat kelebihan jam lembur akhir pekan',
        'Kelalaian perdata — kegagalan memenuhi kewajiban hukum yang memicu gugatan RS',
      ],
      correctIndex: 0,
      explanation:
        'Moral distress (distres moral) terjadi ketika perawat mengetahui tindakan yang benar secara etis untuk membela pasien, tetapi terhalang oleh hambatan institusional, hierarki kuasa, kebijakan, atau keterbatasan sumber daya sehingga tidak mampu bertindak sesuai nurani moralnya. Ini berbeda dari dilema etik (di mana pilihan benar sendiri masih belum pasti).',
    },
    {
      id: 1132,
      tm: 11,
      topic: 'Konsep & Strategi Membangun Moral Resilience Perawat',
      question:
        'Setelah menghadapi serangkaian konflik etis terkait keterbatasan ruang ICU dan tekanan keluarga pasien, seorang perawat tidak menyerah pada sinisme. Ia melakukan refleksi etis terstruktur, mengikuti sesi *debriefing* dukungan sejawat, berkonsultasi dengan komite etik rumah sakit, dan tetap teguh memperjuangkan keselamatan pasien. Kapasitas yang ditunjukkan perawat tersebut adalah…',
      options: [
        'Moral resilience — kemampuan menjaga & memulihkan integritas moral saat hadapi tekanan etis',
        'Moral disengagement — sikap menjauhkan emosi dengan mengabaikan penderitaan pasien',
        'Kepatuhan hierarkis — menerima seluruh kebijakan tidak aman demi menghindari konflik kerja',
        'Advokasi pasif — menunda pembelaan hak pasien sampai seluruh hambatan hilang sendiri',
        'Otonomi absolut — memutus komunikasi dengan komite etik dan tim medis lintas profesi',
      ],
      correctIndex: 0,
      explanation:
        'Moral resilience (resiliensi moral) adalah kapasitas perawat untuk mempertahankan, memulihkan, atau memperkuat integritas moral saat berhadapan dengan moral distress dan kompleksitas etis—dibangun lewat kesadaran diri, refleksi etis, keberanian moral, dukungan sejawat, konsultasi etik, dan perawatan diri.',
    },
    {
      id: 1133,
      tm: 11,
      topic: 'Prinsip Advokasi & Prinsip Etik Advokasi Keperawatan',
      question:
        'Seorang perawat mendampingi pasien HIV yang cemas status penyakitnya bocor ke rekan kerja jika ia mengajukan surat izin rawat inap. Perawat menjaga ketat data diagnosis pasien, memastikan pasien mendapat informasi terapi lengkap agar dapat memutuskan sendiri, serta mencatat setiap langkah pendampingannya secara dapat dipertanggungjawabkan. Tiga prinsip utama advokasi (TM 11) yang selaras dengan prinsip bioetik pada kasus ini adalah…',
      options: [
        'Kerahasiaan, tanggung jawab, & akuntabilitas (selaras Confidentiality & Autonomy)',
        'Otoritas sepihak, efisiensi biaya, & loyalitas atasan (selaras Paternalisme)',
        'Kerahasiaan mutlak, penolakan kolaborasi, & penghindaran risiko hukum RS',
        'Kepatuhan administratif, pembatasan informasi, & pengambilan alih hak wali',
        'Netralitas pasif, pelaporan publik terbuka, & penyerahan penuh ke keluarga',
      ],
      correctIndex: 0,
      explanation:
        'Materi TM 11 menegaskan bahwa advokasi keperawatan bertumpu pada prinsip utama tanggung jawab, akuntabilitas, dan kerahasiaan, yang berjalan beriringan dengan prinsip etik keperawatan (Autonomy, Beneficence, Nonmaleficence, Justice, Veracity, Fidelity, dan Confidentiality).',
    },
    {
      id: 1134,
      tm: 11,
      topic: 'Komunikasi Advokasi: Asertif, Negosiasi, & Pemberdayaan Keputusan',
      question:
        'Seorang pasien pascaoperasi mengeluh nyeri skala 7/10, namun residen jaga menjawab singkat bahwa dosis analgesik standar sudah cukup tanpa memeriksa pasien. Bentuk **komunikasi advokasi** yang paling profesional dan efektif dilakukan perawat adalah…',
      options: [
        'Menyampaikan data objektif nyeri & dampak klinis secara asertif, lalu menegosiasikan evaluasi ulang terapi bersama dokter',
        'Membentak residen di depan keluarga pasien agar pasien melihat bahwa perawat berani melawan ketidakadilan tim medis',
        'Diam saja mengikuti keputusan residen demi menjaga suasana ruangan tetap tenang dan menghindari ketegangan antarprofesi',
        'Menambah dosis analgesik narkotik secara diam-diam tanpa resep dokter agar nyeri pasien segera turun sebelum shift berakhir',
        'Menyarankan keluarga pasien menulis keluhan viral di media sosial supaya pihak manajemen rumah sakit segera bertindak',
      ],
      correctIndex: 0,
      explanation:
        'Komunikasi advokasi mengandalkan komunikasi asertif (tegas, jelas, hormat, berbasis data klinis), kemampuan negosiasi lintas disiplin, dan penyampaian informasi netral yang memampukan pasien—bukan sikap agresif konfrontatif ataupun pasif membiarkan hak pasien terabaikan.',
    },
    {
      id: 1135,
      tm: 11,
      topic: 'Strategi Advokasi Tingkat Organisasi (7 Strategi TM 11)',
      question:
        'Selama tiga bulan terakhir, insiden salah identifikasi pasien di poliklinik meningkat akibat antrean terlalu padat dan tidak adanya gelang identitas pada pasien tindakan rawat jalan. Jika perawat ingin menjalankan **strategi advokasi tingkat organisasi** sesuai Slide 10 TM 11, langkah yang paling tepat adalah…',
      options: [
        'Mengusulkan proyek quality improvement, revisi SOP identifikasi, & keterlibatan kebijakan mutu RS bersama tim interprofesional',
        'Meminta setiap perawat poliklinik menghafal wajah pasien lama tanpa mengusulkan perubahan sistem manajemen RS',
        'Menyalahkan petugas pendaftaran di grup pesan pribadi tanpa mengangkat data insiden ke komite keselamatan pasien',
        'Fokus mendampingi satu pasien saja setiap hari dan mengabaikan pola insiden berulang pada ratusan pasien lainnya',
        'Mengurangi waktu edukasi pasien secara sepihak agar antrean cepat selesai tanpa melaporkan beban kerja ke pimpinan',
      ],
      correctIndex: 0,
      explanation:
        'Slide 10 TM 11 memuat 7 strategi advokasi yang kuat di tingkat organisasi: (1) keterlibatan dalam kebijakan publik/RS, (2) penerapan quality improvement, (3) kepemimpinan & pengembangan profesional, (4) pelayanan berpusat pada pasien, (5) kolaborasi interprofesional, (6) dukungan sejawat & kesejahteraan kerja, serta (7) pendidikan & pembelajaran berkelanjutan.',
    },
    {
      id: 1136,
      tm: 11,
      topic: '6 Karakteristik Perawat Advokat Efektif (Slide 11 TM 11)',
      question:
        'Slide 11 materi TM 11 merangkum enam karakteristik utama seorang perawat advokat yang efektif di lapangan. Manakah kelompok enam karakteristik yang paling akurat sesuai materi tersebut?',
      options: [
        'Empati & kepedulian, ketegasan & ketekunan, tanggung jawab etis-moral, komunikasi efektif, kompetensi profesional, & sikap kolaboratif',
        'Empati emosional, sikap dominan tunggal, kepatuhan tanpa syarat, kecepatan administrasi, senioritas lama, & kerja individual',
        'Simpati berlebihan, keberanian konfrontatif, penolakan aturan RS, hafalan hukum pidana, retorika debat, & sikap protektif',
        'Ketenangan pasif, efisiensi biaya klaim, loyalitas hierarki penuh, kemampuan negosiasi tarif, wibawa jabatan, & jarak emosional',
        'Kompetensi medis independen, otoritas peresepan, komunikasi satu arah, ketegasan sepihak, kendali penuh keluarga, & sikap kritis',
      ],
      correctIndex: 0,
      explanation:
        'Slide 11 TM 11 secara eksplisit menyebutkan 6 karakteristik perawat advokat efektif: (1) Empati dan kepedulian, (2) Ketegasan dan ketekunan, (3) Tanggung jawab etis dan moral, (4) Komunikasi efektif, (5) Pengetahuan dan kompetensi profesional, serta (6) Sikap kolaboratif dan mendukung.',
    },
  ],

  // ── TM 13: Konsep Kehilangan dan Berduka (4 soal: #1331–1334) ──
  13: [
    {
      id: 1331,
      tm: 13,
      topic: '5 Jenis Kehilangan sesuai Slide 5 TM 13',
      question:
        'Dalam kajian TM 13 Slide 5, kehilangan dikelompokkan menjadi lima jenis: harta benda/barang, lingkungan yang dikenal, orang terkasih, aspek diri, dan nyawa. Seorang lansia yang harus pindah dari rumah kampung halamannya ke panti wreda sekaligus mengalami amputasi tungkai bawah akibat diabetes mengalami kombinasi jenis kehilangan…',
      options: [
        'Kehilangan lingkungan yang dikenal & kehilangan aspek diri',
        'Kehilangan harta benda komersial & kehilangan nyawa aktual',
        'Kehilangan orang terkasih & kehilangan dukungan finansial saja',
        'Kehilangan status administratif & kehilangan hak hukum perdata',
        'Kehilangan sementara tanpa dampak psikososial pada identitas diri',
      ],
      correctIndex: 0,
      explanation:
        'Pindah dari rumah yang akrab menimbulkan kehilangan lingkungan yang dikenal, sedangkan amputasi bagian tubuh (seperti halnya kehilangan fungsi tubuh atau pekerjaan) termasuk kehilangan aspek diri sesuai 5 jenis kehilangan di Slide 5 TM 13.',
    },
    {
      id: 1332,
      tm: 13,
      topic: '4 Jenis Respons Berduka Slide 8 TM 13 (Abbreviated vs Unhealthy Grief)',
      question:
        'Slide 8 TM 13 mengklasifikasikan empat jenis respons berduka: *abbreviated grief*, *anticipatory grief*, *disenfranchised grief*, dan *unhealthy grief*. Seorang pasien yang sempat berduka sebelum orang tuanya meninggal (karena sakit kronis bertahun-tahun) lalu hanya merasakan masa duka sangat singkat dan segera kembali berfungsi sehat setelah pemakaman menunjukkan contoh…',
      options: [
        'Abbreviated grief (berduka singkat yang tetap bersifat wajar/adaptif)',
        'Unhealthy grief (berduka patologis yang memerlukan terapi intensif segera)',
        'Disenfranchised grief (berduka terdiskoneksi akibat penolakan norma sosial)',
        'Delayed grief maladaptif (penundaan emosi berbahaya yang memicu depresi berat)',
        'Chronic bereavement disorder (gangguan duka menetap lebih dari satu tahun)',
      ],
      correctIndex: 0,
      explanation:
        'Abbreviated grief (berduka singkat) adalah respons duka yang tulus tetapi berlangsung singkat—sering terjadi bila proses berduka telah banyak dilalui sebelumnya (mis. anticipatory grief) atau objek yang hilang segera tergantikan secara sehat. Ini berbeda dari unhealthy grief (berduka tidak sehat/patologis/maladaptif).',
    },
    {
      id: 1333,
      tm: 13,
      topic: '8 Faktor yang Memengaruhi Proses Berduka (Gender, Usia, & Penyebab Kematian)',
      question:
        'Berdasarkan 8 faktor yang memengaruhi proses berduka pada Slide 9 TM 13 (usia, makna kehilangan, budaya, spiritual, gender, status sosial ekonomi, sistem pendukung, dan penyebab kematian), manakah analisis klinis yang PALING TEPAT terhadap variasi respons pasien?',
      options: [
        'Anak kecil cenderung menunjukkan regresi perilaku, laki-laki sering menekan emosi karena norma gender, & kematian yang semestinya bisa dicegah lebih sulit diterima',
        'Perempuan selalu mengalami berduka lebih singkat dibanding laki-laki, sedangkan usia anak-anak sudah memahami kematian secara permanen sejak usia balita',
        'Status sosial ekonomi dan sistem pendukung keluarga tidak memengaruhi durasi duka selama pasien memiliki keyakinan spiritual yang tinggi',
        'Kematian mendadak akibat kecelakaan yang bisa dicegah lebih mudah diterima keluarga dibandingkan kematian alami akibat usia lanjut yang sakit lama',
        'Norma budaya dan gender wajib diseragamkan agar seluruh pasien mengekspresikan tangisan dengan intensitas yang sama di ruang perawatan',
      ],
      correctIndex: 0,
      explanation:
        'Slide 9 TM 13 menjelaskan 8 faktor: pada faktor usia anak-anak dapat mengalami regresi; pada faktor gender laki-laki cenderung menekan ekspresi emosi sedangkan perempuan lebih bebas mengekspresikannya; serta pada faktor penyebab kematian, kehilangan yang tak terhindarkan (alami) umumnya lebih mudah diterima dibanding yang dianggap bisa dicegah.',
    },
    {
      id: 1334,
      tm: 13,
      topic: 'Studi Kasus Slide 11 TM 13 — Perempuan 58 Tahun Kehilangan Suami 7 Bulan Lalu',
      question:
        'Merujuk studi kasus Slide 11 TM 13: seorang perempuan usia 58 tahun kehilangan suaminya 7 bulan lalu. Ia sulit tidur, berat badan turun 5 kg, merasa hampa, menarik diri dari lingkungan, dan berkata, *"Untuk apa saya hidup sekarang?"* Rangkaian diagnosis NANDA, luaran NOC, serta prioritas intervensi NIC yang paling tepat adalah…',
      options: [
        'NANDA Berduka Maladaptif (00301) + skrining risiko bunuh diri; NOC Resolusi Berduka & Koping Efektif; NIC Dukungan Berduka & Peningkatan Koping',
        'NANDA Kesiapan untuk Berduka yang Lebih Mendalam (00285); NOC Status Nutrisi saja; NIC anjuran pulang agar cepat melupakan almarhum',
        'NANDA Risiko Berduka Maladaptif (00302) ringan; NOC Mobilitas Fisik; NIC nasihat tegas agar klien berhenti bersedih demi cucunya',
        'NANDA Berduka Singkat (Abbreviated); NOC Pengetahuan Diet; NIC pemberian suplemen penambah nafsu makan tanpa pengkajian emosional',
        'NANDA Gangguan Pola Tidur tunggal; NOC Kualitas Tidur; NIC pemberian obat tidur jangka panjang tanpa rujukan psikososial',
      ],
      correctIndex: 0,
      explanation:
        'Gejala menetap 7 bulan (insomnia, turun BB 5 kg, hampa, menarik diri) memenuhi NANDA Berduka Maladaptif (00301), dan ucapan "Untuk apa saya hidup sekarang?" adalah tanda bahaya keputusasaan yang wajib dikaji risiko bunuh dirinya. Target NOC adalah Resolusi Berduka & Koping Efektif dengan intervensi NIC Dukungan Berduka (dengarkan empatik, fasilitasi ekspresi emosi) & Peningkatan Koping (identifikasi stresor, relaksasi, manajemen stres, rujukan kolaboratif).',
    },
  ],

  // ── TM 15: Konsep IPE & IPC (7 soal: #1531–1537) ──
  15: [
    {
      id: 1531,
      tm: 15,
      topic: 'Konsep Kolaborasi menurut Green & Johnson (2015) — 4 Elemen Inti',
      question:
        'Menurut Green & Johnson (2015) pada materi TM 15, kolaborasi interprofesional yang sejati menuntut komitmen menyepakati tujuan bersama, struktur kerja, serta pembagian sumber daya dan tanggung jawab. Empat konsep/elemen inti kolaborasi menurut Green & Johnson (2015) adalah…',
      options: [
        'Berbagi (sharing), kemitraan (partnership), saling bergantung (interdependency), & kekuasaan (power)',
        'Otonomi terpisah, kepemimpinan tunggal, hierarki komando, & spesialisasi tertutup',
        'Dokumentasi paralel, pembagian pasien per profesi, rujukan satu arah, & evaluasi individu',
        'Altruisme, keadilan sosial, martabat manusia, & keberanian moral profesi',
        'Pengkajian, perumusan diagnosis, penyusunan intervensi, & evaluasi luaran',
      ],
      correctIndex: 0,
      explanation:
        'Slide 7–8 TM 15 mengutip Green & Johnson (2015) bahwa konsep kolaborasi bertumpu pada 4 elemen utama: (1) Berbagi (tanggung jawab, pengambilan keputusan, nilai, data), (2) Kemitraan (hubungan setara & saling percaya), (3) Saling Bergantung (interdependensi pencapaian tujuan bersama), dan (4) Kekuasaan (power yang dibagi berdasarkan keahlian, bukan dominasi jabatan).',
    },
    {
      id: 1532,
      tm: 15,
      topic: 'Domain Kompetensi IPEC Versi 3 (2023) — 4 Ranah & Subkompetensinya',
      question:
        'Pada pembaruan kerangka Kompetensi Inti IPEC Versi 3 (2023) yang disajikan di Slide 13–17 TM 15, empat ranah kompetensi beserta jumlah subkompetensinya terbagi secara terstruktur. Pasangan 4 ranah IPEC v3 (2023) beserta fokus utamanya yang paling tepat adalah…',
      options: [
        'Nilai & Etika (11), Peran & Tanggung Jawab (5), Komunikasi Antarprofesi (7), & Tim/Kerja Tim (10)',
        'Etika Legal (8), Pengkajian Klinis (6), Edukasi Publik (4), & Manajemen Mutu RS (12)',
        'Caring (10), Advokasi Kebijakan (7), Kewenangan Medis (5), & Dokumentasi Hukum (6)',
        'Komunikasi Terapeutik (9), Kepemimpinan Tunggal (4), Riset EBP (8), & Keselamatan Kerja (5)',
        'Preventif Primer (5), Kuratif Sekunder (7), Rehabilitasi Tersier (6), & Rujukan JKN (4)',
      ],
      correctIndex: 0,
      explanation:
        'Slide 13–17 TM 15 merinci IPEC Core Competencies Versi 3 (2023) menjadi 4 ranah: Ranah 1 Nilai & Etika (11 subkompetensi), Ranah 2 Peran & Tanggung Jawab (5 subkompetensi), Ranah 3 Komunikasi Antarprofesi (7 subkompetensi), dan Ranah 4 Tim & Kerja Tim (10 subkompetensi).',
    },
    {
      id: 1533,
      tm: 15,
      topic: 'Strategi Komunikasi IPE-C: Call-Out & Check-Back (Umpan Balik & Konfirmasi)',
      question:
        'Saat resusitasi pasien henti jantung di IGD, perawat mengumumkan lantang ke seluruh tim, *"Tekanan darah turun ke 70/40, ritme ventrikel fibrilasi!"* Dokter lalu memberi instruksi epinefrin 1 mg IV, dan perawat mengulang keras, *"Siap, epinefrin 1 mg IV diberikan sekarang!"* sebelum dokter membenarkan, *"Betul!"* Dua teknik komunikasi IPE-C (Slide 16 TM 15) yang dipraktikkan berurutan adalah…',
      options: [
        'Call-out (pengumuman informasi kritis ke tim) & Check-back (umpan balik dan konfirmasi)',
        'SBAR lengkap (laporan shift rutin) & Debriefing pascatindakan di ruang rapat',
        'Informed consent verbal & pencatatan incident report ke komite mutu',
        'Komunikasi pasif satu arah & pelimpahan wewenang delegatif tertulis',
        'Konseling duka keluarga & edukasi perencanaan pulang di ruang rawat',
      ],
      correctIndex: 0,
      explanation:
        'Slide 16 TM 15 (Ranah 3 Komunikasi Antarprofesi) selain SBAR juga menekankan strategi: Call-out (menyampaikan informasi kritis secara lantang agar seluruh tim memiliki kesadaran situasi bersamaan) dan Check-back / Umpan Balik & Konfirmasi (penerima mengulang instruksi lalu pengirim memverifikasi ketepatannya guna mencegah salah obat/tindakan).',
    },
    {
      id: 1534,
      tm: 15,
      topic: '4 Strategi Penerapan IPE-C (Institusional, Edukasi, Teknologi, Psikososial)',
      question:
        'Untuk mengatasi hambatan penerapan IPE-C, sebuah universitas dan rumah sakit pendidikan menerapkan empat langkah: (1) menyelaraskan jadwal kuliah lintas fakultas dengan dukungan rektorat, (2) mengadakan simulasi kasus klinik gabungan, (3) mengintegrasikan platform rekam medis elektronik bersama, dan (4) menggelar forum refleksi untuk menghapus stereotip profesi. Empat strategi penerapan IPE-C (Slide 19 TM 15) tersebut berurutan adalah…',
      options: [
        'Strategi Institusional, Edukasi, Teknologi, & Psikososial',
        'Strategi Administratif, Finansial, Hukum, & Komersial',
        'Strategi Promotif, Preventif, Kuratif, & Rehabilitatif',
        'Strategi Independen, Dependen, Delegatif, & Mandat',
        'Strategi Litigasi, Mediasi, Negosiasi, & Advokasi',
      ],
      correctIndex: 0,
      explanation:
        'Slide 19 TM 15 membagi strategi penerapan IPE-C ke dalam 4 pilar: (1) Strategi Institusional (dukungan pimpinan, kebijakan, sinkronisasi jadwal), (2) Strategi Edukasi (simulasi, pembelajaran berbasis kasus/masalah lintas prodi), (3) Strategi Teknologi (RME terpadu, e-learning kolaboratif), dan (4) Strategi Psikososial (membangun saling percaya, sikap terbuka, & mengatasi stereotip).',
    },
    {
      id: 1535,
      tm: 15,
      topic: 'Ronde di Sisi Tempat Tidur Pasien (Interprofessional Bedside Rounds)',
      question:
        'Dalam pelaksanaan *Ronde di Sisi Tempat Tidur Pasien* sesuai bagan Slide 22 TM 15, tim kesehatan berkoordinasi secara terstruktur dengan melibatkan pasien dan keluarga. Unsur alur pelaksanaan ronde interprofesional yang paling tepat menurut materi TM 15 adalah…',
      options: [
        'Pengarahan singkat tim → paparan klinis Dokter → pembaruan asuhan & respons pasien oleh Perawat → masukan Profesi Lain bersama pasien/keluarga',
        'Dokter menyampaikan keputusan sepihak di koridor tertutup → perawat mencatat diam → profesi lain membaca berkas keesokan harinya',
        'Apoteker dan ahli gizi memeriksa pasien terpisah tanpa saling bertemu → dokter mengubah rencana terapi tanpa memberi tahu perawat',
        'Mahasiswa melakukan pemeriksaan fisik bergantian tanpa memperkenalkan diri → keluarga diminta keluar ruangan selama diskusi berlangsung',
        'Perawat mempresentasikan seluruh diagnosis medis menggantikan dokter → profesi lain tidak perlu hadir di sisi tempat tidur pasien',
      ],
      correctIndex: 0,
      explanation:
        'Slide 22 TM 15 menggambarkan alur Ronde di Sisi Tempat Tidur Pasien (*Bedside Rounds*) melalui 4 komponen terpadu: Pengarahan awal, kontribusi Dokter, kontribusi Perawat (monitoring kondisi & kebutuhan holistik pasien), serta kontribusi Profesi Lain (apoteker, ahli gizi, terapis, psikolog) secara interaktif bersama pasien dan keluarga.',
    },
    {
      id: 1536,
      tm: 15,
      topic: 'Peran Spesifik 6 Tenaga Kesehatan dalam Penerapan IPE-C (TM 15)',
      question:
        'Seorang pasien pascastroke iskemik mengalami kelemahan separuh tubuh, kesulitan mengancingkan baju, depresi ringan, polifarmasi antikoagulan-antihipertensi, serta risiko malnutrisi. Berdasarkan pemetaan peran profesi dalam IPE-C (Slide 20–21 TM 15), pasangan peran tenaga kesehatan yang paling tepat adalah…',
      options: [
        'Perawat: fasilitator & penghubung utama tim; Terapis Fisik & Okupasi: pemulihan gerak & aktivitas harian; Psikolog: dukungan kesehatan mental; Apoteker: keamanan interaksi obat; Ahli Gizi: terapi diet klinis',
        'Perawat: penentu tunggal dosis antikoagulan; Psikolog: penyusun menu diet rendah garam; Apoteker: pelatih latihan berjalan pasien; Ahli Gizi: pemberi terapi kognitif perilaku',
        'Dokter: pelaksana seluruh latihan aktivitas harian; Perawat: pengganti tugas apoteker dalam peracikan obat; Terapis Fisik: penentu diagnosis medis utama',
        'Psikolog: pengelola jadwal serah terima shift bangsal; Ahli Gizi: penanggung jawab evaluasi interaksi obat; Terapis Okupasi: pelaksana pemasangan infus intravena',
        'Apoteker: fasilitator tunggal koordinasi 24 jam di bangsal; Perawat: hanya bertugas mengantar pasien ke ruang fisioterapi tanpa ikut menyusun tujuan tim',
      ],
      correctIndex: 0,
      explanation:
        'Slide 20–21 TM 15 memetakan peran 6 profesi dalam IPE-C: Dokter (diagnosis & terapi medis), Perawat (asuhan holistik sekaligus fasilitator dan penghubung utama antarprofesi), Apoteker (manajemen & keamanan obat), Ahli Gizi (asuhan nutrisi klinis), Terapis Fisik & Okupasi (rehabilitasi mobilitas & kemandirian aktivitas sehari-hari/ADL), serta Psikolog (dukungan psikologis & kesehatan mental).',
    },
    {
      id: 1537,
      tm: 15,
      topic: 'Tantangan Mahasiswa & Mekanisme Pendukung IPE-IPC',
      question:
        'Sebuah fakultas ilmu kesehatan mengeluhkan bahwa program IPE mahasiswa keperawatan, kedokteran, farmasi, dan gizi kurang efektif karena jadwal kuliah tiap prodi bentrok, mahasiswa masih memendam stereotip profesi lain, dan dosen belum terlatih memfasilitasi diskusi lintas disiplin. Berdasarkan mekanisme pendukung IPE-IPC (WHO 2010 / TM 15), tiga komponen kunci yang perlu segera dibenahi adalah…',
      options: [
        'Dukungan kurikulum/penjadwalan terpadu, pelatihan fasilitator dosen, & budaya saling menghormati antarprofesi',
        'Penghapusan mata kuliah inti tiap prodi, penggabungan semua ujian kompetensi, & pemisahan ruang praktik klinik',
        'Pengurangan jam praktik rumah sakit, penunjukan satu prodi sebagai pemimpin tetap, & penghapusan evaluasi tim',
        'Pembatasan diskusi hanya bagi mahasiswa tingkat akhir, peniadaan refleksi kelompok, & pengajaran searah aula besar',
        'Penyerahan seluruh koordinasi IPE kepada mahasiswa tanpa keterlibatan pimpinan fakultas maupun protokol klinik',
      ],
      correctIndex: 0,
      explanation:
        'Materi TM 15 (WHO 2010) menjelaskan bahwa keberhasilan IPE-IPC membutuhkan mekanisme pendukung di level pendidik & kurikulum (pelatihan staf/fasilitator, penjadwalan & kurikulum terintegrasi, dukungan pimpinan institusi) serta budaya kolaboratif yang secara aktif membongkar stereotip dan kecemasan peran mahasiswa lintas profesi.',
    },
  ],
};

// Gabungan datar 35 soal pelengkap kisi-kisi (urutan sistematis TM 4 -> 5 -> 9 -> 10 -> 11 -> 13 -> 15)
export const RAW_KDK_KISI_TAMBAHAN_35 = [
  ...soalTambahanPerTm[4],
  ...soalTambahanPerTm[5],
  ...soalTambahanPerTm[9],
  ...soalTambahanPerTm[10],
  ...soalTambahanPerTm[11],
  ...soalTambahanPerTm[13],
  ...soalTambahanPerTm[15],
];
