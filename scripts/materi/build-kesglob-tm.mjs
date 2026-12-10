#!/usr/bin/env node
/**
 * scripts/materi/build-kesglob-tm.mjs
 * Menghasilkan 14 bab materi resmi PPT Dosen Kesehatan Global (bab-tm01.js .. bab-tm15.js)
 * dan manifest.js yang bersih tanpa PPT/makalah tambahan mahasiswa atau dokumen mentah.
 * Sekaligus melengkapi bab Komdas (TM 1–7, TM 9–14 termasuk bab-perawat-perawat.js).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { questionsByTM } from '../../src/data/quiziz/kesglob/kesglobBank620.js';
import { chapters as kesglobChapters } from '../../src/data/quiziz/kesglob/manifest.js';
import { materiKomdas } from '../../src/data/quiziz/komdas/materiPerTm.js';
import { chapters as komdasChapters } from '../../src/data/quiziz/komdas/manifest.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const KESGLOB_DIR = path.resolve(__dirname, '../../src/data/quiziz/kesglob/materi');
const KOMDAS_DIR = path.resolve(__dirname, '../../src/data/quiziz/komdas/materi');

const TM_CURATED_META = {
  1: {
    ringkasan:
      'Kesehatan Global berfokus pada isu kesehatan yang melampaui batas negara, determinan lintas-sektor, dan pencapaian kesetaraan kesehatan (health equity) bagi seluruh populasi dunia melalui kolaborasi transnasional ("Global thinking, local action").',
    flowTitle: 'Alur "Global Thinking, Local Action" dalam Keperawatan',
    steps: [
      'Identifikasi Masalah Lintas-Batas',
      'Analisis Data, Determinan & Kelompok Rentan',
      'Prioritas Berbasis Equity & Feasibility',
      'Intervensi Promotif-Preventif Komunitas',
      'Evaluasi Dampak & Keberlanjutan',
    ],
    pillarTitle: '6 Prinsip Dasar Kesehatan Global',
    items: [
      'Equity: Keadilan akses & hasil kesehatan',
      'Evidence-Based: Keputusan berbasis bukti ilmiah',
      'Collaboration: Kemitraan lintas profesi & negara',
      'Human Rights: Martabat & perlindungan kelompok rentan',
      'Sustainability: Ketahanan sistem & ekologi',
      'Cultural Humility: Refleksi diri & sensitif budaya',
    ],
    poinUtama: [
      '**Mengapa Kesehatan Menjadi Isu Global:** Penyakit tidak mengenal batas negara (mobilitas manusia, urbanisasi, dan perdagangan mempercepat transmisi patogen), ketimpangan derajat kesehatan masih lebar, serta solusi menuntut kolaborasi lintas negara dan lintas sektor.',
      '**Perbedaan Esensial 3 Domain:** *Global Health* berfokus pada isu transnasional, determinan global, dan kesetaraan lintas negara; *International Health* berfokus pada bantuan/kerja sama bilateral antarnegara (biasanya negara maju ke berkembang); *Public Health* berfokus pada upaya promotif-preventif populasi di dalam satu wilayah/negara.',
      '**3 Peran Kunci Perawat Kesehatan Global:** (1) *Clinician & Educator* (asuhan aman, edukasi, pemberdayaan masyarakat), (2) *Advocate* (memperjuangkan hak pasien, akses layanan, dan kelompok rentan), serta (3) *Change Agent* (menggerakkan inovasi sistem berbasis bukti dan kolaborasi interprofesional).',
      '**Prinsip Cultural Humility vs Cultural Competence:** *Cultural humility* menekankan sikap rendah hati, refleksi kritis seumur hidup terhadap bias pribadi, dan kemitraan setara dengan komunitas, bukan sekadar menghafal daftar karakteristik budaya.',
    ],
    tableHead: ['Aspek Pembeda', 'Kesehatan Global (Global Health)', 'Kesehatan Internasional', 'Kesehatan Masyarakat (Public Health)'],
    tableRows: [
      ['Fokus Geografis', 'Isu yang melampaui batas negara & sistem global', 'Hubungan/bantuan bilateral antarnegara', 'Populasi di dalam satu komunitas/negara'],
      ['Pendekatan Kerja', 'Koalisi multidisiplin, tata kelola global & equity', 'Bantuan teknis & program lintas negara', 'Promotif, preventif, dan proteksi populasi lokal'],
      ['Contoh Isu Utama', 'Pandemi, perubahan iklim, AMR, krisis migran', 'Program bantuan vaksinasi bilateral', 'Imunisasi rutin Puskesmas, surveilans lokal'],
    ],
    tipsUjian:
      'Bedakan dengan tajam antara Global Health (lintas batas + multisektor + global equity), International Health (bantuan antarnegara), dan Public Health (komunitas lokal). Ingat urutan 5 tahap "Global thinking, local action": Identifikasi -> Analisis -> Prioritas -> Intervensi -> Evaluasi.',
  },
  2: {
    ringkasan:
      'Pengukuran beban penyakit global mengandalkan indikator mortalitas, morbiditas, Disability-Adjusted Life Year (DALY = YLL + YLD), Global Health Observatory (GHO), dan UHC Service Coverage Index untuk mengarahkan kebijakan berbasis bukti.',
    flowTitle: 'Siklus Surveilans & Pemanfaatan Indikator Global (GHO -> Kebijakan)',
    steps: [
      'Pengumpulan Data Faskes & Komunitas',
      'Kompilasi Global Health Observatory (GHO)',
      'Perhitungan Beban Penyakit (DALY = YLL + YLD)',
      'Evaluasi UHC Service Coverage Index (0-100)',
      'Perumusan Kebijakan & Alokasi Sumber Daya',
    ],
    pillarTitle: 'Pilar Indikator Kesehatan Global & UHC',
    items: [
      'YLL: Tahun hidup hilang akibat kematian dini',
      'YLD: Tahun hidup dengan disabilitas (Durasi x Bobot)',
      'Insidensi: Kasus baru (deteksi wabah/akut)',
      'Prevalensi: Total kasus lama+baru (beban kronis)',
      'MMR & IMR: Barometer mutu layanan maternal-neonatal',
      'UHC 3 Dimensi: Populasi, Layanan, Proteksi Finansial',
    ],
    poinUtama: [
      '**Global Health Observatory (GHO) & World Health Statistics:** GHO adalah portal data resmi WHO yang menyajikan indikator kesehatan lintas negara, sedangkan *World Health Statistics* adalah laporan tahunan WHO untuk memantau capaian SDGs dan harapan hidup.',
      '**Rumus Wajib DALY (*Disability-Adjusted Life Year*):** **DALY = YLL (*Years of Life Lost*) + YLD (*Years Lived with Disability*)**. Satu DALY setara dengan hilangnya 1 tahun kehidupan sehat. Saat ini, Penyakit Tidak Menular (PTM) menyumbang porsi DALY terbesar secara global.',
      '**Mortalitas vs Morbiditas:** Indikator mortalitas meliputi CDR (*Crude Death Rate*), MMR (Kematian Ibu), IMR (Kematian Bayi), dan CFR (*Case Fatality Rate* = proporsi penderita yang meninggal). Indikator morbiditas meliputi **Insidensi** (kasus baru pada periode tertentu, sensitif untuk menilai kecepatan wabah/efektivitas pencegahan primer) dan **Prevalensi** (seluruh kasus aktif lama + baru, krusial untuk perencanaan sumber daya penyakit kronis).',
      '**UHC Service Coverage Index (Skala 0–100):** Mengukur cakupan layanan esensial melalui 4 domain tracer: (1) Kesehatan reproduksi, maternal, neonatal, dan anak (RMNCH), (2) Penyakit menular, (3) Penyakit tidak menular (PTM), serta (4) Kapasitas dan akses layanan.',
    ],
    tableHead: ['Indikator Kunci', 'Rumus / Definisi Inti', 'Makna Epidemiologis & Kegunaan Utama'],
    tableRows: [
      ['DALY', 'YLL (kematian dini) + YLD (disabilitas)', 'Mengukur total beban penyakit (1 DALY = 1 tahun sehat yang hilang)'],
      ['Insidensi', 'Kasus BARU / populasi berisiko pada periode waktu', 'Menilai laju penularan penyakit akut/wabah & keberhasilan pencegahan primer'],
      ['Prevalensi', 'TOTAL kasus (lama + baru) / total populasi', 'Merencanakan kebutuhan obat, tempat tidur, dan layanan penyakit kronis'],
      ['Case Fatality Rate (CFR)', '(Kematian akibat penyakit X / Total kasus X) x 100%', 'Mengukur tingkat keganasan/letalitas suatu penyakit akut'],
      ['UHC Coverage Index', 'Rerata geometrik 14 indikator tracer (skala 0–100)', 'Memantau cakupan layanan esensial & perlindungan finansial penduduk'],
    ],
    tipsUjian:
      'Hafalkan rumus DALY = YLL + YLD! Jika soal menanyakan perencanaan kebutuhan obat/perawat untuk penyakit kronis (mis. Hipertensi/DM), pilih PREVALENSI. Jika soal menanyakan evaluasi pelonjakan wabah baru (mis. DBD/COVID-19), pilih INSIDENSI.',
  },
  3: {
    ringkasan:
      'Determinan Sosial Kesehatan (Social Determinants of Health / SDOH) merupakan kondisi non-medis tempat seseorang lahir, tumbuh, bekerja, dan menua yang menyumbang mayoritas variasi status kesehatan dan ketimpangan (health inequity) di masyarakat.',
    flowTitle: 'Kaskade Determinan Hulu (Upstream) ke Dampak Hilir (Downstream)',
    steps: [
      'Konteks Sosial-Ekonomi, Politik & Kebijakan Makro',
      'Posisi Sosial: Pendidikan, Pekerjaan, Pendapatan & Gender',
      'Lingkungan Permukiman, Pangan &Determinan Komersial',
      'Perilaku Kesehatan & Faktor Psikososial-Biologis',
      'Luaran Derajat Kesehatan & Kesenjangan (Equity Gap)',
    ],
    pillarTitle: '5 Domain Utama SDOH & Determinan Global',
    items: [
      'Stabilitas Ekonomi: Kemiskinan & jaminan kerja',
      'Akses & Kualitas Pendidikan (Health Literacy)',
      'Akses & Kualitas Layanan Kesehatan',
      'Lingkungan Fisik, Air Bersih, Sanitasi & Perumahan',
      'Konteks Sosial, Budaya, Diskriminasi & Kohesi Komunitas',
      'Commercial Determinants: Pemasaran rokok, UPF & alkohol',
    ],
    poinUtama: [
      '**Model Pelangi Dahlgren & Whitehead:** Menempatkan faktor biologis/genetik di pusat, dikelilingi berturut-turut oleh gaya hidup individu, jejaring sosial-komunitas, kondisi hidup dan kerja (pendidikan, pangan, air-sanitasi, perumahan, faskes), hingga kondisi sosial-ekonomi, budaya, dan lingkungan makro di lapisan terluar.',
      '**Inequality vs Inequity dalam Kesehatan:** *Health inequality* adalah perbedaan status kesehatan yang bersifat biologis/alami (mis. perbedaan usia), sedangkan *health inequity* adalah ketimpangan kesehatan yang **tidak adil, sistematis, dan sebenarnya dapat dicegah** melalui kebijakan publik.',
      '**Intervensi Hulu (*Upstream*) vs Hilir (*Downstream*):** Intervensi hilir menangani dampak klinis pada individu (mis. mengobati diare di klinik), sedangkan intervensi hulu mengubah akar penyebab struktural (mis. penyediaan air bersih, regulasi pajak minuman berpemanis, kebijakan upah layak).',
      '**Commercial Determinants of Health (CDoH):** Aktivitas korporasi transnasional (industri tembakau, makanan ultra-proses/UPF, alkohol, susu formula agresif) yang memengaruhi pola konsumsi dan beban PTM di negara berpendapatan rendah-menengah.',
    ],
    tableHead: ['Konsep Determinan', 'Fokus & Karakteristik', 'Contoh Tindakan Keperawatan / Kebijakan'],
    tableRows: [
      ['Upstream Intervention (Hulu)', 'Mengatasi akar masalah struktural, kebijakan & lingkungan', 'Advokasi kawasan tanpa rokok, sanitasi komunal, pajak gula'],
      ['Downstream Intervention (Hilir)', 'Penanganan klinis dan perubahan perilaku tingkat individu', 'Pemberian obat antihipertensi, konseling diet individu di poli'],
      ['Health Equality (Kesamaan)', 'Memberikan jumlah sumber daya yang persis sama ke semua orang', 'Membagi 100 brosur yang sama ke seluruh desa tanpa melihat buta aksara'],
      ['Health Equity (Keadilan)', 'Menyesuaikan sumber daya sesuai tingkat kerentanan & kebutuhan', 'Mengirim puskesmas keliling & edukasi audio-visual ke desa terpencil'],
    ],
    tipsUjian:
      'Dalam soal studi kasus SDOH, selalu bedakan Equality (sama rata) vs Equity (sesuai kebutuhan kelompok rentan), serta Upstream (kebijakan/sanitasi/struktural) vs Downstream (terapi klinis/kuratif di faskes).',
  },
  4: {
    ringkasan:
      'Dunia menghadapi beban ganda penyakit (Double Burden of Disease): ancaman Emerging & Re-emerging Infectious Diseases yang menuntut surveilans International Health Regulations (IHR 2005), sekaligus ledakan Penyakit Tidak Menular (PTM/NCDs) yang menyumbang >70% kematian global.',
    flowTitle: 'Rantai Respons Wabah & Surveilans Kesehatan Global (IHR 2005)',
    steps: [
      'Deteksi Dini Sinyal Epidemi (EBS & IBS)',
      'Verifikasi Lapangan & Pelaporan Cepat (<24 Jam)',
      'Penilaian Risiko PHEIC oleh WHO (IHR 2005)',
      'Pemutusan Rantai Transmisi, Isolasi & Karantina',
      'Pengendalian Vektor, Vaksinasi & Pemulihan Sistem',
    ],
    pillarTitle: 'Kerangka 4x4 PTM Global & Emerging Diseases',
    items: [
      '4 PTM Utama: Kardiovaskular, Kanker, DM, PPOK/Respirasi',
      '4 Faktor Risiko Perilaku: Tembakau, Diet Buruk, Inaktivitas, Alkohol',
      '4 Faktor Risiko Metabolik: Hipertensi, Obesitas, Hiperglikemia, Dislipidemia',
      'Emerging Diseases: Patogen baru (COVID-19, Nipah, MERS)',
      'Re-emerging Diseases: Penyakit lama bangkit kembali (TB, Difteri, Campak)',
      'WHO PEN & CERDIK/PATUH: Strategi pengendalian PTM di layanan primer',
    ],
    poinUtama: [
      '**Emerging vs Re-emerging Infectious Diseases:** *Emerging disease* adalah infeksi yang baru muncul pada populasi atau meningkat pesat insidensinya/jangkauan geografisnya (mis. SARS-CoV-2, virus Nipah, Ebola). *Re-emerging disease* adalah penyakit menular lama yang sempat terkendali namun melonjak kembali akibat penurunan cakupan imunisasi, mutasi resistensi obat (MDR-TB), atau perubahan ekologi (mis. Difteri, Polio, TB, Malaria).',
      '**Pemicu Spillover Zoonosis:** Lebih dari 60–75% penyakit infeksi emerging bersifat zoonotik, dipicu oleh deforestasi, alih fungsi lahan, perdagangan satwa liar, intensifikasi peternakan, dan perubahan iklim.',
      '**Kerangka 4x4 PTM (*Non-Communicable Diseases*) WHO:** 4 penyakit utama (Penyakit Kardiovaskular, Kanker, Penyakit Pernapasan Kronis/PPOK, dan Diabetes Melitus) didorong oleh 4 faktor risiko perilaku yang dapat dimodifikasi (merokok, diet tinggi garam/gula/lemak trans, kurang aktivitas fisik, dan konsumsi alkohol berbahaya).',
      '**Strategi Pencegahan PTM di Indonesia (CERDIK & PATUH):** **CERDIK** untuk populasi sehat/berisiko (Cek kesehatan berkala, Enyahkan asap rokok, Rajin aktivitas fisik, Diet seimbang, Istirahat cukup, Kelola stres); **PATUH** untuk penderita PTM agar terhindar dari komplikasi.',
    ],
    tableHead: ['Kategori Masalah', 'Definisi & Mekanisme Utama', 'Contoh Penyakit & Fokus Intervensi Perawat'],
    tableRows: [
      ['Emerging Diseases', 'Patogen baru atau baru berpindah dari hewan ke manusia (spillover)', 'COVID-19, MERS-CoV, Nipah -> Surveilans ketat, isolasi & biosecurity'],
      ['Re-emerging Diseases', 'Penyakit lama muncul kembali karena gap imunisasi / resistensi obat', 'Difteri, Campak, MDR-TB -> Kejar imunisasi (catch-up) & pengawasan DOTS'],
      ['PTM (NCDs 4x4)', 'Penyakit kronis non-infeksi akibat interaksi perilaku, metabolik & SDOH', 'Stroke, PJK, DM Tipe 2, Kanker, PPOK -> Skrining Posbindu, CERDIK & PATUH'],
      ['Double Burden', 'Koeksistensi tingginya infeksi/malnutrisi dan lonjakan obesitas/PTM', 'Stunting pada balita sekaligus hipertensi/DM pada orang dewasa di satu keluarga'],
    ],
    tipsUjian:
      'Ingat perbedaan Emerging (baru muncul: COVID-19, Nipah) vs Re-emerging (pernah turun lalu naik lagi: Difteri akibat drop imunisasi, TB akibat resistensi obat). Untuk PTM, hafalkan matriks 4 penyakit utama x 4 faktor risiko perilaku!',
  },
  5: {
    ringkasan:
      'Resistensi Antimikroba (AMR) terjadi ketika mikroorganisme bermutasi sehingga kebal terhadap obat antimikroba. Pengendaliannya menuntut program Antimicrobial Stewardship (AMS) dengan prinsip "5 Tepat", penerapan 5 Moments Hand Hygiene WHO, dan kewaspadaan isolasi berbasis transmisi (IPC).',
    flowTitle: 'Alur Antimicrobial Stewardship (AMS) & Kewaspadaan IPC Perawat',
    steps: [
      'Skrining Klinis & Pengambilan Kultur Sebelum Antibiotik',
      'Pemberian Antimikroba Sesuai Prinsip 5 Tepat',
      'Penerapan 5 Moments Hand Hygiene & APD Isolasi',
      'Time-Out & Re-evaluasi Klinis Jam ke-48 hingga 72',
      'De-eskalasi Terapi & Edukasi Kepatuhan Pasien',
    ],
    pillarTitle: '4 Mekanisme Resistensi Bakteri & 3 Kewaspadaan Transmisi',
    items: [
      'Inaktivasi Enzimatik: Enzim beta-laktamase merusak cincin obat',
      'Perubahan Target: Modifikasi reseptor/protein pengikat obat',
      'Penurunan Permeabilitas: Pori membran luar menyempit',
      'Pompa Efluks: Bakteri memompa keluar antibiotik secara aktif',
      'Isolasi Contact (MRSA/C.diff): Sarung tangan + Gaun',
      'Isolasi Droplet (>5 mikron) vs Airborne (<=5 mikron, N95 + tekanan negatif)',
    ],
    poinUtama: [
      '**Konsep Penting AMR:** Pada AMR, yang menjadi kebal/resisten adalah **mikroorganismenya (bakteri/virus/jamur/parasit)**, BUKAN tubuh manusia. Penggunaan antibiotik tanpa indikasi pada infeksi virus (seperti ISPA/flu biasa) mempercepat seleksi strain bakteri resisten.',
      '**4 Mekanisme Biologis Resistensi Bakteri:** (1) *Inaktivasi enzimatik* (mis. produksi enzim $\\beta$-laktamase/ESBL), (2) *Perubahan struktur target* (mis. perubahan PBP2a pada MRSA), (3) *Penurunan permeabilitas membran sel*, dan (4) *Aktivasi pompa efluks (efflux pump)* yang membuang obat keluar sel.',
      '**Peran Perawat dalam Antimicrobial Stewardship ("5 Tepat"):** Tepat indikasi & obat, tepat dosis, tepat rute, tepat waktu pemberian, dan tepat durasi (termasuk mengingatkan tim medis untuk evaluasi ulang/*time-out* pada **jam ke-48–72** setelah hasil kultur keluar).',
      '**5 Moments for Hand Hygiene (WHO) & Kewaspadaan Transmisi:** (1) Sebelum menyentuh pasien, (2) Sebelum tindakan bersih/aseptik, (3) Setelah risiko paparan cairan tubuh, (4) Setelah menyentuh pasien, (5) Setelah menyentuh lingkungan sekitar pasien. *Catatan krusial: Penggunaan sarung tangan TIDAK pernah menggantikan hand hygiene!*',
    ],
    tableHead: ['Kewaspadaan Transmisi', 'Ukuran Partikel / Jalur Sebaran', 'APD & Ruang Isolasi Wajib', 'Contoh Patogen Klasik Ujian'],
    tableRows: [
      ['Contact Precautions', 'Kontak langsung kulit-ke-kulit atau permukaan fomit tercemar', 'Sarung tangan + Gaun pelindung (cuci tangan sabun-air untuk C. difficile)', 'MRSA, VRE, Clostridium difficile, Scabies'],
      ['Droplet Precautions', 'Percikan droplet besar (>5 mikron), jarak dekat (~1–2 meter)', 'Masker bedah (surgical mask) + pelindung mata bila tindakan berisiko', 'Influenza, Pertusis, Meningokokus, Difteri'],
      ['Airborne Precautions', 'Inti droplet mikro (<=5 mikron) melayang lama di udara', 'Respirator partikulat N95/FFP2 + Ruang isolasi bertekanan negatif (AIIR)', 'Mycobacterium tuberculosis (TB paru), Campak, Varicella'],
    ],
    tipsUjian:
      'Pertanyaan paling sering keluar: (1) Kultur darah/sputum wajib diambil SEBELUM dosis pertama antibiotik diberikan; (2) Evaluasi de-eskalasi antibiotik dilakukan pada jam ke-48–72; (3) TB, Campak, dan Varicella wajib Airborne Precautions (N95 + ruang tekanan negatif).',
  },
  6: {
    ringkasan:
      'Pendekatan Daur Kehidupan (Life-Course Approach) menjelaskan bagaimana akumulasi risiko, periode kritis 1.000 Hari Pertama Kehidupan (HPK), dan transmisi antargenerasi menentukan kualitas kesehatan jangka panjang, serta analisis model "Three Delays" dalam menurunkan kematian ibu dan bayi.',
    flowTitle: 'Model "Three Delays" (Tiga Keterlambatan) Kematian Maternal & Neonatal',
    steps: [
      'Muncul Tanda Bahaya Kehamilan / Persalinan di Rumah',
      'Delay 1: Terlambat Mengambil Keputusan Mencari Pertolongan',
      'Delay 2: Terlambat Mencapai Fasilitas Kesehatan (Transportasi/Geografis)',
      'Delay 3: Terlambat Mendapat Penanganan Adekuat di Faskes (PONED/PONEK)',
      'Intervensi Komunitas: P4K, Rumah Tunggu Kelahiran & Penguatan Rujukan',
    ],
    pillarTitle: '3 Konsep Inti Daur Kehidupan & Rincian 1.000 HPK',
    items: [
      '270 Hari Kehamilan (Konsepsi s.d. Lahir)',
      '365 Hari Tahun Pertama (Usia 0-12 Bulan: ASI Eksklusif 6 bln + MPASI)',
      '365 Hari Tahun Kedua (Usia 12-24 Bulan: Nutrisi, Imunisasi & Stimulasi)',
      'Akumulasi Risiko: Paparan bahaya menumpuk sepanjang usia',
      'Periode Kritis: Plastisitas otak (1 juta sinaps/detik) & pertumbuhan linier',
      'Transmisi Antargenerasi: Ibu KEK/anemia -> Bayi BBLR/stunting -> Risiko PTM dewasa',
    ],
    poinUtama: [
      '**3 Konsep Inti Pendekatan Daur Kehidupan (*Life-Course Approach*):** (1) *Cumulative Risk* (akumulasi paparan risiko sosial-lingkungan sepanjang hidup), (2) *Critical/Sensitive Periods* (jendela waktu plastisitas organ tertinggi, terutama **1.000 HPK** dan masa remaja/pubertas), serta (3) *Intergenerational Transmission* (siklus kurang gizi dan kerentanan penyakit dari ibu ke anak).',
      '**Perhitungan Tepat 1.000 HPK:** Dimulai sejak **hari pertama konsepsi/pembuahan** (BUKAN sejak bayi lahir) hingga anak berusia tepat 2 tahun: **270 hari** selama kehamilan + **365 hari** tahun pertama kehidupan (0–12 bulan) + **365 hari** tahun kedua kehidupan (12–24 bulan) = 1.000 hari.',
      '**Dampak Intervensi Optimal 1.000 HPK:** Otak membentuk hingga 1 juta koneksi sinaptik per detik. Pemenuhan nutrisi, imunisasi, stimulasi, dan sanitasi pada periode ini meningkatkan skor kognitif/IQ 10–15 poin, mencegah *stunting*, dan menurunkan risiko PTM (diabetes, hipertensi, penyakit jantung) saat dewasa hingga 50% (*Barker Hypothesis / DOHaD*).',
      '**Model *Three Delays* (Thaddeus & Maine) pada Kematian Maternal:** (1) *Delay 1* — terlambat mengenali tanda bahaya dan memutuskan mencari pertolongan (faktor budaya, biaya, kurang pengetahuan, otonomi perempuan rendah); (2) *Delay 2* — terlambat tiba di fasilitas kesehatan (jarak jauh, jalan rusak, ketiadaan ambulans/transportasi); (3) *Delay 3* — terlambat memperoleh asuhan obstetri darurat yang bermutu saat sudah berada di faskes (kurang darah, SDM, atau alat PONED/PONEK).',
    ],
    tableHead: ['Komponen / Fase', 'Rentang Waktu / Karakteristik', 'Prioritas Intervensi Keperawatan'],
    tableRows: [
      ['Fase 1 (270 Hari)', 'Sejak pembuahan hingga persalinan (Trimester 1–3)', 'ANC terpadu min. 6x, tablet tambah darah (TTD), cegah KEK & preeklamsia'],
      ['Fase 2 (365 Hari Pertama)', 'Bayi usia 0–12 bulan', 'Inisiasi Menyusu Dini (IMD), ASI eksklusif 6 bulan, imunisasi dasar, MPASI mulai 6 bulan'],
      ['Fase 3 (365 Hari Kedua)', 'Anak usia 12–24 bulan', 'MPASI padat protein hewani, pemantauan KMS, WASH (air bersih-sanitasi) & stimulasi'],
      ['Delay 1 vs Delay 2 vs Delay 3', 'Keputusan keluarga (D1) -> Transportasi (D2) -> Mutu faskes (D3)', 'Edukasi P4K & suami siaga (D1), ambulans desa/RTK (D2), audit klinis PONEK (D3)'],
    ],
    tipsUjian:
      'Hati-hati jebakan soal 1.000 HPK: selalu dimulai dari KONSEPSI/PEMBUAHAN (270 + 365 + 365 hari). Untuk kasus kematian ibu: jika keluarga masih berunding menunggu izin kerabat -> Delay 1; jika terkendala perahu/jalan putus -> Delay 2; jika sudah sampai RS tapi stok darah/dokter jaga tidak siap -> Delay 3.',
  },
  7: {
    ringkasan:
      'Sistem kesehatan yang tangguh bertumpu pada Primary Health Care (PHC) sebagai fondasi untuk mencapai Universal Health Coverage (UHC), didukung oleh 6 Building Blocks WHO serta tata kelola kesehatan global (Global Health Governance).',
    flowTitle: 'Transformasi Sistem Kesehatan Melalui PHC Menuju UHC',
    steps: [
      'Penguatan 6 Building Blocks Sistem Kesehatan WHO',
      'Implementasi 4 Prinsip Primary Health Care (PHC)',
      'Perluasan 3 Dimensi Kubus UHC (Populasi, Layanan, Finansial)',
      'Tata Kelola Global (WHO, IHR 2005, Penetapan PHEIC)',
      'Pencapaian Akses Adil, Bermutu & Bebas Katastrofik Finansial',
    ],
    pillarTitle: '4 Prinsip PHC & 6 Building Blocks WHO',
    items: [
      'Pemerataan Upaya Kesehatan (Equitable Distribution)',
      'Penekanan Upaya Promotif & Preventif',
      'Penggunaan Teknologi Tepat Guna (Appropriate Technology)',
      'Peran Serta Aktif & Pemberdayaan Masyarakat',
      '6 Building Blocks: Layanan, SDM, Sistem Informasi, Obat/Teknologi, Pembiayaan, Kepemimpinan',
      'Kubus UHC: Siapa dicover, Layanan apa dicover, Berapa biaya ditanggung',
    ],
    poinUtama: [
      '**PHC (*Primary Health Care*) vs *Primary Care*:** *Primary Care* adalah layanan klinis kontak pertama tingkat individu/keluarga (seperti praktik dokter keluarga/klinik pratama). **PHC (*Primary Health Care*)** jauh lebih luas: merupakan pendekatan seluruh masyarakat (*whole-of-society approach*) yang mengintegrasikan layanan primer, fungsi kesehatan masyarakat populasi, kebijakan multisektor, dan pemberdayaan komunitas (Deklarasi Alma-Ata 1978 & Astana 2018).',
      '**4 Prinsip Utama PHC:** (1) Pemerataan upaya kesehatan, (2) Penekanan pada tindakan promotif dan preventif, (3) Penggunaan teknologi tepat guna (efektif, aman, terjangkau, dapat diterima budaya lokal), serta (4) Pelibatan peran serta masyarakat.',
      '**3 Dimensi Kubus UHC (*Universal Health Coverage*):** (1) *Breadth* / Cakupan Populasi (siapa saja yang terlindungi), (2) *Depth* / Cakupan Layanan (paket layanan esensial apa saja yang dijamin beserta mutunya), dan (3) *Height* / Perlindungan Finansial (seberapa besar proporsi biaya yang ditanggung agar warga terhindar dari pengeluaran kesehatan katastrofik/*out-of-pocket*).',
      '**Global Health Governance (Tata Kelola Kesehatan Global):** Mengelola ancaman lintas batas melalui kerja sama aktor: **WHO** (otoritas pengarah teknis, standar global, dan penetapan status **PHEIC** / *Public Health Emergency of International Concern*), **World Bank** (pendanaan pembangunan & penguatan sistem kesehatan), pemerintah nasional, organisasi profesi (ICN/PPNI), dan masyarakat sipil.',
    ],
    tableHead: ['Konsep Sistem Kesehatan', 'Cakupan & Peran Strategis', 'Contoh Implementasi Nyata'],
    tableRows: [
      ['Primary Care', 'Layanan klinis kontak pertama berfokus individu', 'Konsultasi medis dan pengobatan rawat jalan di klinik pratama'],
      ['Primary Health Care (PHC)', 'Pendekatan komprehensif lintas sektor + pemberdayaan populasi', 'Integrasi Layanan Primer (ILP) Puskesmas, Posyandu siklus hidup, UKBM'],
      ['Universal Health Coverage (UHC)', 'Akses layanan bermutu tanpa kesulitan finansial (financial hardship)', 'Jaminan Kesehatan Nasional (JKN/BPJS) dengan subsidi PBI bagi warga miskin'],
      ['WHO vs World Bank', 'WHO = otoritas normatif/PHEIC; World Bank = pembiayaan pembangunan', 'WHO menetapkan standar & PHEIC; World Bank mendanai infrastruktur kesehatan'],
    ],
    tipsUjian:
      'Jangan tertukar antara Primary Care (klinis individu) dan Primary Health Care / PHC (pendekatan komprehensif masyarakat + multisektor + 4 prinsip: pemerataan, preventif, teknologi tepat guna, partisipasi masyarakat).',
  },
  9: {
    ringkasan:
      'Ketenagaan keperawatan global menghadapi tantangan kekurangan staf (shortage), ketimpangan distribusi (maldistribution), siklus burnout-turnover, serta dinamika migrasi internasional perawat (faktor push-pull, brain drain, brain gain, dan WHO Global Code of Practice).',
    flowTitle: 'Siklus Kekurangan Staf (Shortage-Burnout Cycle) & Strategi Retensi',
    steps: [
      'Kekurangan Staf (Shortage) & Maldistribusi Perawat',
      'Lonjakan Rasio Beban Kerja & Jam Kerja Berlebih',
      'Kelelahan Emosional (Burnout) & Risiko Keselamatan Pasien',
      'Peningkatan Keinginan Keluar (Turnover Intention) & Migrasi',
      'Intervensi Retensi: Lingkungan Kerja Positif, Mentoring & Remunerasi Adil',
    ],
    pillarTitle: '6 Isu State of the World’s Nursing (WHO) & Dinamika Migrasi',
    items: [
      'Shortage: Jumlah total perawat kurang dari kebutuhan populasi',
      'Maldistribution: Penumpukan perawat di kota besar / negara maju',
      'Push Factors (Negara Asal): Upah rendah, beban tinggi, karier stagnan',
      'Pull Factors (Negara Tujuan): Gaji kompetitif, riset, lingkungan kerja aman',
      'Brain Drain vs Brain Gain / Circulation: Kehilangan SDM vs transfer ilmu & remitansi',
      'Retensi Perawat: Kepemimpinan suportif, jenjang karier, rasio staf aman',
    ],
    poinUtama: [
      '**Data Kunci WHO (*State of the World’s Nursing*):** Jumlah perawat global mencapai ~29,8 juta, namun dunia masih mengalami defisit jutaan perawat (terutama di Afrika, Asia Tenggara, dan Mediterania Timur). Sebanyak **78% perawat dunia terkonsentrasi di negara-negara yang hanya dihuni 49% populasi dunia**.',
      '**Shortage vs Maldistribution:** *Shortage* adalah kondisi ketika jumlah total tenaga kesehatan secara absolut lebih sedikit dibanding kebutuhan layanan. *Maldistribution* adalah ketidakmerataan sebaran tenaga (mis. menumpuk di RS pusat/perkotaan sementara Puskesmas daerah terpencil/DTPK kekurangan perawat). Keduanya sering terjadi bersamaan.',
      '**Faktor *Push* dan *Pull* Migrasi Perawat:** Faktor *Push* (pendorong dari negara asal) meliputi remunerasi rendah, beban kerja tidak aman, keterbatasan jenjang karier, dan ketidakstabilan politik. Faktor *Pull* (penarik dari negara tujuan) meliputi gaji tinggi, standar keselamatan kerja, fasilitas modern, dan peluang studi lanjut.',
      '**Etika Rekrutmen Internasional (WHO Global Code of Practice):** Melarang rekrutmen aktif tenaga kesehatan secara eksploitatif dari negara-negara yang masuk dalam *WHO Health Workforce Support and Safeguards List* (negara dengan densitas nakes kritis), kecuali melalui perjanjian bilateral pemerintah-ke-pemerintah (*G-to-G*) yang memberikan manfaat timbal balik (*mutually beneficial*).',
    ],
    tableHead: ['Istilah Ketenagaan', 'Definisi Konseptual', 'Dampak & Solusi Kebijakan Kesehatan Global'],
    tableRows: [
      ['Shortage (Kekurangan)', 'Jumlah absolut perawat < standar kebutuhan populasi', 'Peningkatan kapasitas pendidikan & daya serap lapangan kerja (job market absorption)'],
      ['Maldistribution', 'Ketimpangan sebaran geografis (kota vs desa/DTPK)', 'Insentif khusus DTPK, ikatan dinas daerah, telehealth & fasilitas tempat tinggal'],
      ['Brain Drain', 'Hilangnya tenaga terampil & investasi pendidikan negara asal', 'Perjanjian bilateral etis (WHO Code), perbaikan upah & kondisi kerja domestik'],
      ['Brain Gain / Circulation', 'Kembalinya ilmu, jejaring riset, teknologi & remitansi ke tanah air', 'Program diaspora keperawatan, transfer pengetahuan & kolaborasi kurikulum'],
    ],
    tipsUjian:
      'Pahami alur siklus kekurangan staf: Shortage -> Beban kerja naik -> Burnout -> Turnover naik -> Shortage makin parah. Untuk memutus siklus ini di tingkat rumah sakit, kunci jawabannya adalah strategi RETENSI (dukungan pimpinan, rasio perawat-pasien aman, mentoring, dan jenjang karier).',
  },
  10: {
    ringkasan:
      'Keperawatan pada bencana, konflik bersenjata, dan krisis kemanusiaan bagi populasi migran/pengungsi menuntut penguasaan siklus manajemen bencana (Health EDRM), triase gawat darurat, standar kemanusiaan Sphere Project, MISP kesehatan reproduksi, dan Psychological First Aid (PFA).',
    flowTitle: 'Siklus Health EDRM (Emergency and Disaster Risk Management) & Respons Krisis',
    steps: [
      'Mitigasi & Pencegahan Risiko Bencana (Pra-Krisis)',
      'Kesiapsiagaan (Preparedness): Sistem Peringatan Dini & Simulasi',
      'Tanggap Darurat (Response): Triase, WASH, Shelter & PFA',
      'Rehabilitasi & Rekonstruksi Sistem Kesehatan ("Build Back Better")',
      'Evaluasi Ketahanan Komunitas & Perlindungan Pengungsi',
    ],
    pillarTitle: 'Standar Kemanusiaan Sphere, Triase & Perlindungan Migran',
    items: [
      'Sphere Standards: Air bersih (min 15 L/orang/hari), sanitasi, pangan, shelter, yankes',
      'Triase START: Merah (Immediate), Kuning (Delayed), Hijau (Minor), Hitam (Deceased)',
      'PFA (Psychological First Aid): Look (Amati), Listen (Dengarkan), Link (Hubungkan)',
      'MISP (PPAM): Paket Pelayanan Awal Minimum Kesehatan Reproduksi saat krisis',
      'Continuity of Care: Jaminan putus obat TB/HIV & PTM (insulin/hipertensi) pada pengungsi',
      'Prinsip Kemanusiaan: Humanity, Neutrality, Impartiality, Independence',
    ],
    poinUtama: [
      '**Klasifikasi Populasi Terdampak Krisis:** *Internally Displaced Persons (IDPs / Pengungsi Internal)* adalah warga yang terpaksa mengungsi akibat konflik/bencana namun **masih berada di dalam batas negaranya sendiri**. *Refugee (Pengungsi Lintas Negara)* adalah orang yang melintasi perbatasan internasional karena ketakutan berdasar akan persekusi/konflik. *Asylum Seeker* adalah pencari suaka yang status pengungsinya sedang diproses.',
      '**Prioritas Kesehatan Akut di Kamp Pengungsian (*Sphere Handbook*):** Penyebab kematian tertinggi pada fase akut pengungsian adalah penyakit diare (kolera), ISPA, campak, malaria, dan malnutrisi akut. Intervensi paling mendesak meliputi penyediaan air bersih (**minimal 15 liter/orang/hari**), jamban darurat (maksimal 20 orang/jamban), imunisasi campak massal segera pada anak 6 bulan–15 tahun, dan skrining gizi (LILA/MUAC).',
      '**Psychological First Aid (PFA) — Prinsip "LOOK, LISTEN, LINK":** PFA **bukan** konseling psikiatrik mendalam dan **bukan** *psychological debriefing* yang memaksa korban menceritakan ulang detail trauma. PFA adalah dukungan manusiawi praktis: **Look** (amati keamanan & kebutuhan dasar/reaksi stres berat), **Listen** (dekati dengan tenang, dengarkan tanpa memaksa bicara), dan **Link** (hubungkan dengan kebutuhan dasar, keluarga, dan layanan rujukan).',
      '**MISP / PPAM Kesehatan Reproduksi & Kontinuitas Terapi Kronis:** Dalam krisis kemanusiaan, perawat wajib memastikan *Minimum Initial Service Package (MISP)* untuk mencegah kekerasan seksual, menjamin persalinan bersih, serta menjaga kontinuitas obat kronis (ARV, OAT TB, insulin, obat hipertensi) bagi pengungsi.',
    ],
    tableHead: ['Instrumen / Protokol Krisis', 'Prinsip Kerja & Indikator Kunci', 'Fokus Tindakan Perawat di Lapangan'],
    tableRows: [
      ['Triase START', 'Penilaian cepat <60 detik: Respirasi, Perfusi (CRT), Status Mental', 'Merah (gawat darurat prioritas 1), Kuning (tunda), Hijau (ringan), Hitam'],
      ['Sphere Project (WASH)', 'Standar minimum kebutuhan dasar bertahan hidup di pengungsian', 'Air bersih >=15 L/orang/hari, klorinasi air, jarak sumber air-jamban >=30 m'],
      ['PFA (Look, Listen, Link)', 'Dukungan psikososial awal non-intrusif (tidak memaksa cerita trauma)', 'Menenangkan penyintas, memenuhi rasa aman, menyatukan anak terpisah'],
      ['PPAM / MISP Kespro', 'Layanan reproduksi darurat sejak hari pertama bencana/konflik', 'Cegah kekerasan berbasis gender (GBV), kit persalinan bersih, rujukan obstetri'],
    ],
    tipsUjian:
      'Ingat 3 prinsip PFA: LOOK, LISTEN, LINK (jangan pernah memilih opsi yang memaksa penyintas menceritakan kembali detail peristiwa traumatis/debriefing paksa!). Hafalkan juga standar air bersih Sphere: minimal 15 liter/orang/hari dan imunisasi prioritas di kamp pengungsi adalah CAMPAK.',
  },
  11: {
    ringkasan:
      'Perubahan iklim merupakan ancaman kesehatan global terbesar abad ke-21 yang memicu gelombang panas ekstrem (heat exhaustion vs heatstroke), pergeseran geografis penyakit tular vektor, krisis air-pangan, serta menuntut pembangunan sistem kesehatan berketahanan iklim dan rendah karbon.',
    flowTitle: 'Patofisiologi & Tatalaksana Darurat Heatstroke Akibat Panas Ekstrem',
    steps: [
      'Paparan Suhu & Kelembapan Ekstrem (Heat Index Tinggi)',
      'Kegagalan Termoregulasi Hipotalamus & Deplesi Cairan-Elektrolit',
      'Heat Exhaustion: Suhu <40°C, Keringat Banyak, Pusing, Takikardia',
      'Heatstroke (Darurat Medis!): Suhu Inti >=40°C + Disfungsi SSP (Delirium/Kejang/Koma)',
      'Rapid Cooling Segera (<30 Menit): Imersi Air Dingin/Ice Pack & Pantau ABC',
    ],
    pillarTitle: 'Jalur Dampak Perubahan Iklim & Mitigasi-Adaptasi Keperawatan',
    items: [
      'Dampak Langsung: Gelombang panas (heatstroke), banjir, badai, kebakaran hutan',
      'Dampak Tidak Langsung: Perluasan vektor (DBD/Malaria), diare (water-borne), gagal panen',
      'Heat Exhaustion vs Heatstroke: Pembeda utama adalah suhu >=40°C + gangguan saraf pusat',
      'Mitigasi Iklim (Green Healthcare): Mengurangi jejak karbon & limbah faskes',
      'Adaptasi Iklim (Climate-Resilient Health System): Sistem peringatan dini & kesiapsiagaan',
      'Kelompok Paling Rentan: Lansia, bayi/balita, pekerja luar ruang (petani), pasien PTM',
    ],
    poinUtama: [
      '**Membedakan *Heat Exhaustion* (Kelelahan Panas) vs *Heatstroke* (Sengatan Panas):** Pada *Heat Exhaustion*, suhu tubuh biasanya <40°C, pasien berkeringat deras, lemas, mual, pusing, namun **status mental/kesadaran masih utuh**. Pada **Heatstroke** (kegawatdaruratan mengancam nyawa!), terjadi kegagalan sistem termoregulasi dengan trias: **(1) Suhu inti tubuh $\\ge 40^\\circ\\text{C}$ ($104^\\circ\\text{F}$)**, **(2) Gangguan Sistem Saraf Pusat (kebingungan, bicara kacau, delirium, kejang, hingga koma)**, dan kulit sering tampak panas-kemerahan (kering pada *classic heatstroke* lansia, atau masih lembap pada *exertional heatstroke* pekerja fisik/atlet).',
      '**Prinsip Emas Penanganan *Heatstroke* ("Cool First, Transport Second"):** Prioritas mutlak setelah mengamankan jalan napas (ABC) adalah **pendinginan tubuh cepat (*rapid cooling*) dalam 30 menit pertama** hingga suhu inti turun ke $\\sim 38{,}5–39^\\circ\\text{C}$. Metode paling efektif adalah perendaman air dingin/es (*cold water immersion*) atau kompres es di area pembuluh darah besar (leher, aksila, inguinal) sambil menyemprot air dan mengipasi tubuh. **Catatan penting: Antipiretik (parasetamol/ibuprofen) TIDAK EFEKTIF dan kontraindikasi** pada heatstroke karena mekanismenya bukan peningkatan *set-point* prostaglandin akibat pirogen infeksi, serta berisiko memperparah kerusakan hati/ginjal!',
      '**Mitigasi vs Adaptasi Perubahan Iklim di Sektor Kesehatan:** **Mitigasi** berfokus pada penurunan emisi gas rumah kaca (mis. efisiensi energi rumah sakit, pengurangan limbah plastik medis, transportasi ramah lingkungan). **Adaptasi** berfokus pada peningkatan ketahanan sistem kesehatan menghadapi dampak iklim yang sudah terjadi (mis. sistem peringatan dini gelombang panas/DBD, desain faskes tahan banjir).',
      '**Pergeseran Penyakit Sensitif Iklim:** Kenaikan suhu dan perubahan curah hujan memperluas habitat nyamuk *Aedes aegypti* dan *Anopheles* ke dataran yang lebih tinggi, mempercepat masa inkubasi ekstrinsik virus/parasit di tubuh nyamuk, serta meningkatkan kejadian kolera/diare pascabanjir.',
    ],
    tableHead: ['Parameter Klinis', 'Heat Exhaustion (Kelelahan Panas)', 'Heatstroke (Sengatan Panas — Gawat Darurat)'],
    tableRows: [
      ['Suhu Inti Tubuh', 'Meningkat ringan–sedang (biasanya 37,5°C – <40°C)', 'Sangat tinggi (>= 40°C / 104°F)'],
      ['Status Mental / SSP', 'Sadar penuh, orientasi baik (hanya pusing/lemas)', 'TERGANGGU: Bingung, agitasi, delirium, ataksia, kejang, koma'],
      ['Kondisi Kulit & Keringat', 'Kulit pucat, lembap, berkeringat sangat banyak', 'Kulit panas & merah; kering (classic) atau basah (exertional)'],
      ['Tindakan Utama Perawat', 'Pindahkan ke tempat teduh, rehidrasi oral/IV, longgarkan pakaian', 'Rapid cooling segera (imersi air es / ice pack leher-aksila-inguinal), JANGAN beri parasetamol!'],
    ],
    tipsUjian:
      'Kunci mutlak soal Heatstroke: Suhu >=40°C + gangguan kesadaran/SSP (bingung/delirium/kejang). Tindakan pertama adalah PENDINGINAN CEPAT (rapid external cooling), dan JANGAN PERNAH memberikan antipiretik (parasetamol) karena tidak bekerja pada hipertermia lingkungan!',
  },
  12: {
    ringkasan:
      'Pengendalian Resistensi Antimikroba (AMR) lanjutan mengintegrasikan klasifikasi antibiotik WHO AWaRe (Access, Watch, Reserve), paket pencegahan infeksi nosokomial (HAIs Care Bundles), budaya keselamatan pasien (Patient Safety), dan kolaborasi lintas-sektor One Health (manusia, hewan, pertanian, dan lingkungan).',
    flowTitle: 'Integrasi One Health & Antimicrobial Stewardship dalam Mencegah Superbugs',
    steps: [
      'Surveilans Terpadu One Health (Manusia, Peternakan & Limbah Lingkungan)',
      'Klasifikasi & Pembatasan Antibiotik WHO AWaRe (Access, Watch, Reserve)',
      'Implementasi Care Bundles Pencegahan HAIs (CAUTI, CLABSI, VAP, SSI)',
      'Audit Kepatuhan IPC, Budaya Keselamatan Pasien & Pelaporan Insiden',
      'Penurunan Transmisi MDRO & Perlindungan Efektivitas Antimikroba',
    ],
    pillarTitle: 'Klasifikasi WHO AWaRe, Care Bundles HAIs & 4 Sektor One Health',
    items: [
      'Access: Antibiotik lini pertama spektrum sempit (risiko resistensi rendah)',
      'Watch: Spektrum lebih luas, dipantau ketat untuk indikasi spesifik',
      'Reserve: "Last Resort" (pilihan terakhir) khusus infeksi MDRO berat',
      'Pencegahan HAIs: Bundle CAUTI (kateter urin), CLABSI (vena sentral), VAP (ventilator)',
      'One Health: Interkoneksi kesehatan manusia, hewan ternak, pangan & ekosistem',
      'Patient Safety: Identifikasi tepat, komunikasi efektif, keamanan obat & cegah infeksi',
    ],
    poinUtama: [
      '**Klasifikasi Antibiotik WHO AWaRe:** (1) **Access** — antibiotik pilihan pertama/kedua dengan spektrum sempit dan risiko resistensi rendah yang harus selalu tersedia (mis. Amoksisilin, Ampisilin); (2) **Watch** — antibiotik dengan potensi resistensi lebih tinggi yang wajib dipantau ketat penggunaannya (mis. Siprofloksasin, Seftriakson, Meropenem); (3) **Reserve** — antibiotik "pilihan terakhir" (*last-resort*) untuk infeksi *multi-drug resistant* (MDRO) yang mengancam jiwa (mis. Kolistin, Linezolid, polimiksin).',
      '**Pencegahan *Healthcare-Associated Infections* (HAIs) dengan *Care Bundles*:** Perawat memegang kendali utama dalam pencegahan **CAUTI** (*Catheter-Associated Urinary Tract Infection* — evaluasi harian kebutuhan kateter & lepas segera bila tidak perlu, jaga sistem drainase tertutup, kantong urin di bawah level kandung kemih), **CLABSI** (aseptik maksimal saat insersi & perawatan akses vena sentral), **VAP** (elevasi kepala tempat tidur $30–45^\\circ$, *oral hygiene* dengan klorheksidin, evaluasi ekstubasi harian), dan **SSI** (infeksi daerah operasi).',
      '**Pendekatan *One Health* (WHO–FAO–WOAH–UNEP Quadripartite):** Lebih dari separuh konsumsi antibiotik dunia digunakan pada sektor peternakan/akuakultur (sering disalahgunakan sebagai *growth promoter* atau profilaksis massal). Residu antibiotik dan gen resisten menyebar melalui limbah cair rumah sakit, kotoran ternak, tanah, air permukaan, dan rantai makanan kembali ke manusia.',
      '**Budaya Keselamatan Pasien (*Just Culture*):** Mendorong pelaporan insiden keselamatan pasien dan *near-miss* tanpa budaya menyalahkan (*blaming culture*) yang menghukum kesalahan sistem, sambil tetap menegakkan akuntabilitas profesional.',
    ],
    tableHead: ['Komponen Strategis', 'Prinsip Utama', 'Peran Klinis & Komunitas Perawat'],
    tableRows: [
      ['WHO AWaRe (Access-Watch-Reserve)', 'Pengelompokan antibiotik untuk mengoptimalkan terapi & menekan AMR', 'Memastikan antibiotik Reserve hanya diberikan sesuai persetujuan tim AMS & kultur'],
      ['Bundle Pencegahan CAUTI & VAP', 'Serangkaian praktik berbasis bukti yang dilakukan serentak (all-or-nothing)', 'Evaluasi lepas kateter urin tiap hari; posisi kepala 30-45° & oral care pada ventilator'],
      ['One Health Quadripartite', 'Kolaborasi lintas sektor manusia, veteriner, pertanian & lingkungan', 'Edukasi masyarakat tidak membeli antibiotik tanpa resep & higienitas pangan hewani'],
      ['Patient Safety & Just Culture', 'Sistem pelaporan insiden yang terbuka untuk perbaikan akar masalah (RCA)', 'Melakukan double-check obat high-alert, hand hygiene 5 momen, dan pelaporan IKP'],
    ],
    tipsUjian:
      'Ingat 3 grup antibiotik WHO AWaRe: Access (lini 1 spektrum sempit), Watch (risiko resistensi tinggi, perlu pengawasan), Reserve (pilihan terakhir / last resort untuk superbugs). Untuk pencegahan CAUTI, tindakan paling efektif adalah melepas kateter urin segera saat indikasi medis tidak lagi ada!',
  },
  13: {
    ringkasan:
      'Keperawatan Transkultural (Madeleine Leininger) memadukan komunikasi terapeutik lintas budaya, penghormatan Hak Asasi Manusia (HAM), prinsip etika biomedis, dan advokasi pasien melalui tiga mode keputusan asuhan budaya: preservasi, akomodasi/negosiasi, dan restrukturisasi.',
    flowTitle: 'Model Sunrise Leininger & 3 Mode Keputusan Asuhan Budaya',
    steps: [
      'Pengkajian Kultural (Bahasa, Keyakinan, Struktur Keluarga & Nilai)',
      'Cultural Care Preservation: Pertahankan Praktik Budaya yang Menguntungkan',
      'Cultural Care Accommodation: Negosiasikan Budaya yang Netral/Aman',
      'Cultural Care Repatterning: Ubah Praktik Budaya yang Membahayakan Secara Empatik',
      'Advokasi Hak Pasien, Informed Consent & Asuhan Kongruen Budaya',
    ],
    pillarTitle: '3 Mode Leininger, 4 Prinsip Etika & Advokasi HAM Pasien',
    items: [
      'Preservation/Maintenance: Dukung tradisi yang bermanfaat bagi kesehatan',
      'Accommodation/Negotiation: Sesuaikan tradisi netral agar selaras terapi medis',
      'Repatterning/Restructuring: Edukasi penggantian tradisi berbahaya (tanpa menghakimi)',
      'Prinsip Etika: Autonomy, Beneficence, Non-Maleficence, Justice',
      'Komunikasi Lintas Budaya: Gunakan penerjemah medis terlatih (bukan anak kecil)',
      'Advokasi HAM: Non-diskriminasi, privasi, martabat & hak menolak/menerima tindakan',
    ],
    poinUtama: [
      '**Teori *Culture Care Diversity and Universality* (Madeleine Leininger):** Tujuan utamanya adalah memberikan asuhan keperawatan yang **kongruen secara budaya (*culturally congruent care*)**. Leininger merumuskan **3 Mode Keputusan dan Tindakan Keperawatan**: (1) **Cultural Care Preservation / Maintenance** — mempertahankan kebiasaan budaya pasien yang terbukti mendukung kesehatan (mis. konsumsi sup hangat bergizi atau doa keluarga); (2) **Cultural Care Accommodation / Negotiation** — mengakomodasi/menegosiasikan praktik budaya yang tidak berbahaya agar dapat berjalan berdampingan dengan terapi medis (mis. mengatur jadwal ritual ibadah atau posisi jimat yang tidak mengganggu area steril infus/operasi); (3) **Cultural Care Repatterning / Restructuring** — membantu klien memodifikasi/mengubah praktik budaya yang **secara ilmiah membahayakan keselamatan** (mis. menaruh ramuan tanah/kotoran pada tali pusat bayi baru lahir yang berisiko tetanus neonatorum, atau pantang makan protein pascaoperasi) secara empatik tanpa merendahkan martabat klien.',
      '**Komunikasi Terapeutik pada Hambatan Bahasa:** Ketika merawat pasien migran/asing dengan kendala bahasa, standar emasnya adalah menggunakan **penerjemah medis profesional (*trained medical interpreter*)**. Hindari menggunakan anak di bawah umur sebagai penerjemah berita medis sensitif karena melanggar etika, privasi, dan membebani psikologis anak. Saat berbicara melalui penerjemah, perawat tetap **menatap dan berbicara langsung kepada pasien**, bukan kepada penerjemah.',
      '**Etika Keperawatan & HAM dalam Konteks Multikultural:** Menghormati otonomi (*Autonomy*) dan *informed consent*, berbuat baik (*Beneficence*), tidak merugikan (*Non-maleficence*), serta keadilan non-diskriminasi (*Justice*). Dalam kondisi keluarga yang kolektif, perawat menjembatani musyawarah keluarga sambil tetap melindungi hak otonomi dan keselamatan pasien sebagai prioritas.',
      '**Peran Perawat sebagai Advokat Pasien (*Patient Advocate*):** Melindungi kelompok rentan (minoritas etnis, penyandang disabilitas, pengungsi, lansia, pasien stigmatisasi HIV/TB) dari diskriminasi, memastikan pasien memahami hak dan pilihan terapinya, serta menyuarakan kebutuhan pasien dalam tim interprofesional.',
    ],
    tableHead: ['Mode Keputusan Leininger', 'Kriteria Praktik Budaya Klien', 'Contoh Kasus & Tindakan Perawat yang Tepat'],
    tableRows: [
      ['Preservation / Maintenance', 'Bermanfaat positif bagi pemulihan fisik/psikologis', 'Mendukung kebiasaan minum air jahe hangat atau zikir/doa bersama keluarga'],
      ['Accommodation / Negotiation', 'Netral / tidak berbahaya secara medis, bermakna psikologis', 'Mengizinkan gelang benang doa tetap dipakai di pergelangan tangan yang tidak diinfus'],
      ['Repatterning / Restructuring', 'Berbahaya / berisiko memicu infeksi atau komplikasi klinis', 'Mengedukasi keluarga mengganti kompres ramuan daun mentah pada luka terbuka dengan balutan steril'],
      ['Standar Interpreter Medis', 'Pasien mengalami kendala bahasa (language barrier)', 'Gunakan interpreter medis resmi/tele-interpreter; tatap mata pasien saat berkomunikasi'],
    ],
    tipsUjian:
      'Hafalkan 3 mode Leininger untuk soal kasus budaya: Bermanfaat -> Preservation (pertahankan); Netral/aman -> Accommodation (negosiasikan); Berbahaya (mis. bubuk kopi/tanah pada luka/tali pusat atau pantang protein saat luka operasi) -> Repatterning/Restructuring (ubah dengan edukasi empatik).',
  },
  14: {
    ringkasan:
      'Intervensi keperawatan komunitas berskala global disusun menggunakan peta logika Theory of Change (ToC), ilmu implementasi bukti (Implementation Science: RE-AIM & CFIR), pelibatan pemangku kepentingan, serta evaluasi indikator Input, Proses, Output, Outcome, dan Impact.',
    flowTitle: 'Rantai Logika Theory of Change (ToC) dalam Program Keperawatan Komunitas',
    steps: [
      'Input: SDM Perawat, Dana, Logistik & Pedoman Bukti Ilmiah',
      'Activities / Proses: Pelatihan Kader, Skrining & Edukasi Lapangan',
      'Outputs: Jumlah Kader Terlatih & Jumlah Warga Terskrining',
      'Outcomes: Perubahan Perilaku & Peningkatan Kepatuhan Terapi',
      'Impact: Penurunan Angka Kesakitan, Stunting, atau Mortalitas (DALY)',
    ],
    pillarTitle: 'Dimensi Evaluasi RE-AIM & Adaptasi Bukti Ilmiah',
    items: [
      'Reach: Seberapa luas program menjangkau populasi sasaran (termasuk kelompok rentan)',
      'Effectiveness: Dampak klinis/kesehatan nyata pada peserta program',
      'Adoption: Tingkat penerimaan program oleh Puskesmas, kader, dan institusi',
      'Implementation: Kepatuhan pelaksanaan sesuai protokol (Fidelity) & biaya',
      'Maintenance: Keberlanjutan perilaku & pelembagaan program jangka panjang',
      'Fidelity vs Cultural Adaptation: Jaga komponen inti bukti sambil sesuaikan bahasa/konteks lokal',
    ],
    poinUtama: [
      '**Kerangka *Theory of Change* (ToC) & *Logic Model*:** Menjelaskan secara kausal bagaimana dan mengapa sebuah intervensi menghasilkan perubahan. Urutan hirarkinya wajib dikuasai: **Input** (sumber daya yang diinvestasikan: dana, tenaga, modul) $\\rightarrow$ **Proses/Activities** (kegiatan yang dikerjakan: penyuluhan, pelatihan kader) $\\rightarrow$ **Output** (produk langsung yang dapat dihitung segera setelah kegiatan: 50 kader terlatih, 300 ibu hadir) $\\rightarrow$ **Outcome** (perubahan pengetahuan, sikap, perilaku, atau cakupan layanan jangka pendek-menengah: persentase ibu memberikan ASI eksklusif naik menjadi 80%) $\\rightarrow$ **Impact** (dampak kesehatan jangka panjang pada tingkat populasi: prevalensi stunting turun, angka kematian bayi menurun).',
      '**Keseimbangan *Fidelity* (Kepatuhan Protokol) dan *Contextual Adaptation* (Adaptasi Lokal):** Dalam *Implementation Science*, menerapkan *Evidence-Based Practice (EBP)* di komunitas baru tidak boleh kaku maupun mengubah esensi ilmiahnya. **Komponen inti (*core components*)** yang menentukan efektivitas klinis harus dipertahankan (*fidelity*), sedangkan **komponen periferal** (bahasa, media penyampaian, jam pelaksanaan, tokoh penggerak lokal) disesuaikan dengan budaya setempat.',
      '**Kerangka Evaluasi RE-AIM:** (1) **R**each (proporsi dan keterwakilan populasi sasaran yang berpartisipasi), (2) **E**ffectiveness (keberhasilan intervensi memperbaiki luaran kesehatan), (3) **A**doption (proporsi faskes/staf/desa yang bersedia mengadopsi program), (4) **I**mplementation (konsistensi pelaksanaan di lapangan sesuai rencana), dan (5) **M**aintenance (keberlanjutan program setelah pendanaan proyek awal selesai).',
      '**Community-Based Participatory Research/Approach (CBPR):** Menempatkan masyarakat dan kader lokal sebagai mitra sejajar sejak tahap pengkajian kebutuhan (*community diagnosis*) hingga evaluasi, sehingga menciptakan rasa memiliki (*ownership*) dan keberlanjutan.',
    ],
    tableHead: ['Tahap Evaluasi Program', 'Pertanyaan Kunci Evaluasi', 'Contoh Indikator Nyata di Komunitas'],
    tableRows: [
      ['Input', 'Sumber daya apa yang disiapkan?', 'Anggaran dana desa, 10 alat Hb meter, modul edukasi'],
      ['Proses / Activity', 'Bagaimana kegiatan dijalankan?', 'Frekuensi kelas ibu hamil, pelaksanaan demonstrasi MPASI'],
      ['Output', 'Berapa produk langsung yang dihasilkan?', '40 kader lulus pelatihan, 250 remaja putri menerima tablet Fe'],
      ['Outcome', 'Perubahan perilaku/praktik apa yang terjadi?', 'Kepatuhan minum TTD meningkat dari 45% menjadi 82% dalam 3 bulan'],
      ['Impact', 'Apa dampak derajat kesehatan jangka panjang?', 'Penurunan prevalensi anemia ibu hamil dan penurunan angka BBLR di kabupaten'],
    ],
    tipsUjian:
      'Bedakan dengan cermat Output vs Outcome vs Impact! Output = jumlah kegiatan/peserta segera (mis. "100 warga hadir penyuluhan"); Outcome = perubahan perilaku/cakupan (mis. "80% warga rutin cuci tangan pakai sabun"); Impact = penurunan angka penyakit/mortalitas jangka panjang (mis. "insidensi diare balita turun 35%").',
  },
  15: {
    ringkasan:
      'Perancangan proyek intervensi kesehatan global menerjemahkan bukti ilmiah menjadi aksi nyata (Evidence-to-Action) melalui analisis akar masalah, perumusan tujuan SMART, matriks pemangku kepentingan (Stakeholder Power-Interest Grid), rencana keberlanjutan, dan penyusunan Policy Brief untuk advokasi kebijakan.',
    flowTitle: 'Siklus Perancangan Proyek Kesehatan Global (Evidence-to-Action & Policy Brief)',
    steps: [
      'Needs Assessment & Analisis Akar Masalah (Fishbone / Problem Tree)',
      'Perumusan Tujuan Program dengan Kriteria SMART',
      'Pemetaan Stakeholder (Power-Interest Matrix) & Rencana Implementasi',
      'Strategi Keberlanjutan (Sustainability) & Integrasi Dana/Regulasi Lokal',
      'Penyusunan Policy Brief Ringkas untuk Pengambil Keputusan',
    ],
    pillarTitle: '5 Kriteria Tujuan SMART & Struktur Policy Brief Efektif',
    items: [
      'Specific: Sasaran populasi, lokasi, dan bentuk perubahan jelas',
      'Measurable: Ada indikator angka/persentase yang dapat diukur dari baseline',
      'Achievable: Realistis dicapai dengan kapasitas dan sumber daya yang ada',
      'Relevant: Selaras dengan prioritas beban penyakit lokal & SDGs',
      'Time-bound: Memiliki batas waktu pencapaian yang tegas (mis. dalam 6 bulan)',
      'Policy Brief: Ringkasan Eksekutif, Urgensi Masalah, Bukti Data, & Rekomendasi Aksi',
    ],
    poinUtama: [
      '**Perumusan Tujuan Proyek Berstandar SMART:** Tujuan program tidak boleh normatif/abstrak (seperti *"Meningkatkan kesehatan ibu hamil di Desa X"*). Tujuan **SMART** harus memuat 5 unsur: **S**pecific (spesifik siapa & apa), **M**easurable (terukur secara kuantitatif), **A**chievable (dapat dicapai), **R**elevant (relevan dengan masalah utama), dan **T**ime-bound (terikat waktu). *Contoh SMART:* *"Menurunkan proporsi ibu hamil anemia di wilayah kerja Puskesmas X dari 32% menjadi 18% dalam waktu 12 bulan melalui program pendampingan kader minum TTD."*',
      '**Pemetaan Pemangku Kepentingan (*Stakeholder Power–Interest Grid*):** (1) *High Power – High Interest* (mis. Kepala Dinas Kesehatan, Kepala Desa, Direktur RS): **Manage Closely** (libatkan secara intensif dalam pengambilan keputusan); (2) *High Power – Low Interest* (mis. pejabat anggaran lintas sektor): **Keep Satisfied**; (3) *Low Power – High Interest* (mis. kader kesehatan, kelompok penyintas, LSM lokal): **Keep Informed & Empowered** sebagai penggerak akar rumput; (4) *Low Power – Low Interest*: **Monitor**.',
      '**Penyusunan *Policy Brief* (Risalah Kebijakan):** Dokumen advokasi ringkas (biasanya 2–4 halaman) yang ditujukan kepada pembuat kebijakan non-teknis (Bupati, Kepala Dinas, DPRD, Kepala Desa). Karakteristik utamanya: menggunakan bahasa lugas bebas jargon rumit, diawali **Executive Summary** yang kuat, menyajikan data beban masalah lokal yang tervalidasi, menampilkan perbandingan opsi kebijakan berbasis bukti (*cost-effective*), dan diakhiri **Rekomendasi Aksi Konkret (*Actionable Recommendations*)**.',
      '**Strategi Keberlanjutan (*Sustainability Plan*) & *Scale-Up*:** Agar proyek tidak berhenti saat tim pengusul selesai bertugas, program harus diintegrasikan ke dalam struktur rutin lokal (mis. dimasukkan ke RKPDes/APBDes, tupoksi Posyandu/Puskesmas, dan penguatan kapasitas kader desa).',
    ],
    tableHead: ['Komponen Perancangan Proyek', 'Prinsip Kualitas Standar Global', 'Kesalahan Umum yang Harus Dihindari'],
    tableRows: [
      ['Rumusan Tujuan SMART', 'Memuat populasi, indikator angka baseline-target, dan tenggat waktu', 'Menulis tujuan samar tanpa angka target dan tanpa batas waktu'],
      ['Policy Brief Advokasi', 'Ringkas (2–4 hlm), visual data jelas, menyajikan opsi solusi & rekomendasi aksi', 'Menyalin laporan akademik panjang penuh teori dan rumus statistik rumit'],
      ['Stakeholder Engagement', 'Melibatkan tokoh kunci & penerima manfaat sejak tahap perencanaan (co-design)', 'Merancang program secara sepihak (top-down) lalu memaksakan ke desa'],
      ['Sustainability Plan', 'Integrasi ke anggaran desa/Puskesmas & transfer keterampilan ke kader lokal', 'Mengandalkan 100% insentif/logistik eksternal sementara dari tim proyek'],
    ],
    tipsUjian:
      'Dalam soal memilih rumusan tujuan proyek terbaik, pastikan kalimatnya mengandung 5 unsur SMART lengkap (ada subjek sasaran, lokasi, angka perubahan dari X% ke Y%, dan batas waktu seperti "dalam 6 bulan"). Untuk soal Policy Brief, pilih jawaban yang menekankan ringkasan berbasis bukti dan rekomendasi kebijakan yang langsung dapat dieksekusi (actionable)!',
  },
};

function cleanQuestionOptions(q) {
  const opts = (q.options || q.o || []).map((x) => String(x).trim());
  const ans = typeof q.correctIndex === 'number' ? q.correctIndex : q.a;
  return {
    id: q.id,
    q: String(q.question || q.q || '').trim(),
    opts,
    ans: typeof ans === 'number' ? ans : 0,
    exp: String(q.explanation || q.e || '').trim(),
  };
}

function buildKesglobTmChapters() {
  fs.mkdirSync(KESGLOB_DIR, { recursive: true });
  for (const oldFile of fs.readdirSync(KESGLOB_DIR)) {
    if (oldFile.startsWith('bab-') && oldFile.endsWith('.js')) {
      fs.unlinkSync(path.join(KESGLOB_DIR, oldFile));
    }
  }

  const utsBabs = [];
  const uasBabs = [];

  for (const ch of kesglobChapters) {
    const tm = ch.tm;
    const babId = ch.materiId; // 'tm01' .. 'tm15'
    const meta = TM_CURATED_META[tm];
    const tmQuestions = questionsByTM[tm] || questionsByTM[String(tm)] || [];

    // Ambil 6 konsep klinis/komunitas tambahan langsung dari rasional bank soal resmi dosen
    const caseNotes = tmQuestions.slice(0, 8).map((qItem, idx) => {
      const topic = String(qItem.topic || `Konsep ${idx + 1}`).trim();
      const exp = String(qItem.explanation || '').trim();
      return `**${topic}:** ${exp}`;
    });

    // Ambil 6 latihan soal interaktif representatif dari bank soal TM tersebut
    const sampleIndices = [0, 5, 10, 15, 20, 25].filter((i) => i < tmQuestions.length);
    const quizBlocks = sampleIndices.map((qIdx, n) => {
      const cleaned = cleanQuestionOptions(tmQuestions[qIdx]);
      return {
        t: 'quiz',
        id: `${babId}-q${n + 1}`,
        q: cleaned.q,
        opts: cleaned.opts,
        ans: cleaned.ans,
        exp: cleaned.exp,
      };
    });

    const visuals = [
      {
        title: meta.flowTitle,
        steps: meta.steps,
      },
      {
        title: meta.pillarTitle,
        items: meta.items,
      },
    ];

    const scopeLabel = ch.scope === 'uts' ? 'Cakupan UTS (TM 1–7)' : 'Cakupan UAS (TM 9–15)';
    const blocks = [
      {
        t: 'p',
        x: `*${ch.tmLabel} · ${scopeLabel} — Materi Resmi PPT Dosen Kesehatan Global (FKEP UNEJ)*`,
      },
      {
        t: 'box',
        v: 'ex',
        x: `**Ringkasan Capaian Pembelajaran (${ch.tmLabel}):** ${meta.ringkasan}`,
      },
      {
        t: 'svg-visual',
        title: ch.title,
        visuals,
      },
      {
        t: 'h',
        x: '1. Konsep Inti & Kerangka Teori PPT Dosen',
      },
      {
        t: 'ul',
        items: meta.poinUtama,
      },
      {
        t: 'h',
        x: '2. Matriks Perbandingan & Indikator Kunci Ujian',
      },
      {
        t: 'table',
        head: meta.tableHead,
        rows: meta.tableRows,
      },
      {
        t: 'h',
        x: '3. Bedah Konsep & Aplikasi Klinis-Komunitas',
      },
      {
        t: 'ul',
        items: caseNotes,
      },
      {
        t: 'box',
        v: 'tip',
        x: `**Kisi-Kisi & Tips Ujian (${ch.tmLabel}):** ${meta.tipsUjian}`,
      },
      {
        t: 'h',
        x: `4. Latihan Soal Interaktif ${ch.tmLabel} (Terverifikasi Bank Soal)`,
      },
      ...quizBlocks,
    ];

    const moduleObj = {
      id: babId,
      title: ch.title,
      sumber: `PPT Dosen Pengampu Kesehatan Global · ${ch.tmLabel}`,
      visuals,
      blocks,
    };

    const fileName = `bab-${babId}.js`;
    const fileContent =
      `// DIHASILKAN oleh scripts/materi/build-kesglob-tm.mjs — Materi Resmi PPT Dosen Kesehatan Global (${ch.tmLabel})\n` +
      `export default ${JSON.stringify(moduleObj, null, 2)};\n`;
    fs.writeFileSync(path.join(KESGLOB_DIR, fileName), fileContent, 'utf-8');

    const manifestEntry = {
      id: babId,
      label: ch.title,
      badge: ch.tmLabel,
      fileName,
    };
    if (ch.scope === 'uts') {
      utsBabs.push(manifestEntry);
    } else {
      uasBabs.push(manifestEntry);
    }
  }

  const formatBabs = (list) =>
    list
      .map(
        (b) =>
          `    { id: ${JSON.stringify(b.id)}, label: ${JSON.stringify(b.label)}, badge: ${JSON.stringify(b.badge)}, load: () => import('./${b.fileName}') },`
      )
      .join('\n');

  const manifestJs = `// DIHASILKAN oleh scripts/materi/build-kesglob-tm.mjs — Fokus 100% Materi PPT Dosen (TM 1–7 & TM 9–15)
const manifest = [
  { category: "Sebelum UTS — Materi PPT Dosen (TM 1–7)", babs: [
${formatBabs(utsBabs)}
  ] },
  { category: "Setelah UTS — Materi PPT Dosen (TM 9–15)", babs: [
${formatBabs(uasBabs)}
  ] },
];
export default manifest;
`;
  fs.writeFileSync(path.join(KESGLOB_DIR, 'manifest.js'), manifestJs, 'utf-8');
  console.log(`[kesglob] Generated ${utsBabs.length + uasBabs.length} lecturer PPT chapters (TM 1–7 & TM 9–15).`);
}

function formatPoint(text) {
  const idx = text.indexOf(':');
  if (idx > 2 && idx < 68) {
    return `**${text.slice(0, idx + 1)}**${text.slice(idx + 1)}`;
  }
  return text;
}

function ensureKomdasTm14AndManifest() {
  fs.mkdirSync(KOMDAS_DIR, { recursive: true });
  // Pastikan seluruh 13 TM Komdas di manifest.js selaras dengan src/data/quiziz/komdas/manifest.js
  // dan bab-perawat-perawat.js (TM 14) serta ringkasan istilah penting dari materiPerTm.js tersedia.
  for (const ch of komdasChapters) {
    const fn = `bab-${ch.materiId}.js`;
    const fullPath = path.join(KOMDAS_DIR, fn);
    const item = materiKomdas.find((m) => m.id === ch.id);
    if (!item) continue;

    let existingBlocks = [];
    if (fs.existsSync(fullPath)) {
      const raw = fs.readFileSync(fullPath, 'utf-8');
      const jsonMatch = raw.match(/export default\s+(\{[\s\S]*\});/);
      if (jsonMatch) {
        try {
          const parsed = JSON.parse(jsonMatch[1]);
          if (Array.isArray(parsed.blocks)) {
            existingBlocks = parsed.blocks.filter(
              (b) =>
                !(b.t === 'h' && (b.x === 'Ringkasan Poin Kunci Ujian' || b.x === 'Istilah Penting yang Wajib Dihafal')) &&
                !(b.t === 'box' && String(b.x || '').startsWith('**Ringkasan Inti (')) &&
                !(b.t === 'box' && String(b.x || '').startsWith('**Tips Ujian ('))
            );
          }
        } catch {
          existingBlocks = [];
        }
      }
    }

    const enrichedBlocks = [
      {
        t: 'box',
        v: 'ex',
        x: `**Ringkasan Inti (${item.tm} · ${item.periode}):** ${item.ringkasan}`,
      },
      ...existingBlocks,
      {
        t: 'h',
        x: 'Ringkasan Poin Kunci Ujian',
      },
      {
        t: 'ul',
        items: (item.poinKunci || []).map(formatPoint),
      },
    ];

    if (Array.isArray(item.istilahPenting) && item.istilahPenting.length > 0) {
      enrichedBlocks.push(
        { t: 'h', x: 'Istilah Penting yang Wajib Dihafal' },
        {
          t: 'table',
          head: ['Istilah', 'Arti & Penjelasan Ringkas'],
          rows: item.istilahPenting.map((row) => [`**${row.istilah}**`, row.arti]),
        }
      );
    }

    if (item.tipsUjian) {
      enrichedBlocks.push({
        t: 'box',
        v: 'tip',
        x: `**Tips Ujian (${item.tm}):** ${item.tipsUjian}`,
      });
    }

    const outObj = {
      id: ch.materiId,
      title: item.judul || ch.title,
      sumber: `${item.tm} (${item.periode}) — Materi PPT Dosen Komunikasi Dasar Keperawatan`,
      blocks: enrichedBlocks,
    };

    fs.writeFileSync(
      fullPath,
      `// DIHASILKAN oleh scripts/materi/build-kesglob-tm.mjs\nexport default ${JSON.stringify(outObj, null, 1)};\n`,
      'utf-8'
    );
  }

  const utsKomdas = komdasChapters.filter((c) => c.scope === 'uts');
  const uasKomdas = komdasChapters.filter((c) => c.scope === 'uas');
  const fmtKomdas = (list) =>
    list
      .map(
        (c) =>
          `    { id: ${JSON.stringify(c.materiId)}, label: ${JSON.stringify(c.title)}, badge: ${JSON.stringify(c.tmLabel)}, load: () => import('./bab-${c.materiId}.js') },`
      )
      .join('\n');

  const hasPr10 = fs.existsSync(path.join(KOMDAS_DIR, 'bab-pr10-kasus.js'));
  const pr10Group = hasPr10
    ? `  { category: "Studi kasus", babs: [\n    { id: "pr10-kasus", label: "PR 10: Kasus Komunikasi dengan Pasien", badge: "PR 10", load: () => import('./bab-pr10-kasus.js') },\n  ] },\n`
    : '';

  const komdasManifest = `// DIHASILKAN oleh scripts/materi/build-kesglob-tm.mjs
const manifest = [
  { category: "Sebelum UTS (TM 1–7)", babs: [
${fmtKomdas(utsKomdas)}
  ] },
  { category: "Setelah UTS (TM 9–14)", babs: [
${fmtKomdas(uasKomdas)}
  ] },
${pr10Group}];
export default manifest;
`;
  fs.writeFileSync(path.join(KOMDAS_DIR, 'manifest.js'), komdasManifest, 'utf-8');
  console.log(`[komdas] Enriched ${komdasChapters.length} TM chapters (including TM 14 bab-perawat-perawat.js).`);
}

buildKesglobTmChapters();
ensureKomdasTm14AndManifest();
