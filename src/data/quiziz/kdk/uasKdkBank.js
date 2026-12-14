// src/data/quiziz/kdk/uasKdkBank.js
// Bank Soal UAS Konsep Dasar Keperawatan (KDK · KKA1101) — Diselaraskan dengan Kisi-Kisi UAS 7 Materi:
//   1. kdkUas100    — 100 Soal UAS KDK (TM 4, 5–6, 9, 10, 11, 12, 13, 14A, & 15) dengan panjang opsi A–E rata (pendek & panjang seimbang)
//   2. kdkUas50Hots — 50 Soal Latihan HOTS C4–C5 (7 Materi Kisi-Kisi UAS: Yankes, Profesi, Etik-Moral, Legal UU 17/2023, Advokasi, Loss & Grief, IPE-CP)

import { KDK_TM_META } from './manifest.js';
import { soalPerTm } from './soalPerTm.js';
import { RAW_KDK_KISI_TAMBAHAN_35 } from './kisiKisiTambahan.js';

function placeCorrectAtSlot(q, targetSlot, idNum) {
  const opts = Array.isArray(q.options) ? [...q.options] : [];
  const origIdx = typeof q.correct === 'number' ? q.correct : typeof q.correctIndex === 'number' ? q.correctIndex : 0;
  const slot = ((targetSlot % 5) + 5) % 5;
  if (opts.length === 5 && origIdx >= 0 && origIdx < 5 && origIdx !== slot) {
    const tmp = opts[slot];
    opts[slot] = opts[origIdx];
    opts[origIdx] = tmp;
  }
  const tmNum = q.tm || 9;
  const meta = KDK_TM_META[tmNum];
  const text = q.text ?? q.question ?? '';
  return {
    ...q,
    id: idNum,
    tm: tmNum,
    text,
    question: text,
    options: opts,
    correct: opts.length === 5 ? slot : origIdx,
    correctIndex: opts.length === 5 ? slot : origIdx,
    materiTag: q.materiTag || (meta ? `TM ${tmNum} · ${meta.shortTitle || meta.title}` : `TM ${tmNum}`),
    materiSub: q.materiSub || q.topic || 'Kisi-Kisi UAS KDK (7 Materi)',
  };
}

/**
 * 50 Soal Latihan HOTS C4–C5 UAS KDK mencakup seluruh 7 Materi Kisi-Kisi UAS:
 *   - TM 4  (Pelayanan Keperawatan dalam Sistem Yankes): 5 soal (#1–#5)
 *   - TM 5–6 (Keperawatan sebagai Profesi & Kompetensi Esensial): 5 soal (#6–#10)
 *   - TM 9  (Konsep Moral, Nilai, Etika, Ethics of Care, & Kode Etik): 7 soal (#11–#17)
 *   - TM 10 (Aspek Legal, STR/SIPP, Pelimpahan, Consent, 4D, MDP/Mediasi): 7 soal (#18–#24)
 *   - TM 11 (Advokasi Keperawatan & Karakteristik Advokat): 6 soal (#25–#30)
 *   - TM 12 (LKM 3 Dilema Etis-Legal & Keselamatan Pasien): 5 soal (#31–#35)
 *   - TM 13 & 14A (Kehilangan, Berduka Kübler-Ross, NANDA-NOC-NIC, & Praktik Berduka): 8 soal (#36–#43)
 *   - TM 15 (Konsep IPE–IPC, Domain IPEC, SBAR/CPPT, & Peran Tim): 7 soal (#44–#50)
 * Semua 50 soal menggunakan opsi seragam (perpaduan 12 set opsi pendek-padat & 38 set opsi panjang-analitik)
 * dengan jawaban benar dominan di panjang tengah/pendek sehingga tidak dapat ditebak dari panjang jawaban.
 */
const RAW_KDK_UAS_50_HOTS = [
  // ── MATERI 1 (TM 4): Pelayanan Keperawatan dalam Sistem Yankes (5 soal HOTS: #1–#5) ──
  {
    tm: 4,
    topic: 'Integrasi 3 Fungsi Kozier (1991) pada Asuhan Pasien Stroke Akut',
    text: 'Saat merawat pasien stroke iskemik di bangsal neurologi, perawat Ners menjalankan tiga aktivitas berurutan: (1) melakukan reposisi alih baring tiap 2 jam dan perawatan kulit mandiri, (2) memberikan infus citicoline sesuai resep tertulis DPJP, serta (3) menyusun program latihan menelan bersama ahli gizi dan terapis wicara. Klasifikasi berurutan ketiga fungsi menurut Kozier (1991) adalah…',
    options: [
      'Independen — Dependen — Interdependen',
      'Dependen — Independen — Interdependen',
      'Interdependen — Dependen — Independen',
      'Independen — Interdependen — Dependen',
      'Dependen — Interdependen — Independen',
    ],
    correct: 0,
    explanation: 'Asuhan keperawatan dasar (alih baring) adalah fungsi independen; pelaksanaan terapi obat medis adalah fungsi dependen; koordinasi lintas profesi gizi/terapis adalah fungsi interdependen (kolaboratif).',
  },
  {
    tm: 4,
    topic: '5 Tingkat Pencegahan Leavell & Clark — Specific Protection vs Early Diagnosis',
    text: 'Di sebuah Puskesmas, perawat mengadakan dua program pada hari yang sama: Kegiatan P berupaya memberikan vaksinasi Hepatitis B bagi calon tenaga magang sebelum terpapar, sedangkan Kegiatan Q melakukan skrining gula darah puasa massal pada warga obesitas tanpa gejala untuk mendeteksi diabetes melitus dini. Pasangan tingkatan pencegahan Leavell & Clark untuk P dan Q adalah…',
    options: [
      'Specific Protection — Early Diagnosis/Prompt Treatment',
      'Health Promotion — Specific Protection terhadap infeksi',
      'Early Diagnosis — Disability Limitation komplikasi dini',
      'Health Promotion — Rehabilitation pascapenyakit kronis',
      'Disability Limitation — Rehabilitation fungsi metabolik',
    ],
    correct: 0,
    explanation: 'Imunisasi khusus melindungi kelompok berisiko dari agen spesifik (Specific Protection / Primer), sedangkan skrining penemuan kasus tanpa gejala adalah Early Diagnosis & Prompt Treatment (Sekunder).',
  },
  {
    tm: 4,
    topic: 'Piramida Faskes & Rujukan Berjenjang JKN vs Kondisi Gawat Darurat',
    image: '/assets/kdk/tm04-piramida-faskes.png',
    imageCaption: 'Piramida Tingkat Fasilitas Pelayanan Kesehatan — Slide TM 4 KDK',
    text: 'Merujuk pada Piramida Fasilitas Pelayanan Kesehatan di atas, seorang peserta JKN di desa tiba-tiba mengalami nyeri dada khas infark miokard akut disertai keringat dingin dan syok saat tengah malam, padahal rumahnya berjarak 5 menit dari RSUD Tipe C namun 40 menit dari Puskesmas induk yang sedang tutup rawat inap. Keputusan rujukan paling tepat secara regulasi pelayanan kesehatan adalah…',
    options: [
      'Langsung bawa ke IGD RSUD terdekat karena kondisi gawat darurat dikecualikan dari syarat surat rujukan FKTP',
      'Menunggu Puskesmas induk buka pukul 07.00 pagi untuk meminta surat rujukan berjenjang FKTP terlebih dahulu',
      'Membawa pasien ke posyandu lansia desa guna melakukan pemeriksaan tekanan darah awal sebelum ke klinik pratama',
      'Meminta keluarga mengurus pemindahan fasilitas tingkat pertama secara daring sebelum pasien diperiksa di IGD RSUD',
      'Membawa pasien ke RS rujukan nasional Tipe A terlebih dahulu karena hanya fasilitas tersier yang menangani kegawatan',
    ],
    correct: 0,
    explanation: 'Dalam skema rujukan berjenjang JKN, kegawatdaruratan yang mengancam nyawa (emergensi) merupakan pengecualian resmi sehingga pasien wajib langsung dibawa ke IGD faskes terdekat tanpa surat rujukan awal.',
  },
  {
    tm: 4,
    topic: '5 Peran Lulusan Ners — Sinergi UKP & UKM + Determinan Sosial (SDOH)',
    image: '/assets/kdk/tm04-kesimpulan-infografis.png',
    imageCaption: 'Kesimpulan Pelayanan Keperawatan dalam Sistem Kesehatan — Slide TM 4 KDK',
    text: 'Seorang anak balita dari keluarga pemulung di bantaran sungai berulang kali dirawat di Puskesmas akibat diare dehidrasi berat meski selalu sembuh setelah rehidrasi dan antibiotik. Saat kunjungan rumah, perawat menemukan jamban tidak layak dan sumber air sumur dangkal tercemar. Pendekatan lulusan Ners yang menyatukan UKP, UKM, dan analisis Determinan Sosial Kesehatan (SDOH) adalah…',
    options: [
      'Tangani rehidrasi klinis anak, edukasi PHBS keluarga, & koordinasi sanitasi air lintas sektor RT',
      'Berikan paket antibiotik dosis pencegahan mingguan bagi seluruh anggota keluarga tanpa mengkaji sumber air',
      'Fokuskan asuhan pada perawatan rehidrasi intravena di ruang rawat Puskesmas setiap kali anak kambuh diare',
      'Sarankan orang tua membeli air kemasan galon setiap hari tanpa mengkaji keterbatasan penghasilan keluarga',
      'Minta kader posyandu mencatat frekuensi diare bulanan tanpa perlu intervensi perbaikan lingkungan tempat tinggal',
    ],
    correct: 0,
    explanation: 'Perawat tidak berhenti pada kuratif klinis (UKP), tetapi menelusuri akar SDOH (air bersih, sanitasi, ekonomi) dan menggerakkan upaya promotif-preventif komunitas (UKM) lintas sektor.',
  },
  {
    tm: 4,
    topic: 'Sistem Klien dalam Keperawatan & Program Rujuk Balik (PRB) Sekunder ke Primer',
    text: 'Setelah dirawat di RSUD Tipe C akibat krisis hipertensi, tekanan darah seorang pasien lansia kini stabil dan dokter spesialis menyusun regimen obat pemeliharaan jangka panjang. Agar pemantauan kepatuhan minum obat, diet natrium keluarga, dan deteksi dini kekambuhan tetap berkesinambungan dekat rumah pasien, mekanisme sistem yankes yang paling tepat adalah…',
    options: [
      'Program Rujuk Balik (PRB) ke Puskesmas dengan resume medikasi jelas serta edukasi keluarga',
      'Perpanjangan kontrol bulanan langsung di poli subspesialis RS Tipe A tanpa melibatkan faskes primer',
      'Penghentian seluruh obat antihipertensi begitu tekanan darah pasien normal sebelum kembali ke rumah',
      'Penyerahan jadwal pemantauan tekanan darah sepenuhnya kepada pasien secara mandiri tanpa laporan ke klinik',
      'Pengalihan perawatan jangka panjang ke laboratorium swasta komersial tanpa koordinasi tenaga Puskesmas',
    ],
    correct: 0,
    explanation: 'Alur dua arah pada piramida yankes mencakup Program Rujuk Balik (PRB) dari RS sekunder ke FKTP (Puskesmas/klinik) agar perawat primer dan keluarga memantau kondisi kronis pasien secara berkelanjutan.',
  },

  // ── MATERI 2 (TM 5 & TM 6): Keperawatan sebagai Profesi & Kompetensi Esensial (5 soal HOTS: #6–#10) ──
  {
    tm: 5,
    topic: '3 Pilar Dimensi Profesi & Kriteria Otonomi Klinis vs Profesi Medis',
    image: '/assets/kdk/tm05-dimensi-profesi.png',
    imageCaption: 'Diagram Dimensi Profesi Keperawatan — Slide TM 5 KDK',
    text: 'Mengacu pada diagram 3 Pilar Dimensi Profesi Keperawatan di atas, ketika seorang dokter jaga meminta perawat bangsal menyuntikkan dosis obat di luar rentang aman protokol tanpa catatan instruksi tertulis dan perawat menolak dengan menyajikan data tanda vital terkini serta dasar regulasi kewenangan, sikap perawat tersebut mewujudkan integrasi…',
    options: [
      'Disiplin Ilmu, Etik, dan Hukum profesi secara bersamaan',
      'Pelayanan kuratif murni di bawah komando penuh dokter jaga',
      'Kepatuhan administratif tanpa mempertimbangkan bukti klinis',
      'Fungsi dependen tanpa perlu memperhatikan standar keselamatan',
      'Solidaritas sejawat di atas pertimbangan regulasi rumah sakit',
    ],
    correct: 0,
    explanation: 'Penolakan berbasis bukti ilmiah tanda vital (Disiplin Ilmu), perlindungan keselamatan klien (Etik), dan tuntutan instruksi sah/kewenangan (Hukum) menyatukan ketiga pilar dimensi profesi.',
  },
  {
    tm: 5,
    topic: 'Responsibility vs Accountability dalam Praktik Profesi (Slide TM 5)',
    image: '/assets/kdk/tm05-status-profesi.png',
    imageCaption: 'Kriteria Status Keperawatan sebagai Profesi — Slide TM 5 KDK',
    text: 'Pada gambar kriteria status profesi di atas, perawat wajib bertanggung jawab (responsible) sekaligus bertanggung gugat (accountable). Seorang perawat berinisiatif menunda pemberian dosis digoksin pagi setelah menemukan nadi apikal pasien turun menjadi 48×/menit, mencatat alasannya secara rinci di CPPT, dan segera melaporkannya kepada DPJP. Tindakan tersebut membuktikan makna…',
    options: [
      'Accountability: berani memutuskan berdasar ilmu & siap tanggung gugat',
      'Pelanggaran disiplin kerja karena ubah jadwal obat tanpa izin keluarga',
      'Penghindaran tugas dengan serahkan keputusan ke dokter penanggung jawab',
      'Delegasi tanggung jawab hukum penuh kepada unit farmasi rumah sakit',
      'Sikap pasif menunggu instruksi visite meski kondisi klinis bahaya',
    ],
    correct: 0,
    explanation: 'Accountability (tanggung gugat) bukan sekadar patuh mekanis menjalankan jadwal, melainkan kesediaan mengambil keputusan klinis berbasis ilmu demi keselamatan pasien dan mampu mempertanggungjawabkannya secara ilmiah, etik, dan hukum.',
  },
  {
    tm: 5,
    topic: 'Sosialisasi Profesional & Nilai Fundamental Altruisme–Keadilan Sosial',
    text: 'Seorang mahasiswa Ners yang baru memasuki stase klinik awal melihat dua pasien datang hampir bersamaan: pasien pertama adalah kerabat petinggi yayasan RS dengan nyeri lutut ringan, sedangkan pasien kedua adalah pekerja harian lepas tanpa keluarga dengan sesak napas akut. Dengan tetap berempati namun memprioritaskan triase pasien kedua, mahasiswa tersebut mempraktikkan sosialisasi nilai fundamental profesi…',
    options: [
      'Altruisme, Martabat Manusia, Keadilan Sosial',
      'Konformitas hierarki demi citra mahasiswa',
      'Eksklusivitas VIP di atas tingkat gawat',
      'Otonomi sepihak tanpa mengkaji nyeri klien',
      'Netralitas pasif saat urutkan antrean loket',
    ],
    correct: 0,
    explanation: 'Sosialisasi profesional sejak tahap akademik hingga klinik membentuk internalisasi nilai fundamental profesi: Altruisme, Human Dignity (martabat setara tiap manusia), dan Social Justice (keadilan layanan sesuai kebutuhan klinis).',
  },
  {
    tm: 5,
    topic: 'Pembelajaran Berkelanjutan (PKB) & Evidence-Based Practice (EBP)',
    text: 'Sebuah ruang rawat bedah masih rutin mengompres luka bakar ringan dengan pasta gigi atau alkohol 70% karena "kebiasaan turun-temurun ruangan sejak 15 tahun lalu", meskipun pedoman terkini membuktikan cara tersebut merusak jaringan granulasi dan memperlambat epitelialisasi. Upaya perawat primer mengusulkan telaah jurnal ilmiah terkini dan lokakarya pembaruan SOP unit mencerminkan penerapan…',
    options: [
      'Pembelajaran berkelanjutan & EBP guna memutakhirkan standar asuhan ruangan',
      'Penolakan terhadap budaya senioritas ruangan tanpa dasar dokumentasi ilmiah',
      'Pengalihan tanggung jawab perawatan luka bersih kepada staf farmasi klinik',
      'Penerapan metode turun-temurun yang lebih hemat biaya perawatan harian bangsal',
      'Pembatasan kemandirian klinis perawat dalam menentukan teknik balutan luka',
    ],
    correct: 0,
    explanation: 'Kriteria keperawatan sebagai profesi menuntut pembelajaran seumur hidup (continuing education/PKB) serta praktik berbasis bukti ilmiah (EBP), bukan sekadar rutinitas empiris lama yang merugikan pasien.',
  },
  {
    tm: 6,
    topic: 'Integrasi 5 Area Kompetensi Kepmenkes 425/2020 & 5 Standar Praktik PPNI',
    image: '/assets/kdk/tm06-area-kepmenkes425.png',
    imageCaption: '5 Area Kompetensi Perawat Kepmenkes 425/2020 — Slide TM 6 KDK',
    text: 'Amati diagram 5 Area Kompetensi Kepmenkes 425/2020 di atas. Ketika seorang perawat melakukan pengkajian nyeri dan pola napas pasien PPOK dengan menghormati keyakinan ibadah klien, menuliskan diagnosis SDKI, mengevaluasi pencapaian target SLKI, lalu memimpin rapat audit mutu unit untuk menekan risiko jatuh, perilaku ini secara terpadu mengintegrasikan…',
    options: [
      'Etik-Legal-Peka Budaya sebagai inti asuhan & mutu',
      'Penelitian akademik terpisah dari layanan langsung',
      'Kewenangan resep mandiri pengganti dokter spesialis',
      'Administrasi akreditasi saat kunjungan penilai luar',
      'Fokus tanda vital fisik tanpa pertimbangan nilai',
    ],
    correct: 0,
    explanation: 'Dalam Kepmenkes 425/2020, Praktik berdasarkan Etik, Legal, dan Peka Budaya menjadi inti lingkaran yang menjiwai pemberian asuhan profesional (5 Standar PPNI), kepemimpinan-manajemen, edukasi-riset, serta pengembangan mutu.',
  },

  // ── MATERI 3 (TM 9): Konsep Moral, Etika & Kode Etik (7 soal HOTS: #11–#17) ──
  {
    tm: 9,
    topic: 'Konflik Autonomy vs Nonmaleficence pada Pasien Menolak Restrain',
    text: 'Seorang pasien lansia pasca-kraniotomi dengan kesadaran fluktuatif berulang kali mencoba mencabut selang drainase intrakranialnya. Keluarga menolak pemasangan pengikat pergelangan tangan (restrain) karena merasa tidak tega, padahal tercabutnya drain berisiko memicu perdarahan fatal. Keputusan etis perawat yang paling tepat menyeimbangkan Nonmaleficence dan penghormatan martabat pasien adalah…',
    options: [
      'Edukasi risiko, dahulukan alternatif non-restrain & pendampingan, lalu restrain minimal sesuai SOP bila darurat',
      'Memasang restrain lunak pada kedua pergelangan tangan segera setelah dokter jaga memberi izin lisan via telepon',
      'Menghormati penolakan keluarga sepenuhnya cukup dengan meminta mereka menandatangani surat penolakan restrain',
      'Meminta dokter meresepkan sedasi ringan rutin pada malam hari agar pasien tenang tanpa memasang ikatan pergelangan',
      'Memindahkan pasien ke ruang isolasi dekat meja jaga perawat agar pengawasan mudah tanpa berdiskusi lagi ke keluarga',
    ],
    correct: 0,
    explanation: 'Prinsip Nonmaleficence dan Human Dignity menuntut restrain hanya sebagai upaya terakhir (last resort) dengan pembatasan paling minimal (least restrictive), didahului edukasi keluarga, informed consent, dan pemantauan ketat.',
  },
  {
    tm: 9,
    topic: 'Prinsip Justice & Alokasi Tempat Tidur ICU Terbatas',
    text: 'Di ruang IGD, tersisa satu tempat tidur ICU ventilator terakhir. Pada saat bersamaan datang dua pasien gagal napas akut: Pasien A adalah pejabat daerah dengan gagal multiorgan terminal yang tidak lagi responsif terhadap terapi maksimal, sedangkan Pasien B adalah buruh bangunan dengan syok hipovolemik dan kontusio paru akut yang memiliki peluang reversibilitas tinggi bila segera mendapat dukungan ventilator. Keputusan tim yang paling sesuai prinsip bioetik Justice adalah…',
    options: [
      'Prioritaskan ventilator bagi Pasien B berdasar reversibilitas klinis objektif sambil beri paliatif bermartabat bagi Pasien A',
      'Menentukan penerima ventilator berdasarkan urutan jam registrasi masuk IGD agar prosedur alokasi dinilai netral secara sistem',
      'Mengalokasikan ventilator bagi Pasien A karena gagal multiorgan terminal membutuhkan dukungan alat lebih kompleks dari trauma',
      'Menyerahkan penentuan penerima tempat tidur ICU kepada kesepakatan kedua keluarga melalui mediasi cepat kepala jaga IGD malam',
      'Menggunakan undian acak berbasis nomor rekam medis antara kedua pasien agar tim terhindar dari bias penilaian klinis dokter',
    ],
    correct: 0,
    explanation: 'Prinsip Justice dalam triase sumber daya kritis berlandaskan kebutuhan klinis objektif dan peluang manfaat medis (medical utility & urgency), bebas dari bias status sosial-ekonomi.',
  },
  {
    tm: 9,
    topic: 'Diagram Konsentris Nilai ICN — Integrasi 4 Kuadran',
    image: '/assets/kdk/tm09-icn-values.png',
    imageCaption: 'ICN Code of Ethics for Nurses Professional Values — Slide 16 TM 9',
    text: 'Cermati diagram konsentris nilai profesional ICN di atas. Seorang perawat klinis menyadari bahwa protokol pembuangan limbah kemoterapi di ruangannya belum aman bagi staf dan mencemari saluran air sekitar. Ia menyusun telaah berbasis bukti (Research), mengusulkan revisi kebijakan RS (Policy), serta melindungi keselamatan pasien dan lingkungan. Tindakan ini menyatukan…',
    options: [
      'Keempat kuadran ICN: Patients, Practice, Profession, dan Global Health sekaligus',
      'Hanya kuadran Nurses and Practice saja karena limbah sitostatika urusan teknis',
      'Kuadran Global Health semata sebab pencemaran air berada di luar wewenang ruang',
      'Kuadran Administration saja karena revisi kebijakan limbah murni tugas manajerial',
      'Hanya kuadran Profession karena kegiatan riset dan kebijakan terpisah dari asuhan',
    ],
    correct: 0,
    explanation: 'Diagram konsentris ICN menunjukkan perawat bergerak lintas ranah (Clinical practice, Policy, Research) menyatukan tanggung jawab terhadap Pasien, Praktik, Profesi, serta Kesehatan Global.',
  },
  {
    tm: 9,
    topic: '5 Pokok Kode Etik PPNI — Loyalitas Sejawat vs Keselamatan Klien',
    image: '/assets/kdk/tm09-kode-etik-ppni.png',
    imageCaption: '5 Pokok Kode Etik Perawat Nasional Indonesia — Slide 17 TM 9',
    text: 'Mengacu pada 5 Pokok Kode Etik PPNI di atas, seorang perawat mendapati rekan seniornya yang juga sahabat dekatnya tercium bau alkohol saat berdinas malam dan hendak mengencerkan elektrolit pekat (KCl) untuk pasien anak. Ketika ditegur empat mata, senior itu menolak digantikan dan meminta perawat tutup mulut demi solidaritas teman. Tindakan perawat yang paling tepat adalah…',
    options: [
      'Ambil alih obat demi keselamatan klien, cegah kontak senior, & lapor penyelia',
      'Biarkan senior mengencerkan KCl sambil diawasi agar tidak rusak relasi',
      'Selesaikan shift diam-diam tanpa melapor, lalu nasihati senior esok hari',
      'Tukar tugas obat KCl dengan dokumentasi tanpa melapor ke penyelia shift',
      'Minta pendapat junior lain di grup ruangan sebelum lapor kepala ruang',
    ],
    correct: 0,
    explanation: 'Dalam Kode Etik PPNI maupun ICN, keselamatan klien berada di atas loyalitas pribadi; membiarkan sejawat dalam kondisi terganggu (impaired practice) mengancam nyawa pasien.',
  },
  {
    tm: 9,
    topic: 'Prinsip Veracity & Fidelity pada Kesalahan Administrasi Pemeriksaan',
    text: 'Seorang pasien telah berpuasa 10 jam untuk pemeriksaan USG abdomen dan profil lipid pagi ini sesuai janji perawat shift malam. Saat pagi tiba, perawat menyadari formulir pengantar laboratorium lupa dikirim ke instalasi lab sehingga jadwal pengambilan darah tertunda 2 jam. Sikap perawat yang mencerminkan integritas, Veracity, dan pemulihan Fidelity adalah…',
    options: [
      'Akui keterlambatan formulir secara jujur dan minta maaf, koordinasikan prioritas cito ke lab, lalu segera beri makan',
      'Menjelaskan kepada pasien bahwa antrean laboratorium sedang padat pagi ini agar tidak merusak citra tim shift malam',
      'Mempersilakan pasien minum teh manis hangat dahulu untuk mengurangi lemas sambil menunggu petugas lab mengambil darah',
      'Meminta perawat shift malam yang sudah pulang untuk menelepon sendiri menjelaskan keterlambatan pengiriman formulir',
      'Menjadwalkan ulang seluruh pemeriksaan profil lipid keesokan paginya tanpa memberi tahu keterlambatan formulir',
    ],
    correct: 0,
    explanation: 'Veracity dan integritas menuntut pengakuan jujur atas kendala nyata tanpa mengarang alasan, disertai langkah korektif cepat untuk memenuhi komitmen asuhan (Fidelity).',
  },
  {
    tm: 9,
    topic: 'Carol Gilligan Ethics of Care vs Etika Keadilan Formal',
    text: 'Seorang ibu tunggal yang menunggui anaknya di ruang rawat anak tampak menangis dan terlambat 15 menit kembali saat pergantian penunggu karena harus menitipkan anak bungsunya ke tetangga. Aturan tata tertib keamanan RS melarang penunggu masuk hingga jam besuk sore. Pendekatan perawat yang memadukan kepatuhan tata tertib dengan Ethics of Care (Carol Gilligan) adalah…',
    options: [
      'Validasi situasi ibu empatik, koordinasikan izin khusus dengan keamanan, dan bantu susun dukungan keluarga',
      'Menerapkan tata tertib keamanan secara kaku tanpa pengecualian agar seluruh keluarga lain melihat keadilan formal',
      'Mengizinkan ibu masuk diam-diam lewat pintu darurat belakang bangsal tanpa berkoordinasi dengan petugas keamanan',
      'Meminta ibu menunggu di lobi hingga jam besuk sore sambil meyakinkan bahwa perawat bangsal sudah biasa menangani',
      'Membuat surat peringatan administratif terlebih dahulu di meja jaga sebelum membahas izin masuk dengan pihak keamanan',
    ],
    correct: 0,
    explanation: 'Ethics of Care (Carol Gilligan) menekankan kepekaan terhadap konteks relasional, kerentanan unik klien, dan empati dalam menerapkan aturan agar aturan melayani kesejahteraan pasien.',
  },
  {
    tm: 9,
    topic: 'Etika Media Sosial — Anonimitas Semu (Pseudo-Anonymity) Kasus Langka',
    image: '/assets/kdk/tm09-kasus-medsos-1.png',
    imageCaption: 'Kasus Pelanggaran Etik di Media Sosial — Slide TM 9 KDK',
    text: 'Seorang perawat mengunggah cerita di media sosial mengenai pasien kecelakaan tunggal mobil sport merah di jembatan kota X pukul 23.00 malam tadi lengkap dengan status kehamilan yang baru terungkap di IGD, tanpa menuliskan nama pasien. Mengapa unggahan tersebut tetap melanggar Confidentiality dan Kode Etik PPNI?',
    options: [
      'Detail waktu, lokasi, & kondisi unik memudahkan identifikasi pasien',
      'Setiap bahasan klinis di medsos terlarang walau memakai kasus fiktif',
      'Status kehamilan hanya boleh diumumkan melalui siaran resmi humas',
      'Perawat wajib menunggu tujuh hari sebelum unggah kronologi kejadian',
      'Pelanggaran muncul dari jenis mobil, bukan pengungkapan status medis',
    ],
    correct: 0,
    explanation: 'Menghilangkan nama tidak menjamin anonimitas jika kombinasi detail unik (waktu, lokasi, jenis mobil, kondisi klinis) memungkinkan publik menebak identitas asli pasien (triangulasi identitas).',
  },

  // ── MATERI 4 (TM 10): Aspek Legal, UU 17/2023 & Hukum (7 soal HOTS: #18–#24) ──
  {
    tm: 10,
    topic: 'Batas Tindakan Life-Saving Darurat vs Tindakan Elektif (UU 17/2023)',
    text: 'Di sebuah Puskesmas pedalaman yang sedang tidak memiliki dokter pada malam hari, datang dua pasien bersamaan: Pasien 1 mengalami syok anafilaktik berat pasca-sengatan lebah (stridor laring, TD 70/40 mmHg), sedangkan Pasien 2 meminta eksisi benjolan lipoma jinak kecil yang sudah ada 3 tahun di punggung. Keputusan legal perawat berdasarkan kewenangan darurat UU No. 17/2023 adalah…',
    options: [
      'Lakukan life-saving anafilaktik lalu lapor/rujuk, tetapi tolak eksisi lipoma dan jadwalkan saat dokter ada',
      'Stabilisasi anafilaktik sekaligus eksisi lipoma jinak bila Pasien 2 bersedia menandatangani surat persetujuan',
      'Tunda pemberian epinefrin pada pasien syok anafilaktik sampai dokter Puskesmas mengirim mandat tertulis resmi',
      'Berikan oksigen kanul saja pada Pasien 1 tanpa obat darurat lalu rujuk kedua pasien sekaligus malam itu',
      'Lakukan eksisi lipoma secara cepat terlebih dahulu agar antrean Puskesmas berkurang sebelum resusitasi syok',
    ],
    correct: 0,
    explanation: 'Kewenangan khusus keadaan darurat dalam UU 17/2023 hanya berlaku ketat untuk penyelamatan nyawa atau pencegahan kecacatan (life-saving) saat dokter tidak ada, bukan tindakan elektif non-darurat.',
  },
  {
    tm: 10,
    topic: 'Pelimpahan Wewenang Mandat — Tanggung Gugat atas Kelalaian Teknis',
    text: 'Dokter spesialis anestesi memberi pelimpahan mandat tertulis kepada perawat ICU untuk menitrasi syringe pump norepinefrin sesuai rentang target MAP ≥ 65 mmHg. Namun perawat salah menyetel laju pompa tiga kali lipat batas maksimal protokol karena lalai memverifikasi layar, sehingga pasien mengalami krisis hipertensi. Bagaimana pertanggungjawaban hukumnya?',
    options: [
      'Perawat tetap bertanggung gugat hukum atas kelalaian teknis yang menyimpang dari SOP/instruksi',
      'Seluruh tanggung jawab hukum melekat penuh ke dokter karena penerima mandat bebas gugatan pribadi',
      'Tanggung gugat hanya beralih ke perawat apabila bentuk pelimpahan sejak awal bersifat delegatif resmi',
      'Tanggung jawab hukum otomatis beralih kepada petugas kalibrasi alat elektromedis rumah sakit',
      'Kesalahan penyetelan laju obat vasoaktif diklasifikasikan sebagai risiko medis tanpa tanggung gugat',
    ],
    correct: 0,
    explanation: 'Dalam pelimpahan mandat, dokter bertanggung jawab atas indikasi dan instruksinya, namun perawat pelaksana tetap bertanggung gugat secara hukum apabila melakukan kelalaian teknis menyimpang dari SOP/instruksi.',
  },
  {
    tm: 10,
    topic: 'Pembuktian 4 Unsur Negligence (4D) pada Kasus Pasien Jatuh',
    text: 'Pasien lansia 78 tahun dengan skor Risiko Jatuh Tinggi (Morse = 65) akibat diuretik intravena tidak dipasangi gelang penanda, pagar tempat tidur dibiarkan turun, dan bel panggilan tidak direspons 25 menit, hingga pasien turun sendiri, jatuh, dan mengalami fraktur femur. Manakah bukti yang mengikat unsur Direct Causation dan Damage secara tepat?',
    options: [
      'Abaikan proteksi jatuh memicu turun sendiri lalu fraktur femur',
      'Usia 78 tahun otomatis buat fraktur dianggap osteoporosis alami',
      'Keputusan turun sendiri langsung memutus sebab-akibat perawat',
      'Unsur Dereliction gugur apabila bangsal sedang ramai saat jaga',
      'Kerugian baru sah bila perawat terbukti sengaja mendorong jatuh',
    ],
    correct: 0,
    explanation: 'Risiko jatuh sudah teridentifikasi (foreseeable), standar pencegahan diabaikan (Dereliction), yang berakibat kausal langsung pasien turun sendiri dan jatuh (Direct Causation) hingga timbul fraktur (Damage).',
  },
  {
    tm: 10,
    topic: 'Majelis Disiplin Profesi (MDP) & Mediasi Sengketa dalam UU 17/2023',
    text: 'Keluarga pasien yang mengalami infeksi luka operasi tidak puas lalu langsung melaporkan perawat bangsal ke kepolisian dengan tuduhan pidana kelalaian berat tanpa pernah berdialog dengan rumah sakit. Mengacu pada UU No. 17 Tahun 2023 tentang Kesehatan, mekanisme hukum yang wajib ditempuh sebelum proses penyidikan pidana berjalan adalah…',
    options: [
      'Wajib meminta rekomendasi Majelis Disiplin Profesi (MDP) dulu dan mengutamakan jalur mediasi',
      'Kepolisian langsung memproses penyidikan pidana paralel tanpa perlu telaah disiplin profesi',
      'Sengketa dugaan kelalaian hanya diperiksa komite etik RS dan kebal dari ranah hukum negara',
      'Jalur mediasi alternatif hanya berlaku pada sengketa biaya rawat inap, bukan tindakan klinis',
      'Rekomendasi Majelis Disiplin Profesi hanya dikhususkan bagi dokter spesialis, bukan perawat',
    ],
    correct: 0,
    explanation: 'UU 17/2023 mewajibkan rekomendasi Majelis Disiplin Profesi (MDP) sebagai pintu penilaian standar profesi sebelum penyidikan pidana dan mengedepankan mediasi penyelesaian sengketa.',
  },
  {
    tm: 10,
    topic: 'Informed Consent pada Pasien Gawat Darurat Tanpa Keluarga Pendamping',
    text: 'Korban kecelakaan lalu lintas dibawa warga ke IGD dalam kondisi syok perdarahan intraabdomen dan GCS 7 tanpa kartu identitas maupun keluarga yang dapat dihubungi. Operasi penyelamatan nyawa harus segera dilakukan dalam hitungan menit. Bagaimana status hukum Informed Consent pada situasi ini?',
    options: [
      'Tindakan life-saving langsung dikerjakan tanpa izin tertulis (pengecualian darurat) & dicatat',
      'Tim IGD wajib meminta dua warga pengantar menandatangani persetujuan operasi sebagai wali sah',
      'Resusitasi cairan boleh dimulai, namun operasi wajib menunggu konfirmasi tertulis pihak polisi',
      'Tim bedah hanya boleh mulai operasi setelah komite etik RS menggelar rapat luar biasa dahulu',
      'Pengecualian persetujuan tindakan medis darurat hanya berlaku untuk prosedur non-invasif saja',
    ],
    correct: 0,
    explanation: 'Pada kondisi gawat darurat untuk menyelamatkan nyawa ketika pasien tidak sadar dan wali tidak ada, hukum mengecualikan izin tertulis sebelumnya agar pertolongan tidak terlambat.',
  },
  {
    tm: 10,
    topic: 'Integritas Rekam Medis Elektronik (RME) & Larangan Backdating',
    text: 'Setelah terjadi ekstravasasi obat pukul 14.00 WIB, perawat menyadari dirinya lupa mendokumentasikan observasi infus pukul 10.00 WIB. Rekan kerjanya menyarankan membuka RME dan mengubah jam input seolah-olah dicatat pukul 10.00 WIB. Mengapa tindakan backdating tersebut keliru dan bagaimana prosedur yang sah?',
    options: [
      'RME merekam jejak audit waktu asli; ubah jam dianggap pemalsuan, wajib tulis "Late Entry" jujur',
      'Perubahan jam input pada RME sah hukum asal disetujui lisan oleh kepala ruang dalam 24 jam',
      'Observasi yang terlewat sebaiknya dibiarkan kosong selamanya agar urutan jam RME tetap rapi',
      'Pencatatan susulan pada RME secara hukum hanya boleh diinput oleh dokter penanggung jawab',
      'Pencatatan mundur diperbolehkan jika perawat yakin sempat melihat kondisi infus pukul sepuluh',
    ],
    correct: 0,
    explanation: 'RME menyimpan audit trail waktu aktual; memanipulasi waktu seolah ditulis tepat waktu menghancurkan kredibilitas hukum sebagai pemalsuan, sehingga prosedur sahnya adalah menulis "Late Entry" secara jujur.',
  },
  {
    tm: 10,
    topic: 'Batas Legalitas SIPP & Praktik Rutin di Luar Lokasi Izin Fasilitas',
    text: 'Seorang perawat Ners memiliki STR seumur hidup dan dua SIPP aktif di RS A dan Klinik B. Pemilik Klinik C memintanya bekerja rutin 3 hari/minggu selama 6 bulan ke depan tanpa mengurus SIPP di Klinik C. Berdasarkan UU 17/2023 & PP 28/2024, bagaimana status legalitas praktik rutin di Klinik C tersebut?',
    options: [
      'Tidak sah karena SIPP mengikat spesifik pada alamat fasilitas yang tertera di surat izin praktik',
      'Sah secara hukum selama perawat sudah memegang STR seumur hidup nasional dari konsil kesehatan',
      'Sah sementara enam bulan penuh cukup dengan melampirkan surat penugasan internal pemilik klinik',
      'Sah selama perawat tidak melakukan tindakan invasif dan hanya memberi edukasi serta pengkajian',
      'Tidak sah hanya karena perawat wajib menyelesaikan izin cuti kerja tertulis di RS A terlebih dulu',
    ],
    correct: 0,
    explanation: 'Meskipun STR berlaku seumur hidup secara nasional, SIPP diterbitkan spesifik untuk tempat praktik tertentu; praktik rutin tanpa SIPP di fasilitas tersebut melanggar ketentuan perizinan.',
  },

  // ── MATERI 5 (TM 11): Advokasi dalam Keperawatan (6 soal HOTS: #25–#30) ──
  {
    tm: 11,
    topic: 'Infografis 5 Ruang Lingkup Advokasi — Eskalasi Individu (01) ke Organisasi (04)',
    image: '/assets/kdk/tm11-ruang-lingkup.png',
    imageCaption: '5 Ruang Lingkup Advokasi Keperawatan — Slide Infografis TM 11 KDK',
    text: 'Perhatikan infografis 5 Ruang Lingkup Advokasi di atas. Seorang perawat ruang anak awalnya mengadvokasi satu balita (01 Individu) agar mendapat pompa infus presisi demi mencegah kelebihan cairan, lalu mendapati seluruh bangsal anak hanya punya dua pompa berfungsi. Langkah eskalasi dari Individu (01) menuju Organisasi (04) yang tepat adalah…',
    options: [
      'Susun analisis risiko data bangsal lalu ajukan pengadaan ke komite mutu',
      'Atur pemakaian dua pompa bergilir tiap jam tanpa melapor ke manajemen',
      'Edukasi keluarga agar pindah ke rumah sakit swasta berfasilitas lengkap',
      'Sampaikan keluhan lisan saat operan shift tanpa dokumentasi insiden',
      'Tunggu akreditasi rumah sakit tahun depan agar usulan alat ikut dicatat',
    ],
    correct: 0,
    explanation: 'Saat masalah satu pasien (01 Individu) berakar pada kekurangan sarana sistemik unit, perawat mengekskalasi advokasi ke lingkup Organisasi (04) berbasis bukti keselamatan pasien.',
  },
  {
    tm: 11,
    topic: 'Infografis 3 Bentuk Advokasi — Sinergi Advokasi Langsung (01) & Etis (03)',
    image: '/assets/kdk/tm11-bentuk-advokasi.png',
    imageCaption: '3 Bentuk Advokasi Keperawatan — Slide Infografis TM 11 KDK',
    text: 'Mengacu pada infografis 3 Bentuk Advokasi di atas, seorang pasien paliatif dengan gangguan bicara pascastroke dipaksa anak sulungnya menjalani pemasangan akses kemoterapi agresif yang sebelumnya sudah ditolak tertulis oleh pasien saat masih lancar bicara. Cara perawat memadukan Advokasi Langsung (01) dan Advokasi Etis (03) adalah…',
    options: [
      'Suarakan kehendak pasien via bantu komunikasi & dokumen, lalu kawal rapat etik',
      'Ikuti keputusan anak sulung sementara karena pasien masih gangguan disartria',
      'Serahkan berkas penolakan lama ke dokter tanpa verifikasi non-verbal pasien',
      'Minta komite etik ambil alih komunikasi penuh tanpa libatkan pasien sendiri',
      'Tunda seluruh perawatan paliatif rutin sampai keluarga sepakat atas terapi',
    ],
    correct: 0,
    explanation: 'Advokasi Langsung membantu memfasilitasi suara dan dokumen sah pasien di samping tempat tidur, sementara Advokasi Etis mengawal prinsip Autonomy pasien di hadapan keluarga dan tim etik.',
  },
  {
    tm: 11,
    topic: 'Infografis 7 Strategi Advokasi — Dukungan Sejawat (06) & Kolaborasi (05)',
    image: '/assets/kdk/tm11-strategi-advokasi.png',
    imageCaption: '7 Strategi Perawat dalam Mengadvokasi Pasien — Slide Infografis TM 11 KDK',
    text: 'Berdasarkan 7 Strategi Advokasi pada gambar di atas, seorang perawat junior merasa takut setelah sarannya menunda pelepasan selang dada (WSD) karena masih ada undulasi dan cairan aktif ditolak ketus dokter bedah. Langkah perawat senior memadukan Dukungan Sejawat (06) dan Kolaborasi Interprofesional (05) adalah…',
    options: [
      'Validasi junior, susun data WSD format SBAR, lalu dampingi konfirmasi ke dokter bedah',
      'Sarankan junior tetap melepas selang WSD sesuai perintah awal agar hubungan tetap baik',
      'Ambil alih kasus penuh dan larang junior berbicara kepada dokter demi jaga mentalnya',
      'Catat keberatan junior di buku laporan perawat saja sambil tunggu visite rutin besok',
      'Laporkan nada ketus dokter ke direksi rumah sakit sebelum mengonfirmasi tren data WSD',
    ],
    correct: 0,
    explanation: 'Dukungan Sejawat (06) menguatkan keberanian moral perawat junior, dan Kolaborasi Interprofesional (05) membawa argumen advokasi berbasis bukti objektif lewat komunikasi SBAR.',
  },
  {
    tm: 11,
    topic: 'Advokasi Sejati (Empowerment) vs Paternalisme Terselubung',
    text: 'Seorang pasien kanker payudara stadium awal ditawari dua opsi dengan angka kesintasan setara: mastektomi total atau lumpektomi plus radioterapi. Perawat berkata: "Ibu tidak usah pikir panjang, pilih saja mastektomi total seperti saran saya, brosur opsi lumpektomi tidak usah dibaca." Mengapa sikap ini menyalahi hakikat advokasi?',
    options: [
      'Menutup akses informasi sehingga jatuh ke paternalisme alih-alih memberdayakan pilihan otonom pasien',
      'Perawat seharusnya justru mewajibkan pilihan lumpektomi karena lebih baik secara kosmetik pasien',
      'Penyampaian informasi pilihan terapi kanker hanya boleh dilakukan sesudah pasien tanda tangan operasi',
      'Ucapan tersebut hanya dianggap salah bila mastektomi total punya angka kesembuhan jauh lebih rendah',
      'Perawat dilarang berdiskusi tentang alternatif terapi apa pun bersama pasien sebelum operasi selesai',
    ],
    correct: 0,
    explanation: 'Advokasi bukanlah paternalisme ("saya tentukan yang terbaik untuk Anda"), melainkan pemberdayaan informasi jernih agar pasien memilih bebas sesuai nilai hidupnya.',
  },
  {
    tm: 11,
    topic: 'Advokasi Pasien Anak & Kejujuran Sesuai Usia (Assent)',
    text: 'Seorang anak berusia 9 tahun akan menjalani aspirasi sumsum tulang (BMP) dengan anestesi lokal. Orang tua meminta perawat membohongi anak dengan berkata "hanya akan difoto biasa tanpa disuntik" agar anak mau masuk ruangan. Tindakan advokasi anak dan hubungan saling percaya yang paling tepat adalah…',
    options: [
      'Edukasi orang tua dampak rusaknya trust, lalu siapkan anak jujur sesuai usia dengan bermain & antinyeri',
      'Turuti permintaan orang tua untuk menyebut foto biasa karena orang tua adalah pemegang izin hukum anak',
      'Jelaskan detail teknis tusukan jarum tulang langsung kepada anak tanpa membicarakan pendekatan ke orang tua',
      'Tunda tindakan aspirasi sumsum tulang hingga anak mencapai usia dewasa agar mampu memberi persetujuan sendiri',
      'Minta perawat lain mengambil alih saat masuk ruang tindakan agar perawat utama terhindar dari pertanyaan anak',
    ],
    correct: 0,
    explanation: 'Advokasi anak menjaga hubungan saling percaya (trust) dengan memberi penjelasan jujur sesuai usia perkembangan, bermain terapeutik, dan pengendalian nyeri optimal.',
  },
  {
    tm: 11,
    topic: 'Moral Courage Perawat saat Tekanan Pemulangan Dini Pasien Tak Stabil',
    text: 'Pasien pasca-perdarahan saluran cerna atas dijadwalkan pulang sore ini demi efisiensi tempat tidur, namun pada pukul 13.00 pasien kembali pusing saat duduk, nadi naik dari 82 menjadi 114×/menit, dan keluar melena segar 250 mL. Tindakan perawat yang mencerminkan karakteristik Moral Courage dan Advokasi Langsung adalah…',
    options: [
      'Tunda pulang sementara, baringkan aman, catat melena, & lapor DPJP via SBAR',
      'Selesaikan pulang sesuai jadwal sambil berpesan ke keluarga bila pusing',
      'Beri air putih serta obat oral lambung lalu tunda lapor sampai sore nanti',
      'Minta keluarga sendiri yang lapor keluhan melena ke bagian loket pulang',
      'Catat saja nadi 114×/menit di lembar observasi tanpa menahan jadwal pulang',
    ],
    correct: 0,
    explanation: 'Ketika muncul tanda ketidakstabilan hemodinamik/perdarahan aktif menjelang pulang, perawat advokat harus berani menahan pemulangan demi keselamatan nyawa dan segera mengoordinasikan evaluasi ulang DPJP.',
  },

  // ── MATERI 4 & 3 (TM 12 LKM 3): Dilema Etis-Legal & Keselamatan Pasien (5 soal HOTS: #31–#35) ──
  {
    tm: 12,
    topic: 'LKM 3 Kasus 1 (DNR ICU) — Konflik Internal Anggota Keluarga Pasien Koma',
    text: 'Seorang pasien gagal ginjal terminal (58 tahun) di ICU jatuh koma tanpa wasiat medis tertulis. Istri sah meminta DNR karena tidak tega melihat penderitaan pasien, sedangkan adik kandung pasien yang baru tiba menuntut resusitasi penuh dan mengancam menggugat rumah sakit. Langkah etis-legal tim yang paling tepat adalah…',
    options: [
      'Jelaskan kedudukan wali sah, adakan family conference bersama DPJP & komite etik, sambil jaga terapi standar',
      'Langsung tetapkan status DNR berdasar permintaan lisan istri sah semata tanpa melibatkan keluarga besar',
      'Penuhi tuntutan adik kandung secara sepihak dengan mencabut pertimbangan DNR demi menghindari gugatan RS',
      'Minta istri dan adik kandung berdebat sendiri di luar ICU lalu kembali membawa surat keputusan akhir keluarga',
      'Hentikan terapi suportif dasar secara bertahap sambil menunggu konsensus keluarga pada pertemuan pekan depan',
    ],
    correct: 0,
    explanation: 'Ketika pasien koma dan keluarga berbeda pendapat, tim mengacu pada urutan wali sah terdekat sembari memfasilitasi family conference bersama DPJP dan komite etik berdasarkan SOP tertulis.',
  },
  {
    tm: 12,
    topic: 'LKM 3 Kasus 1 — Pencabutan Status DNR oleh Pasien yang Kompeten',
    text: 'Seorang pasien PPOK tahap akhir yang sadar penuh telah menandatangani formulir DNR kemarin pagi. Malam ini saat sesak memberat, pasien menggenggam tangan perawat dan berkata jelas: "Sus, saya berubah pikiran, tolong bantu saya sepenuhnya termasuk pasang alat bantu napas kalau napas saya berhenti." Bagaimana status hukum permintaan baru pasien itu?',
    options: [
      'Kehendak DNR dapat dicabut kapan saja oleh pasien kompeten; lapor DPJP revisi dan beri bantuan penuh',
      'Formulir DNR tertulis kemarin mengikat permanen sampai terbit akta pembatalan resmi komite etik RS',
      'Perubahan keinginan saat sesak napas dianggap reaksi panik sementara hingga evaluasi psikiatri besok',
      'Perawat hanya boleh memberi oksigen masker karena status DNR tidak bisa direvisi pada waktu jaga malam',
      'Pencabutan status DNR hanya sah apabila disetujui tertulis oleh seluruh saksi anggota keluarga kemarin',
    ],
    correct: 0,
    explanation: 'Keputusan DNR / informed refusal bukanlah kontrak permanen tak dapat diubah; pasien kompeten berhak mencabut keputusan penolakannya kapan saja.',
  },
  {
    tm: 12,
    topic: 'LKM 3 Kasus 2 (Kanker Stadium IV) — Pertanyaan Langsung Pasien (SPIKES & Veracity)',
    text: 'Pada LKM 3 Kasus 2, keluarga Ny. 47 tahun (kanker ovarium stadium IV) meminta diagnosis dirahasiakan. Saat perawat merapikan infus, Ny. 47 tahun menatap perawat dan bertanya: "Sus, jujur saja, apakah kanker saya sudah parah dan hidup saya tinggal sebentar?" Respons komunikasi yang menjaga Veracity dan kolaborasi tim adalah…',
    options: [
      'Gali persepsi dan kesiapan pasien empatik tanpa berbohong, lalu fasilitasi pertemuan bersama DPJP & keluarga',
      'Jawab menenangkan bahwa hasil pemeriksaan membaik sesuai pesan keluarga agar semangat pasien tetap terjaga',
      'Sebutkan langsung stadium IV dan sisa usia 3–6 bulan di tempat tidur saat itu juga sebelum memanggil DPJP',
      'Alihkan pembicaraan ke jadwal obat dan minta pasien bertanya sendiri ke anaknya karena bukan tugas perawat',
      'Katakan bahwa perawat sama sekali belum melihat hasil patologi kemarin supaya terhindar dari dilema keluarga',
    ],
    correct: 0,
    explanation: 'Menggali persepsi dan kesiapan pasien menjaga Veracity tanpa berbohong sekaligus menggerakkan komunikasi terkoordinasi bersama DPJP dan keluarga (pendekatan SPIKES).',
  },
  {
    tm: 12,
    topic: 'LKM 3 Kasus 3 (Overdosis Asam Tranexamat 10×) — Rekomendasi Sistem (RCA)',
    text: 'Setelah insiden LKM 3 Kasus 3—di mana perawat kelelahan menyuntikkan 5.000 mg (10 ampul) asam tranexamat alih-alih 500 mg karena tulisan medication chart buruk—Komite Keselamatan Pasien menyusun Root Cause Analysis (RCA). Rekomendasi perbaikan sistem (system redesign) yang paling efektif mencegah terulangnya kesalahan serupa adalah…',
    options: [
      'Resep elektronik jelas, double check >2 ampul, & batas jam kerja shift',
      'Beri surat peringatan keras & ulangi diklat tanpa ubah format catatan',
      'Wajibkan penyuntikan obat antiperdarahan dikerjakan langsung oleh dokter',
      'Ganti seluruh ampul 500 mg dengan kemasan kecil tanpa verifikasi resep',
      'Minta perawat meneken ganti rugi pribadi bila salah baca tulisan tangan',
    ],
    correct: 0,
    explanation: 'Pendekatan RCA mengatasi akar laten sistemik: standar penulisan resep/RME jelas, red-flag double check independen bila jumlah ampul tak lazim, serta pengendalian kelelahan kerja.',
  },
  {
    tm: 12,
    topic: 'LKM 3 Kasus 4 (Video TikTok Ruang Operasi) — Batas Kebebasan Berekspresi',
    text: 'Tenaga kesehatan yang mengunggah video menari di ruang operasi saat proses persalinan pasien berlangsung membela diri dengan dalih "membuat video TikTok adalah kebebasan berekspresi setiap warga". Mengapa argumen pembelaan tersebut gugur secara etik maupun hukum kesehatan?',
    options: [
      'Saat berdinas, ekspresi dibatasi wajib lindungi privasi, martabat, dan keselamatan pasien',
      'Regulasi melarang mutlak seluruh tenaga kesehatan memiliki akun media sosial di luar dinas',
      'Konten hiburan di ruang tindakan dibenarkan selama wajah pasien ditutup stiker pengenal',
      'Hak kebebasan berekspresi hanya gugur apabila pasien mengajukan gugatan perdata tertulis',
      'Pelanggaran terbatas pada tata tertib membawa ponsel pribadi, bukan menyangkut martabat pasien',
    ],
    correct: 0,
    explanation: 'Kebebasan berekspresi tidak pernah boleh melanggar hak asasi pasien atas privasi, kerahasiaan medis, martabat, dan keselamatan di ruang tindakan klinis.',
  },

  // ── MATERI 6 (TM 13 & TM 14 Bag A): Kehilangan & Berduka + Praktik Berduka (8 soal HOTS: #36–#43) ──
  {
    tm: 13,
    topic: 'Tahapan Kübler-Ross — Sifat Non-Linier & Kemunduran Fase',
    image: '/assets/kdk/tm13-kubler-ross.png',
    imageCaption: 'Tahapan Berduka Kübler-Ross Grief Cycle — Slide 6 TM 13 KDK',
    text: 'Perhatikan siklus Grief Cycle Kübler-Ross di atas. Seorang pasien gagal ginjal kronis yang dua bulan lalu tampak tenang menerima hemodialisis (Acceptance), pagi ini membanting buku diet dan berteriak marah saat tahu fistula aksesnya tersumbat dan harus dioperasi ulang. Analisis keperawatan paling tepat terhadap perubahan perilaku tersebut adalah…',
    options: [
      'Berduka bersifat dinamis non-linier; krisis baru dapat memicu kembalinya Anger',
      'Pasien belum pernah masuk Acceptance karena fase akhir tak dapat mundur',
      'Kemarahan setelah penerimaan berarti duka patologis yang wajib psikoterapi',
      'Membanting buku tanda fase Bargaining terselubung guna tunda operasi ulang',
      'Perawat konfrontasi langsung pasien bahwa marahnya tidak rasional saat ini',
    ],
    correct: 0,
    explanation: 'Kübler-Ross menegaskan kelima fase tidak berjalan linear kaku; stresor klinis atau kehilangan baru dapat memicu fluktuasi kembali ke Anger, Bargaining, atau Depression.',
  },
  {
    tm: 13,
    topic: 'Alur Askep NANDA–NOC–NIC — Pembedaan NANDA 00285 vs 00301 vs 00302',
    image: '/assets/kdk/tm13-askep-nanda.png',
    imageCaption: 'Alur Asuhan Keperawatan Pasien Kehilangan (NANDA–NOC–NIC) — Slide TM 13 KDK',
    text: 'Merujuk pada bagan NANDA–NOC–NIC di atas, seorang pria 45 tahun yang istrinya wafat empat bulan lalu berkata saat kunjungan poli: "Saya masih sering rindu, tetapi saya ingin belajar mengelola kesedihan ini dengan sehat, ikut kelompok dukungan masjid, dan merapikan kembali jadwal makan anak-anak." Diagnosis keperawatan NANDA yang paling akurat adalah…',
    options: [
      'Kesiapan Berduka Lebih Mendalam (NANDA 00285)',
      'Berduka Maladaptif Kronis (NANDA 00301)',
      'Risiko Berduka Maladaptif (NANDA 00302)',
      'Penyangkalan Tidak Efektif (NANDA 00072)',
      'Ketidakberdayaan Koping (NANDA 00074)',
    ],
    correct: 0,
    explanation: 'NANDA 00285 (Readiness for Enhanced Grieving) dipilih saat klien menunjukkan motivasi aktif dan koping konstruktif untuk memproses dukanya menuju resolusi sehat.',
  },
  {
    tm: 13,
    topic: 'Studi Kasus TM 13 — Janda 58 Tahun (7 Bulan) & Ketergantungan Peran Tinggi',
    text: 'Pada studi kasus slide TM 13, seorang perempuan 58 tahun kehilangan suami 7 bulan lalu, masih tampak sangat murung, insomnia kronis, tidak keluar kamar, dan merasa hidupnya hampa karena selama 35 tahun pernikahan seluruh urusan rumah tangga maupun sosial bergantung penuh pada almarhum. Apa faktor penghambat utama resolusi dukanya dan intervensi NIC yang tepat?',
    options: [
      'Ketergantungan peran tinggi & minim jaringan sosial; terapkan Dukungan Berduka & Peningkatan Koping',
      'Faktor usia 58 tahun menjadi penyebab tunggal sehingga fokus penuh hanya pada terapi nutrisi serta sedatif',
      'Durasi tujuh bulan tergolong fase Denial normal sehingga cukup observasi pasif tanpa melatih peran baru',
      'Klien harus segera diminta membuang seluruh barang kenangan suami agar pelepasan ikatan cepat selesai',
      'Batasi seluruh pembicaraan tentang almarhum setiap kunjungan agar ingatan duka klien tidak sering terpicu',
    ],
    correct: 0,
    explanation: 'Hubungan ketergantungan tinggi dan sempitnya dukungan sosial (2 dari 8 faktor berduka) membuat kehilangan pasangan sekaligus meruntuhkan struktur hidup harian klien.',
  },
  {
    tm: 13,
    topic: 'Anticipatory Grief — Risiko Pelepasan Ikatan Prematur pada Pasien Koma',
    text: 'Keluarga pasien koma lama di ICU telah menjalani proses anticipatory grief selama dua bulan. Pada minggu kesembilan, keluarga hampir berhenti menjenguk, tidak menyentuh tangan pasien, dan mulai membicarakan pasien seolah-olah telah tiada. Risiko psikososial apa yang sedang terjadi dan bagaimana respons perawat?',
    options: [
      'Terjadi pelepasan ikatan emosional prematur; perawat jaga kehadiran hangat keluarga & koping realistis',
      'Keluarga sudah mencapai resolusi berduka sempurna sehingga pengurangan kunjungan perlu terus didorong',
      'Perilaku tersebut menunjukkan fase Denial awal sehingga dokter perlu menegaskan ulang status terminal',
      'Menjauh adalah reaksi wajar karena pasien koma tidak lagi membutuhkan stimulasi sentuhan suara hangat',
      'Batasi interaksi keluarga dengan pasien di ruang ICU sampai sesi konseling pascakematian berlangsung',
    ],
    correct: 0,
    explanation: 'Anticipatory grief berkepanjangan berisiko memicu pelepasan ikatan prematur sebelum pasien benar-benar wafat; perawat membantu keluarga menjaga kehadiran bermakna.',
  },
  {
    tm: 13,
    topic: 'Perceived Loss pada Masa Pensiun & Kehilangan Peran Sosial',
    text: 'Seorang mantan kepala sekolah 61 tahun yang baru pensiun merasa tidak berharga, hampa, dan mudah tersinggung meski tabungan cukup, tubuh relatif bugar, dan seluruh keluarga lengkap. Konsep kehilangan paling tepat untuk memahami penderitaan psikologis klien tersebut adalah…',
    options: [
      'Perceived Loss pada aspek peran & harga diri',
      'Actual Loss akibat hilangnya objek aset luar',
      'Anticipatory Grief menjelang masa lanjut usia',
      'Disenfranchised Grief tanpa dukungan keluarga',
      'Efek samping fisiologis diagnosis hipertensi',
    ],
    correct: 0,
    explanation: 'Perceived loss bersifat subjektif-internal (hilangnya wibawa, peran kerja, harga diri pascapensiun), namun memicu respons berduka nyata yang perlu divalidasi.',
  },
  {
    tm: 13,
    topic: 'Respons Terapeutik Perawat pada Fase Kemarahan (Anger) Keluarga',
    text: 'Suami dari pasien kritis di ICU membentak perawat jaga: "Dari kemarin infus dan alat ini tidak membuat istri saya bangun! Kerja kalian lambat sekali!" Padahal seluruh terapi telah berjalan tepat waktu sesuai prosedur. Respons terapeutik perawat yang memahami mekanisme fase Anger adalah…',
    options: [
      'Tetap tenang non-defensif karena marah ialah proyeksi cemas, validasi perasaan, lalu jelaskan perkembangan',
      'Tunjukkan lembar catatan jam tindakan secara tegas agar suami menyadari seluruh prosedur sudah tepat waktu',
      'Minta suami keluar meninggalkan ruang tunggu ICU dahulu hingga emosinya reda sebelum diberi penjelasan lagi',
      'Setujui saja keluhan suami bahwa perawatan memang lambat agar perdebatan segera berhenti tanpa penjelasan',
      'Alihkan seluruh komunikasi dengan suami kepada dokter jaga karena perawat pelaksana tidak perlu menanggapi',
    ],
    correct: 0,
    explanation: 'Kemarahan pada fase Anger adalah proyeksi rasa tak berdaya keluarga; sikap tenang, tidak defensif, dan validasi empatik menurunkan eskalasi emosi.',
  },
  {
    tm: 13,
    topic: 'Kepekaan Budaya dalam Ekspresi Berduka (8 Faktor Berduka)',
    text: 'Dua keluarga baru kehilangan orang tercinta di bangsal yang sama: Keluarga X mengekspresikan duka dengan meratap menangis keras bersama kerabat, sedangkan Keluarga Y menunjukkan ketabahan dengan sikap diam tenang tanpa meneteskan air mata di depan petugas. Penilaian asuhan berduka yang peka budaya adalah…',
    options: [
      'Keduanya ekspresi valid; beri ruang privat Keluarga X dan tetap hadir suportif bagi Keluarga Y',
      'Dorong Keluarga Y segera menangis keras di bangsal karena sikap diam tenang pertanda Denial',
      'Tegur Keluarga X agar menahan ratapan serta nilai mereka lebih berisiko mengalami duka maladaptif',
      'Terapkan pendampingan seragam tanpa mempertimbangkan budaya agar tetap dianggap objektif adil',
      'Kurangi kunjungan pada Keluarga Y karena ketenangan mereka berarti masalah emosi telah selesai',
    ],
    correct: 0,
    explanation: 'Sosial-budaya adalah faktor utama ekspresi berduka; ekspresi vokal maupun diam bermartabat sama-sama wajar bila sesuai norma budaya klien.',
  },
  {
    tm: 14,
    topic: 'Praktik Asuhan Berduka (LKM 4 Bag A) — Remaja Kehilangan Orang Tua & Penurunan Nilai',
    text: 'Pada praktik LKM 4 Bagian A, seorang siswa SMP (14 tahun) yang ayahnya baru wafat dua bulan lalu sering melamun di kelas, nilai turun, dan mudah menangis saat ditanya tugas, sehingga mulai diejek teman sekelas. Intervensi kolaboratif perawat PKPR/UKS bersama guru dan ibu siswa yang paling tepat adalah…',
    options: [
      'Beri dukungan duka individual, koordinasi penyesuaian tugas suportif guru, & tumbuhkan empati kelas',
      'Berikan teguran disiplin kepada pengekek saja sambil tetap menuntut siswa mengejar seluruh tugas tertunda',
      'Sarankan siswa mengambil cuti sekolah penuh dua bulan di rumah agar terhindar dari tuntutan nilai ulangan',
      'Arahkan siswa mengikuti bimbingan belajar tambahan setiap sore supaya nilai ulangannya kembali meningkat',
      'Tunggu sampai enam bulan pascakehilangan sebelum memberikan konseling duka terstruktur bagi siswa remaja',
    ],
    correct: 0,
    explanation: 'Penurunan konsentrasi adalah respons kognitif berduka yang normal pada remaja; intervensi mengintegrasikan dukungan duka bersama keluarga, adaptasi akademik suportif, dan pencegahan ejekan sebaya.',
  },

  // ── MATERI 7 (TM 15 & CPMK 3): Konsep IPE–IPC & Kolaborasi Interprofesional (7 soal HOTS: #44–#50) ──
  {
    tm: 15,
    topic: 'Pencegahan Siloed Care di CPPT (Domain 2 & 4 IPEC)',
    text: 'Pasien lansia dirawat dengan gagal jantung kongestif dan osteoartritis. Di CPPT, dokter jantung membatasi cairan dan memberi furosemid, sedangkan konsulen nyeri dari tim lain meresepkan NSAID dosis tinggi yang berisiko meretensi natrium dan merusak ginjal. Saat menelaah CPPT, tindakan kolaboratif perawat sesuai Domain 2 dan 4 IPEC adalah…',
    options: [
      'Komunikasikan kontradiksi terapi via SBAR ke apoteker dan kedua dokter',
      'Tetap berikan dosis pertama NSAID lalu pantau produksi urine 24 jam',
      'Tunda sendiri pemberian NSAID tanpa menghubungi konsulen nyeri maupun tim',
      'Serahkan evaluasi interaksi obat ke jadwal rekonsiliasi farmasi besok',
      'Berikan separuh dosis NSAID sementara sambil menulis catatan kecil CPPT',
    ],
    correct: 0,
    explanation: 'Telaah kolaboratif CPPT oleh perawat bersama apoteker dan dokter (Domain 2 Roles & Domain 4 Teamwork) menjadi pengaman penting melawan siloed care/fragmentasi terapi.',
  },
  {
    tm: 15,
    topic: 'Komunikasi SBAR & TBAK pada Situasi Kritis Sepsis Maternal (Domain 3)',
    text: 'Pukul 02.00 WIB, ibu pascapersalinan H+2 demam 39,4°C, TD 85/50 mmHg, nadi 128×/menit, RR 28×/menit, dan lokia berbau busuk. Saat menelepon dokter spesialis obstetri untuk eskalasi sepsis, standar komunikasi interprofesional (Domain 3 IPEC) yang paling akurat dijalankan perawat adalah…',
    options: [
      'Laporkan via SBAR (Situasi syok, Background H+2, Assessment TTV, Recommendation) lalu TBAK instruksi',
      'Ceritakan kronologi persalinan lengkap dari awal baru sampaikan TD terakhir, lalu tutup telepon cepat',
      'Kirimkan foto lembar observasi tanda vital via pesan singkat lalu tunggu balasan tertulis sebelum tindakan',
      'Laporkan demam tinggi minta antipiretik telepon, sedangkan baca ulang TBAK ditunda sampai visite pagi',
      'Jalankan cairan pemeliharaan dan kompres hangat mandiri hingga subuh lalu buat ringkasan SBAR di jam kerja',
    ],
    correct: 0,
    explanation: 'SBAR memadatkan eskalasi klinis secara sistematis, sementara TBAK (Tulis–Baca–Konfirmasi kembali) memastikan keakuratan instruksi verbal darurat di malam hari.',
  },
  {
    tm: 15,
    topic: 'Shared Decision-Making Lintas Profesi & Preferensi Pasien (Domain 1 & 4)',
    text: 'Pada pasien stroke dengan disfagia sedang, dokter mengusulkan NGT sementara, terapis menelan melaporkan progres latihan, ahli gizi menyiapkan formula kental, namun perawat menyampaikan pasien sangat takut dipasang NGT karena trauma masa lalu. Proses Shared Decision-Making tim dan keluarga yang paling tepat adalah…',
    options: [
      'Papar risiko-manfaat transparan, hormati trauma, & sepakati uji diet modifikasi dengan batas objektif NGT',
      'Putuskan pemasangan NGT wajib sepihak oleh dokter karena pencegahan aspirasi selalu mengalahkan cemas pasien',
      'Setujui penolakan NGT sepenuhnya tanpa menetapkan target evaluasi asupan cairan dan batas keamanan menelan',
      'Minta dokter, ahli gizi, dan terapis menjelaskan rekomendasinya terpisah agar istri memilih salah satu saja',
      'Tunda keputusan jalur pemenuhan nutrisi tiga hari penuh sambil menunggu ketakutan pasien reda sendiri di kamar',
    ],
    correct: 0,
    explanation: 'Shared decision-making menyatukan kepakaran klinis interprofesional dengan nilai/pengalaman pasien untuk merumuskan rencana aman yang disepakati bersama.',
  },
  {
    tm: 15,
    topic: 'Resolusi Konflik Hierarki Time-Out Bedah (Domain 1 & 4 IPEC)',
    text: 'Saat prosedur Time-Out sebelum insisi ortopedi, perawat sirkuler menemukan tanda spidol di kulit pasien ada pada lutut KANAN, tetapi papan jadwal tertulis lutut KIRI. Ketika perawat menghentikan proses untuk verifikasi, salah satu anggota tim berkata kesal: "Jangan menghambat waktu, ikuti papan tulis!" Tindakan perawat sesuai Domain 1 & 4 IPEC adalah…',
    options: [
      'Tegas santun hentikan insisi (stop the line) sampai rekam medis, radiologi, & consent cocok',
      'Ikuti arahan papan tulis ruang operasi sambil mencatat perbedaan sisi untuk laporan insiden pascaoperasi',
      'Izinkan insisi dimulai sementara perawat menelepon perawat bangsal untuk mengecek sisi lutut yang benar',
      'Ikuti tanda spidol kulit pasien saja tanpa memeriksa ulang berkas foto radiologi maupun surat persetujuan',
      'Serahkan keputusan akhir verifikasi sisi lutut sepenuhnya kepada dokter anestesi yang bertugas di ruangan',
    ],
    correct: 0,
    explanation: 'Dalam keselamatan pasien interprofesional, setiap anggota tim berkewajiban melakukan "stop the line" saat ada diskrepansi prosedur hingga terverifikasi tuntas.',
  },
  {
    tm: 15,
    topic: 'Penerapan 4 Domain Kompetensi IPEC — Identifikasi Domain dari Skenario',
    text: 'Di bangsal penyakit dalam, dokter mengevaluasi terapi insulin, apoteker menelaah interaksi obat, ahli gizi menyusun indeks glikemik diet, dan perawat memantau respons hipoglikemia serta edukasi suntik mandiri sehingga tidak ada tugas yang tumpang tindih atau terlewat. Domain kompetensi IPEC manakah yang paling menonjol diterapkan tim tersebut?',
    options: [
      'Roles & Responsibilities (Domain 2)',
      'Values & Ethics for Practice (Domain 1)',
      'Interprofessional Communication (Domain 3)',
      'Teams & Teamwork Dynamics (Domain 4)',
      'Policy & Resource Governance (Domain 5)',
    ],
    correct: 0,
    explanation: 'Kejelasan pembagian peran, lingkup kompetensi, dan saling melengkapi antarprofesi tanpa tumpang tindih adalah inti Domain 2 IPEC: Roles & Responsibilities.',
  },
  {
    tm: 15,
    topic: 'Integrasi 5 Standar Praktik PPNI dalam Praktik Kolaboratif IPC (CPMK 3)',
    image: '/assets/kdk/tm06-standar-ppni.png',
    imageCaption: '5 Standar Praktik Keperawatan PPNI (2005) — Integrasi UAS KDK',
    text: 'Mengacu pada 5 Standar Praktik Keperawatan PPNI di atas, mengapa penguasaan tuntas perawat atas kelima standar (Pengkajian s.d. Evaluasi) justru menjadi fondasi mutlak agar perawat diakui sebagai mitra setara di dalam tim IPC dan CPPT?',
    options: [
      'Kontribusi unik perawat di tim lahir dari data 24 jam, diagnosis respons manusia, dan evaluasi terukur',
      'Kelima standar PPNI membatasi profesi medis dan gizi agar tidak memberi masukan pada pemulangan pasien',
      'Dalam praktik IPC, perawat cukup mengerjakan Pengkajian dan Implementasi sementara evaluasi milik dokter',
      'Penguasaan 5 standar membuat perawat boleh menggantikan peran apoteker maupun ahli gizi saat visite tim',
      'Standar PPNI merupakan instrumen akreditasi bangsal yang terpisah dari substansi diskusi klinis CPPT',
    ],
    correct: 0,
    explanation: 'Kolaborasi interprofesional yang setara berdiri di atas kejelasan kontribusi keilmuan masing-masing profesi; 5 Standar PPNI memastikan data dan rencana keperawatan bernilai strategis di CPPT.',
  },
  {
    tm: 15,
    topic: 'Evaluasi Mutu Kolaborasi Tim (Debriefing Lintas Unit Pasca-Resusitasi)',
    text: 'Tim IGD dan Bank Darah baru saja menyelamatkan pasien syok trauma multipel, namun selama resusitasi sempat terjadi keterlambatan 8 menit pengiriman darah akibat kesalahpahaman alur permintaan cito. Tindak lanjut yang paling mencerminkan kematangan Domain 4 IPEC (Teams & Teamwork) adalah…',
    options: [
      'Adakan debriefing reflektif lintas unit tanpa menyalahkan guna memperbaiki alur permintaan cito',
      'Tutup evaluasi kasus karena pasien sudah selamat ke ruang bedah tanpa perlu bahas keterlambatan',
      'Minta IGD dan Bank Darah rapat internal terpisah saja agar tidak memicu ketegangan antarprofesi',
      'Buat laporan tertulis menunjuk petugas penerima telepon bank darah sebagai penyebab tunggal insiden',
      'Tambahkan lembar tanda tangan berlapis baru pada permintaan darah tanpa mengkaji titik sumbatannya',
    ],
    correct: 0,
    explanation: 'Tim kolaboratif berkinerja tinggi rutin melakukan debriefing konstruktif bebas sikap menyalahkan (just culture) untuk menyempurnakan alur koordinasi lintas unit.',
  },
];

export const kdkUas50Hots = RAW_KDK_UAS_50_HOTS.map((q, idx) =>
  placeCorrectAtSlot(q, idx % 5, idx + 1)
);

/**
 * Override opsi seragam untuk 100 Soal UAS KDK (kdkUas100).
 * Tiap entri memuat [opsiBenar, distraktor1, distraktor2, distraktor3, distraktor4] dengan correct: 0
 * (lalu didistribusikan merata ke slot A–E oleh placeCorrectAtSlot), memadukan set opsi pendek-padat
 * dan panjang-analitik sehingga panjang opsi seragam (rasio max/min <= 1.20) & tidak bisa ditebak.
 */
const UAS_100_BALANCED_OVERRIDES = {
  // ── TM 4 (12 soal) ──
  401: {
    options: [
      'Secondary — Early Diagnosis & Treatment',
      'Primary — Health Promotion masyarakat',
      'Primary — Specific Protection imunisasi',
      'Tertiary — Disability Limitation lanjut',
      'Tertiary — Rehabilitation fungsi sosial',
    ],
    correct: 0,
  },
  402: {
    options: [
      'Disability limitation cegah cacat; Rehabilitation pulih fungsi',
      'Disability limitation saat sembuh; Rehabilitation sebelum sakit',
      'Keduanya identik berupa vaksinasi dasar lengkap pada bayi baru lahir',
      'Rehabilitation berfokus semata pada penyuluhan cuci tangan warga',
      'Disability limitation hanya dikerjakan di klinik tanpa rujukan RS',
    ],
    correct: 0,
  },
  403: {
    options: [
      'Pelayanan Tersier — RS Rujukan Tipe A atau B',
      'Pelayanan Primer — Posyandu atau klinik desa',
      'Pelayanan Sekunder — Puskesmas tanpa spesialis',
      'Pelayanan Mandiri — Praktik bidan desa saja',
      'Pelayanan Informal — Kelompok swadaya masyarakat',
    ],
    correct: 0,
  },
  404: {
    options: [
      'Terintegrasi & desentralisasi; Primer → Sekunder → Tersier',
      'Tersentralisasi mutlak di pusat tanpa libatkan daerah maupun swasta',
      'Pasien bebas langsung ke IGD RS Tipe A untuk seluruh keluhan ringan',
      'Perawat hanya bekerja di layanan kuratif RS tanpa peran promotif desa',
      'Sistem kesehatan berorientasi aspek biologis saja tanpa sasaran warga',
    ],
    correct: 0,
  },
  405: {
    options: [
      'Health Educator & Promoter',
      'Care Provider intubasi ICU',
      'Researcher uji obat fase III',
      'Manager anggaran RS Tipe A',
      'Administrator logistik dinas',
    ],
    correct: 0,
  },
  406: {
    options: [
      'Independen — Dependen — Interdependen',
      'Dependen — Independen — Interdependen',
      'Interdependen — Dependen — Independen',
      'Independen — Interdependen — Dependen',
      'Dependen — Interdependen — Independen',
    ],
    correct: 0,
  },
  408: {
    options: [
      'Stabilisasi awal, edukasi darurat keluarga, resume asuhan, & koordinasi RS',
      'Biarkan keluarga mencari kendaraan sendiri tanpa resume kondisi medis awal',
      'Tahan pasien selama tiga hari tanpa menghubungi dokter atau fasilitas rujukan',
      'Minta keluarga tanda tangan penolakan perawatan agar tidak membuat rujukan',
      'Kirimkan pasien ke apotek umum terdekat dahulu tanpa surat pengantar resmi',
    ],
    correct: 0,
  },
  409: {
    options: [
      'Klien Kelompok dengan kebutuhan serupa',
      'Klien Individu di ruang isolasi tunggal',
      'Klien Organ seluler di laboratorium RS',
      'Klien Subspesialis bedah jantung anak',
      'Klien Keluarga inti satu rumah saja',
    ],
    correct: 0,
  },
  410: {
    options: [
      'Determinan sosial: sanitasi, air bersih, & ekonomi',
      'Pemilihan merek antibiotik termahal di apotek lokal',
      'Prosedur teknis pemasangan kateter urin steril di IGD',
      'Kepemimpinan direktur utama RS rujukan tersier pusat',
      'Riwayat pendidikan S2 seluruh dokter jaga puskesmas',
    ],
    correct: 0,
  },
  413: {
    options: [
      'Sekunder (FKTL spesialistik dasar)',
      'Primer (FKTP komunitas & klinik)',
      'Tersier (subspesialis bedah mikro)',
      'Pencegahan primer di posyandu lansia',
      'Kader kesehatan rukun tetangga desa',
    ],
    correct: 0,
  },
  416: {
    options: [
      'UKP asuhan holistik individu langsung; UKM pemberdayaan & promosi komunitas',
      'UKP dan UKM sama-sama membatasi tugas perawat pada verifikasi klaim asuransi',
      'UKP khusus dokter spesialis, sedangkan UKM hanya dilakukan oleh kader warga',
      'UKP melarang perawat edukasi pasien, sedangkan UKM melarang pengkajian fisik',
      'UKP berlaku di luar negeri saja, sedangkan UKM hanya di rumah sakit Tipe A',
    ],
    correct: 0,
  },
  419: {
    options: [
      'Program Rujuk Balik (PRB) ke Puskesmas dengan resume & kontrol patuh obat',
      'Pasien dilarang kembali ke Puskesmas untuk pemeriksaan tekanan darah rutin',
      'Pasien wajib menetap selamanya di ruang rawat RS rujukan meski telah stabil',
      'Seluruh rekam medis dimusnahkan saat pulang agar FKTP memeriksa dari nol',
      'Pasien diminta membeli obat keras bebas tanpa pengawasan fasilitas primer',
    ],
    correct: 0,
  },

  // ── TM 5 (8 soal) & TM 6 (4 soal) ──
  501: {
    options: [
      'Disiplin Ilmu, Etik, Hukum',
      'Promotif, Preventif, Kuratif',
      'Dokter, Apoteker, Ahli Gizi',
      'Primer, Sekunder, & Tersier',
      'Gaji, Wibawa, dan Gedung RS',
    ],
    correct: 0,
  },
  502: {
    options: [
      'Mampu menjelaskan dasar ilmiah, etik, & terima konsekuensi asuhan',
      'Menyerahkan seluruh kesalahan prosedur ke kepala ruang agar bebas sanksi',
      'Bebas dari tuntutan hukum apa pun selama mengenakan seragam dinas lengkap',
      'Hanya menjalankan tindakan bila didampingi tim hukum rumah sakit di shift',
      'Menghindari pengambilan keputusan klinis dengan menunggu instruksi lisan',
    ],
    correct: 0,
  },
  503: {
    options: [
      'Punya body of knowledge pendidikan tinggi, otonomi, & terikat kode etik',
      'Profesi tidak diperbolehkan menerima imbalan jasa finansial apa pun',
      'Pekerjaan biasa selalu menuntut gelar magister sebelum mulai bertugas',
      'Profesi hanya dikerjakan oleh pegawai negeri sipil di rumah sakit daerah',
      'Pekerjaan biasa memiliki organisasi kode etik jauh lebih ketat dari PPNI',
    ],
    correct: 0,
  },
  504: {
    options: [
      'Teori sistematis, otoritas, martabat, kode etik, budaya, & nafkah utama',
      'Modal usaha besar, gedung bertingkat, serta promosi komersial yang luas',
      'Bebas mutlak dari pengawasan organisasi profesi maupun regulasi negara',
      'Jadwal kerja fleksibel penuh tanpa perlu standar kompetensi minimal',
      'Hanya mempekerjakan tenaga sukarela tanpa ikatan kontrak kerja formal',
    ],
    correct: 0,
  },
  505: {
    options: [
      'Altruisme, Martabat Manusia, Keadilan Sosial',
      'Netralitas pasif tanpa keterlibatan empatik',
      'Komersialisme dan hierarki kelas ruangan',
      'Otonomi sepihak dan eksklusivitas pasien VIP',
      'Ketergantungan birokrasi dan kepatuhan pasif',
    ],
    correct: 0,
  },
  510: {
    options: [
      'Mulai pendidikan tinggi berlanjut seumur hidup via PKB',
      'Hanya berlangsung selama satu minggu orientasi staf RS',
      'Berlangsung lewat ujian hafalan sebelum praktik klinik',
      'Hanya diwajibkan bagi perawat yang bekerja di luar negeri',
      'Terhenti otomatis begitu terima Surat Tanda Registrasi',
    ],
    correct: 0,
  },
  514: {
    options: [
      'Ilmu, teknologi, & regulasi terus berubah sehingga kompetensi wajib update',
      'Karena ijazah Sarjana Keperawatan otomatis kedaluwarsa sesudah satu tahun kerja',
      'Sebagai satu-satunya syarat mengurus izin cuti tahunan di rumah sakit daerah',
      'Agar perawat lebih sering mengikuti seminar daring tanpa perlu merawat pasien',
      'Untuk menggantikan peran organisasi profesi PPNI di kancah internasional',
    ],
    correct: 0,
  },
  518: {
    options: [
      'Responsibility laksana tugas; Accountability siap jawab ilmiah-etik-hukum',
      'Tanggung jawab urus obat oral; tanggung gugat urus kebersihan ruangan',
      'Tanggung jawab milik mahasiswa praktik; tanggung gugat milik direktur RS',
      'Tanggung gugat berarti perawat berhak menggugat pasien bila lambat sembuh',
      'Tidak ada perbedaan substantif selain hiasan bahasa pada sumpah profesi',
    ],
    correct: 0,
  },
  601: {
    options: [
      'Standar ukuran patokan mutu; Kompetensi kemampuan terobservasi laksanakan standar',
      'Standar adalah kemampuan pribadi perawat; kompetensi ialah peraturan presiden RI',
      'Standar hanya berlaku untuk dokter spesialis; kompetensi milik mahasiswa kedokteran',
      'Standar berarti ijazah diploma akademik; kompetensi berarti surat keterangan sehat',
      'Keduanya hanya diterapkan pada fasilitas pelayanan tersier rumah sakit tipe A',
    ],
    correct: 0,
  },
  602: {
    options: [
      'Standar V — Evaluasi capaian luaran kesehatan',
      'Standar I — Pengkajian data awal pasien baru',
      'Standar II — Penetapan diagnosis keperawatan',
      'Standar IV — Pelaksanaan tindakan mandiri',
      'Standar III — Perencanaan intervensi keperawatan',
    ],
    correct: 0,
  },
  603: {
    options: [
      'Praktik berdasarkan Etik, Legal, dan Peka Budaya',
      'Kepemimpinan dan Manajemen Anggaran Rumah Sakit',
      'Pengembangan Kualitas Infrastruktur Gedung Klinik',
      'Pendidikan dan Penelitian Laboratorium Dasar',
      'Promosi Komersial Layanan Kesehatan Swasta',
    ],
    correct: 0,
  },
  611: {
    options: [
      'Tugas, wewenang asuhan, pelimpahan wewenang, & keadaan tertentu',
      'Tata cara penetapan tarif BPJS Kesehatan sektor layanan pariwisata',
      'Kurikulum mata kuliah umum Pancasila pada fakultas teknik vokasi',
      'Standar konstruksi bangunan gedung puskesmas rawat inap pesisir',
      'Pembatasan penggunaan stetoskop diagnostik khusus dokter spesialis',
    ],
    correct: 0,
  },

  // ── TM 9 (15 soal) ──
  901: {
    options: [
      'Etika: kajian sistematis benar-salah & prinsip profesi; Moral: kebiasaan norma perilaku baik-buruk',
      'Etika berlaku secara pribadi tanpa standar tertulis; Moral ditetapkan resmi oleh undang-undang negara',
      'Etika hanya mengatur tata krama berpakaian dinas; Moral hanya menyangkut urusan peribadatan pribadi',
      'Etika dan Moral keduanya identik sepenuhnya dengan peraturan pidana tanpa melibatkan nilai hati nurani',
      'Moral adalah teori ilmiah di kampus; Etika adalah tradisi turun-temurun yang tidak berubah zaman',
    ],
    correct: 0,
  },
  902: {
    options: [
      'Altruisme dan Social Justice',
      'Paternalisme dan Otoritarian',
      'Individualisme dan Netralitas',
      'Kompetisi dan Komersialisasi',
      'Konformitas dan Eksklusivitas',
    ],
    correct: 0,
  },
  905: {
    options: [
      'Fidelity (menepati janji)',
      'Nonmaleficence (cegah luka)',
      'Justice (keadilan layanan)',
      'Confidentiality (rahasia)',
      'Autonomy (hak memilih pasien)',
    ],
    correct: 0,
  },
  906: {
    options: [
      'Confidentiality (kerahasiaan data klinis)',
      'Beneficence (promosi perilaku cuci tangan)',
      'Fidelity (kesetiaan pada jadwal kontrol)',
      'Justice (keadilan akses ruang gawat darurat)',
      'Veracity (kejujuran penulisan resep medis)',
    ],
    correct: 0,
  },
  909: {
    options: [
      'Langgar Confidentiality, martabat pasien, Nonmaleficence, & rusaknya kepercayaan publik',
      'Menyalahi batas pelimpahan wewenang delegatif dokter pada pemasangan alat kateter urin',
      'Melanggar Justice pembagian waktu jaga akibat merekam konten ketika pasien masih dirawat',
      'Bertentangan dengan prinsip Fidelity semata karena tanpa persetujuan kepala ruang inap',
      'Melanggar prinsip Veracity karena dokumentasi klinis seharusnya hanya dicatat di CPPT',
    ],
    correct: 0,
  },
  910: {
    options: [
      'Dilarang rekam/foto pasien tanpa informed consent tertulis & izin resmi institusi',
      'Boleh mengambil foto prosedur klinis selama pasien dalam anestesi umum tak sadar',
      'Boleh untuk portofolio mahasiswa selama sudah ada izin lisan dari perawat senior',
      'Boleh diunggah ke akun edukasi pribadi selama wajah pasien ditutup stiker pengenal',
      'Sesuai etika profesi apabila unggahan video dibatasi pada grup tertutup staf unit',
    ],
    correct: 0,
  },
  912: {
    options: [
      'Rumuskan opsi tindakan & analisis dampak etis-legal berdasarkan bioetik',
      'Mengundi pilihan secara acak supaya perawat tidak menanggung rasa bersalah',
      'Langsung abaikan aturan hukum demi mengikuti pendapat pihak paling vokal',
      'Menghapus catatan keperawatan agar dilema etik tidak terekam dalam RME',
      'Menunda keputusan sampai pergantian shift lalu menyerahkan tanpa laporan',
    ],
    correct: 0,
  },
  914: {
    options: [
      'Justice (keadilan triase klinis)',
      'Conscientious objection pribadi',
      'Confidentiality data rekam medis',
      'Nepotisme relasi sosial perawat',
      'Fidelity janji pada kenalan lama',
    ],
    correct: 0,
  },
  922: {
    options: [
      'Perawat & Praktik (jaga mutu, kompetensi, & batas wewenang)',
      'Perawat & Klien (hormati otonomi keputusan serta nilai budaya)',
      'Perawat & Masyarakat (berperan aktif pemberdayaan warga lokal)',
      'Perawat & Sejawat (pelihara hubungan kerja & saling ingatkan)',
      'Perawat & Profesi (berpartisipasi aktif riset serta regulasi)',
    ],
    correct: 0,
  },
  926: {
    options: [
      '(3) Kumpul fakta & rumuskan opsi; (4) Analisis pro-kontra berdasar bioetik & hukum',
      '(3) Tunggu pasien pulang paksa sendiri; (4) Tulis evaluasi tanpa diskusi tim',
      '(3) Langsung vonis keluarga bersalah; (4) Unggah kronologi ke media sosial publik',
      '(3) Pindahkan pasien tanpa persetujuan; (4) Hapus catatan pengkajian awal RME',
      '(3) Pilih opsi paling menguntungkan staf; (4) Sembunyikan hasil dari kepala unit',
    ],
    correct: 0,
  },

  // ── TM 10 (15 soal) ──
  1001: {
    options: [
      'STR berlaku seumur hidup; SIPP diperpanjang berkala dengan pemenuhan SKP',
      'STR dihapuskan seluruhnya sehingga perawat cukup memakai ijazah profesi',
      'SIPP berlaku seumur hidup tanpa evaluasi, sedangkan STR diperpanjang 5 tahun',
      'STR dan SIPP keduanya diperpanjang otomatis tiap 3 tahun tanpa syarat SKP',
      'SIPP hanya diwajibkan untuk praktik mandiri, tidak berlaku bagi staf RS',
    ],
    correct: 0,
  },
  1002: {
    options: [
      'Belum sah berpraktik klinis di faskes tersebut sampai SIPP resmi terbit',
      'Sudah sah melakukan tindakan mandiri penuh sepanjang STR aktif tersedia',
      'Berwenang memberi asuhan langsung di bawah supervisi selama dua tahun awal',
      'Diperbolehkan membuka klinik perawatan luka mandiri tanpa tindakan invasif',
      'Otomatis menerima izin operasional sementara satu tahun dari perguruan tinggi',
    ],
    correct: 0,
  },
  1003: {
    options: [
      'Delegatif alihkan tanggung jawab teknis ke penerima; Mandat tetap di bawah supervisi',
      'Delegatif hanya lisan saat gawat darurat; Mandat selalu tertulis untuk tugas bangsal',
      'Mandat alihkan tanggung jawab hukum penuh; Delegatif tetap menjadi tanggung jawab dokter',
      'Mandat mencakup penetapan diagnosis medis; Delegatif hanya observasi tanda vital rutin',
      'Delegatif berlaku untuk semua tenaga tanpa syarat; Mandat wajib sertifikasi spesialis',
    ],
    correct: 0,
  },
  1004: {
    options: [
      'Segera beri pertolongan life-saving sesuai standar & koordinasi rujukan',
      'Tunda seluruh tindakan pertolongan sampai mandat tertulis dokter diterima',
      'Minta keluarga tanda tangan pembebasan tuntutan dahulu sebelum membebaskan napas',
      'Cukup observasi tanda vital tanpa obat darurat sampai ambulans rujukan datang',
      'Serahkan keputusan pemberian obat emergensi ke kepala puskesmas non-medis',
    ],
    correct: 0,
  },
  1006: {
    options: [
      'Duty, Dereliction, Direct causation, Damage',
      'Diagnosis, Documentation, Delegation, Delay',
      'Duty, Disclosure, Decision, dan Defense',
      'Dignity, Devotion, Diligence, dan Discharge',
      'Default, Deviation, Delay, dan Dispute hukum',
    ],
    correct: 0,
  },
  1007: {
    options: [
      'Bukti hukum otentik pemantauan, intervensi, & evaluasi sesuai standar',
      'Menggantikan kewajiban informed consent tertulis seluruh tindakan invasif medis',
      'Otomatis membebaskan perawat dari evaluasi disiplin bila terjadi cedera pasien',
      'Hanya dipakai oleh bagian keuangan guna menghitung tagihan klaim asuransi RS',
      'Dapat diubah mundur waktunya setelah sengketa muncul untuk melengkapi kronologi',
    ],
    correct: 0,
  },
  1008: {
    options: [
      'Majelis Disiplin Profesi (MDP)',
      'Dewan Pengawas Kesehatan Daerah',
      'Komite Keperawatan Internal RS',
      'Pengadilan Tata Usaha Negara RI',
      'Ombudsman Pelayanan Publik RI',
    ],
    correct: 0,
  },
  1009: {
    options: [
      'Utamakan mediasi/musyawarah restoratif sebelum proses litigasi pengadilan',
      'Langsung penahanan paksa di kantor polisi tanpa pemeriksaan ahli maupun dialog',
      'Penghapusan seluruh data rekam medis pasien agar kesalahan tidak mudah terlacak',
      'Pemblokiran akses layanan ruang gawat darurat rumah sakit oleh pihak pelapor',
      'Penyelesaian sengketa lewat pemungutan suara terbuka di media sosial publik',
    ],
    correct: 0,
  },
  1010: {
    options: [
      'Vicarious Liability korporasi',
      'Universal Caring Leininger',
      'Conscientious Objection klinik',
      'Therapeutic Privilege dokter',
      'Disenfranchised Grief keluarga',
    ],
    correct: 0,
  },
  1017: {
    options: [
      'Walau STR seumur hidup, perpanjang SIPP tiap 5 tahun wajib penuhi SKP',
      'Karena STR seumur hidup hanya berlaku selama tiga bulan pertama sesudah lulus UKOM',
      'Karena perawat yang kurang SKP dalam seminggu langsung dijatuhi sanksi pidana berat',
      'Karena jumlah SKP hanya menentukan urutan pembagian jadwal jaga malam ruang inap',
      'Karena SIPP sudah dihapus seluruhnya sehingga perawat cukup menyerahkan ijazah',
    ],
    correct: 0,
  },
  1021: {
    options: [
      'Pasien itu sendiri (kompeten), walau keluarga/pasangan mendampingi di ruangan',
      'Tetangga sebelah rumah pasien yang kebetulan mengantar memakai mobil pribadinya',
      'Kepala ruangan rawat inap yang bertindak mewakili pihak manajemen rumah sakit',
      'Paman jauh pasien tanpa perlu meminta persetujuan langsung dari pasien sadar',
      'Petugas keamanan rumah sakit sebagai saksi tunggal tanpa tanda tangan pasien',
    ],
    correct: 0,
  },
  1024: {
    options: [
      'Tarik satu garis lurus, tulis data benar, tanggal, jam, & paraf',
      'Hapus angka keliru memakai penghapus tinta lalu minta paraf kepala ruang',
      'Tutup angka keliru dengan cairan koreksi putih rapi lalu timpa tulisan baru',
      'Ganti seluruh lembar kertas observasi dengan formulir kosong dan salin ulang',
      'Biarkan angka salah pada lembar asli lalu catat revisi di buku saku pribadi',
    ],
    correct: 0,
  },
  1025: {
    options: [
      'Periksa ada-tidaknya langgar standar profesi & beri rekomendasi lanjut tidaknya pidana',
      'Mengaudit laporan keuangan tahunan RS serta mencabut izin operasional fasilitas',
      'Menjatuhkan langsung putusan pidana penjara dan ganti rugi tanpa sidang negeri',
      'Menyusun tarif layanan keperawatan nasional dan skema klaim jaminan kesehatan',
      'Mewakili tenaga kesehatan sebagai pengacara pembela di sidang gugatan perdata',
    ],
    correct: 0,
  },
  1028: {
    options: [
      'Punya STR & SIPP mandiri, pasang papan nama, penuhi standar fasilitas & asuhan',
      'Berwenang menetapkan diagnosis medis primer dan meresepkan obat keras mandiri',
      'Cukup mengantongi STR seumur hidup tanpa perlu mengurus SIPP tempat mandiri',
      'Boleh menangani kegawatdaruratan bedah minor di rumah tanpa jejaring rujukan RS',
      'Dibebaskan dari pencatatan rekam keperawatan selama hanya melayani rawat luka',
    ],
    correct: 0,
  },

  // ── TM 11 (13 soal) ──
  1101: {
    options: [
      'Melindungi hak, suara, keselamatan, & memberdayakan pilihan otonom pasien',
      'Menggantikan peran dokter menentukan jenis resep antibiotik dan pembedahan',
      'Memutuskan sepihak terapi medis pasien karena keluarga dianggap awam kesehatan',
      'Mengurus penyelesaian sengketa pembiayaan asuransi swasta secara penuh di kasir',
      'Menjalankan seluruh instruksi keluarga meski bertentangan dengan kehendak pasien',
    ],
    correct: 0,
  },
  1103: {
    options: [
      'Melaporkan alat tidak steril atau rasio tak aman lewat alur keselamatan pasien',
      'Menjelaskan perbandingan dua pilihan diet natrium kepada pasien hipertensi poli',
      'Menghadiri rapat dengar pendapat DPR membahas rancangan regulasi JKN nasional',
      'Mendampingi keluarga mengisi berkas rujukan berjenjang ke rumah sakit tersier',
      'Mengoordinasikan jadwal pelatihan komunikasi terapeutik staf keperawatan baru',
    ],
    correct: 0,
  },
  1104: {
    options: [
      'Advokasi kebijakan (pengaruhi regulasi)',
      'Advokasi langsung (pendampingan pasien)',
      'Advokasi edukatif (penyuluhan komunitas)',
      'Advokasi etis internal (insiden bangsal)',
      'Advokasi logistik (manajemen sarana RS)',
    ],
    correct: 0,
  },
  1105: {
    options: [
      'Strategi 02 (mutu), 04 (berpusat pasien), & 05 (kolaborasi)',
      'Strategi 01 (legislatif) & Strategi 03 (audit klaim asuransi)',
      'Strategi 06 (batasi pasien kronis) & 07 (kurangi jam poli)',
      'Strategi 01 (kampanye medsos) & 07 (sanksi disiplin individu)',
      'Strategi 03 (pendaftaran mandiri) & 06 (sentralisasi resep)',
    ],
    correct: 0,
  },
  1106: {
    options: [
      'Beri info objektif, lengkap, & jelas agar pasien memilih sesuai nilainya',
      'Saring informasi efek samping berat agar pasien tenang menyetujui tindakan',
      'Arahkan pasien memilih opsi paling murah agar beban biaya keluarga turun',
      'Utamakan kesepakatan keluarga inti meski pasien sadar memilih berbeda',
      'Serahkan seluruh penjelasan klinis ke dokter agar perawat bersikap pasif',
    ],
    correct: 0,
  },
  1108: {
    options: [
      'Tegas, tekun, moral courage, & akuntabilitas etis profesi',
      'Hindari konfrontasi dengan menunda pelaporan ke akhir bulan',
      'Patuhi senioritas mutlak demi menjaga harmoni antarstaf RS',
      'Berdebat agresif di depan pasien agar otoritas tampak kuat',
      'Fleksibel mengikuti kemauan atasan agar berkas cepat beres',
    ],
    correct: 0,
  },
  1109: {
    options: [
      '04 — Organisasi (kebijakan keselamatan RS)',
      '01 — Individu (hak perawatan satu pasien)',
      '02 — Keluarga (keputusan terapi keluarga)',
      '03 — Komunitas (akses warga desa setempat)',
      '05 — Profesi & Masyarakat tingkat nasional',
    ],
    correct: 0,
  },
  1110: {
    options: [
      'Advokasi berdayakan otonomi pasien; paternalisme merampas hak pilih',
      'Paternalisme hanya di Puskesmas; advokasi khusus di ruang intensif',
      'Advokasi melarang dokter memberikan saran terapi apa pun pada pasien',
      'Advokasi berarti perawat mengambil alih hak hukum seluruh aset pasien',
      'Keduanya identik karena sama-sama bertujuan meringankan tugas jaga',
    ],
    correct: 0,
  },
  1116: {
    options: [
      'Komunitas (03) & Profesi-Masyarakat (05)',
      'Individu (01) dan Keluarga inti (02)',
      'Organisasi internal rumah sakit (04)',
      'Individu (01) serta Organisasi unit (04)',
      'Pelayanan kuratif spesialistik RS Tipe A',
    ],
    correct: 0,
  },

  // ── TM 12 (6 soal) ──
  1201: {
    options: [
      'RS lalai belum miliki SOP DNR; perawat tak boleh hentikan CPR hanya berdasar lisan',
      'Pasien gagal ginjal terminal beserta keluarga tidak berhak menolak resusitasi ICU',
      'Perawat dibenarkan menghentikan CPR sepihak berdasarkan permintaan lisan keluarga',
      'Tanggung jawab penuh di dokter karena perawat wajib menuruti permintaan lisan',
      'SOP DNR tertulis tidak diperlukan RS karena lisan keluarga setara rekam medis',
    ],
    correct: 0,
  },
  1202: {
    options: [
      'Tahan emosi pribadi, pastikan keamanan/CPR sambil koordinasi DPJP & family conference',
      'Langsung hentikan seluruh bantuan hidup di tempat tidur berdasarkan persetujuan lisan',
      'Pindahkan pasien keluar ICU ke bangsal biasa tanpa mengonfirmasi instruksi tertulis',
      'Minta keluarga menyusun surat DNR tulisan tangan sendiri tanpa melibatkan DPJP',
      'Abaikan keberatan keluarga serta melarang mereka masuk menjenguk selama 48 jam',
    ],
    correct: 0,
  },
  1207: {
    options: [
      'Kelalaian (negligence) penuhi 4D: Duty, gagal 7 Benar, Direct Causation, Damage',
      'Tanggung jawab mutlak instalasi farmasi sehingga perawat bebas dari verifikasi ulang',
      'Bukan kelalaian hukum karena kesalahan pembacaan dosis terjadi tanpa kesengajaan',
      'Kesalahan administratif ringan yang cukup diselesaikan lewat teguran lisan kepala',
      'Risiko medis tak terhindarkan yang masuk kategori komplikasi wajar asam traneksamat',
    ],
    correct: 0,
  },
  1209: {
    options: [
      'Telaah Majelis Disiplin Profesi sebelum pidana, utamakan mediasi, & audit mutu RS',
      'Langsung memenjarakan perawat Rina tanpa pemeriksaan ahli maupun penelusuran RS',
      'Menutup paksa seluruh operasional rumah sakit selama satu tahun tanpa investigasi',
      'Meminta perawat membayar damai diam-diam tanpa melibatkan manajemen atau Dinkes',
      'Mengabaikan panggilan resmi Dinas Kesehatan karena rumah sakit menolak diaudit',
    ],
    correct: 0,
  },
  1210: {
    options: [
      'Langgar ganda Etik & Hukum: Kode Etik, Confidentiality, privasi UU Kes, & ITE',
      'Hanya merupakan pelanggaran etika berpakaian ringan tanpa konsekuensi hukum',
      'Tidak melanggar etik apabila unggahan video tersebut mendapat jutaan tanda suka',
      'Hanya merupakan pelanggaran hak cipta lagu latar TikTok oleh pihak rumah sakit',
      'Dibolehkan hukum sepanjang video tersebut dihapus 24 jam sesudah viral publik',
    ],
    correct: 0,
  },
  1229: {
    options: [
      'Hasil mediasi tim-keluarga, informasi tersampaikan, respons pasien, & rencana paliatif',
      'Ringkasan kesepakatan lisan keluarga tanpa mencatat pertanyaan langsung dari pasien',
      'Penilaian subjektif perawat soal ketidaksetujuan atas sikap tertutup pihak keluarga',
      'Hanya instruksi obat antinyeri harian karena diskusi dilema etik tidak masuk CPPT',
      'Pernyataan sepihak bahwa komunikasi prognosis telah dialihkan penuh ke keluarga',
    ],
    correct: 0,
  },

  // ── TM 13 (13 soal) & TM 14 Bagian A Praktik Berduka (2 soal) ──
  1304: {
    options: [
      'Kesiapan Berduka Lebih Mendalam (00285)',
      'Berduka Maladaptif Berkepanjangan (00301)',
      'Risiko Berduka Maladaptif (NANDA 00302)',
      'Ketidakefektifan Koping Individu Kronis',
      'Distres Spiritual Akut Pascakehilangan',
    ],
    correct: 0,
  },
  1307: {
    options: [
      'Anticipatory Grief (berduka antisipatif)',
      'Complicated Bereavement Disorder kronis',
      'Berduka Maladaptif Berkepanjangan (00301)',
      'Disenfranchised Grief (duka tak diakui)',
      'Delayed Grief (reaksi berduka tertunda)',
    ],
    correct: 0,
  },
  1308: {
    options: [
      'Disenfranchised Grief',
      'Anticipatory Grieving',
      'Delayed Chronic Grief',
      'Inhibited Grief State',
      'Adaptive Grief Stages',
    ],
    correct: 0,
  },
  1309: {
    options: [
      'Sulit konsentrasi, bingung, sering lupa, & pikiran terpaku kehilangan',
      'Sesak dada, kelelahan ekstrem, nafsu makan turun, & gangguan tidur',
      'Menarik diri dari komunitas, hindari teman, & tolak kumpul keluarga',
      'Sedih mendalam, marah berkepanjangan, cemas, & rasa bersalah berat',
      'Keraguan terhadap makna hidup serta kehilangan harapan masa depan',
    ],
    correct: 0,
  },
  1317: {
    options: [
      'Bargaining; dengarkan empatik tanpa patahkan harap, dukung spiritual & keluarga',
      'Acceptance; fokuskan asuhan pada persiapan pulang karena pasien sudah ikhlas',
      'Anger; validasi kemarahan lalu tegaskan bahwa kesembuhan total sudah mustahil',
      'Denial; hadapkan pasien langsung pada bukti objektif sisa waktu hidupnya',
      'Depression; berikan ruang isolasi tenang tanpa intervensi hingga sedih reda',
    ],
    correct: 0,
  },
  1328: {
    options: [
      'Akui & validasi kehilangan sebagai duka nyata, beri ruang aman tanpa hakimi',
      'Dorong ibu menerima anggapan bahwa keguguran dini wajar segera dilupakan',
      'Anjurkan pembatasan obrolan kehamilan dengan suami agar sedih tak terpicu',
      'Fokuskan intervensi pada perdarahan fisik semata karena duka cepat pulih',
      'Tegakkan diagnosis depresi berat dan rujuk rawat inap psikiatri segera',
    ],
    correct: 0,
  },
  1411: {
    options: [
      'Dengar aktif empatik, normalisasi sedih, dukung keluarga, & kelompok sebaya',
      'Serahkan seluruh pemulihan emosi pada unggahan media sosial anonim remaja',
      'Katakan jangan lemah dan segera cari teman pengganti besok pagi di kelas',
      'Isolasi remaja dari seluruh teman sekolahnya selama enam bulan penuh',
      'Paksa remaja segera berhenti merasa sedih dalam batas waktu satu hari',
    ],
    correct: 0,
  },
  1426: {
    options: [
      'Fasilitasi dukungan duka kelompok, luruskan rasa bersalah, & pantau risiko',
      'Fokuskan pendampingan hanya ke keluarga almarhum karena teman bukan rentan',
      'Hentikan pembahasan duka di sekolah dan lanjutkan ujian agar teralihkan',
      'Liburkan seluruh kelas beberapa minggu tanpa konseling terarah apa pun',
      'Evaluasi kronologi candaan grup demi mencari siswa yang paling bersalah',
    ],
    correct: 0,
  },

  // ── TM 15 (12 soal) ──
  1501: {
    options: [
      'IPE: belajar lintas profesi bersama; CP: kolaborasi nyata layani pasien',
      'IPE: kerja tim di rumah sakit; CP: perkuliahan teori dasar bersama di kampus',
      'IPE: supervisi satu arah dokter; CP: tugas terpisah profesi di unit berbeda',
      'IPE: sertifikasi spesialis lanjutan; CP: koordinasi klaim pembiayaan RS',
      'IPE: diskusi kasus satu profesi; CP: pelimpahan penuh medis ke perawat',
    ],
    correct: 0,
  },
  1502: {
    options: [
      'Values/Ethics, Roles/Responsibilities, Communication, Teams/Teamwork',
      'Assessment, Nursing Diagnosis, Outcome Identification, Evaluation',
      'Autonomy, Beneficence, Nonmaleficence, Interprofessional Accountability',
      'Leadership, Resource Allocation, Governance, dan Quality Assurance',
      'Primary Prevention, Secondary Screening, Tertiary Care, Rehabilitation',
    ],
    correct: 0,
  },
  1507: {
    options: [
      'Salah dosis, benturan diet-insulin, & lambat deteksi efek samping',
      'Meningkatnya durasi rapat ronde klinis harian antarprofesi ruangan',
      'Bertambahnya variasi edukasi pasien yang mempercepat kemandirian',
      'Penurunan biaya operasional karena tiap profesi fokus tugas minimal',
      'Peningkatan kerapian administrasi akibat catatan terpisah mandiri',
    ],
    correct: 0,
  },
  1516: {
    options: [
      'Sekadar multiprofesional pasif; IPE menuntut diskusi interaktif & keputusan tim',
      'Karena IPE mewajibkan mahasiswa lintas prodi bertukar seragam & ujian klinik',
      'Karena mahasiswa keperawatan dilarang duduk di ruang sama dengan kedokteran',
      'Karena IPE baru boleh dilaksanakan setelah bekerja minimal sepuluh tahun',
      'Karena kuliah aula terlalu hemat biaya untuk dihitung sebagai kegiatan IPE',
    ],
    correct: 0,
  },
  1517: {
    options: [
      'Siloed care; atasi dengan IPC lewat ronde bersama, SBAR, & CPPT terpadu',
      'Kolaborasi lanjut; atasi dengan melarang pasien bertanya banyak profesi',
      'Otonomi mutlak; atasi dengan memisahkan gedung kerja tiap profesi jauh',
      'Delegasi medis; atasi dengan menyerahkan diet dan dosis obat ke kasir RS',
      'Praktik mandiri; atasi dengan menghapus lembar catatan perkembangan RS',
    ],
    correct: 0,
  },
  1523: {
    options: [
      'Pasien dan keluarganya sebagai pusat nilai, budaya, & preferensi terapi',
      'Kepala bagian teknologi informasi pengelola jaringan komputer rumah sakit',
      'Perusahaan asuransi swasta yang tidak melihat kondisi klinis langsung',
      'Ketua komite medik tunggal tanpa perlu menanyakan preferensi keluarga',
      'Pemasok alat kesehatan yang menawarkan produk baru ke logistik RS',
    ],
    correct: 0,
  },
};

/**
 * Komposisi 100 Soal UAS KDK (mencakup 100% 7 Materi Kisi-Kisi UAS):
 *   - TM 4  (Pelayanan Keperawatan Sistem Yankes)           : 12 soal
 *   - TM 5  (Keperawatan sebagai Profesi)                   :  8 soal
 *   - TM 6  (Kompetensi Esensial & Standar Praktik)         :  4 soal
 *   - TM 9  (Konsep Moral, Etika, Ethics of Care, Kode Etik): 15 soal
 *   - TM 10 (Aspek Legal, UU 17/2023, Pelimpahan, 4D, MDP)  : 15 soal
 *   - TM 11 (Advokasi Keperawatan & Advokat Efektif)        : 13 soal
 *   - TM 12 (LKM 3 Dilema Etis-Legal & Keselamatan)         :  6 soal
 *   - TM 13 (Kehilangan & Berduka / Loss & Grief)           : 13 soal
 *   - TM 14 (LKM 4 Bagian A — Praktik Asuhan Berduka)       :  2 soal
 *   - TM 15 (Konsep IPE–IPC & Kolaborasi Interprofesional)  : 12 soal
 * Total = 12 + 8 + 4 + 15 + 15 + 13 + 6 + 13 + 2 + 12 = 100 soal ([20,20,20,20,20] A–E).
 */
const UAS_100_SOURCE_IDS = [
  // TM 4 (12)
  401, 402, 403, 404, 405, 406, 408, 409, 410, 413, 416, 419,
  // TM 5 (8) — termasuk 9 Kompetensi Esensial TM 5 (#531)
  501, 502, 503, 504, 505, 510, 514, 531,
  // TM 6 (4)
  601, 602, 603, 611,
  // TM 9 (15) — mencakup 6 Langkah ANA 2020 urut slide (#931) & Ethics of Care
  901, 902, 903, 904, 905, 906, 907, 908, 909, 910, 912, 914, 921, 922, 931,
  // TM 10 (15) — mencakup legalitas material/formal (#1031), kredensialing/SPKK (#1032),
  // keterbatasan tertentu (#1035), darurat 4 tujuan & rujuk (#1037), incident report (#1039),
  // sengketa perdata right-based vs interest-based (#1040), & 4 jenis sanksi (#1041)
  1001, 1002, 1003, 1005, 1006, 1007, 1008, 1028, 1031, 1032, 1035, 1037, 1039, 1040, 1041,
  // TM 11 (13) — mencakup moral distress (#1131), moral resilience (#1132), prinsip etik advokasi (#1133), & komunikasi advokasi (#1134)
  1101, 1102, 1103, 1105, 1106, 1107, 1108, 1109, 1110, 1131, 1132, 1133, 1134,
  // TM 12 (6) — LKM 3 etis-legal
  1201, 1202, 1207, 1209, 1210, 1229,
  // TM 13 (13) — mencakup abbreviated grief (#1332), 8 faktor berduka (#1333), & studi kasus slide 11 (#1334)
  1301, 1302, 1303, 1304, 1305, 1306, 1307, 1308, 1309, 1317, 1332, 1333, 1334,
  // TM 14A (2) — LKM 4 Praktik Asuhan Berduka
  1411, 1426,
  // TM 15 (12) — mencakup Green & Johnson (#1531), IPEC v3 2023 (#1532), Call-out & Check-back (#1533),
  // 4 strategi IPE-C (#1534), Ronde di Sisi Tempat Tidur (#1535), & peran 6 profesi (#1536)
  1501, 1503, 1505, 1506, 1507, 1524, 1531, 1532, 1533, 1534, 1535, 1536,
];

const SOAL_BY_ID = Object.values(soalPerTm)
  .flat()
  .reduce((acc, q) => {
    if (q && q.id != null) acc[q.id] = q;
    return acc;
  }, {});

const RAW_KDK_UAS_100 = UAS_100_SOURCE_IDS.map((id) => {
  const base = SOAL_BY_ID[id];
  if (!base) throw new Error(`UAS 100 source question #${id} not found in soalPerTm`);
  const over = UAS_100_BALANCED_OVERRIDES[id];
  return over ? { ...base, ...over } : base;
});

export const kdkUas100 = RAW_KDK_UAS_100.map((q, idx) =>
  placeCorrectAtSlot(q, idx % 5, idx + 1)
);

export const kdkKisiTambahan35 = RAW_KDK_KISI_TAMBAHAN_35.map((q, idx) =>
  placeCorrectAtSlot(q, idx % 5, idx + 1)
);

export const KDK_UAS_TOTAL = kdkUas100.length + kdkUas50Hots.length + kdkKisiTambahan35.length;
