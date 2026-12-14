// src/data/quiziz/kdk/recallAndUas35.js
// Bacaan Mengingat Sebelum Ujian (Quick Recall) + 35 Soal UAS Sulit (HOTS C4–C5)
// Konsep Dasar Keperawatan (KDK · KKA1101) — Diselaraskan dengan 7 Materi Kisi-Kisi UAS
// (berbasis murni materi yang tersedia di repositori: TM 4, TM 5/6, TM 9, TM 10, TM 11, TM 12, TM 13/14, TM 15).
//
// Standar ketat 35 soal HOTS:
// - 7 materi kisi-kisi UAS × 5 soal = 35 soal orisinal studi kasus & konsep sulit.
// - Kesetaraan panjang opsi A–E ketat (max/min <= 1.22): campuran soal beropsi panjang semua
//   dan soal beropsi pendek semua agar tidak bisa ditebak dari panjang jawaban.
// - Jawaban terpendek pun sering menjadi kunci benar; jawaban terpanjang tidak mendominasi kunci.

export const KDK_QUICK_RECALL = {
  subject: 'Konsep Dasar Keperawatan (KDK) — Bacaan Mengingat Kisi-Kisi UAS',
  subtitle:
    'Ringkasan materi kisi-kisi UAS KDK yang tersedia di repositori: Pelayanan Yankes (TM 4), Keperawatan sebagai Profesi & Kompetensi (TM 5–6), Moral/Etika/Ethics of Care (TM 9), Aspek Legal UU 17/2023 (TM 10), Advokasi (TM 11), Dilema Etis-Legal LKM 3 (TM 12), Kehilangan & Berduka (TM 13–14), dan IPE–IPC (TM 15).',
  items: [
    {
      id: 'kdk-tm4',
      code: 'TM 4 · Sistem Yankes',
      title: 'Pelayanan Keperawatan dalam Sistem Pelayanan Kesehatan',
      theory: '5 Peran Ners, Sistem Klien, Faskes Primer–Sekunder–Tersier',
      oneLiner:
        'Pelayanan keperawatan berjalan dalam sistem kesehatan terintegrasi–terdesentralisasi (JKN) melalui 5 peran lulusan Ners, 3 fungsi Kozier, sasaran sistem klien individu hingga komunitas, dan stratifikasi layanan berjenjang.',
      keyPoints: [
        '5 Peran Lulusan Ners: Care Provider (asuhan langsung 10 kewenangan UKP & 13 UKM), Communicator (terapeutik & koordinasi tim), Health Educator & Promoter (literasi & kemandirian), Manager & Leader (kelola asuhan, delegasi, supervisi, mutu), dan Researcher (langkah ilmiah & EBP).',
        '3 Fungsi Kozier (1991): Independen (keputusan keperawatan mandiri), Dependen (melaksanakan instruksi medis tertulis), dan Interdependen/Kolaboratif (kerja sama setara lintas profesi).',
        'Sistem Klien Keperawatan: tidak terbatas pada Individu, melainkan juga Keluarga (unit terkecil pengambil keputusan), Kelompok khusus (ibu hamil, balita, lansia, hipertensi), hingga Komunitas—dengan menelaah Determinan Sosial Kesehatan (sanitasi, air bersih, gizi, ekonomi).',
        '5 Tingkat Pencegahan Leavell & Clark: Health Promotion, Specific Protection, Early Diagnosis & Prompt Treatment, Disability Limitation, dan Rehabilitation.',
        'Tingkatan Faskes: Primer/FKTP (Puskesmas, Posyandu, klinik pratama: promotif, preventif, deteksi dini), Sekunder/FKTL (RS tipe C/D dengan dokter spesialis dasar & rawat inap), serta Tersier (RS tipe A/B rujukan subspesialis kompleks seperti ICU/onkologi).',
      ],
      examTrap:
        'Jangan tertukar fungsi Independen vs Interdependen vs Dependen: edukasi & posisi nyaman klien adalah Independen; diskusi penyesuaian diet dengan ahli gizi adalah Interdependen; pemberian obat injeksi sesuai resep dokter adalah Dependen!',
    },
    {
      id: 'kdk-tm5',
      code: 'TM 5–6 · Profesi & Kompetensi',
      title: 'Keperawatan sebagai Profesi & Kompetensi Esensial',
      theory: '3 Dimensi, 9 Kriteria Profesi, Nilai Fundamental & Kepmenkes 425/2020',
      oneLiner:
        'Keperawatan diakui sebagai profesi (bukan sekadar pekerjaan rutin) karena ditopang 3 dimensi (Ilmu, Etik, Hukum), 9 kriteria profesi, nilai fundamental, kompetensi Kepmenkes 425/2020, serta sosialisasi dan pembelajaran berkelanjutan.',
      keyPoints: [
        '3 Dimensi Profesi & Moore–Rosenblum (1970): Pelayanan kepada manusia ditopang Disiplin Ilmu, Etik, dan Hukum; berciri teori sistematis, otoritas profesional, wibawa, kode etik mengikat, budaya profesi, dan sumber penghidupan utama berorientasi layanan publik.',
        '9 Kriteria Profesi Keperawatan: body of knowledge khas, pendidikan tinggi & continuing education, orientasi pelayanan masyarakat, otonomi praktik klinis, kode etik & organisasi (PPNI/ICN), kontrol standar praktik, tanggung jawab & tanggung gugat (accountable), EBP & riset, serta karier seumur hidup.',
        '6 Nilai Fundamental Profesi (TM 5): Altruisme, Otonomi, Martabat Manusia, Integritas, Keadilan, dan Caring.',
        '9 Kompetensi Esensial (Slide 12 TM 5) & 5 Standar PPNI / Kepmenkes 425/2020: Asuhan berpusat pasien, Kerja tim & kolaborasi interprofesional, EBP, Peningkatan kualitas layanan, Informatika keperawatan, Keselamatan pasien, Kepemimpinan & manajemen kasus, Pemikiran kritis & penalaran klinis, serta Edukasi kesehatan pasien-keluarga.',
        'Sosialisasi Profesional (3 Komponen) & Pembelajaran Berkelanjutan: terbentuk sejak kuliah lewat (1) kurikulum etika-hukum, (2) model peran dosen/perawat klinis, dan (3) pengalaman praktik klinis; berlanjut lewat workshop, sertifikasi, konferensi, jurnal, riset, dan mentorship (dukungan PPNI & RS).',
      ],
      examTrap:
        'Otonomi profesi keperawatan BUKAN kebebasan mengambil alih tindakan dokter! Otonomi berarti wewenang mandiri mengambil keputusan klinis keperawatan di dalam batas body of knowledge dan standar praktik.',
    },
    {
      id: 'kdk-tm9',
      code: 'TM 9 · Moral, Etika & Care',
      title: 'Prinsip Moral, Etika, Ethics of Care & Kode Etik PPNI/ICN',
      theory: '8 Prinsip Bioetika, Ethics of Care (Gilligan), Nilai Esensial & Kode Etik',
      oneLiner:
        'Etika keperawatan memandu keputusan moral lewat pembedaan etika–moral–nilai, 5 nilai esensial, pendekatan relasional Ethics of Care (Carol Gilligan), 8 prinsip bioetik, serta Kode Etik PPNI dan ICN.',
      keyPoints: [
        'Etika vs Moral vs Nilai: Etika adalah kerangka normatif rasional mengenai benar-salah perilaku; Moral adalah standar perilaku personal dari hati nurani; Nilai adalah keyakinan menetap tentang harga/kelayakan suatu tindakan yang terbentuk dari budaya, keluarga, dan agama.',
        '5 Nilai Esensial & Ethics of Care (Carol Gilligan, 1982): Altruisme, Otonomi, Martabat Manusia, Integritas, dan Keadilan Sosial; sementara Ethics of Care menekankan hubungan manusia, empati, tanggung jawab, keterlibatan emosional, dan sensitivitas konteks kerentanan.',
        '8 Prinsip Bioetik: Autonomy, Non-Maleficence, Beneficence, Justice, Fidelity, Confidentiality, Veracity, dan Accountability.',
        'Kode Etik PPNI (2022 · 5 Pokok) & ICN (4 Elemen): PPNI mencakup hubungan Perawat dengan Klien, Praktik, Masyarakat, Sejawat, dan Profesi; ICN mencakup Perawat dengan Pasien, Praktik, Profesi, dan Kesehatan Global.',
        '6 Tahapan Dilema Etik ANA (2020 · Slide 23 TM 9): (1) Identifikasi masalah → (2) Kumpulkan fakta → (3) Analisis nilai → (4) Pertimbangkan alternatif → (5) Ambil keputusan → (6) Evaluasi hasil; plus larangan tegas mengunggah konten pasien di medsos.',
      ],
      examTrap:
        'Beda Beneficence vs Non-Maleficence: Beneficence = tindakan AKTIF memberi manfaat/kebaikan; Non-Maleficence = menahan diri atau mencegah bahaya/cedera. Ethics of Care Gilligan menilai konteks relasi dan kerentanan, bukan semata aturan kaku.',
    },
    {
      id: 'kdk-tm10',
      code: 'TM 10 · Aspek Legal',
      title: 'Aspek Legal Keperawatan (UU No. 17/2023 & PP No. 28/2024)',
      theory: 'STR/SIPP, Kredensialing, Keterbatasan, Darurat, Incident Report, Sengketa & 4 Sanksi',
      oneLiner:
        'Aspek legal TM 10 mencakup kewenangan material–formal (STR seumur hidup, SIPP, kredensialing 3 th/SPKK), pelimpahan delegatif–mandat–program pemerintah, keadaan keterbatasan & darurat, 7 legal protections + incident report, sengketa perdata, serta 4 jenis sanksi.',
      keyPoints: [
        'Kewenangan Material (SERKOM + STR Seumur Hidup) vs Formal (SIK instansi & SIPP 5 th + SKP): diikuti Kredensialing tiap 3 tahun oleh Mitra Bestari → SPKK; praktik mandiri minimal Profesi Ners + wajib papan nama.',
        'Pelimpahan Wewenang (Delegatif, Mandat, Program Pemerintah) & Keadaan Keterbatasan Tertentu: Delegatif mengalihkan tanggung jawab, Mandat di bawah supervisi dokter; pada Keterbatasan Tertentu (tanpa dokter/apoteker + lulus orientasi Kadinkes) perawat berwenang obati penyakit umum, rujuk, & kefarmasian terbatas (otomatis gugur bila ada dokter/apoteker).',
        'Pertolongan Pertama Keadaan Darurat (4 Tujuan & Wajib Rujuk): tindakan medis/obat sesuai evaluasi keilmuan untuk (1) selamatkan nyawa, (2) cegah kecacatan lebih lanjut, (3) kurangi nyeri, (4) stabilkan kondisi — lalu WAJIB merujuk pasien.',
        '7 Legal Protections & The Incident Report: UU/PMK/SAK PPNI, Professional Liability Insurance, Informed Consent, Carrying Out Orders aman, Competent Care, Documentation akurat, & Incident Report (dokumen internal manajemen risiko RS, ditulis objektif faktual, TIDAK dilampirkan di rekam medis pasien).',
        'Sengketa Perdata (Litigasi Right-Based vs Non-Litigasi Interest-Based) & 4 Jenis Sanksi: dasar perdata = Kelalaian (4D), Perbuatan Melanggar Hukum (tanpa consent), Wanprestasi; 4 sanksi = Pidana (penjara/denda), Perdata (ganti rugi), Administratif (teguran/cabut izin mis. tanpa STR/SIPP), dan Etik (PPNI mis. langgar privasi).',
      ],
      examTrap:
        'Incident Report BUKAN bagian dari rekam medis pasien dan jangan ditulis "incident report telah dibuat" di CPPT! Sengketa perdata bisa litigasi (right-based) atau non-litigasi/ADR (interest-based), sedangkan pidana hanya lewat litigasi.',
    },
    {
      id: 'kdk-tm11',
      code: 'TM 11 · Advokasi',
      title: 'Advokasi dalam Praktik Keperawatan',
      theory: 'Prinsip Advokasi, Komunikasi Asertif, Strategi Organisasi, Moral Distress & Resilience',
      oneLiner:
        'Advokasi keperawatan bertujuan menjamin keselamatan, otonomi, dan keadilan pasien dengan memberdayakan hak pilihnya secara terinformasi—ditopang komunikasi asertif, strategi organisasi, serta moral resilience menghadapi moral distress.',
      keyPoints: [
        'Konsep, Tujuan, Prinsip Advokasi & 5 Aspek Kunci: membela hak dan kepentingan pasien berlandaskan prinsip tanggung jawab, akuntabilitas, kerahasiaan, serta bioetik (otonomi, beneficence, nonmaleficence, justice, veracity, fidelity).',
        '5 Ruang Lingkup & 3 Bentuk Advokasi: Individu, Keluarga, Komunitas, Organisasi, serta Profesi & Masyarakat; dijalankan lewat Advokasi Langsung, Advokasi Kebijakan, dan Advokasi Etis.',
        '7 Strategi Advokasi Tingkat Organisasi (Slide 10): keterlibatan kebijakan publik, quality improvement, kepemimpinan & pengembangan profesional, pelayanan berpusat pasien, kolaborasi interprofesional, dukungan sejawat & kesejahteraan kerja, serta pendidikan berkelanjutan.',
        'Moral Distress vs Moral Resilience: Moral distress muncul saat perawat tahu tindakan etis yang benar tetapi terhambat kebijakan/hierarki/sumber daya; Moral resilience adalah ketangguhan menjaga & memulihkan integritas moral lewat refleksi etis, dukungan sejawat, dan konsultasi etik.',
        'Komunikasi Advokasi & 6 Karakteristik Advokat Efektif (Slide 11): komunikasi asertif, negosiasi lintas disiplin, dan informasi netral; 6 karakteristik = empati-kepedulian, ketegasan-ketekunan, tanggung jawab etis-moral, komunikasi efektif, pengetahuan-kompetensi profesional, serta sikap kolaboratif.',
      ],
      examTrap:
        'Bedakan Moral Distress vs Dilema Etik: pada dilema etik kita bingung memilih di antara dua nilai etis; pada moral distress kita SUDAH tahu pilihan benarnya tetapi terhalang sistem/hierarki!',
    },
    {
      id: 'kdk-tm12',
      code: 'TM 12 · LKM 3 Dilema',
      title: 'Penyelesaian Dilema Etis (6 Langkah ANA) & Kasus LKM 3',
      theory: '6 Langkah ANA, DNR ICU, Kanker Terminal, Tranexamat 10× & TikTok OK',
      oneLiner:
        'Penyelesaian dilema etis mengikuti 6 langkah sistematis ANA dan diuji pada 4 kasus klinis LKM 3 mengenai DNR, keterbukaan diagnosis kanker, overdosis obat, serta privasi digital ruang operasi.',
      keyPoints: [
        '6 Langkah Penyelesaian Dilema Etis (ANA 2020 · Slide TM 9): (1) Identifikasi masalah, (2) Kumpulkan fakta, (3) Analisis nilai, (4) Pertimbangkan alternatif, (5) Ambil keputusan, dan (6) Evaluasi hasil.',
        'Kasus DNR ICU: penolakan resusitasi tidak menghentikan perawatan paliatif/nyeri/kebersihan, harus terdokumentasi tertulis sesuai kebijakan RS, dan pasien kompeten berhak mencabut status DNR kapan saja.',
        'Kasus Diagnosis Kanker Stadium IV: pasien dewasa kompeten adalah pemegang hak utama informasi (Veracity & Autonomy); perawat tidak berbohong langsung namun memvalidasi niat kasih sayang keluarga dan memediasi penyampaian bertahap bersama dokter.',
        'Kasus Overdosis Asam Tranexamat 10×: pelanggaran prinsip 7 Benar obat & pengawasan beban kerja; tangani pasien segera, jujur terbuka, lapor insiden keselamatan, dan perbaiki sistem (red-flag double check) termasuk tanggung jawab korporasi RS (vicarious liability).',
        'Kasus Video TikTok Ruang Operasi: pelanggaran berat Confidentiality, martabat pasien anestesi, Kode Etik PPNI, serta hukum privasi/UU ITE.',
      ],
      examTrap:
        'Status DNR hanya membatasi tindakan resusitasi CPR saat henti napas/jantung—perawatan paliatif seperti analgesik, oksigen nyaman, perawatan mulut, dan dukungan keluarga tetap wajib diberikan penuh!',
    },
    {
      id: 'kdk-tm13',
      code: 'TM 13–14 · Loss & Grief',
      title: 'Konsep Kehilangan, Berduka & Asuhan NANDA–NOC–NIC',
      theory: '5 Jenis Kehilangan, DABDA Kübler-Ross, 4 Jenis & 8 Faktor Berduka, NANDA–NIC',
      oneLiner:
        'Kehilangan mencakup 5 kategori (harta benda, lingkungan, orang terkasih, aspek diri, nyawa); respons berduka berjalan dinamis non-linier lewat fase Kübler-Ross, 4 jenis respons (abbreviated–unhealthy), dan 8 faktor penentu.',
      keyPoints: [
        '5 Jenis Kehilangan (Slide 5 TM 13) & Bentuknya: Harta benda/barang, Lingkungan yang dikenal, Orang terkasih, Aspek diri (bagian tubuh/pekerjaan), dan Nyawa (dibedakan pula atas aktual, persepsi/perceived, dan antisipatif).',
        '5 Tahap Kübler-Ross (DABDA): Denial, Anger, Bargaining ("seandainya..."), Depression, Acceptance—berjalan TIDAK linier dan bisa bolak-balik saat muncul stresor baru.',
        '4 Jenis Respons Berduka (Slide 8 TM 13) & 4 Bentuk Dimensi: (1) Abbreviated grief (berduka singkat wajar), (2) Anticipatory grief (antisipatif), (3) Disenfranchised grief (terdiskoneksi/tak diakui norma sosial), dan (4) Unhealthy grief (tidak sehat/patologis); muncul dalam bentuk emosional, fisik, kognitif, dan perilaku.',
        '8 Faktor Memengaruhi Berduka (Slide 9 TM 13): Usia (anak→regresi), Makna kehilangan, Budaya, Keyakinan spiritual, Gender (laki-laki cenderung menekan emosi, perempuan lebih bebas mengekspresikan), Status sosial ekonomi, Sistem pendukung, serta Penyebab kehilangan/kematian (tak terhindarkan lebih mudah diterima dibanding yang bisa dicegah).',
        'Askep NANDA–NOC–NIC & Studi Kasus Wanita 58 Th (7 Bln): Diagnosis NANDA Berduka Maladaptif (00301), Risiko Berduka Maladaptif (00302), & Kesiapan Berduka Lebih Mendalam (00285); NOC Resolusi Berduka & Koping Efektif; NIC Dukungan Berduka & Peningkatan Koping (wajib skrining risiko bunuh diri saat ada keputusasaan "untuk apa saya hidup").',
      ],
      examTrap:
        'Bedakan Abbreviated grief (berduka singkat yang wajar/adaptif, sering setelah anticipatory grief) dengan Unhealthy grief (berduka patologis/NANDA 00301)! Dan jangan samakan NANDA 00285 dengan 00301.',
    },
    {
      id: 'kdk-tm15',
      code: 'TM 15 · IPE–IPC',
      title: 'Interprofessional Education & Collaborative Practice (IPE–IPC)',
      theory: 'WHO, Green & Johnson (4 Pilar), IPEC v3 (2023), 4 Strategi IPE-C & Peran 6 Profesi',
      oneLiner:
        'IPE–IPC menyatukan dua atau lebih profesi kesehatan untuk belajar bersama dan berkolaborasi setara melalui 4 konsep Green & Johnson, 4 ranah IPEC v3 (2023), strategi komunikasi (SBAR/Call-out/Check-back), dan 4 strategi penerapan IPE-C.',
      keyPoints: [
        'Definisi WHO (2010) & 4 Konsep Kolaborasi Green & Johnson (2015): IPE = belajar tentang, dari, & bersama >= 2 profesi; IPC = kolaborasi nyata melayani pasien. 4 konsep kolaborasi: Berbagi (sharing), Kemitraan (partnership), Saling Bergantung (interdependency), & Kekuasaan (power).',
        '4 Ranah Kompetensi IPEC Versi 3 (2023 · Slide 13–17): (1) Nilai & Etika (11 subkompetensi), (2) Peran & Tanggung Jawab (5 subkompetensi), (3) Komunikasi Antarprofesi (7 subkompetensi), dan (4) Tim & Kerja Tim (10 subkompetensi).',
        'Strategi Komunikasi IPE-C (Slide 16): SBAR, Umpan Balik & Konfirmasi, Call-out (mengumumkan info kritis lantang ke seluruh tim), dan Check-back (konfirmasi ulang instruksi verbal).',
        '4 Strategi Penerapan IPE-C (Slide 19) & Ronde di Sisi Tempat Tidur (Slide 22): Institusional (kebijakan/jadwal), Edukasi (simulasi/kasus gabungan), Teknologi (RME terpadu), & Psikososial (kepercayaan/hapus stereotip); Bedside Rounds = Pengarahan → Dokter → Perawat → Profesi Lain bersama pasien/keluarga.',
        'Peran 6 Profesi Kesehatan (Slide 20–21): Dokter (diagnosis/terapi medis), Perawat (asuhan holistik & fasilitator/penghubung utama), Apoteker (keamanan obat), Ahli Gizi (nutrisi klinis), Terapis Fisik & Okupasi (gerak & ADL), serta Psikolog (dukungan kesehatan mental).',
      ],
      examTrap:
        'Jangan lupa 4 pilar Green & Johnson (Berbagi–Kemitraan–Saling Bergantung–Kekuasaan), strategi Call-out & Check-back, serta 4 strategi penerapan IPE-C (Institusional–Edukasi–Teknologi–Psikososial)!',
    },
  ],
  cheatTableHead: ['Materi Kisi-Kisi UAS', 'Kata Kunci Kasus di Soal', 'Konsep / Jawaban Kunci'],
  cheatTableRows: [
    ['TM 4 · Pelayanan Yankes', '5 peran Ners, sistem klien, FKTP/FKTL, 3 fungsi Kozier', 'Primer=promotif/deteksi dini (PKM) · Sekunder=spesialis dasar (RS C/D) · Sistem klien=individu–komunitas'],
    ['TM 5–6 · Profesi & Kompetensi', '3 dimensi, 9 kriteria, 6 nilai (+Caring), 9 kompetensi esensial', 'Ilmu–Etik–Hukum · 3 komponen sosialisasi (kurikulum, role model, klinik) · Continuing education'],
    ['TM 9 & 12 · Moral, Etika & ANA', '8 bioetik, Ethics of Care Gilligan, PPNI 2022, 6 langkah ANA', 'Beneficence=berbuat baik · Non-Maleficence=cegah bahaya · ANA: Masalah→Fakta→Nilai→Alternatif→Keputusan→Evaluasi'],
    ['TM 10 & 12 · Legal UU 17/2023', 'Material/formal, kredensialing 3 th, keterbatasan, incident report, 4 sanksi', 'Darurat: 4 tujuan + wajib rujuk · Incident report ≠ rekam medis · Perdata: Litigasi (right-based) vs ADR (interest-based)'],
    ['TM 11 · Advokasi', 'Prinsip advokasi, komunikasi asertif, 7 strategi, moral distress/resilience', 'Moral distress=tahu benar tapi terhambat sistem · Moral resilience=pulihkan integritas moral · 6 karakteristik advokat'],
    ['TM 13–14 · Loss & Grief', '5 jenis hilang, DABDA, Abbreviated/Unhealthy, 8 faktor, NANDA 00301', 'Gender: pria tekan emosi · Abbreviated=duka singkat wajar · Kasus 58 th 7 bln=NANDA 00301 + skrining bunuh diri'],
    ['TM 15 · IPE–IPC', 'Green & Johnson, IPEC v3 (2023), Call-out/Check-back, 4 strategi IPE-C', 'Berbagi–Kemitraan–Interdependensi–Power · Institusional–Edukasi–Teknologi–Psikososial · Perawat=fasilitator utama'],
  ],
};

// 35 Soal UAS Sulit KDK (HOTS C4–C5) — Diselaraskan dengan 7 Materi Kisi-Kisi UAS
// 7 Materi Kisi-Kisi × 5 Soal = 35 Soal
// Campuran: 10 soal beropsi PENDEK-RATA & 25 soal beropsi PANJANG-RATA (max/min <= 1.22).
// Anti-Tebak-Panjang: kunci jawaban tersebar merata A–E & jawaban terpendek sering benar!
export const kdkUas35Hard = [
  // ══ MATERI 1 (TM 4): Pelayanan Keperawatan dalam Sistem Kesehatan (Soal 1–5) ══
  {
    id: 1,
    tm: 4,
    materiTag: 'TM 4 · Pelayanan Yankes',
    materiSub: 'Peran Lulusan Ners (Manager & Leader vs Care Provider)',
    topic: 'Diferensiasi 5 Peran Lulusan Ners',
    text: 'Di ruang penyakit dalam, seorang lulusan Ners menyusun pembagian pasien berdasarkan tingkat ketergantungan, mengaudit kepatuhan cuci tangan lima momen staf, dan memimpin diskusi perbaikan alur serah terima shift mingguan. Peran utama lulusan Ners yang paling menonjol pada situasi tersebut adalah…',
    options: [
      'Care Provider asuhan langsung',
      'Researcher uji klinis obat',
      'Manager & Leader unit rawat',
      'Health Educator penyuluhan',
      'Communicator konseling duka',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nMengatur alokasi beban kerja tim, mengawasi kepatuhan standar keselamatan, dan memimpin perbaikan mutu asuhan di unit kerja merupakan manifestasi peran Manager & Leader.',
  },
  {
    id: 2,
    tm: 4,
    materiTag: 'TM 4 · Pelayanan Yankes',
    materiSub: 'Sistem Klien & Determinan Sosial Kesehatan',
    topic: 'Pendekatan Klien Keluarga dan SDOH',
    text: 'Seorang anak balita dirawat berulang kali akibat diare akut meski selalu membaik saat dipulangkan dari Puskesmas. Pengkajian lanjutan menemukan keluarga tinggal di bantaran sungai tanpa jamban sehat dan kerap meminum air sumur tercemar saat musim hujan. Keputusan intervensi perawat komunitas yang paling tepat menyasar akar sistem klien tersebut adalah…',
    options: [
      'Membekali ibu pasien daftar merek obat diare warung beserta dosis takarannya secara tertulis sebelum pulang',
      'Mengedukasi perilaku higienis keluarga serta mengoordinasikan perbaikan sanitasi air bersih bersama tokoh desa',
      'Meminta rumah sakit rujukan tersier melakukan pemeriksaan endoskopi saluran cerna guna memastikan penyebabnya',
      'Menjadwalkan kontrol laboratorium feses ulang setiap minggu di Puskesmas tanpa mengunjungi lingkungan rumah',
      'Menegur kepala keluarga karena lalai menjaga kebersihan anak lalu mewajibkan rawat inap setiap kali sakit',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nKonsep sistem klien (keluarga & komunitas) menuntut perawat melihat determinan sosial kesehatan (sanitasi dan akses air bersih) sebagai akar kekambuhan penyakit, bukan sekadar memberi terapi kuratif berulang.',
  },
  {
    id: 3,
    tm: 4,
    materiTag: 'TM 4 · Pelayanan Yankes',
    materiSub: '5 Tingkatan Pencegahan Leavell & Clark',
    topic: 'Disability Limitation vs Rehabilitation',
    image: '/assets/kdk/tm04-tingkatan-pencegahan.png',
    imageCaption: 'Lima tingkatan pelayanan/pencegahan kesehatan menurut Leavell & Clark (Slide TM 4).',
    text: 'Perhatikan diagram tangga 5 tingkatan pelayanan kesehatan di atas. Pada seorang pasien diabetes melitus yang sudah mengalami ulkus kaki grade II, perawat melakukan perawatan luka steril berkala, kontrol ketat gula darah, dan pemakaian alas kaki khusus agar infeksi tidak berkembang menjadi gangren yang berujung amputasi. Upaya tersebut berada pada tingkat…',
    options: [
      'Health Promotion umum di masyarakat',
      'Specific Protection imunisasi awal',
      'Early Diagnosis skrining massal',
      'Disability Limitation cegah cacat',
      'Rehabilitation adaptasi prostesis',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nTindakan menghentikan progresivitas penyakit yang sudah timbul agar tidak memicu komplikasi berat atau kecacatan permanen (amputasi) tergolong Disability Limitation.',
  },
  {
    id: 4,
    tm: 4,
    materiTag: 'TM 4 · Pelayanan Yankes',
    materiSub: 'Pelayanan Kesehatan Primer vs Sekunder',
    topic: 'Stratifikasi FKTP dan FKTL pada Sistem Rujukan',
    image: '/assets/kdk/tm04-piramida-faskes.png',
    imageCaption: 'Piramida stratifikasi fasilitas pelayanan kesehatan primer, sekunder, dan tersier (Slide TM 4).',
    text: 'Mengacu pada piramida stratifikasi fasilitas kesehatan di atas, seorang pasien demam berdarah di Puskesmas (FKTP) mengalami penurunan trombosit hingga 28.000/mm³ disertai perdarahan gusi dan membutuhkan rawat inap pemantauan dokter spesialis penyakit dalam. Bagaimana tata kelola rujukan dan peran perawat yang paling tepat dalam sistem JKN?',
    options: [
      'Menahan pasien tiga hari di Puskesmas rawat jalan sambil mengedukasi keluarga agar banyak minum air putih di rumah',
      'Menjelaskan kondisi klinis darurat kepada keluarga, menstabilkan cairan awal, menyiapkan resume keperawatan, lalu merujuk ke RS tipe C/D',
      'Langsung menyuruh keluarga mencari sendiri rumah sakit subspesialis tipe A di ibu kota provinsi tanpa surat pengantar FKTP',
      'Menunda penulisan dokumentasi keperawatan hingga pasien selesai dirawat di fasilitas rujukan agar tidak menghambat ambulans',
      'Mengalihkan kewenangan edukasi serta koordinasi rujukan sepenuhnya kepada petugas pendaftaran BPJS di loket Puskesmas',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nKasus yang memerlukan dokter spesialis dasar dan rawat inap ditangani pada jenjang Sekunder/FKTL (RS tipe C/D), dengan peran perawat FKTP melakukan stabilisasi awal, edukasi keluarga, resume keperawatan, dan koordinasi rujukan.',
  },
  {
    id: 5,
    tm: 4,
    materiTag: 'TM 4 · Pelayanan Yankes',
    materiSub: '3 Fungsi Operasional Perawat (Kozier, 1991)',
    topic: 'Pembeda Independen, Dependen & Interdependen',
    text: 'Pada pasien pasca-stroke dengan hemiparesis, perawat secara mandiri mengatur posisi miring tiap dua jam untuk mencegah luka tekan, memberikan injeksi antihipertensi sesuai resep tertulis dokter, serta menyusun latihan mobilisasi bertahap bersama fisioterapis. Klasifikasi berurutan ketiga fungsi Kozier (1991) yang dijalankan perawat tersebut adalah…',
    options: [
      'Dependen — Independen — Interdependen',
      'Interdependen — Dependen — Independen',
      'Independen — Interdependen — Dependen',
      'Independen — Dependen — Interdependen',
      'Dependen — Interdependen — Independen',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nPosisi cegah luka tekan = Independen (keputusan keperawatan mandiri); injeksi sesuai resep dokter = Dependen; latihan mobilisasi bersama fisioterapis = Interdependen/kolaboratif.',
  },

  // ══ MATERI 2 (TM 5–6): Keperawatan sebagai Profesi & Kompetensi (Soal 6–10) ══
  {
    id: 6,
    tm: 5,
    materiTag: 'TM 5 · Keperawatan sebagai Profesi',
    materiSub: '3 Dimensi & 9 Kriteria Profesi Keperawatan',
    topic: 'Makna Tanggung Gugat (Accountability) Profesi',
    image: '/assets/kdk/tm05-status-profesi.png',
    imageCaption: 'Sembilan kriteria status keperawatan sebagai profesi (Slide TM 5).',
    text: 'Perhatikan butir ke-7 pada slide kriteria profesi di atas yang mewajibkan perawat "bertanggung jawab dan bertanggung gugat (accountable)". Ketika terjadi kesalahan pembacaan tanda vital malam hari di timnya, sikap perawat profesional yang mencerminkan akuntabilitas sejati adalah…',
    options: [
      'Mampu mempertanggungjawabkan keputusan klinisnya secara ilmiah, etik, serta menerima konsekuensi hukum dan koreksi mutu',
      'Menyerahkan penjelasan teknis seluruh tindakan bangsal kepada kepala ruang agar perawat pelaksana terlindung dari evaluasi',
      'Menyimpan temuan selisih pencatatan di buku catatan pribadi sampai masa audit akreditasi tahunan rumah sakit berakhir',
      'Menyatakan bahwa pelaksana tindakan di ruang rawat inap otomatis kebal sanksi apabila sudah memiliki surat tugas resmi',
      'Menghindari pengambilan keputusan keperawatan mandiri dengan menunggu instruksi tertulis dokter pada setiap keluhan ringan',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nAccountable berarti perawat siap menjelaskan dasar keilmuan dan standar praktik dari setiap keputusan asuhannya serta bertanggung jawab secara etik, profesi, dan hukum tanpa melempar tanggung jawab.',
  },
  {
    id: 7,
    tm: 5,
    materiTag: 'TM 5 · Keperawatan sebagai Profesi',
    materiSub: 'Nilai Fundamental Profesi Keperawatan',
    topic: 'Penerapan Altruisme, Martabat Manusia & Keadilan',
    text: 'Seorang perawat merawat pasien tunawisma tanpa kartu identitas di ruang kelas III dengan ketelitian, keramahan, dan penghormatan privasi yang persis sama seperti saat ia merawat pasien pejabat di kamar VIP. Perpaduan nilai fundamental profesi keperawatan yang paling tepat terwujud pada sikap tersebut adalah…',
    options: [
      'Otonomi klinis dan kompetisi layanan',
      'Altruisme, martabat manusia, dan keadilan',
      'Kepatuhan birokrasi dan netralitas pasif',
      'Komersialisme sehat dan efisiensi anggaran',
      'Eksklusivitas unit dan loyalitas hierarki',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nMengutamakan kesejahteraan manusia di atas pamrih (Altruisme), menghormati nilai unik setiap orang (Martabat Manusia), dan melayani setara tanpa diskriminasi status (Keadilan Sosial) merupakan nilai fundamental profesi.',
  },
  {
    id: 8,
    tm: 6,
    materiTag: 'TM 6 · Kompetensi Esensial Profesi',
    materiSub: '5 Area Kompetensi Kepmenkes No. 425/2020',
    topic: 'Pusat Lingkaran Kompetensi Esensial Perawat',
    image: '/assets/kdk/tm06-area-kepmenkes425.png',
    imageCaption: 'Lima area kompetensi perawat Indonesia menurut Kepmenkes No. HK.01.07/MENKES/425/2020.',
    text: 'Amati diagram melingkar 5 Area Kompetensi Perawat (Kepmenkes 425/2020) di atas. Area manakah yang berada di pusat lingkaran sebagai fondasi etis-kultural yang mengarahkan keempat area kompetensi lainnya dalam seluruh praktik Ners?',
    options: [
      'Kepemimpinan dan manajemen asuhan klinis',
      'Pendidikan serta penelitian berbasis bukti',
      'Praktik etik, legal, serta peka budaya',
      'Pengembangan kualitas diri berkelanjutan',
      'Asuhan kuratif berteknologi canggih RS',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nDalam diagram Kepmenkes 425/2020, "Praktik berdasarkan Etik, Legal, dan Peka Budaya" menempati inti pusat yang menopang praktik profesional, kepemimpinan/manajemen, pendidikan/riset, dan pengembangan kualitas.',
  },
  {
    id: 9,
    tm: 5,
    materiTag: 'TM 5 · Keperawatan sebagai Profesi',
    materiSub: 'Sosialisasi Profesional Keperawatan',
    topic: 'Proses Internalisasi Identitas dan Nilai Profesi',
    text: 'Seorang mahasiswa Ners yang baru memasuki rotasi klinik awal merasa canggung menghadapi konflik nilai antara rutinitas bangsal yang serba cepat dengan standar caring yang dipelajarinya di kelas. Menurut konsep sosialisasi profesional keperawatan dalam materi TM 5, bagaimana proses pembentukan identitas profesi tersebut seharusnya berlangsung?',
    options: [
      'Terbentuk instan saat seremonial angkat sumpah Ners sehingga tidak memerlukan bimbingan pembimbing klinik di ruang rawat',
      'Hanya berlangsung selama masa orientasi pegawai baru satu minggu setelah lulus uji kompetensi nasional dan memperoleh STR',
      'Terhenti otomatis ketika perawat selesai menempuh pendidikan sarjana karena standar klinik cukup mengikuti kebiasaan senior',
      'Dimulai sejak masa kuliah lewat kurikulum serta keteladanan dosen dan klinisi, lalu berlanjut sepanjang karier lewat mentorship',
      'Berjalan murni melalui hafalan definisi teori keperawatan di kelas tanpa dipengaruhi budaya ruang kerja dan supervisi klinik',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nSosialisasi profesional adalah proses berkelanjutan untuk menginternalisasi nilai, norma, dan peran profesi sejak bangku kuliah (melalui kurikulum & role model dosen/preseptor) hingga sepanjang karier.',
  },
  {
    id: 10,
    tm: 5,
    materiTag: 'TM 5 · Keperawatan sebagai Profesi',
    materiSub: 'Pembelajaran Berkelanjutan & Evidence-Based Practice',
    topic: 'Integrasi Continuing Education dan 3 Pilar EBP',
    text: 'Setelah mengikuti pelatihan perawatan luka modern bersertifikat, seorang perawat tidak langsung memakai balutan baru pada seluruh pasiennya, melainkan menelaah jurnal uji klinis terbaru, memadukannya dengan pengalaman klinisnya, serta mendiskusikan biaya dan kenyamanan bersama pasien. Mengapa langkah perawat ini mencerminkan pembelajaran berkelanjutan dan Evidence-Based Practice (EBP) sejati?',
    options: [
      'Karena pelatihan sertifikasi mewajibkan perawat mengganti seluruh protokol rumah sakit lama secara sepihak setiap enam bulan',
      'Karena pembelajaran berkelanjutan menuntut riset laboratorium hewan sebelum protokol baru boleh dibahas bersama dokter jaga',
      'Karena penerapan EBP mengutamakan rekomendasi produsen alat kesehatan terbaru tanpa mempertimbangkan preferensi nilai pasien',
      'Karena pembaruan kompetensi klinis cukup dibuktikan dengan pengumpulan sertifikat seminar daring setiap periode lima tahun',
      'Karena EBP memadukan bukti riset valid, keahlian klinis, dan nilai pasien agar kompetensi terus mutakhir sepanjang karier',
    ],
    correct: 4,
    explanation:
      'PEMBAHASAN:\nPembelajaran berkelanjutan (continuing education) menjaga relevansi keilmuan perawat seumur hidup, sedangkan EBP memadukan 3 komponen: bukti ilmiah terbaik, keahlian klinis, dan preferensi/nilai pasien.',
  },

  // ══ MATERI 3 (TM 9 & 12): Moral, Etika, Ethics of Care, Kode Etik & Dilema (Soal 11–15) ══
  {
    id: 11,
    tm: 9,
    materiTag: 'TM 9 · Moral & Etika',
    materiSub: 'Pembeda Nilai, Moral & Etika',
    topic: 'Analisis Kasus Hati Nurani vs Norma Profesi',
    text: 'Seorang mahasiswa perawat merasa gelisah di hati nuraninya ketika diminta rekan sekelompoknya mengisi tanda tangan kehadiran palsu meskipun yakin tidak akan ketahuan. Sementara itu, fakultas memiliki pedoman normatif tertulis tentang kejujuran akademik dan integritas calon profesi. Pembedaan paling akurat antara moral dan etika pada kasus tersebut adalah…',
    options: [
      'Moral bersumber dari hati nurani personal, sedangkan etika merupakan kerangka normatif rasional perilaku profesi',
      'Etika hanya mengatur tata cara berpakaian mahasiswa klinik, sedangkan moral hanya mengatur sanksi pidana negara',
      'Moral adalah peraturan tertulis organisasi profesi PPNI, sedangkan etika adalah keyakinan pribadi tanpa penalaran',
      'Etika bersifat berubah tiap minggu sesuai selera ruangan, sedangkan moral wajib diputuskan melalui rapat komite RS',
      'Moral hanya berlaku bagi pasien yang sedang dirawat inap, sedangkan etika hanya berlaku bagi pimpinan rumah sakit',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nMoral merujuk pada standar personal benar-buruk yang bersumber dari hati nurani individu, sedangkan etika adalah ilmu dan kerangka normatif sistematis yang mengatur perilaku profesi beserta alasan moralnya.',
  },
  {
    id: 12,
    tm: 9,
    materiTag: 'TM 9 · Moral & Etika',
    materiSub: '8 Prinsip Bioetika (Autonomy vs Beneficence)',
    topic: 'Benturan Prinsip pada Penolakan Transfusi',
    image: '/assets/kdk/tm09-icn-values.png',
    imageCaption: 'Diagram konsentris nilai profesional ICN Code of Ethics (Slide TM 9).',
    text: 'Seorang pasien dewasa sadar penuh dengan kadar hemoglobin 5,8 g/dL menolak transfusi darah karena keyakinan agamanya setelah mendapat penjelasan lengkap tentang risiko kematian, sementara tim kesehatan sangat ingin memberikan transfusi guna menyelamatkan nyawanya. Dua prinsip etik yang paling langsung berbenturan pada dilema ini adalah…',
    options: [
      'Fidelity dan Justice sosial',
      'Autonomy dan Beneficence',
      'Confidentiality dan Veracity',
      'Accountability dan Fidelity',
      'Veracity dan Non-Maleficence',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nPasien dewasa kompeten menggunakan hak menentukan nasib sendiri (Autonomy), sedangkan tenaga kesehatan terdorong melakukan tindakan medis terbaik menyelamatkan nyawa (Beneficence).',
  },
  {
    id: 13,
    tm: 9,
    materiTag: 'TM 9 · Moral & Etika',
    materiSub: 'Ethics of Care (Carol Gilligan, 1982)',
    topic: 'Kepekaan Relasional dan Konteks Kerentanan Pasien',
    text: 'Seorang ibu tunggal yang menunggui anak balitanya di bangsal terlambat 15 menit melewati batas jam besuk karena baru mengantar anak bungsunya ke rumah saudara, lalu menangis cemas di depan pintu masuk. Alih-alih menolak kaku tanpa mendengarkan, perawat memvalidasi situasinya dan mengoordinasikan izin masuk sementara bersama petugas keamanan. Pendekatan moral yang diterapkan perawat tersebut mencerminkan…',
    options: [
      'Paternalisme klinik untuk menggantikan peran wali sah',
      'Kepatuhan hukum pidana formal tanpa empati personal',
      'Ethics of Care (Carol Gilligan) yang peka relasi',
      'Utilitarianisme murni berbasis efisiensi jadwal ruang',
      'Netralitas birokratis guna menjaga jarak emosional',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nEthics of Care (Carol Gilligan, 1982) menekankan hubungan antarmanusia, empati, keterlibatan emosional, tanggung jawab, dan sensitivitas terhadap konteks kerentanan nyata klien.',
  },
  {
    id: 14,
    tm: 9,
    materiTag: 'TM 9 · Kode Etik PPNI/ICN',
    materiSub: '5 Pokok Kode Etik PPNI — Sejawat vs Klien',
    topic: 'Menjaga Keselamatan Pasien saat Sejawat Lalai',
    image: '/assets/kdk/tm09-kode-etik-ppni.png',
    imageCaption: 'Lima pokok ruang lingkup tanggung jawab dalam Kode Etik PPNI (Slide TM 9).',
    text: 'Seorang perawat melihat sahabat sekaligus rekan kerjanya masuk dinas malam dalam keadaan tercium bau alkohol dan hampir mengencerkan kalium klorida pekat untuk pasien anak. Saat ditegur empat mata, rekannya menolak digantikan dan meminta solidaritas tutup mulut. Berdasarkan hierarki Kode Etik PPNI pada gambar di atas, tindakan perawat yang paling akuntabel adalah…',
    options: [
      'Menukar tugas penyuntikan secara diam-diam tanpa melapor penyelia demi menjaga nama baik rekan sejawat di tim',
      'Mengawasi rekan tersebut dari samping meja obat tanpa menghentikan persiapan injeksi agar tidak memicu pertengkaran',
      'Menunggu shift malam berakhir terlebih dahulu sebelum berdiskusi pribadi dengan rekan tersebut di luar area rumah sakit',
      'Mengambil alih tindakan demi keselamatan klien, mencegah kontak klinis rekan, dan melapor ke penanggung jawab shift',
      'Mengirimkan sindiran umum di grup pesan ruangan agar rekan kerja lain ikut mengingatkan tanpa menyebut identitasnya',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nKode Etik PPNI memadukan tanggung jawab terhadap Klien dan Sejawat: solidaritas rekan kerja tidak pernah boleh mengorbankan keselamatan pasien dari praktik tidak aman (impaired practice).',
  },
  {
    id: 15,
    tm: 12,
    materiTag: 'TM 12 · Penyelesaian Dilema Etik',
    materiSub: '6 Langkah Penyelesaian Dilema Etis (ANA)',
    topic: 'Urutan Sistematis Analisis Keputusan Etis',
    text: 'Dalam menghadapi konflik nilai yang sama-sama kuat di klinik—misalnya permintaan keluarga menyembunyikan diagnosis kanker stadium IV dari pasien dewasa sadar—perawat perlu menempuh enam langkah penyelesaian dilema etis (ANA) agar keputusan tidak bersifat impulsif. Langkah manakah yang tepat dilakukan SEBELUM menetapkan dan melaksanakan keputusan akhir?',
    options: [
      'Mengkaji situasi klinis-legal, memetakan isu etik & pihak terdampak, lalu membandingkan opsi lewat prinsip bioetik dan hukum',
      'Meminta persetujuan mayoritas suara perawat jaga ruangan melalui jajak pendapat cepat agar tanggung jawab terbagi rata',
      'Langsung mengikuti keinginan anggota keluarga tertua demi mencegah keluhan administratif terhadap kepala ruang rawat inap',
      'Menyampaikan diagnosis secara tiba-tiba di ruang tunggu umum sebelum keluarga sempat berdiskusi bersama dokter penanggung jawab',
      'Menunda seluruh pengumpulan fakta medis hingga komite etik rumah sakit menjadwalkan rapat evaluasi tahunan pada akhir semester',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nEnam langkah sistematis ANA menuntut: (1) kaji situasi, (2) identifikasi isu etik & pihak terdampak, (3) kumpulkan fakta & opsi, (4) analisis dampak lewat bioetik/hukum sebelum (5) memilih & melaksanakan keputusan dan (6) evaluasi/dokumentasi.',
  },

  // ══ MATERI 4 (TM 10 & 12): Aspek Legal & Hukum Keperawatan (Soal 16–20) ══
  {
    id: 16,
    tm: 10,
    materiTag: 'TM 10 · Aspek Legal UU 17/2023',
    materiSub: 'Legalitas Kewenangan (STR & SIPP)',
    topic: 'Masa Berlaku STR Seumur Hidup & SIPP Lokasi Praktik',
    text: 'Seorang perawat Ners telah memiliki STR aktif nasional serta dua SIPP aktif di RS A dan Klinik B. Pemilik Klinik C memintanya rutin berpraktik tiga kali seminggu menggantikan perawat yang resign selama enam bulan tanpa mengurus SIPP di Klinik C karena menganggap STR-nya sudah berlaku seumur hidup. Status legal praktik rutin di Klinik C menurut UU No. 17/2023 & PP No. 28/2024 adalah…',
    options: [
      'Sah otomatis di seluruh klinik Indonesia karena STR kini berlaku seumur hidup',
      'Tidak sah secara hukum karena SIPP wajib diterbitkan spesifik per lokasi praktik',
      'Sah hingga enam bulan pertama apabila dilengkapi surat tugas lisan pemilik klinik',
      'Sah selama perawat tersebut hanya melakukan pengkajian serta edukasi tanpa injeksi',
      'Tidak sah semata karena undang-undang melarang perawat memiliki lebih satu STR',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nBerdasarkan UU No. 17/2023 & PP No. 28/2024, STR berlaku seumur hidup secara nasional, tetapi SIPP diterbitkan periodik (5 tahun dengan kecukupan SKP) dan mengikat spesifik pada tempat/fasilitas praktik tertentu.',
  },
  {
    id: 17,
    tm: 10,
    materiTag: 'TM 10 · Aspek Legal UU 17/2023',
    materiSub: 'Pelimpahan Wewenang (Delegatif vs Mandat)',
    topic: 'Tanggung Gugat pada Pelimpahan Mandat Tertulis',
    text: 'Dokter spesialis anestesi memberikan pelimpahan wewenang secara tertulis dalam bentuk mandat kepada perawat ICU untuk mentitrasi syringe pump norepinefrin sesuai rentang target protokol tertulis. Karena tidak mengecek layar pompa, perawat menyetel kecepatan tiga kali lipat batas maksimal hingga pasien mengalami krisis hipertensi. Bagaimana analisis tanggung gugat hukum pada kasus tersebut?',
    options: [
      'Seluruh tanggung gugat otomatis menjadi milik dokter karena pelimpahan mandat membebaskan pelaksana dari kelalaian teknis',
      'Kesalahan pengaturan pompa dianggap risiko medis murni di ICU sehingga tidak menimbulkan kewajiban evaluasi standar profesi',
      'Meski berstatus mandat di bawah supervisi dokter, perawat tetap bertanggung gugat atas kelalaian teknis menyimpang dari SOP',
      'Pertanggungjawaban hukum hanya berpindah ke perawat apabila sejak awal surat pelimpahan tertulis menggunakan istilah delegatif',
      'Tanggung gugat sepenuhnya dialihkan kepada teknisi alat kesehatan tanpa meninjau ketelitian verifikasi perawat pelaksana',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nPada pelimpahan mandat, tanggung jawab indikasi berada pada pemberi mandat di bawah pengawasannya, namun perawat pelaksana tetap bertanggung gugat secara hukum apabila melakukan kelalaian teknis yang menyimpang dari instruksi tertulis dan SOP.',
  },
  {
    id: 18,
    tm: 10,
    materiTag: 'TM 10 · Aspek Legal UU 17/2023',
    materiSub: 'Keadaan Darurat Life-Saving & Informed Consent',
    topic: 'Batas Tindakan Darurat tanpa Dokter vs Elektif',
    text: 'Saat dokter tidak berada di tempat pada malam hari di Puskesmas terpencil, datang korban syok anafilaktik berat dengan stridor laring yang terancam henti napas serta seorang pasien lain yang meminta pengangkatan benjolan lipoma jinak tiga tahun lalu. Mengacu pada UU No. 17 Tahun 2023 tentang keadaan darurat dan persetujuan tindakan, keputusan legal perawat yang paling tepat adalah…',
    options: [
      'Menunda pertolongan anafilaktik sampai pasien lipoma selesai dioperasi agar ruang tindakan tidak terbagi fokusnya',
      'Menangani kedua pasien sekaligus karena penandatanganan persetujuan sukarela membuat semua tindakan elektif menjadi legal',
      'Menunggu kedatangan dokter jaga pagi sebelum memberikan terapi penyelamatan nyawa pada korban syok anafilaktik berat',
      'Melakukan pertolongan life-saving sesuai protokol pada syok anafilaktik lalu rujuk, namun menolak tindakan elektif lipoma',
      'Merujuk korban syok anafilaktik tanpa stabilisasi awal maupun dokumentasi agar terhindar dari risiko gugatan informed consent',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nPengecualian hukum dalam keadaan gawat darurat berlaku ketat hanya untuk tindakan penyelamatan nyawa/pencegahan kecacatan (life-saving) saat tenaga medis tidak ada—tidak berlaku untuk prosedur elektif non-darurat.',
  },
  {
    id: 19,
    tm: 10,
    materiTag: 'TM 10 · Aspek Legal UU 17/2023',
    materiSub: '4 Unsur Kelalaian Perdata (4D) & Rekam Medis',
    topic: 'Pembuktian Unsur Damage pada Near Miss',
    text: 'Seorang perawat lupa menaikkan pagar pengaman tempat tidur pasien lansia berisiko jatuh tinggi meski SOP mewajibkannya. Beruntung keluarga langsung melihat dan menaikkan pagar tersebut sehingga pasien tidak jatuh maupun terluka sama sekali. Dalam kerangka hukum perdata 4D Negligence, unsur apakah yang TIDAK terpenuhi sehingga tidak timbul gugatan ganti rugi?',
    options: [
      'Duty (kewajiban asuhan klinis)',
      'Breach of Duty (langgar SOP)',
      'Direct Causation (sebab-akibat)',
      'Informed Consent (izin tertulis)',
      'Damage (kerugian nyata klien)',
    ],
    correct: 4,
    explanation:
      'PEMBAHASAN:\nKeempat unsur 4D (Duty, Dereliction/Breach, Direct Causation, Damage) harus lengkap untuk gugatan ganti rugi kelalaian perdata. Karena pasien selamat tanpa cedera, unsur Damage tidak terpenuhi (termasuk nyaris cedera/near miss).',
  },
  {
    id: 20,
    tm: 12,
    materiTag: 'TM 12 · Sengketa Hukum & LKM 3',
    materiSub: 'Penyelesaian Sengketa UU 17/2023 & Korporasi RS',
    topic: 'Peran Mediasi, MDP, dan Vicarious Liability RS',
    text: 'Belajar dari kasus kelebihan dosis asam tranexamat 10 kali lipat pada LKM 3 yang berujung perawatan ICU akibat catatan obat buruk dan kelelahan kerja panjang, keluarga menggugat rumah sakit dan melaporkan perawat ke polisi. Bagaimana prinsip penyelesaian sengketa dan pertanggungjawaban hukum menurut UU No. 17 Tahun 2023?',
    options: [
      'Mengutamakan mediasi serta rekomendasi Majelis Disiplin Profesi sebelum pidana, dengan tetap meninjau tanggung jawab korporasi RS',
      'Membebankan seluruh ganti rugi perawatan ICU sepenuhnya kepada perawat pelaksana agar rumah sakit bebas dari tanggung jawab sistem',
      'Memproses penahanan pidana langsung oleh kepolisian tanpa perlu meminta penilaian standar profesi dari Majelis Disiplin Profesi',
      'Menghapus seluruh catatan dosis keliru di rekam medis elektronik supaya proses mediasi bersama keluarga dapat berjalan lebih cepat',
      'Menyelesaikan sengketa murni secara tertutup oleh organisasi profesi PPNI karena hukum negara tidak berlaku di dalam lingkungan RS',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nUU No. 17/2023 menekankan penyelesaian sengketa secara mediasi terlebih dahulu, mewajibkan rekomendasi Majelis Disiplin Profesi (MDP) sebelum langkah pidana, serta mengakui tanggung jawab korporasi RS (vicarious liability) bila sistem kerja turut andil.',
  },

  // ══ MATERI 5 (TM 11): Advokasi dalam Keperawatan (Soal 21–25) ══
  {
    id: 21,
    tm: 11,
    materiTag: 'TM 11 · Advokasi Keperawatan',
    materiSub: 'Konsep & Tujuan Advokasi vs Paternalisme',
    topic: 'Memberdayakan Keputusan Terinformasi Pasien',
    text: 'Seorang pasien kanker payudara stadium awal ditawari dua pilihan medis dengan harapan hidup setara: mastektomi atau lumpektomi plus radioterapi. Perawat berkata, "Ibu ikuti saja saran saya memilih mastektomi karena paling praktis, tidak usah baca brosur pilihan satunya." Mengapa pernyataan perawat ini bertentangan dengan hakikat dan tujuan advokasi?',
    options: [
      'Karena menyarankan tindakan medis yang efektif secara biaya tanpa melaporkan rincian tarifnya kepada kasir RS',
      'Karena berubah menjadi paternalisme yang menutup hak informasi serta pemberdayaan otonomi keputusan pasien',
      'Karena pembagian brosur edukasi pasien baru boleh diberikan setelah surat persetujuan operasi ditandatangani',
      'Karena tujuan advokasi keperawatan hanya berlaku bagi pasien kritis yang sudah kehilangan kesadaran penuh',
      'Karena dalam konsep advokasi keperawatan, perawat wajib meyakinkan pasien untuk menolak semua operasi bedah',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nTujuan advokasi adalah menjamin keselamatan, otonomi, dan keadilan dengan membekali pasien informasi jujur bebas bias—bukan mengambil alih hak pilih pasien (paternalisme).',
  },
  {
    id: 22,
    tm: 11,
    materiTag: 'TM 11 · Advokasi Keperawatan',
    materiSub: '5 Ruang Lingkup & 3 Bentuk Advokasi',
    topic: 'Eskalasi Lingkup Individu ke Organisasi & Kebijakan',
    image: '/assets/kdk/tm11-ruang-lingkup.png',
    imageCaption: 'Infografis 5 Ruang Lingkup Advokasi Keperawatan (Slide TM 11).',
    text: 'Merujuk pada infografis 5 Ruang Lingkup Advokasi di atas, seorang perawat bangsal anak memperjuangkan satu pasien balita (01 Individu) agar memakai pompa infus presisi tinggi, namun ia mendapati satu bangsal hanya memiliki dua pompa berfungsi untuk 20 anak. Langkah eskalasi menuju lingkup Organisasi (04) yang paling tepat adalah…',
    options: [
      'Mengeluhkan kekurangan alat secara lisan saat istirahat makan siang tanpa mencatat risiko keselamatan di laporan mutu',
      'Membagikan dua pompa infus tersebut bergilir setiap tiga jam antarbalita tanpa memberi tahu kepala ruangan maupun komite',
      'Menyusun data risiko klinis bangsal anak lalu mengajukannya lewat kepala ruang dan komite mutu demi pengadaan alat',
      'Menyarankan orang tua pasien pindah ke rumah sakit swasta lain secara mandiri tanpa berkoordinasi dengan tim medis',
      'Menunggu rapat pengadaan rutin akhir tahun depan karena masalah keterbatasan alat merupakan urusan logistik non-klinis',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nKetika masalah pasien individu berakar pada keterbatasan sistemik ruangan, advokat mengekskalasikannya ke lingkup Organisasi (04) melalui advokasi kebijakan dan quality improvement berbasis data.',
  },
  {
    id: 23,
    tm: 11,
    materiTag: 'TM 11 · Advokasi Keperawatan',
    materiSub: '5 Aspek Kunci & Advokasi Etis-Langsung',
    topic: 'Perlindungan Pasien Rentan Tidak Mampu Bicara',
    image: '/assets/kdk/tm11-bentuk-advokasi.png',
    imageCaption: 'Infografis 3 Bentuk Advokasi Keperawatan: Langsung, Kebijakan, dan Etis (Slide TM 11).',
    text: 'Seorang pasien lansia tanpa keluarga yang mengalami afasia pasca-stroke tampak meringis dan melindungi luka tekannya setiap kali dimiringkan, sementara regimen analgesiknya belum ditinjau ulang selama dua hari. Perpaduan Advokasi Langsung dan Advokasi Etis yang paling tepat dijalankan perawat berdasarkan 5 aspek kunci advokasi adalah…',
    options: [
      'Mengurangi jadwal pengubahan posisi tidur agar pasien tidak sering meringis kesakitan selama dirawat di bangsal',
      'Menunggu pasien mampu menyebutkan angka skala nyeri secara lisan sebelum melaporkan keluhan kepada dokter jaga',
      'Memberikan obat antinyeri golongan narkotika secara mandiri tanpa resep dokter demi membela kenyamanan pasien',
      'Mengkaji nyeri memakai instrumen perilaku valid lalu melaporkan SBAR ke dokter guna peninjauan terapi analgesik',
      'Mencatat pasien tampak rewel di catatan perkembangan harian karena usia lanjut dianggap wajar mengalami nyeri kronis',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nPasien afasia adalah kelompok rentan. Perawat menjalankan advokasi secara akuntabel dan patuh etis-legal dengan pengkajian nyeri nonverbal objektif lalu mengkomunikasikan datanya ke dokter via SBAR.',
  },
  {
    id: 24,
    tm: 11,
    materiTag: 'TM 11 · Advokasi Keperawatan',
    materiSub: '7 Strategi Advokasi & Tantangan Hierarki',
    topic: 'Sinergi Dukungan Sejawat dan Kolaborasi Interprofesional',
    image: '/assets/kdk/tm11-strategi-advokasi.png',
    imageCaption: 'Tujuh Strategi Perawat dalam Mengadvokasi Pasien (Slide TM 11).',
    text: 'Berdasarkan gambar 7 Strategi Advokasi di atas, seorang perawat junior takut bersuara kembali setelah usulnya menunda pelepasan selang dada (WSD)—karena masih ada undulasi dan produksi aktif—ditolak ketus oleh dokter bedah. Bagaimana perawat senior menerapkan strategi Dukungan Sejawat (06) dan Kolaborasi Interprofesional (05) secara tepat?',
    options: [
      'Meminta perawat junior mengikuti instruksi pelepasan selang sesuai perintah awal agar suasana kerja bangsal tetap harmonis',
      'Mengambil alih kasus dan melarang perawat junior berbicara lagi kepada dokter demi melindungi kesehatan mentalnya',
      'Menyusun keluhan sikap dokter langsung ke direksi sebelum mengklarifikasi ulang data klinis produksi selang dada',
      'Mencatat keberatan di buku internal perawat saja sambil menunggu visite rutin esok pagi tanpa menghubungi ulang dokter',
      'Memvalidasi data perawat junior, mendampingi penyusunan tren WSD via SBAR, lalu melakukan konfirmasi ulang profesional',
    ],
    correct: 4,
    explanation:
      'PEMBAHASAN:\nStrategi Dukungan Sejawat (06) menguatkan keberanian perawat junior menghadapi hambatan hierarki, sedangkan Kolaborasi Interprofesional (05) menyampaikan bukti klinis terstruktur demi keselamatan pasien.',
  },
  {
    id: 25,
    tm: 11,
    materiTag: 'TM 11 · Advokasi Keperawatan',
    materiSub: '6 Karakteristik Perawat Advokat Efektif',
    topic: 'Ketegasan Moral dan Kompetensi Klinis Advokat',
    text: 'Seorang pasien pasca-perdarahan saluran cerna dijadwalkan pulang sore ini, namun pukul 13.00 perawat menemukan pasien pusing saat duduk, nadi naik menjadi 114×/menit, dan keluar melena segar 250 mL. Manakah karakteristik perawat advokat efektif yang paling krusial diwujudkan dalam tindakan segera perawat saat itu?',
    options: [
      'Ketegasan & kompetensi: menahan pulang sementara, stabilisasi posisi, dan lapor SBAR ke DPJP',
      'Empati pasif: membiarkan pulang sesuai rencana sambil berpesan agar segera kembali ke IGD jika lemas',
      'Kepatuhan administratif: cukup mencatat nadi di grafik tanpa menunda kepulangan karena wewenang DPJP',
      'Netralitas peran: menyuruh keluarga melapor sendiri ke loket administrasi untuk membatalkan surat pulang',
      'Keramahan sosial: memberi air minum hangat dahulu dan menunda pelaporan ke dokter hingga jam visite sore',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nPerawat advokat efektif memadukan pengetahuan/kompetensi klinis (mengenali perdarahan aktif & syok dini) serta ketegasan dan tanggung jawab etis-moral untuk menunda pemulangan demi nyawa pasien.',
  },

  // ══ MATERI 6 (TM 13 & 14A): Konsep Kehilangan & Berduka (Soal 26–30) ══
  {
    id: 26,
    tm: 13,
    materiTag: 'TM 13 · Kehilangan & Berduka',
    materiSub: 'Jenis-Jenis Kehilangan (Aktual vs Persepsi)',
    topic: 'Identifikasi Perceived Loss pada Transisi Hidup',
    text: 'Seorang mantan kepala sekolah usia 61 tahun yang baru pensiun dan didiagnosis hipertensi ringan menangis karena merasa dirinya tidak berguna dan tidak lagi dihormati lingkungan, padahal kondisi keuangannya mapan dan tidak ada kerabat yang meninggal. Menurut konsep jenis kehilangan pada materi TM 13, kondisi utama yang dialaminya adalah…',
    options: [
      'Kehilangan antisipatif menjelang kematian',
      'Kehilangan persepsi pada peran dan harga diri',
      'Kehilangan objek eksternal kepemilikan harta',
      'Bukan kehilangan karena tidak ada organ hilang',
      'Efek samping langsung obat penurun tensi',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nPerceived loss adalah kehilangan bersifat psikologis/subjektif (seperti hilangnya peran jabatan, wibawa, dan harga diri saat pensiun) yang memicu respons berduka nyata dan perlu divalidasi empatik.',
  },
  {
    id: 27,
    tm: 13,
    materiTag: 'TM 13 · Kehilangan & Berduka',
    materiSub: 'Tahapan Berduka Kübler-Ross (Dinamika Non-Linier)',
    topic: 'Fluktuasi Kembali ke Fase Anger',
    image: '/assets/kdk/tm13-kubler-ross.png',
    imageCaption: 'Diagram lima tahap respons berduka Elisabeth Kübler-Ross (Slide TM 13).',
    text: 'Amati diagram Grief Cycle Kübler-Ross di atas. Seorang pasien gagal ginjal kronis yang dua bulan lalu tampak sudah menerima jadwal hemodialisis rutinnya (Acceptance), pagi ini tiba-tiba membanting buku catatannya dan memarahi perawat setelah mendengar akses vaskulernya tersumbat dan harus dioperasi ulang. Analisis keperawatan yang paling tepat adalah…',
    options: [
      'Pasien terbukti berpura-pura menerima kondisinya dulu karena fase Acceptance teoretis tidak pernah mundur lagi',
      'Kemarahan pasca-penerimaan otomatis menandakan gangguan jiwa berat yang harus segera disedasi penuh',
      'Tahapan Kübler-Ross berjalan non-linier; krisis klinis baru dapat memicu kembalinya fase Anger secara wajar',
      'Perawat wajib menegur pasien bahwa kemarahannya tidak logis agar pasien segera kembali tenang seperti semula',
      'Kondisi tersebut merupakan ciri khas tahap Bargaining karena pasien sedang menawar penundaan jadwal operasi',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nModel Kübler-Ross bersifat dinamis dan tidak linier; stresor atau kehilangan tambahan baru dapat mengembalikan pasien sementara ke fase Anger, Bargaining, maupun Depression.',
  },
  {
    id: 28,
    tm: 14,
    materiTag: 'TM 13–14 · Bentuk & Faktor Berduka',
    materiSub: '4 Dimensi Respons & 8 Faktor Memengaruhi Berduka',
    topic: 'Kasus Janda 58 Tahun (7 Bulan Pasca-Kehilangan)',
    text: 'Dalam studi kasus TM 13–14, seorang ibu berusia 58 tahun kehilangan suaminya tujuh bulan lalu (selama 35 tahun seluruh urusan hidup bergantung penuh pada suami). Kini ia insomnia, nafsu makan turun drastis, sulit konsentrasi, dan mengurung diri dari tetangga. Kombinasi dimensi respons berduka dan faktor pemicu utama hambatan kopingnya adalah…',
    options: [
      'Dimensi finansial semata akibat faktor usia lanjut 58 tahun tanpa pengaruh ketergantungan peran rumah tangga',
      'Dimensi spiritual murni yang pasti membaik sendiri tanpa intervensi keperawatan setelah melewati dua belas bulan',
      'Respons berduka antisipatif normal yang dipicu oleh faktor pengalaman kehilangan yang terlalu banyak sebelumnya',
      'Dimensi fisik, kognitif, sosial, & emosional; dipengaruhi hubungan ketergantungan tinggi serta minim dukungan sosial',
      'Dimensi psikotik akut akibat faktor sifat kehilangan terantisipasi yang ditandai meningkatnya interaksi komunitas',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nInsomnia/nafsu makan turun (Fisik), sulit konsentrasi (Kognitif), mengurung diri (Sosial), dan murung (Emosional) mencerminkan 4 dimensi respons berduka, diperberat oleh hubungan ketergantungan peran dan minimnya dukungan sosial (2 dari 8 faktor berduka).',
  },
  {
    id: 29,
    tm: 13,
    materiTag: 'TM 13 · Kehilangan & Berduka',
    materiSub: 'Jenis Respons Berduka (Disenfranchised vs Maladaptif)',
    topic: 'Identifikasi Disenfranchised Grief di Klinik',
    text: 'Seorang perawat komunitas mendampingi seorang klien yang terus menangis tersembunyi karena hewan peliharaan kesayangan yang menemaninya 12 tahun saat hidup sendiri baru mati, sementara lingkungan kerabat menertawakannya karena "hanya seekor hewan". Jenis respons berduka yang sedang dialami klien tersebut adalah…',
    options: [
      'Berduka normal tanpa hambatan',
      'Berduka antisipatif menjelang wafat',
      'Berduka psikotik akut sementara',
      'Koping komunitas sangat efektif',
      'Disenfranchised grief tak diakui',
    ],
    correct: 4,
    explanation:
      'PEMBAHASAN:\nDisenfranchised grief adalah duka nyata atas kehilangan yang dianggap remeh, tidak diakui secara terbuka, atau distigma oleh lingkungan sosial sehingga klien merasa tidak berhak berduka.',
  },
  {
    id: 30,
    tm: 13,
    materiTag: 'TM 13 · Kehilangan & Berduka',
    materiSub: 'Diagnosis NANDA (00301/00302/00285) & Intervensi NIC',
    topic: 'Penetapan Diagnosis Berduka dan Intervensi NIC Tepat',
    image: '/assets/kdk/tm13-askep-nanda.png',
    imageCaption: 'Alur asuhan keperawatan kehilangan NANDA–NOC–NIC (Slide TM 13).',
    text: 'Merujuk pada bagan NANDA–NOC–NIC di atas, seorang pria 45 tahun empat bulan pasca-kematian istrinya berkata kepada perawat: "Saya masih sedih, tetapi saya ingin belajar mengelola rindu ini secara sehat, ikut kelompok dukungan, dan menata kembali jadwal makan anak-anak." Diagnosis NANDA dan fokus intervensi NIC yang paling tepat adalah…',
    options: [
      'Kesiapan untuk Berduka yang Lebih Mendalam (00285); NIC Dukungan Berduka dan Peningkatan Koping adaptif',
      'Berduka Maladaptif (00301); NIC pemaksaan penghapusan seluruh foto dan kenangan mendiang istrinya',
      'Risiko Berduka Maladaptif (00302); NIC pembatasan interaksi pria tersebut dengan kelompok dukungan luar',
      'Penyangkalan Tidak Efektif; NIC konfrontasi tegas bahwa mengurus jadwal makan anak adalah bentuk penghindaran',
      'Koping Keluarga Menurun; NIC penghentian diskusi tentang perasaan sedih agar klien cepat melupakan duka',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nKlien menunjukkan keinginan dan langkah aktif konstruktif untuk memproses dukanya secara sehat, sehingga diagnosis NANDA yang tepat adalah Kesiapan untuk Berduka yang Lebih Mendalam (00285) dengan NIC Dukungan Berduka & Peningkatan Koping.',
  },

  // ══ MATERI 7 (TM 15): Interprofessional Education & Collaborative Practice (Soal 31–35) ══
  {
    id: 31,
    tm: 15,
    materiTag: 'TM 15 · IPE–IPC',
    materiSub: 'Definisi IPE vs IPC (WHO Framework)',
    topic: 'Pembeda Belajar Bersama (IPE) vs Praktik Kolaborasi (IPC)',
    text: 'Menurut kerangka WHO, dua kegiatan berbeda berlangsung di rumah sakit pendidikan: (A) mahasiswa kedokteran, keperawatan, farmasi, dan gizi mengikuti diskusi kasus bersama tentang manajemen diabetes untuk saling mengenal perspektif profesi; (B) di ruang rawat, tim nakes menyusun sasaran terapi terpadu bersama pasien di CPPT. Klasifikasi paling tepat untuk A dan B adalah…',
    options: [
      'A adalah IPC klinis; B adalah multidisiplin paralel',
      'A adalah IPE; B adalah Collaborative Practice (IPC)',
      'A adalah siloed care; B adalah IPE pendidikan dasar',
      'A adalah delegasi medis; B adalah supervisi tunggal',
      'A dan B sama-sama merupakan fungsi dependen perawat',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nIPE (Interprofessional Education) terjadi ketika mahasiswa >= 2 profesi belajar tentang, dari, dan bersama satu sama lain; IPC/CP adalah penerapan kolaborasi nyata di layanan klinis berpusat pada pasien.',
  },
  {
    id: 32,
    tm: 15,
    materiTag: 'TM 15 · IPE–IPC',
    materiSub: 'Konsep Kolaborasi vs Multidisiplin Silo',
    topic: 'Dampak Siloed Care pada Terapi Gagal Jantung',
    text: 'Di bangsal penyakit dalam, dokter jantung menginstruksikan pembatasan cairan ketat bagi pasien gagal jantung kongestif, namun konsulen lain meresepkan obat antiinflamasi NSAID dosis tinggi dan ahli gizi belum diajak berdiskusi sehingga masing-masing bekerja di lembar terpisah tanpa telaah bersama. Fenomena yang terjadi dan solusinya adalah…',
    options: [
      'Sudah merupakan kolaborasi ideal sehingga perbedaan rencana terapi cukup dipilih langsung oleh keluarga pasien',
      'Terjadi kelebihan jumlah profesi sehingga perawat sebaiknya menghapus seluruh instruksi profesi selain jantung',
      'Masih berupa siloed care multidisiplin; harus diubah menjadi kolaborasi IPC dengan sinkronisasi tim di CPPT',
      'Menunjukkan seluruh tenaga kesehatan wajib memiliki kewenangan resep obat yang persis sama tanpa batas peran',
      'Merupakan bentuk efisien hierarki tunggal yang tidak membutuhkan diskusi lintas profesi saat terjadi kontradiksi',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nBekerja paralel di jalurnya masing-masing tanpa komunikasi disebut siloed care yang rawan benturan terapi/obat. Solusinya adalah kolaborasi interprofesional (IPC) dengan komunikasi aktif dan tujuan bersama di CPPT.',
  },
  {
    id: 33,
    tm: 15,
    materiTag: 'TM 15 · IPE–IPC',
    materiSub: '4 Domain Kompetensi Inti IPEC',
    topic: 'Pelanggaran Domain Values & Ethics Antarprofesi',
    text: 'Dalam rapat kasus klinis pasien malnutrisi pasca-bedah, seorang anggota tim menyeletuk bahwa masukan ahli gizi mengenai modifikasi protein enteral "hanya urusan dapur" dan tidak sepenting instruksi tindakan medis. Sikap meremehkan profesi mitra tersebut secara langsung melanggar salah satu dari 4 domain inti IPEC, yaitu…',
    options: [
      'Roles and Responsibilities batas tugas teknis saja',
      'Interprofessional Communication metode SBAR tertulis',
      'Teams and Teamwork penyusunan jadwal ronde mingguan',
      'Values and Ethics saling menghormati antarprofesi',
      'Delegation and Mandate wewenang klinis darurat',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nDomain 1 IPEC (Values & Ethics for Interprofessional Practice) mewajibkan iklim saling menghormati martabat, nilai, dan kontribusi unik setiap profesi kesehatan di atas ego sektoral.',
  },
  {
    id: 34,
    tm: 15,
    materiTag: 'TM 15 · IPE–IPC',
    materiSub: 'Peran Tenaga Kesehatan dalam Tim IPE–IPC',
    topic: 'Kontribusi Spesifik Perawat, Dokter, Apoteker & Ahli Gizi',
    text: 'Pada asuhan pasien diabetes melitus rawat inap dengan ulkus kaki dan gangguan menelan, perawat memantau respons klinis 24 jam, dokter mengevaluasi dosis insulin, apoteker meninjau interaksi serta sediaan obat yang tidak boleh digerus, dan ahli gizi merancang tekstur diet lunak terkontrol kalori. Prinsip utama pembagian kerja tersebut dalam IPEC adalah…',
    options: [
      'Setiap profesi boleh mengambil alih penuh peran profesi lain apabila anggota tim tersebut berhalangan hadir saat visite',
      'Perawat cukup menyerahkan seluruh pemantauan keluhan pasien selama 24 jam kepada tim farmasi dan ahli gizi klinis',
      'Seluruh tenaga kesehatan wajib melaksanakan pengukuran dan tindakan klinis yang identik berulang demi verifikasi ganda',
      'Profesi di luar kedokteran hanya bersifat pelengkap administratif tanpa hak memberi pertimbangan klinis pada tim',
      'Tiap profesi memahami batas perannya sendiri serta menghargai kepakaran unik mitra guna menyusun asuhan terpadu',
    ],
    correct: 4,
    explanation:
      'PEMBAHASAN:\nDomain 2 IPEC (Roles & Responsibilities) menegaskan kejelasan peran masing-masing tenaga kesehatan—perawat (respon holistik 24 jam), dokter (terapi medis), apoteker (keamanan obat), ahli gizi (diit)—sebagai satu tim setara.',
  },
  {
    id: 35,
    tm: 15,
    materiTag: 'TM 15 · IPE–IPC',
    materiSub: 'Komunikasi SBAR, TBAK & Faktor Pendukung IPC',
    topic: 'Eskalasi Kondisi Sepsis via SBAR dan Read-Back (TBAK)',
    text: 'Pukul 02.00 dini hari, seorang ibu pascapersalinan hari ke-2 mendadak menggigil 39,4°C, TD turun 85/50 mmHg, nadi 128×/m, dan lokia berbau busuk. Saat menelepon dokter jaga obstetri, tindakan yang paling tepat mewujudkan Domain 3 (Interprofessional Communication) dalam tim IPE–IPC adalah…',
    options: [
      'Melaporkan terstruktur via SBAR (situasi syok, latar persalinan, data TTV, usul resusitasi) dan verifikasi TBAK',
      'Membacakan kronologi persalinan secara panjang dari pembukaan awal lalu langsung menyuntikkan antibiotik sebelum izin',
      'Mengirimkan foto kertas catatan TTV melalui pesan singkat lalu menunggu balasan teks hingga pergantian shift pagi',
      'Menyampaikan keluhan demam tinggi semata tanpa menyebut penurunan tekanan darah maupun perubahan lokia berbau',
      'Menangani sendiri dengan infus pemeliharaan sampai pagi agar tidak mengganggu waktu istirahat dokter spesialis',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nDomain 3 IPEC menuntut komunikasi klinis yang jelas, padat, terstandar, dan bebas ambiguitas menggunakan metode SBAR (Situation–Background–Assessment–Recommendation) disertai TBAK (Tulis–Baca–Konfirmasi ulang) atas instruksi verbal.',
  },
];
