// src/data/quiziz/kesglob/recallAndUas35.js
// 1) Bacaan Mengingat Sebelum Ujian Kesehatan Global (7 Materi UAS: TM 9–15) — ringkas, cepat diingat.
// 2) Paket 35 Soal UAS Sulit (HOTS C4–C5) Kesehatan Global — 5 soal × 7 TM dengan panjang opsi A–E seimbang
//    serta label materi/TM eksplisit di setiap soal.

export const KESGLOB_QUICK_RECALL = {
  "subject": "Keperawatan Kesehatan Global (KesGlob)",
  "subtitle": "Bacaan cepat 5 menit sebelum masuk ruang UAS — 7 materi inti TM 9–15 (PPT Dosen).",
  "items": [
    {
      "id": "tm09",
      "code": "TM 9 · UAS",
      "title": "Ketenagaan Kesehatan Global & Migrasi Perawat",
      "theory": "Shortage · Maldistribution · Brain Drain · Retensi",
      "oneLiner": "Krisis perawat dunia dipicu jumlah kurang (shortage), sebaran timpang (maldistribution), siklus burnout-turnover, serta migrasi internasional.",
      "keyPoints": [
        "Shortage vs Maldistribution: Shortage = jumlah total perawat secara absolut kurang dari kebutuhan; Maldistribution = perawat menumpuk di kota besar/negara maju sementara daerah terpencil (DTPK) kosong (78% perawat dunia berada di negara yang hanya dihuni 49% populasi dunia).",
        "Push vs Pull Factors Migrasi: Push (pendorong dari negara asal: upah rendah, beban kerja berat, karier mandek); Pull (penarik negara tujuan: gaji kompetitif, fasilitas modern, jenjang karier & keselamatan kerja baik).",
        "Brain Drain vs Brain Gain / Circulation: Brain Drain = hilangnya SDM terampil + investasi pendidikan negara asal; Brain Gain = masuknya remitansi, ilmu baru, jejaring riset. WHO Global Code of Practice melarang rekrutmen aktif sepihak dari negara berdensitas nakes kritis tanpa perjanjian G-to-G yang saling menguntungkan."
      ],
      "examTrap": "Untuk memutus siklus Shortage → Beban naik → Burnout → Turnover di rumah sakit, pilih strategi RETENSI (rasio staf aman, mentoring, dukungan pimpinan, remunerasi adil), bukan sekadar menambah lembur."
    },
    {
      "id": "tm10",
      "code": "TM 10 · UAS",
      "title": "Keperawatan Migran pada Bencana, Konflik & Krisis",
      "theory": "Health EDRM · Sphere Standards · Triase START · PFA · MISP",
      "oneLiner": "Pada bencana & pengungsian, selamatkan nyawa dulu lewat triase, air bersih Sphere ≥15 L/hari, imunisasi campak, MISP Kespro, dan PFA (Look-Listen-Link).",
      "keyPoints": [
        "IDPs vs Refugee vs Asylum Seeker: IDPs mengungsi tapi MASIH DI DALAM batas negaranya sendiri; Refugee melintasi batas negara akibat persekusi/konflik; Asylum Seeker sedang menunggu pengesahan status pengungsi.",
        "Standar Sphere & Prioritas Akut Kamp: Air bersih minimal 15 liter/orang/hari, maksimal 20 orang/jamban, jarak sumber air–jamban ≥30 meter, dan imunisasi massal paling mendesak adalah CAMPAK (usia 6 bulan–15 tahun).",
        "PFA (Psychological First Aid) = LOOK (amati keamanan & kebutuhan dasar), LISTEN (dengarkan tenang tanpa memaksa cerita), LINK (hubungkan ke bantuan/keluarga). MISP/PPAM = paket layanan awal minimum kesehatan reproduksi sejak hari pertama krisis."
      ],
      "examTrap": "Jebakan klasik PFA: JANGAN pernah memilih opsi yang memaksa penyintas menceritakan ulang detail trauma (debriefing paksa)! PFA justru memberi rasa aman, kebutuhan dasar, dan mendengarkan bila korban bersedia."
    },
    {
      "id": "tm11",
      "code": "TM 11 · UAS",
      "title": "Perubahan Iklim, Lingkungan & Panas Ekstrem",
      "theory": "Heat Exhaustion vs Heatstroke · Mitigasi vs Adaptasi",
      "oneLiner": "Heatstroke adalah darurat medis (suhu ≥40°C + gangguan saraf pusat) yang wajib didinginkan cepat dalam 30 menit pertama — bukan diberi parasetamol!",
      "keyPoints": [
        "Heat Exhaustion vs Heatstroke: Heat Exhaustion = suhu <40°C, keringat deras, pusing, tapi kesadaran MASIH UTUH; Heatstroke = suhu inti ≥40°C + DISFUNGSI SSP (bingung, delirium, bicara kacau, kejang, koma).",
        "Aturan Emas Heatstroke (\"Cool First, Transport Second\"): Pendinginan cepat (cold water immersion / kompres es leher-aksila-inguinal + semprot air-kipas) hingga ~38,5–39°C. Antipiretik (parasetamol/NSAID) TIDAK EFEKTIF & kontraindikasi karena bukan demam infeksi.",
        "Mitigasi vs Adaptasi Iklim di Faskes: Mitigasi = menurunkan emisi karbon/limbah (Green Healthcare, panel surya, hemat energi); Adaptasi = meningkatkan daya tahan faskes terhadap bencana iklim (peringatan dini gelombang panas/DBD, bangunan tahan banjir)."
      ],
      "examTrap": "Hati-hati dua jebakan: (1) Pekerja fisik/atlet yang terkena Exertional Heatstroke kulitnya masih bisa basah berkeringat (penentu mutlaknya adalah suhu ≥40°C + gangguan kesadaran/SSP); (2) Jangan pernah pilih parasetamol untuk Heatstroke!"
    },
    {
      "id": "tm12",
      "code": "TM 12 · UAS",
      "title": "AMR, AMS, IPC, Keselamatan Pasien & One Health",
      "theory": "WHO AWaRe · Care Bundles HAIs · 5 Moments · One Health",
      "oneLiner": "Perangi superbugs lewat WHO AWaRe, ambil kultur sebelum antibiotik, evaluasi jam 48–72, bundle CAUTI/VAP, dan kolaborasi lintas sektor One Health.",
      "keyPoints": [
        "Klasifikasi WHO AWaRe: Access (lini 1 spektrum sempit, risiko resistensi rendah), Watch (spektrum luas, risiko resistensi tinggi, pengawasan ketat), Reserve (\"last resort\"/pilihan terakhir khusus MDRO berat seperti kolistin/linezolid).",
        "Peran Perawat AMS & IPC: Ambil kultur SEBELUM dosis pertama antibiotik; lakukan time-out/de-eskalasi jam ke-48–72; 5 Moments Hand Hygiene (sarung tangan TIDAK menggantikan cuci tangan!); Isolasi Contact (MRSA/C.diff), Droplet (>5μm, masker bedah), Airborne (≤5μm: TB/Campak/Varicella → N95 + tekanan negatif).",
        "Care Bundles HAIs & One Health: Cegah CAUTI = evaluasi lepas kateter urin tiap hari; cegah VAP = posisi kepala 30–45° + oral care. One Health (WHO-FAO-WOAH-UNEP) = kesehatan manusia, ternak, pangan, dan lingkungan saling menyebarkan gen resisten."
      ],
      "examTrap": "Pada AMR, yang menjadi kebal adalah MIKROORGANISMENYA (bukan tubuh manusia!). Untuk infeksi C. difficile, wajib cuci tangan pakai sabun & air mengalir karena spora tidak mati hanya dengan handrub alkohol."
    },
    {
      "id": "tm13",
      "code": "TM 13 · UAS",
      "title": "Keperawatan Transkultural, HAM, Etika & Advokasi",
      "theory": "3 Mode Leininger · Interpreter Medis · 4 Prinsip Etika",
      "oneLiner": "Hormati budaya pasien dengan 3 mode Leininger (pertahankan yang baik, negosiasikan yang netral, ubah yang berbahaya secara empatik) & lindungi hak pasien.",
      "keyPoints": [
        "3 Mode Keputusan Leininger: Preservation/Maintenance (pertahankan tradisi yang bermanfaat, mis. doa/sup hangat), Accommodation/Negotiation (sesuaikan tradisi netral agar selaras terapi medis, mis. gelang doa di tangan non-infus), Repatterning/Restructuring (edukasi mengganti tradisi berbahaya, mis. ramuan tanah di tali pusat/pantang protein luka bedah).",
        "Komunikasi Lintas Bahasa: Wajib gunakan penerjemah medis terlatih (medical interpreter), JANGAN pakai anak kecil untuk berita medis sensitif; saat berbicara lewat penerjemah, tetap tatap dan bicara langsung ke PASIEN.",
        "4 Prinsip Etika & HAM: Autonomy (hak memutuskan/informed consent), Beneficence (berbuat baik), Non-Maleficence (tidak membahayakan), Justice (adil tanpa diskriminasi status/suku/migran)."
      ],
      "examTrap": "Saat tradisi klien membahayakan klinis (mis. menabur kopi/abu di luka terbuka), jangan langsung dimarahi/dicela, tetapi pilih Repatterning/Restructuring melalui dialog empatik yang tetap menghormati martabat klien."
    },
    {
      "id": "tm14",
      "code": "TM 14 · UAS",
      "title": "Intervensi Komunitas: Theory of Change & Evaluasi",
      "theory": "Input–Proses–Output–Outcome–Impact · RE-AIM · Fidelity",
      "oneLiner": "Evaluasi program komunitas membedakan produk langsung (Output), perubahan perilaku (Outcome), dan turunnya penyakit jangka panjang (Impact) secara terukur.",
      "keyPoints": [
        "Hirarki Theory of Change (ToC): Input (dana, SDM, modul) → Proses/Aktivitas (pelatihan, penyuluhan) → Output (jumlah langsung: 40 kader terlatih, 200 ibu hadir) → Outcome (perubahan perilaku/cakupan: 82% ibu rutin beri TTD) → Impact (dampak populasi jangka panjang: prevalensi anemia/stunting/DALY turun).",
        "Kerangka Evaluasi RE-AIM: Reach (jangkauan sasaran termasuk kelompok rentan), Effectiveness (manfaat klinis nyata), Adoption (kesediaan Puskesmas/desa mengadopsi), Implementation (kepatuhan protokol/fidelity & biaya), Maintenance (keberlanjutan jangka panjang).",
        "Fidelity vs Cultural Adaptation: Pertahankan komponen inti bukti ilmiah (core components = fidelity), sambil menyesuaikan bahasa, media, dan waktu pelaksanaan dengan budaya setempat (adaptasi periferal)."
      ],
      "examTrap": "Paling sering tertukar di ujian: \"150 warga hadir penyuluhan cuci tangan\" = OUTPUT; \"78% warga mempraktikkan CTPS di rumah\" = OUTCOME; \"kasus diare balita turun 40% dalam setahun\" = IMPACT."
    },
    {
      "id": "tm15",
      "code": "TM 15 · UAS",
      "title": "Proyek Intervensi Kesehatan Global & Policy Brief",
      "theory": "Tujuan SMART · Power–Interest Grid · Policy Brief",
      "oneLiner": "Ubah bukti menjadi aksi kebijakan nyata lewat tujuan SMART, pemetaan pemangku kepentingan, rencana keberlanjutan lokal, dan Policy Brief ringkas.",
      "keyPoints": [
        "5 Kriteria Tujuan SMART: Specific (siapa & lokasi jelas), Measurable (ada angka baseline → target), Achievable (realistis), Relevant (sesuai beban penyakit), Time-bound (tenggat waktu tegas, mis. dalam 6–12 bulan).",
        "Stakeholder Power–Interest Grid: High Power + High Interest (Kadinkes/Kades) = Manage Closely; High Power + Low Interest (pejabat anggaran) = Keep Satisfied; Low Power + High Interest (kader/LSM/penyintas) = Keep Informed & Empowered; Low Power + Low Interest = Monitor.",
        "Policy Brief & Sustainability: Policy Brief harus ringkas (2–4 halaman), bahasa lugas non-jargon, dimulai Executive Summary, memuat bukti data lokal + opsi kebijakan, dan ditutup Rekomendasi Aksi Konkret. Keberlanjutan dijamin lewat integrasi ke APBDes/RKPDes dan kader lokal."
      ],
      "examTrap": "Policy Brief BUKAN ringkasan skripsi penuh rumus statistik! Pilih jawaban yang menekankan dokumen singkat, bahasa lugas bagi pengambil keputusan, berbasis data lokal, dan menawarkan rekomendasi aksi konkret."
    }
  ],
  "cheatTableHead": [
    "Kata Kunci di Kasus Soal",
    "Langsung Arahkan ke Materi",
    "Konsep Kunci Penentu Jawaban"
  ],
  "cheatTableRows": [
    [
      "78% perawat, kota vs DTPK, Push–Pull, Brain Drain, WHO Code",
      "TM 9 · Ketenagaan Global",
      "Shortage vs Maldistribution & strategi Retensi"
    ],
    [
      "IDPs vs Refugee, Sphere 15 L, Campak, START, Look-Listen-Link",
      "TM 10 · Migran & Bencana",
      "PFA non-intrusif, MISP & standar air Sphere"
    ],
    [
      "Suhu ≥40°C + delirium/kejang, petani panas, Green Healthcare",
      "TM 11 · Iklim & Heatstroke",
      "Rapid cooling dulu (tanpa parasetamol) & Mitigasi/Adaptasi"
    ],
    [
      "WHO AWaRe (Access/Watch/Reserve), 48–72 jam, CAUTI/VAP, One Health",
      "TM 12 · AMR, IPC & One Health",
      "Kultur sebelum obat, lepas kateter & isolasi tepat"
    ],
    [
      "Preservation, Accommodation, Repatterning, kendala bahasa",
      "TM 13 · Transkultural & HAM",
      "3 Mode Leininger & penerjemah medis profesional"
    ],
    [
      "Output vs Outcome vs Impact, RE-AIM, Fidelity vs Adaptasi",
      "TM 14 · Theory of Change",
      "Pembedaan indikator evaluasi & pelibatan CBPR"
    ],
    [
      "Target % + tenggat bulan, Power-Interest Grid, Policy Brief",
      "TM 15 · Proyek & Policy Brief",
      "Tujuan SMART, Manage Closely & rekomendasi aksi"
    ]
  ]
};

export const kesglobUas35Hard = [
  {
    "id": 1,
    "materiTag": "TM 9 · Ketenagaan Kesehatan Global & Migrasi",
    "materiSub": "Shortage · Maldistribution · Brain Drain · Retensi",
    "text": "Data profil kesehatan sebuah negara menunjukkan rasio perawat nasional sebenarnya sudah melampaui batas minimum WHO, tetapi 76% perawat terkonsentrasi di rumah sakit swasta ibu kota sementara 42% Puskesmas di daerah kepulauan dan perbatasan tidak memiliki perawat tetap. Diagnosis ketenagaan dan intervensi kebijakan paling tepat adalah...",
    "options": [
      "Maldistribution geografis — solusinya insentif daerah terpencil, fasilitas rumah dinas, dan telehealth",
      "Shortage absolut — solusinya menambah kuota lulusan baru tanpa mengubah penempatan",
      "Brain gain domestik — solusinya mewajibkan seluruh perawat kota pindah sementara satu minggu",
      "Surplus ketenagaan — solusinya membekukan seluruh sekolah keperawatan di wilayah perbatasan",
      "Pull factor internal — solusinya menurunkan upah perawat kota agar setara daerah terpencil"
    ],
    "correct": 0,
    "explanation": "Ketika rasio total nasional mencukupi tetapi sebaran timpang antara kota besar dan daerah terpencil (DTPK), masalah utamanya adalah Maldistribution. Solusinya meliputi insentif khusus DTPK, dukungan hunian/karier, pendidikan berbasis daerah, dan telehealth."
  },
  {
    "id": 2,
    "materiTag": "TM 9 · Ketenagaan Kesehatan Global & Migrasi",
    "materiSub": "Shortage · Maldistribution · Brain Drain · Retensi",
    "text": "Sebuah negara maju dengan populasi menua membuka agensi perekrutan agresif untuk memboyong 500 perawat ICU dari negara berpendapatan rendah yang masuk dalam WHO Health Workforce Support and Safeguards List tanpa kesepakatan pemerintah negara asal. Berdasarkan WHO Global Code of Practice on the International Recruitment of Health Personnel, evaluasi etis paling akurat adalah...",
    "options": [
      "Praktik tersebut sepenuhnya etis karena kebebasan migrasi individu meniadakan tanggung jawab negara",
      "Praktik tersebut dianjurkan WHO karena otomatis meningkatkan mutu layanan ICU di negara asal perawat",
      "Praktik tersebut hanya dilarang apabila perawat yang direkrut belum memiliki pengalaman kerja ICU",
      "Praktik tersebut melanggar prinsip rekrutmen etis karena merekrut aktif dari negara berdensitas kritis tanpa G-to-G",
      "Praktik tersebut diperbolehkan penuh selama agensi swasta menanggung tiket pesawat keberangkatan awal"
    ],
    "correct": 3,
    "explanation": "WHO Global Code of Practice melarang rekrutmen internasional aktif dari negara dalam Safeguards List (densitas nakes kritis) kecuali melalui perjanjian bilateral G-to-G yang adil dan memberi manfaat timbal balik bagi sistem kesehatan negara asal."
  },
  {
    "id": 3,
    "materiTag": "TM 9 · Ketenagaan Kesehatan Global & Migrasi",
    "materiSub": "Shortage · Maldistribution · Brain Drain · Retensi",
    "text": "Di bangsal penyakit dalam, tingkat turnover perawat mencapai 32% dalam setahun. Perawat yang tersisa dipaksa mengambil shift ganda terus-menerus sehingga angka kesalahan obat meningkat dan makin banyak perawat muda mengajukan pengunduran diri. Untuk memutus siklus kekurangan staf secara berkelanjutan, prioritas manajemen keperawatan yang paling tepat adalah...",
    "options": [
      "Menaikkan batas jam lembur wajib perawat senior agar seluruh kekosongan shift terisi cepat",
      "Memperkuat strategi retensi melalui rasio aman, mentoring terstruktur, dan dukungan pimpinan",
      "Menahan surat pengalaman kerja perawat muda selama tiga tahun agar mereka batal mengundurkan diri",
      "Mengurangi waktu orientasi perawat baru menjadi satu hari supaya langsung memegang pasien kritis",
      "Menghentikan seluruh program cuti tahunan perawat hingga rasio tenaga bangsal kembali penuh"
    ],
    "correct": 1,
    "explanation": "Siklus Shortage → Beban kerja tinggi → Burnout → Turnover tinggi hanya bisa diputus lewat strategi retensi (safe staffing ratio, orientasi & mentoring suportif, kepemimpinan transformasional, serta kompensasi adil)."
  },
  {
    "id": 4,
    "materiTag": "TM 9 · Ketenagaan Kesehatan Global & Migrasi",
    "materiSub": "Shortage · Maldistribution · Brain Drain · Retensi",
    "text": "Setelah lima tahun bekerja sebagai perawat geriatri di Jepang melalui skema kemitraan bilateral resmi, seorang perawat Indonesia kembali ke tanah air untuk membuka pusat pelatihan perawatan lansia modern, membawa jejaring riset internasional, dan meningkatkan standar praktik lokal. Dinamika migrasi ketenagaan global yang tergambar pada kasus ini adalah...",
    "options": [
      "Brain drain permanen",
      "Brain waste struktural",
      "Shortage demografis",
      "Maldistribution klinis",
      "Brain gain / circulation"
    ],
    "correct": 4,
    "explanation": "Brain Gain / Brain Circulation terjadi saat migrasi terkelola membawa pulang transfer ilmu, teknologi, pengalaman klinis, jejaring kolaborasi, serta remitansi yang memperkuat kapasitas negara asal."
  },
  {
    "id": 5,
    "materiTag": "TM 9 · Ketenagaan Kesehatan Global & Migrasi",
    "materiSub": "Shortage · Maldistribution · Brain Drain · Retensi",
    "text": "Survei terhadap 200 perawat yang berencana bekerja ke luar negeri menunjukkan dua kelompok alasan: (X) gaji domestik di bawah biaya hidup, minimnya perlindungan hukum saat kekerasan pasien, dan jenjang karier lambat; serta (Y) tawaran gaji tinggi, beasiswa spesialis, dan rasio perawat-pasien ideal di negara tujuan. Klasifikasi faktor migrasi X dan Y secara tepat adalah...",
    "options": [
      "X adalah Pull Factors; Y adalah Push Factors",
      "X dan Y keduanya termasuk Push Factors domestik",
      "X adalah Push Factors; Y adalah Pull Factors",
      "X dan Y keduanya termasuk Pull Factors eksternal",
      "X adalah Retention Factors; Y adalah Safeguard Factors"
    ],
    "correct": 2,
    "explanation": "Push Factors adalah kondisi tidak kondusif di negara asal yang mendorong nakes pergi (upah rendah, beban tinggi, karier stagnan), sedangkan Pull Factors adalah daya tarik negara tujuan (gaji tinggi, karier, keselamatan kerja)."
  },
  {
    "id": 6,
    "materiTag": "TM 10 · Migran, Bencana, Konflik & Krisis",
    "materiSub": "Health EDRM · Sphere · Triase START · PFA · MISP",
    "text": "Akibat erupsi gunung berapi dan konflik agraria di provinsi asal, 3.500 warga terpaksa meninggalkan desanya dan tinggal di tenda penampungan di kabupaten tetangga, tetapi masih berada di dalam wilayah kedaulatan negara yang sama. Istilah hukum dan kesehatan global paling tepat bagi kelompok penduduk tersebut adalah...",
    "options": [
      "Refugees (Pengungsi Lintas Negara)",
      "Internally Displaced Persons (IDPs)",
      "Asylum Seekers (Pencari Suaka Asing)",
      "Economic Migrants (Migran Ekonomi)",
      "Stateless Persons (Tanpa Kewarganegaraan)"
    ],
    "correct": 1,
    "explanation": "Internally Displaced Persons (IDPs) adalah penduduk yang terpaksa mengungsi akibat bencana atau konflik namun tetap berada di dalam batas wilayah negaranya sendiri (belum melintasi perbatasan internasional seperti Refugee)."
  },
  {
    "id": 7,
    "materiTag": "TM 10 · Migran, Bencana, Konflik & Krisis",
    "materiSub": "Health EDRM · Sphere · Triase START · PFA · MISP",
    "text": "Hari ke-2 pascagempa besar, 1.800 penyintas berkumpul di posko padat dengan sanitasi terbatas dan pasokan air baru 6 liter/orang/hari. Banyak balita yang status imunisasinya belum jelas mulai batuk-pilek. Mengacu pada Sphere Humanitarian Standards, dua prioritas intervensi kesehatan masyarakat paling mendesak pada fase akut tersebut adalah...",
    "options": [
      "Membangun rumah permanen tahan gempa dan melakukan skrining kolesterol seluruh lansia",
      "Membagikan suplemen kosmetik kulit dan mewajibkan wawancara detail trauma ke semua warga",
      "Menunda layanan kesehatan ibu hamil sampai bangunan Puskesmas induk selesai direkonstruksi",
      "Mengutamakan pemeriksaan refraksi kacamata sambil menunggu laporan statistik bulan depan",
      "Menaikkan pasokan air bersih minimal 15 L/orang/hari dan menggelar imunisasi campak massal"
    ],
    "correct": 4,
    "explanation": "Standar minimum Sphere menetapkan pasokan air bersih minimal 15 liter/orang/hari untuk minum, memasak, dan higiene dasar, serta imunisasi campak massal segera (6 bulan–15 tahun) karena campak sangat mematikan di kamp padat."
  },
  {
    "id": 8,
    "materiTag": "TM 10 · Migran, Bencana, Konflik & Krisis",
    "materiSub": "Health EDRM · Sphere · Triase START · PFA · MISP",
    "text": "Seorang penyintas banjir bandang duduk terpaku gemetar di pojok tenda sambil memeluk selimut dan menolak berbicara saat ditanya kronologi kejadian. Sebagai perawat yang menerapkan prinsip Psychological First Aid (PFA: Look, Listen, Link), respons awal paling tepat dan aman adalah...",
    "options": [
      "Memaksa penyintas menceritakan ulang seluruh detik-detik bencana agar traumanya segera keluar",
      "Langsung memberikan obat penenang dosis tinggi sebelum mengkaji kebutuhan fisik dasarnya",
      "Memastikan rasa aman, menawarkan minum hangat, hadir tenang tanpa memaksa bicara, lalu hubungkan keluarga",
      "Meminta penyintas berpidato di depan pengungsi lain supaya rasa takutnya cepat menghilang",
      "Meninggalkan penyintas sendirian sampai ia datang sendiri meminta sesi terapi psikiatri"
    ],
    "correct": 2,
    "explanation": "PFA berpegang pada Look (amati keamanan & kebutuhan dasar), Listen (hadir tenang tanpa memaksa cerita), dan Link (hubungkan ke layanan/keluarga). Memaksa penyintas mengulang kronologi trauma (debriefing paksa) justru berisiko memperburuk stres akut."
  },
  {
    "id": 9,
    "materiTag": "TM 10 · Migran, Bencana, Konflik & Krisis",
    "materiSub": "Health EDRM · Sphere · Triase START · PFA · MISP",
    "text": "Dalam insiden tabrakan massal bus pengungsi, perawat melakukan triase cepat metode START. Korban A tidak mampu berjalan, laju napas 34 kali/menit, pengisian kapiler (CRT) 4 detik, dan tampak bingung saat diminta menggenggam tangan. Kategori warna triase START dan urutan penanganan bagi Korban A adalah...",
    "options": [
      "Merah (Immediate) — gawat darurat mengancam nyawa yang wajib ditangani prioritas pertama",
      "Hijau (Minor) — dapat berjalan sendiri dan menunggu perawatan paling akhir",
      "Kuning (Delayed) — cedera serius tetapi kondisi respirasi dan perfusi masih stabil",
      "Hitam (Expectant) — tidak bernapas kembali setelah pembukaan jalan napas sederhana",
      "Biru (Observation) — hanya memerlukan edukasi pemulangan tanpa tindakan medis"
    ],
    "correct": 0,
    "explanation": "Dalam algoritma START, korban tidak bisa berjalan dengan RR >30x/menit, CRT >2 detik, atau tidak mampu mengikuti perintah sederhana langsung diklasifikasikan MERAH (Immediate — prioritas penyelamatan pertama)."
  },
  {
    "id": 10,
    "materiTag": "TM 10 · Migran, Bencana, Konflik & Krisis",
    "materiSub": "Health EDRM · Sphere · Triase START · PFA · MISP",
    "text": "Pada minggu pertama respons bencana gempa di daerah pengungsian, tim medis lapangan berdebat apakah layanan kesehatan reproduksi perlu ditunda sampai fase rehabilitasi karena fokus utama dianggap hanya bedah luka. Berdasarkan pedoman internasional krisis kemanusiaan, paket layanan wajib sejak hari pertama untuk mencegah kematian ibu dan kekerasan seksual adalah...",
    "options": [
      "DOTS — Directly Observed Treatment Short-course",
      "AWaRe — Access, Watch, and Reserve Framework",
      "RE-AIM — Reach and Adoption Evaluation Model",
      "MISP — Minimum Initial Service Package (PPAM)",
      "CBPR — Community-Based Participatory Research"
    ],
    "correct": 3,
    "explanation": "MISP (Minimum Initial Service Package / PPAM Kesehatan Reproduksi) wajib diaktifkan sejak fase akut hari pertama bencana/konflik untuk mencegah kekerasan berbasis gender, menjamin persalinan bersih, dan rujukan kegawatdaruratan obstetri."
  },
  {
    "id": 11,
    "materiTag": "TM 11 · Perubahan Iklim & Panas Ekstrem",
    "materiSub": "Heat Exhaustion vs Heatstroke · Mitigasi vs Adaptasi",
    "text": "Seorang buruh tani usia 42 tahun roboh di tengah sawah saat gelombang panas 41°C. Saat diperiksa di pos kesehatan desa, kulitnya masih basah oleh keringat, suhu rektal 40,8°C, nadi 136x/menit, ia meracau tidak mengenali nama istrinya, lalu mengalami kejang singkat. Diagnosis dan tindakan prioritas 30 menit pertama yang paling tepat adalah...",
    "options": [
      "Heat exhaustion — cukup beri minum oralit dingin dan parasetamol 1.000 mg oral",
      "Demam tifoid akut — berikan antipiretik intravena dan kompres hangat di dahi saja",
      "Exertional heatstroke — segera lakukan pendinginan cepat eksternal sebelum merujuk",
      "Heat cramps ringan — lakukan pijat otot betis lalu minta pasien kembali beristirahat",
      "Dehidrasi ringan — tunggu ambulans kota datang tanpa melakukan pendinginan di lokasi"
    ],
    "correct": 2,
    "explanation": "Suhu inti ≥40°C disertai disfungsi SSP (meracau/delirium/kejang) adalah Heatstroke (pada pekerja fisik disebut Exertional Heatstroke, di mana kulit bisa masih lembap berkeringat). Prinsip emasnya adalah \"Cool First, Transport Second\" lewat pendinginan cepat <30 menit."
  },
  {
    "id": 12,
    "materiTag": "TM 11 · Perubahan Iklim & Panas Ekstrem",
    "materiSub": "Heat Exhaustion vs Heatstroke · Mitigasi vs Adaptasi",
    "text": "Seorang mahasiswa perawat di IGD mengusulkan pemberian parasetamol atau ibuprofen kepada pasien lansia yang datang dengan Classic Heatstroke (suhu 41,2°C dan delirium) akibat gelombang panas di rumah tanpa ventilasi. Alasan farmakofisiologis paling tepat mengapa antipiretik TIDAK diberikan pada heatstroke adalah...",
    "options": [
      "Heatstroke bukan akibat naiknya set-point prostaglandin hipotalamus dan obat berisiko toksik hati-ginjal",
      "Antipiretik bekerja terlalu cepat menurunkan suhu hingga memicu hipotermia berat instan",
      "Antipiretik hanya efektif menurunkan suhu lingkungan bila dikombinasikan dengan antibiotik luas",
      "Pasien lansia tidak memiliki reseptor prostaglandin sehingga obat hanya bekerja pada anak kecil",
      "Suhu di atas 40°C selalu menandakan infeksi virus sehingga wajib diberi antivirus terlebih dahulu"
    ],
    "correct": 0,
    "explanation": "Pada heatstroke, set-point termoregulasi hipotalamus normal (tidak meningkat karena pirogen/prostaglandin seperti pada demam infeksi), melainkan mekanisme pembuangan panas yang gagal. Parasetamol/NSAID tidak efektif sekaligus memperburuk risiko cedera hati/ginjal pada heatstroke."
  },
  {
    "id": 13,
    "materiTag": "TM 11 · Perubahan Iklim & Panas Ekstrem",
    "materiSub": "Heat Exhaustion vs Heatstroke · Mitigasi vs Adaptasi",
    "text": "Dua pekerja konstruksi datang bersamaan dari proyek luar ruang yang terik. Pekerja 1: suhu 38,6°C, berkeringat sangat deras, pusing, mual, tetapi sadar penuh dan menjawab pertanyaan lancar. Pekerja 2: suhu 40,6°C, kulit panas kemerahan, bicara melantur, dan sempoyongan tidak terarah. Pembeda klinis terpenting yang menentukan kegawatdaruratan keduanya adalah...",
    "options": [
      "Usia kronologis dan lama masa kerja di proyek bangunan tersebut",
      "Ada tidaknya keluhan haus ringan dan warna pakaian yang dikenakan",
      "Jumlah keringat di telapak tangan tanpa menilai kesadaran pasien",
      "Ada tidaknya gangguan sistem saraf pusat dan ambang suhu inti ≥40°C",
      "Tekanan darah sistolik tunggal tanpa memeriksa suhu inti tubuh"
    ],
    "correct": 3,
    "explanation": "Pekerja 1 mengalami Heat Exhaustion (suhu <40°C, kesadaran utuh), sedangkan Pekerja 2 mengalami Heatstroke yang mengancam nyawa dengan penanda klinis utama suhu inti ≥40°C + gangguan SSP (delirium/disorientasi/kejang/koma)."
  },
  {
    "id": 14,
    "materiTag": "TM 11 · Perubahan Iklim & Panas Ekstrem",
    "materiSub": "Heat Exhaustion vs Heatstroke · Mitigasi vs Adaptasi",
    "text": "Manajemen rumah sakit daerah menjalankan dua program sekaligus: Program P memasang panel surya atap, mengganti lampu LED hemat energi, dan memilah limbah plastik medis untuk menekan emisi karbon; Program Q membangun generator cadangan di lantai dua bebas banjir serta sistem peringatan dini gelombang panas untuk pasien lansia. Klasifikasi Program P dan Q yang tepat adalah...",
    "options": [
      "Program P adalah Adaptasi Iklim; Program Q adalah Mitigasi Iklim",
      "Program P adalah Mitigasi Iklim; Program Q adalah Adaptasi Iklim",
      "Program P dan Program Q keduanya merupakan Mitigasi Emisi Karbon",
      "Program P dan Program Q keduanya merupakan Respons Tanggap Darurat",
      "Program P adalah Surveilans Vektor; Program Q adalah Eliminasi Limbah"
    ],
    "correct": 1,
    "explanation": "Mitigasi Iklim bertujuan mengurangi penyebab perubahan iklim (menurunkan emisi gas rumah kaca / Green Healthcare), sedangkan Adaptasi Iklim bertujuan menyiapkan sistem kesehatan agar tangguh menghadapi dampak iklim yang sudah terjadi (banjir/gelombang panas)."
  },
  {
    "id": 15,
    "materiTag": "TM 11 · Perubahan Iklim & Panas Ekstrem",
    "materiSub": "Heat Exhaustion vs Heatstroke · Mitigasi vs Adaptasi",
    "text": "Dalam lima tahun terakhir, sebuah kecamatan dataran tinggi yang dulunya terlalu dingin bagi nyamuk Aedes aegypti mulai melaporkan KLB Demam Berdarah Dengue (DBD) setiap musim penghujan yang tidak menentu. Mekanisme ekologi kesehatan yang paling tepat menjelaskan fenomena perubahan iklim tersebut adalah...",
    "options": [
      "Pemanasan global memutus total siklus hidup jentik sehingga nyamuk bermigrasi ke ruangan ber-AC",
      "Hujan ekstrem menurunkan kelembapan udara sehingga virus dengue menular langsung lewat udara",
      "Perubahan iklim menghilangkan antibodi manusia terhadap seluruh penyakit menular tropis",
      "Peningkatan suhu dataran tinggi membuat nyamuk tidak lagi memerlukan air untuk berkembang biak",
      "Kenaikan suhu memperluas jangkauan geografis vektor dan mempercepat inkubasi virus di nyamuk"
    ],
    "correct": 4,
    "explanation": "Kenaikan suhu rata-rata memperluas habitat vektor (Aedes/Anopheles) ke wilayah dataran tinggi yang sebelumnya sejuk, sekaligus memperpendek masa inkubasi ekstrinsik patogen di dalam tubuh nyamuk sehingga laju penularan melonjak."
  },
  {
    "id": 16,
    "materiTag": "TM 12 · AMR, AMS, IPC & One Health",
    "materiSub": "WHO AWaRe · Care Bundles HAIs · One Health",
    "text": "Seorang pasien ICU mengalami sepsis berat akibat infeksi bakteri Klebsiella pneumoniae penghasil karbapenemase (multi-drug resistant) yang gagal merespons antibiotik lini pertama maupun kedua. Dokter spesialis konsultan penyakit infeksi dan tim AMS memutuskan memberikan kolistin/linezolid dengan pengawasan ketat. Dalam klasifikasi WHO AWaRe, obat pilihan terakhir ini termasuk kelompok...",
    "options": [
      "Kelompok Access",
      "Kelompok Watch",
      "Kelompok Routine",
      "Kelompok Reserve",
      "Kelompok Preventive"
    ],
    "correct": 3,
    "explanation": "Dalam klasifikasi WHO AWaRe, kelompok Reserve adalah antibiotik \"last-resort\" yang dicadangkan ketat hanya untuk infeksi bakteri multi-resisten (MDRO) berat yang mengancam jiwa saat pilihan lain gagal."
  },
  {
    "id": 17,
    "materiTag": "TM 12 · AMR, AMS, IPC & One Health",
    "materiSub": "WHO AWaRe · Care Bundles HAIs · One Health",
    "text": "Seorang pasien rawat inap terpasang kateter urin sejak operasi lima hari lalu, padahal sejak hari ketiga ia sudah mampu berjalan ke kamar mandi dan diuresisnya stabil. Dalam penerapan Care Bundle pencegahan CAUTI (Catheter-Associated Urinary Tract Infection), tindakan perawat yang paling berdampak menurunkan risiko infeksi adalah...",
    "options": [
      "Memberikan antibiotik profilaksis spektrum luas setiap hari selama kateter masih terpasang",
      "Melakukan evaluasi harian indikasi kateter dan berkolaborasi melepasnya segera bila tak diperlukan",
      "Mengganti selang kateter secara rutin setiap dua hari meski pasien sebenarnya tidak lagi membutuhkan",
      "Meletakkan kantong urin sejajar di atas kasur pasien agar aliran urin lebih mudah dipantau",
      "Membilas kandung kemih dengan larutan antiseptik pekat tiga kali sehari melalui selang kateter"
    ],
    "correct": 1,
    "explanation": "Faktor risiko terbesar CAUTI adalah durasi pemasangan kateter urin. Elemen paling menentukan dalam CAUTI Care Bundle adalah review harian kebutuhan kateter dan melepasnya segera begitu indikasi klinis tidak lagi ada."
  },
  {
    "id": 18,
    "materiTag": "TM 12 · AMR, AMS, IPC & One Health",
    "materiSub": "WHO AWaRe · Care Bundles HAIs · One Health",
    "text": "Di bangsal isolasi, seorang pasien dirawat dengan diagnosis diare berat akibat infeksi Clostridium difficile (C. diff) yang membentuk spora tahan alkohol. Setelah membantu membersihkan tempat tidur pasien sambil mengenakan sarung tangan dan gaun pelindung, protokol kebersihan tangan (IPC) paling tepat yang wajib dilakukan perawat adalah...",
    "options": [
      "Cukup melepas sarung tangan saja karena tangan perawat terlindungi total dari kontaminasi spora",
      "Menggosok tangan dengan handrub berbasis alkohol selama 10 detik tanpa membilas dengan air",
      "Menyemprotkan cairan disinfektan alkohol ke permukaan luar sarung tangan lalu dipakai ulang",
      "Menunda cuci tangan sampai selesai merawat seluruh pasien lain di kamar sebelah terlebih dahulu",
      "Mencuci tangan menggunakan sabun dan air mengalir secara menyeluruh setelah melepas APD"
    ],
    "correct": 4,
    "explanation": "Spora Clostridium difficile kebal terhadap handrub berbasis alkohol. Oleh karena itu, setelah melepas sarung tangan/gaun pada pasien C. diff, perawat WAJIB mencuci tangan dengan sabun dan air mengalir (friction mekanis menghilangkan spora)."
  },
  {
    "id": 19,
    "materiTag": "TM 12 · AMR, AMS, IPC & One Health",
    "materiSub": "WHO AWaRe · Care Bundles HAIs · One Health",
    "text": "Seorang pasien pneumonia berat baru mendapat terapi antibiotik empiris spektrum luas 56 jam lalu. Hari ini hasil kultur sputum keluar menunjukkan bakteri sensitif terhadap antibiotik spektrum sempit, sementara demam pasien sudah turun dan hemodinamik stabil. Peran strategis perawat dalam program Antimicrobial Stewardship (AMS) pada jendela jam ke-48 hingga 72 tersebut adalah...",
    "options": [
      "Menghentikan seluruh antibiotik secara sepihak tanpa memberi tahu dokter penanggung jawab pasien",
      "Meminta perpanjangan antibiotik spektrum luas selama 21 hari agar bakteri tidak pernah muncul lagi",
      "Mengingatkan tim medis melakukan antibiotic time-out untuk evaluasi de-eskalasi ke spektrum sempit",
      "Menyimpan hasil kultur di rekam medis tanpa melaporkannya sampai jadwal kontrol minggu depan",
      "Menambah dua jenis antibiotik cadangan secara bersamaan untuk mempercepat kepulangan pasien"
    ],
    "correct": 2,
    "explanation": "Antibiotic Time-Out pada jam ke-48 hingga 72 adalah tonggak penting AMS: perawat memantau perbaikan klinis & hasil kultur lalu berdiskusi dengan tim medis untuk de-eskalasi (mengganti ke antibiotik spektrum lebih sempit/rute oral) atau menentukan durasi tepat."
  },
  {
    "id": 20,
    "materiTag": "TM 12 · AMR, AMS, IPC & One Health",
    "materiSub": "WHO AWaRe · Care Bundles HAIs · One Health",
    "text": "Sebuah penelitian menemukan strain bakteri E. coli resisten kolistin yang identik secara genetik pada limbah peternakan ayam pedaging yang mencampurkan antibiotik di pakan ternak, air sungai hilir desa, dan sampel feses warga desa yang tidak pernah dirawat di rumah sakit. Kerangka pengendalian global yang paling tepat mengatasi jalur transmisi lintas sektor ini adalah...",
    "options": [
      "Pendekatan One Health terpadu lintas manusia, hewan, pangan, dan lingkungan",
      "Pendekatan kuratif tunggal di ruang ICU rumah sakit pusat",
      "Pendekatan karantina wilayah tertutup bagi seluruh pasien pascaoperasi",
      "Pendekatan pemberian antibiotik bebas tanpa resep di seluruh apotek desa",
      "Pendekatan pelaporan insiden tunggal tanpa melibatkan dinas peternakan"
    ],
    "correct": 0,
    "explanation": "One Health (kolaborasi WHO–FAO–WOAH–UNEP) menegaskan bahwa penyebaran AMR tidak bisa diselesaikan di rumah sakit saja karena gen resisten mengalir antarmanusia, hewan ternak (penggunaan antibiotik sebagai growth promoter), pangan, dan lingkungan air/tanah."
  },
  {
    "id": 21,
    "materiTag": "TM 13 · Keperawatan Transkultural, HAM & Etika",
    "materiSub": "3 Mode Leininger · Interpreter Medis · Advokasi",
    "text": "Seorang ibu pascapersalinan di desa adat berencana menempelkan ramuan abu dapur dan kunyit mentah pada puntung tali pusat bayinya yang baru lahir karena dipercaya mempercepat pengeringan. Perawat menyadari praktik ini berisiko tinggi memicu tetanus neonatorum dan sepsis. Mode keputusan asuhan budaya Madeleine Leininger dan pendekatan yang paling tepat adalah...",
    "options": [
      "Cultural Care Preservation — membiarkan pemakaian abu dapur demi menghormati tradisi keluarga",
      "Cultural Care Accommodation — mengurangi takaran abu dapur menjadi setengahnya pada tali pusat",
      "Cultural Imposition — memarahi nenek bayi di depan keluarga agar tidak ikut campur merawat cucu",
      "Cultural Blindness — menolak membahas tradisi keluarga dan langsung memulangkan pasien lebih cepat",
      "Cultural Care Repatterning — berdialog empatik mengganti praktik berbahaya dengan perawatan bersih-kering"
    ],
    "correct": 4,
    "explanation": "Ketika suatu praktik budaya terbukti secara ilmiah membahayakan nyawa (seperti mengoleskan abu/tanah pada tali pusat), perawat menerapkan Cultural Care Repatterning/Restructuring secara empatik dan menghormati martabat keluarga."
  },
  {
    "id": 22,
    "materiTag": "TM 13 · Keperawatan Transkultural, HAM & Etika",
    "materiSub": "3 Mode Leininger · Interpreter Medis · Advokasi",
    "text": "Seorang pasien lansia yang akan menjalani operasi meminta izin tetap mengenakan gelang benang doa tipis di pergelangan tangan kirinya sebagai sumber ketenangan batin. Tangan kanannya sudah terpasang jalur infus dan area operasi berada di perut. Berdasarkan tiga mode keputusan Madeleine Leininger, tindakan perawat paling tepat adalah...",
    "options": [
      "Cultural Care Repatterning — memotong gelang benang doa secara paksa sebelum pasien masuk kamar bedah",
      "Cultural Assimilation — mewajibkan pasien melepas seluruh simbol keyakinan selama masa rawat inap",
      "Cultural Care Accommodation — menegosiasikan penempatan gelang aman dan tertutup kasa di sisi non-prosedur",
      "Cultural Ethnocentrism — menjelaskan bahwa keyakinan tradisional pasien tidak rasional bagi dunia medis",
      "Cultural Avoidance — mengabaikan permintaan pasien dan membiarkan tim bedah melepasnya saat terbius"
    ],
    "correct": 2,
    "explanation": "Gelang benang doa tidak membahayakan bila diamankan di ekstremitas yang tidak diinfus/dioperasi (selaras protokol keselamatan bedah). Menegosiasikan praktik netral agar berjalan berdampingan dengan terapi medis adalah Cultural Care Accommodation/Negotiation."
  },
  {
    "id": 23,
    "materiTag": "TM 13 · Keperawatan Transkultural, HAM & Etika",
    "materiSub": "3 Mode Leininger · Interpreter Medis · Advokasi",
    "text": "Seorang pekerja migran yang tidak fasih berbahasa Indonesia harus menerima penjelasan hasil biopsi kanker dan menandatangani informed consent operasi besar. Di ruang tunggu hanya ada anak perempuannya yang berusia 9 tahun yang sedikit bisa berbahasa Indonesia. Standar etis dan praktik komunikasi lintas budaya paling tepat adalah...",
    "options": [
      "Menghadirkan penerjemah medis terlatih atau tele-interpreter dan tetap menatap pasien saat berbicara",
      "Meminta anak usia 9 tahun tersebut menerjemahkan seluruh diagnosis kanker dan risiko operasi",
      "Langsung meminta pasien menandatangani formulir persetujuan operasi tanpa penjelasan agar cepat selesai",
      "Meminta petugas kebersihan rumah sakit yang berasal dari daerah serupa menebak maksud dokter",
      "Berbicara dengan suara jauh lebih keras dalam bahasa Indonesia sambil menunjuk gambar organ tubuh"
    ],
    "correct": 0,
    "explanation": "Menggunakan anak di bawah umur untuk menerjemahkan berita medis serius melanggar etika, akurasi klinis, privasi, dan membebani psikologis anak. Standar emasnya adalah penerjemah medis profesional/tele-interpreter, sambil tetap berbicara langsung menatap pasien."
  },
  {
    "id": 24,
    "materiTag": "TM 13 · Keperawatan Transkultural, HAM & Etika",
    "materiSub": "3 Mode Leininger · Interpreter Medis · Advokasi",
    "text": "Di sebuah klinik kesehatan, seorang pasien pengungsi tanpa kartu identitas lokal datang dengan keluhan demam tinggi dan sesak napas. Seorang staf administrasi menyarankan agar pasien tersebut ditaruh di urutan terakhir setelah seluruh pasien reguler selesai dilayani meskipun kondisinya jauh lebih gawat. Prinsip etika biomedis dan HAM yang sedang dilanggar serta wajib diadvokasi perawat adalah...",
    "options": [
      "Prinsip Veracity — kewajiban menyampaikan data statistik epidemiologi setiap pekan",
      "Prinsip Fidelity — kewajiban menjaga jam kerja lembur staf administrasi tetap singkat",
      "Prinsip Paternalism — hak petugas mengambil seluruh keputusan tanpa persetujuan pasien",
      "Prinsip Justice — hak memperoleh akses pelayanan yang adil tanpa diskriminasi status",
      "Prinsip Confidentiality — kewajiban menyembunyikan nama obat dari rekam medis pasien"
    ],
    "correct": 3,
    "explanation": "Prinsip Justice (Keadilan) dan HAM bidang kesehatan mewajibkan alokasi layanan berdasarkan urgensi klinis dan kebutuhan, bukan diskriminasi kewarganegaraan, status migran, etnis, atau status sosial."
  },
  {
    "id": 25,
    "materiTag": "TM 13 · Keperawatan Transkultural, HAM & Etika",
    "materiSub": "3 Mode Leininger · Interpreter Medis · Advokasi",
    "text": "Seorang pasien dewasa yang sadar penuh dan berkompeten secara mental menolak transfusi darah karena keyakinan agamanya setelah dokter menjelaskan seluruh risiko secara jujur. Keluarga mendesak perawat agar tetap memasang transfusi diam-diam saat pasien tertidur. Sikap advokasi perawat yang paling sesuai prinsip etika keperawatan adalah...",
    "options": [
      "Menuruti desakan keluarga untuk memasang transfusi secara diam-diam demi mencegah perdebatan",
      "Menghormati keputusan otonomi pasien yang terinformasi sambil mendiskusikan opsi terapi alternatif aman",
      "Memulangkan pasien secara paksa tanpa rencana perawatan lanjutan karena menolak prosedur medis",
      "Mengganti dokumen penolakan tindakan dengan tanda tangan keluarga tanpa sepengetahuan pasien",
      "Mengkritik keyakinan agama pasien di hadapan tim jaga agar ia bersedia mengubah keputusannya"
    ],
    "correct": 1,
    "explanation": "Pasien dewasa yang kompeten dan telah menerima informasi lengkap berhak atas otonomi (Autonomy) untuk menerima atau menolak tindakan medis. Perawat mengadvokasi hak pasien, mendokumentasikan penolakan terinformasi, dan mengeksplorasi alternatif klinis yang dapat diterima."
  },
  {
    "id": 26,
    "materiTag": "TM 14 · Intervensi Komunitas & Theory of Change",
    "materiSub": "Input–Output–Outcome–Impact · RE-AIM · Fidelity",
    "text": "Dalam laporan evaluasi program pencegahan diare balita di desa binaan tercatat tiga angka: (1) 180 ibu balita mengikuti lokakarya pembuatan jamban sehat dan CTPS; (2) proporsi ibu yang mempraktikkan cuci tangan pakai sabun di 5 waktu kritis naik dari 30% menjadi 78%; (3) insidensi diare balita di desa turun 42% setelah satu tahun. Klasifikasi indikator (1), (2), dan (3) dalam Theory of Change secara berurutan adalah...",
    "options": [
      "(1) Output; (2) Outcome; (3) Impact",
      "(1) Outcome; (2) Output; (3) Impact",
      "(1) Input; (2) Output; (3) Outcome",
      "(1) Impact; (2) Outcome; (3) Output",
      "(1) Proses; (2) Input; (3) Output"
    ],
    "correct": 0,
    "explanation": "Dalam Logic Model/Theory of Change: jumlah peserta/kegiatan langsung = Output (180 ibu ikut lokakarya); perubahan perilaku/praktik = Outcome (CTPS naik ke 78%); penurunan angka kesakitan/kematian populasi jangka panjang = Impact (diare balita turun 42%)."
  },
  {
    "id": 27,
    "materiTag": "TM 14 · Intervensi Komunitas & Theory of Change",
    "materiSub": "Input–Output–Outcome–Impact · RE-AIM · Fidelity",
    "text": "Sebuah program skrining hipertensi berbasis bukti dari perkotaan diadopsi ke desa nelayan. Hasil audit setahun kemudian menunjukkan program terbukti menurunkan tekanan darah peserta yang ikut, tetapi hanya 18% nelayan miskin yang berhasil terjangkau karena jadwal Posbindu selalu digelar pukul 08.00 pagi saat mereka masih melaut. Dimensi kerangka evaluasi RE-AIM yang paling bermasalah pada kasus ini adalah...",
    "options": [
      "Effectiveness (Efektivitas klinis pada peserta)",
      "Adoption (Kesediaan Puskesmas menerima program)",
      "Implementation (Ketersediaan alat tensimeter)",
      "Reach (Jangkauan populasi sasaran rentan)",
      "Maintenance (Keberlanjutan anggaran tahun depan)"
    ],
    "correct": 3,
    "explanation": "Reach dalam kerangka RE-AIM menilai seberapa besar proporsi dan keterwakilan populasi sasaran (terutama kelompok rentan/pekerja) yang berhasil dijangkau program. Jadwal yang bentrok dengan jam melaut merusak dimensi Reach."
  },
  {
    "id": 28,
    "materiTag": "TM 14 · Intervensi Komunitas & Theory of Change",
    "materiSub": "Input–Output–Outcome–Impact · RE-AIM · Fidelity",
    "text": "Tim perawat komunitas mengadaptasi modul edukasi diabetes berbasis bukti internasional ke masyarakat pedesaan berbahasa daerah. Agar intervensi tetap efektif secara ilmiah sekaligus diterima warga, keseimbangan antara Fidelity dan Cultural Adaptation yang paling tepat adalah...",
    "options": [
      "Mengubah seluruh target glukosa darah dan dosis aktivitas fisik agar lebih mudah diikuti warga",
      "Mempertahankan komponen inti berbasis bukti sambil menyesuaikan bahasa, contoh pangan lokal, dan media",
      "Menerjemahkan seluruh slide secara kaku dalam istilah medis Inggris agar keaslian riset tidak hilang",
      "Menghapus sesi pemantauan gula darah berkala karena dianggap terlalu rumit bagi kader kesehatan desa",
      "Menyerahkan sepenuhnya isi materi klinis kepada persepsi warga tanpa acuan bukti ilmiah terbaru"
    ],
    "correct": 1,
    "explanation": "Ilmu implementasi menekankan pemeliharaan komponen inti (core components / fidelity) yang menentukan efektivitas klinis, sambil mengadaptasi komponen periferal (bahasa, contoh menu lokal, jam kegiatan, media visual) sesuai konteks budaya."
  },
  {
    "id": 29,
    "materiTag": "TM 14 · Intervensi Komunitas & Theory of Change",
    "materiSub": "Input–Output–Outcome–Impact · RE-AIM · Fidelity",
    "text": "Setelah dana hibah proyek pengentasan stunting dari lembaga donor berakhir pada bulan ke-12, seluruh kegiatan kelas balita dan pemberian PMT lokal di tiga desa langsung berhenti total karena kader tidak lagi mendapat honor proyek dan desa tidak memasukkan program ke anggaran rutin. Dimensi evaluasi RE-AIM yang gagal dicapai oleh proyek tersebut adalah...",
    "options": [
      "Dimensi Reach (Jangkauan)",
      "Dimensi Effectiveness (Hasil)",
      "Dimensi Adoption (Adopsi)",
      "Dimensi Implementation",
      "Dimensi Maintenance (Lanjut)"
    ],
    "correct": 4,
    "explanation": "Maintenance (Pemeliharaan/Keberlanjutan) mengukur sejauh mana perilaku kesehatan individu dan pelembagaan program di tingkat organisasi/desa tetap berjalan setelah pendanaan proyek awal selesai."
  },
  {
    "id": 30,
    "materiTag": "TM 14 · Intervensi Komunitas & Theory of Change",
    "materiSub": "Input–Output–Outcome–Impact · RE-AIM · Fidelity",
    "text": "Alih-alih langsung membawa paket program jadi dari kampus, tim perawat mengajak kader Posyandu, tokoh agama, dan ibu balita memetakan sendiri akar masalah anemia desa, memilih media edukasi, hingga menyepakati indikator evaluasi sejak hari pertama. Pendekatan kemitraan komunitas yang diterapkan untuk membangun rasa memiliki (ownership) tersebut adalah...",
    "options": [
      "Top-Down Bureaucratic Program Model",
      "Passive Clinical Surveillance Model",
      "Community-Based Participatory (CBPR)",
      "Unilateral External Donor Mandate",
      "Hospital-Centered Acute Care Model"
    ],
    "correct": 2,
    "explanation": "Community-Based Participatory Research/Approach (CBPR) memosisikan masyarakat sebagai mitra setara dalam seluruh siklus program (pengkajian, perancangan, pelaksanaan, evaluasi) sehingga menghasilkan program yang kontekstual dan berkelanjutan."
  },
  {
    "id": 31,
    "materiTag": "TM 15 · Proyek Intervensi Global & Policy Brief",
    "materiSub": "Tujuan SMART · Stakeholder Grid · Policy Brief",
    "text": "Dalam penyusunan proposal proyek intervensi kesehatan global untuk menurunkan anemia remaja putri di Kecamatan Maju, manakah rumusan tujuan program yang paling memenuhi kelima kriteria SMART (Specific, Measurable, Achievable, Relevant, Time-bound) secara lengkap?",
    "options": [
      "Meningkatkan derajat kesehatan dan kualitas hidup seluruh remaja putri di Indonesia secara menyeluruh",
      "Menurunkan prevalensi anemia remaja putri SMP di Kecamatan Maju dari 34% menjadi 20% dalam 12 bulan",
      "Membagikan tablet tambah darah sesering mungkin kepada siswi sekolah tanpa menetapkan angka target",
      "Menghilangkan 100% seluruh kasus kurang gizi dan penyakit infeksi di kabupaten dalam waktu dua minggu",
      "Mengadakan penyuluhan gizi yang menarik bagi remaja desa apabila anggaran sekolah sudah mencukupi"
    ],
    "correct": 1,
    "explanation": "Rumusan tujuan tersebut memenuhi semua unsur SMART: Specific (remaja putri SMP di Kecamatan Maju), Measurable (dari 34% menjadi 20%), Achievable (penurunan 14 poin realistis), Relevant (fokus anemia), dan Time-bound (dalam 12 bulan)."
  },
  {
    "id": 32,
    "materiTag": "TM 15 · Proyek Intervensi Global & Policy Brief",
    "materiSub": "Tujuan SMART · Stakeholder Grid · Policy Brief",
    "text": "Saat memetakan pemangku kepentingan (Stakeholder Power–Interest Grid) untuk proyek Kawasan Tanpa Rokok dan Klinik Berhenti Merokok desa, Kepala Dinas Kesehatan dan Kepala Desa memiliki kewenangan regulasi-anggaran yang tinggi sekaligus kepedulian tinggi terhadap masalah ISPA balita. Strategi pengelolaan paling tepat bagi kelompok stakeholder ini adalah...",
    "options": [
      "Monitor — cukup dipantau sesekali tanpa melibatkan dalam rapat perencanaan",
      "Keep Minimal Effort — cukup diberi laporan ringkas setelah proyek selesai berjalan",
      "Bypass Authority — jalankan kegiatan di lapangan tanpa koordinasi agar lebih cepat",
      "Passive Inform — kirimkan brosur umum satu kali di akhir masa pelaksanaan proyek",
      "Manage Closely — libatkan secara intensif dalam pengambilan keputusan sejak awal"
    ],
    "correct": 4,
    "explanation": "Pada matriks Power–Interest Grid, pemangku kepentingan dengan High Power dan High Interest berada di kuadran \"Manage Closely\": mereka harus dilibatkan aktif dan intensif sejak perencanaan hingga evaluasi kebijakan."
  },
  {
    "id": 33,
    "materiTag": "TM 15 · Proyek Intervensi Global & Policy Brief",
    "materiSub": "Tujuan SMART · Stakeholder Grid · Policy Brief",
    "text": "Kelompok kader Posyandu dan perkumpulan ibu penyintas TB desa memiliki kepedulian sangat tinggi terhadap keberhasilan program pendampingan minum obat, tetapi kewenangan formal anggaran desa mereka rendah (Low Power – High Interest). Strategi pelibatan paling strategis bagi kelompok ini menurut Stakeholder Grid adalah...",
    "options": [
      "Mengabaikan masukan mereka karena tidak memiliki tanda tangan pengesahan anggaran desa",
      "Meminta mereka berhenti hadir di rapat evaluasi agar diskusi lebih cepat diputuskan pejabat",
      "Keep Informed dan berdayakan mereka sebagai penggerak lapangan serta mitra advokasi",
      "Menempatkan mereka di kuadran Monitor sehingga tidak perlu mendapat pembaruan data program",
      "Menyerahkan seluruh beban pendanaan operasional proyek kepada iuran pribadi para kader"
    ],
    "correct": 2,
    "explanation": "Kelompok Low Power – High Interest masuk kategori \"Keep Informed\": komunikasi rutin dan pemberdayaan mereka sebagai motor penggerak komunitas serta sekutu advokasi sangat vital untuk keberhasilan implementasi lapangan."
  },
  {
    "id": 34,
    "materiTag": "TM 15 · Proyek Intervensi Global & Policy Brief",
    "materiSub": "Tujuan SMART · Stakeholder Grid · Policy Brief",
    "text": "Tim perawat diminta menyusun Policy Brief (Risalah Kebijakan) bagi Bupati dan DPRD agar mengalokasikan anggaran rutin pencegahan stunting dan air bersih. Manakah karakteristik penyusunan Policy Brief yang paling efektif untuk meyakinkan pengambil keputusan non-teknis?",
    "options": [
      "Ringkas 2–4 halaman, diawali Executive Summary, menyajikan data lokal, opsi solusi, dan rekomendasi aksi",
      "Berisi 40 halaman tinjauan pustaka teoretis penuh rumus regresi logistik tanpa ringkasan eksekutif",
      "Hanya memuat opini emosional tanpa data epidemiologi maupun perbandingan biaya-manfaat program",
      "Disusun memakai istilah patofisiologi Latin mendalam agar terlihat ilmiah di hadapan anggota dewan",
      "Menunda penulisan rekomendasi kebijakan sampai seluruh penelitian akademik lima tahun selesai terbit"
    ],
    "correct": 0,
    "explanation": "Policy Brief yang kuat bersifat ringkas (2–4 halaman), bebas jargon rumit, dibuka dengan Executive Summary yang tajam, didukung bukti data lokal yang kredibel, membandingkan opsi kebijakan, dan ditutup rekomendasi aksi yang langsung bisa dieksekusi."
  },
  {
    "id": 35,
    "materiTag": "TM 15 · Proyek Intervensi Global & Policy Brief",
    "materiSub": "Tujuan SMART · Stakeholder Grid · Policy Brief",
    "text": "Sebuah proyek percontohan pemantauan hipertensi berbasis kader di tiga desa binaan menunjukkan hasil sangat baik selama masa pendampingan enam bulan. Agar program tidak mati saat tim perawat menarik diri, langkah Sustainability Plan (Rencana Keberlanjutan) paling strategis adalah...",
    "options": [
      "Mengandalkan donasi insidental mahasiswa setiap semester untuk membeli seluruh strip pemeriksaan",
      "Menyimpan seluruh alat pemeriksaan dan buku pencatatan di kantor kampus usai acara penutupan",
      "Mewajibkan warga membayar tarif komersial tinggi tanpa dukungan jaminan kesehatan atau dana desa",
      "Mengintegrasikan kegiatan ke RKPDes/APBDes, tupoksi Puskesmas, serta transfer keterampilan kader lokal",
      "Membentuk kepanitiaan baru dari luar desa setiap tiga bulan tanpa melatih warga setempat"
    ],
    "correct": 3,
    "explanation": "Keberlanjutan (Sustainability) proyek kesehatan global dicapai dengan melembagakan intervensi ke dalam sistem dan anggaran rutin lokal (RKPDes/APBDes, Posyandu/Puskesmas) serta memastikan transfer kapasitas penuh ke kader/SDM lokal."
  }
];
