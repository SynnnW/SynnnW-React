// src/data/quiziz/kdk/recallAndUas35.js
// Bacaan Mengingat Sebelum Ujian (Quick Recall) + 35 Soal UAS Sulit (HOTS C4–C5)
// Konsep Dasar Keperawatan (KDK · KKA1101) — Cakupan 7 Bab UAS (TM 9–15).
//
// Standar ketat 35 soal HOTS:
// - 7 bab UAS (TM 9–15) × 5 soal = 35 soal orisinal studi kasus etis-legal, advokasi, duka, bullying & IPE.
// - Kesetaraan panjang opsi A–E ketat (sama rata, rasio <= 1.38).
// - Memuat `materiTag`, `materiSub`, dan diagram slide resmi `/assets/kdk/...` pada soal yang relevan.

export const KDK_QUICK_RECALL = {
  subject: 'Konsep Dasar Keperawatan (KDK) — Bacaan Mengingat Sebelum UAS',
  subtitle:
    'Ringkasan 7 materi inti UAS KDK (TM 9–15 · CPMK 3, 4 & 5): prinsip etika & PPNI/ICN, hukum UU 17/2023, advokasi, LKM 3 dilema etis-legal, kehilangan & berduka Kübler-Ross, LKM 4 bullying remaja, hingga IPE-CP.',
  items: [
    {
      id: 'kdk-tm9',
      code: 'TM 9 · Etika & Kode Etik',
      title: 'Prinsip Moral, Etika & Kode Etik PPNI / ICN',
      theory: '8 Prinsip Etika, 5 Nilai ICN & 5 Hubungan Kode Etik PPNI',
      oneLiner:
        'Etika keperawatan memandu keputusan moral lewat 8 prinsip bioetik, 5 nilai luhur ICN, dan 5 lingkup tanggung jawab Kode Etik PPNI (klien, praktik, masyarakat, sejawat, profesi).',
      keyPoints: [
        '8 Prinsip Etika Utama: Autonomy (hak pilih klien), Beneficence (berbuat baik), Non-Maleficence (tidak merugikan), Justice (adil tidak diskriminatif), Veracity (jujur), Fidelity (menepati janji/komitmen), Confidentiality (jaga rahasia), Accountability (tanggung gugat).',
        'Kode Etik PPNI (5 Pilar): Perawat & Klien, Perawat & Praktik, Perawat & Masyarakat, Perawat & Teman Sejawat, serta Perawat & Profesi.',
        'Nilai ICN (Code of Ethics for Nurses): menghormati HAM, budaya, martabat, dan kerahasiaan; mempromosikan lingkungan aman; serta menjaga kompetensi profesional.',
        'Etika Media Sosial Keperawatan: mengunggah foto/video pasien, tindakan operasi, atau keluhan identitas pasien ke medsos melanggar Confidentiality dan martabat profesi meski tanpa nama.',
        'Dilema Etis: muncul ketika dua prinsip moral sama-sama benar saling berbenturan (misal Autonomy pasien menolak terapi vs Beneficence perawat ingin menyelamatkan nyawa).',
      ],
      examTrap:
        'Beda Beneficence vs Non-Maleficence: Beneficence = tindakan AKTIF memberi manfaat/kebaikan; Non-Maleficence = menahan diri atau mencegah bahaya/cedera (do no harm). Beda Veracity (jujur) vs Fidelity (menepati janji).',
    },
    {
      id: 'kdk-tm10',
      code: 'TM 10 · Aspek Legal',
      title: 'Aspek Legal Keperawatan (UU No. 17/2023 & PP No. 28/2024)',
      theory: 'STR Seumur Hidup, SIPP, Informed Consent & Malpraktik',
      oneLiner:
        'UU Kesehatan No. 17/2023 mengatur legalitas praktik perawat (STR berlaku seumur hidup, SIPP 5 tahun), persetujuan tindakan (informed consent), dokumentasi rekam medis, dan pertanggungjawaban hukum.',
      keyPoints: [
        'STR vs SIPP (UU No. 17/2023): STR (Surat Tanda Registrasi) diterbitkan Konsil dan berlaku SEUMUR HIDUP; SIPP (Surat Izin Praktik Perawat) berlaku 5 tahun dan wajib diperpanjang dengan pemenuhan SKP (Satuan Kredit Profesi).',
        'Informed Consent: wajib diberikan secara jelas dan disetujui pasien/wali kompeten sebelum tindakan berisiko; pengecualian hanya pada kondisi gawat darurat penyelamatan nyawa saat pasien tidak sadar & tanpa wali.',
        '4 Unsur Kelalaian/Malpraktik (Negligence): Duty (ada kewajiban asuhan), Breach of Duty (pelanggaran standar prosedur), Causation (hubungan sebab-akibat langsung), dan Damages (terjadi kerugian/cedera nyata pada pasien).',
        'Dokumentasi sebagai Alat Bukti Hukum: "If it is not documented, it was not done" — catatan wajib faktual, tepat waktu, objektif, tidak boleh menghapus/tip-ex, dan diberi paraf/identitas perawat.',
        'Pelimpahan Wewenang Medis: dibedakan menjadi Delegatif (disertai pelimpahan tanggung jawab kepada perawat berkompetensi) dan Mandat (tanggung jawab tetap pada pemberi mandat di bawah pengawasan).',
      ],
      examTrap:
        'Jangan terjebak aturan lama! Menurut UU Kesehatan No. 17 Tahun 2023, STR berlaku SEUMUR HIDUP, sedangkan yang tetap diperpanjang setiap 5 tahun dengan SKP adalah SIPP!',
    },
    {
      id: 'kdk-tm11',
      code: 'TM 11 · Advokasi',
      title: 'Advokasi dalam Praktik Keperawatan',
      theory: 'Peran Pelindung Hak Klien, Pemberdayaan & Strategi Advokasi',
      oneLiner:
        'Advokasi keperawatan berarti berdiri di pihak pasien untuk melindungi hak, menyuarakan kebutuhan kelompok rentan, dan memberdayakan pasien mengambil keputusan—bukan memutuskan sepihak.',
      keyPoints: [
        'Hakikat Advokasi: perawat bertindak sebagai pelindung (protector), pembela hak informasi, mediator antara klien–keluarga–tim medis, serta pemberdaya (empowerment) otonomi klien.',
        'Ruang Lingkup Advokasi: individu (hak privasi, informed consent, bebas nyeri), keluarga, hingga komunitas/kebijakan publik (akses BPJS, perlindungan petani/lansia/anak).',
        'Bentuk & Strategi Advokasi: memberikan informasi jujur bebas bias, mendampingi pasien saat ragu bertanya ke dokter, menentang prosedur tidak aman, dan melobi kebijakan fasilitas layanan.',
        'Batas Advokasi yang Sehat: perawat TIDAK memaksakan kehendak pribadinya atau mengambil alih hak pilih pasien kompeten; tugas perawat memastikan keputusan pasien benar-benar terinformasi.',
        'Syarat Perawat Advokat: peka etis, menguasai bukti ilmiah, berani bersuara asertif (moral courage), dan bebas konflik kepentingan komersial.',
      ],
      examTrap:
        'Memaksa pasien memilih operasi karena menurut perawat itu terbaik BUKAN advokasi (itu paternalisme)! Advokasi sejati adalah memastikan pasien mendapat penjelasan lengkap lalu membela keputusannya yang sadar dan terinformasi.',
    },
    {
      id: 'kdk-tm12',
      code: 'TM 12 · LKM 3 Dilema',
      title: 'Bedah Kasus LKM 3: Dilema Etis-Legal Klinis',
      theory: 'DNR, Kanker Terminal, Salah Dosis Tranexamat 10× & TikTok OK',
      oneLiner:
        'Kasus LKM 3 menguji penerapan langsung prinsip etika, keselamatan obat 6 Benar, serta sanksi hukum-etik pada situasi nyata di ruang operasi, ICU, dan bangsal rawat.',
      keyPoints: [
        'Kasus DNR (Do Not Resuscitate): melibatkan benturan Autonomy/Quality of Life vs Beneficence; keputusan DNR harus tertulis jelas oleh dokter atas persetujuan pasien/wali sah setelah edukasi menyeluruh, tetap disertai perawatan paliatif/kenyamanan.',
        'Kasus Penolakan Terapi Kanker: pasien dewasa kompeten berhak menolak kemoterapi setelah menerima informasi lengkap (Veracity & Autonomy); perawat wajib menggali alasan ketakutannya tanpa memaksa.',
        'Kasus Kesalahan Obat Tranexamat 10× Dosis: pelanggaran Non-Maleficence dan prinsip 6 Benar obat (benar dosis & double-check obat high-alert); wajib segera tangani keselamatan pasien, jujur terbuka (open disclosure), dan lapor insiden (IKP) untuk perbaikan sistem.',
        'Kasus Konten TikTok di Ruang Operasi (OK): pelanggaran berat Confidentiality, privasi tubuh pasien anestesi, dan etika profesi PPNI meski tanpa menampilkan wajah.',
        'Langkah Pengambilan Keputusan Etis: identifikasi masalah & fakta klinis → petakan prinsip etis yang berbenturan → kaji alternatif & konsekuensi → libatkan tim/komite etik → dokumentasikan keputusan.',
      ],
      examTrap:
        'Status DNR TIDAK berarti menghentikan semua asuhan keperawatan! Pasien DNR tetap berhak penuh atas manajemen nyeri, kebersihan diri, pemenuhan kenyamanan, dan dukungan emosional-spiritual.',
    },
    {
      id: 'kdk-tm13',
      code: 'TM 13 · Kehilangan & Berduka',
      title: 'Konsep Kehilangan, Berduka & Asuhan NANDA–NOC–NIC',
      theory: '5 Tahap Kübler-Ross (DABDA), Jenis Kehilangan & Duka Kompleks',
      oneLiner:
        'Respons berduka berjalan dinamis melalui fase DABDA (Kübler-Ross) dan memerlukan asuhan keperawatan empatik berbasis NANDA–NOC–NIC sesuai fase yang dialami klien.',
      keyPoints: [
        '5 Tahap Berduka Kübler-Ross (DABDA): Denial (menolak kenyataan), Anger (marah/menyalahkan Tuhan atau nakes), Bargaining (tawar-menawar "seandainya..."), Depression (sedih mendalam/menarik diri), Acceptance (menerima dengan tenang). Urutannya TIDAK harus linear dan bisa bolak-balik.',
        'Jenis Kehilangan: Aktual (nyata terlihat: amputasi, kematian pasangan) vs Persepsi (dirasakan pribadi: hilang harga diri/peran); Maturasional (bagian tumbuh kembang) vs Situasional (mendadak/tak terduga).',
        'Duka Antisipatif vs Duka Terkomplikasi: Antisipatif muncul SEBELUM kehilangan terjadi (misal keluarga pasien terminal); Terkomplikasi/maladaptif berlangsung berkepanjangan hingga mengganggu fungsi hidup harian atau memicu ide menyakiti diri.',
        'Asuhan Keperawatan (NANDA–NOC–NIC): Diagnosis Berduka / Berduka Terganggu; luaran NOC resolusi berduka & koping adaptif; intervensi NIC fasilitasi proses berduka (hadir empatik, beri ruang menangis, hindari klise, libatkan dukungan spiritual/keluarga).',
        'Komunikasi pada Fase Anger: jangan tersinggung pribadi—pahami kemarahan adalah bagian normal duka, dengarkan tenang, dan jaga keamanan.',
      ],
      examTrap:
        'Tahap Kübler-Ross BUKAN tangga kaku berurutan! Klien bisa melompat dari Anger kembali ke Denial atau bertahan di Depression; hindari kalimat klise seperti "sudah ikhlaskan saja, jangan menangis".',
    },
    {
      id: 'kdk-tm14',
      code: 'TM 14 · LKM 4 Bullying',
      title: 'LKM 4: Asuhan Berduka & Pencegahan Bullying Remaja',
      theory: 'Dampak Psikososial Bullying, Deteksi Dini & Peran Perawat Sekolah',
      oneLiner:
        'Bullying pada remaja (fisik, verbal, relasional, cyberbullying) memicu kehilangan rasa aman, harga diri rendah, hingga depresi; perawat berperan dari deteksi dini, dukungan korban, sampai kolaborasi sekolah–orang tua.',
      keyPoints: [
        '4 Bentuk Bullying: Fisik (memukul/merusak barang), Verbal (mengejek/mengancam), Relasional/Sosial (mengucilkan/menyebar rumor), dan Cyberbullying (perundungan digital 24 jam tanpa ruang aman).',
        'Tanda Bahaya pada Remaja Korban: enggan sekolah mendadak, penurunan prestasi, keluhan somatik berulang (sakit perut/kepala pagi hari), menarik diri, gangguan tidur, luka tak wajar, hingga risiko melukai diri.',
        'Intervensi Keperawatan Primer–Sekunder–Tersier: Primer (edukasi empati & budaya anti-bullying di sekolah), Sekunder (skrining dini, ruang konseling aman bagi korban), Tersier (rujukan psikolog/psikiater pada trauma berat atau ide bunuh diri).',
        'Kesalahan Penanganan Umum: menyalahkan korban ("kamu terlalu lemah"), menyuruh korban membalas kekerasan, atau menganggap perundungan sebagai "candaan biasa anak remaja".',
        'Kolaborasi Holistik: melibatkan orang tua, guru BK, teman sebaya (upstander/bystander aktif), serta perlindungan kerahasiaan korban.',
      ],
      examTrap:
        'Jika remaja korban bullying sudah menunjukkan tanda bahaya ide menyakiti diri atau bunuh diri, prioritas PERTAMA perawat adalah menjaga keselamatan segera dan kolaborasi rujukan krisis—bukan menunda konseling minggu depan!',
    },
    {
      id: 'kdk-tm15',
      code: 'TM 15 · IPE–CP',
      title: 'Interprofessional Education & Collaborative Practice (IPE–CP)',
      theory: '4 Kompetensi Inti IPEC, Peran Profesi & Keselamatan Tim',
      oneLiner:
        'IPE–CP menyatukan perawat, dokter, apoteker, gizi, dan profesi lain untuk belajar bersama dan berkolaborasi setara berpusat pada pasien melalui 4 kompetensi inti IPEC.',
      keyPoints: [
        '4 Domain Kompetensi Inti IPEC: (1) Values & Ethics (saling menghormati martabat & nilai profesi), (2) Roles & Responsibilities (paham batas peran diri & profesi lain), (3) Interprofessional Communication (komunikasi terstandar SBAR/CPPT jelas tanpa jargon sepihak), (4) Teams & Teamwork (kepemimpinan bersama & manajemen konflik konstruktif).',
        'Beda Multidisiplin vs Interprofesional: Multidisiplin bekerja paralel di jalurnya sendiri-sendiri; Interprofesional (IPC) menyusun tujuan bersama, saling berbagi keputusan, dan mengintegrasikan rencana di CPPT.',
        'Hambatan Utama IPE–CP: egosentrisme profesi (silo mentality), hierarki kekuasaan kaku, stereotip antarprofesi, dan kurangnya pemahaman peran profesi lain.',
        'Manfaat Klinis IPE–CP: menurunkan angka insiden keselamatan pasien (medication error, lama rawat), meningkatkan kepuasan pasien, serta mencegah duplikasi tindakan dan burnout tenaga kesehatan.',
        'Peran Sentral Perawat dalam Tim IPC: sebagai koordinator asuhan 24 jam yang paling sering mendeteksi perubahan dini pasien dan menjembatani komunikasi keluarga dengan tim medis.',
      ],
      examTrap:
        'Kolaborasi interprofesi BUKAN berarti semua profesi melakukan tugas yang sama! Justru setiap profesi memahami batas kompetensi uniknya (Roles & Responsibilities) lalu memadukannya demi satu tujuan pasien.',
    },
  ],
  cheatTableHead: ['Bab UAS KDK', 'Kata Kunci Kasus di Soal', 'Konsep / Jawaban Kunci'],
  cheatTableRows: [
    ['TM 9 · Etika PPNI/ICN', 'Autonomy, Beneficence, Non-Maleficence, Veracity, Fidelity', 'Beneficence=berbuat baik aktif · Non-Maleficence=cegah bahaya · Fidelity=tepati janji'],
    ['TM 10 · Legal UU 17/23', 'STR, SIPP, SKP, Informed Consent, 4 unsur kelalaian, delegasi', 'STR seumur hidup · SIPP 5 thn+SKP · Negligence: Duty–Breach–Causation–Damages'],
    ['TM 11 · Advokasi', 'Hak pilih pasien, kelompok rentan, paternalisme vs pemberdayaan', 'Advokasi=beri info jujur & bela hak pasien, BUKAN memaksakan kehendak perawat'],
    ['TM 12 · LKM 3 Dilema', 'DNR, tolak kemo, salah dosis Tranexamat 10×, TikTok ruang OK', 'DNR tetap dapat paliatif · Salah obat=tangani+open disclosure+IKP · Medsos OK=langgar rahasia'],
    ['TM 13 · Loss & Grief', 'Denial, Anger, Bargaining, Depression, Acceptance, antisipatif', 'DABDA tidak harus linear · Validasi emosi tanpa kalimat klise · Pantau duka maladaptif'],
    ['TM 14 · LKM 4 Bullying', 'Cyberbullying, keluhan somatik pagi, enggan sekolah, self-harm', 'Jangan salahkan korban · Prioritas aman bila ada risiko self-harm · Libatkan guru BK & ortu'],
    ['TM 15 · IPE–CP', '4 domain IPEC, silo mentality, CPPT, multidisiplin vs IPC', 'IPC=tujuan bersama & peran jelas · Values, Roles, Communication, Teamwork'],
  ],
};

// 35 Soal UAS Sulit KDK (HOTS C4–C5)
// 7 Bab UAS (TM 9–15) × 5 Soal = 35 Soal | Panjang opsi A–E SAMA RATA | Gambar slide resmi KDK
export const kdkUas35Hard = [
  // ══ TM 9: Prinsip Moral, Etika & Kode Etik PPNI / ICN (Soal 1–5) ══
  {
    id: 1,
    tm: 9,
    materiTag: 'TM 9 · Etika & Kode Etik PPNI/ICN',
    materiSub: 'Konflik Prinsip Autonomy vs Beneficence',
    topic: 'Dilema Prinsip Bioetika',
    image: '/assets/kdk/tm09-icn-values.png',
    imageCaption: 'Nilai profesional keperawatan berdasarkan ICN Code of Ethics.',
    text: 'Seorang pasien dewasa sadar penuh dengan anemia berat menolak transfusi darah karena keyakinan agamanya, padahal dokter dan perawat tahu transfusi akan menyelamatkan nyawanya. Dua prinsip etika keperawatan yang paling langsung berbenturan pada situasi dilema tersebut adalah…',
    options: [
      'Prinsip Fidelity menepati janji jadwal tindakan berbenturan dengan prinsip Justice pembagian stok darah',
      'Prinsip Autonomy menghormati hak pilih klien berbenturan dengan prinsip Beneficence berbuat baik menyelamatkan',
      'Prinsip Confidentiality menjaga rahasia medis berbenturan dengan prinsip Veracity menyampaikan fakta diagnosis',
      'Prinsip Accountability tanggung gugat tindakan berbenturan dengan prinsip Non-Maleficence mencegah nyeri suntik',
      'Prinsip Justice keadilan akses layanan berbenturan dengan prinsip Confidentiality privasi keyakinan pasien',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nPasien dewasa kompeten menggunakan hak menentukan nasib sendiri (Autonomy), sedangkan tenaga kesehatan terdorong melakukan tindakan medis terbaik menyelamatkan nyawa (Beneficence). Memetakan benturan prinsip ini adalah langkah awal penyelesaian dilema etis.',
  },
  {
    id: 2,
    tm: 9,
    materiTag: 'TM 9 · Etika & Kode Etik PPNI/ICN',
    materiSub: 'Veracity vs Fidelity dalam Praktik Klinis',
    topic: 'Pembeda Prinsip Kejujuran & Komitmen',
    text: 'Seorang perawat berjanji akan kembali ke kamar pasien pascaoperasi dalam 15 menit untuk mengevaluasi ulang skala nyeri setelah memberikan analgesik. Meski bangsal sedang sibuk, perawat tetap kembali tepat waktu sesuai komitmennya. Prinsip etika yang paling spesifik diwujudkan perawat tersebut adalah…',
    options: [
      'Veracity, yaitu menyampaikan seluruh data hasil pemeriksaan laboratorium kepada keluarga secara terbuka',
      'Autonomy, yaitu menyerahkan sepenuhnya penentuan dosis obat antinyeri kepada keputusan pribadi pasien',
      'Justice, yaitu membagi seluruh persediaan obat analgesik secara merata tanpa melihat skala nyeri pasien',
      'Confidentiality, yaitu menyimpan riwayat nyeri pascaoperasi klien agar tidak diketahui tim medis lainnya',
      'Fidelity, yaitu menepati janji dan komitmen profesional sehingga membangun kepercayaan terapeutik klien',
    ],
    correct: 4,
    explanation:
      'PEMBAHASAN:\nFidelity berarti setia pada komitmen, menepati janji profesional, dan konsisten dalam asuhan. Berbeda dengan Veracity yang berfokus pada kejujuran informasi.',
  },
  {
    id: 3,
    tm: 9,
    materiTag: 'TM 9 · Etika & Kode Etik PPNI/ICN',
    materiSub: '5 Pilar Kode Etik PPNI',
    topic: 'Hubungan Perawat dan Teman Sejawat',
    image: '/assets/kdk/tm09-kode-etik-ppni.png',
    imageCaption: 'Lima ruang lingkup tanggung jawab dalam Kode Etik Keperawatan PPNI.',
    text: 'Seorang perawat mengetahui rekan sejawatnya datang dinas malam dalam kondisi mengantuk berat dan hampir mencampur dua jenis cairan infus berbahaya bagi pasien ICU. Ia segera mengambil alih pengecekan secara tenang, mencegah kesalahan, lalu melaporkan kondisi kelelahan tim kepada kepala ruang. Tindakan ini mencerminkan pilar Kode Etik PPNI…',
    options: [
      'Perawat dan Masyarakat, karena berfokus utama pada edukasi kebersihan lingkungan permukiman warga sekitar',
      'Perawat dan Profesi semata, karena tujuannya memperjuangkan kenaikan tunjangan lembur shift malam perawat',
      'Perawat dan Teman Sejawat sekaligus Klien, karena melindungi pasien dari praktik tak aman rekan kerja',
      'Perawat dan Pemerintah, karena hanya berkaitan dengan pencatatan pajak penghasilan tenaga kesehatan',
      'Perawat dan Lembaga Pendidikan, karena hanya menyangkut evaluasi nilai praktik klinik mahasiswa baru',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nKode Etik PPNI mewajibkan perawat memelihara hubungan baik dengan sejawat SEKALIGUS bertindak melindungi klien dari tenaga kesehatan yang memberikan pelayanan tidak kompeten, tidak etis, atau tidak aman.',
  },
  {
    id: 4,
    tm: 9,
    materiTag: 'TM 9 · Etika & Kode Etik PPNI/ICN',
    materiSub: 'Prinsip Justice & Nondiskriminasi Layanan',
    topic: 'Keadilan Alokasi Asuhan',
    text: 'Di instalasi gawat darurat, dua pasien tiba bersamaan: seorang petani peserta BPJS kelas III dengan sesak berat dan saturasi 86%, serta seorang pejabat lokal dengan luka gores ringan di tangan yang meminta didahulukan. Keputusan perawat mendahulukan petani berdasarkan triase mencerminkan prinsip…',
    options: [
      'Justice, yaitu mengalokasikan prioritas asuhan secara adil berdasarkan kebutuhan klinis tanpa diskriminasi status',
      'Fidelity, yaitu mendahulukan pasien yang sebelumnya pernah membuat janji bertemu di poliklinik rawat jalan',
      'Veracity, yaitu mengungkapkan kondisi keuangan setiap pasien secara terbuka di hadapan ruang tunggu IGD',
      'Confidentiality, yaitu menyembunyikan identitas jabatan publik dari pencatatan sistem registrasi gawat darurat',
      'Paternalism, yaitu mengabaikan seluruh keluhan pasien mampu demi menunjukkan wibawa tenaga keperawatan',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nPrinsip Justice menuntut perlakuan adil dan bebas diskriminasi status sosial-ekonomi, di mana prioritas layanan gawat darurat ditetapkan objektif berdasarkan urgensi kebutuhan klinis (triase).',
  },
  {
    id: 5,
    tm: 9,
    materiTag: 'TM 9 · Etika & Kode Etik PPNI/ICN',
    materiSub: 'Non-Maleficence vs Beneficence pada Mobilisasi',
    topic: 'Pencegahan Bahaya Klinis',
    text: 'Seorang perawat menahan diri untuk tidak langsung memindahkan pasien jatuh dengan kecurigaan fraktur servikal sebelum memasang penyangga leher dan teknik log-roll bersama tim, meski keluarga mendesak pasien segera diangkat ke kursi. Prinsip etika paling dominan yang melandasi keputusan perawat tersebut adalah…',
    options: [
      'Autonomy, yaitu membiarkan keluarga mengangkat tubuh pasien secara bebas sesuai keyakinan budaya masing-masing',
      'Veracity, yaitu menceritakan detail mekanisme kecelakaan lalu lintas pasien kepada para pengunjung ruangan',
      'Fidelity, yaitu menuruti seluruh permintaan mendesak anggota keluarga meskipun bertentangan dengan standar aman',
      'Non-Maleficence, yaitu mencegah cedera medula spinalis lebih parah akibat mobilisasi yang tidak aman',
      'Confidentiality, yaitu menjaga agar foto rontgen tulang leher tidak dilihat oleh dokter penanggung jawab',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nNon-Maleficence ("first, do no harm") mewajibkan perawat mencegah kerusakan atau kecacatan sekunder (seperti cedera medula spinalis akibat pemindahan tidak terimobilisasi) sebelum melakukan tindakan lebih lanjut.',
  },

  // ══ TM 10: Aspek Legal Keperawatan (UU No. 17/2023 & PP No. 28/2024) (Soal 6–10) ══
  {
    id: 6,
    tm: 10,
    materiTag: 'TM 10 · Aspek Legal UU 17/2023',
    materiSub: 'Masa Berlaku STR Seumur Hidup & SIPP 5 Tahun',
    topic: 'Regulasi Registrasi & Perizinan',
    text: 'Seorang perawat yang sudah lima tahun praktik di rumah sakit bingung apakah harus memperpanjang STR dan SIPP sekaligus sesuai ketentuan UU Kesehatan No. 17 Tahun 2023. Penjelasan legal yang paling akurat adalah…',
    options: [
      'Baik STR maupun SIPP wajib diperpanjang setiap dua tahun sekali melalui ujian kompetensi ulang di kampus',
      'STR berlaku seumur hidup, sedangkan SIPP wajib diperpanjang setiap lima tahun dengan pemenuhan kecukupan SKP',
      'SIPP berlaku seumur hidup sejak lulus profesi, sedangkan STR harus diperbarui setiap tahun oleh direktur RS',
      'Keduanya tidak lagi diperlukan bagi perawat rumah sakit pemerintah asalkan memiliki ijazah sarjana keperawatan',
      'STR hanya berlaku selama tiga tahun pertama bekerja dan otomatis gugur bila perawat pindah ruang rawat inap',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nBerdasarkan UU Kesehatan No. 17 Tahun 2023 dan aturan pelaksananya (PP No. 28 Tahun 2024), STR diterbitkan Konsil dan berlaku SEUMUR HIDUP, sedangkan SIP (SIPP) tetap berlaku 5 tahun dan diperpanjang dengan pemenuhan Satuan Kredit Profesi (SKP) serta syarat tempat praktik.',
  },
  {
    id: 7,
    tm: 10,
    materiTag: 'TM 10 · Aspek Legal UU 17/2023',
    materiSub: '4 Unsur Pembuktian Kelalaian (Malpraktik)',
    topic: 'Unsur Negligence dalam Hukum Kesehatan',
    text: 'Seorang perawat lupa menaikkan pagar pengaman tempat tidur pasien lansia berisiko jatuh tinggi (padahal SOP mewajibkannya), namun keluarga langsung melihatnya dan menaikkan pagar sehingga pasien sama sekali tidak jatuh atau terluka. Berdasarkan 4 unsur hukum kelalaian (negligence), unsur yang TIDAK terpenuhi sehingga tidak timbul gugatan ganti rugi malpraktik adalah…',
    options: [
      'Duty, karena perawat dianggap tidak memiliki kewajiban hukum menjaga keselamatan pasien di jam dinasnya',
      'Breach of Duty, karena lupa menaikkan pagar tempat tidur tidak pernah dianggap sebagai pelanggaran SOP ruangan',
      'Informed Consent, karena pasien lansia belum menandatangani surat persetujuan pemasangan pagar tempat tidur',
      'Accountability, karena perawat baru di bawah dua tahun masa kerja selalu kebal terhadap evaluasi keselamatan',
      'Damages (kerugian nyata), karena meskipun terjadi kelalaian kewajiban, tidak timbul cedera fisik pada pasien',
    ],
    correct: 4,
    explanation:
      'PEMBAHASAN:\nEmpat unsur kelalaian hukum (malpraktik) harus terpenuhi seluruhnya: Duty, Breach of Duty, Causation, dan Damages. Pada kasus ini terjadi pelanggaran SOP (near miss / KNC) yang wajib dilaporkan untuk perbaikan mutu, namun unsur Damages (cedera/kerugian nyata) tidak terjadi.',
  },
  {
    id: 8,
    tm: 10,
    materiTag: 'TM 10 · Aspek Legal UU 17/2023',
    materiSub: 'Pelimpahan Wewenang Delegatif vs Mandat',
    topic: 'Batas Tanggung Jawab Hukum Pelimpahan',
    text: 'Dokter memberikan pelimpahan wewenang secara tertulis kepada perawat terlatih untuk melakukan tindakan medis tertentu, dengan tanggung jawab pelaksanaan tetap berada pada dokter pemberi perintah di bawah pengawasannya. Jenis pelimpahan wewenang tersebut menurut hukum keperawatan adalah…',
    options: [
      'Pelimpahan delegatif, karena seluruh tanggung jawab hukum dan profesional berpindah penuh kepada penerima tugas',
      'Kewenangan mandiri keperawatan, karena tindakan medis invasif otomatis menjadi bagian asuhan dasar tanpa instruksi',
      'Pelimpahan mandat, karena wewenang diberikan kepada tenaga kesehatan di bawah pengawasan dan tanggung jawab pemberi',
      'Pelimpahan lisan darurat, karena tidak memerlukan pencatatan tertulis maupun pengawasan dokter penanggung jawab',
      'Pelimpahan administratif, karena hanya berkaitan dengan pemindahan berkas rekam medis antarbangsal rawat inap',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nDalam hukum kesehatan Indonesia, pelimpahan wewenang dibagi dua: Delegatif (disertai pelimpahan tanggung jawab kepada penerima yang kompeten) dan Mandat (diberikan di bawah pengawasan dengan tanggung jawab tetap berada pada pemberi mandat).',
  },
  {
    id: 9,
    tm: 10,
    materiTag: 'TM 10 · Aspek Legal UU 17/2023',
    materiSub: 'Pengecualian Informed Consent Gawat Darurat',
    topic: 'Persetujuan Tindakan Penyelamatan Nyawa',
    text: 'Seorang korban kecelakaan tunggal dibawa warga ke IGD dalam keadaan tidak sadar, perdarahan masif, tanpa identitas, dan tanpa keluarga yang dapat dihubungi. Untuk menyelamatkan nyawa pasien segera, tindakan medis dan keperawatan darurat tetap dilakukan. Dasar hukum paling tepat yang membenarkan langkah tersebut adalah…',
    options: [
      'Dalam kondisi gawat darurat penyelamatan nyawa, tindakan boleh dilakukan tanpa informed consent dahulu lalu didokumentasikan',
      'Setiap warga yang mengantar korban otomatis berhak menandatangani surat persetujuan operasi sebagai wali sah',
      'Tenaga kesehatan wajib menunda seluruh tindakan infus dan resusitasi hingga polisi menemukan alamat keluarga korban',
      'Persetujuan lisan dari petugas keamanan rumah sakit sudah setara hukum dengan persetujuan tertulis pasien sadar',
      'Pasien tidak sadar dianggap otomatis melepaskan seluruh hak hukum dan kerahasiaan rekam medisnya di rumah sakit',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nUU Kesehatan mengecualikan kewajiban informed consent sebelumnya pada keadaan gawat darurat untuk menyelamatkan nyawa dan mencegah kecacatan, dengan kewajiban memberi penjelasan kepada pasien/keluarga setelah kondisi teratasi serta mendokumentasikannya lengkap.',
  },
  {
    id: 10,
    tm: 10,
    materiTag: 'TM 10 · Aspek Legal UU 17/2023',
    materiSub: 'Standar Legal Dokumentasi Rekam Medis',
    topic: 'Koreksi Kesalahan Pencatatan Legal',
    text: 'Saat mengisi catatan perkembangan pasien di lembar rekam medis kertas, perawat keliru menuliskan angka tekanan darah 180/100 padahal hasil sebenarnya 120/80 mmHg. Cara perbaikan catatan yang sah secara hukum agar tidak merusak integritas rekam medis adalah…',
    options: [
      'Menghapus angka keliru menggunakan cairan koreksi (tip-ex) tebal lalu menimpanya dengan angka tekanan darah baru',
      'Membiarkan angka 180/100 tetap tertulis tanpa perbaikan agar tidak menimbulkan kecurigaan saat audit berkas',
      'Merobek seluruh halaman rekam medis hari tersebut lalu menyalin ulang catatan dari awal pada lembar kosong baru',
      'Mencoret satu garis lurus rapi agar tulisan lama tetap terbaca, menuliskan data benar, disertai tanggal dan paraf',
      'Menghitamkan angka keliru sampai tidak bisa dikenali lagi lalu menambahkan catatan perbaikan di balik kertas',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nRekam medis adalah alat bukti hukum. Merobek halaman, menghapus dengan tip-ex, atau menghitamkan tulisan memicu dugaan pemalsuan bukti. Standar legal: satu garis coret rapi (tetap terbaca), tulis koreksi akurat, cantumkan tanggal/jam dan paraf/nama terang.',
  },

  // ══ TM 11: Advokasi dalam Praktik Keperawatan (Soal 11–15) ══
  {
    id: 11,
    tm: 11,
    materiTag: 'TM 11 · Advokasi Keperawatan',
    materiSub: 'Advokasi Sejati vs Paternalisme',
    topic: 'Batas Peran Perawat Advokat',
    image: '/assets/kdk/tm11-ruang-lingkup.png',
    imageCaption: 'Ruang lingkup peran advokasi perawat bagi klien, keluarga, dan masyarakat.',
    text: 'Seorang pasien pasca-diagnosis tumor jinak bingung memilih antara operasi segera atau observasi berkala karena dokter tadi menjelaskan terlalu cepat memakai istilah teknis. Tindakan perawat yang paling tepat mencerminkan peran advokasi sejati (bukan paternalisme) adalah…',
    options: [
      'Memilihkan opsi operasi secara tegas untuk pasien karena menurut pengalaman perawat itu jalan paling aman',
      'Memfasilitasi penjelasan ulang berbahasa sederhana dari dokter dan mendampingi pasien menimbang kedua pilihan',
      'Menyarankan pasien langsung pulang mencari pengobatan alternatif agar tidak bingung mendengar saran rumah sakit',
      'Meminta keluarga menandatangani surat persetujuan operasi diam-diam saat pasien sedang tertidur di ruang rawat',
      'Menolak membantu pertanyaan pasien karena seluruh penjelasan risiko pilihan terapi hanya menjadi tugas dokter',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nAdvokasi bukan memutuskan atas nama pasien kompeten (paternalisme), melainkan memberdayakan pasien agar memperoleh informasi jelas bebas jargon, menjembatani dialog dengan dokter, dan menghormati keputusan sadar pasien.',
  },
  {
    id: 12,
    tm: 11,
    materiTag: 'TM 11 · Advokasi Keperawatan',
    materiSub: 'Bentuk Advokasi pada Kelompok Rentan',
    topic: 'Perlindungan Pasien Tidak Mampu Bersuara',
    image: '/assets/kdk/tm11-bentuk-advokasi.png',
    imageCaption: 'Bentuk-bentuk advokasi keperawatan dalam melindungi hak pasien rentan.',
    text: 'Seorang pasien lansia tanpa keluarga dengan gangguan bicara pasca-stroke tampak meringis kesakitan dan memegang luka tekan setiap kali posisi tubuhnya diubah, tetapi jadwal analgesiknya belum ditinjau ulang selama dua hari. Bentuk advokasi keperawatan prioritas yang harus dilakukan perawat adalah…',
    options: [
      'Menunggu pasien mampu menyebutkan angka skala nyeri secara verbal sebelum berani melapor kepada dokter jaga',
      'Mencatat bahwa pasien tampak rewel tanpa melakukan pengkajian ulang karena usia lanjut memang identik dengan nyeri',
      'Mengurangi frekuensi perubahan posisi tubuh pasien agar pasien tidak lagi tampak meringis saat disentuh perawat',
      'Memberikan obat antinyeri golongan narkotika secara mandiri tanpa resep dokter demi menghemat waktu tunggu visite',
      'Mengukur nyeri memakai instrumen nonverbal valid lalu melaporkan SBAR ke dokter untuk meninjau ulang terapi nyeri',
    ],
    correct: 4,
    explanation:
      'PEMBAHASAN:\nPasien lansia afasia adalah kelompok rentan yang tidak dapat menyuarakan hak bebas nyerinya sendiri. Perawat menjalankan advokasi dengan mengkaji nyeri lewat skala perilaku/nonverbal yang objektif lalu memperjuangkan penyesuaian terapi nyeri kepada dokter secara profesional.',
  },
  {
    id: 13,
    tm: 11,
    materiTag: 'TM 11 · Advokasi Keperawatan',
    materiSub: 'Strategi Advokasi Tingkat Komunitas & Kebijakan',
    topic: 'Advokasi Kesehatan Publik Agronursing',
    image: '/assets/kdk/tm11-strategi-advokasi.png',
    imageCaption: 'Strategi advokasi keperawatan dari tingkat klinis hingga kebijakan komunitas.',
    text: 'Perawat puskesmas mencatat lonjakan kasus keracunan pestisida pada buruh tani perempuan di tiga desa karena pemilik lahan tidak menyediakan tempat cuci tangan dan APD dasar di area kebun. Strategi advokasi tingkat komunitas yang paling berdampak sistemik adalah…',
    options: [
      'Menyalahkan buruh tani perempuan di balai desa karena mau bekerja di kebun tanpa membeli masker sendiri',
      'Menyimpan seluruh data keracunan dalam arsip rahasia puskesmas agar tidak mengganggu hubungan bisnis perkebunan',
      'Menyajikan data kasus klinis kepada pemerintah desa dan pemilik lahan untuk menyusun aturan penyediaan fasilitas K3',
      'Hanya mengobati gejala mual pasien yang datang ke IGD tanpa pernah menelusuri kondisi lingkungan kerja mereka',
      'Mengunggah identitas lengkap buruh tani yang keracunan ke media sosial pribadi untuk memicu kemarahan warganet',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nAdvokasi komunitas berbasis data (evidence-based advocacy) melampaui pengobatan kuratif individu dengan menggerakkan pemangku kebijakan desa dan pemilik lahan menyediakan sarana K3 (air cuci tangan, APD) guna melindungi kelompok pekerja rentan.',
  },
  {
    id: 14,
    tm: 11,
    materiTag: 'TM 11 · Advokasi Keperawatan',
    materiSub: 'Moral Courage & Hambatan Advokasi Klinis',
    topic: 'Menjaga Keselamatan dari Prosedur Berisiko',
    text: 'Di ruang tindakan, seorang dokter muda tampak hendak memasang kateter urin tanpa sarung tangan steril karena terburu-buru mengejar jadwal lain. Hambatan hierarki membuat mahasiswa perawat ragu berbicara. Tindakan advokasi berbasis keberanian moral (moral courage) yang paling tepat adalah…',
    options: [
      'Menyodorkan paket sarung tangan steril secara sopan dan asertif sambil mengingatkan prinsip pencegahan infeksi pasien',
      'Membiarkan pemasangan berlangsung terlebih dahulu agar dokter muda tidak merasa tersinggung di hadapan pasien',
      'Mengkritik keras kompetensi dokter muda tersebut di depan pasien agar pasien menolak dilayani oleh dokter itu',
      'Keluar meninggalkan ruang tindakan tanpa membantu karena kesalahan sterilitas menjadi tanggung jawab pribadi dokter',
      'Mengganti catatan tindakan di rekam medis seolah-olah seluruh prosedur telah berjalan menggunakan teknik steril',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nMoral courage dalam advokasi berarti berani menyuarakan keselamatan pasien melampaui rasa segan hierarki secara profesional, asertif, dan solutif (menyediakan sarung tangan steril langsung tanpa mempermalukan rekan).',
  },
  {
    id: 15,
    tm: 11,
    materiTag: 'TM 11 · Advokasi Keperawatan',
    materiSub: 'Advokasi Hak Privasi & Martabat Pasien',
    topic: 'Perlindungan Martabat Fisik di Bangsal',
    text: 'Saat visite pendidikan di ruang rawat kelas umum, rombongan besar mahasiswa membuka selimut pasien perempuan untuk melihat luka operasi abdomen tanpa menutup tirai pembatas dan tanpa meminta izin terlebih dahulu. Pasien tampak menunduk malu dan tegang. Respons advokasi perawat penanggung jawab ruangan yang paling tepat adalah…',
    options: [
      'Meminta pasien memaklumi situasi tersebut karena rumah sakit pendidikan memang mewajibkan pasien menjadi bahan belajar',
      'Membiarkan visite berjalan cepat hingga selesai lalu baru meminta maaf secara berbisik setelah rombongan pergi',
      'Menegur pasien karena seharusnya ia sudah memakai pakaian khusus yang tertutup sebelum jadwal visite pagi dimulai',
      'Segera menutup tirai privasi, merapikan selimut, meminta izin pasien dengan hormat, dan membatasi jumlah pengamat',
      'Mengusir seluruh mahasiswa secara kasar keluar bangsal di depan pasien sambil membatalkan seluruh jadwal praktik',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nHak privasi tubuh dan martabat pasien tetap melekat penuh di rumah sakit pendidikan. Perawat advokat segera melindungi privasi fisik (menutup tirai, meminta persetujuan eksplisit pasien, dan mengatur tata tertib observasi) secara profesional.',
  },

  // ══ TM 12: LKM 3 Dilema Etis-Legal Klinis (Soal 16–20) ══
  {
    id: 16,
    tm: 12,
    materiTag: 'TM 12 · LKM 3 Dilema Etis-Legal',
    materiSub: 'Kasus DNR & Kelanjutan Perawatan Paliatif',
    topic: 'Makna Benar Status DNR',
    text: 'Seorang pasien kanker stadium akhir di ICU memiliki formulir Do Not Resuscitate (DNR) sah yang ditandatangani keluarga dan dokter. Seorang perawat baru mengira status DNR berarti obat pereda nyeri, perawatan mulut, dan pengubahan posisi pasien juga dihentikan. Pelurusan konsep etis-legal LKM 3 yang paling tepat adalah…',
    options: [
      'Status DNR memang menghentikan seluruh intervensi medis maupun keperawatan dasar kecuali pemantauan layar monitor',
      'Status DNR hanya membatasi resusitasi jantung-paru saat henti napas/jantung, sedangkan asuhan paliatif tetap penuh',
      'Status DNR otomatis mencabut hak pasien mendapatkan kunjungan keluarga dan pendampingan rohaniawan di ruang ICU',
      'Status DNR mengizinkan perawat memberikan obat penenang dosis mematikan agar pasien tidak merasakan nyeri lagi',
      'Status DNR hanya berlaku secara lisan di ruang ICU dan otomatis batal bila dokter jaga berganti pada shift malam',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nDNR hanya berarti tidak dilakukan CPR/resusitasi bila terjadi henti jantung-napas, BUKAN pengabaian (do not treat). Perawat wajib terus memberikan perawatan paliatif penuh: kontrol nyeri, kenyamanan fisik, kebersihan, dan dukungan psikospiritual.',
  },
  {
    id: 17,
    tm: 12,
    materiTag: 'TM 12 · LKM 3 Dilema Etis-Legal',
    materiSub: 'Kasus Kesalahan Obat Tranexamat 10× Dosis',
    topic: 'Keselamatan Obat, Open Disclosure & IKP',
    text: 'Mengacu pada pembelajaran kasus kesalahan dosis obat injeksi 10 kali lipat (seperti kasus asam traneksamat), apabila seorang perawat menyadari baru saja terjadi kesalahan pemberian dosis obat berisiko tinggi, urutan tindakan etis-legal paling tepat adalah…',
    options: [
      'Menyembunyikan ampul bekas di tempat sampah luar lalu berharap tubuh pasien mampu menoleransi kelebihan dosis',
      'Menunggu pergantian shift berikutnya agar kesalahan dosis tersebut ditemukan dan dilaporkan oleh rekan shift pagi',
      'Mengubah angka dosis pada catatan rekam medis agar sesuai resep dokter lalu memantau pasien diam-diam sendiri',
      'Menyalahkan petugas farmasi di hadapan keluarga pasien terlebih dahulu sebelum memeriksa tanda vital pasien',
      'Segera mengkaji kondisi pasien, melapor cepat ke dokter untuk antidotum/penanganan, bersikap jujur, dan mengisi IKP',
    ],
    correct: 4,
    explanation:
      'PEMBAHASAN:\nDalam budaya keselamatan pasien dan etika Veracity–Accountability: prioritas #1 adalah keselamatan pasien segera (pengkajian & kolaborasi dokter), diikuti keterbukaan jujur (open disclosure) dan pelaporan Insiden Keselamatan Pasien (IKP) untuk analisis akar masalah (RCA) tanpa menyembunyikan data.',
  },
  {
    id: 18,
    tm: 12,
    materiTag: 'TM 12 · LKM 3 Dilema Etis-Legal',
    materiSub: 'Kasus Konten Media Sosial di Ruang Operasi (OK)',
    topic: 'Pelanggaran Privasi & Etika Digital',
    image: '/assets/kdk/tm09-kasus-medsos-1.png',
    imageCaption: 'Ilustrasi analisis kasus pelanggaran etika media sosial di layanan kesehatan.',
    text: 'Pada bedah kasus LKM 3 mengenai tenaga kesehatan yang merekam video konten TikTok di dalam ruang tindakan/operasi saat pasien berada di bawah pengaruh anestesi, pelanggaran etik dan legal paling fundamental dari perilaku tersebut adalah…',
    options: [
      'Kesalahan teknis semata berupa penggunaan kamera ponsel yang menurunkan kualitas pencahayaan lampu meja operasi',
      'Pelanggaran ringan disiplin jam istirahat yang cukup diselesaikan dengan menghapus video setelah tujuh hari tayang',
      'Pelanggaran berat privasi, kerahasiaan, martabat pasien rentan tak sadar, serta norma profesionalisme tenaga kesehatan',
      'Tindakan yang dapat dibenarkan secara hukum selama nama lengkap pasien tidak dicantumkan pada takarir unggahan',
      'Bentuk edukasi kesehatan modern yang sah dilakukan kapan saja tanpa perlu meminta persetujuan manajemen maupun pasien',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nPasien di bawah anestesi berada dalam kondisi sangat rentan dan tidak mampu memberikan persetujuan maupun melindungi privasinya. Merekam konten di ruang operasi melanggar kerahasiaan medis, hak martabat pasien, Kode Etik PPNI, dan ketentuan perlindungan data/hukum kesehatan.',
  },
  {
    id: 19,
    tm: 12,
    materiTag: 'TM 12 · LKM 3 Dilema Etis-Legal',
    materiSub: 'Kasus Penolakan Kemoterapi & Kompetensi Klien',
    topic: 'Menghormati Keputusan Terinformasi Klien',
    text: 'Seorang ibu 52 tahun dengan kanker payudara stadium III yang sadar penuh menolak kemoterapi lanjutan karena trauma efek samping mual hebat dan memilih fokus pada perawatan paliatif di rumah. Anaknya mendesak perawat memaksa ibunya tetap dikemoterapi. Langkah penyelesaian etis perawat yang paling tepat adalah…',
    options: [
      'Memastikan ibu paham risiko medis dan opsi pereda mual, memfasilitasi dialog keluarga, lalu menghormati otonominya',
      'Menyetujui permintaan anak dengan mencampurkan obat sitotoksik diam-diam ke dalam infus vitamin harian pasien',
      'Meminta surat pernyataan dari kepala desa untuk mencabut hak hukum ibu karena keputusannya dianggap tidak rasional',
      'Menolak memberikan perawatan kontrol nyeri di rumah apabila ibu tetap tidak mau menandatangani jadwal kemoterapi',
      'Menyuruh sang anak memutuskan sendiri terapi ibunya karena keluarga muda dinilai lebih memahami ilmu kedokteran',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nPasien dewasa yang sadar dan kompeten berhak menolak terapi medis. Perawat menggali akar ketakutannya (mual hebat bisa dikelola antiemetik modern), memastikan pemahaman utuh tanpa paksaan, memfasilitasi komunikasi keluarga, dan tetap mendukung perawatan paliatif bermartabat bila pasien mantap menolak.',
  },
  {
    id: 20,
    tm: 12,
    materiTag: 'TM 12 · LKM 3 Dilema Etis-Legal',
    materiSub: 'Peran Komite Etik & Langkah Keputusan Etis',
    topic: 'Eskalasi Dilema Etis Kompleks',
    image: '/assets/kdk/tm09-kasus-medsos-2.png',
    imageCaption: 'Refleksi dampak etis-legal pelanggaran profesionalisme keperawatan.',
    text: 'Ketika tim dokter, perawat, dan keluarga besar pasien koma berkepanjangan tetap menemui jalan buntu tajam mengenai penghentian alat bantu napas mekanik meski sudah dilakukan beberapa kali pertemuan keluarga, mekanisme institusional paling tepat untuk membantu resolusi dilema etis tersebut adalah…',
    options: [
      'Menyerahkan keputusan akhir sepenuhnya kepada perawat shift malam yang sedang bertugas menjaga pasien saat itu',
      'Mencabut alat bantu napas sementara selama satu jam guna menguji apakah keluarga akhirnya bersedia menyetujui',
      'Melakukan pemungutan suara informal di antara seluruh pasien kamar sebelah untuk menentukan langkah paling bijak',
      'Merujuk kasus ke Komite Etik dan Hukum Rumah Sakit guna peninjauan objektif lintas disiplin berbasis regulasi',
      'Mengunggah kronologi dilema keluarga tersebut ke forum internet guna meminta pendapat hukum masyarakat umum',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nPada dilema etis-legal tingkat tinggi yang menemui jalan buntu (seperti withdrawal of life support), Komite Etik dan Hukum Rumah Sakit berperan memberikan konsultasi objektif berbasis prinsip bioetik, klinis, dan regulasi hukum yang berlaku.',
  },

  // ══ TM 13: Konsep Kehilangan & Berduka (Kübler-Ross & NANDA–NOC–NIC) (Soal 21–25) ══
  {
    id: 21,
    tm: 13,
    materiTag: 'TM 13 · Kehilangan & Berduka',
    materiSub: 'Identifikasi 5 Tahap Kübler-Ross (Bargaining)',
    topic: 'Fase Berduka DABDA',
    image: '/assets/kdk/tm13-kubler-ross.png',
    imageCaption: 'Lima tahapan respons berduka menurut Elisabeth Kübler-Ross (DABDA).',
    text: 'Seorang ayah yang baru mengetahui putranya mengalami gagal ginjal terminal berkata lirih kepada perawat, "Ya Tuhan, seandainya saya boleh menukar ginjal saya hari ini dan berjanji berhenti merokok selamanya, asalkan anak saya bisa kuliah sampai wisuda tahun depan." Tahap berduka Kübler-Ross yang sedang dialami ayah tersebut adalah…',
    options: [
      'Denial, karena ia menolak mentah-mentah seluruh hasil pemeriksaan laboratorium gagal ginjal milik anaknya',
      'Bargaining, karena ia berusaha melakukan tawar-menawar syarat tertentu demi menunda atau mengubah kenyataan pahit',
      'Anger, karena ia melampiaskan kekesalan agresif terhadap tenaga kesehatan yang merawat putranya di bangsal',
      'Depression, karena ia menarik diri total dari lingkungan, menolak berbicara, dan merasa seluruh harapan telah hilang',
      'Acceptance, karena ia sudah berdamai penuh dan mulai menyusun rencana hidup baru secara tenang bersama keluarga',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nKalimat bernada "seandainya...", "janji akan berubah asalkan..." merupakan ciri khas tahap Bargaining (tawar-menawar) dalam model Kübler-Ross sebagai upaya psikologis menegosiasikan penundaan atau perubahan kehilangan.',
  },
  {
    id: 22,
    tm: 13,
    materiTag: 'TM 13 · Kehilangan & Berduka',
    materiSub: 'Asuhan Keperawatan pada Fase Anger',
    topic: 'Respons Terapeutik Terhadap Kemarahan Duka',
    image: '/assets/kdk/tm13-askep-nanda.png',
    imageCaption: 'Kerangka asuhan keperawatan NANDA–NOC–NIC pada klien kehilangan & berduka.',
    text: 'Dua hari setelah amputasi kaki akibat komplikasi diabetes, seorang pasien membanting nampan makan dan berteriak bahwa perawat serta dokter tidak becus sehingga kakinya hilang. Intervensi keperawatan NIC yang paling tepat menghadapi respons fase Anger tersebut adalah…',
    options: [
      'Membalas dengan nada tegas bahwa amputasi terjadi murni akibat kesalahan pasien sendiri yang jarang minum obat',
      'Menghibur pasien dengan berkata bahwa banyak orang lain yang kehilangan kedua kakinya namun tetap bisa tertawa',
      'Meninggalkan pasien sendirian sepanjang hari tanpa kunjungan sampai ia meminta maaf tertulis kepada seluruh perawat',
      'Meminta dokter segera memberikan obat tidur dosis tinggi agar pasien tidak lagi mampu mengekspresikan emosinya',
      'Tetap tenang, memastikan keamanan fisik, mengakui rasa marahnya sebagai reaksi wajar kehilangan, lalu mendengarkan',
    ],
    correct: 4,
    explanation:
      'PEMBAHASAN:\nKemarahan pada tahap Anger sering terproyeksi ke tenaga kesehatan. Perawat tidak mengambilnya secara personal, tetap menjaga keselamatan lingkungan, memvalidasi perasaan kehilangan tanpa menghakimi, serta hadir tenang mendengarkan.',
  },
  {
    id: 23,
    tm: 13,
    materiTag: 'TM 13 · Kehilangan & Berduka',
    materiSub: 'Berduka Antisipatif vs Berduka Terkomplikasi',
    topic: 'Deteksi Duka Maladaptif',
    text: 'Delapan belas bulan setelah kematian istrinya, seorang pria 60 tahun masih menata piring makan sang istri setiap malam, menolak membersihkan kamar sama sekali, berhenti bekerja dari kebun, berat badan turun 10 kg, dan berulang kali menyatakan hidupnya tak lagi berguna. Kondisi ini paling tepat diklasifikasikan sebagai…',
    options: [
      'Berduka antisipatif, karena ia sedang mempersiapkan mental menghadapi kemungkinan kehilangan di masa mendatang',
      'Berduka normal fase penerimaan, karena menyimpan kebiasaan lama membuktikan ikatan kasih sayang yang sehat',
      'Berduka terkomplikasi (maladaptif), karena berlangsung berkepanjangan hingga melumpuhkan fungsi harian dan memicu putus asa',
      'Kehilangan maturasional ringan, karena perubahan peran keluarga di usia enam puluh tahun selalu bersifat wajar',
      'Fase denial akut jam pertama, karena pasien belum menerima surat keterangan kematian resmi dari pihak rumah sakit',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nBerduka terkomplikasi/maladaptif (complicated grief) ditandai respons duka intens yang menetap jauh melampaui rentang adaptasi wajar (>6–12 bulan), disertai gangguan berat fungsi sosial/pekerjaan, penurunan fisik drastis, dan keputusasaan sehingga butuh rujukan profesional.',
  },
  {
    id: 24,
    tm: 13,
    materiTag: 'TM 13 · Kehilangan & Berduka',
    materiSub: 'Kehilangan Aktual vs Kehilangan Persepsi',
    topic: 'Identifikasi Jenis Kehilangan',
    text: 'Seorang pasien perempuan yang baru sembuh total dari operasi pengangkatan rahim (histerektomi) secara fisik sudah pulih baik, namun ia menangis setiap malam karena merasa dirinya "bukan wanita seutuhnya lagi". Jenis kehilangan yang terutama dialami pasien tersebut adalah…',
    options: [
      'Kehilangan persepsi terkait citra tubuh dan makna feminitas yang bersifat subjektif namun sangat nyata baginya',
      'Kehilangan finansial sementara yang sepenuhnya dapat diselesaikan hanya dengan klaim asuransi kesehatan nasional',
      'Kehilangan antisipatif belaka karena tindakan operasi pengangkatan rahim belum pernah benar-benar dilaksanakan',
      'Kehilangan lingkungan fisik yang muncul akibat perpindahan tempat tinggal pasien dari desa menuju kota besar',
      'Kehilangan maturasional dini yang tidak memerlukan pengkajian psikososial karena luka operasi telah mengering',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nSelain kehilangan organ fisik (aktual), perasaan "bukan wanita seutuhnya" adalah kehilangan persepsi (perceived loss) yang bersifat internal/subjektif (harga diri, identitas feminin) tetapi berdampak psikologis sangat nyata dan wajib divalidasi perawat.',
  },
  {
    id: 25,
    tm: 13,
    materiTag: 'TM 13 · Kehilangan & Berduka',
    materiSub: 'Evaluasi Luaran NOC pada Asuhan Berduka',
    topic: 'Indikator Koping Adaptif Duka',
    text: 'Setelah tiga minggu pendampingan keperawatan pada keluarga yang berduka akibat kehilangan anak sulungnya, indikator luaran NOC (Resolusi Berduka) yang paling valid menunjukkan kemajuan proses berduka adaptif adalah…',
    options: [
      'Keluarga tidak pernah lagi menyebut nama almarhum dan membuang seluruh foto kenangan agar cepat melupakan',
      'Keluarga memilih mengurung diri penuh di dalam kamar sepanjang hari agar terhindar dari pertanyaan tetangga sekitar',
      'Keluarga selalu tersenyum ceria setiap bertemu tamu tanpa pernah mau menceritakan perasaannya kepada siapa pun',
      'Keluarga mampu mengekspresikan kesedihan secara sehat, menerima kenyataan kehilangan, dan kembali menjalani aktivitas harian',
      'Keluarga berhenti mengonsumsi makanan bergizi selama sebulan sebagai simbol kesetiaan terhadap mendiang anaknya',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nResolusi berduka sehat bukan berarti melupakan orang tercinta atau menekan tangis, melainkan mampu mengenang dengan hangat, mengekspresikan emosi secara wajar, menerima realitas kehilangan, serta perlahan kembali berfungsi dalam peran sosial dan perawatan diri.',
  },

  // ══ TM 14: LKM 4 Asuhan Berduka & Pencegahan Bullying Remaja (Soal 26–30) ══
  {
    id: 26,
    tm: 14,
    materiTag: 'TM 14 · LKM 4 Berduka & Bullying Remaja',
    materiSub: 'Deteksi Dini Tanda Somatik & Psikologis Bullying',
    topic: 'Pengkajian Remaja Korban Perundungan',
    text: 'Seorang siswi SMP 14 tahun dibawa ibunya ke puskesmas untuk ketiga kalinya dalam sebulan dengan keluhan sakit perut dan pusing hebat setiap Senin pagi, tetapi pemeriksaan fisik normal dan keluhan selalu hilang saat akhir pekan. Ia tampak murung, memeluk ponselnya erat, dan nilai rapornya merosot tajam. Pengkajian keperawatan prioritas yang paling tepat dilakukan perawat adalah…',
    options: [
      'Menyimpulkan siswi tersebut berpura-pura sakit lalu menasihati ibunya agar memaksanya berangkat sekolah hari ini',
      'Melakukan wawancara empatik di ruang privat menggali potensi perundungan sekolah, cyberbullying, dan keamanan psikologis',
      'Langsung meresepkan obat pencahar dosis tinggi karena keluhan sakit perut berulang pasti disebabkan pola makan buruk',
      'Meminta ibunya menyita ponsel siswi secara paksa di ruang periksa lalu membacakan semua pesannya dengan suara keras',
      'Menyarankan siswi segera pindah ke sekolah lain pada hari itu juga tanpa perlu menggali kronologi masalahnya',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nKeluhan somatik berulang tiap hari sekolah (mereda saat libur), penurunan prestasi, murung, dan gelisah terhadap ponsel merupakan red flags klasik perundungan/cyberbullying. Pengkajian dilakukan penuh empati di ruang aman tanpa menghakimi atau mempermalukan remaja.',
  },
  {
    id: 27,
    tm: 14,
    materiTag: 'TM 14 · LKM 4 Berduka & Bullying Remaja',
    materiSub: 'Karakteristik Khusus Cyberbullying Remaja',
    topic: 'Dampak Perundungan Digital 24 Jam',
    text: 'Mengapa cyberbullying pada remaja sering menimbulkan distres psikologis dan rasa kehilangan kendali yang sama berat atau bahkan lebih persisten dibandingkan bullying tatap muka di sekolah?',
    options: [
      'Karena perundungan digital selalu melibatkan cedera tulang berat yang membutuhkan rawat inap berbulan-bulan di RS',
      'Karena seluruh bukti pesan digital otomatis terhapus dalam lima menit sehingga korban mudah melupakan kejadiannya',
      'Karena pelaku cyberbullying selalu berasal dari luar negeri sehingga tidak pernah satu sekolah dengan korbannya',
      'Karena remaja korban cyberbullying tidak pernah mengalami gangguan tidur maupun penurunan rasa percaya diri harian',
      'Karena serangan berlangsung tanpa batas waktu dan ruang (24 jam hingga kamar tidur), mudah viral, dan jejaknya menetap',
    ],
    correct: 4,
    explanation:
      'PEMBAHASAN:\nCyberbullying menembus ruang aman rumah korban 24/7, dapat disaksikan audiens sangat luas (viral), pelaku sering anonim, dan jejak digital sulit dihapus—memicu rasa malu kronis, isolasi, kecemasan, dan risiko depresi berat.',
  },
  {
    id: 28,
    tm: 14,
    materiTag: 'TM 14 · LKM 4 Berduka & Bullying Remaja',
    materiSub: 'Prioritas Keselamatan pada Risiko Self-Harm',
    topic: 'Tindakan Krisis Remaja Korban Bullying',
    text: 'Saat konseling di ruang UKS, seorang remaja korban perundungan relasional menunjukkan bekas sayatan dangkal baru di lengan bawahnya dan berbisik, "Rasanya lebih tenang kalau saya menghilang saja dari dunia ini." Tindakan keperawatan prioritas PERTAMA yang wajib segera dilakukan perawat adalah…',
    options: [
      'Berjanji merahasiakan total ucapan tersebut dari orang tua maupun guru BK demi menjaga kepercayaan penuh remaja',
      'Meminta remaja segera kembali mengikuti pelajaran matematika di kelas lalu menjadwalkan konseling ulang bulan depan',
      'Tetap mendampingi korban agar tidak sendirian, mengkaji risiko bunuh diri, dan segera mengaktifkan rujukan krisis',
      'Memanggil seluruh pelaku perundungan ke ruang UKS saat itu juga agar langsung berjabat tangan dengan korban',
      'Menegur remaja karena perbuatan menyakiti diri sendiri dilarang agama dan akan membuat orang tuanya kecewa berat',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nUngkapan ide mengakhiri hidup dan bekas self-harm merupakan kedaruratan psikologis. Prinsip kerahasiaan memiliki pengecualian wajib bila nyawa klien terancam: jangan tinggalkan korban sendirian, bangun keamanan segera, libatkan orang tua/wali secara suportif, dan rujuk segera ke layanan kesehatan jiwa/krisis.',
  },
  {
    id: 29,
    tm: 14,
    materiTag: 'TM 14 · LKM 4 Berduka & Bullying Remaja',
    materiSub: 'Pencegahan Primer & Peran Upstander di Sekolah',
    topic: 'Intervensi Keperawatan Komunitas Sekolah',
    text: 'Dalam program pencegahan primer anti-bullying di sekolah menengah, perawat komunitas melatih siswa pengamat (bystander) agar berani menjadi pembela aktif (upstander) yang mendukung korban dan melapor ke guru secara aman. Alasan strategis utama pendekatan ini adalah…',
    options: [
      'Karena perubahan norma kelompok sebaya memutus dukungan sosial bagi pelaku serta menumbuhkan budaya sekolah aman',
      'Agar para siswa mampu menggantikan seluruh fungsi kepolisian menangani tindak pidana kekerasan berat secara mandiri',
      'Karena program pencegahan primer bertujuan menghukum seluruh siswa yang pernah menyaksikan ejekan dengan skorsing',
      'Agar korban perundungan belajar menghadapi sendiri seluruh pelaku tanpa perlu melibatkan guru ataupun orang tua',
      'Karena pendekatan teman sebaya membuat pihak sekolah tidak perlu lagi menyediakan layanan konseling maupun UKS',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nPerundungan sering bertahan karena penonton diam (passive bystander) dianggap membenarkan pelaku. Melatih remaja menjadi upstander (menemani korban, tidak ikut menertawakan/menyebar konten, melapor aman) mengubah norma sosial sebaya secara efektif.',
  },
  {
    id: 30,
    tm: 14,
    materiTag: 'TM 14 · LKM 4 Berduka & Bullying Remaja',
    materiSub: 'Pendampingan Orang Tua & Menghindari Victim Blaming',
    topic: 'Komunikasi Suportif Keluarga Korban',
    text: 'Ketika orang tua mengetahui anaknya menjadi korban ejekan fisik berulang di sekolah, sang ayah spontan memarahi anaknya: "Makanya jangan cengeng, balas pukul saja biar tidak diledek terus!" Edukasi keperawatan paling tepat untuk meluruskan respons orang tua tersebut adalah…',
    options: [
      'Mendukung saran ayah agar anak segera membalas pukulan pelaku supaya harga dirinya pulih di mata teman kelas',
      'Meminta orang tua langsung mendatangi rumah pelaku sendirian untuk mengancam keluarga pelaku agar jera selamanya',
      'Menyarankan orang tua berpura-pura tidak tahu kejadian tersebut karena ejekan fisik adalah proses pendewasaan biasa',
      'Menjelaskan bahwa menyalahkan korban dan membalas kekerasan memperburuk trauma; anak butuh dukungan aman dan koordinasi sekolah',
      'Menyatakan bahwa anak memang memiliki kepribadian lemah sehingga harus menjalani pengobatan antipsikotik rutin',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nVictim blaming ("jangan cengeng") membuat anak menutup diri dan merasa bersalah, sementara membalas kekerasan justru meningkatkan risiko cedera dan eskalasi konflik. Orang tua perlu divalidasi kekhawatirannya lalu diarahkan memberi ruang aman, mendokumentasikan bukti, dan berkolaborasi resmi dengan pihak sekolah.',
  },

  // ══ TM 15: Kolaborasi Interprofesi (IPE–CP) & Standar Praktik (Soal 31–35) ══
  {
    id: 31,
    tm: 15,
    materiTag: 'TM 15 · IPE–CP & Standar Praktik',
    materiSub: '4 Domain Kompetensi Inti IPEC',
    topic: 'Identifikasi Domain Roles & Responsibilities',
    text: 'Saat merawat pasien stroke dengan gangguan menelan dan diabetes, perawat segera mengoordinasikan ahli gizi untuk memodifikasi tekstur diet rendah gula, fisioterapis untuk latihan mobilisasi dini, serta apoteker untuk meninjau bentuk sediaan obat agar tidak perlu digerus sembarangan. Domain kompetensi inti IPEC yang paling menonjol diterapkan adalah…',
    options: [
      'Silo Mentality, yaitu membatasi setiap profesi agar bekerja terpisah tanpa pernah membaca catatan profesi lainnya',
      'Roles and Responsibilities, yaitu memahami kompetensi unik profesi sendiri dan profesi lain guna melengkapi asuhan',
      'Competitive Leadership, yaitu memastikan profesi keperawatan mengambil alih seluruh kewenangan resep obat dan gizi',
      'Passive Delegation, yaitu menyerahkan seluruh tanggung jawab pemantauan pasien 24 jam kepada tim fisioterapi saja',
      'Task Duplication, yaitu meminta setiap tenaga kesehatan melakukan pengukuran dan tindakan persis sama berulang kali',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nDomain Roles and Responsibilities dalam kerangka IPEC menekankan kemampuan mengenali batas kewenangan sendiri serta menghargai dan memanfaatkan keahlian unik profesi kesehatan lain demi kebutuhan pasien secara holistik.',
  },
  {
    id: 32,
    tm: 15,
    materiTag: 'TM 15 · IPE–CP & Standar Praktik',
    materiSub: 'Perbedaan Multidisiplin vs Interprofesional (IPC)',
    topic: 'Integrasi Tujuan Bersama Tim',
    text: 'Di bangsal penyakit dalam, dokter, perawat, apoteker, dan ahli gizi sama-sama memeriksa pasien gagal jantung kongestif, namun masing-masing hanya menulis rencana di lembar terpisah tanpa berdiskusi sehingga anjuran cairan ahli gizi bertentangan dengan target pembatasan cairan dokter dan perawat. Pola kerja yang masih terjadi dan perbaikannya menuju IPE–CP adalah…',
    options: [
      'Sudah merupakan praktik interprofesional ideal sehingga perbedaan target cairan cukup diserahkan ke pilihan pasien',
      'Menunjukkan bahwa setiap profesi wajib menyamakan seluruh wewenang klinisnya agar tidak ada pembagian peran lagi',
      'Merupakan kelebihan sistem hierarki tunggal yang tidak memerlukan diskusi lintas profesi saat visite bersama tim',
      'Terjadi akibat kelebihan jumlah perawat sehingga solusi terbaiknya menghapus keterlibatan ahli gizi dan apoteker',
      'Masih bersifat multidisiplin paralel (silo); perlu beralih ke kolaborasi interprofesional dengan target bersama di CPPT',
    ],
    correct: 4,
    explanation:
      'PEMBAHASAN:\nPendekatan multidisiplin bekerja paralel secara terpisah (rawan kontradiksi rencana). Kolaborasi interprofesional (IPC) menyatukan seluruh profesi dalam diskusi tim, pengambilan keputusan bersama, dan sinkronisasi target asuhan di CPPT.',
  },
  {
    id: 33,
    tm: 15,
    materiTag: 'TM 15 · IPE–CP & Standar Praktik',
    materiSub: 'Domain Values & Ethics dalam Kolaborasi Tim',
    topic: 'Menghormati Martabat Antarprofesi',
    text: 'Dalam rapat kasus interprofesi, seorang peserta meremehkan masukan ahli gizi dengan berkata bahwa keputusan nutrisi tidak sepenting tindakan medis. Sikap tersebut secara langsung melanggar salah satu domain inti IPEC, yaitu…',
    options: [
      'Administrative Compliance, yang hanya mengatur tata cara pengarsipan faktur pembelian alat medis rumah sakit',
      'Clinical Technicality, yang mewajibkan setiap tenaga kesehatan menguasai keterampilan bedah mayor di ruang operasi',
      'Values and Ethics for Interprofessional Practice, yang menuntut saling menghormati martabat dan kontribusi tiap profesi',
      'Individual Autonomy, yang memberi kebebasan penuh bagi tiap profesi menolak masukan profesi lain demi ego pribadi',
      'Financial Efficiency, yang berfokus semata-mata pada pemangkasan jumlah profesi kesehatan dalam satu tim bangsal',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nDomain Values & Ethics IPEC menegaskan sikap saling percaya, saling menghormati keunikan peran dan budaya setiap profesi, serta menjaga fokus etis bersama pada kepentingan terbaik pasien.',
  },
  {
    id: 34,
    tm: 15,
    materiTag: 'TM 15 · IPE–CP & Standar Praktik',
    materiSub: 'Manajemen Konflik Konstruktif Tim IPC',
    topic: 'Domain Teams & Teamwork',
    text: 'Terjadi perbedaan pendapat antara apoteker dan dokter mengenai jadwal pemberian dua antibiotik intravena yang berisiko inkompatibilitas di jalur infus yang sama, sementara perawat hendak memberikan obat pada jam tersebut. Peran perawat dalam domain Teams and Teamwork yang paling konstruktif adalah…',
    options: [
      'Menunda pemberian sejenak, memfasilitasi komunikasi singkat dokter–apoteker berbasis fokus keselamatan pasien, lalu konfirmasi',
      'Tetap menyuntikkan kedua obat bersamaan di satu selang infus karena perawat enggan terlibat perbedaan pendapat tim',
      'Memilih mengikuti saran profesi yang paling dikenal akrab secara pribadi tanpa menanyakan bukti keamanan pencampuran',
      'Menceritakan perbedaan pendapat kedua profesi tersebut di depan pasien agar pasien memilih sendiri obat mana yang masuk',
      'Menghapus salah satu antibiotik dari jadwal pemberian secara sepihak agar perawat tidak perlu mencari jalur infus baru',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nDalam Teams and Teamwork IPEC, konflik teknis diselesaikan secara konstruktif berorientasi keselamatan pasien (bukan ego atau kedekatan pribadi). Menunda sejenak guna verifikasi kompatibilitas antara dokter dan apoteker mencegah pengendapan obat dan bahaya emboli/kegagalan terapi.',
  },
  {
    id: 35,
    tm: 15,
    materiTag: 'TM 15 · IPE–CP & Standar Praktik',
    materiSub: 'Peran Koordinator 24 Jam Perawat & Standar Praktik',
    topic: 'Kontribusi Unik Keperawatan dalam IPC',
    text: 'Pada pasien lansia dengan gagal jantung, diabetes, dan keterbatasan dukungan keluarga yang akan dipulangkan, mengapa peran perawat sangat krusial dalam rapat perencanaan pulang interprofesi (interprofessional discharge planning)?',
    options: [
      'Karena perawat menggantikan kewenangan apoteker meracik seluruh formula obat kimia sebelum pasien pulang ke rumah',
      'Karena profesi lain tidak diizinkan berkomunikasi langsung dengan pasien maupun keluarga selama masa rawat inap',
      'Karena perawat adalah satu-satunya profesi yang boleh menandatangani surat izin pulang tanpa persetujuan dokter penanggung jawab',
      'Karena perawat memantau respons holistik pasien 24 jam serta menjembatani kesiapan fisik, psikososial, dan caregiver di rumah',
      'Karena perencanaan pulang hanya berfokus pada penyelesaian administrasi pembayaran kasir di akhir masa perawatan',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nKeunggulan unik perawat dalam tim IPE–CP adalah kehadiran berkesinambungan 24 jam bersama pasien dan keluarga, sehingga perawat memahami respons biopsikososial-spiritual, kemampuan perawatan diri, hambatan lingkungan rumah, serta kesiapan caregiver untuk memastikan transisi pulang yang aman.',
  },
];
