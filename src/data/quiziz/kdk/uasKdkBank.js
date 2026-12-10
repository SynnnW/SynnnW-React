// src/data/quiziz/kdk/uasKdkBank.js
// Bank Soal UAS Konsep Dasar Keperawatan (KDK · KKA1101):
//   1. kdkUas100    — 100 Soal UAS KDK (Cakupan penuh TM 9–15 + integrasi CPMK 3, 4, & 5 + Soal Bergambar Slide)
//   2. kdkUas50Hots — 50 Soal Latihan HOTS (C4–C5 Studi Kasus Klinis, Etis-Legal UU 17/2023, Advokasi, Berduka, Bullying, & IPE-CP)

import { KDK_TM_META } from './manifest.js';
import { soalPerTmUas30 } from './soalPerTm.js';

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
    materiSub: q.materiSub || q.topic || 'Cakupan UAS KDK (TM 9–15)',
  };
}

/**
 * 50 Soal Latihan HOTS C4–C5 UAS KDK (Vignette Klinis, Dilema Etis-Legal, Advokasi, Loss & Grief, Bullying, & IPE-CP)
 * Dirancang khusus dengan panjang opsi A–E yang seimbang dan analisis penalaran tingkat tinggi.
 */
const RAW_KDK_UAS_50_HOTS = [
  // ── TM 9: Prinsip Moral, Etika & Kode Etik (8 soal HOTS: #1–#8) ──
  {
    tm: 9,
    topic: 'Konflik Autonomy vs Nonmaleficence pada Pasien Menolak Restrain',
    text: 'Seorang pasien lansia pasca-kraniotomi dengan kesadaran fluktuatif berulang kali mencoba mencabut selang drainase intrakranialnya. Keluarga menolak pemasangan pengikat pergelangan tangan (restrain) karena merasa tidak tega, padahal tercabutnya drain berisiko memicu perdarahan fatal. Keputusan etis perawat yang paling tepat menyeimbangkan prinsip Nonmaleficence dan penghormatan martabat pasien adalah…',
    options: [
      'Mengedukasi keluarga secara empatik tentang risiko fatal pencabutan drain, mendahulukan alternatif non-restrain dan pendampingan keluarga di sisi tempat tidur, serta hanya memakai restrain pelindung paling minimal sesuai SOP dengan persetujuan tertulis dan evaluasi berkala',
      'Membiarkan tangan pasien bebas tanpa pengawasan sama sekali demi menuruti keinginan keluarga meskipun selang drainase tercabut dan menyebabkan perdarahan otak',
      'Mengikat keempat ekstremitas pasien secara paksa menggunakan tali kain secara diam-diam saat keluarga sedang keluar kamar mencari makan malam',
      'Memaksa keluarga menandatangani surat pulang paksa malam itu juga karena dianggap menghalangi prosedur pengamanan ruang intensif',
      'Memberikan obat sedatif hipnotik dosis tinggi secara sepihak tanpa instruksi dokter agar pasien tertidur sepanjang shift perawatan',
    ],
    correct: 0,
    explanation: 'Prinsip Nonmaleficence dan Human Dignity menuntut restrain hanya sebagai upaya terakhir (last resort) dengan pembatasan paling minimal (least restrictive), didahului edukasi keluarga, informed consent, dan pemantauan ketat.',
  },
  {
    tm: 9,
    topic: 'Prinsip Justice & Alokasi Tempat Tidur ICU Terbatas',
    text: 'Di ruang IGD, tersisa satu tempat tidur ICU ventilator terakhir. Pada saat bersamaan datang dua pasien gagal napas akut: Pasien A adalah pejabat daerah dengan gagal multiorgan terminal stadium akhir yang tidak lagi responsif terhadap terapi maksimal, sedangkan Pasien B adalah buruh bangunan dengan syok hipovolemik dan kontusio paru akut yang memiliki peluang reversibilitas tinggi bila segera mendapat dukungan ventilator. Berdasarkan prinsip bioetik Justice dan triase klinis, keputusan tim yang paling etis adalah…',
    options: [
      'Memprioritaskan tempat tidur ICU ventilator bagi Pasien B berdasarkan indikator urgensi medis dan potensi manfaat penyelamatan nyawa objektif tanpa diskriminasi status sosial, sambil tetap memberikan perawatan paliatif intensif yang bermartabat bagi Pasien A',
      'Memberikan tempat tidur ICU kepada Pasien A karena jabatan sosialnya dapat membantu pendanaan pembangunan gedung rumah sakit di masa depan',
      'Membiarkan tempat tidur ICU tersebut tetap kosong tanpa diisi oleh Pasien A maupun Pasien B agar tim tidak dituduh bersikap pilih kasih',
      'Mengadakan lelang biaya kamar secara terbuka kepada kedua keluarga pasien untuk menentukan siapa yang sanggup membayar deposit tertinggi',
      'Memulangkan kedua pasien tersebut ke rumah masing-masing karena ruang ICU tidak memiliki kapasitas untuk menerima dua pasien sekaligus',
    ],
    correct: 0,
    explanation: 'Prinsip Justice dalam alokasi sumber daya kritis (triage) berlandaskan kebutuhan klinis objektif dan peluang manfaat medis (medical utility & urgency), bebas dari bias status sosial-ekonomi.',
  },
  {
    tm: 9,
    topic: 'Diagram Konsentris Nilai ICN — Integrasi 4 Kuadran',
    image: '/assets/kdk/tm09-icn-values.png',
    imageCaption: 'ICN Code of Ethics for Nurses Professional Values — Slide 16 TM 9',
    text: 'Cermati diagram konsentris nilai profesional ICN di atas. Seorang perawat klinis menyadari bahwa protokol pembuangan limbah kemoterapi di ruangannya belum aman bagi staf dan mencemari saluran air sekitar. Ia kemudian menyusun telaah berbasis bukti (Research), mengusulkan revisi kebijakan rumah sakit (Policy), serta memperjuangkan keselamatan pasien dan lingkungan. Tindakan perawat ini secara simultan menghubungkan kuadran…',
    options: [
      'Keempat kuadran ICN sekaligus: melindungi pasien (Patients), menjaga standar praktik aman (Practice), memajukan standar berbasis bukti (Profession), dan menjaga kelestarian lingkungan kesehatan masyarakat (Global Health)',
      'Hanya kuadran administrasi keuangan internal tanpa keterkaitan dengan keselamatan pasien maupun kesehatan lingkungan global',
      'Semata-mata kepentingan pribadi perawat di luar empat lingkaran ranah kerja maupun empat kuadran tanggung jawab ICN',
      'Upaya penghapusan peran perawat dari ranah kebijakan publik (Policy) dan penelitian ilmiah (Research) di rumah sakit',
      'Pelanggaran terhadap kode etik internasional karena perawat mencampuri urusan pengelolaan limbah infeksius fasilitas kesehatan',
    ],
    correct: 0,
    explanation: 'Diagram konsentris ICN menunjukkan bahwa seorang Nurse dapat bergerak lintas ranah (Clinical practice, Policy, Research) dan menyatukan tanggung jawab terhadap Pasien, Praktik, Profesi, serta Kesehatan Global.',
  },
  {
    tm: 9,
    topic: '5 Pokok Kode Etik PPNI — Dilema Loyalitas Sejawat vs Keselamatan Klien',
    image: '/assets/kdk/tm09-kode-etik-ppni.png',
    imageCaption: '5 Pokok Kode Etik Perawat Nasional Indonesia — Slide 17 TM 9',
    text: 'Mengacu pada 5 Pokok Kode Etik PPNI di atas, seorang perawat mendapati rekan seniornya yang juga sahabat dekatnya tercium bau alkohol saat berdinas malam dan hendak melakukan pengenceran obat elektrolit pekat (KCl) untuk pasien anak. Ketika ditegur secara empat mata, senior tersebut menolak digantikan dan meminta perawat tutup mulut demi solidaritas teman. Tindakan perawat yang paling tepat menurut hierarki Kode Etik PPNI adalah…',
    options: [
      'Mengutamakan keselamatan jiwa klien di atas loyalitas semu dengan mengambil alih persiapan obat secara tegas, mencegah senior tersebut melakukan kontak klinis, dan segera melaporkan situasi kepada penyelia/kepala jaga malam untuk pengamanan shift',
      'Menuruti permintaan senior tersebut untuk diam demi menjaga hubungan baik antar-sejawat meskipun nyawa pasien anak terancam aritmia fatal',
      'Merekam kondisi senior tersebut secara diam-diam lalu menyebarkannya ke akun media sosial publik agar viral di masyarakat',
      'Ikut meninggalkan ruang rawat inap bersama senior tersebut sehingga pasien anak tidak mendapatkan terapi cairan sepanjang malam',
      'Menunggu sampai terjadi kesalahan penyuntikan terlebih dahulu baru melaporkan senior tersebut pada rapat bulanan ruangan',
    ],
    correct: 0,
    explanation: 'Dalam Kode Etik PPNI maupun ICN, tanggung jawab utama perawat adalah keselamatan klien; menjaga hubungan sejawat tidak pernah berarti menutup-nutupi kondisi impaired practice yang mengancam nyawa pasien.',
  },
  {
    tm: 9,
    topic: 'Prinsip Veracity & Fidelity pada Kesalahan Administrasi Pemeriksaan',
    text: 'Seorang pasien telah berpuasa selama 10 jam untuk pemeriksaan USG abdomen dan laboratorium profil lipid pagi ini sesuai janji perawat shift malam. Namun saat pagi tiba, perawat menyadari formulir pengantar laboratorium lupa dikirim ke instalasi lab sehingga jadwal pengambilan darah tertunda 2 jam. Sikap perawat yang mencerminkan integritas, Veracity, dan pemulihan Fidelity adalah…',
    options: [
      'Menemui pasien dengan rendah hati, menyampaikan permohonan maaf secara jujur atas keterlambatan pengiriman formulir, segera mengoordinasikan prioritas pengambilan sampel cito ke laboratorium, serta memastikan pasien segera mendapat asupan nutrisi begitu sampel selesai diambil',
      'Berbohong kepada pasien bahwa mesin laboratorium rumah sakit sedang meledak dan rusak parah sehingga pasien harus berpuasa sampai sore hari',
      'Menyuruh pasien makan pagi sekarang juga lalu mengambil sampel darah profil lipid setelah makan tanpa mencatat bahwa pasien sudah tidak puasa',
      'Menyalahkan petugas kebersihan ruangan di hadapan pasien sebagai pihak yang menghilangkan formulir pengantar laboratorium tersebut',
      'Menghindari kamar pasien tersebut sepanjang shift pagi agar tidak ditanya mengenai jadwal pemeriksaan USG dan laboratorium',
    ],
    correct: 0,
    explanation: 'Integritas dan Veracity menuntut pengakuan jujur atas kendala yang terjadi tanpa menyalahkan pihak lain, disertai langkah korektif cepat untuk memenuhi komitmen layanan kepada pasien (Fidelity & Accountability).',
  },
  {
    tm: 9,
    topic: 'Carol Gilligan Ethics of Care vs Etika Keadilan Formal',
    text: 'Seorang ibu tunggal yang merawat anaknya di ruang rawat anak tampak menangis dan terlambat 15 menit kembali ke ruangan saat jam pergantian penunggu karena harus mengantar anak bungsunya ke penitipan tetangga. Aturan tata tertib keamanan RS menyatakan bahwa penunggu yang terlambat dilarang masuk sampai jam besuk sore. Pendekatan perawat yang memadukan kepatuhan tata tertib dengan Ethics of Care (Carol Gilligan) adalah…',
    options: [
      'Mendengarkan konteks kesulitan ibu tersebut dengan empati, memfasilitasi koordinasi izin khusus dengan petugas keamanan agar anak yang sakit tidak mengalami kecemasan perpisahan akut, sambil membantu ibu menyusun jadwal dukungan keluarga selama perawatan',
      'Menutup pintu bangsal di depan wajah ibu tersebut secara kaku tanpa mendengarkan alasannya karena aturan tertulis harus ditegakkan tanpa pengecualian sedikit pun',
      'Menghapus seluruh peraturan jam besuk rumah sakit sehingga ratusan pengunjung bebas keluar-masuk ruang rawat anak kapan saja',
      'Memarahi ibu tersebut di depan anaknya yang sedang sakit karena dianggap tidak becus mengatur waktu rumah tangga',
      'Mengancam akan memulangkan pasien anak secara paksa apabila ibunya terlambat satu menit lagi keesokan harinya',
    ],
    correct: 0,
    explanation: 'Ethics of Care (Carol Gilligan) menekankan kepekaan terhadap konteks relasional, kerentanan unik klien, dan empati manusiawi dalam menerapkan aturan, sehingga aturan tetap melayani kesejahteraan pasien.',
  },
  {
    tm: 9,
    topic: 'Kerahasiaan Medis (Confidentiality) vs Permintaan Pihak Ketiga/Atasan Kerja Pasien',
    text: 'Seorang manajer perusahaan menelepon langsung ke meja jaga perawat ruang penyakit dalam dan meminta perawat menyebutkan diagnosis lengkap serta hasil tes serologi karyawannya yang sedang dirawat inap dengan alasan "perusahaan yang menanggung biaya asuransi tambahan karyawan tersebut". Tindakan perawat yang paling tepat secara etis dan legal adalah…',
    options: [
      'Menolak dengan sopan memberikan informasi diagnosis maupun hasil laboratorium melalui telepon, serta menjelaskan bahwa informasi medis bersifat rahasia dan hanya dapat dibuka dengan persetujuan tertulis resmi dari pasien melalui prosedur rekam medis rumah sakit',
      'Membacakan seluruh hasil laboratorium dan diagnosis medis pasien melalui telepon karena penelepon mengaku sebagai atasan tempat pasien bekerja',
      'Mengirimkan foto lembar catatan perkembangan pasien melalui pesan singkat ke nomor ponsel manajer perusahaan tersebut',
      'Meminta manajer perusahaan tersebut mentransfer sejumlah biaya administrasi ke rekening pribadi perawat sebelum membocorkan diagnosis pasien',
      'Memarahi pasien karena telah membuat manajer perusahaannya menelepon ke ruang rawat inap pada jam kerja',
    ],
    correct: 0,
    explanation: 'Status sebagai atasan kerja atau penjamin biaya tidak memberikan hak akses langsung lewat telepon atas rahasia medis pasien tanpa otorisasi tertulis pasien melalui alur resmi rekam medis RS.',
  },
  {
    tm: 9,
    topic: 'Etika Media Sosial — Anonimitas Semu (Pseudo-Anonymity) Kasus Langka',
    image: '/assets/kdk/tm09-kasus-medsos-1.png',
    imageCaption: 'Kasus Pelanggaran Etik di Media Sosial — Slide TM 9 KDK',
    text: 'Seorang perawat membuat utas cerita di media sosial mengenai pasien kecelakaan tunggal mobil sport merah di jembatan kota X tadi malam pukul 23.00 dengan kondisi klinis spesifik dan status kehamilan yang baru terungkap di IGD, tanpa menyebutkan nama pasien. Mengapa unggahan tersebut tetap melanggar prinsip Confidentiality dan Kode Etik PPNI?',
    options: [
      'Karena detail kronologi waktu, lokasi, dan ciri khusus kejadian yang spesifik memungkinkan publik maupun kerabat mengenali identitas pasien dengan mudah (re-identifikasi/triangulasi identitas), sehingga privasi dan rahasia medis pasien tetap bocor secara nyata',
      'Karena perawat tersebut tidak menyertakan foto mobil sport yang mengalami kecelakaan sebagai bukti pendukung utasnya',
      'Karena selama nama lengkap sesuai KTP tidak ditulis, tidak ada satu pun aturan kode etik yang dilanggar oleh tenaga kesehatan',
      'Karena unggahan tersebut ditulis menggunakan bahasa Indonesia baku dan bukan bahasa pergaulan media sosial',
      'Karena perawat tersebut lupa menandai akun resmi rumah sakit dan dinas perhubungan kota setempat',
    ],
    correct: 0,
    explanation: 'Menghilangkan nama pasien tidak otomatis menjamin anonimitas; menyebutkan detail unik (waktu, lokasi, kasus langka) yang memudahkan publik mengenali siapa pasien tersebut tetap merupakan pelanggaran berat Confidentiality.',
  },

  // ── TM 10: Aspek Legal, UU 17/2023 & Hukum (7 soal HOTS: #9–#15) ──
  {
    tm: 10,
    topic: 'Batas Tindakan Life-Saving Gawat Darurat vs Kondisi Non-Darurat (UU 17/2023)',
    text: 'Di sebuah Puskesmas pedalaman yang sedang tidak memiliki dokter di tempat pada malam hari, datang seorang pasien dengan syok anafilaktik berat pasca-sengatan lebah (stridor laring, TD 70/40 mmHg, akral dingin) serta seorang pasien lain yang meminta eksisi lipoma jinak kecil di punggung yang sudah ada sejak 3 tahun lalu. Berdasarkan ketentuan kewenangan keadaan darurat dalam UU No. 17 Tahun 2023, keputusan legal perawat yang paling tepat adalah…',
    options: [
      'Segera melakukan tindakan penyelamatan nyawa (life-saving) sesuai protokol anafilaktik dan oksigenasi pada pasien pertama lalu merujuk/melapor, namun menolak melakukan eksisi lipoma jinak pada pasien kedua karena bukan kondisi gawat darurat dan menjadwalkannya saat dokter bertugas',
      'Melakukan tindakan penyelamatan syok anafilaktik sekaligus langsung mengoperasi lipoma jinak pasien kedua karena sedang tidak ada dokter di Puskesmas',
      'Menolak menolong kedua pasien tersebut karena perawat dilarang menyentuh pasien syok anafilaktik apabila dokter tidak berada di ruangan',
      'Mendahulukan operasi lipoma jinak karena prosedurnya lebih mudah, baru kemudian memeriksa pasien yang mengalami syok anafilaktik',
      'Menyuruh keluarga pasien syok anafilaktik mencari surat persetujuan tertulis dari dinas kesehatan kabupaten terlebih dahulu sebelum diberikan oksigen',
    ],
    correct: 0,
    explanation: 'Kewenangan khusus keadaan darurat dalam UU No. 17/2023 hanya berlaku strictly untuk tindakan penyelamatan nyawa/mencegah kecacatan (life-saving) saat tenaga medis tidak ada, dan tidak berlaku untuk tindakan elektif non-darurat.',
  },
  {
    tm: 10,
    topic: 'Pelimpahan Wewenang Delegatif vs Mandat — Analisis Tanggung Gugat',
    text: 'Seorang dokter spesialis anestesi memberikan pelimpahan wewenang tertulis secara mandat kepada perawat ICU untuk melakukan titrasi kecepatan syringe pump norepinefrin sesuai rentang target MAP ≥ 65 mmHg. Namun, perawat salah mengatur kecepatan pompa menjadi tiga kali lipat dari batas maksimal protokol tertulis karena tidak memverifikasi layar pompa, sehingga pasien mengalami krisis hipertensi dan aritmia. Bagaimana analisis pertanggungjawaban hukum atas kejadian tersebut?',
    options: [
      'Meskipun tindakan tersebut merupakan pelimpahan mandat di bawah supervisi dokter, perawat tetap memikul tanggung gugat hukum (accountability) atas kelalaian teknis pelaksanaannya karena menyimpang dari instruksi tertulis dan SOP pengoperasian alat',
      'Seluruh kesalahan teknis penyetelan angka syringe pump 100% menjadi tanggung jawab pribadi dokter anestesi karena statusnya adalah pelimpahan mandat',
      'Tidak ada pihak yang bertanggung jawab secara hukum karena syringe pump adalah perangkat elektronik yang bekerja secara otomatis',
      'Tanggung jawab hukum berada pada apoteker yang menyiapkan ampul norepinefrin di instalasi farmasi rumah sakit',
      'Pasien dianggap bertanggung jawab sendiri karena tekanan darahnya naik melebihi batas target yang diinginkan',
    ],
    correct: 0,
    explanation: 'Dalam pelimpahan mandat, dokter bertanggung jawab atas indikasi dan instruksi medisnya, tetapi perawat pelaksana tetap bertanggung gugat secara hukum apabila melakukan kelalaian teknis yang menyimpang dari instruksi tertulis dan SOP.',
  },
  {
    tm: 10,
    topic: 'Pembuktian 4 Unsur Negligence (4D) dalam Sengketa Pasien Jatuh',
    text: 'Seorang pasien lansia berusia 78 tahun yang mendapat terapi diuretik intravena dan sedatif ringan telah teridentifikasi memiliki skor Risiko Jatuh Tinggi (Morse Fall Scale = 65) saat masuk bangsal. Namun, perawat tidak memasang gelang penanda risiko jatuh, membiarkan pagar tempat tidur terbuka, dan tidak merespons bel panggilan pasien yang ingin ke kamar mandi selama 25 menit, hingga akhirnya pasien turun sendiri, terjatuh, dan mengalami fraktur kolum femoris. Dalam kerangka 4D Negligence, bagaimana terpenuhinya keempat unsur tersebut?',
    options: [
      'Duty: pasien dalam asuhan aktif perawat; Dereliction: gagal menerapkan SOP pencegahan risiko jatuh tinggi; Direct Causation: ketiadaan pengaman dan pengabaian bel membuat pasien turun tanpa bantuan hingga jatuh; Damage: terjadinya fraktur kolum femoris nyata',
      'Unsur 4D tidak terpenuhi karena usia lanjut pasien membuat patah tulang paha pasti terjadi meskipun pasien tetap berbaring diam di atas tempat tidur',
      'Hanya unsur Duty yang terpenuhi sedangkan unsur Damage tidak ada karena fraktur tulang paha dapat diperbaiki melalui operasi ortopedi',
      'Unsur Dereliction tidak terpenuhi karena pemasangan pagar tempat tidur hanya diwajibkan untuk pasien bayi di bawah usia satu tahun',
      'Kejadian tersebut dikategorikan sebagai risiko medis yang tidak dapat diprediksi (unforeseeable risk) sehingga bebas dari unsur kelalaian',
    ],
    correct: 0,
    explanation: 'Kasus ini memenuhi keempat unsur 4D secara lengkap karena risiko sudah teridentifikasi (foreseeable), standar pencegahan jatuh diabaikan (breach/dereliction), dan penyimpangan tersebut berhubungan kausal langsung (direct causation) dengan cedera fraktur (damage).',
  },
  {
    tm: 10,
    topic: 'Alur Pemeriksaan Majelis Disiplin Profesi (MDP) & Mediasi dalam UU No. 17/2023',
    text: 'Keluarga seorang pasien yang mengalami komplikasi infeksi luka operasi merasa tidak puas lalu langsung mendatangi kantor kepolisian untuk melaporkan perawat ruangan dengan tuduhan tindak pidana kelalaian berat, tanpa pernah berdialog dengan pihak rumah sakit. Mengacu pada ketentuan penyelesaian sengketa dalam UU No. 17 Tahun 2023 tentang Kesehatan, bagaimana mekanisme hukum yang tepat seharusnya berjalan?',
    options: [
      'Penyidikan pidana tidak dapat langsung dijalankan tanpa terlebih dahulu meminta rekomendasi hasil pemeriksaan Majelis Disiplin Profesi (MDP) terkait ada tidaknya pelanggaran standar profesi/pelayanan, serta sengketa kerugian wajib mengutamakan jalur penyelesaian alternatif/mediasi',
      'Pihak kepolisian wajib langsung menahan perawat di sel tahanan pada hari laporan masuk tanpa perlu memeriksa rekam medis maupun meminta rekomendasi lembaga profesi mana pun',
      'Rumah sakit berhak menuntut balik keluarga pasien ke pengadilan pidana karena telah berani mempertanyakan kondisi infeksi luka operasi',
      'Majelis Disiplin Profesi hanya berwenang memeriksa petugas administrasi keuangan dan tidak memiliki wewenang menilai standar praktik keperawatan',
      'UU No. 17 Tahun 2023 menghapus seluruh bentuk pertanggungjawaban disiplin, perdata, maupun pidana bagi tenaga kesehatan di Indonesia',
    ],
    correct: 0,
    explanation: 'UU No. 17/2023 melindungi ketertiban hukum kesehatan dengan mewajibkan rekomendasi Majelis Disiplin Profesi (MDP) sebagai pintu gerbang penilaian standar profesi sebelum proses pidana, serta mengedepankan mediasi restoratif.',
  },
  {
    tm: 10,
    topic: 'Informed Consent pada Pasien Gawat Darurat Tanpa Keluarga Pendamping',
    text: 'Seorang korban kecelakaan beruntun dibawa oleh warga ke IGD dalam kondisi syok perdarahan intraabdomen berat dan penurunan kesadaran (GCS 7), tanpa kartu identitas dan belum ada satu pun anggota keluarga yang dapat dihubungi. Tim medis dan keperawatan harus segera melakukan tindakan resusitasi invasif dan operasi penyelamatan nyawa dalam hitungan menit. Bagaimana status hukum Informed Consent pada situasi ini?',
    options: [
      'Tindakan penyelamatan nyawa (life-saving) dalam kondisi gawat darurat dapat langsung dilaksanakan tanpa menunggu persetujuan tertulis (dikecualikan/presumed consent demi penyelamatan jiwa), dengan tetap mendokumentasikan indikasi klinis darurat secara lengkap di rekam medis dan memberi penjelasan segera setelah keluarga ditemukan',
      'Tim IGD wajib menunda seluruh tindakan penghentian perdarahan dan operasi sampai keluarga kandung pasien datang menandatangani formulir di IGD meskipun pasien terancam meninggal',
      'Perawat wajib meminta warga asing yang mengantar pasien di jalan raya untuk menandatangani surat tanggung jawab biaya dan persetujuan amputasi sebagai wali sah',
      'Dokter dan perawat tidak boleh menyentuh tubuh pasien sama sekali sebelum ada surat penetapan perwalian dari pengadilan negeri setempat',
      'Formulir persetujuan harus dipalsukan tanda tangannya oleh petugas pendaftaran agar berkas administrasi IGD terlihat lengkap',
    ],
    correct: 0,
    explanation: 'Dalam hukum kesehatan (UU 17/2023), pada kondisi gawat darurat untuk menyelamatkan nyawa/mencegah kecacatan ketika pasien tidak sadar dan keluarga tidak ada, persetujuan tindakan dikecualikan agar pertolongan tidak terlambat.',
  },
  {
    tm: 10,
    topic: 'Integritas Rekam Medis Elektronik (RME) & Audit Trail Hukum',
    text: 'Setelah terjadi komplikasi extravasasi cairan kemoterapi pada punggung tangan pasien pukul 14.00 WIB, seorang perawat baru menyadari bahwa dirinya belum mendokumentasikan hasil observasi kondisi infus sejak pukul 10.00 WIB. Rekan kerjanya menyarankan agar perawat masuk ke sistem Rekam Medis Elektronik (RME) dan mengubah jam input seolah-olah observasi telah dilakukan rutin setiap jam sejak pagi. Mengapa tindakan manipulasi waktu mundur tanpa tanda late-entry tersebut sangat berbahaya secara hukum?',
    options: [
      'Karena sistem RME mencatat jejak waktu aktual (electronic audit trail) setiap perubahan data; manipulasi waktu mundur yang tidak jujur justru meruntuhkan kredibilitas pembelaan hukum perawat dan dapat dikualifikasikan sebagai pemalsuan dokumen resmi, sehingga pencatatan yang benar adalah menulis "Late Entry" jujur beserta waktu pencatatan aktual',
      'Karena sistem komputer rumah sakit otomatis akan menghapus seluruh data pasien di bangsal apabila ada satu perawat yang mengetik pada sore hari',
      'Karena tindakan manipulasi waktu tersebut sebenarnya sangat dianjurkan oleh tim hukum rumah sakit agar rekam medis terlihat rapi',
      'Karena ekstravasasi cairan kemoterapi tidak perlu dicatat di dalam rekam medis elektronik maupun rekam medis kertas',
      'Karena perawat hanya boleh menulis dokumentasi asuhan keperawatan sebanyak satu kali saja pada hari pasien pulang',
    ],
    correct: 0,
    explanation: 'Jika terjadi keterlambatan dokumentasi, prosedur hukum yang sah adalah menuliskan "Late Entry" (pencatatan susulan) secara jujur dengan mencantumkan jam tindakan terjadi dan jam aktual pencatatan dibuat—bukan memanipulasi seolah-olah ditulis tepat waktu.',
  },
  {
    tm: 10,
    topic: 'Batas Legalitas SIPP & Praktik di Luar Lokasi Izin Fasilitas Kesehatan',
    text: 'Seorang perawat Ners memiliki STR seumur hidup yang sah serta dua SIPP aktif di Rumah Sakit A dan Klinik B. Suatu ketika, pemilik Klinik C (tempat perawat tersebut belum memiliki SIPP) memintanya bekerja rutin tiga kali seminggu menggantikan perawat yang resign selama enam bulan ke depan tanpa mengurus SIPP di Klinik C. Berdasarkan regulasi perizinan praktik UU No. 17 Tahun 2023 & PP No. 28 Tahun 2024, bagaimana status hukum praktik rutin di Klinik C tersebut?',
    options: [
      'Tidak sah secara hukum karena SIPP bersifat spesifik mengikat pada lokasi fasilitas pelayanan kesehatan yang tertera pada izin tersebut, sehingga berpraktik rutin di fasilitas kesehatan tanpa SIPP untuk lokasi itu merupakan pelanggaran administratif/hukum perizinan praktik',
      'Sah sepenuhnya tanpa batas karena siapa pun yang telah memiliki STR seumur hidup bebas berpraktik rutin di ratusan klinik mana pun di seluruh Indonesia tanpa memerlukan SIPP lagi',
      'Sah selama pemilik Klinik C membayarkan honorarium perawat secara tunai tanpa melalui transfer rekening bank',
      'Hanya melanggar aturan apabila perawat tersebut bekerja pada hari Minggu atau hari libur nasional',
      'Dapat dilegalkan cukup dengan menempelkan fotokopi ijazah S.Kep. di dinding ruang tunggu Klinik C',
    ],
    correct: 0,
    explanation: 'Meskipun STR berlaku seumur hidup secara nasional, SIPP diterbitkan spesifik untuk tempat/fasilitas praktik tertentu sesuai kuota dan izin dinas kesehatan/PTSP; praktik rutin tanpa SIPP di lokasi tersebut melanggar ketentuan perizinan.',
  },

  // ── TM 11: Advokasi dalam Keperawatan (7 soal HOTS: #16–#22) ──
  {
    tm: 11,
    topic: 'Infografis 5 Ruang Lingkup Advokasi — Eskalasi dari Individu (01) ke Organisasi (04)',
    image: '/assets/kdk/tm11-ruang-lingkup.png',
    imageCaption: '5 Ruang Lingkup Advokasi Keperawatan — Slide Infografis TM 11 KDK',
    text: 'Perhatikan infografis 5 Ruang Lingkup Advokasi di atas. Seorang perawat ruang anak awalnya mengadvokasi seorang pasien balita (01 Individu) agar mendapatkan pompa infus pediatrik presisi tinggi demi mencegah kelebihan cairan. Namun ia mendapati bahwa seluruh bangsal anak di rumah sakit tersebut hanya memiliki dua unit pompa infus yang berfungsi. Langkah eskalasi advokasi perawat dari lingkup Individu (01) menuju lingkup Organisasi (04) yang paling tepat adalah…',
    options: [
      'Menyusun laporan analisis risiko keselamatan pasien berbasis data insiden dan beban kasus bangsal anak, lalu mengajukannya melalui kepala ruangan dan komite mutu/keperawatan kepada manajemen RS agar pengadaan dan pemeliharaan pompa infus pediatrik diprioritaskan dalam anggaran institusi',
      'Meminta orang tua dari setiap pasien balita membeli sendiri mesin pompa infus medis dari toko alat kesehatan sebelum diizinkan dirawat inap',
      'Mencuri mesin pompa infus dari ruang rawat dewasa pada malam hari tanpa sepengetahuan kepala ruangan dewasa',
      'Menghentikan seluruh pemberian cairan intravena pada pasien anak yang mengalami dehidrasi berat karena jumlah mesin pompa tidak mencukupi',
      'Mengunggah video keluhan fasilitas rumah sakit sambil menampilkan wajah pasien anak ke akun media sosial pribadi',
    ],
    correct: 0,
    explanation: 'Ketika masalah keselamatan seorang pasien (01 Individu) berakar pada keterbatasan sarana struktural di rumah sakit, perawat mengekskalasi advokasinya ke lingkup Organisasi (04) melalui advokasi kebijakan dan mutu berbasis data.',
  },
  {
    tm: 11,
    topic: 'Infografis 3 Bentuk Advokasi — Sinergi Advokasi Langsung, Kebijakan, & Etis',
    image: '/assets/kdk/tm11-bentuk-advokasi.png',
    imageCaption: '3 Bentuk Advokasi Keperawatan — Slide Infografis TM 11 KDK',
    text: 'Mengacu pada infografis 3 Bentuk Advokasi di atas, seorang pasien paliatif dengan gangguan bicara pascastroke dipaksa oleh anak sulungnya untuk menjalani pemasangan akses kemoterapi agresif yang sebelumnya telah ditolak secara tertulis oleh pasien saat masih mampu berbicara jelas. Bagaimana perawat memadukan Advokasi Langsung (01) dan Advokasi Etis (03) dalam situasi tersebut?',
    options: [
      'Membela hak suara pasien secara langsung di hadapan tim dan keluarga dengan menunjukkan dokumen arahan/penolakan sah pasien serta memfasilitasi alat bantu komunikasi non-verbal pasien (Advokasi Langsung), sekaligus mengangkat perlindungan prinsip Autonomy dan Nonmaleficence ke dalam diskusi etik tim (Advokasi Etis)',
      'Langsung memasang jalur kemoterapi agresif sesuai paksaan anak sulung pasien karena pasien sudah tidak dapat berteriak menolak secara verbal',
      'Mengusir anak sulung pasien dengan kekerasan fisik tanpa menjelaskan dokumen rekam medis maupun mengadakan rapat tim',
      'Membiarkan pasien dan keluarganya bertengkar sendiri di dalam kamar tanpa kehadiran perawat maupun dokter penanggung jawab',
      'Menghancurkan dokumen penolakan tindakan yang pernah ditandatangani pasien sebelumnya agar tidak terjadi perdebatan di ruangan',
    ],
    correct: 0,
    explanation: 'Perawat menjalankan Advokasi Langsung (menjadi penyambung lidah/memfasilitasi komunikasi pasien yang kesulitan bicara) sekaligus Advokasi Etis (mengawal prinsip Autonomy atas kehendak sah pasien di hadapan tim dan keluarga).',
  },
  {
    tm: 11,
    topic: 'Infografis 7 Strategi Advokasi — Kolaborasi Interprofesional (05) & Dukungan Sejawat (06)',
    image: '/assets/kdk/tm11-strategi-advokasi.png',
    imageCaption: '7 Strategi Perawat dalam Mengadvokasi Pasien — Slide Infografis TM 11 KDK',
    text: 'Berdasarkan 7 Strategi Advokasi pada gambar di atas, seorang perawat junior merasa tertekan dan takut ketika sarannya untuk menunda pelepasan selang dada (WSD) karena masih ada undulasi dan produksi cairan aktif ditolak secara ketus dalam percakapan singkat. Bagaimana perawat senior menerapkan strategi Dukungan Sejawat (06) dan Kolaborasi Interprofesional (05) untuk memperkuat advokasi tersebut?',
    options: [
      'Memvalidasi ketepatan pengkajian klinis perawat junior, mendampingi perawat junior menyusun data tren produksi WSD secara terstruktur dalam kerangka SBAR, dan bersama-sama melakukan konfirmasi ulang yang profesional kepada dokter spesialis bedah toraks',
      'Menyuruh perawat junior tersebut segera melepas selang WSD meskipun paru pasien berisiko kolaps kembali agar tidak memperpanjang perdebatan',
      'Memarahi perawat junior karena telah berani mengamati fluktuasi cairan pada botol WSD pasien',
      'Mengambil alih telepon lalu meneriaki dokter jaga dengan kata-kata kasar tanpa menyampaikan data klinis objektif sedikit pun',
      'Membiarkan perawat junior menghadapi kebingungannya sendirian karena pasien tersebut bukan tanggung jawab tim perawat senior',
    ],
    correct: 0,
    explanation: 'Strategi Dukungan Sejawat (06) memperkuat moral courage perawat junior melalui bimbingan senior, sedangkan Kolaborasi Interprofesional (05) memastikan argumen advokasi disampaikan secara berbasis bukti dan terstruktur (SBAR).',
  },
  {
    tm: 11,
    topic: 'Advokasi Eksistensial (Sally Gadow) vs Paternalisme Terselubung',
    text: 'Seorang pasien perempuan berusia 42 tahun dengan kanker payudara stadium awal ditawari dua opsi medis yang secara ilmiah memiliki angka harapan hidup setara: mastektomi total atau lumpektomi (bedah konservasi payudara) dilanjutkan radioterapi. Seorang perawat berkata: "Ibu tidak usah pikir panjang, ikuti saja pilihan saya yaitu mastektomi total karena menurut pribadi saya itu paling praktis, Ibu tidak perlu membaca brosur opsi lumpektomi." Mengapa ucapan perawat ini melanggar hakikat advokasi?',
    options: [
      'Karena perawat telah terjebak dalam paternalisme yang mengambil alih keputusan pasien dan menutup akses informasi alternatif, padahal advokasi sejati wajib menyajikan kedua opsi secara utuh agar pasien sendiri yang memilih sesuai nilai hidupnya',
      'Karena lumpektomi dan radioterapi adalah tindakan ilegal yang dilarang dijelaskan kepada pasien kanker payudara di rumah sakit',
      'Karena perawat seharusnya memutuskan pilihan operasi secara diam-diam bersama dokter bedah tanpa memberi tahu pasien sama sekali',
      'Karena ucapan tersebut terlalu sopan dan seharusnya disampaikan dengan nada perintah yang lebih keras agar pasien patuh',
      'Karena pasien kanker payudara stadium awal tidak memiliki kapasitas kognitif untuk memilih jenis tindakan pembedahan',
    ],
    correct: 0,
    explanation: 'Advokasi bukanlah paternalisme ("saya putuskan apa yang terbaik untuk Anda"), melainkan pemberdayaan (empowerment) agar pasien memahami seluruh opsi secara jernih dan menentukan pilihannya sendiri secara otonom.',
  },
  {
    tm: 11,
    topic: 'Advokasi pada Pasien Anak & Kejujuran Sesuai Usia (Assent)',
    text: 'Seorang anak berusia 9 tahun yang dirawat karena leukemia akut akan menjalani tindakan aspirasi sumsum tulang (BMP) dengan anestesi lokal. Orang tua meminta perawat membohongi anak tersebut dengan mengatakan bahwa ia "hanya akan difoto biasa dan tidak akan disuntik sama sekali" agar anak mau masuk ke ruang tindakan. Ditinjau dari prinsip advokasi anak dan hubungan saling percaya, langkah perawat yang paling tepat adalah…',
    options: [
      'Mengedukasi orang tua bahwa kebohongan justru akan menghancurkan rasa percaya anak terhadap orang tua dan perawat pada terapi berikutnya, lalu mempersiapkan anak secara jujur dengan bahasa ramah anak, teknik distraksi/bermain terapeutik, dan manajemen nyeri optimal',
      'Menyetujui kebohongan tersebut lalu menahan tubuh anak secara mendadak oleh empat orang petugas begitu anak masuk ke ruang tindakan',
      'Membatalkan pemeriksaan aspirasi sumsum tulang secara permanen karena anak berusia 9 tahun tidak boleh merasakan nyeri sedikit pun',
      'Menceritakan prosedur penusukan jarum tulang secara mengerikan dan berlebihan agar anak menangis histeris sejak di ruang rawat',
      'Menyuruh orang tua melakukan sendiri tindakan aspirasi sumsum tulang tanpa bantuan tim medis dan keperawatan',
    ],
    correct: 0,
    explanation: 'Mengadvokasi pasien anak mencakup menghormati kebutuhan anak akan kejujuran yang sesuai usianya (pediatric assent & trust), mempersiapkan koping anak lewat bermain terapeutik, dan mengoptimalkan pereda nyeri.',
  },
  {
    tm: 11,
    topic: 'Advokasi Kebijakan (02) — Perlindungan Rasio Staf & Keselamatan Asuhan',
    text: 'Di sebuah unit perawatan intensif neonatus (NICU), lonjakan pasien bayi prematur berventilator menyebabkan satu orang perawat harus memegang 6 bayi kritis sekaligus per shift (jauh melampaui standar aman 1:1 atau 1:2), sehingga waktu respons alarm saturasi mulai terlambat. Bagaimana tim perawat NICU menjalankan Advokasi Kebijakan (02) secara profesional dan efektif?',
    options: [
      'Mendokumentasikan data objektif tingkat ketergantungan pasien, indikator waktu tanggap alarm, dan standar rasio nasional, lalu mengajukan usulan kebijakan realokasi staf terlatih/pengaturan kapasitas aman kepada bidang keperawatan dan direksi demi keselamatan bayi',
      'Meninggalkan seluruh bayi berventilator di ruang NICU secara serentak pada jam tengah malam sebagai bentuk aksi mogok kerja mendadak',
      'Mematikan seluruh bunyi alarm mesin ventilator dan inkubator agar keterlambatan respons perawat tidak terdengar oleh pengunjung',
      'Memaksa orang tua bayi prematur mengoperasikan sendiri mesin ventilator mekanik di dalam ruang NICU',
      'Memalsukan catatan pemantauan tanda vital setiap jam seolah-olah seluruh bayi telah diperiksa tepat waktu tanpa kendala',
    ],
    correct: 0,
    explanation: 'Advokasi kebijakan di tingkat organisasi dilakukan dengan menyajikan bukti kuantitatif/klinis hubungan rasio staf terhadap keselamatan pasien melalui jalur struktural resmi, tanpa pernah menelantarkan pasien yang sedang dirawat.',
  },
  {
    tm: 11,
    topic: 'Moral Courage Perawat saat Menghadapi Tekanan Pemulangan Dini Pasien Belum Stabil',
    text: 'Seorang pasien pasca-perdarahan saluran cerna atas dijadwalkan pulang sore ini karena pertimbangan efisiensi lama hari rawat, namun pada pengkajian pukul 13.00 perawat mendapati pasien kembali mengeluh pusing saat duduk, konjungtiva pucat, nadi meningkat dari 82×/m menjadi 114×/m, dan keluar feses hitam cair (melena) segar 250 mL. Tindakan perawat yang mencerminkan karakteristik Moral Courage dan Advokasi Langsung adalah…',
    options: [
      'Menahan proses pemulangan pasien untuk sementara, memosisikan pasien tirah baring aman, mendokumentasikan temuan perdarahan berulang secara objektif, dan segera menghubungi DPJP dengan komunikasi SBAR untuk mengadvokasi pembatalan rencana pulang serta evaluasi ulang Hb/endoskopi',
      'Tetap memaksa pasien naik ke kursi roda dan keluar dari rumah sakit sore itu juga karena surat izin pulang sudah terlanjur dicetak sejak pagi',
      'Membuang feses melena tersebut tanpa mencatatnya di rekam medis agar jadwal pemulangan pasien tidak berubah',
      'Menyuruh keluarga membawa pasien pulang terlebih dahulu lalu kembali lagi ke IGD apabila pasien sudah pingsan di rumah',
      'Mengubah angka frekuensi nadi di lembar observasi menjadi 80×/menit agar terlihat stabil saat audit rekam medis',
    ],
    correct: 0,
    explanation: 'Perawat adalah garda pengawas terakhir sebelum pasien pulang; ketika muncul tanda ketidakstabilan hemodinamik/perdarahan aktif, moral courage menuntut perawat mengadvokasi penundaan pulang demi keselamatan nyawa pasien.',
  },

  // ── TM 12: LKM 3 Dilema Etis-Legal & Sengketa (8 soal HOTS: #23–#30) ──
  {
    tm: 12,
    topic: 'LKM 3 Kasus 1 (DNR ICU) — Konflik Internal Antar-Anggota Keluarga Pasien Koma',
    text: 'Dalam pengembangan skenario LKM 3 Kasus 1 di ruang ICU, seorang pasien gagal ginjal terminal (58 tahun) jatuh koma tanpa sempat meninggalkan wasiat medis tertulis. Istri sah yang merawat pasien sehari-hari meminta DNR karena tidak tega melihat penderitaan pasien, sedangkan adik kandung pasien yang baru datang dari luar kota menuntut seluruh tindakan resusitasi dilakukan dan mengancam akan menuntut RS jika tidak dilakukan RJP. Bagaimana langkah etis-legal tim keperawatan dan medis menghadapi konflik tersebut?',
    options: [
      'Menjelaskan secara tenang hierarki kedudukan wali sah menurut hukum kesehatan (pasangan sah/keluarga inti terdekat), memfasilitasi konferensi keluarga bersama DPJP dan komite etik RS untuk menyamakan pemahaman medis mengenai kondisi terminal, serta menjaga perawatan standar sampai konsensus/keputusan resmi tertulis ditetapkan sesuai SOP RS',
      'Menghentikan seluruh terapi secara sepihak berdasarkan permintaan lisan salah satu pihak tanpa dokumentasi dan tanpa rapat tim medis',
      'Menyuruh istri dan adik kandung pasien bertengkar di dalam ruang ICU di samping tempat tidur pasien untuk menentukan siapa yang menang',
      'Melakukan tindakan RJP kompresi dada saat pasien masih memiliki denyut nadi normal hanya untuk menyenangkan adik kandung pasien',
      'Melepaskan tanggung jawab dengan memindahkan pasien koma tersebut ke ambulans tanpa tujuan rujukan yang jelas',
    ],
    correct: 0,
    explanation: 'Ketika pasien tidak lagi kompeten dan terjadi perbedaan pendapat di dalam keluarga, tim mengacu pada kedudukan keluarga inti yang sah secara hukum sembari memfasilitasi family conference bersama DPJP dan komite etik berdasarkan SOP tertulis RS.',
  },
  {
    tm: 12,
    topic: 'LKM 3 Kasus 1 (DNR ICU) — Pencabutan/Peninjauan Ulang Status DNR oleh Pasien Sadar',
    text: 'Seorang pasien penyakit paru kronis tahap akhir yang masih sadar penuh telah menandatangani formulir DNR resmi bersama DPJP kemarin pagi. Namun malam ini saat mengalami sesak napas yang memberat, pasien memegang tangan perawat dan berkata dengan jelas: "Sus, saya berubah pikiran, tolong bantu saya sepenuhnya termasuk pasang alat bantu napas kalau napas saya berhenti." Bagaimana status hukum permintaan terbaru pasien tersebut?',
    options: [
      'Keputusan DNR dapat dibatalkan atau dicabut kapan saja oleh pasien yang kompeten; perawat wajib menghormati perubahan kehendak otonom pasien tersebut, segera melapor kepada DPJP untuk memperbarui status resusitasi di rekam medis, dan memberikan pertolongan penuh',
      'Formulir DNR yang sudah ditandatangani kemarin bersifat permanen seumur hidup dan tidak boleh diubah kembali dalam kondisi apa pun',
      'Perawat wajib mengabaikan ucapan pasien dan tetap menolak memberikan bantuan napas karena kertas DNR sudah ditempel di map rekam medis',
      'Perubahan status DNR harus menunggu sidang pengadilan negeri selama empat belas hari kerja terlebih dahulu',
      'Pasien dikenakan sanksi denda administrasi karena telah mengubah keputusannya di tengah jam dinas malam',
    ],
    correct: 0,
    explanation: 'Informed refusal / keputusan DNR bukanlah kontrak mati yang mengikat sepihak: pasien yang kompeten berhak mencabut atau mengubah keputusan DNR-nya kapan saja, dan kehendak terbaru pasien wajib segera ditindaklanjuti.',
  },
  {
    tm: 12,
    topic: 'LKM 3 Kasus 2 (Diagnosis Kanker Stadium IV) — Pertanyaan Langsung Pasien kepada Perawat',
    text: 'Pada LKM 3 Kasus 2, keluarga Ny. 47 tahun (kanker ovarium stadium IV, prognosis 3–6 bulan) telah berpesan agar diagnosis dirahasiakan. Saat perawat sedang merapikan infus, Ny. 47 tahun menatap mata perawat dan bertanya langsung: "Sus, jujur saja pada saya, apakah hasil pemeriksaan kemarin menunjukkan kanker saya sudah menyebar parah dan umur saya tinggal sebentar?" Respons komunikasi perawat yang paling tepat tanpa berbohong namun tetap menjaga kolaborasi tim adalah…',
    options: [
      'Menjawab dengan tenang dan empatik: "Ibu, saya melihat Ibu sangat memikirkan hasil pemeriksaan kemarin. Bisakah Ibu ceritakan apa yang sedang Ibu rasakan dan seberapa jauh hal yang ingin Ibu ketahui saat ini? Saya akan segera memfasilitasi dokter bersama Ibu dan keluarga agar semua hasil dijelaskan secara utuh kepada Ibu."',
      'Berbohong dengan wajah yakin: "Oh tidak Bu, hasil pemeriksaan kemarin bersih 100%, Ibu hanya mengalami masuk angin biasa dan lusa sudah sembuh total."',
      'Menjawab secara kasar dan terburu-buru: "Iya Bu, kanker Ibu sudah stadium empat akhir dan kata dokter umur Ibu paling lama tinggal tiga bulan lagi, keluarga Ibu yang menyuruh saya diam."',
      'Langsung berlari keluar kamar tanpa menjawab sepatah kata pun dan menolak masuk kembali ke kamar pasien tersebut selama sisa shift',
      'Memarahi pasien karena telah menanyakan hasil medis yang sudah dilarang oleh keluarganya untuk dibicarakan',
    ],
    correct: 0,
    explanation: 'Respons tersebut menjaga prinsip Veracity (tidak berbohong), menerapkan tahap penggalian persepsi/kesiapan pasien (Invitation/Perception dalam SPIKES), serta menggerakkan koordinasi tim medis-keluarga untuk penyampaian diagnosis yang bertanggung jawab.',
  },
  {
    tm: 12,
    topic: 'LKM 3 Kasus 2 (Diagnosis Kanker Stadium IV) — Mediasi Budaya Keluarga Kolektif vs Otonomi Pasien',
    text: 'Dalam konteks masyarakat Indonesia yang memiliki budaya kekeluargaan kolektif kuat, keinginan keluarga pada LKM 3 Kasus 2 untuk menyembunyikan diagnosis kanker sebenarnya lahir dari niat kasih sayang melindungi pasien dari guncangan batin. Strategi komunikasi perawat untuk mengubah penolakan keluarga menjadi dukungan kolaboratif bagi pasien adalah…',
    options: [
      'Mengapresiasi niat tulus dan kasih sayang keluarga terlebih dahulu, lalu menjelaskan bahwa pasien sebenarnya sudah merasakan perubahan tubuhnya dan ketidakpastian justru memicu kecemasan terisolasi, sehingga penyampaian bertahap bersama dukungan hangat keluarga adalah cara terbaik menjaga ketenangan pasien',
      'Menuduh keluarga pasien sebagai pihak yang egois dan tidak memiliki kasih sayang terhadap anggota keluarganya sendiri',
      'Mengancam akan melaporkan keluarga pasien ke pihak berwajib karena menghalangi pelaksanaan hak informasi pasien',
      'Membiarkan keluarga berbohong terus-menerus dengan memalsukan kop surat hasil pemeriksaan laboratorium patologi anatomi milik rumah sakit',
      'Melarang keluarga menjenguk pasien selama masa perawatan berlangsung agar keluarga tidak bisa mengatur informasi di ruangan',
    ],
    correct: 0,
    explanation: 'Memvalidasi niat kasih sayang keluarga terlebih dahulu menurunkan sikap defensif keluarga, sehingga keluarga bersedia bekerja sama dengan tim kesehatan dalam menyampaikan informasi secara bertahap dan suportif.',
  },
  {
    tm: 12,
    topic: 'LKM 3 Kasus 3 (Overdosis Asam Tranexamat 10×) — Pencegahan Sistemik Medication Error di Bangsal',
    text: 'Belajar dari tragedi LKM 3 Kasus 3 di mana Perawat Rina menyuntikkan 5.000 mg (10 ampul @500 mg) asam tranexamat akibat tulisan medication chart yang buruk dan kelelahan shift panjang, Komite Keselamatan Pasien RS melakukan Root Cause Analysis (RCA). Rekomendasi perbaikan sistem (system redesign) yang paling efektif mencegah terulangnya insiden serupa adalah…',
    options: [
      'Menetapkan standarisasi penulisan resep yang jelas/elektronik tanpa singkatan ambigu, memberlakukan aturan batas dosis maksimal & pemicu verifikasi ganda (independent double check) apabila satu dosis membutuhkan >2 ampul/vial, serta mengatur batas jam kerja dan beban shift perawat yang aman',
      'Cukup memecat Perawat Rina seorang diri sambil tetap membiarkan format medication chart yang tidak terbaca dan jadwal shift panjang tanpa perubahan sedikit pun',
      'Melarang penggunaan obat asam tranexamat di seluruh rumah sakit meskipun dibutuhkan untuk pasien perdarahan akut',
      'Menghapus seluruh pencatatan pemberian obat agar tidak ada bukti tertulis apabila terjadi kesalahan dosis di kemudian hari',
      'Melempar tanggung jawab penghitungan jumlah ampul obat kepada pasien dan keluarganya sebelum penyuntikan dilakukan',
    ],
    correct: 0,
    explanation: 'Pendekatan Root Cause Analysis (RCA) dalam keselamatan pasien memperbaiki akar laten sistem: kejelasan penulisan resep, kebijakan red-flag jumlah ampul (>2 ampul wajib double check/konfirmasi), dan manajemen kelelahan kerja.',
  },
  {
    tm: 12,
    topic: 'LKM 3 Kasus 3 (Overdosis Asam Tranexamat 10×) — Pertanggungjawaban Hukum Korporasi RS vs Individu',
    text: 'Pada LKM 3 Kasus 3, keluarga pasien yang masuk ICU akibat kejang pasca-overdosis asam tranexamat 10× lipat mengajukan tuntutan ganti rugi biaya perawatan ICU dan pemulihan. Pihak manajemen RS mencoba lepas tangan dengan menyatakan bahwa "kesalahan tersebut murni tanggung jawab pribadi Perawat Rina sehingga RS tidak wajib menanggung biaya ICU pasien." Mengapa argumen manajemen RS tersebut tidak tepat menurut hukum kesehatan (UU No. 17 Tahun 2023)?',
    options: [
      'Karena berdasarkan doktrin tanggung jawab hukum rumah sakit (corporate/vicarious liability) dalam UU No. 17/2023, rumah sakit bertanggung jawab secara hukum atas semua kerugian yang ditimbulkan atas kelalaian tenaga kesehatan di rumah sakit, terlebih ketika faktor sistem kerja RS (kelelahan shift & catatan buruk) turut berkontribusi',
      'Karena direktur utama rumah sakit terbukti ikut memegang alat suntik bersama Perawat Rina di dalam kamar pasien pada malam kejadian',
      'Karena dalam hukum Indonesia seorang perawat pelaksana tidak pernah memiliki kewajiban mematuhi prinsip 7 Benar pemberian obat',
      'Karena biaya perawatan ruang ICU di seluruh rumah sakit Indonesia selalu digratiskan tanpa syarat bagi semua warga negara',
      'Karena asam tranexamat dosis 5 gram sebenarnya tidak memiliki hubungan sebab-akibat dengan gejala kejang pada pasien tersebut',
    ],
    correct: 0,
    explanation: 'UU No. 17/2023 menegaskan tanggung jawab hukum rumah sakit atas kerugian akibat kelalaian tenaga kesehatan yang bekerja di dalamnya, apalagi bila kegagalan tata kelola sistem kerja RS menjadi faktor kontributor.',
  },
  {
    tm: 12,
    topic: 'LKM 3 Kasus 4 (Video TikTok Ruang Operasi) — Pembongkaran Argumen "Kebebasan Berekspresi"',
    text: 'Pada LKM 3 Kasus 4, tenaga kesehatan yang mengunggah video menari di ruang operasi saat proses persalinan pasien sedang berlangsung membela diri dengan mengatakan bahwa "membuat video di TikTok adalah hak asasi kebebasan berekspresi setiap warga negara." Mengapa argumen tersebut gugur secara etis dan konstitusional/hukum?',
    options: [
      'Karena saat mengenakan atribut profesi di ruang pelayanan klinis, kebebasan pribadi dibatasi secara sah oleh kewajiban hukum dan sumpah profesi untuk melindungi hak privasi, kerahasiaan, martabat, dan keselamatan pasien yang sedang berada dalam kondisi rentan',
      'Karena tenaga kesehatan dilarang memiliki akun media sosial pribadi bahkan ketika sedang berlibur bersama keluarganya di rumah',
      'Karena aplikasi TikTok hanya boleh digunakan oleh mahasiswa keperawatan yang belum lulus uji kompetensi nasional',
      'Karena kebebasan berekspresi di ruang operasi hanya diperbolehkan apabila gerakan tariannya disetujui oleh kepala ruangan bedah',
      'Karena perekaman video di ruang operasi hanya dilarang apabila menggunakan kamera profesional berukuran besar',
    ],
    correct: 0,
    explanation: 'Dalam hukum dan etika profesi, hak kebebasan berekspresi seseorang tidak pernah boleh melanggar hak asasi orang lain (hak privasi, kerahasiaan medis, martabat, dan keselamatan pasien) serta ikatan kewajiban profesional.',
  },
  {
    tm: 12,
    topic: 'LKM 3 Kasus 4 — Dampak Institusional & Krisis Kepercayaan Publik',
    text: 'Selain sanksi etik-disiplin terhadap individu pembuat video pada LKM 3 Kasus 4, apa dampak sistemik paling serius dari viralnya konten tidak etis di ruang persalinan/operasi terhadap pelayanan kesehatan masyarakat secara luas?',
    options: [
      'Menimbulkan ketakutan dan krisis kepercayaan (distrust) di masyarakat—khususnya ibu hamil dan pasien rentan—untuk melahirkan atau berobat di fasilitas kesehatan karena khawatir tubuh dan privasi mereka dijadikan tontonan media sosial',
      'Meningkatkan jumlah wisatawan mancanegara yang datang berkunjung ke ruang operasi rumah sakit tersebut',
      'Membuat proses penyembuhan luka operasi sesar menjadi dua kali lebih cepat berkat suasana ruang operasi yang ramai',
      'Menurunkan biaya premi asuransi kesehatan nasional karena masyarakat tidak perlu lagi dirawat di rumah sakit',
      'Tidak menimbulkan dampak apa pun terhadap reputasi rumah sakit maupun martabat profesi keperawatan nasional',
    ],
    correct: 0,
    explanation: 'Kepercayaan publik (public trust) adalah modal utama pelayanan kesehatan; pelanggaran privasi di ruang tindakan merusak rasa aman masyarakat untuk mengakses layanan persalinan dan pembedahan yang selamat.',
  },

  // ── TM 13: Kehilangan & Berduka / Loss & Grief (7 soal HOTS: #31–#37) ──
  {
    tm: 13,
    topic: 'Tahapan Berduka Kübler-Ross — Dinamika Non-Linier & Kemunduran Fase',
    image: '/assets/kdk/tm13-kubler-ross.png',
    imageCaption: 'Tahapan Berduka Kübler-Ross Grief Cycle — Slide 6 TM 13 KDK',
    text: 'Perhatikan diagram Grief Cycle Kübler-Ross di atas. Seorang pasien gagal ginjal kronis yang dua bulan lalu tampak sudah tenang menerima jadwal hemodialisisnya (Acceptance), pagi ini tiba-tiba membanting buku catatan dietnya dan berteriak marah kepada perawat (Anger) setelah mendengar kabar bahwa fistula akses vaskulernya mengalami penyumbatan dan harus dioperasi ulang. Analisis keperawatan yang paling tepat terhadap perubahan perilaku pasien tersebut adalah…',
    options: [
      'Tahapan berduka Kübler-Ross bersifat dinamis dan non-linier; munculnya stresor kehilangan baru (ancaman operasi ulang akses vaskuler) dapat memicu klien kembali ke fase Anger, sehingga perawat perlu menerima ekspresi emosinya secara tenang dan memfasilitasi koping adaptif ulang',
      'Pasien yang sudah pernah mencapai tahap Acceptance mustahil kembali merasakan marah, sehingga perilaku tersebut membuktikan pasien mengalami gangguan kepribadian antisosial',
      'Perawat harus memarahi pasien balik dengan suara lebih keras agar pasien segera kembali ke tahap Acceptance dalam waktu lima menit',
      'Tindakan membanting buku catatan diet mengharuskan rumah sakit menghentikan seluruh layanan cuci darah pasien tersebut secara permanen',
      'Tahap Kübler-Ross mewajibkan setiap manusia melewati kelima tahap secara urut satu kali saja tanpa pernah boleh berulang seumur hidupnya',
    ],
    correct: 0,
    explanation: 'Kübler-Ross menegaskan bahwa kelima tahapan berduka tidak berjalan kaku satu arah (non-linier); kehilangan tambahan atau krisis klinis baru dapat memicu fluktuasi kembali ke tahap Anger, Bargaining, atau Depression.',
  },
  {
    tm: 13,
    topic: 'Alur Askep NANDA–NOC–NIC — Penentuan Diagnosis 00301 vs 00302 vs 00285',
    image: '/assets/kdk/tm13-askep-nanda.png',
    imageCaption: 'Alur Asuhan Keperawatan Pasien Kehilangan (NANDA–NOC–NIC) — Slide TM 13 KDK',
    text: 'Merujuk pada bagan Alur Asuhan Keperawatan Pasien Kehilangan (NANDA 00301, 00302, 00285) di atas, seorang pria berusia 45 tahun yang kehilangan istrinya empat bulan lalu datang ke poli keperawatan komunitas dan berkata: "Saya masih sering sedih, tetapi saya ingin belajar cara mengelola rasa rindu ini dengan sehat, saya ingin mulai mengikuti kelompok dukungan di masjid dan merapikan kembali jadwal makan anak-anak saya." Diagnosis keperawatan NANDA yang paling akurat untuk kondisi pria tersebut adalah…',
    options: [
      'Kesiapan untuk Berduka yang Lebih Mendalam / Readiness for Enhanced Grieving (NANDA 00285) karena klien menunjukkan motivasi aktif dan pola koping adaptif yang siap ditingkatkan untuk resolusi duka yang sehat',
      'Berduka Maladaptif (NANDA 00301) karena klien masih merasakan sedih dan rindu empat bulan setelah kepergian istrinya',
      'Keputusasaan kronis berat karena klien berencana mengikuti kegiatan kelompok dukungan sosial di lingkungan tempat tinggalnya',
      'Penyangkalan Tidak Efektif karena klien sudah mulai menyusun kembali jadwal pemenuhan nutrisi bagi anak-anaknya',
      'Isolasi Sosial patologis yang memerlukan tindakan pengikatan fisik dan rawat inap tertutup di rumah sakit jiwa',
    ],
    correct: 0,
    explanation: 'NANDA 00285 (Kesiapan untuk Berduka yang Lebih Mendalam / Promosi Kesehatan) ditegakkan ketika klien yang mengalami kehilangan menunjukkan keinginan dan langkah konstruktif untuk memproses dukanya menuju pemulihan.',
  },
  {
    tm: 13,
    topic: 'Studi Kasus TM 13 — Janda 58 Tahun (7 Bulan Pasca-Kehilangan Suami)',
    text: 'Pada studi kasus resmi slide TM 13, seorang perempuan berusia 58 tahun telah kehilangan suaminya 7 bulan yang lalu. Saat dikunjungi perawat, klien masih tampak sangat murung, mengalami insomnia kronis, nafsu makan turun drastis, jarang keluar kamar, dan berkata bahwa hidupnya terasa hampa karena selama 35 tahun pernikahan seluruh urusan rumah tangga dan sosial selalu bergantung penuh pada almarhum suaminya. Mengapa klien pada kasus ini mengalami hambatan berat menuju tahap Acceptance, dan apa intervensi NIC yang paling tepat?',
    options: [
      'Tingginya tingkat ketergantungan peran terhadap almarhum dan menyempitnya jaringan dukungan sosial memicu Berduka Maladaptif; intervensi memadukan NIC Dukungan Berduka (ekspresi emosi empatik) dan NIC Peningkatan Koping (melatih kemandirian bertahap & menghubungkan ke kelompok lansia/keluarga)',
      'Klien sengaja berpura-pura tidak bisa tidur selama tujuh bulan agar mendapatkan bantuan uang tunai dari tetangga sekitarnya',
      'Perawat cukup memberikan obat tidur dosis tinggi tanpa perlu mengkaji faktor kehilangan peran maupun dukungan sosial klien',
      'Klien harus dilarang menyimpan foto almarhum suaminya dan dipaksa menikah kembali dalam waktu satu bulan ke depan',
      'Kondisi tersebut merupakan hal yang tidak boleh diintervensi oleh perawat karena proses berduka baru boleh dikaji setelah sepuluh tahun berlalu',
    ],
    correct: 0,
    explanation: 'Dari 8 faktor yang memengaruhi berduka, sifat hubungan yang sangat bergantung (high dependency relationship) dan minimnya aktivitas sosial membuat kehilangan pasangan sekaligus meruntuhkan peran harian klien, sehingga butuh fasilitasi duka dan pemberdayaan koping bertahap.',
  },
  {
    tm: 13,
    topic: 'Anticipatory Grief (Berduka Antisipatif) — Risiko Pelepasan Ikatan Prematur',
    text: 'Keluarga dari seorang pasien koma berkepanjangan di ruang rawat intensif telah melalui proses berduka antisipatif (anticipatory grief) selama dua bulan. Pada minggu kesembilan, perawat memperhatikan bahwa keluarga mulai sangat jarang berkunjung, tidak lagi mengajak bicara atau menyentuh tangan pasien saat datang, dan berbicara seolah-olah pasien sudah tiada. Risiko psikososial apa yang sedang terjadi pada proses anticipatory grief tersebut, dan bagaimana peran perawat?',
    options: [
      'Terjadinya pelepasan ikatan emosional secara prematur (premature emotional detachment) sebelum pasien benar-benar meninggal; perawat mendampingi keluarga agar tetap dapat memelihara kehadiran yang bermakna dan hangat di sisi pasien sambil menjaga kesiapan koping mereka',
      'Keluarga telah mencapai resolusi berduka yang sempurna sehingga perawat harus melarang keluarga masuk ke ruang rawat intensif lagi',
      'Perawat wajib memarahi keluarga di depan umum karena dianggap menelantarkan pasien dan melaporkan mereka ke pihak keamanan',
      'Berduka antisipatif selalu berbahaya dan harus dicegah dengan cara menyembunyikan kondisi kritis pasien dari keluarga sejak hari pertama',
      'Kondisi tersebut menunjukkan bahwa pasien koma sebenarnya sudah sembuh total dan siap dipulangkan tanpa pendampingan keluarga',
    ],
    correct: 0,
    explanation: 'Meskipun anticipatory grief membantu keluarga bersiap menghadapi kehilangan, apabila berlangsung lama dapat memicu risiko pelepasan ikatan prematur (keluarga menjauh saat pasien masih hidup dan masih butuh sentuhan/kehadiran keluarga).',
  },
  {
    tm: 13,
    topic: 'Perceived Loss vs Actual Loss pada Pasien Pensiun & Penyakit Kronis',
    text: 'Seorang mantan kepala sekolah berusia 61 tahun yang baru pensiun dan didiagnosis hipertensi ringan mengeluh merasa tidak berharga, mudah tersinggung, dan merasa tidak lagi dihormati oleh orang sekitar, meskipun secara finansial tabungannya sangat cukup dan kondisi fisiknya bugar. Tetangganya menganggap keluhan tersebut mengada-ada karena tidak ada anggota keluarga atau harta yang hilang. Analisis konsep kehilangan (TM 13) yang paling tepat digunakan perawat adalah…',
    options: [
      'Klien mengalami Kehilangan yang Dirasakan (Perceived Loss) pada kategori aspek diri (status, peran kepemimpinan, dan harga diri), yang secara psikologis sama nyatanya bagi individu tersebut dengan kehilangan aktual sehingga tetap membutuhkan validasi empatik dan rekonstruksi makna peran baru',
      'Klien tidak mengalami kehilangan apa pun karena kehilangan dalam ilmu keperawatan hanya diakui apabila ada akta kematian atau amputasi organ tubuh',
      'Perawat harus menyetujui pendapat tetangga bahwa klien hanya bersikap manja dan tidak bersyukur atas uang pensiunnya',
      'Klien mengalami kehilangan objek eksternal benda mati yang hanya bisa disembuhkan dengan membeli kendaraan mewah baru',
      'Keluhan tersebut tidak boleh dikaji dalam proses keperawatan karena klien sudah memasuki usia lanjut di atas enam puluh tahun',
    ],
    correct: 0,
    explanation: 'Perceived loss (kehilangan yang dirasakan secara internal/subjektif, seperti hilangnya peran sosial, wibawa, atau rasa percaya diri saat pensiun) memicu respons berduka nyata yang wajib divalidasi dan difasilitasi adaptasinya oleh perawat.',
  },
  {
    tm: 13,
    topic: 'Menghadapi Fase Anger (Kemarahan) yang Diarahkan kepada Perawat',
    text: 'Seorang suami yang istrinya baru saja didiagnosis mengalami kegagalan organ multipel di ICU berkata dengan nada tinggi kepada perawat: "Kenapa dari kemarin infus dan alat-alat ini tidak membuat istri saya sadar?! Kalian semua di sini kerjanya lambat sekali!" Padahal seluruh terapi dan pemantauan telah dijalankan tepat waktu sesuai standar. Respons terapeutik perawat yang memahami mekanisme fase Anger (Kübler-Ross) adalah…',
    options: [
      'Tetap tenang dan tidak bersikap defensif/membalas marah karena menyadari kemarahan tersebut adalah proyeksi rasa takut dan ketidakberdayaan atas ancaman kehilangan, lalu berkata dengan suara terkendali: "Pak, saya mengerti Bapak sangat cemas dan berat melihat kondisi Ibu saat ini; mari kita duduk sebentar, saya jelaskan perkembangan upaya yang sedang kami lakukan untuk Ibu."',
      'Membalas dengan nada tinggi: "Bapak jangan sembarangan menuduh kami lambat, kami sudah bekerja keras semalaman, kalau Bapak tidak puas silakan bawa istri Bapak ke rumah sakit lain!"',
      'Memanggil petugas keamanan untuk menyeret suami pasien keluar gedung rumah sakit dan mencabut hak kunjungannya selama seminggu',
      'Menangis tersedu-sedu di depan suami pasien sambil menyalahkan dokter penanggung jawab pelayanan yang sedang tidak berada di ruangan',
      'Mengabaikan suami pasien sepenuhnya dan menutup tirai kaca ruang ICU rapat-rapat tanpa memberikan penjelasan medis sedikit pun',
    ],
    correct: 0,
    explanation: 'Pada fase Anger, keluarga sering memproyeksikan rasa tidak berdaya kepada staf terdekat; sikap tenang, non-defensif, dan empatik perawat meredakan eskalasi emosi dan membuka ruang komunikasi terapeutik.',
  },
  {
    tm: 13,
    topic: 'Kepekaan Budaya dalam Ekspresi Berduka (Cultural Grief Expression)',
    text: 'Di sebuah ruang rawat inap, terdapat dua keluarga yang baru saja kehilangan anggota keluarganya pada malam yang sama. Keluarga pertama berasal dari latar budaya yang mengekspresikan duka dengan menangis meratap keras bersama kerabat, sedangkan keluarga kedua berasal dari latar budaya yang memandang ketabahan harus ditunjukkan dengan sikap diam tenang tanpa meneteskan air mata di depan orang luar. Bagaimana penilaian dan tindakan keperawatan yang peka budaya (culturally congruent grief care)?',
    options: [
      'Menyadari bahwa ekspresi berduka sangat dibentuk oleh norma sosial-budaya; perawat memfasilitasi ruang privat yang aman bagi keluarga pertama agar dapat meluapkan dukanya tanpa terganggu, sekaligus tetap hadir memberikan dukungan hangat kepada keluarga kedua tanpa menganggap sikap diam mereka sebagai ketiadaan rasa sayang',
      'Menilai bahwa keluarga kedua tidak menyayangi almarhum karena tidak menangis keras, lalu memaksa mereka menangis di hadapan perawat',
      'Melarang keluarga pertama mengeluarkan suara tangisan sedikit pun dengan ancaman akan mematikan lampu ruang transit jenazah',
      'Menetapkan satu aturan seragam bahwa setiap keluarga yang berduka wajib menangis tepat selama lima belas menit lalu segera tertawa',
      'Mengabaikan kedua keluarga tersebut karena urusan budaya dan ekspresi emosi bukan bagian dari faktor yang memengaruhi berduka',
    ],
    correct: 0,
    explanation: 'Konteks sosial-budaya adalah salah satu dari 8 faktor utama yang memengaruhi ekspresi berduka; ekspresi vokal maupun ketenangan hening sama-sama merupakan respons duka yang valid dalam budayanya masing-masing.',
  },

  // ── TM 14: LKM 4 Praktik Berduka & Pencegahan Bullying Remaja (6 soal HOTS: #38–#43) ──
  {
    tm: 14,
    topic: 'Membedakan Konflik Sebaya Setara vs Bullying Relasional/Cyberbullying (LKM 4)',
    text: 'Seorang guru SMP berkonsultasi kepada perawat Puskesmas mengenai dua kejadian di kelasnya. Kejadian 1: Dua siswa berselisih pendapat saat menentukan tema mading kelas, sempat beradu argumen selama 10 menit, lalu berdamai setelah jam istirahat. Kejadian 2: Sekelompok lima siswa populer secara rutin selama dua bulan membuat grup obrolan khusus untuk menyebarkan foto editan memalukan seorang siswa pendiam, melarang teman sekelas lain berbicara dengannya, dan menyembunyikan tasnya setiap minggu. Analisis pembeda yang paling tepat menurut materi LKM 4 adalah…',
    options: [
      'Kejadian 1 adalah konflik teman sebaya setara yang normal dalam dinamika sosial, sedangkan Kejadian 2 adalah perundungan (kombinasi pengecualian sosial/relasional, perundungan fisik barang, dan cyberbullying) karena bersifat sengaja menyakiti, berulang, dan terdapat ketimpangan kekuatan kelompok terhadap satu korban yang tidak berdaya',
      'Kedua kejadian tersebut sama-sama merupakan gurauan remaja biasa yang tidak memerlukan intervensi guru maupun perawat kesehatan jiwa',
      'Kejadian 1 adalah tindak perundungan berat karena terjadi di depan mading kelas, sedangkan Kejadian 2 bukan perundungan karena tidak ada luka berdarah di tubuh korban',
      'Kejadian 2 hanya dapat disebut perundungan apabila kelima siswa tersebut melakukan pemukulan fisik menggunakan benda tumpul di halaman sekolah',
      'Korban pada Kejadian 2 harus diberi sanksi karena sifatnya yang pendiam telah memancing teman-temannya untuk membuat grup obrolan tersebut',
    ],
    correct: 0,
    explanation: 'Inti pembeda bullying (LKM 4) adalah adanya kesengajaan merugikan, repetisi (berulang selama dua bulan), dan ketidakseimbangan kuasa/kekuatan (kelompok 5 siswa populer vs 1 siswa pendiam), baik melalui pengucilan relasional maupun media digital.',
  },
  {
    tm: 14,
    topic: 'Asuhan Terpadu Korban Bullying dengan Gejala Psikosomatis & Penolakan Sekolah',
    text: 'Seorang siswi kelas VII SMP (13 tahun) dibawa ibunya ke Puskesmas karena setiap Senin sampai Jumat pagi selalu mengeluh mual hebat, nyeri ulu hati, dan gemetar saat hendak memakai seragam sekolah, namun keluhan fisik tersebut hilang saat hari libur. Pemeriksaan fisik abdomen dan laboratorium dalam batas normal. Saat perawat mengajak siswi tersebut berbicara secara empat mata di ruang PKPR yang aman, siswi menangis dan mengaku diejek fisiknya setiap hari di grup angkatan dan di kantin sekolah. Langkah intervensi keperawatan yang paling komprehensif adalah…',
    options: [
      'Memvalidasi perasaan dan trauma siswi tanpa menyalahkannya, mengkaji tingkat depresi/kecemasan serta keamanan jiwanya, mengedukasi orang tua tentang dukungan komunikasi suportif di rumah, serta berkolaborasi secara rahasia dengan pihak sekolah (guru BK/UKS) untuk menghentikan perundungan dan memulihkan rasa aman lingkungan belajar',
      'Memberitahu ibu siswi bahwa anaknya hanya berbohong dan malas belajar sehingga harus dipaksa masuk ke sekolah tanpa perlu berkoordinasi dengan guru',
      'Meresepkan obat maag dosis tinggi selama satu tahun penuh tanpa pernah membahas masalah ejekan di grup angkatan dan kantin sekolah',
      'Menyuruh siswi tersebut berhenti sekolah selamanya dan mengurung diri di rumah agar tidak pernah bertemu lagi dengan teman-teman sebayanya',
      'Meminta siswi tersebut membalas dengan mengunggah foto ejekan yang lebih kasar di grup media sosial angkatannya malam itu juga',
    ],
    correct: 0,
    explanation: 'Keluhan psikosomatis pagi hari (school refusal) adalah manifestasi fisik dari kecemasan/trauma bullying; penanganannya menuntut konseling terapeutik korban, edukasi pola asuh suportif keluarga, dan intervensi lingkungan sekolah.',
  },
  {
    tm: 14,
    topic: '6 Langkah Dasar Remaja Mengatasi Bullying — Meluruskan Sikap Victim-Blaming',
    text: 'Saat seorang siswa SMP memberanikan diri melapor (*speak up*) bahwa dirinya diancam dan diperas uang sakunya secara berulang oleh kakak kelas di belakang kantin, seorang oknum dewasa justru berkata: "Kamu sih jalan sendirian lewat belakang kantin dan kelihatan lemah, makanya jangan cengeng, lawan saja sendiri!" Ditinjau dari 4 Faktor Pemicu dan 6 Langkah Dasar pada materi LKM 4, mengapa respons tersebut sangat merusak upaya pencegahan *bullying*?',
    options: [
      'Karena respons menyalahkan korban (victim-blaming) dan menyuruh korban berkelahi sendiri mengabaikan fakta adanya ketidakseimbangan kekuasaan pada bullying, mematikan keberanian siswa untuk melapor (speak up), serta memperparah rasa tidak berdaya dan trauma psikologis korban',
      'Karena respons tersebut terbukti sangat efektif membuat seluruh siswa SMP menjadi jago bela diri dalam waktu satu minggu',
      'Karena siswa yang melapor ke pihak berwenang sekolah memang melanggar enam langkah dasar penanganan perundungan pada materi LKM 4',
      'Karena pemerasan uang saku secara berulang oleh kakak kelas termasuk dalam kategori kegiatan ekonomi kreatif sekolah',
      'Karena orang dewasa tidak boleh ikut campur sama sekali apabila terjadi pemerasan dan ancaman kekerasan di lingkungan sekolah',
    ],
    correct: 0,
    explanation: 'Dalam bullying terdapat ketidakseimbangan kuasa (power imbalance) sehingga korban tidak berada pada posisi setara untuk "melawan sendiri"; keberanian melapor ke otoritas sekolah justru adalah langkah benar yang wajib dilindungi.',
  },
  {
    tm: 14,
    topic: 'Intervensi Keperawatan Jiwa pada Pelaku Bullying & Keluarga Pelaku',
    text: 'Dalam program kolaborasi Puskesmas dan SMP untuk menangani seorang siswa remaja yang berulang kali menjadi pelaku intimidasi verbal dan *cyberbullying*, perawat kesehatan jiwa melakukan pengkajian keluarga dan menemukan bahwa siswa tersebut sering menerima hukuman fisik keras serta makian verbal di rumah setiap kali nilai ujiannya turun. Pendekatan intervensi keperawatan yang tepat terhadap pelaku dan keluarganya adalah…',
    options: [
      'Menegakkan konsekuensi disiplin edukatif yang jelas atas perilaku perundungannya, sembari memberikan konseling regulasi emosi dan pelatihan empati bagi remaja tersebut serta mengedukasi orang tuanya untuk beralih ke pola asuh positif dan komunikasi tanpa kekerasan di rumah',
      'Membiarkan siswa tersebut terus merundung teman-temannya di sekolah karena ia dianggap memiliki alasan pembenar dari kondisi rumahnya',
      'Mempermalukan siswa pelaku tersebut dengan cara mengaraknya keliling sekolah sambil dipukuli di depan seluruh siswa lainnya',
      'Mengeluarkan siswa tersebut dari seluruh sistem pendidikan nasional tanpa memberikan konseling maupun pembinaan keluarga sedikit pun',
      'Menyalahkan guru mata pelajaran karena telah memberikan soal ujian yang sulit sehingga siswa tersebut dimarahi oleh orang tuanya',
    ],
    correct: 0,
    explanation: 'Perspektif keperawatan kesehatan jiwa pada LKM 4 menangani pelaku secara akuntabel sekaligus terapeutik: menghentikan perilaku agresif, membangun empati/regulasi emosi, dan memutus rantai kekerasan dalam pola asuh keluarga.',
  },
  {
    tm: 14,
    topic: 'Sinergi 5 Pihak (Sekolah, Keluarga, Masyarakat, Nakes, & Inovasi Digital) dalam LKM 4',
    text: 'Sebuah SMP telah memasang poster anti-bullying di koridor sekolah, tetapi insiden perundungan di luar gerbang sekolah dan di grup media sosial tetap tinggi karena orang tua acuh terhadap aktivitas gawai anak, warung sekitar sekolah membiarkan siswa berkumpul mengintimidasi adik kelas, dan belum ada alur rujukan konseling ke Puskesmas. Berdasarkan analisis Faktor Pemicu ke-4 pada LKM 4, mengapa program sekolah tersebut belum berhasil?',
    options: [
      'Karena pencegahan perundungan tidak bisa berjalan parsial hanya dengan poster di dalam sekolah, melainkan menuntut kolaborasi sinergis 5 pihak: Sekolah, Keluarga (pengawasan & pola asuh), Masyarakat sekitar, Layanan Kesehatan (promosi & konseling nakes), serta Inovasi Digital yang aman',
      'Karena ukuran huruf pada poster anti-bullying yang ditempel di koridor sekolah kurang besar dan tidak berwarna cerah',
      'Karena perundungan adalah sifat genetik bawaan manusia yang sama sekali tidak mungkin dikurangi melalui program kolaborasi apa pun',
      'Karena pihak Puskesmas belum memberikan sanksi penutupan permanen terhadap seluruh warung makan di sekitar wilayah kecamatan tersebut',
      'Karena siswa SMP seharusnya tidak diberikan materi edukasi kesehatan mental sebelum mereka lulus dari perguruan tinggi',
    ],
    correct: 0,
    explanation: 'Resume LKM 4 menegaskan bahwa bullying terjadi lintas ruang (sekolah, rumah/gawai digital, lingkungan masyarakat), sehingga solusinya wajib melibatkan kolaborasi terpadu 5 elemen: sekolah, keluarga, masyarakat, tenaga kesehatan, dan inovasi digital.',
  },
  {
    tm: 14,
    topic: 'Integrasi Praktik Berduka LKM 4 — Remaja dengan Kehilangan Orang Tua & Penurunan Akademik',
    text: 'Seorang siswa SMP berusia 14 tahun yang kehilangan ayahnya dua bulan lalu akibat serangan jantung mendadak tampak sering melamun di kelas, nilai ulangannya turun, dan mudah menangis ketika guru menanyakan tugas rumah. Beberapa teman sekelasnya mulai mengejeknya sebagai "anak cengeng dan pemalas". Tindakan kolaboratif perawat UKS/Puskesmas bersama guru yang mengintegrasikan Bagian A (Asuhan Berduka) dan Bagian B (Pencegahan Bullying) LKM 4 adalah…',
    options: [
      'Memberikan pendampingan dukungan berduka individual (validasi 4 dimensi respons duka & penguatan koping bersama ibu klien), berkoordinasi dengan guru untuk penyesuaian beban belajar sementara yang suportif, serta segera mengintervensi kelas untuk menghentikan ejekan dan menumbuhkan empati teman sebaya',
      'Menghukum siswa tersebut berdiri di depan kelas karena tidak mengumpulkan tugas rumah tepat waktu meskipun ayahnya baru meninggal',
      'Membiarkan teman-teman sekelasnya terus mengejek agar siswa tersebut terlatih menjadi pribadi yang keras dan tidak mudah menangis',
      'Menyarankan ibu siswa tersebut segera memindahkan anaknya ke sekolah di luar provinsi tanpa melakukan konseling berduka',
      'Memberikan label diagnosis gangguan intelektual permanen pada rapor siswa tersebut karena penurunan nilai ulangan selama masa berkabung',
    ],
    correct: 0,
    explanation: 'Kasus ini menggabungkan dua inti LKM 4: penurunan konsentrasi adalah respons kognitif-emosional normal pada remaja yang berduka mendadak, sementara ejekan sebaya harus segera diintervensi dengan promosi empati agar tidak berkembang menjadi bullying di atas duka.',
  },

  // ── TM 15 + CPMK 3: IPE-CP & Standar Praktik Profesional (7 soal HOTS: #44–#50) ──
  {
    tm: 15,
    topic: 'Pencegahan Siloed Care melalui Rekonsiliasi Kolaboratif di CPPT (Domain 2 & 4 IPEC)',
    text: 'Seorang pasien lansia dirawat dengan gagal jantung kongestif dan osteoartritis lutut. Di lembar CPPT, dokter spesialis jantung menginstruksikan pembatasan cairan ketat dan diuretik furosemid, sementara konsulen nyeri dari tim lain menuliskan tambahan obat antiinflamasi NSAID dosis tinggi yang berisiko menahan natrium/air dan memperburuk fungsi ginjal serta gagal jantung pasien. Saat perawat primer menelaah CPPT, tindakan kolaboratif yang paling tepat sesuai Domain 2 dan Domain 4 IPEC adalah…',
    options: [
      'Segera mengomunikasikan potensi kontradiksi terapi tersebut bersama apoteker klinis dan kedua dokter melalui diskusi tim/SBAR sebelum obat diberikan, sehingga regimen pereda nyeri dapat disesuaikan dengan alternatif yang aman bagi fungsi jantung dan ginjal pasien',
      'Langsung memberikan kedua obat tersebut sekaligus tanpa bertanya karena tugas perawat hanyalah menjalankan perintah tertulis tanpa berpikir kritis',
      'Membuang resep obat pereda nyeri tersebut secara diam-diam tanpa memberi tahu konsulen nyeri maupun mendokumentasikannya di CPPT',
      'Menyuruh pasien memilih sendiri obat mana yang ingin diminum dengan cara mengundi kedua bungkus obat di atas meja makan pasien',
      'Menunggu sampai pasien mengalami edema paru akut dan gagal ginjal terlebih dahulu baru membicarakan masalah tersebut pada rapat bulan depan',
    ],
    correct: 0,
    explanation: 'Perawat dan apoteker klinis yang berkolaborasi aktif menelaah CPPT (Domain 2 Roles & Domain 4 Teamwork) berfungsi sebagai jaring pengaman yang mencegah bahaya siloed care/fragmentasi resep antar-spesialis.',
  },
  {
    tm: 15,
    topic: 'Aplikasi Komunikasi SBAR & TBAK pada Situasi Kritis Sepsis Maternal',
    text: 'Pada pukul 02.00 dini hari, seorang ibu pascapersalinan hari ke-2 mengalami demam menggigil 39,4°C, tekanan darah turun menjadi 85/50 mmHg, nadi 128×/m, frekuensi napas 28×/m, dan lokia berbau busuk. Perawat menghubungi dokter spesialis obstetri melalui telepon. Urutan pelaporan dan konfirmasi instruksi yang paling akurat mencerminkan standar komunikasi interprofesional (Domain 3 IPEC) adalah…',
    options: [
      'Menyampaikan laporan terstruktur SBAR (Situasi syok/sepsis saat ini -> Background persalinan hari ke-2 -> Assessment tanda vital & lokia -> Recommendation resusitasi cairan, kultur, & antibiotik segera), lalu melakukan Tulis-Baca Ulang-Konfirmasi (TBAK) atas setiap instruksi telepon dokter',
      'Menelepon dokter lalu bercerita panjang lebar mengenai riwayat kehamilan anak pertama pasien lima tahun lalu tanpa menyebutkan tekanan darah 85/50 mmHg saat ini',
      'Hanya mengirimkan satu pesan singkat berbunyi "Dok, pasien kamar 3 demam" lalu mematikan ponsel ruangan dan tidur sampai jam pergantian shift pagi',
      'Menerima instruksi loading cairan dan antibiotik lewat telepon tanpa mencatatnya di kertas maupun membacakannya ulang karena merasa sudah hafal',
      'Menunda pelaporan kepada dokter sampai pukul 08.00 pagi karena merasa sungkan membangunkan dokter spesialis pada jam dua dini hari',
    ],
    correct: 0,
    explanation: 'Kombinasi SBAR (untuk menyampaikan urgensi klinis secara padat dan sistematis) serta TBAK/Read-Back (untuk memverifikasi akurasi instruksi verbal darurat) adalah standar emas Domain 3 IPEC.',
  },
  {
    tm: 15,
    topic: 'Shared Decision-Making (Pengambilan Keputusan Bersama) Lintas Profesi & Keluarga',
    text: 'Seorang pasien stroke iskemik mengalami disfagia (gangguan menelan) sedang. Tim interprofesional mengadakan rapat bersama pasien dan istrinya: dokter mengusulkan pemasangan NGT sementara demi mencegah pneumonia aspirasi, terapis wicara/menelan memaparkan hasil latihan menelan bertahap, ahli gizi menghitung kebutuhan cairan dan protein kental, sedangkan perawat menyampaikan bahwa pasien sangat cemas jika dipasang selang hidung karena trauma masa lalu. Bagaimana proses Shared Decision-Making (Domain 1 & 4 IPEC) yang paling tepat dijalankan?',
    options: [
      'Menghadirkan seluruh fakta manfaat dan risiko secara transparan kepada pasien dan istri, mendengarkan kekhawatiran trauma pasien dengan hormat, lalu menyepakati rencana bersama yang terukur (mis. uji diet tekstur dimodifikasi dengan pengawasan ketat perawat-terapis dan batas kriteria objektif kapan NGT harus dipasang jika asupan/keamanan tidak tercapai)',
      'Memaksa pemasangan selang NGT saat itu juga dengan memegang kepala pasien secara paksa tanpa memedulikan pendapat terapis menelan, ahli gizi, maupun kecemasan pasien',
      'Membatalkan seluruh upaya pemenuhan nutrisi dan membiarkan pasien kelaparan selama satu minggu karena pasien tidak menyukai selang NGT',
      'Masing-masing profesi berjalan sendiri: dokter memasang NGT pada pagi hari, lalu perawat mencabutnya pada siang hari tanpa koordinasi',
      'Mengeluarkan pasien dan istrinya dari ruang diskusi karena pasien dianggap tidak berhak ikut berbicara dalam penentuan rencana perawatan dirinya',
    ],
    correct: 0,
    explanation: 'Shared decision-making menyatukan kepakaran lintas profesi (dokter, perawat, ahli gizi, terapis) dengan nilai dan preferensi pasien/keluarga untuk menghasilkan rencana asuhan yang aman sekaligus dihormati oleh pasien.',
  },
  {
    tm: 15,
    topic: 'Resolusi Konflik Hierarki & Budaya Keselamatan Pasien dalam Tim Bedah/Klinis',
    text: 'Sebelum insisi operasi орtopedi dimulai, pada prosedur Time-Out Surgical Safety Checklist, perawat sirkuler menyadari bahwa sisi tungkai yang ditandai di kamar rawat adalah lutut KANAN, sedangkan lembar jadwal di papan tulis ruang operasi tertulis lutut KIRI. Ketika perawat menghentikan proses untuk verifikasi, salah satu anggota tim bedah berkata dengan nada kesal: "Jangan menghambat waktu, ikuti saja papan tulis!" Sikap perawat yang mencerminkan Domain 1 (Values/Ethics) dan Domain 4 (Teamwork) IPEC adalah…',
    options: [
      'Tetap tegas namun santun menghentikan dimulainya insisi (stop the line) sampai seluruh tim bersama-sama melakukan verifikasi silang terhadap rekam medis asli, pencitraan radiologi, dan dokumen informed consent pasien demi mencegah bencana salah sisi operasi (wrong-site surgery)',
      'Mengalah dan mengizinkan insisi langsung dimulai pada lutut kiri sesuai papan tulis demi menjaga suasana ruang operasi tetap ramah tanpa perdebatan',
      'Meninggalkan kamar operasi saat itu juga sambil membanting papan daftar tilik keselamatan bedah karena merasa tidak dihargai',
      'Mengubah tanda spidol di kaki pasien secara diam-diam tanpa memeriksa hasil foto rontgen maupun formulir persetujuan operasi',
      'Menyuruh dokter mengoperasi kedua lutut kanan dan kiri pasien sekaligus supaya tidak perlu memilih salah satu sisi',
    ],
    correct: 0,
    explanation: 'Dalam IPEC Domain 1 & 4, keselamatan pasien berada di atas hierarki dan ketergesa-gesaan waktu; kebijakan "stop the line" saat ditemukan diskrepansi pada Time-Out adalah kewajiban kolaboratif seluruh anggota tim.',
  },
  {
    tm: 15,
    topic: 'Integrasi 5 Standar Praktik PPNI dengan Praktik Kolaboratif IPE-CP (CPMK 3)',
    image: '/assets/kdk/tm06-standar-ppni.png',
    imageCaption: '5 Standar Praktik Keperawatan PPNI (2005) — Integrasi CPMK 3 UAS KDK',
    text: 'Perhatikan 5 Standar Praktik Keperawatan PPNI (2005) di atas dalam kaitannya dengan Interprofessional Collaborative Practice (IPC) di ruang rawat inap. Mengapa penguasaan penuh perawat atas kelima Standar Praktik PPNI (Pengkajian s.d. Evaluasi) justru menjadi syarat mutlak agar seorang perawat dihormati sebagai mitra setara dalam tim interprofesional?',
    options: [
      'Karena kontribusi unik perawat di dalam rapat tim interprofesional dan CPPT bersumber dari ketajaman data Pengkajian 24 jam (Standar I), ketepatan Diagnosis respons manusia (Standar II), Perencanaan luaran (Standar III), Implementasi asuhan (Standar IV), dan Evaluasi berkelanjutan (Standar V)',
      'Karena setelah menerapkan IPC, perawat tidak perlu lagi melakukan Pengkajian dan Diagnosis Keperawatan sebab seluruhnya diambil alih oleh apoteker',
      'Karena 5 Standar Praktik PPNI hanya digunakan ketika perawat bekerja sendirian di pulau terpencil yang tidak memiliki profesi kesehatan lain',
      'Karena kolaborasi interprofesional mewajibkan perawat menghapus seluruh istilah diagnosis keperawatan SDKI/NANDA dari berkas rekam medis',
      'Karena Standar I sampai Standar V PPNI disusun khusus untuk mengatur cara kerja petugas laboratorium dan radiologi rumah sakit',
    ],
    correct: 0,
    explanation: 'Kolaborasi interprofesional yang kuat berdiri di atas kejelasan identitas dan kompetensi masing-masing profesi; 5 Standar Praktik PPNI adalah fondasi kontribusi ilmiah perawat di dalam tim kesehatan.',
  },
  {
    tm: 15,
    topic: 'Integrasi Kepmenkes 425/2020 & UU 17/2023 dalam Kolaborasi Home Care Lintas Profesi',
    image: '/assets/kdk/tm06-area-kepmenkes425.png',
    imageCaption: '5 Area Kompetensi Perawat Kepmenkes 425/2020 — Integrasi CPMK 3 & 4 UAS KDK',
    text: 'Mengacu pada 5 Area Kompetensi Perawat (Kepmenkes 425/2020) di atas dan aspek legal UU No. 17/2023, seorang perawat Ners mengelola pasien pascastroke dengan ulkus dekubitus derajat III dan diabetes melitus melalui layanan perawatan lanjutan di rumah (home care) bersama dokter keluarga, fisioterapis, dan ahli gizi Puskesmas. Ketika pada kunjungan minggu ketiga perawat menemukan tanda selulitis meluas dan demam tinggi pada luka pasien, langkah profesional yang menyatukan kelima area kompetensi Kepmenkes 425/2020 dan prinsip IPC adalah…',
    options: [
      'Melakukan pengkajian luka dan tanda vital secara akurat (Praktik Profesional), mendokumentasikan & melaporkan segera via SBAR ke dokter keluarga untuk evaluasi terapi/rujukan tanpa meresepkan antibiotik sistemik sendiri di luar wewenang (Etik-Legal & Manajemen Kolaboratif), serta mengedukasi keluarga berbasis bukti (Pendidikan/Riset)',
      'Langsung membeli dan menyuntikkan antibiotik meropenem intravena di rumah pasien atas inisiatif sendiri tanpa instruksi dokter dan tanpa merujuk pasien',
      'Menutupi kondisi demam dan perluasan infeksi luka dari dokter keluarga serta fisioterapis agar perawatan luka perawat tidak dianggap gagal',
      'Menghentikan kunjungan rumah secara sepihak dan memblokir nomor telepon keluarga pasien karena kondisi luka menjadi lebih berat',
      'Menyerahkan tindakan debridemen jaringan nekrotik dalam kepada anggota keluarga pasien tanpa pengawasan tenaga kesehatan',
    ],
    correct: 0,
    explanation: 'Tindakan tersebut menyatukan inti Kepmenkes 425/2020 (taat batas Etik-Legal UU 17/2023), ketajaman klinis, manajemen kolaborasi rujukan SBAR lintas profesi (IPC), dan edukasi berbasis bukti.',
  },
  {
    tm: 15,
    topic: 'Evaluasi Mutu Kolaborasi Tim (Debriefing & Quality Improvement Lintas Profesi)',
    text: 'Sebuah tim interprofesional di IGD baru saja selesai menangani kasus resusitasi trauma multipel yang kompleks. Meskipun nyawa pasien berhasil diselamatkan dan dipindahkan ke ruang operasi, selama proses resusitasi tadi sempat terjadi keterlambatan 8 menit dalam penyediaan darah transfusi darurat akibat kesalahpahaman alur permintaan antara perawat IGD, dokter jaga, dan petugas bank darah. Langkah tindak lanjut tim yang paling mencerminkan kematangan Domain 4 IPEC (Teams & Teamwork) adalah…',
    options: [
      'Mengadakan sesi debriefing reflektif singkat lintas unit (IGD dan Bank Darah) dalam suasana saling menghormati tanpa saling menyalahkan pribadi, memetakan titik sumbatan komunikasi, dan menyepakati protokol alur permintaan darah cito yang lebih cepat untuk kasus berikutnya',
      'Saling melempar tuduhan di depan ruang tunggu keluarga pasien untuk membuktikan unit mana yang paling bersalah atas keterlambatan delapan menit tersebut',
      'Mengabaikan kendala keterlambatan delapan menit tersebut karena secara kebetulan pasien hari ini masih berhasil selamat sampai ke ruang operasi',
      'Membuat aturan bahwa perawat IGD dilarang berbicara lagi dengan petugas bank darah selama satu bulan ke depan',
      'Menghapus catatan waktu permintaan dan kedatangan kantong darah dari lembar observasi resusitasi IGD',
    ],
    correct: 0,
    explanation: 'Tim interprofesional berkinerja tinggi selalu melakukan evaluasi reflektif (team debriefing) secara konstruktif untuk memperbaiki alur koordinasi lintas unit secara berkelanjutan demi keselamatan pasien berikutnya.',
  },
];

export const kdkUas50Hots = RAW_KDK_UAS_50_HOTS.map((q, idx) =>
  placeCorrectAtSlot(q, idx % 5, idx + 1)
);

/**
 * 100 Soal UAS KDK (Cakupan Lengkap TM 9–15: 7 TM UAS + soal visual diagram slide).
 * Diambil secara proporsional dari bank 210 soal UAS TM 9–15:
 *   - TM 9 (Etika, Moral & Kode Etik): 15 soal (termasuk 4 soal diagram ICN, PPNI, & kasus medsos)
 *   - TM 10 (Aspek Legal & UU 17/2023): 15 soal
 *   - TM 11 (Advokasi Keperawatan): 14 soal (termasuk 4 soal infografis ruang lingkup, bentuk, & strategi)
 *   - TM 12 (LKM 3 Dilema Etis-Legal): 14 soal (4 kasus LKM 3: DNR, Kanker, Tranexamat 10x, TikTok OK)
 *   - TM 13 (Kehilangan & Berduka): 14 soal (termasuk 5 soal bagan Kübler-Ross & NANDA-NOC-NIC)
 *   - TM 14 (LKM 4 Berduka & Bullying Remaja): 14 soal
 *   - TM 15 (IPE-CP & Kolaborasi Interprofesional): 14 soal
 * Total = 15 + 15 + 14 + 14 + 14 + 14 + 14 = 100 Soal UAS KDK dengan distribusi kunci jawaban [20, 20, 20, 20, 20].
 */
const UAS_100_COUNTS_BY_TM = [
  [9, 15],
  [10, 15],
  [11, 14],
  [12, 14],
  [13, 14],
  [14, 14],
  [15, 14],
];

function selectForUas100(tmList, targetCount) {
  if (!Array.isArray(tmList) || tmList.length <= targetCount) return tmList || [];
  // Utamakan seluruh soal bergambar (diagram slide) + soal dengan cakupan topik paling komprehensif dari paruh 1 & paruh 2
  const withImg = tmList.filter((q) => Boolean(q.image));
  const withoutImg = tmList.filter((q) => !q.image);
  const picked = [...withImg];
  // Ambil selang-seling dari bagian 1 (1..15) dan bagian 2 (16..30) agar seluruh subtopik TM terwakili merata
  let left = 0;
  let right = withoutImg.length - 1;
  let takeFromLeft = true;
  while (picked.length < targetCount && left <= right) {
    if (takeFromLeft) {
      picked.push(withoutImg[left++]);
    } else {
      picked.push(withoutImg[right--]);
    }
    takeFromLeft = !takeFromLeft;
  }
  return picked.slice(0, targetCount);
}

const RAW_KDK_UAS_100 = UAS_100_COUNTS_BY_TM.flatMap(([tmNum, count]) =>
  selectForUas100(soalPerTmUas30[tmNum] || [], count)
);

export const kdkUas100 = RAW_KDK_UAS_100.map((q, idx) =>
  placeCorrectAtSlot(q, idx % 5, idx + 1)
);

export const KDK_UAS_TOTAL = kdkUas100.length + kdkUas50Hots.length;
