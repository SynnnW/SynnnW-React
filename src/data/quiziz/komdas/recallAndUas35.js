// src/data/quiziz/komdas/recallAndUas35.js
// Bacaan Mengingat Sebelum Ujian (Quick Recall) + 35 Soal UAS Sulit (HOTS C4-C5)
// Komunikasi Dasar Keperawatan (Komdas) — Cakupan 7 Kisi-Kisi UAS (TM 9–14).
//
// Standar ketat 35 soal HOTS:
// - 7 topik kisi-kisi × 5 soal = 35 soal orisinal berorientasi kasus klinis & agronursing.
// - Kesetaraan panjang opsi A–E ketat (sama rata, rasio terpanjang/terpendek <= 1.38).
// - Distribusi indeks kunci seimbang (0..4 masing-masing 7 soal) & pembahasan tanpa huruf opsi statis.
// - Setiap soal memuat `materiTag` dan `materiSub` agar mudah dilacak bagian materinya.

export const KOMDAS_QUICK_RECALL = {
  subject: 'Komunikasi Dasar Keperawatan — Bacaan Mengingat Sebelum UAS',
  subtitle:
    'Ringkasan 7 materi inti UAS Komdas (TM 9–14) untuk mengingat cepat sebelum ujian: tren yankes, komunikasi agronursing, klien, keluarga, kelompok, antarperawat, hingga SBAR–TBAK interprofesi.',
  items: [
    {
      id: 'tm9-yankes',
      code: 'TM 9 · Kisi-Kisi 1',
      title: 'Tren & Isu Komunikasi Pelayanan Kesehatan',
      theory: 'Patient-Centered Care, Telenursing & E-Health',
      oneLiner:
        'Komunikasi kesehatan modern bergeser dari paternalistik menuju patient-centered care dan layanan digital (telenursing/EHR) tanpa mengorbankan privasi serta keselamatan pasien.',
      keyPoints: [
        'Patient-Centered Care (PCC): pasien dan keluarga dilibatkan sebagai mitra aktif pengambilan keputusan klinis, bukan sekadar penerima instruksi sepihak.',
        'Telenursing & Telehealth: menjembatani jarak geografis untuk pemantauan rutin dan edukasi, tetapi wajib menjaga verifikasi identitas, kerahasiaan data, dan batas klinis kegawatdaruratan.',
        'Literasi Kesehatan & Media Sosial: perawat menangkal hoaks kesehatan dengan bahasa lugas tanpa menghakimi, sekaligus dilarang mengunggah foto/identitas pasien di media sosial.',
        'Hambatan Komunikasi Yankes: jargon medis berlebihan, kelelahan kerja (burnout), perbedaan budaya/bahasa, dan kebisingan ruang rawat menurunkan akurasi pesan.',
        'Keselamatan Pasien (IPSG 2): peningkatan komunikasi efektif menjadi sasaran keselamatan pasien global untuk mencegah kesalahan obat, salah prosedur, dan keterlambatan penanganan.',
      ],
      examTrap:
        'Telenursing TIDAK menggantikan pemeriksaan gawat darurat langsung; bila muncul tanda bahaya (nyeri dada, sesak berat, perdarahan), perawat wajib merujuk segera ke IGD.',
    },
    {
      id: 'tm10-agro',
      code: 'TM 10 · Kisi-Kisi 2',
      title: 'Komunikasi Lingkup Agronursing',
      theory: 'Komunikasi Budaya Tani, Bahasa Daerah & K3 Pertanian',
      oneLiner:
        'Komunikasi agronursing menyelaraskan pesan kesehatan dengan budaya lokal, jadwal musim tanam/panen, dan realitas kerja petani, nelayan, serta buruh kebun.',
      keyPoints: [
        'Akomodasi Budaya & Bahasa Daerah: gunakan istilah lokal yang akrab, libatkan tokoh tani/kader desa, dan hindari nada menggurui terhadap kebiasaan tradisional.',
        'Pesan Risiko Spesifik Agro: fokus pada pencegahan keracunan pestisida, heatstroke di ladang, leptospirosis sawah, luka alat tani, dan gangguan muskuloskeletal.',
        'Waktu & Media Tepat Guna: edukasi efektif dilakukan di luar jam puncak ladang (sore/pertemuan kelompok tani) memakai media visual besar, poster bergambar, atau demonstrasi langsung.',
        'Literasi Rendah & Teach-Back: petani lanjut usia sering kesulitan membaca etiket obat/pestisida; gunakan metode teach-back dan alat bantu visual warna/simbol.',
        'Keterlibatan Keluarga Inti Petani: keputusan pembelian APD (masker, sarung tangan, sepatu bot) dan berobat sering dipengaruhi pasangan atau kepala keluarga.',
      ],
      examTrap:
        'Membagikan brosur teks medis panjang berbahasa ilmiah kepada petani lanjut usia adalah jawaban salah—pilih pendekatan demonstrasi visual, bahasa lokal, dan libatkan kader/tokoh tani.',
    },
    {
      id: 'tm11-klien',
      code: 'TM 11 · Kisi-Kisi 3',
      title: 'Komunikasi Efektif Interpersonal dengan Klien',
      theory: '4 Fase Terapeutik, Teknik Terapeutik & SOLER',
      oneLiner:
        'Komunikasi terapeutik dengan klien berlangsung terstruktur dari prainteraksi sampai terminasi menggunakan sikap hadir penuh (SOLER) dan teknik terbuka non-menghakimi.',
      keyPoints: [
        '4 Fase Terapeutik: Prainteraksi (eksplorasi diri & data klien), Orientasi (salam, bina percaya, kontrak waktu/topik), Kerja (eksplorasi masalah & intervensi inti), Terminasi (evaluasi subjektif-objektif & rencana tindak lanjut).',
        'Sikap Nonverbal SOLER: Sit squarely (menghadap), Open posture (postur terbuka), Lean forward (condong sedikit), Eye contact (kontak mata wajar), Relax (rileks dan tidak terburu-buru).',
        'Teknik Terapeutik Kunci: mendengar aktif, pertanyaan terbuka, refleksi perasaan, parafrase, klarifikasi, memfokuskan, dan diam terapeutik (silence) saat klien emosional.',
        'Hambatan Non-Terapeutik (Wajib Dihindari): menenangkan palsu ("pasti sembuh kok"), menyalahkan, menanyakan "mengapa" secara menuduh, mengganti topik, atau memberi nasihat pribadi.',
        'Adaptasi Hambatan Sensorik: pada lansia tuli bicaralah jelas menghadap cahaya tanpa berteriak; pada klien cemas berat gunakan kalimat pendek, tenang, dan konkret.',
      ],
      examTrap:
        'Beda Refleksi vs Parafrase: Refleksi memantulkan EMOSI/perasaan klien ("Ibu tampak cemas..."), sedangkan Parafrase merangkum ISI gagasan/fakta dengan kata-kata perawat sendiri.',
    },
    {
      id: 'tm12-keluarga',
      code: 'TM 12 · Kisi-Kisi 4',
      title: 'Komunikasi Efektif Interpersonal dengan Keluarga',
      theory: 'Family-Centered Care, Konflik & Berita Buruk (SPIKES)',
      oneLiner:
        'Komunikasi dengan keluarga memosisikan keluarga sebagai sistem pendukung utama sambil tetap menghormati otonomi klien, meredakan kecemasan, dan mengelola konflik secara adil.',
      keyPoints: [
        'Prinsip Family-Centered Care: hargai martabat keluarga, bagikan informasi jujur dan utuh sesuai izin klien, dorong partisipasi perawatan, serta kolaborasi rencana pulang.',
        'Menghadapi Keluarga Marah/Panik (De-eskalasi): tetap tenang, validasi kekhawatiran keluarga, dengarkan tanpa memotong, gunakan nada rendah, dan ajak bicara di ruang privat.',
        'Menyampaikan Berita Buruk (SPIKES): Setting privat, Perception (gali pemahaman), Invitation, Knowledge (informasi bertahap tanpa jargon), Empathy (validasi emosi), Strategy/Summary.',
        'Kerahasiaan vs Hak Informasi: pada pasien dewasa kompeten, informasi medis sensitif tidak boleh dibocorkan ke anggota keluarga tanpa persetujuan pasien.',
        'Edukasi Caregiver di Rumah: latih keterampilan praktis (perawatan luka, jadwal obat, tanda bahaya) dan cek ulang pemahaman dengan metode demonstrasi balik.',
      ],
      examTrap:
        'Saat keluarga marah karena menunggu lama, membela diri ("kami sedang sibuk!") memperparah konflik; langkah pertama yang benar adalah validasi emosi dan mengajak bicara tenang di ruang privat.',
    },
    {
      id: 'tm13-kelompok',
      code: 'TM 13 · Kisi-Kisi 5',
      title: 'Komunikasi Efektif Interpersonal dengan Kelompok',
      theory: 'Dinamika Kelompok, 5 Tahap Tuckman & Fasilitasi',
      oneLiner:
        'Komunikasi kelompok efektif mengarahkan dinamika peserta dari perkenalan sampai evaluasi agar semua anggota aktif berpartisipasi, bukan didominasi satu orang.',
      keyPoints: [
        'Tahap Perkembangan Kelompok (Tuckman): Forming (perkenalan/canggung), Storming (gesekan pendapat/peran), Norming (aturan & kohesi terbentuk), Performing (kerja produktif), Adjourning (terminasi/evaluasi).',
        'Peran Perawat sebagai Fasilitator: menetapkan tujuan & tata tertib, memicu diskusi dua arah, merangkum kesepakatan, serta mengatur waktu agar tetap fokus.',
        'Mengelola Peserta Dominan vs Pasif: potong halus peserta dominan dengan merangkum poinnya lalu lempar pertanyaan terbuka ringan kepada peserta yang masih diam.',
        'Pengaturan Ruang & Media Kelompok: susunan kursi melingkar (U-shape/circle) mendorong interaksi setara; gunakan media yang terlihat jelas dari baris belakang.',
        'Evaluasi Edukasi Kelompok: tidak cukup hanya menanyakan "apakah sudah paham?", melainkan minta peserta mempraktikkan atau menyebutkan ulang poin inti.',
      ],
      examTrap:
        'Konflik pendapat antarpeserta di awal diskusi adalah ciri fase STORMING (wajar), bukan kegagalan kelompok—perawat memfasilitasi aturan main agar masuk fase NORMING.',
    },
    {
      id: 'tm14a-perawat',
      code: 'TM 14a · Kisi-Kisi 6',
      title: 'Komunikasi Interpersonal Perawat–Perawat',
      theory: 'Handover (Timbang Terima), Asertif & Resolusi Konflik',
      oneLiner:
        'Komunikasi antarperawat menuntut timbang terima terstruktur di sisi pasien, sikap asertif (bukan pasif/agresif), dan pencegahan perundungan horizontal demi mutu asuhan.',
      keyPoints: [
        'Timbang Terima (Bedside Handover): dilakukan terstruktur saat pergantian shift dengan memverifikasi kondisi klinis, terapi berjalan, risiko jatuh/alergi, dan rencana shift berikutnya.',
        'Komunikasi Asertif ("I-Message"): menyampaikan keberatan/masukan secara jujur, lugas, hormat, dan berbasis fakta kerja tanpa menyudutkan pribadi rekan sejawat.',
        'Pencegahan Lateral Violence (Konflik Senior–Junior): kritik kinerja dilakukan di ruang privat secara konstruktif, bukan mempermalukan perawat baru di depan pasien atau tim.',
        'Delegasi Efektif (5 Tepat): tugas tepat, kondisi tepat, orang tepat, arahan/komunikasi jelas dua arah, serta supervisi dan evaluasi hasil delegasi.',
        'Budaya Saling Mengingatkan (Cross-Monitoring): perawat junior maupun senior berhak mengingatkan langkah keselamatan (cuci tangan, double-check obat) tanpa takut hierarki.',
      ],
      examTrap:
        'Beda Asertif vs Agresif vs Pasif-Agresif: Asertif tegas pada masalah namun tetap menghargai rekan; sindiran halus di belakang punggung adalah pasif-agresif dan merusak tim.',
    },
    {
      id: 'tm14b-nakes',
      code: 'TM 14b · Kisi-Kisi 7',
      title: 'Komunikasi dengan Tenaga Kesehatan Lain (IPE)',
      theory: 'SBAR, TBAK (Read-Back), CPPT & Kolaborasi Interprofesi',
      oneLiner:
        'Komunikasi lintas profesi wajib terstandar memakai SBAR saat melapor, TBAK saat menerima instruksi verbal/telepon, dan terdokumentasi akurat di CPPT.',
      keyPoints: [
        'Kerangka SBAR: Situation (identitas & keluhan akut saat ini), Background (riwayat relevan, obat, alergi), Assessment (TTV, hasil lab & penilaian perawat), Recommendation (usulan tindakan/klarifikasi dokter).',
        'Prosedur TBAK (Tulis–Baca–Konfirmasi): saat instruksi lisan/telepon, tulis lengkap di catatan, baca ulang seluruh dosis/nama obat (eja NORUM/LASA dengan alfabet fonetik), lalu minta konfirmasi dokter dan verifikasi tanda tangan maksimal 1×24 jam.',
        'Nilai Kritis Laboratorium: wajib dilaporkan segera oleh petugas lab ke perawat/dokter menggunakan alur read-back dan dicatat waktu pelaporan serta respons klinis.',
        'CPPT (Catatan Perkembangan Pasien Terintegrasi): sarana komunikasi tertulis lintas profesi (dokter, perawat, apoteker, gizi) dengan format SOAP agar rencana terapi sinkron.',
        'Komunikasi Kritis (CUS & Two-Challenge Rule): gunakan kata kunci "Concerned–Uncomfortable–Safety issue" saat ada potensi bahaya pasien dari profesi lain.',
      ],
      examTrap:
        'Jangan menukar SBAR dengan TBAK! SBAR dipakai untuk MENYUSUN laporan kondisi pasien ke dokter/tim; TBAK dipakai untuk MEMVERIFIKASI instruksi lisan/telepon atau nilai kritis agar bebas salah dengar.',
    },
  ],
  cheatTableHead: ['Bagian Materi', 'Kata Kunci Kasus di Soal', 'Fokus Jawaban Tepat'],
  cheatTableRows: [
    ['TM 9 · Tren Yankes', 'Telenursing, hoaks medsos, privasi EHR, burnout, IPSG 2', 'Jaga kerahasiaan data, edukasi lugas non-menghakimi, rujuk bila gawat'],
    ['TM 10 · Agronursing', 'Petani, pestisida, jadwal panen, bahasa daerah, kader tani', 'Media visual/demo lokal, sesuaikan jam ladang, libatkan tokoh tani & keluarga'],
    ['TM 11 · Klien', '4 fase terapeutik, SOLER, refleksi vs parafrase, diam, cemas', 'Validasi perasaan (refleksi), pertanyaan terbuka, hindari janji palsu/"mengapa"'],
    ['TM 12 · Keluarga', 'Keluarga marah, berita buruk SPIKES, privasi pasien, caregiver', 'De-eskalasi di ruang privat, izin klien untuk data sensitif, demo balik perawatan'],
    ['TM 13 · Kelompok', 'Forming–Storming–Norming, peserta dominan/pasif, posyandu', 'Fasilitator netral, arahkan storming ke norma, libatkan peserta pasif secara halus'],
    ['TM 14a · Antarperawat', 'Bedside handover, konflik senior-junior, delegasi, asertif', 'I-message berbasis fakta di ruang privat, timbang terima terstruktur, 5 tepat delegasi'],
    ['TM 14b · Nakes Lain', 'Lapor dokter telepon, obat LASA/NORUM, nilai kritis, CPPT', 'SBAR saat melapor, TBAK + eja fonetik saat terima instruksi verbal, catat di CPPT'],
  ],
};

// 35 Soal UAS Sulit Komdas (HOTS C4–C5)
// 7 Kisi-Kisi × 5 Soal = 35 Soal | Indeks kunci 0..4 masing-masing 7 soal | Panjang opsi setara
export const komdasUas35Hard = [
  // ══ TM 9: Tren & Isu Komunikasi Pelayanan Kesehatan (Soal 1–5) ══
  {
    id: 1,
    tm: 9,
    kisiId: 'kisi1',
    materiTag: 'TM 9 · Tren & Isu Komunikasi Yankes',
    materiSub: 'Batas Klinis Telenursing pada Kegawatdaruratan',
    topic: 'Batas Klinis Telenursing',
    text: 'Saat sesi telenursing pascarawat, seorang pria 58 tahun dengan riwayat hipertensi mengeluh nyeri dada menjalar ke lengan kiri disertai keringat dingin sejak 20 menit lalu. Istrinya meminta perawat cukup meresepkan obat pereda nyeri agar tidak repot ke rumah sakit. Respons komunikasi perawat yang paling tepat dan aman adalah…',
    options: [
      'Menyarankan pasien meminum obat antihipertensi dosis ganda sambil beristirahat di kamar selama satu jam',
      'Menjelaskan tanda bahaya serangan jantung secara tenang lalu mengarahkan keluarga segera membawa pasien ke IGD',
      'Meminta keluarga merekam video kondisi pasien selama tiga puluh menit untuk dievaluasi pada jadwal esok hari',
      'Menanyakan detail riwayat makanan pagi pasien secara panjang lebar sebelum memutuskan langkah rujukan lanjutan',
      'Menenangkan istri pasien bahwa nyeri dada ringan lazim muncul setelah pulang rawat dan akan mereda sendiri',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nDalam telenursing, perawat wajib mengenali batas keamanan layanan jarak jauh. Nyeri dada menjalar disertai diaforesis adalah tanda kegawatdaruratan kardiovaskular yang tidak boleh ditunda atau ditangani lewat konsultasi daring. Mengkomunikasikan bahaya secara tenang, jelas, dan langsung mengarahkan ke IGD melindungi keselamatan pasien sekaligus memenuhi etika komunikasi telehealth.',
  },
  {
    id: 2,
    tm: 9,
    kisiId: 'kisi1',
    materiTag: 'TM 9 · Tren & Isu Komunikasi Yankes',
    materiSub: 'Etika Media Sosial & Kerahasiaan Data Pasien',
    topic: 'Privasi Digital & Media Sosial',
    text: 'Seorang perawat membuat konten edukasi luka diabetes di media sosial memakai foto kaki pasien rawat inap tanpa wajah, tetapi gelang nama dan nomor kamar terlihat samar di latar belakang. Saat ditegur, ia berdalih tidak menyebut nama pasien. Analisis isu komunikasi kesehatan pada tindakan tersebut adalah…',
    options: [
      'Tindakan tetap etis dan sah secara profesional karena tujuan utamanya menyebarkan edukasi bagi masyarakat luas',
      'Tanggung jawab kerahasiaan data pasien sepenuhnya berpindah kepada pengelola platform media sosial setelah diunggah',
      'Kesalahan hanya bersifat administratif ringan sehingga cukup diselesaikan dengan menutup kolom komentar unggahan',
      'Penggunaan foto klinis di ruang rawat tidak memerlukan izin tertulis selama wajah pasien tidak tampak di kamera',
      'Pelanggaran privasi tetap terjadi sebab atribut identitas tidak langsung memungkinkan pasien dikenali oleh publik',
    ],
    correct: 4,
    explanation:
      'PEMBAHASAN:\nKerahasiaan pasien di era digital mencakup seluruh pengenal langsung maupun tidak langsung (gelang identitas, nomor kamar, ciri luka khas, waktu perawatan). Mengunggah materi klinis tanpa persetujuan tertulis pasien tetap melanggar etika komunikasi kesehatan dan privasi rekam medis meskipun wajah tidak ditampilkan.',
  },
  {
    id: 3,
    tm: 9,
    kisiId: 'kisi1',
    materiTag: 'TM 9 · Tren & Isu Komunikasi Yankes',
    materiSub: 'Patient-Centered Care & Literasi Hoaks Kesehatan',
    topic: 'Menangani Informasi Keliru Daring',
    text: 'Seorang ibu dengan diabetes melitus menolak melanjutkan insulin setelah menonton video viral yang mengklaim air rebusan daun tertentu menyembuhkan diabetes permanen dalam seminggu. Ia terlihat defensif ketika tenaga kesehatan lain sebelumnya menertawakan videonya. Pendekatan komunikasi berbasis patient-centered care yang paling efektif adalah…',
    options: [
      'Meminta ibu menandatangani surat penolakan tindakan seketika tanpa perlu lagi menggali alasan keputusannya',
      'Menyatakan tegas bahwa seluruh konten pengobatan herbal di internet adalah penipuan yang membahayakan pasien',
      'Menghargai keinginannya untuk sembuh, menggali pemahamannya, lalu membandingkan bukti klinis secara lugas',
      'Mengalihkan pembicaraan ke topik diet harian sambil tetap menyuntikkan insulin tanpa persetujuan penuh pasien',
      'Menyerahkan buklet jurnal medis berbahasa Inggris agar pasien membaca sendiri risiko ketoasidosis diabetik',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nPatient-centered care menolak sikap menghakimi atau meremehkan karena justru memicu resistensi. Memvalidasi motivasi positif pasien (ingin sembuh), menggali apa yang ia pahami dari video tersebut, lalu menyampaikan bukti klinis dengan bahasa sederhana membuka ruang dialog untuk keputusan bersama yang aman.',
  },
  {
    id: 4,
    tm: 9,
    kisiId: 'kisi1',
    materiTag: 'TM 9 · Tren & Isu Komunikasi Yankes',
    materiSub: 'Hambatan Komunikasi Rekam Medis Elektronik (EHR)',
    topic: 'Interaksi Komputer vs Pasien',
    text: 'Selama pengkajian di poliklinik, pasien mengeluh merasa tidak didengarkan karena perawat terus menatap layar komputer sambil mengetik cepat dan sesekali menjawab singkat tanpa menoleh. Perbaikan perilaku komunikasi yang paling tepat agar dokumentasi EHR tetap berjalan tanpa merusak hubungan terapeutik adalah…',
    options: [
      'Menjelaskan tujuan pengetikan, memosisikan layar agar terbuka, dan memberi jeda kontak mata saat pasien bercerita',
      'Menghentikan seluruh pencatatan elektronik saat bertemu pasien lalu mengingat semua data hingga akhir jam dinas',
      'Meminta pasien menuliskan sendiri seluruh keluhannya di secarik kertas agar perawat fokus menatap layar komputer',
      'Mempercepat tempo pertanyaan tertutup beruntun supaya pengisian formulir elektronik selesai kurang dari dua menit',
      'Memindahkan meja komputer membelakangi kursi pasien sehingga suara ketikan tidak mengganggu konsentrasi wawancara',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nPenggunaan EHR tidak boleh memutus kehadiran nonverbal. Strategi terbaik adalah menginformasikan kepada pasien bahwa perawat mencatat demi akurasi perawatan, memosisikan layar secara transparan (tidak menjadi penghalang), serta berhenti mengetik dan menjaga kontak mata saat pasien menyampaikan hal emosional.',
  },
  {
    id: 5,
    tm: 9,
    kisiId: 'kisi1',
    materiTag: 'TM 9 · Tren & Isu Komunikasi Yankes',
    materiSub: 'Sasaran Keselamatan Pasien (IPSG 2) & Jargon Medis',
    topic: 'Menyederhanakan Jargon Medis',
    text: 'Seorang pasien pasca-stroke dengan pendidikan sekolah dasar hanya mengangguk saat dokter menjelaskan istilah "disfagia neurogenik dan risiko aspirasi pneumonia". Saat perawat mengecek ulang, pasien ternyata mengira dirinya boleh minum air putih biasa sambil berbaring. Langkah komunikasi perawat yang paling tepat adalah…',
    options: [
      'Menuliskan ulang istilah medis asli di buku kontrol agar keluarga mencari sendiri artinya melalui mesin pencari',
      'Meminta dokter kembali ke ruang rawat untuk membacakan ulang seluruh catatan medis dengan suara lebih lantang',
      'Menegur pasien karena tadi mengangguk saat visite dokter padahal sebenarnya belum memahami isi penjelasan medis',
      'Menjelaskan ulang dengan bahasa sehari-hari tentang risiko tersedak ke paru lalu meminta pasien mempraktikkan posisi',
      'Memberikan brosur anatomi saluran napas lengkap dengan label bahasa Latin supaya pasien paham mekanisme menelan',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nAnggukan pasien tidak selalu berarti paham (sering muncul karena sungkan atau bingung terhadap jargon medis). Menerjemahkan jargon menjadi bahasa konkret sehari-hari dan memverifikasi pemahaman melalui teach-back/demonstrasi posisi duduk aman mencegah aspirasi secara nyata.',
  },

  // ══ TM 10: Komunikasi Lingkup Agronursing (Soal 6–10) ══
  {
    id: 6,
    tm: 10,
    kisiId: 'kisi2',
    materiTag: 'TM 10 · Komunikasi Lingkup Agronursing',
    materiSub: 'Penyesuaian Jadwal & Bahasa Edukasi Petani',
    topic: 'Strategi Edukasi Kelompok Tani',
    text: 'Perawat puskesmas di wilayah sentra tembakau merencanakan penyuluhan bahaya keracunan pestisida organofosfat. Pada percobaan pertama pukul 09.00 pagi di balai desa memakai salindia penuh teks ilmiah, kehadiran petani sangat minim dan peserta cepat bosan. Modifikasi komunikasi agronursing yang paling efektif adalah…',
    options: [
      'Mewajibkan seluruh petani hadir pukul delapan pagi melalui surat edaran resmi disertai daftar hadir ketat desa',
      'Mengganti jadwal penyuluhan ke sore selepas aktivitas ladang menggunakan peragaan APD dan bahasa daerah setempat',
      'Mengirimkan berkas presentasi PDF berbahasa akademik melalui grup pesan singkat tanpa perlu pertemuan tatap muka',
      'Memindahkan penyuluhan ke aula puskesmas kecamatan agar perangkat proyektor dan pendingin ruangan lebih memadai',
      'Membagikan lembar soal pre-test tertulis sepanjang tiga halaman guna memaksa petani membaca materi sebelum sesi',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nKomunikasi agronursing harus adaptif terhadap ritme kerja agraris (pagi hingga siang petani berada di lahan) dan tingkat literasi sasaran. Menjadwalkan sesi pada sore hari di lingkungan mereka dengan demonstrasi langsung APD dan bahasa daerah jauh lebih diterima dan dipahami.',
  },
  {
    id: 7,
    tm: 10,
    kisiId: 'kisi2',
    materiTag: 'TM 10 · Komunikasi Lingkup Agronursing',
    materiSub: 'Negosiasi Budaya & Kepercayaan Tradisional Petani',
    topic: 'Komunikasi Sensitif Budaya Agro',
    text: 'Seorang buruh tani 62 tahun mengalami luka tusuk cangkul di betis yang kotor oleh lumpur sawah, tetapi menolak pembersihan luka medis karena percaya menempelkan tumbukan daun liar dan abu dapur lebih cepat menutup darah. Ia takut kakinya akan diamputasi jika dibersihkan di puskesmas. Respons komunikasi agronursing yang paling tepat adalah…',
    options: [
      'Menyatakan bahwa kebiasaan tradisional tersebut bodoh dan menjadi penyebab utama kematian tetanus di pedesaan',
      'Langsung menyuntikkan serum antitetanus tanpa memberitahu pasien agar ia tidak semakin ketakutan melihat jarum',
      'Membiarkan pasien pulang dengan ramuan abu dapur selama ia bersedia menandatangani surat bebas tanggung jawab',
      'Memanggil kepala desa agar memaksa pasien naik ke meja tindakan sebelum luka sempat dijelaskan secara terbuka',
      'Menghargai kekhawatirannya, meluruskan mitos amputasi, lalu menjelaskan tujuan pencucian luka mencegah tetanus',
    ],
    correct: 4,
    explanation:
      'PEMBAHASAN:\nAkar penolakan pasien adalah ketakutan amputasi dan keyakinan lokal, bukan sekadar keras kepala. Menghargai kekhawatiran tanpa merendahkan budaya lokal, meluruskan ketakutan amputasi, serta menjelaskan dengan bahasa sederhana bahwa pencucian luka justru menyelamatkan kakinya dari tetanus akan membangun kepercayaan.',
  },
  {
    id: 8,
    tm: 10,
    kisiId: 'kisi2',
    materiTag: 'TM 10 · Komunikasi Lingkup Agronursing',
    materiSub: 'Literasi Rendah & Metode Teach-Back Obat',
    topic: 'Edukasi Obat Petani Lansia',
    text: 'Seorang petani lansia yang tidak lancar membaca huruf kecil menerima tiga jenis obat untuk hipertensi dan nyeri sendi kronis. Ketika ditanya "Apakah Bapak sudah mengerti cara minumnya?", ia menjawab cepat "Sudah, Sus" sambil memasukkan kantong obat ke saku. Langkah komunikasi lanjutan yang paling akurat adalah…',
    options: [
      'Mencatat edukasi selesai di rekam medis karena pasien secara lisan telah menyatakan memahami jadwal seluruh obat',
      'Menyerahkan lembar informasi obat cetak pabrik yang memuat farmakokinetik lengkap untuk dibaca di rumah nanti',
      'Memberikan penanda visual warna/simbol waktu pada kemasan lalu meminta pasien menjelaskan ulang jadwal minumnya',
      'Mengulangi instruksi verbal yang sama dengan intonasi lebih cepat dan volume suara lebih keras di ruang tunggu',
      'Meminta pasien menebak sendiri perbedaan ukuran tablet di rumah berdasarkan warna kapsul yang ia sukai',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nPertanyaan tertutup "sudah mengerti?" rawan dijawab "sudah" karena malu. Pada petani lansia dengan literasi terbatas, penggunaan simbol visual (matahari/bulan, kode warna) disertai teknik teach-back (meminta pasien mengulang dengan bahasanya sendiri) adalah standar emas keselamatan obat.',
  },
  {
    id: 9,
    tm: 10,
    kisiId: 'kisi2',
    materiTag: 'TM 10 · Komunikasi Lingkup Agronursing',
    materiSub: 'Pelibatan Tokoh Tani & Pengaruh Kelompok Sebaya',
    topic: 'Perubahan Perilaku APD Pertanian',
    text: 'Meski perawat telah dua kali berceramah tentang bahaya paparan herbisida, mayoritas petani muda tetap menyemprot melawan arah angin tanpa masker karena menganggap penggunaan APD membuat sesak dan dianggap lemah oleh sesama petani. Intervensi komunikasi agronursing yang paling strategis adalah…',
    options: [
      'Menggandeng ketua kelompok tani sebagai panutan pemakaian masker nyaman sekaligus demo simulasi arah angin',
      'Melaporkan petani yang tidak memakai masker kepada aparat desa agar dikenai denda administratif tiap minggu',
      'Menghentikan program edukasi pestisida di desa tersebut karena sikap petani dinilai terlalu sulit diubah',
      'Memasang spanduk ancaman gambar organ paru rusak berukuran besar tanpa disertai diskusi dengan kelompok tani',
      'Mengirimkan tautan artikel jurnal toksikologi pertanian kepada seluruh anggota grup pemuda desa setiap malam',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nPada komunitas agraris, norma sosial dan panutan lokal (ketua gapoktan/tokoh tani) sangat kuat memengaruhi adopsi perilaku baru. Melibatkan tokoh tani sebagai role model dan mendemonstrasikan masker yang nyaman serta arah semprot yang benar mengatasi hambatan psikososial ("dianggap lemah") maupun praktis ("sesak").',
  },
  {
    id: 10,
    tm: 10,
    kisiId: 'kisi2',
    materiTag: 'TM 10 · Komunikasi Lingkup Agronursing',
    materiSub: 'Komunikasi Risiko Heatstroke & Leptospirosis',
    topic: 'Pesan Preventif K3 Lahan',
    text: 'Saat kunjungan rumah di kawasan persawahan pascabanjir, seorang petani mengeluh demam mendadak, nyeri betis hebat, dan mata kemerahan namun berniat tetap turun ke sawah besok karena takut gagal panen. Cara perawat menyampaikan pesan risiko agar petani mau segera berobat tanpa merasa dihakimi adalah…',
    options: [
      'Menyalahkan petani karena bekerja di sawah tanpa sepatu bot sehingga wajar terkena infeksi berat berbahaya',
      'Menjelaskan taksonomi bakteri Leptospira interrogans beserta struktur spiroketa secara rinci selama setengah jam',
      'Menyarankan pasien meminum jamu pegal linu terlebih dahulu lalu datang ke puskesmas bila demam lewat sepekan',
      'Menghubungkan tanda nyeri betis dan demam dengan risiko gagal ginjal serta dampaknya bila ia tidak bisa panen',
      'Meminta tetangga menyembunyikan cangkul milik pasien agar ia terpaksa beristirahat di rumah sepanjang pekan',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nKomunikasi persuasif di lingkup agronursing mengaitkan pesan medis dengan nilai yang paling penting bagi petani (kemampuan tetap bekerja dan menyelamatkan hasil panen). Menjelaskan risiko komplikasi berat secara konkret jika ditunda—sehingga berobat cepat justru mempercepat pulih untuk panen—jauh lebih efektif daripada menyalahkan.',
  },

  // ══ TM 11: Komunikasi Efektif Interpersonal dengan Klien (Soal 11–15) ══
  {
    id: 11,
    tm: 11,
    kisiId: 'kisi3',
    materiTag: 'TM 11 · Komunikasi Interpersonal Klien',
    materiSub: 'Refleksi Perasaan vs Menenangkan Palsu',
    topic: 'Teknik Komunikasi Terapeutik',
    text: 'Seorang pasien perempuan 34 tahun yang baru didiagnosis gagal ginjal kronis menangis pelan dan berkata, "Hidup saya sudah hancur, Sus. Saya cuma bakal jadi beban suami dan anak-anak karena harus cuci darah terus." Respons komunikasi terapeutik yang paling tepat saat itu adalah…',
    options: [
      'Ibu jangan menangis terus, masih banyak pasien lain di ruangan ini yang kondisinya jauh lebih parah dari Ibu',
      'Ibu merasa sangat terpukul dan khawatir perubahan terapi cuci darah ini akan membebani keluarga di rumah ya',
      'Mengapa Ibu langsung berpikir pesimis begitu padahal dokter sudah berusaha memberikan jadwal terapi terbaik',
      'Ibu tenang saja, semua pasti baik-baik saja dan sebentar lagi Ibu juga pasti bisa sembuh total seperti semula',
      'Sebaiknya Ibu segera menghapus air mata dan fokus saja membaca brosur pantangan cairan dari ahli gizi ini',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nTeknik refleksi perasaan memantulkan emosi inti pasien ("terpukul dan khawatir menjadi beban") tanpa menghakimi, membandingkan penderitaan, menyalahkan dengan kata "mengapa", atau memberi jaminan palsu ("pasti sembuh total"). Hal ini membuat pasien merasa dipahami dan aman mengekspresikan dukanya.',
  },
  {
    id: 12,
    tm: 11,
    kisiId: 'kisi3',
    materiTag: 'TM 11 · Komunikasi Interpersonal Klien',
    materiSub: 'Identifikasi 4 Fase Hubungan Terapeutik',
    topic: 'Fase Orientasi & Kontrak Terapeutik',
    text: 'Sebelum memasuki kamar pasien dengan riwayat kecemasan berat, perawat meninjau rekam medis, memeriksa kesiapan emosi dirinya, lalu saat bertemu pasien ia memperkenalkan diri, memvalidasi nama, menjelaskan tujuan latihan relaksasi, dan menyepakati durasi 15 menit. Urutan dua fase yang dijalankan perawat tersebut adalah…',
    options: [
      'Fase kerja yang langsung disambung dengan fase terminasi sementara untuk mengevaluasi kecemasan awal klien',
      'Fase orientasi untuk membaca rekam medis lalu berlanjut ke fase kerja saat perawat menyepakati kontrak waktu',
      'Fase eksplorasi masalah pada tahap prainteraksi, dilanjutkan fase terminasi akhir sebelum latihan dimulai',
      'Fase evaluasi diagnostik pada tahap persiapan, diikuti fase terminasi awal ketika menyepakati durasi pertemuan',
      'Fase prainteraksi saat persiapan diri dan data, diikuti fase orientasi saat perkenalan serta kontrak pertemuan',
    ],
    correct: 4,
    explanation:
      'PEMBAHASAN:\nMembaca rekam medis dan mengeksplorasi perasaan/kesiapan diri perawat sebelum bertemu klien adalah ciri khas Fase Prainteraksi. Memperkenalkan diri, memvalidasi identitas, menjelaskan tujuan, dan membuat kontrak waktu-topik adalah elemen inti Fase Orientasi.',
  },
  {
    id: 13,
    tm: 11,
    kisiId: 'kisi3',
    materiTag: 'TM 11 · Komunikasi Interpersonal Klien',
    materiSub: 'Teknik Klarifikasi & Parafrase vs Asumsi',
    topic: 'Klarifikasi Pesan Ambigu Klien',
    text: 'Seorang pasien lansia pascaoperasi berkata lirih, "Sejak pulang dari ruang operasi rasanya kepala saya seperti melayang dan badan ini tidak lagi jadi milik saya sendiri." Perawat ingin memastikan makna keluhan tersebut secara akurat sebelum melapor. Kalimat klarifikasi yang paling tepat adalah…',
    options: [
      'Bapak tadi bilang badan bukan milik sendiri, apakah Bapak merasa ada gangguan mistis di ruang perawatan ini?',
      'Oh, itu pasti efek samping biasa dari obat bius kemarin jadi Bapak tidak perlu khawatir memikirkannya lagi',
      'Maksud Bapak pusing berputar seperti mau pingsan, atau ada rasa kebas dan lemas di bagian tubuh tertentu?',
      'Jangan berbicara berbelit-belit seperti itu Pak, sebutkan saja angka skala nyeri Bapak dari satu sampai sepuluh',
      'Baik Pak, saya langsung laporkan ke dokter bahwa Bapak mengalami halusinasi berat akibat anestesi pascaoperasi',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nUngkapan pasien bersifat metaforis/ambigu ("melayang", "bukan milik sendiri"). Teknik klarifikasi meminta klien memperjelas gejala konkret yang dirasakan (pusing/ortostatik vs kebas/kelemahan neurologis) tanpa melompat ke kesimpulan keliru atau meremehkan keluhan.',
  },
  {
    id: 14,
    tm: 11,
    kisiId: 'kisi3',
    materiTag: 'TM 11 · Komunikasi Interpersonal Klien',
    materiSub: 'Sikap Nonverbal SOLER & Diam Terapeutik',
    topic: 'Penggunaan Diam Terapeutik',
    text: 'Di tengah diskusi tentang rencana kemoterapi, seorang pasien tiba-tiba berhenti berbicara, menunduk, dan matanya berkaca-kaca selama 15 detik. Perawat duduk sejajar dengan postur terbuka, sedikit condong ke depan, menjaga kontak mata lembut, dan tetap diam tenang tanpa menyela. Tujuan utama tindakan nonverbal tersebut adalah…',
    options: [
      'Memberi ruang aman bagi pasien menata emosi serta memikirkan hal penting yang ingin ia ungkapkan berikutnya',
      'Menunjukkan bahwa perawat juga kehabisan kata-kata karena situasi pasien dinilai terlalu rumit untuk dibantu',
      'Menguji seberapa cepat pasien mampu menahan tangisnya agar sesi edukasi kemoterapi segera dapat diselesaikan',
      'Menghindari keterlibatan empati berlebih supaya perawat bisa tetap menjaga jarak dingin selama wawancara klinis',
      'Mengirimkan isyarat halus kepada pasien bahwa jadwal kontrak pertemuan telah berakhir dan sesi segera ditutup',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nDiam terapeutik (therapeutic silence) yang dipadukan dengan sikap SOLER (postur terbuka, condong sedikit, kontak mata lembut) memberi kesempatan klien memproses emosi berat dan menyusun pikirannya tanpa merasa didesak atau diinterupsi.',
  },
  {
    id: 15,
    tm: 11,
    kisiId: 'kisi3',
    materiTag: 'TM 11 · Komunikasi Interpersonal Klien',
    materiSub: 'Komunikasi pada Klien dengan Hambatan Pendengaran',
    topic: 'Adaptasi Komunikasi Lansia Tuli',
    text: 'Seorang pasien lansia 76 tahun mengalami penurunan pendengaran sedang tanpa alat bantu dengar dan sering tampak bingung saat diberikan instruksi diet. Ia dapat membaca sebagian gerak bibir lawan bicara. Modifikasi komunikasi interpersonal yang paling efektif adalah…',
    options: [
      'Berteriak sangat keras tepat di dekat telinga pasien dari arah belakang agar gelombang suara lebih langsung',
      'Berbicara cepat dengan suara melengking tinggi sambil memakai masker gelap tanpa gerakan tangan penjelas',
      'Menghindari kontak langsung dengan pasien lalu menyampaikan seluruh instruksi diet hanya kepada petugas kebersihan',
      'Berdiri menghadap sumber cahaya, bicara jelas bertempo sedang, gunakan kalimat ringkas, dan konfirmasi ulang',
      'Menulis seluruh materi diet dalam paragraf panjang bertuliskan huruf sambung kecil di belakang kartu antrean',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nBerteriak justru mendistorsi bunyi konsonan dan membuat lansia merasa dimarahi. Menghadap pasien dengan pencahayaan baik (agar gerak bibir jelas), berbicara tenang berkecepatan sedang dengan intonasi rendah-jelas, kalimat ringkas, serta verifikasi pemahaman adalah praktik terbaik pada gangguan dengar.',
  },

  // ══ TM 12: Komunikasi Efektif Interpersonal dengan Keluarga (Soal 16–20) ══
  {
    id: 16,
    tm: 12,
    kisiId: 'kisi4',
    materiTag: 'TM 12 · Komunikasi Interpersonal Keluarga',
    materiSub: 'De-eskalasi Keluarga Marah di Ruang Rawat',
    topic: 'Menangani Kemarahan Keluarga',
    text: 'Anak seorang pasien pascaoperasi mendatangi nurse station dengan suara meninggi di depan pengunjung lain: "Sudah setengah jam ibu saya kesakitan, tapi perawat di sini cuma duduk lihat komputer! Kalian tidak peduli ya?" Respons komunikasi de-eskalasi yang paling tepat adalah…',
    options: [
      'Membalas dengan nada sama tinggi agar keluarga tahu bahwa perawat juga bekerja keras sepanjang hari ini',
      'Memvalidasi kekhawatirannya terhadap nyeri sang ibu, merendahkan nada suara, lalu mengajaknya bicara di ruang privat',
      'Menyuruh petugas keamanan langsung membawa anak pasien keluar koridor sebelum mendengar rincian keluhannya',
      'Menjelaskan panjang lebar bahwa perawat sedang sibuk menginput tagihan pasien lain yang jumlahnya puluhan orang',
      'Mengabaikan teriakannya sambil tetap menatap layar komputer sampai ia lelah sendiri dan kembali ke ruang rawat',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nPrinsip de-eskalasi pada keluarga yang marah meliputi tetap tenang (nada rendah), tidak defensif, memvalidasi kekhawatiran inti di balik kemarahannya (cemas melihat ibunya nyeri), memindahkan percakapan ke ruang privat agar tidak memicu kerumunan, lalu segera menindaklanjuti pengkajian nyeri pasien.',
  },
  {
    id: 17,
    tm: 12,
    kisiId: 'kisi4',
    materiTag: 'TM 12 · Komunikasi Interpersonal Keluarga',
    materiSub: 'Protokol SPIKES Penyampaian Berita Buruk',
    topic: 'Tahap Perception & Empathy SPIKES',
    text: 'Setelah dokter bersama perawat duduk di ruang konsultasi privat bersama istri pasien kanker paru stadium lanjut, sebelum memaparkan hasil pemindaian yang menunjukkan penyebaran luas, perawat mengajukan pertanyaan: "Sejauh ini, bagaimana pemahaman Ibu mengenai perkembangan kondisi Bapak?" Dalam protokol SPIKES, langkah tersebut adalah…',
    options: [
      'Setting, yaitu memastikan ruang konsultasi tertutup, tenang, dan bebas dari gangguan dering telepon ruangan',
      'Strategy, yaitu menyusun rencana perawatan paliatif lanjutan bersama seluruh anggota keluarga inti pasien',
      'Invitation, yaitu menanyakan seberapa rinci keluarga ingin mendengar detail teknis pemeriksaan laboratorium',
      'Knowledge, yaitu memberikan peringatan singkat sebelum menyampaikan berita medis secara bertahap dan lugas',
      'Perception, yaitu menggali sejauh mana pemahaman dan kesiapan keluarga sebelum informasi medis disampaikan',
    ],
    correct: 4,
    explanation:
      'PEMBAHASAN:\nDalam protokol SPIKES, langkah P (Perception) bertujuan menilai pemahaman awal pasien/keluarga mengenai penyakit sebelum berita buruk disampaikan ("before you tell, ask"). Ini membantu tim menyesuaikan bahasa, meluruskan kesalahpahaman, dan mengukur kesiapan emosional keluarga.',
  },
  {
    id: 18,
    tm: 12,
    kisiId: 'kisi4',
    materiTag: 'TM 12 · Komunikasi Interpersonal Keluarga',
    materiSub: 'Kerahasiaan Pasien Dewasa vs Tuntutan Keluarga',
    topic: 'Batas Privasi Informasi Medis',
    text: 'Seorang pasien pria 29 tahun yang sadar penuh dan kompeten meminta perawat merahasiakan hasil tes HIV positifnya dari kakak kandungnya yang sedang menunggu di luar. Beberapa menit kemudian, sang kakak mendesak perawat memberi tahu diagnosis pasti adiknya. Respons komunikasi perawat yang paling etis dan profesional adalah…',
    options: [
      'Memberitahukan diagnosis secara berbisik kepada sang kakak asalkan ia berjanji tidak memberi tahu tetangga',
      'Menyerahkan ringkasan hasil laboratorium tanpa komentar verbal agar perawat tidak dianggap berbicara langsung',
      'Menjelaskan secara sopan bahwa kerahasiaan medis pasien dijaga dan mendorong kakak berdiskusi langsung dengan adiknya',
      'Memarahi sang kakak di koridor karena dianggap terlalu ikut campur terhadap urusan pribadi pasien dewasa',
      'Mengarang diagnosis lain seperti demam tifoid biasa agar sang kakak berhenti bertanya dan segera pulang',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nPasien dewasa yang sadar dan kompeten memegang hak otonomi serta kerahasiaan medis penuh. Perawat wajib menolak permintaan informasi secara sopan dan empatik tanpa membocorkan diagnosis maupun berbohong, serta dapat memfasilitasi dukungan bila pasien kelak siap membuka diri.',
  },
  {
    id: 19,
    tm: 12,
    kisiId: 'kisi4',
    materiTag: 'TM 12 · Komunikasi Interpersonal Keluarga',
    materiSub: 'Mediasi Konflik Antaranggota Keluarga',
    topic: 'Family Conference & Kesepakatan Perawatan',
    text: 'Dua anak kandung dari pasien lansia demensia bertengkar sengit di samping tempat tidur pasien: anak pertama ingin pasien dirawat di rumah saja, sedangkan anak kedua menuntut pasien dirawat di panti perawatan. Pasien tampak gelisah melihat pertengkaran tersebut. Peran komunikasi perawat yang paling tepat adalah…',
    options: [
      'Memindahkan diskusi ke ruang pertemuan keluarga, memfokuskan tujuan pada kenyamanan pasien, dan memfasilitasi opsi',
      'Memihak anak kedua secara terbuka karena perawatan di fasilitas khusus dinilai lebih ringan bagi tenaga medis',
      'Meninggalkan ruangan tanpa berkata apa pun karena konflik internal keluarga berada di luar lingkup peran perawat',
      'Meminta kedua anak menyelesaikan perdebatan melalui pemungutan suara cepat di depan tempat tidur sang ibu',
      'Menegur keras kedua anak di hadapan pasien karena keributan mereka mengganggu ketenangan pasien kamar sebelah',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nKonflik keluarga tidak boleh dibiarkan memanas di sisi pasien karena memicu distres psikologis. Perawat memfasilitasi family conference di ruang terpisah, bersikap netral, mengembalikan fokus pembicaraan pada kepentingan terbaik pasien, serta membantu menimbang kelebihan dan kesiapan tiap opsi.',
  },
  {
    id: 20,
    tm: 12,
    kisiId: 'kisi4',
    materiTag: 'TM 12 · Komunikasi Interpersonal Keluarga',
    materiSub: 'Edukasi Pulang & Kesiapan Caregiver',
    topic: 'Verifikasi Keterampilan Caregiver',
    text: 'Menjelang pemulangan pasien pasca-stroke dengan selang nasogastrik (NGT), istri pasien mengatakan sudah paham cara pemberian nutrisi cair setelah melihat perawat melakukannya satu kali, tetapi tangannya masih gemetar saat memegang spuit. Evaluasi komunikasi edukasi yang paling aman sebelum pasien pulang adalah…',
    options: [
      'Mencatat bahwa keluarga sudah kompeten karena secara verbal telah menyatakan mengerti urutan tindakan NGT',
      'Meminta istri pasien menandatangani surat kesiapan pulang lalu menyarankan memanggil perawat swasta setiap jam makan',
      'Menyerahkan tautan video tutorial di internet agar istri pasien mempelajarinya sendiri sesampainya di rumah',
      'Memfasilitasi praktik langsung bertahap (demonstrasi balik) dengan pendampingan serta menuliskan tanda bahaya tersedak',
      'Mengulang penjelasan teori anatomi lambung secara lisan tanpa perlu melibatkan istri memegang peralatan makan',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nUntuk keterampilan psikomotor berisiko tinggi (pemberian makan via NGT), klaim verbal "sudah paham" tidak memadai. Demonstrasi balik (return demonstration) yang didampingi secara suportif akan meredakan kecemasan caregiver sekaligus memverifikasi keamanan tindakan sebelum pulang.',
  },

  // ══ TM 13: Komunikasi Efektif Interpersonal dengan Kelompok (Soal 21–25) ══
  {
    id: 21,
    tm: 13,
    kisiId: 'kisi5',
    materiTag: 'TM 13 · Komunikasi Interpersonal Kelompok',
    materiSub: 'Tahap Perkembangan Kelompok Tuckman (Storming)',
    topic: 'Dinamika Kelompok Tuckman',
    text: 'Pada pertemuan kedua kelompok pendukung (support group) penderita hipertensi di puskesmas, dua peserta mulai saling menyanggah mengenai efektivitas diet rendah garam, suara diskusi meninggi, dan beberapa peserta lain mulai tampak tidak nyaman. Menurut model Tuckman, fase dinamika kelompok ini dan respons fasilitator yang tepat adalah…',
    options: [
      'Fase Forming; perawat harus membubarkan kelompok seketika karena peserta dinilai gagal membangun kecocokan awal',
      'Fase Storming; perawat tetap netral, mengulang tata tertib saling menghargai, dan merangkum titik temu diskusi',
      'Fase Performing; perawat membiarkan perdebatan sengit berlanjut bebas sebagai bukti produktivitas tinggi anggota',
      'Fase Norming; perawat segera menunjuk peserta bersuara paling keras sebagai ketua untuk mendiamkan anggota lain',
      'Fase Adjourning; perawat langsung menutup seluruh program kelompok karena ketegangan menandakan tujuan selesai',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nPerbedaan pendapat, perebutan pengaruh, dan ketegangan awal adalah ciri khas fase Storming dalam model Tuckman. Fase ini bukan kegagalan; fasilitator perlu menjaga kenetralan, menegakkan norma diskusi saling menghormati, dan menjembatani perbedaan agar kelompok beranjak ke fase Norming.',
  },
  {
    id: 22,
    tm: 13,
    kisiId: 'kisi5',
    materiTag: 'TM 13 · Komunikasi Interpersonal Kelompok',
    materiSub: 'Mengelola Peserta Dominan & Peserta Pasif',
    topic: 'Teknik Fasilitasi Partisipasi Merata',
    text: 'Dalam diskusi kelompok ibu hamil di kelas prenatal, satu peserta terus memonopoli pembicaraan selama 15 menit menceritakan pengalaman pribadinya, sementara empat ibu muda lain hanya diam menunduk. Teknik fasilitasi komunikasi kelompok yang paling bijak tanpa mempermalukan siapa pun adalah…',
    options: [
      'Memotong langsung dengan menegaskan bahwa ceritanya membosankan dan membuang waktu peserta lain di ruangan',
      'Menghindari kontak mata dengan seluruh peserta dan segera beralih membacakan salindia satu arah sampai selesai',
      'Membiarkan peserta tersebut berbicara sampai selesai agar tidak menyinggung perasaannya meski waktu sesi habis',
      'Meminta salah satu ibu muda yang diam untuk langsung maju ke depan kelas mempresentasikan materi tanda bahaya',
      'Mengapresiasi singkat pengalamannya, merangkum inti poinnya, lalu melempar pertanyaan ringan ke peserta yang diam',
    ],
    correct: 4,
    explanation:
      'PEMBAHASAN:\nMemotong dengan apresiasi dan rangkuman ("Terima kasih Bu, poin Ibu tentang pola tidur sangat menarik; sekarang mari kita dengar pengalaman ibu-ibu di sisi kanan...") menjaga harga diri peserta dominan sekaligus membuka ruang nyaman bagi peserta pasif untuk mulai berbicara.',
  },
  {
    id: 23,
    tm: 13,
    kisiId: 'kisi5',
    materiTag: 'TM 13 · Komunikasi Interpersonal Kelompok',
    materiSub: 'Tata Letak Ruang & Efektivitas Interaksi Kelompok',
    topic: 'Pengaturan Lingkungan Komunikasi Kelompok',
    text: 'Perawat akan memfasilitasi terapi aktivitas kelompok (TAK) dan sharing pengalaman untuk 12 lansia dengan diabetes agar antarpeserta saling berbagi tips kepatuhan minum obat. Penataan ruang yang paling mendukung komunikasi interpersonal sejajar antarangota adalah…',
    options: [
      'Susunan kursi berbaris lurus seperti kelas ujian dengan perawat berdiri tinggi di podium depan papan tulis',
      'Susunan kursi berkelompok dua-dua membelakangi pusat ruangan agar setiap pasangan menjaga privasi masing-masing',
      'Susunan kursi melingkar atau huruf U tanpa meja penghalang sehingga seluruh peserta dapat saling bertatap muka',
      'Susunan kursi berjarak jauh menghadap layar proyektor besar dalam ruangan gelap agar perhatian fokus ke teks',
      'Peserta diminta duduk lesehan tidak beraturan di pojok ruangan sementara perawat berkeliling memakai pengeras suara',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nFormasi lingkaran (circle) atau U-shape menghilangkan hierarki "guru–murid", memudahkan kontak mata antarpeserta, mendukung pendengaran lansia, serta mendorong komunikasi dua arah dan dukungan sebaya (peer support).',
  },
  {
    id: 24,
    tm: 13,
    kisiId: 'kisi5',
    materiTag: 'TM 13 · Komunikasi Interpersonal Kelompok',
    materiSub: 'Evaluasi Efektif Penyuluhan Kesehatan Kelompok',
    topic: 'Evaluasi Pemahaman Kelompok',
    text: 'Di akhir sesi edukasi kelompok tentang pencegahan demam berdarah (3M Plus) pada 20 kader dasawisma, perawat hanya bertanya "Sudah jelas semua ya, Ibu-ibu?" lalu mengakhiri acara setelah beberapa orang di baris depan menjawab serempak "Sudah!". Kelemahan utama evaluasi komunikasi tersebut dan perbaikannya adalah…',
    options: [
      'Jawaban serempak tidak mengukur pemahaman nyata; perawat perlu meminta peserta mencontohkan langkah 3M Plus',
      'Durasi acara terlalu singkat; seharusnya perawat menambah durasi ceramah satu arah hingga dua jam penuh',
      'Peserta baris belakang terlalu pasif; seharusnya perawat membagikan hukuman bagi yang tidak mencatat materi',
      'Materi 3M Plus terlalu sederhana; seharusnya perawat menggantinya dengan bahasan virologi virus dengue lengkap',
      'Jumlah kader terlalu sedikit; seharusnya evaluasi hanya sah jika dilakukan melalui ujian tulis pilihan ganda',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nPertanyaan tertutup massal ("Sudah jelas?") memicu efek konformitas sosial sehingga peserta yang belum paham ikut mengangguk. Evaluasi kelompok yang autentik dilakukan dengan meminta beberapa peserta (termasuk baris belakang) menyebutkan ulang atau memperagakan penerapan materi di lingkungan mereka.',
  },
  {
    id: 25,
    tm: 13,
    kisiId: 'kisi5',
    materiTag: 'TM 13 · Komunikasi Interpersonal Kelompok',
    materiSub: 'Menjaga Fokus & Konfidensialitas Support Group',
    topic: 'Norma Kelompok Terapeutik',
    text: 'Pada sesi awal kelompok dukungan psikososial bagi pasien pasca-TB yang mengalami stigma sosial di lingkungannya, beberapa anggota tampak enggan berbicara karena takut riwayat penyakitnya tersebar ke tetangga. Langkah komunikasi awal yang paling krusial bagi fasilitator adalah…',
    options: [
      'Menunjuk satu peserta paling senior agar menceritakan seluruh kisah pribadinya lebih dulu sebagai contoh wajib',
      'Menyampaikan bahwa peserta yang tidak bersedia bercerita secara terbuka sebaiknya mengundurkan diri sejak awal',
      'Merekam seluruh sesi diskusi menggunakan kamera video agar perawat mudah membuat laporan pertanggungjawaban',
      'Menyepakati bersama norma kerahasiaan kelompok bahwa seluruh cerita di dalam ruangan tidak dibawa keluar forum',
      'Mengubah topik pertemuan menjadi ceramah satu arah tentang farmakologi obat antituberkulosis selama satu jam',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nRasa aman psikologis adalah syarat mutlak terbentuknya keterbukaan dalam kelompok dukungan. Menyepakati aturan kerahasiaan bersama di tahap Forming membangun kepercayaan (trust) sehingga anggota bersedia berbagi pengalaman tanpa takut distigma di luar forum.',
  },

  // ══ TM 14a: Komunikasi Interpersonal Perawat–Perawat (Soal 26–30) ══
  {
    id: 26,
    tm: 14,
    kisiId: 'kisi6',
    materiTag: 'TM 14a · Komunikasi Perawat–Perawat',
    materiSub: 'Komunikasi Asertif (I-Message) vs Agresif/Pasif',
    topic: 'Gaya Komunikasi Asertif Antarperawat',
    text: 'Seorang perawat shift malam kerap meninggalkan catatan asuhan dan pengecekan stok obat emergensi belum tuntas, sehingga perawat shift pagi kewalahan setiap awal dinas. Perawat shift pagi ingin menyampaikan masalah ini secara asertif tanpa memicu permusuhan. Kalimat yang paling mencerminkan komunikasi asertif ("I-Message") adalah…',
    options: [
      'Kamu memang selalu tidak bertanggung jawab dan seenaknya melempar pekerjaan malam ke teman shift pagi setiap hari',
      'Saya merasa kewalahan saat awal shift bila catatan obat belum tuntas; mari kita cari cara pembagian waktu yang realistis',
      'Sudahlah tidak apa-apa, biar saya kerjakan semua sendiri saja walau sebenarnya saya sangat jengkel di dalam hati',
      'Enak sekali ya jadi perawat shift malam yang bisa pulang tepat waktu sementara shift pagi selalu membereskan sisanya',
      'Saya tidak mau bicara langsung dengannya, lebih baik saya bahas kebiasaannya di grup obrolan perawat lain saja',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nKomunikasi asertif memakai formula I-Message: menyebutkan fakta spesifik tanpa menghakimi karakter pribadi, menyatakan dampaknya pada diri sendiri/alur kerja, lalu mengajak mencari solusi kolaboratif. Ini berbeda dari agresif (menyalahkan), pasif (memendam), maupun pasif-agresif (menyindir/bergosip).',
  },
  {
    id: 27,
    tm: 14,
    kisiId: 'kisi6',
    materiTag: 'TM 14a · Komunikasi Perawat–Perawat',
    materiSub: 'Bedside Handover (Timbang Terima di Sisi Pasien)',
    topic: 'Keamanan & Privasi Bedside Handover',
    text: 'Saat melakukan timbang terima (bedside handover) di ruang rawat kelas III yang berisi empat pasien, perawat shift pagi hendak menyampaikan informasi sensitif bahwa pasien di tempat tidur A baru didiagnosis infeksi menular seksual. Cara komunikasi timbang terima yang paling tepat menjaga keselamatan dan privasi adalah…',
    options: [
      'Menyebutkan diagnosis lengkap dengan suara lantang di depan seluruh penghuni kamar agar tim jaga berikutnya ingat',
      'Meminta seluruh pasien lain keluar dari ruang rawat terlebih dahulu setiap kali pergantian shift berlangsung',
      'Menghapus informasi diagnosis tersebut dari laporan timbang terima agar tidak perlu dibicarakan kepada shift berikutnya',
      'Menggunakan kode candaan tertentu saat di samping tempat tidur pasien supaya pasien lain tidak mengerti maksudnya',
      'Memverifikasi kondisi umum di sisi pasien, lalu membahas informasi diagnosis sensitif secara privat di luar kamar',
    ],
    correct: 4,
    explanation:
      'PEMBAHASAN:\nBedside handover bermanfaat untuk verifikasi visual infus, identitas, dan pelibatan pasien, namun tetap wajib menjunjung kerahasiaan. Informasi klinis yang sangat sensitif di kamar multipasien harus disampaikan secara tertutup di luar jangkauan dengar pasien lain sebelum atau sesudah verifikasi di sisi tempat tidur.',
  },
  {
    id: 28,
    tm: 14,
    kisiId: 'kisi6',
    materiTag: 'TM 14a · Komunikasi Perawat–Perawat',
    materiSub: 'Pencegahan Lateral Violence (Konflik Senior–Junior)',
    topic: 'Umpan Balik Konstruktif Antarperawat',
    text: 'Seorang perawat senior melihat perawat baru hampir lupa melepas torniket setelah mengambil sampel darah vena di ruang tindakan yang disaksikan pasien dan keluarganya. Sikap komunikasi profesional perawat senior yang menjaga keselamatan pasien sekaligus mencegah perundungan horizontal (lateral violence) adalah…',
    options: [
      'Membentak perawat baru di depan pasien agar kesalahan sepele itu menjadi pelajaran keras yang tidak terulang lagi',
      'Membiarkan torniket tetap terpasang sampai selesai agar perawat baru menyadari sendiri kelalaiannya secara alami',
      'Mengingatkan singkat secara tenang untuk melepas torniket saat itu juga, lalu memberi umpan balik di ruang privat',
      'Mengambil alih peralatan dengan kasar tanpa bicara lalu menceritakan kelalaian perawat baru kepada rekan sejawat lain',
      'Menuliskan surat teguran resmi ke bidang keperawatan tanpa pernah berdialog langsung dengan perawat baru tersebut',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nKeselamatan pasien tetap diutamakan melalui koreksi singkat dan tenang pada saat itu juga (tanpa mempermalukan), sedangkan evaluasi pembelajaran dan pembinaan dilakukan empat mata di ruang privat. Memarahi di depan pasien adalah bentuk lateral violence yang merusak kepercayaan pasien terhadap tim.',
  },
  {
    id: 29,
    tm: 14,
    kisiId: 'kisi6',
    materiTag: 'TM 14a · Komunikasi Perawat–Perawat',
    materiSub: 'Komunikasi Delegasi 5 Tepat Antarperawat',
    topic: 'Prinsip Delegasi Efektif',
    text: 'Ketua tim (Katim) mendelegasikan pemantauan tanda vital pasca-transfusi darah kepada perawat pelaksana baru hanya dengan berkata sambil berjalan cepat, "Tolong cek kamar 4 ya nanti." Dua jam kemudian pasien menggigil tetapi belum dilaporkan karena perawat pelaksana tidak tahu interval ukur dan batas lapornya. Komponen komunikasi delegasi yang paling gagal pada kasus tersebut adalah…',
    options: [
      'Ketiadaan arahan spesifik mengenai frekuensi pengukuran, parameter tanda bahaya, dan ekspektasi pelaporan balik',
      'Pemilihan ruangan pasien yang terlalu jauh dari meja jaga sehingga menyulitkan mobilisasi alat ukur tekanan darah',
      'Ketidakmampuan perawat pelaksana menggunakan termometer digital modern di ruang rawat inap kelas perawatan umum',
      'Kurangnya jumlah formulir pencatatan grafik suhu yang tersedia di map rekam medis pasien pada saat pergantian shift',
      'Kegagalan dokter penanggung jawab menuliskan instruksi transfusi secara langsung kepada seluruh perawat pelaksana',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nDalam prinsip 5 Tepat Delegasi, komunikasi/arahan tepat (Right Direction and Communication) mewajibkan delegator menyebutkan tugas secara spesifik: apa yang dipantau, seberapa sering, batas tanda bahaya apa yang harus segera dilaporkan, serta memastikan penerima delegasi memahami instruksi tersebut.',
  },
  {
    id: 30,
    tm: 14,
    kisiId: 'kisi6',
    materiTag: 'TM 14a · Komunikasi Perawat–Perawat',
    materiSub: 'Cross-Monitoring & Budaya Bicara Keselamatan',
    topic: 'Budaya Saling Mengingatkan Tim',
    text: 'Seorang perawat baru melihat rekan seniornya hendak menyuntikkan antibiotik intravena kepada pasien tanpa mengecek ulang gelang identitas dua penanda karena merasa sudah hafal wajah pasien sejak kemarin. Tindakan komunikasi antarperawat yang paling tepat demi keselamatan pasien adalah…',
    options: [
      'Tetap diam menghormati senioritas karena menegur perawat lebih berpengalaman dianggap tidak sopan di ruangan',
      'Melaporkan kejadian tersebut kepada keluarga pasien agar keluarga ikut mengawasi setiap tindakan perawat senior',
      'Menunggu obat selesai disuntikkan terlebih dahulu lalu diam-diam mengecek apakah nama pasien memang sesuai',
      'Menyapa sopan dan mengingatkan prosedur verifikasi dua identitas pasien sebelum obat diberikan sebagai pengecekan tim',
      'Langsung menyindir perawat senior di depan ruang perawat bahwa aturan keselamatan pasien tidak berlaku bagi senior',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nBudaya keselamatan (safety culture) menempatkan keselamatan pasien di atas hierarki senioritas. Saling mengingatkan (cross-monitoring) secara sopan, kolaboratif, dan tepat waktu sebelum tindakan berlangsung mencegah insiden salah pasien/salah obat.',
  },

  // ══ TM 14b: Komunikasi dengan Tenaga Kesehatan Lain / IPE (Soal 31–35) ══
  {
    id: 31,
    tm: 14,
    kisiId: 'kisi7',
    materiTag: 'TM 14b · Komunikasi Nakes Lain (IPE)',
    materiSub: 'Pelaporan Klinis Terstruktur SBAR',
    topic: 'Komponen Assessment vs Background SBAR',
    text: 'Saat melapor lewat telepon ke dokter jaga mengenai pasien Tn. B (54 tahun) yang mendadak sesak, perawat menyampaikan: "Tekanan darah turun menjadi 88/56 mmHg, nadi 118 kali/menit, napas 30 kali/menit, SpO2 89% dengan nasal kanul 3 L/menit, dan tampak ronki basah halus di kedua basal paru; saya mencurigai edema paru akut." Bagian kerangka SBAR yang sedang disampaikan perawat tersebut adalah…',
    options: [
      'Situation, karena hanya menyebutkan identitas pasien, nomor tempat tidur, serta alasan utama panggilan telepon',
      'Assessment, karena memaparkan data objektif TTV terkini beserta penilaian klinis perawat terhadap kondisi pasien',
      'Background, karena merangkum riwayat penyakit terdahulu, daftar obat rutin, serta riwayat alergi obat pasien',
      'Recommendation, karena mengajukan usulan tindakan medis spesifik seperti pemberian diuretik dan terapi oksigen',
      'Read-Back, karena mengulang kembali instruksi terapi yang baru saja diberikan oleh dokter melalui saluran telepon',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nDalam SBAR: Situation = identitas & masalah akut pembuka; Background = riwayat medis/obat/alergi relevan; Assessment = hasil pemeriksaan/TTV saat ini dan analisis klinis perawat; Recommendation = usulan tindakan atau permintaan evaluasi dokter.',
  },
  {
    id: 32,
    tm: 14,
    kisiId: 'kisi7',
    materiTag: 'TM 14b · Komunikasi Nakes Lain (IPE)',
    materiSub: 'Prosedur TBAK & Obat LASA/NORUM',
    topic: 'Verifikasi Instruksi Verbal Telepon',
    text: 'Dokter jaga memberi instruksi lewat telepon untuk pasien nyeri hebat pascaoperasi, namun sambungan agak berdesis sehingga nama obat terdengar samar antara obat LASA/NORUM yang bunyinya mirip. Urutan langkah TBAK yang paling tepat dilakukan perawat sebelum menyiapkan obat adalah…',
    options: [
      'Menebak nama obat paling sering dipakai di bangsal bedah lalu segera menyuntikkannya agar nyeri cepat reda',
      'Langsung menghubungi apoteker untuk memilihkan obat pengganti yang dianggap paling mendekati bunyi instruksi dokter',
      'Meminta perawat lain di sebelah ikut menebak isi rekaman suara dokter lalu mencatat hasilnya di lembar observasi',
      'Menunda seluruh pemberian terapi sampai esok pagi tanpa mengonfirmasi ulang ke dokter karena sinyal kurang jernih',
      'Menuliskan instruksi, membacakan ulang lengkap disertai ejaan fonetik tiap huruf obat, lalu meminta konfirmasi dokter',
    ],
    correct: 4,
    explanation:
      'PEMBAHASAN:\nProsedur TBAK (Tulis–Baca–Konfirmasi) mewajibkan perawat menuliskan instruksi verbal, membacakannya ulang secara lengkap termasuk mengeja obat LASA/NORUM dengan alfabet fonetik (Alfa, Bravo, Charlie...), meminta konfirmasi eksplisit dari pemberi instruksi, dan memverifikasi tanda tangan dokter maksimal 1×24 jam.',
  },
  {
    id: 33,
    tm: 14,
    kisiId: 'kisi7',
    materiTag: 'TM 14b · Komunikasi Nakes Lain (IPE)',
    materiSub: 'Pelaporan Nilai Kritis Laboratorium',
    topic: 'Komunikasi Nilai Kritis',
    text: 'Petugas laboratorium menelepon bangsal penyakit dalam melaporkan hasil kalium serum pasien Ny. R sebesar 6,8 mEq/L (nilai kritis hiperkalemia). Tindakan komunikasi interprofesi yang paling tepat dilakukan perawat penerima telepon adalah…',
    options: [
      'Menyimpan catatan hasil di map rekam medis agar dibaca sendiri oleh dokter saat visite rutin keesokan harinya',
      'Meminta petugas laboratorium langsung menelepon keluarga pasien agar keluarga memahami bahaya kalium tinggi',
      'Melakukan read-back identitas dan angka nilai kritis ke lab, lalu segera melapor ke dokter memakai format SBAR',
      'Mengubah kecepatan cairan infus pasien secara sepihak tanpa melapor karena perawat sudah mengenali pola EKG',
      'Mengabaikan panggilan telepon sementara waktu hingga hasil cetak kertas resmi diantarkan ke meja perawat',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nKalium 6,8 mEq/L merupakan nilai kritis yang mengancam henti jantung. Perawat wajib melakukan TBAK/read-back terhadap laporan petugas lab (mencatat jam terima dan nama pelapor) lalu segera melapor ke dokter penanggung jawab memakai SBAR agar tatalaksana darurat segera diberikan.',
  },
  {
    id: 34,
    tm: 14,
    kisiId: 'kisi7',
    materiTag: 'TM 14b · Komunikasi Nakes Lain (IPE)',
    materiSub: 'Teknik CUS (Concerned–Uncomfortable–Safety)',
    topic: 'Eskalasi Keselamatan Lintas Profesi',
    text: 'Saat kolaborasi di ruang perawatan, perawat mengetahui bahwa dosis obat antikoagulan yang baru diresepkan dokter tampak dua kali lipat dari batas aman berat badan pasien, sementara dokter terlihat terburu-buru. Ungkapan komunikasi eskalasi keselamatan (metode CUS) yang paling efektif dan profesional adalah…',
    options: [
      'Dok, saya khawatir dengan dosis antikoagulan ini; saya kurang nyaman memberikannya karena ini isu keselamatan pasien',
      'Dokter salah hitung lagi ya, masa dosis sebesar ini mau diberikan ke pasien yang berat badannya sangat kecil?',
      'Baik Dok, saya jalankan saja sesuai resep dokter karena tanggung jawab hukum sepenuhnya ada di tangan penulis resep',
      'Nanti saya kurangi sendiri dosisnya separuh saat menyuntik tanpa perlu repot mengganggu dokter yang sedang sibuk',
      'Saya titip pesan lewat mahasiswa praktik saja agar nanti menanyakan ulang resep ini kalau dokter sudah senggang',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nTeknik CUS (I am Concerned – I am Uncomfortable – This is a Safety issue) adalah bahasa kunci komunikasi interprofesi terstandar (TeamSTEPPS) untuk menghentikan potensi bahaya secara tegas, objektif, dan tetap menghormati rekan lintas profesi tanpa merendahkan.',
  },
  {
    id: 35,
    tm: 14,
    kisiId: 'kisi7',
    materiTag: 'TM 14b · Komunikasi Nakes Lain (IPE)',
    materiSub: 'Sinkronisasi Rencana Asuhan di CPPT',
    topic: 'Dokumentasi Terintegrasi CPPT',
    text: 'Pada pasien malnutrisi dengan ulkus diabetikum, ahli gizi menyarankan peningkatan asupan protein, apoteker mencatat interaksi antibiotik dengan suplemen kalsium, dan perawat menemukan nafsu makan pasien menurun drastis akibat mual. Agar seluruh profesi menyelaraskan rencana terapi tanpa tumpang tindih, media komunikasi tertulis utama yang digunakan adalah…',
    options: [
      'Catatan pribadi di buku saku masing-masing profesi agar tidak bercampur dengan laporan profesi kesehatan lainnya',
      'Kertas tempel kecil di dinding atas tempat tidur pasien supaya setiap petugas yang lewat dapat membacanya cepat',
      'Pesan singkat di grup obrolan pribadi tanpa perlu mencantumkan nomor rekam medis maupun jam pengamatan klinis',
      'Catatan Perkembangan Pasien Terintegrasi (CPPT) dengan format SOAP serta verifikasi kolaboratif antarprofesi',
      'Laporan lisan sepintas di koridor rumah sakit saat jam makan siang tanpa pencatatan resmi di berkas pasien',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nCPPT (Catatan Perkembangan Pasien Terintegrasi) merupakan sarana komunikasi tertulis resmi lintas PPA (Profesional Pemberi Asuhan: dokter, perawat, apoteker, dietisien, fisioterapis) dengan format SOAP dan kolom instruksi/verifikasi sehingga asuhan berjalan sinkron dan terlacak secara hukum.',
  },
];
