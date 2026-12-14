// src/data/quiziz/ikm/recallData.js
// Bacaan Mengingat Sebelum Ujian (Quick Recall) untuk Ilmu Kesehatan Masyarakat (IKM · Prodi Gizi Klinik Polije)
// Mencakup seluruh 8 TM dari 5 PPT Kuliah (Dessya Putri Ayu, S.KM., M.Kes & Dahlia Indah Amareta, S.KM., M.Kes).

export const IKM_QUICK_RECALL = {
  subject: 'Ilmu Kesehatan Masyarakat (IKM) — Bacaan Mengingat UAS Semester 1',
  subtitle:
    'Ringkasan padat seluruh 8 TM Prodi Gizi Klinik: Manajemen Yankes (TM 1), Posyandu & ILP (TM 2), Puskesmas (TM 3), RS & PGRS (TM 4), Pemberdayaan Masyarakat (TM 5), Sistem Rujukan (TM 6), Wabah & Surveilens (TM 7), serta Gizi Masyarakat, 1000 HPK, H.L. Blum & GERMAS (TM 8).',
  items: [
    {
      id: 'ikm-tm1',
      code: 'TM 1 · Manajemen Yankes',
      title: 'Manajemen Pelayanan Kesehatan (6M, POACE & Sistem)',
      theory: 'Efektif vs Efisien · 6M · POACE · Input–Impact · 3 Jenjang Yankes',
      oneLiner:
        'Manajemen yankes menyelaraskan sumber daya 6M lewat siklus POACE agar layanan berjalan efektif (tepat tujuan) dan efisien (hemat sumber daya) dari tingkat Primer hingga Tersier.',
      paragraphs: [
        'Bayangkan mengelola program gizi seperti menyetir mobil menuju target: Efektif berarti kamu benar-benar sampai di tujuan (misalnya target cakupan balita tercapai), sedangkan Efisien berarti bensin, waktu, dan biayanya hemat tanpa pemborosan. Program bisa hemat biaya tapi gagal mencapai sasaran (efisien tapi tidak efektif), atau sukses mencapai target tapi biayanya melambung (efektif tapi tidak efisien).',
        'Seluruh proses manajemen bertumpu pada 6M (Man, Money, Material, Machine, Method, Market) yang digerakkan melalui 5 fungsi POACE (Planning, Organizing, Actuating, Controlling, Evaluating) dalam rantai sistem Input → Process → Output (cakupan layanan langsung) → Outcome (perubahan perilaku/status menengah) → Impact (penurunan prevalensi jangka panjang).',
      ],
      keyPoints: [
        'Efektif vs Efisien: Efektif = ketercapaian tujuan/sasaran; Efisien = optimalisasi penggunaan biaya, waktu, dan tenaga.',
        'Unsur 6M: Man (SDM/kader/nakes), Money (dana), Material (bahan/logistik), Machine (alat/antropometri), Method (SOP/pedoman/jadwal), Market (sasaran/pengguna layanan).',
        'Siklus POACE: Planning (rencana & tujuan), Organizing (struktur & bagi tugas), Actuating (gerakkan pelaksanaan), Controlling (pantau & koreksi rutin), Evaluating (nilai hasil akhir untuk siklus berikutnya).',
        'Rantai Sistem: Input (SDM/alat/dana) → Process (pelaksanaan) → Output (jumlah layanan/cakupan) → Outcome (perubahan perilaku) → Impact (turunnya stunting/AKI/AKB).',
        '3 Tingkatan Yankes: Primer (Puskesmas, Posyandu, klinik: promotif-preventif), Sekunder (RS Tipe B/C/D: spesialistik), dan Tersier (RS Tipe A/Rujukan Nasional: subspesialistik).',
      ],
      examTrap:
        'Jangan tertukar Output vs Outcome vs Impact! Jumlah balita yang ditimbang (92%) = Output; persentase ibu yang mulai praktik menu MP-ASI bergizi = Outcome; turunnya angka stunting kabupaten setelah beberapa tahun = Impact.',
    },
    {
      id: 'ikm-tm2',
      code: 'TM 2 · Posyandu & ILP',
      title: 'Posyandu, Posbindu PTM, Posyandu Remaja & Era ILP',
      theory: 'PKMD 1975 · SKB 1984 · 5 Meja · Posbindu · Remaja 10–18 Th · ILP',
      oneLiner:
        'Posyandu adalah UKBM (dari, oleh, untuk, bersama masyarakat) dengan sistem 5 meja (Meja 1–4 kader, Meja 5 nakes) yang kini bertransformasi menjadi Posyandu Era ILP melayani seluruh siklus hidup.',
      paragraphs: [
        'Akar sejarah Posyandu berawal dari PKMD di Banjarnegara Jawa Tengah (1975) lalu diintegrasikan secara nasional pada 1984 lewat SKB Menkes, BKKBN, dan Mendagri untuk menekan AKI, AKB, dan AKABA. Kegiatan intinya mencakup KIA, KB, 5 Imunisasi dasar <1 tahun (Hepatitis B, Polio, BCG, DPT-HB-HiB, Campak), Gizi, dan Penanggulangan Diare.',
        'Perluasan UKBM melahirkan Posbindu PTM (deteksi faktor risiko melekat, perilaku, lingkungan → faktor antara seperti hipertensi/obesitas/hiperglikemia → PTM) serta Posyandu Remaja (usia 10–18 tahun inklusif disabilitas melalui 5 langkah). Di era Integrasi Layanan Primer (ILP), seluruh layanan siklus hidup disatukan di satu Posyandu yang terhubung dengan Pustu serta diperkuat kunjungan rumah terjadwal.',
      ],
      keyPoints: [
        '5 Meja Posyandu: Meja 1 Daftar, Meja 2 Timbang/Ukur, Meja 3 Catat KMS/Buku KIA, Meja 4 Penyuluhan & PMT (Kader), Meja 5 Pelayanan Kesehatan/Imunisasi/KB Suntik (hanya Tenaga Kesehatan).',
        'Batas Kewenangan Kader KB: kader hanya boleh membagikan kondom dan pil KB ulangan; suntik KB dan imunisasi wajib oleh bidan/perawat di Meja 5.',
        'Posbindu PTM: cek BB/TB/IMT, lingkar perut, TD, GDS, kolesterol, Peakflowmeter (paru), dan IVA (deteksi kanker serviks hanya oleh bidan/dokter terlatih di ruang tertutup).',
        'Posyandu Remaja (10–18 th inklusif): L1 Daftar + kuesioner kecerdasan majemuk → L2 Ukur BB/TB/TD/LILA/LP/anemia → L3 Catat register → L4 Yankes/konseling/TTD → L5 KIE/PKHS/senam.',
        'Sumber Dana & Data: Swadaya warga, swasta/CSR, Kelompok Usaha Bersama (KUB), dan pemerintah; pencatatan memakai SIP/SIM Posyandu.',
      ],
      examTrap:
        'Kader TIDAK BOLEH melakukan suntik KB, imunisasi, atau pemeriksaan IVA! Selain itu, Peakflowmeter adalah alat ukur arus puncak napas paru (bukan pengganti IVA atau cek gula darah).',
    },
    {
      id: 'ikm-tm3',
      code: 'TM 3 · Puskesmas',
      title: 'Puskesmas: 6 Prinsip, Basic Six, Program Gizi & P1–P3',
      theory: 'Permenkes 43/2019 · UKM & UKP · UPGK/UPGI/SKPG · P1–P2–P3',
      oneLiner:
        'Puskesmas menyelenggarakan UKM dan UKP tingkat pertama dengan mengutamakan promotif-preventif melalui 6 prinsip, Basic Six Programs, 4 program gizi, dan manajemen P1–P2–P3.',
      paragraphs: [
        'Permenkes No. 43 Tahun 2019 membagi karakteristik wilayah kerja Puskesmas menjadi 4 kategori: Perkotaan, Pedesaan, Terpencil, dan Sangat Terpencil. Seluruh operasinya berpegang pada 6 prinsip (Paradigma sehat, Pertanggungjawaban wilayah, Kemandirian masyarakat, Ketersediaan akses, Teknologi tepat guna, serta Keterpaduan & kesinambungan).',
        'Di bidang gizi, nutrisionis Puskesmas menggerakkan 4 pilar utama: UPGK (pembinaan keluarga menuju KADARZI), UPGI (gizi institusi seperti sekolah, pesantren, panti, pabrik), Penanggulangan Kelainan Gizi (gizi buruk, GAKY, KVA), dan SKPG (kewaspadaan pangan/gizi, PSG, survei cepat krisis/KLB) dengan sistem pencatatan harian dan pelaporan bulanan ke Dinkes.',
      ],
      keyPoints: [
        'Basic Six Programs: Promosi Kesehatan, Kesehatan Lingkungan, P2PM (Pencegahan & Pengendalian Penyakit), Perbaikan Gizi Masyarakat, Penyembuhan/Yankes Dasar, serta KIA–KB.',
        '4 Program Gizi Puskesmas: UPGK (keluarga → KADARZI), UPGI (institusi: sekolah/pesantren/panti/pabrik), Penanggulangan Kelainan Gizi (gizi buruk, GAKY, KVA), dan SKPG (PSG, survei cepat, kewaspadaan KLB).',
        'Manajemen P1–P2–P3: P1 = Perencanaan (RUK/RPK), P2 = Penggerakan & Pelaksanaan (Lokakarya Mini bulanan intern & triwulanan lintas sektor), P3 = Pengawasan, Pengendalian & Penilaian Kinerja (PKP).',
        '4 Pola Hubungan Kerja Puskesmas: Dinas Kesehatan = Pertanggungjawaban & pembinaan; Kecamatan/Lintas Sektor = Koordinasi; Faskes Strata I Swasta = Kemitraan; FKRTL/RS = Kerja sama rujukan.',
        'Struktur Organisasi: Kepala Puskesmas, Kepala Tata Usaha (TU), PJ UKM Esensial & Pengembangan, PJ UKP/Farmasi/Lab, PJ Jejaring & Jaringan, PJ Bangunan/Prasarana/Alat, dan PJ Mutu.',
      ],
      examTrap:
        'Jangan tertukar UPGK (Keluarga/KADARZI) dengan UPGI (Institusi: pesantren, panti, sekolah, pabrik)! Dan ingat hubungan Puskesmas ke Kecamatan adalah KOORDINASI (pertanggungjawaban hanya ke Dinas Kesehatan).',
    },
    {
      id: 'ikm-tm4',
      code: 'TM 4 · RS & PGRS',
      title: 'Rumah Sakit, PGRS 2013, 4 Langkah PAGT & Makanan RS',
      theory: 'UU 44/2009 · Permenkes 30/2019 · PAGT (ADIME) · 3 Sistem Makanan · RD vs TRD',
      oneLiner:
        'Rumah Sakit wajib memberikan pelayanan paripurna (rawat inap, rawat jalan, gawat darurat) dan fungsi sosial, dengan pelayanan gizi bertumpu pada PGRS 2013, 4 langkah PAGT, 3 sistem penyelenggaraan makanan, dan litbang gizi.',
      paragraphs: [
        'Sejarah RS di Indonesia bermula dari RS VOC (1626), era Raffles, RS Keagamaan, hingga CBZ di Jakarta yang menyediakan layanan gratis bagi pribumi dan warga miskin. Kini, meski RS bergeser dari sekadar lembaga normatif (amal) menuju tata kelola utilitarian (efisien & bermutu), UU No. 44/2009 tetap mewajibkan asas Pancasila dan fungsi sosial baik pada RS Publik (BLU/BLUD) maupun RS Privat (PT/Persero).',
        'Berdasarkan PGRS 2013, pelayanan gizi RS mencakup Asuhan Gizi Rawat Jalan & Rawat Inap (dengan 4 langkah PAGT: Assesmen, Diagnosis 3 domain, Intervensi, Monev), Penyelenggaraan Makanan (8 tahap mulai perencanaan menu hingga evaluasi sisa makanan lewat sistem Swakelola, Diborongkan/Outsourcing, atau Kombinasi), serta Litbang Gizi (Proposal → Pelaksanaan → Laporan).',
      ],
      keyPoints: [
        'Klasifikasi Permenkes 30/2019: RSU (Rumah Sakit Umum) terdiri atas Kelas A, B, C, dan D; RSK (Rumah Sakit Khusus) hanya terdiri atas Kelas A, B, dan C.',
        '4 Langkah PAGT (ADIME): (1) Assesmen (5 data: antropometri, biokimia, fisik-klinis, riwayat makan, riwayat personal), (2) Diagnosis Gizi (3 domain: Asupan/NI, Klinis/NC, Perilaku-Lingkungan/NB), (3) Intervensi (Perencanaan + Implementasi), (4) Monitoring & Evaluasi.',
        '8 Tahap Penyelenggaraan Makanan: Menu → Kebutuhan Bahan → Anggaran → Pengadaan → Penerimaan & Penyimpanan → Persiapan & Pengolahan → Distribusi → Evaluasi (plate waste/mutu).',
        '3 Sistem Penyelenggaraan Makanan: Swakelola (dikelola 100% RS), Diborongkan/Outsourcing (diserahkan ke jasa boga), dan Kombinasi (sebagian produksi oleh mitra, kendali menu/diet khusus & supervisi tetap di RS).',
        'RD vs TRD: Registered Dietitian (S.Gz + Profesi Dietisien) berwenang penuh atas kasus gizi klinis kompleks/risiko tinggi; Technical Registered Dietitian (D3 Gizi) menangani kasus standar/tidak kompleks atau membantu di bawah supervisi RD.',
      ],
      examTrap:
        'Hati-hati klasifikasi RSK pada Permenkes 30/2019: RSK hanya A–C (tidak ada kelas D), sedangkan RSU memiliki A–D! Pada Diagnosis Gizi, mitos/pantangan makanan masuk domain Perilaku-Lingkungan (NB), bukan Klinis.',
    },
    {
      id: 'ikm-tm5',
      code: 'TM 5 · Pemberdayaan',
      title: 'Pemberdayaan Masyarakat: 5 Prinsip, 5 Tahap & 5 Strategi',
      theory: 'WHO 2020 · Haldane 2019 · Siklus 5 Tahap · 5 Strategi · DASHAT/P2L',
      oneLiner:
        'Pemberdayaan menempatkan masyarakat sebagai pelaku utama perubahan kesehatan melalui 5 prinsip, siklus 5 tahapan partisipatif, 5 strategi aksi, dan program nyata seperti Posyandu, P2L, Desa Siaga, serta DASHAT.',
      paragraphs: [
        'Menurut WHO (2020) dan Haldane (2019), pemberdayaan masyarakat bukan sekadar membagi bantuan gratis dari atas ke bawah, melainkan proses partisipatif yang memampukan warga mengenali masalahnya sendiri, memutuskan prioritas, dan bertindak mandiri secara berkelanjutan.',
        'Pelaksanaannya mengikuti siklus 5 tahap: (1) Identifikasi masalah, (2) Prioritisasi (menimbang urgensi, dampak, jumlah terdampak, dan sumber daya), (3) Perencanaan (6 unsur: tujuan, sasaran, metode, jadwal, PJ, indikator), (4) Pelaksanaan (misalnya demo masak MP-ASI lokal), serta (5) Monitoring & Evaluasi partisipatif yang mengukur kehadiran, pengetahuan, sekaligus praktik nyata di rumah tangga.',
      ],
      keyPoints: [
        '5 Prinsip Pemberdayaan: Berbasis kebutuhan lokal, Kesetaraan & kemitraan, Kemandirian, Keberlanjutan, dan Monitoring partisipatif.',
        '4 Kriteria Prioritisasi (Tahap 2): Urgensi (kegawatan), Dampak, Jumlah terdampak, dan Ketersediaan sumber daya.',
        '5 Strategi Pemberdayaan: Community Organizing (bentuk kelompok warga), Community Development (kembangkan potensi/sarana desa), Capacity Building (latih keterampilan kader/warga), Partnership & Networking (jejaring UMKM/KUD/lintas sektor), dan Community Advocacy (dorong kebijakan/Perdes/anggaran).',
        '4 Program Nyata Gizi & Kesehatan: Posyandu (UKBM dasar), P2L (Pekarangan Pangan Lestari: sayur/ikan keluarga), Desa Siaga (ambulans desa/donor darah/siap darurat), dan DASHAT (Dapur Sehat Atasi Stunting berbasis pangan lokal).',
        'Praktikum GKL Polije: luaran video edukasi pemberdayaan masyarakat berformat portrait (vertikal) berdurasi ringkas 1–2 menit.',
      ],
      examTrap:
        'Jangan tertukar 5 Strategi! Melatih skill kader = Capacity Building; membentuk kelompok RW = Community Organizing; menggandeng KUD/UMKM = Partnership & Networking; mendorong terbitnya Perdes Dana Desa = Community Advocacy.',
    },
    {
      id: 'ikm-tm6',
      code: 'TM 6 · Sistem Rujukan',
      title: 'Sistem Rujukan Kesehatan & 5 Level Leavell–Clark',
      theory: 'Depkes 2009 · 5 Level Prevention · Medik vs Kesmas · Horizontal/Vertikal/Parsial',
      oneLiner:
        'Sistem rujukan melimpahkan tanggung jawab timbal balik secara berjenjang (Masyarakat → FKTP → Sekunder → Tersier) melalui mekanisme Medik atau Kesmas serta arah Vertikal, Horizontal, dan Parsial.',
      paragraphs: [
        'Rujukan kesehatan dibagi dua rumpun besar: Rujukan Medik (berfokus kuratif-rehabilitatif individu: transfer Penderita, Pengetahuan/tenaga ahli klinis, dan Bahan Pemeriksaan/spesimen) serta Rujukan Kesehatan Masyarakat (berfokus promotif-preventif komunitas: dukungan Teknologi, Sarana, dan Operasional seperti mobil lab lingkungan atau tim epidemiologi).',
        'Menurut arahnya, Rujukan Vertikal bergerak antar-jenjang (naik dari FKTP ke FKRTL maupun rujuk balik dari RS ke Puskesmas saat pasien kronis sudah stabil), Rujukan Horizontal terjadi antar-faskes setingkat (misal FKTP ke FKTP lain karena keterbatasan alat/SDM sementara atau menetap, dengan 3 manfaat bagi peserta & 2 manfaat bagi FKTP), sedangkan Rujukan Parsial mengirim spesimen/penunjang saja dalam satu episode layanan.',
      ],
      keyPoints: [
        '5 Level Prevention (Leavell & Clark): (1) Health Promotion, (2) Specific Protection, (3) Early Diagnosis & Prompt Treatment, (4) Disability Limitation (cegah amputasi/komplikasi permanen), (5) Rehabilitation (prostesis/pemulihan fungsi).',
        'Skema Berjenjang Indonesia: Masyarakat → Posyandu → Pustu/DPS/BPS → Puskesmas (FKTP) → RS Tipe C/D (Sekunder) → RS Tipe B → RS Tipe A/Rujukan Nasional (Tersier).',
        'Kompetensi Subspesialis FKRTL Tersier: Sp.PD-KEMD, Geriatri, Hemato-Onkologi; Konservasi Gigi (Restorasi/Endodontik); serta KGA (Tumbuh Kembang, ABK, Jaringan Keras-Lunak).',
        '4 Langkah Prosedur Rujukan: Tentukan kegawatdaruratan/indikasi → Stabilisasi & tentukan tujuan → Buat surat rujukan + komunikasi/informasi pasien → Pengiriman & pencatatan rujuk balik.',
        'Hambatan Nyata (termasuk studi antrean loket BPJS RSD dr. Soebandi): persepsi birokrasi berbelit memicu self-referral, keterbatasan SDM/obat di FKTP, serta risiko fraud klaim JKN.',
      ],
      examTrap:
        'Pengiriman sampel dahak ke lab RS tanpa memindahkan pasien = Rujukan PARSIAL (bukan vertikal penuh). Pengiriman mobil lab air saat KLB = Rujukan KESMAS (bukan medik), sedangkan transfer 5 pasien syok ke IGD RSUD = Rujukan MEDIK.',
    },
    {
      id: 'ikm-tm7',
      code: 'TM 7 · Wabah & Surveilens',
      title: 'Wabah, KLB, Rumus AR & CFR, PE & Surveilens Epidemiologi',
      theory: 'Permenkes 82/2014 & 1501/2010 · AR & CFR · 4 Kriteria KLB · 9 Tahap PE',
      oneLiner:
        'Pengendalian wabah memadukan perhitungan Attack Rate & CFR, penetapan 4 kriteria KLB, 9 tahapan Penyelidikan Epidemiologi (Person–Place–Time), serta surveilens kontinu untuk aksi cepat.',
      paragraphs: [
        'Pahami perbedaan skala penyakit dengan tajam: Endemi berarti penyakit selalu ada stabil di wilayah tertentu; KLB/Epidemi adalah lonjakan kasus bermakna di atas normal pada suatu wilayah dan waktu; sedangkan Pandemi adalah epidemi yang melintasi batas negara dan benua. Contoh Dusun Krajan (40 kasus diare dalam 1 minggu, 1–3 hari pascamakan bersama) menunjukkan pola Common Source Outbreak.',
        'Dalam perhitungan epidemiologi, selalu cek denominator (penyebut)! Attack Rate (AR) memakai populasi berisiko/terpapar sebagai penyebut (kasus baru / populasi berisiko × 100%, mis. 50/200 = 25%), sedangkan Case Fatality Rate (CFR) memakai jumlah penderita/kasus sebagai penyebut (jumlah meninggal / jumlah kasus × 100%, mis. 2/50 = 4%).',
      ],
      keyPoints: [
        'Penyakit Potensial Wabah (Permenkes 1501/2010 & 82/2014): Kolera, Pes, DBD, Campak, Polio, Difteri, Malaria, dan Hepatitis; menimbulkan 5 dampak: Kesehatan, Sosial, Ekonomi, Pendidikan, dan Pelayanan Kesehatan.',
        'Rumus Wajib: AR = (Kasus baru ÷ Populasi berisiko) × 100%; CFR = (Jumlah kematian ÷ Jumlah kasus) × 100%. Untuk Food-Specific AR, penyebutnya hanya jumlah orang yang memakan makanan tersebut!',
        '4 Kriteria KLB: (1) timbul penyakit menular baru yang sebelumnya tidak ada, (2) kenaikan kasus 3 kurun waktu berturut-turut, (3) kenaikan kasus ≥2× dibanding periode sebelumnya, (4) kenaikan CFR ≥50% (misal dari 2% ke ≥3%).',
        '9 Tahapan PE: Persiapan → Konfirmasi diagnosis & kebenaran KLB → Definisi & pencarian kasus → Deskripsi Person–Place–Time → Susun hipotesis → Uji hipotesis → Penanggulangan/tindakan → Komunikasi laporan → Evaluasi/surveilens lanjutan.',
        'Survey vs Surveilens (Thacker 2010; Lapau 2013): Survey hanya potret sesaat, sedangkan Surveilens dilakukan sistematis, terus-menerus, teranalisis, dan disertai diseminasi tepat waktu untuk tindakan (information for action).',
      ],
      examTrap:
        'Jebakan hitung paling sering: saat menghitung CFR, JANGAN membagi jumlah kematian dengan seluruh populasi/tamu — bagi HANYA dengan jumlah kasus yang sakit! Dan kenaikan CFR 50% dari 2% artinya naik 1% menjadi 3% (bukan menjadi 52%).',
    },
    {
      id: 'ikm-tm8',
      code: 'TM 8 · Gizi Masyarakat',
      title: 'Gizi Masyarakat, Triple Burden, 1000 HPK, H.L. Blum & GERMAS',
      theory: 'Triple Burden · Kwashiorkor vs Marasmus · 1000 HPK · H.L. Blum · GERMAS & MUDAH',
      oneLiner:
        'Gizi masyarakat mengatasi Triple Burden pada 5 kelompok rentan melalui jendela 1000 HPK (Spesifik 30% + Sensitif 70%), determinan H.L. Blum, GERMAS, PHBS Sekolah, AKSI Bergizi, dan strategi MUDAH.',
      paragraphs: [
        'Indonesia menghadapi Triple Burden of Malnutrition (WNPG 1993 → GNR 2020): gizi kurang/stunting-wasting (Undernutrition), defisiensi mikronutrien/anemia (Hidden Hunger), dan kegemukan/obesitas (Overnutrition) yang berakar pada rendahnya kepadatan zat gizi (low nutrient density). Prevalensi stunting turun dari 37,6% (2013) → 21,6% (2022) → 19,8% (2024–2025) menuju target nasional 14,2% pada 2029, dengan kontribusi Intervensi Spesifik ~30% dan Intervensi Sensitif ~70%.',
        'Kerangka hulu pencegahan berpijak pada Teori H.L. Blum (1974) yang menempatkan Lingkungan dan Perilaku sebagai determinan terbesar derajat kesehatan (di atas Pelayanan Kesehatan dan Genetik). Di masyarakat dan sekolah, hal ini diwujudkan melalui 7 langkah GERMAS (Kemenkes 2017), 10 PHBS Sekolah, 4 Pilar AKSI Bergizi (1 hari/minggu), serta konsumsi TTD berpedoman MUDAH.',
      ],
      keyPoints: [
        'Kwashiorkor vs Marasmus (KEP < -2 SD): Kwashiorkor = defisiensi protein (edema pitting kaki, moon face, rambut merah kusam mudah dicabut); Marasmus = defisiensi energi kronis (old man’s face, iga kelihatan, perut cekung, baggy pants, tanpa edema).',
        '1000 HPK (280 + 180 + 540 hari): 280 hr hamil (ANC ≥6×, ≥2× USG, PMT KEK) + 180 hr (0–6 bln ASI eksklusif) + 540 hr (6–24 bln MP-ASI protein hewani: 6–8 bln lumat, 8–12 bln lembek/semi padat, 12–24 bln padat + PCV/Rotavirus).',
        'Cut-off Hb Anemia & MUDAH: Balita & Ibu Hamil <11 g/dL; Anak & WUS/Remaja Putri <12 g/dL; Laki-laki Dewasa <13 g/dL. MUDAH = Minum TTD, Upayakan air putih/jeruk, Dampingi Vit C, Asupan Fe, Hindari teh/kopi/susu.',
        'Obesitas SKI 2023 & Kebijakan: 19,7% (5–12 th), 16% (13–15 th), dewasa tertinggi PNS/TNI/Polri/BUMN (32%) vs terendah pelajar (12,9%); 4 prinsip (makan, fisik, emosi/stres, tidur) + 4 kebijakan (batasi UPF, batasi gawai, GERMAS, cukai/pajak SSB).',
        'H.L. Blum (1974), 7 GERMAS & 4 Pilar AKSI Bergizi: 4 determinan = Lingkungan, Perilaku, Yankes, Genetik; 4 Pilar AKSI (1 hr/mgg) = Senam bersama, Sarapan bergizi, Edukasi gizi, Minum TTD remaja putri.',
      ],
      examTrap:
        'Jangan terkecoh angka kontribusi stunting: Intervensi SPESIFIK (sektor kesehatan) hanya ~30%, sedangkan Intervensi SENSITIF (air bersih, sanitasi, pendidikan, ketahanan pangan, JKN) menyumbang ~70%! Dan stunting tetap bisa terjadi pada keluarga mampu.',
    },
  ],
  cheatTableHead: ['Kata Kunci di Soal', 'TM & Materi', 'Jawaban / Rumus Kunci'],
  cheatTableRows: [
    ['Hemat biaya tapi target gagal', 'TM 1 · Manajemen', 'Efisien tapi tidak efektif'],
    ['Alat/SDM → Cakupan → Perilaku → Stunting turun', 'TM 1 · Sistem', 'Input → Output → Outcome → Impact'],
    ['Suntik KB / Imunisasi / Pemeriksaan IVA', 'TM 2 · Posyandu/PTM', 'Wajib Tenaga Kesehatan (Meja 5 / Bidan Terlatih), bukan kader'],
    ['Semua siklus hidup + Pustu + kunjungan rumah', 'TM 2 · Era ILP', 'Transformasi Posyandu Integrasi Layanan Primer (ILP)'],
    ['KADARZI vs Pesantren/Panti vs Survei Gagal Panen', 'TM 3 · Gizi Puskesmas', 'UPGK (keluarga) · UPGI (institusi) · SKPG (kewaspadaan)'],
    ['Lokmin triwulanan bersama camat', 'TM 3 · Puskesmas', 'P2 (Penggerakan) & hubungan Koordinasi lintas sektor'],
    ['Mitos dilarang makan ikan saat luka', 'TM 4 · PAGT (Diagnosis)', 'Domain Perilaku dan Lingkungan (NB)'],
    ['RSU Kelas A–D vs RSK Kelas A–C', 'TM 4 · Permenkes 30/2019', 'RSU punya kelas D; RSK hanya kelas A, B, C'],
    ['Latih kader vs Bentuk kelompok vs Dorong Perdes', 'TM 5 · Strategi', 'Capacity Building · Community Organizing · Community Advocacy'],
    ['Kirim sampel dahak TCM saja tanpa pasien', 'TM 6 · Sistem Rujukan', 'Rujukan Parsial (dalam 1 episode layanan)'],
    ['64 sakit dari 160 makan gulai, 4 meninggal', 'TM 7 · Epidemiologi', 'Food-Specific AR = 64/160 (40%); CFR = 4/64 (6,25%)'],
    ['Edema kaki + moon face vs Iga gambang + baggy pants', 'TM 8 · KEP', 'Kwashiorkor (protein↓) vs Marasmus (energi↓)'],
    ['Cut-off Hb Anemia (Balita/Bumil · WUS · Pria)', 'TM 8 · Anemia', '<11 g/dL · <12 g/dL · <13 g/dL (+ strategi MUDAH)'],
    ['Kontribusi penurunan stunting & target 2029', 'TM 8 · Stunting', 'Spesifik ~30% · Sensitif ~70% · Target 14,2% (2029)'],
  ],
};
