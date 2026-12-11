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
      'Mengedukasi risiko pencabutan drain, mendahulukan alternatif non-restrain dan pendampingan, lalu memakai restrain minimal sesuai SOP bila darurat',
      'Memasang restrain lunak pada kedua pergelangan tangan segera setelah dokter jaga memberi izin lisan, lalu menjelaskan alasannya ke keluarga esok pagi',
      'Menghormati penolakan keluarga sepenuhnya sebagai wujud otonomi wali dengan cukup meminta keluarga menandatangani surat penolakan pemasangan restrain',
      'Meminta dokter meresepkan sedasi ringan rutin pada malam hari agar pasien tenang tanpa perlu memasang pengikat mekanis di pergelangan tangannya',
      'Memindahkan pasien ke ruang isolasi dekat meja jaga perawat agar pengawasan visual lebih mudah tanpa perlu mendiskusikan alternatif dengan keluarga',
    ],
    correct: 0,
    explanation: 'Prinsip Nonmaleficence dan Human Dignity menuntut restrain hanya sebagai upaya terakhir (last resort) dengan pembatasan paling minimal (least restrictive), didahului edukasi keluarga, informed consent, dan pemantauan ketat.',
  },
  {
    tm: 9,
    topic: 'Prinsip Justice & Alokasi Tempat Tidur ICU Terbatas',
    text: 'Di ruang IGD, tersisa satu tempat tidur ICU ventilator terakhir. Pada saat bersamaan datang dua pasien gagal napas akut: Pasien A adalah pejabat daerah dengan gagal multiorgan terminal stadium akhir yang tidak lagi responsif terhadap terapi maksimal, sedangkan Pasien B adalah buruh bangunan dengan syok hipovolemik dan kontusio paru akut yang memiliki peluang reversibilitas tinggi bila segera mendapat dukungan ventilator. Berdasarkan prinsip bioetik Justice dan triase klinis, keputusan tim yang paling etis adalah…',
    options: [
      'Memprioritaskan ventilator bagi Pasien B atas dasar reversibilitas klinis objektif sambil memberi perawatan paliatif bermartabat bagi Pasien A',
      'Menentukan penerima ventilator berdasarkan urutan jam registrasi masuk IGD (first-come first-served) agar prosedur alokasi dinilai netral secara administratif',
      'Mengalokasikan ventilator bagi Pasien A karena gagal multiorgan terminal membutuhkan dukungan alat lebih kompleks dibanding trauma paru pada Pasien B',
      'Menyerahkan penentuan penerima tempat tidur ICU kepada kesepakatan kedua keluarga pasien melalui mediasi cepat yang difasilitasi kepala jaga IGD',
      'Menggunakan undian acak berbasis nomor rekam medis antara Pasien A dan Pasien B agar tim medis terbebas dari bias penilaian prognosis klinis',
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
      'Keempat kuadran ICN sekaligus: Patients (keselamatan), Practice (standar aman), Profession (riset/kebijakan), dan Global Health (lingkungan)',
      'Hanya kuadran Nurses and Practice dan Nurses and the Profession karena isu pengelolaan limbah sitostatika tidak termasuk lingkup Global Health',
      'Hanya kuadran Nurses and Global Health karena pencemaran saluran air merupakan ranah kesehatan lingkungan di luar standar praktik klinis ruangan',
      'Kuadran Nurses and Patients dan Administration saja karena revisi prosedur limbah medis sepenuhnya merupakan wewenang manajerial non-klinis RS',
      'Hanya kuadran Nurses and the Profession karena kegiatan telaah bukti ilmiah (Research) dan usulan kebijakan (Policy) terpisah dari asuhan pasien',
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
      'Mengambil alih persiapan obat secara tegas demi keselamatan klien, mencegah kontak klinis senior, dan melapor ke penyelia jaga malam untuk pengamanan shift',
      'Membiarkan senior tetap menyiapkan pengenceran obat KCl sambil mengawasinya dari dekat agar tidak melukai harga diri rekan sejawat di ruang tindakan',
      'Menyelesaikan shift malam secara diam-diam tanpa melapor ke penyelia, lalu menasihati senior secara pribadi keesokan harinya di luar lingkungan rumah sakit',
      'Hanya menukar tugas pemberian obat KCl dengan pekerjaan dokumentasi tanpa melaporkan kondisi dugaan pengaruh alkohol kepada penanggung jawab shift malam',
      'Meminta pendapat perawat junior lain di grup pesan ruangan terlebih dahulu sebelum memutuskan apakah perlu melapor kepada kepala ruangan esok pagi',
    ],
    correct: 0,
    explanation: 'Dalam Kode Etik PPNI maupun ICN, tanggung jawab utama perawat adalah keselamatan klien; menjaga hubungan sejawat tidak pernah berarti menutup-nutupi kondisi impaired practice yang mengancam nyawa pasien.',
  },
  {
    tm: 9,
    topic: 'Prinsip Veracity & Fidelity pada Kesalahan Administrasi Pemeriksaan',
    text: 'Seorang pasien telah berpuasa selama 10 jam untuk pemeriksaan USG abdomen dan laboratorium profil lipid pagi ini sesuai janji perawat shift malam. Namun saat pagi tiba, perawat menyadari formulir pengantar laboratorium lupa dikirim ke instalasi lab sehingga jadwal pengambilan darah tertunda 2 jam. Sikap perawat yang mencerminkan integritas, Veracity, dan pemulihan Fidelity adalah…',
    options: [
      'Mengakui keterlambatan formulir secara jujur dan meminta maaf, mengoordinasikan prioritas sampel cito ke lab, lalu memastikan pasien segera makan',
      'Menjelaskan kepada pasien bahwa antrean laboratorium sedang padat pagi ini agar pasien tidak kecewa terhadap kinerja tim perawat shift malam sebelumnya',
      'Mempersilakan pasien minum teh manis hangat dahulu untuk mengurangi lemas sambil menunggu petugas laboratorium datang mengambil darah profil lipidnya',
      'Meminta perawat shift malam yang sudah pulang untuk menelepon dan menjelaskan sendiri alasan keterlambatan pengiriman formulir pengantar ke pasien',
      'Menjadwalkan ulang seluruh pemeriksaan profil lipid keesokan paginya saja tanpa memberi tahu pasien mengenai formulir pengantar yang terlambat dikirim',
    ],
    correct: 0,
    explanation: 'Integritas dan Veracity menuntut pengakuan jujur atas kendala yang terjadi tanpa menyalahkan pihak lain, disertai langkah korektif cepat untuk memenuhi komitmen layanan kepada pasien (Fidelity & Accountability).',
  },
  {
    tm: 9,
    topic: 'Carol Gilligan Ethics of Care vs Etika Keadilan Formal',
    text: 'Seorang ibu tunggal yang merawat anaknya di ruang rawat anak tampak menangis dan terlambat 15 menit kembali ke ruangan saat jam pergantian penunggu karena harus mengantar anak bungsunya ke penitipan tetangga. Aturan tata tertib keamanan RS menyatakan bahwa penunggu yang terlambat dilarang masuk sampai jam besuk sore. Pendekatan perawat yang memadukan kepatuhan tata tertib dengan Ethics of Care (Carol Gilligan) adalah…',
    options: [
      'Memvalidasi situasi ibu secara empatik, mengoordinasikan izin masuk khusus dengan petugas keamanan, dan membantu menyusun jadwal dukungan keluarga',
      'Menerapkan tata tertib keamanan secara seragam tanpa pengecualian agar seluruh keluarga penunggu lain melihat keadilan prosedural rumah sakit',
      'Mengizinkan ibu masuk diam-diam melalui pintu darurat belakang bangsal tanpa berkoordinasi dengan petugas keamanan agar prosesnya cepat selesai',
      'Meminta ibu menunggu di lobi hingga jam besuk sore sambil meyakinkannya bahwa perawat ruangan sudah cukup berpengalaman menenangkan anak menangis',
      'Membuat surat peringatan administratif terlebih dahulu di meja jaga agar keterlambatan penunggu tercatat resmi sebelum membahas izin masuk dengan keamanan',
    ],
    correct: 0,
    explanation: 'Ethics of Care (Carol Gilligan) menekankan kepekaan terhadap konteks relasional, kerentanan unik klien, dan empati manusiawi dalam menerapkan aturan, sehingga aturan tetap melayani kesejahteraan pasien.',
  },
  {
    tm: 9,
    topic: 'Kerahasiaan Medis (Confidentiality) vs Permintaan Pihak Ketiga/Atasan Kerja Pasien',
    text: 'Seorang manajer perusahaan menelepon langsung ke meja jaga perawat ruang penyakit dalam dan meminta perawat menyebutkan diagnosis lengkap serta hasil tes serologi karyawannya yang sedang dirawat inap dengan alasan "perusahaan yang menanggung biaya asuransi tambahan karyawan tersebut". Tindakan perawat yang paling tepat secara etis dan legal adalah…',
    options: [
      'Menolak sopan memberi data lewat telepon serta menjelaskan bahwa informasi medis hanya dibuka lewat prosedur rekam medis dengan izin tertulis pasien',
      'Menyebutkan diagnosis utama secara lisan saja tanpa merinci hasil laboratorium serologi sebagai kompromi karena perusahaan adalah penjamin biaya rawat',
      'Meminta manajer mengirimkan foto kartu identitas perusahaan via pesan singkat terlebih dahulu sebelum membacakan ringkasan diagnosis lewat telepon',
      'Menyampaikan perkiraan lama hari rawat dan daftar obat pasien tanpa menyebutkan nama diagnosis pasti agar perusahaan dapat mengatur jadwal kerja',
      'Mengarahkan manajer tersebut untuk menanyakan langsung hasil tes serologi kepada petugas administrasi kasir rawat inap yang mengurus klaim asuransi',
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
      'Karena kombinasi detail waktu, lokasi, kendaraan, dan kondisi klinis spesifik memudahkan publik mengidentifikasi pasien (triangulasi identitas)',
      'Karena setiap pembahasan kasus klinis di media sosial tetap dilarang kecuali bila perawat menyertakan sumber referensi jurnal ilmiah yang relevan',
      'Karena status kehamilan pasien hanya boleh disampaikan melalui siaran pers resmi bagian humas rumah sakit setelah mendapat izin kepala IGD',
      'Karena perawat seharusnya menunggu minimal tujuh hari pascakecelakaan sebelum membagikan kronologi kejadian secara anonim untuk edukasi publik',
      'Karena pelanggaran terjadi semata-mata akibat penyebutan jenis kendaraan dan jam kejadian, sementara status kehamilan pasien tidak bersifat rahasia',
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
      'Melakukan tindakan life-saving sesuai protokol anafilaktik lalu merujuk/melapor, namun menolak eksisi lipoma jinak dan menjadwalkannya saat dokter ada',
      'Melakukan stabilisasi anafilaktik dan sekaligus mengekskisi lipoma kecil tersebut bila pasien menandatangani persetujuan tindakan medis secara sukarela',
      'Menunda pemberian epinefrin pada pasien syok anafilaktik sampai dokter Puskesmas dapat dihubungi melalui panggilan video untuk memberi mandat tertulis',
      'Hanya memberikan oksigenasi nasal kanul tanpa obat darurat pada pasien pertama lalu merujuk kedua pasien sekaligus ke rumah sakit kabupaten malam itu',
      'Melakukan eksisi lipoma secara cepat terlebih dahulu untuk mengurangi antrean Puskesmas sebelum memulai tata laksana syok anafilaktik yang lebih kompleks',
    ],
    correct: 0,
    explanation: 'Kewenangan khusus keadaan darurat dalam UU No. 17/2023 hanya berlaku strictly untuk tindakan penyelamatan nyawa/mencegah kecacatan (life-saving) saat tenaga medis tidak ada, dan tidak berlaku untuk tindakan elektif non-darurat.',
  },
  {
    tm: 10,
    topic: 'Pelimpahan Wewenang Delegatif vs Mandat — Analisis Tanggung Gugat',
    text: 'Seorang dokter spesialis anestesi memberikan pelimpahan wewenang tertulis secara mandat kepada perawat ICU untuk melakukan titrasi kecepatan syringe pump norepinefrin sesuai rentang target MAP ≥ 65 mmHg. Namun, perawat salah mengatur kecepatan pompa menjadi tiga kali lipat dari batas maksimal protokol tertulis karena tidak memverifikasi layar pompa, sehingga pasien mengalami krisis hipertensi dan aritmia. Bagaimana analisis pertanggungjawaban hukum atas kejadian tersebut?',
    options: [
      'Walau berstatus mandat di bawah supervisi dokter, perawat tetap bertanggung gugat secara hukum atas kelalaian teknis yang menyimpang dari SOP/instruksi',
      'Seluruh pertanggungjawaban hukum sepenuhnya melekat pada dokter anestesi karena dalam pelimpahan mandat penerima mandat bebas dari tanggung gugat pribadi',
      'Tanggung gugat hanya beralih kepada perawat apabila status pelimpahan wewenang sejak awal berbentuk delegatif dan bukan pelimpahan mandat tertulis',
      'Tanggung jawab hukum dialihkan kepada kepala instalasi pemeliharaan alat medis apabila kalibrasi syringe pump belum dilakukan dalam enam bulan terakhir',
      'Kesalahan titrasi obat vasoaktif pada pasien kritis secara otomatis diklasifikasikan sebagai risiko medis murni sehingga tidak menimbulkan tanggung gugat',
    ],
    correct: 0,
    explanation: 'Dalam pelimpahan mandat, dokter bertanggung jawab atas indikasi dan instruksi medisnya, tetapi perawat pelaksana tetap bertanggung gugat secara hukum apabila melakukan kelalaian teknis yang menyimpang dari instruksi tertulis dan SOP.',
  },
  {
    tm: 10,
    topic: 'Pembuktian 4 Unsur Negligence (4D) dalam Sengketa Pasien Jatuh',
    text: 'Seorang pasien lansia berusia 78 tahun yang mendapat terapi diuretik intravena dan sedatif ringan telah teridentifikasi memiliki skor Risiko Jatuh Tinggi (Morse Fall Scale = 65) saat masuk bangsal. Namun, perawat tidak memasang gelang penanda risiko jatuh, membiarkan pagar tempat tidur terbuka, dan tidak merespons bel panggilan pasien yang ingin ke kamar mandi selama 25 menit, hingga akhirnya pasien turun sendiri, terjatuh, dan mengalami fraktur kolum femoris. Dalam kerangka 4D Negligence, bagaimana terpenuhinya keempat unsur tersebut?',
    options: [
      'Keempat unsur terpenuhi: Duty (hubungan asuhan), Dereliction (abaikan SOP jatuh), Direct Causation (pasien turun sendiri lalu jatuh), Damage (fraktur)',
      'Unsur Direct Causation tidak terpenuhi karena keputusan pasien untuk turun sendiri dari tempat tidur memutus hubungan sebab-akibat dengan tugas perawat',
      'Hanya unsur Duty dan Damage yang terpenuhi, sementara unsur Dereliction gugur apabila beban kerja bangsal sedang padat saat pasien menekan bel panggilan',
      'Unsur Dereliction baru dianggap terpenuhi secara hukum apabila perawat terbukti sengaja mendorong pasien atau memindahkan tempat tidur tanpa rem terkunci',
      'Kejadian fraktur pada usia 78 tahun dikategorikan sebagai risiko osteoporosis alami sehingga unsur Damage dalam sengketa kelalaian medis tidak berlaku',
    ],
    correct: 0,
    explanation: 'Kasus ini memenuhi keempat unsur 4D secara lengkap karena risiko sudah teridentifikasi (foreseeable), standar pencegahan jatuh diabaikan (breach/dereliction), dan penyimpangan tersebut berhubungan kausal langsung (direct causation) dengan cedera fraktur (damage).',
  },
  {
    tm: 10,
    topic: 'Alur Pemeriksaan Majelis Disiplin Profesi (MDP) & Mediasi dalam UU No. 17/2023',
    text: 'Keluarga seorang pasien yang mengalami komplikasi infeksi luka operasi merasa tidak puas lalu langsung mendatangi kantor kepolisian untuk melaporkan perawat ruangan dengan tuduhan tindak pidana kelalaian berat, tanpa pernah berdialog dengan pihak rumah sakit. Mengacu pada ketentuan penyelesaian sengketa dalam UU No. 17 Tahun 2023 tentang Kesehatan, bagaimana mekanisme hukum yang tepat seharusnya berjalan?',
    options: [
      'Penyidikan pidana wajib meminta rekomendasi Majelis Disiplin Profesi (MDP) atas standar profesi terlebih dahulu, dengan mengutamakan jalur mediasi',
      'Kepolisian dapat langsung memproses penyidikan pidana sambil berjalan paralel tanpa memerlukan rekomendasi tertulis dari Majelis Disiplin Profesi',
      'Sengketa dugaan kelalaian keperawatan hanya dapat diperiksa oleh dewan etik organisasi profesi PPNI dan tidak pernah boleh masuk ranah hukum negara',
      'Jalur mediasi alternatif hanya berlaku untuk sengketa administrasi tagihan rumah sakit dan tidak diterapkan pada dugaan kelalaian tindakan klinis',
      'Rekomendasi Majelis Disiplin Profesi hanya diperlukan bagi dokter spesialis, sedangkan tenaga keperawatan langsung tunduk pada pemeriksaan pengadilan umum',
    ],
    correct: 0,
    explanation: 'UU No. 17/2023 melindungi ketertiban hukum kesehatan dengan mewajibkan rekomendasi Majelis Disiplin Profesi (MDP) sebagai pintu gerbang penilaian standar profesi sebelum proses pidana, serta mengedepankan mediasi restoratif.',
  },
  {
    tm: 10,
    topic: 'Informed Consent pada Pasien Gawat Darurat Tanpa Keluarga Pendamping',
    text: 'Seorang korban kecelakaan beruntun dibawa oleh warga ke IGD dalam kondisi syok perdarahan intraabdomen berat dan penurunan kesadaran (GCS 7), tanpa kartu identitas dan belum ada satu pun anggota keluarga yang dapat dihubungi. Tim medis dan keperawatan harus segera melakukan tindakan resusitasi invasif dan operasi penyelamatan nyawa dalam hitungan menit. Bagaimana status hukum Informed Consent pada situasi ini?',
    options: [
      'Tindakan life-saving darurat dapat langsung dilakukan tanpa izin tertulis (pengecualian hukum darurat), disertai dokumentasi lengkap dan penjelasan ke keluarga nanti',
      'Tim IGD wajib meminta dua orang warga pengantar menandatangani formulir persetujuan operasi sementara sebagai pengganti wali sah pasien secara hukum',
      'Resusitasi cairan boleh langsung diberikan, namun tindakan pembedahan invasif tetap wajib menunggu konfirmasi tertulis minimal dari petugas kepolisian setempat',
      'Tim bedah hanya diperbolehkan memulai operasi darurat setelah komite etik rumah sakit menerbitkan surat keputusan kolektif dalam rapat luar biasa',
      'Pengecualian persetujuan tindakan medis dalam kondisi darurat hanya berlaku untuk tindakan non-invasif dan tidak mencakup prosedur operasi penyelamatan nyawa',
    ],
    correct: 0,
    explanation: 'Dalam hukum kesehatan (UU 17/2023), pada kondisi gawat darurat untuk menyelamatkan nyawa/mencegah kecacatan ketika pasien tidak sadar dan keluarga tidak ada, persetujuan tindakan dikecualikan agar pertolongan tidak terlambat.',
  },
  {
    tm: 10,
    topic: 'Integritas Rekam Medis Elektronik (RME) & Audit Trail Hukum',
    text: 'Setelah terjadi komplikasi extravasasi cairan kemoterapi pada punggung tangan pasien pukul 14.00 WIB, seorang perawat baru menyadari bahwa dirinya belum mendokumentasikan hasil observasi kondisi infus sejak pukul 10.00 WIB. Rekan kerjanya menyarankan agar perawat masuk ke sistem Rekam Medis Elektronik (RME) dan mengubah jam input seolah-olah observasi telah dilakukan rutin setiap jam sejak pagi. Mengapa tindakan manipulasi waktu mundur tanpa tanda late-entry tersebut sangat berbahaya secara hukum?',
    options: [
      'Karena RME menyimpan jejak audit waktu aktual; manipulasi mundur merusak pembelaan hukum sebagai pemalsuan dokumen, seharusnya menulis "Late Entry" jujur',
      'Karena perubahan waktu input pada RME hanya sah secara hukum apabila mendapat persetujuan lisan dari kepala ruangan dalam batas waktu 24 jam setelah shift',
      'Karena observasi infus kemoterapi yang telah terlewat sebaiknya tidak perlu ditambahkan lagi ke dalam RME agar tidak menimbulkan inkonsistensi urutan jam',
      'Karena sistem RME secara teknis hanya menerima tambahan catatan susulan apabila dilakukan oleh dokter penanggung jawab pelayanan dan bukan perawat primer',
      'Karena pencatatan mundur diperbolehkan untuk tindakan rutin selama perawat benar-benar memeriksa tangan pasien secara visual walau lupa mencatatnya pagi itu',
    ],
    correct: 0,
    explanation: 'Jika terjadi keterlambatan dokumentasi, prosedur hukum yang sah adalah menuliskan "Late Entry" (pencatatan susulan) secara jujur dengan mencantumkan jam tindakan terjadi dan jam aktual pencatatan dibuat—bukan memanipulasi seolah-olah ditulis tepat waktu.',
  },
  {
    tm: 10,
    topic: 'Batas Legalitas SIPP & Praktik di Luar Lokasi Izin Fasilitas Kesehatan',
    text: 'Seorang perawat Ners memiliki STR seumur hidup yang sah serta dua SIPP aktif di Rumah Sakit A dan Klinik B. Suatu ketika, pemilik Klinik C (tempat perawat tersebut belum memiliki SIPP) memintanya bekerja rutin tiga kali seminggu menggantikan perawat yang resign selama enam bulan ke depan tanpa mengurus SIPP di Klinik C. Berdasarkan regulasi perizinan praktik UU No. 17 Tahun 2023 & PP No. 28 Tahun 2024, bagaimana status hukum praktik rutin di Klinik C tersebut?',
    options: [
      'Tidak sah secara hukum karena SIPP mengikat spesifik pada lokasi fasilitas yang tertera di izin, sehingga praktik rutin tanpa SIPP Klinik C melanggar aturan',
      'Sah secara hukum selama perawat telah memegang STR seumur hidup nasional dan jumlah total tempat praktiknya tidak melebihi batas tiga fasilitas kesehatan',
      'Sah secara sementara hingga enam bulan penuh cukup dengan melampirkan surat tugas internal dari pemilik Klinik C tanpa menerbitkan SIPP baru di PTSP',
      'Sah selama perawat tersebut tidak melakukan tindakan invasif mandiri dan seluruh kegiatannya di Klinik C hanya berupa pengkajian serta edukasi pasien',
      'Tidak sah semata-mata karena perawat sudah memiliki dua SIPP aktif, sebab regulasi terbaru hanya mengizinkan maksimal dua tempat praktik per tenaga kesehatan',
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
      'Menyusun analisis risiko keselamatan berbasis data kasus bangsal anak lalu mengajukannya lewat kepala ruang dan komite mutu untuk pengadaan pompa infus',
      'Mengatur pergantian pemakaian dua pompa infus yang ada secara bergilir tiap beberapa jam antarbalita tanpa perlu melaporkan kekurangan alat ke manajemen RS',
      'Mengedukasi orang tua pasien balita tentang keterbatasan fasilitas rumah sakit agar mereka dapat mempertimbangkan rujukan mandiri ke rumah sakit swasta lain',
      'Menyampaikan keluhan kekurangan pompa infus secara informal saat pergantian shift tanpa mendokumentasikan insiden risiko kelebihan cairan di laporan mutu',
      'Menunggu jadwal akreditasi rumah sakit tahunan berikutnya agar usulan pengadaan pompa infus pediatrik dimasukkan sekaligus bersama daftar inventaris ruangan',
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
      'Menyuarakan kehendak pasien dengan dokumen penolakan sah dan alat bantu komunikasi non-verbal (Langsung), sekaligus mengawal Autonomy di rapat etik (Etis)',
      'Mengikuti keputusan anak sulung sementara waktu sebagai wali pengganti karena pasien mengalami gangguan bicara pascastroke, lalu mendiskusikannya keesokan hari',
      'Hanya menyerahkan berkas penolakan tertulis pasien kepada dokter tanpa memfasilitasi verifikasi ulang kehendak pasien secara langsung melalui komunikasi non-verbal',
      'Meminta komite etik mengambil alih seluruh komunikasi dengan keluarga tanpa melibatkan pasien karena kondisi disartria dianggap menghilangkan kapasitas otonomi',
      'Menunda seluruh perawatan paliatif rutin ruangan sampai anak sulung dan anggota keluarga lain sepakat secara tertulis mengenai rencana kemoterapi agresif',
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
      'Memvalidasi pengkajian perawat junior, mendampingi penyusunan tren data WSD dalam format SBAR, lalu melakukan konfirmasi ulang profesional ke dokter bedah',
      'Menyarankan perawat junior tetap melaksanakan pelepasan WSD sesuai instruksi awal agar hubungan kerja dengan dokter spesialis tidak semakin tegang di bangsal',
      'Mengambil alih kasus sepenuhnya dan meminta perawat junior tidak ikut berbicara lagi kepada dokter spesialis agar ia terlindung dari tekanan psikologis',
      'Mencatat keberatan perawat junior di buku laporan internal perawat saja sambil menunggu jadwal visite rutin dokter bedah keesokan paginya tanpa konfirmasi ulang',
      'Menyampaikan keluhan atas nada ketus dokter bedah langsung ke direksi rumah sakit terlebih dahulu sebelum mengonfirmasi data klinis undulasi selang WSD pasien',
    ],
    correct: 0,
    explanation: 'Strategi Dukungan Sejawat (06) memperkuat moral courage perawat junior melalui bimbingan senior, sedangkan Kolaborasi Interprofesional (05) memastikan argumen advokasi disampaikan secara berbasis bukti dan terstruktur (SBAR).',
  },
  {
    tm: 11,
    topic: 'Advokasi Eksistensial (Sally Gadow) vs Paternalisme Terselubung',
    text: 'Seorang pasien perempuan berusia 42 tahun dengan kanker payudara stadium awal ditawari dua opsi medis yang secara ilmiah memiliki angka harapan hidup setara: mastektomi total atau lumpektomi (bedah konservasi payudara) dilanjutkan radioterapi. Seorang perawat berkata: "Ibu tidak usah pikir panjang, ikuti saja pilihan saya yaitu mastektomi total karena menurut pribadi saya itu paling praktis, Ibu tidak perlu membaca brosur opsi lumpektomi." Mengapa ucapan perawat ini melanggar hakikat advokasi?',
    options: [
      'Karena perawat jatuh pada paternalisme yang menutup informasi alternatif, padahal advokasi sejati memberdayakan pasien memilih sesuai nilai hidupnya',
      'Karena perawat seharusnya merekomendasikan opsi lumpektomi dan radioterapi secara sepihak sebagai prosedur yang lebih modern secara estetika bagi pasien',
      'Karena penyampaian brosur informasi pilihan terapi kanker hanya boleh dilakukan setelah pasien menandatangani surat persetujuan tindakan di poliklinik bedah',
      'Karena ucapan tersebut hanya melanggar etika apabila pilihan mastektomi total terbukti memiliki angka kesembuhan lebih rendah dibandingkan terapi konservasi',
      'Karena dalam konsep advokasi eksistensial Sally Gadow, perawat dilarang berdiskusi mengenai alternatif pengobatan bersama pasien sebelum operasi selesai',
    ],
    correct: 0,
    explanation: 'Advokasi bukanlah paternalisme ("saya putuskan apa yang terbaik untuk Anda"), melainkan pemberdayaan (empowerment) agar pasien memahami seluruh opsi secara jernih dan menentukan pilihannya sendiri secara otonom.',
  },
  {
    tm: 11,
    topic: 'Advokasi pada Pasien Anak & Kejujuran Sesuai Usia (Assent)',
    text: 'Seorang anak berusia 9 tahun yang dirawat karena leukemia akut akan menjalani tindakan aspirasi sumsum tulang (BMP) dengan anestesi lokal. Orang tua meminta perawat membohongi anak tersebut dengan mengatakan bahwa ia "hanya akan difoto biasa dan tidak akan disuntik sama sekali" agar anak mau masuk ke ruang tindakan. Ditinjau dari prinsip advokasi anak dan hubungan saling percaya, langkah perawat yang paling tepat adalah…',
    options: [
      'Mengedukasi orang tua bahwa kebohongan merusak trust jangka panjang anak, lalu menyiapkan anak jujur sesuai usia dengan bermain terapeutik dan pereda nyeri',
      'Menuruti permintaan orang tua untuk mengatakan tindakan hanya berupa foto biasa demi menghormati kewenangan penuh orang tua sebagai pemegang consent anak',
      'Menjelaskan seluruh detail teknis penusukan jarum tulang secara medis langsung kepada anak tanpa mendiskusikan pendekatannya terlebih dahulu dengan orang tua',
      'Menunda prosedur aspirasi sumsum tulang hingga anak berusia cukup dewasa untuk memberikan persetujuan tindakan mandiri tanpa rasa cemas terhadap suntikan',
      'Mengalihkan penjelasan kepada perawat lain saat masuk ruang tindakan agar perawat utama tidak perlu menjawab pertanyaan anak mengenai ada tidaknya suntikan',
    ],
    correct: 0,
    explanation: 'Mengadvokasi pasien anak mencakup menghormati kebutuhan anak akan kejujuran yang sesuai usianya (pediatric assent & trust), mempersiapkan koping anak lewat bermain terapeutik, dan mengoptimalkan pereda nyeri.',
  },
  {
    tm: 11,
    topic: 'Advokasi Kebijakan (02) — Perlindungan Rasio Staf & Keselamatan Asuhan',
    text: 'Di sebuah unit perawatan intensif neonatus (NICU), lonjakan pasien bayi prematur berventilator menyebabkan satu orang perawat harus memegang 6 bayi kritis sekaligus per shift (jauh melampaui standar aman 1:1 atau 1:2), sehingga waktu respons alarm saturasi mulai terlambat. Bagaimana tim perawat NICU menjalankan Advokasi Kebijakan (02) secara profesional dan efektif?',
    options: [
      'Mendokumentasikan data ketergantungan pasien, respons alarm, dan standar rasio, lalu mengusulkan realokasi staf atau pengaturan kapasitas ke bidang keperawatan',
      'Tetap menerima seluruh rujukan bayi kritis tambahan tanpa melapor agar citra kesigapan unit NICU di mata manajemen rumah sakit tetap terjaga dengan baik',
      'Meningkatkan batas ambang bunyi alarm monitor saturasi sementara agar frekuensi bunyi alarm berkurang dan perawat lebih fokus menyelesaikan dokumentasi',
      'Menolak secara sepihak seluruh transfer bayi baru dari ruang bersalin tanpa melalui koordinasi tertulis dengan kepala instalasi dan direktur pelayanan medis',
      'Membagi sebagian tugas pemantauan tanda vital bayi berventilator kepada keluarga penunggu agar beban pengawasan perawat berkurang selama lonjakan pasien',
    ],
    correct: 0,
    explanation: 'Advokasi kebijakan di tingkat organisasi dilakukan dengan menyajikan bukti kuantitatif/klinis hubungan rasio staf terhadap keselamatan pasien melalui jalur struktural resmi, tanpa pernah menelantarkan pasien yang sedang dirawat.',
  },
  {
    tm: 11,
    topic: 'Moral Courage Perawat saat Menghadapi Tekanan Pemulangan Dini Pasien Belum Stabil',
    text: 'Seorang pasien pasca-perdarahan saluran cerna atas dijadwalkan pulang sore ini karena pertimbangan efisiensi lama hari rawat, namun pada pengkajian pukul 13.00 perawat mendapati pasien kembali mengeluh pusing saat duduk, konjungtiva pucat, nadi meningkat dari 82×/m menjadi 114×/m, dan keluar feses hitam cair (melena) segar 250 mL. Tindakan perawat yang mencerminkan karakteristik Moral Courage dan Advokasi Langsung adalah…',
    options: [
      'Menahan sementara pemulangan, memosisikan tirah baring aman, mendokumentasikan melena objektif, dan menghubungi DPJP via SBAR untuk evaluasi ulang Hb',
      'Tetap menyelesaikan proses pemulangan sesuai rencana pagi sambil berpesan kepada keluarga agar segera kembali ke IGD jika pusing pasien berlanjut di rumah',
      'Memberikan tambahan minum air putih dan obat oral pelindung lambung terlebih dahulu, lalu menunda pelaporan ke DPJP sampai hasil observasi jam 17.00',
      'Meminta keluarga pasien sendiri yang menyampaikan keluhan feses hitam kepada bagian administrasi rawat inap agar surat pulang dapat dibatalkan secara resmi',
      'Hanya mencatat frekuensi nadi 114×/menit di lembar observasi harian tanpa menunda proses pemulangan karena kewenangan membatalkan pulang ada pada DPJP',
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
      'Menjelaskan hierarki wali sah (pasangan sah), memfasilitasi family conference bersama DPJP dan komite etik, sambil menjaga terapi standar hingga ada keputusan tertulis',
      'Langsung menetapkan status DNR berdasarkan permintaan lisan istri sah semata tanpa perlu melibatkan adik kandung maupun mengadakan konferensi keluarga',
      'Memenuhi tuntutan adik kandung secara sepihak dengan mencabut pertimbangan DNR demi menghindari potensi gugatan hukum terhadap rumah sakit di kemudian hari',
      'Meminta istri dan adik kandung menyelesaikan perbedaan pendapat mereka sendiri di luar ICU lalu kembali menyerahkan surat keputusan final ke meja perawat',
      'Menghentikan terapi suportif dasar secara bertahap sambil menunggu konsensus keluarga tercapai dalam pertemuan rutin komite etik minggu berikutnya',
    ],
    correct: 0,
    explanation: 'Ketika pasien tidak lagi kompeten dan terjadi perbedaan pendapat di dalam keluarga, tim mengacu pada kedudukan keluarga inti yang sah secara hukum sembari memfasilitasi family conference bersama DPJP dan komite etik berdasarkan SOP tertulis RS.',
  },
  {
    tm: 12,
    topic: 'LKM 3 Kasus 1 (DNR ICU) — Pencabutan/Peninjauan Ulang Status DNR oleh Pasien Sadar',
    text: 'Seorang pasien penyakit paru kronis tahap akhir yang masih sadar penuh telah menandatangani formulir DNR resmi bersama DPJP kemarin pagi. Namun malam ini saat mengalami sesak napas yang memberat, pasien memegang tangan perawat dan berkata dengan jelas: "Sus, saya berubah pikiran, tolong bantu saya sepenuhnya termasuk pasang alat bantu napas kalau napas saya berhenti." Bagaimana status hukum permintaan terbaru pasien tersebut?',
    options: [
      'Keputusan DNR dapat dicabut kapan saja oleh pasien yang kompeten; perawat menghormati kehendak baru itu, melapor DPJP untuk revisi status, dan memberi pertolongan penuh',
      'Formulir DNR tertulis kemarin tetap berlaku mengikat secara hukum sampai pasien bersama keluarga inti menandatangani akta pembatalan di depan komite etik RS',
      'Perubahan keinginan pasien saat sesak napas dianggap reaksi panik sesaat sehingga status DNR tetap dipertahankan hingga evaluasi psikiatri esok pagi',
      'Perawat hanya boleh memberikan oksigen masker tanpa intubasi karena formulir DNR yang telah diregistrasi dalam rekam medis tidak dapat diubah pada shift malam',
      'Pencabutan status DNR memerlukan persetujuan tertulis dari seluruh anggota keluarga yang kemarin turut menjadi saksi penandatanganan formulir awal pasien',
    ],
    correct: 0,
    explanation: 'Informed refusal / keputusan DNR bukanlah kontrak mati yang mengikat sepihak: pasien yang kompeten berhak mencabut atau mengubah keputusan DNR-nya kapan saja, dan kehendak terbaru pasien wajib segera ditindaklanjuti.',
  },
  {
    tm: 12,
    topic: 'LKM 3 Kasus 2 (Diagnosis Kanker Stadium IV) — Pertanyaan Langsung Pasien kepada Perawat',
    text: 'Pada LKM 3 Kasus 2, keluarga Ny. 47 tahun (kanker ovarium stadium IV, prognosis 3–6 bulan) telah berpesan agar diagnosis dirahasiakan. Saat perawat sedang merapikan infus, Ny. 47 tahun menatap mata perawat dan bertanya langsung: "Sus, jujur saja pada saya, apakah hasil pemeriksaan kemarin menunjukkan kanker saya sudah menyebar parah dan umur saya tinggal sebentar?" Respons komunikasi perawat yang paling tepat tanpa berbohong namun tetap menjaga kolaborasi tim adalah…',
    options: [
      'Menggali persepsi dan kesiapan pasien secara empatik tanpa berbohong, lalu segera memfasilitasi pertemuan DPJP bersama pasien dan keluarga untuk penjelasan utuh',
      'Menjawab menenangkan bahwa hasil pemeriksaan menunjukkan perbaikan ringan agar pasien tetap bersemangat sesuai pesan keluarga yang merawatnya setiap hari',
      'Langsung menyebutkan secara rinci diagnosis kanker stadium IV dan perkiraan sisa usia 3–6 bulan saat itu juga di samping tempat tidur sebelum memanggil dokter',
      'Mengalihkan pembicaraan ke jadwal obat dan menyarankan pasien menanyakan sendiri langsung kepada keluarganya karena perawat tidak berwenang membahas hasil lab',
      'Menjawab bahwa perawat sama sekali belum membaca berkas hasil patologi kemarin supaya terhindar dari konflik antara permintaan keluarga dan pertanyaan pasien',
    ],
    correct: 0,
    explanation: 'Respons tersebut menjaga prinsip Veracity (tidak berbohong), menerapkan tahap penggalian persepsi/kesiapan pasien (Invitation/Perception dalam SPIKES), serta menggerakkan koordinasi tim medis-keluarga untuk penyampaian diagnosis yang bertanggung jawab.',
  },
  {
    tm: 12,
    topic: 'LKM 3 Kasus 2 (Diagnosis Kanker Stadium IV) — Mediasi Budaya Keluarga Kolektif vs Otonomi Pasien',
    text: 'Dalam konteks masyarakat Indonesia yang memiliki budaya kekeluargaan kolektif kuat, keinginan keluarga pada LKM 3 Kasus 2 untuk menyembunyikan diagnosis kanker sebenarnya lahir dari niat kasih sayang melindungi pasien dari guncangan batin. Strategi komunikasi perawat untuk mengubah penolakan keluarga menjadi dukungan kolaboratif bagi pasien adalah…',
    options: [
      'Memvalidasi niat kasih sayang keluarga dahulu, lalu menjelaskan risiko cemas terisolasi dan mengajak penyampaian bertahap yang hangat bersama tim dan keluarga',
      'Menyatakan secara tegas kepada keluarga bahwa pasal hukum kesehatan melarang mereka ikut campur dalam penyampaian diagnosis medis kepada pasien dewasa',
      'Menyetujui permintaan keluarga untuk menyembunyikan diagnosis sepanjang masa rawat inap sebagai bentuk penghormatan penuh terhadap nilai budaya kolektif setempat',
      'Meminta pasien dan keluarga berdiskusi sendiri tanpa kehadiran tenaga kesehatan agar keputusan keterbukaan informasi tetap mengikuti adat istiadat keluarga',
      'Menyerahkan brosur tertulis tentang kanker ovarium stadium IV secara diam-diam di meja pasien tanpa perlu melakukan mediasi ulang bersama anggota keluarga',
    ],
    correct: 0,
    explanation: 'Memvalidasi niat kasih sayang keluarga terlebih dahulu menurunkan sikap defensif keluarga, sehingga keluarga bersedia bekerja sama dengan tim kesehatan dalam menyampaikan informasi secara bertahap dan suportif.',
  },
  {
    tm: 12,
    topic: 'LKM 3 Kasus 3 (Overdosis Asam Tranexamat 10×) — Pencegahan Sistemik Medication Error di Bangsal',
    text: 'Belajar dari tragedi LKM 3 Kasus 3 di mana Perawat Rina menyuntikkan 5.000 mg (10 ampul @500 mg) asam tranexamat akibat tulisan medication chart yang buruk dan kelelahan shift panjang, Komite Keselamatan Pasien RS melakukan Root Cause Analysis (RCA). Rekomendasi perbaikan sistem (system redesign) yang paling efektif mencegah terulangnya insiden serupa adalah…',
    options: [
      'Standarisasi resep elektronik jelas, aturan red-flag double check independen bila dosis >2 ampul/vial, serta pengaturan batas jam kerja shift yang aman',
      'Menjatuhkan sanksi surat peringatan keras kepada perawat pelaksana dan mewajibkan pelatihan ulang 7 Benar tanpa mengubah format catatan obat maupun jam shift',
      'Menetapkan kebijakan agar seluruh penyuntikan obat antiperdarahan di ruang rawat inap hanya boleh dilakukan langsung oleh dokter jaga ruangan setiap shift',
      'Mengganti seluruh sediaan ampul 500 mg di rumah sakit dengan dosis tunggal yang jauh lebih kecil tanpa membangun sistem verifikasi silang resep elektronik',
      'Mewajibkan perawat menandatangani surat pernyataan kesanggupan ganti rugi pribadi apabila terjadi kesalahan baca tulisan tangan pada medication chart bangsal',
    ],
    correct: 0,
    explanation: 'Pendekatan Root Cause Analysis (RCA) dalam keselamatan pasien memperbaiki akar laten sistem: kejelasan penulisan resep, kebijakan red-flag jumlah ampul (>2 ampul wajib double check/konfirmasi), dan manajemen kelelahan kerja.',
  },
  {
    tm: 12,
    topic: 'LKM 3 Kasus 3 (Overdosis Asam Tranexamat 10×) — Pertanggungjawaban Hukum Korporasi RS vs Individu',
    text: 'Pada LKM 3 Kasus 3, keluarga pasien yang masuk ICU akibat kejang pasca-overdosis asam tranexamat 10× lipat mengajukan tuntutan ganti rugi biaya perawatan ICU dan pemulihan. Pihak manajemen RS mencoba lepas tangan dengan menyatakan bahwa "kesalahan tersebut murni tanggung jawab pribadi Perawat Rina sehingga RS tidak wajib menanggung biaya ICU pasien." Mengapa argumen manajemen RS tersebut tidak tepat menurut hukum kesehatan (UU No. 17 Tahun 2023)?',
    options: [
      'Karena doktrin corporate/vicarious liability dalam UU 17/2023 mewajibkan RS bertanggung jawab atas kerugian kelalaian nakes, apalagi faktor sistem kerja turut andil',
      'Karena dalam UU 17/2023 seluruh kesalahan pemberian obat di rumah sakit membebaskan tenaga kesehatan individu sepenuhnya dari evaluasi disiplin profesi',
      'Karena pertanggungjawaban rumah sakit hanya berlaku jika pasien merupakan peserta jaminan kesehatan swasta dan tidak berlaku untuk pasien pembiayaan umum',
      'Karena komplikasi kejang pasca-pemberian obat secara otomatis menjadi tanggung jawab pabrik farmasi pembuat ampul asam tranexamat sebelum ditanggung rumah sakit',
      'Karena manajemen rumah sakit wajib menanggung biaya ICU hanya apabila perawat pelaksana terbukti tidak memiliki STR aktif saat melakukan penyuntikan obat',
    ],
    correct: 0,
    explanation: 'UU No. 17/2023 menegaskan tanggung jawab hukum rumah sakit atas kerugian akibat kelalaian tenaga kesehatan yang bekerja di dalamnya, apalagi bila kegagalan tata kelola sistem kerja RS menjadi faktor kontributor.',
  },
  {
    tm: 12,
    topic: 'LKM 3 Kasus 4 (Video TikTok Ruang Operasi) — Pembongkaran Argumen "Kebebasan Berekspresi"',
    text: 'Pada LKM 3 Kasus 4, tenaga kesehatan yang mengunggah video menari di ruang operasi saat proses persalinan pasien sedang berlangsung membela diri dengan mengatakan bahwa "membuat video di TikTok adalah hak asasi kebebasan berekspresi setiap warga negara." Mengapa argumen tersebut gugur secara etis dan konstitusional/hukum?',
    options: [
      'Karena saat berdinas di ruang klinis, kebebasan berekspresi dibatasi secara sah oleh kewajiban melindungi hak privasi, martabat, dan keselamatan pasien',
      'Karena regulasi rumah sakit melarang seluruh tenaga kesehatan memiliki akun media sosial aktif apa pun meskipun digunakan di luar jam dinas dan di rumah',
      'Karena pembuatan konten hiburan di ruang tindakan sebenarnya dibenarkan sepanjang wajah pasien tidak tersorot langsung oleh kamera dan tidak menyebut nama',
      'Karena hak kebebasan berekspresi hanya gugur apabila pasien yang sedang menjalani persalinan mengajukan gugatan perdata tertulis ke pengadilan negeri',
      'Karena pelanggaran utamanya hanyalah penggunaan ponsel pribadi di ruang steril tanpa izin humas, bukan menyangkut martabat maupun hak privasi pasien',
    ],
    correct: 0,
    explanation: 'Dalam hukum dan etika profesi, hak kebebasan berekspresi seseorang tidak pernah boleh melanggar hak asasi orang lain (hak privasi, kerahasiaan medis, martabat, dan keselamatan pasien) serta ikatan kewajiban profesional.',
  },
  {
    tm: 12,
    topic: 'LKM 3 Kasus 4 — Dampak Institusional & Krisis Kepercayaan Publik',
    text: 'Selain sanksi etik-disiplin terhadap individu pembuat video pada LKM 3 Kasus 4, apa dampak sistemik paling serius dari viralnya konten tidak etis di ruang persalinan/operasi terhadap pelayanan kesehatan masyarakat secara luas?',
    options: [
      'Menimbulkan krisis kepercayaan publik sehingga pasien rentan dan ibu hamil merasa takut mengakses layanan persalinan aman karena khawatir privasinya dieksploitasi',
      'Meningkatnya biaya operasional ruang operasi rumah sakit akibat kewajiban mengganti seluruh perangkat komunikasi medis yang digunakan oleh tim bedah',
      'Berkurangnya jumlah mahasiswa kesehatan yang berminat mengambil peminatan kamar bedah semata-mata karena aturan larangan membawa ponsel semakin diperketat',
      'Dampak sistemik terbatas pada penurunan rating ulasan daring rumah sakit terkait selama beberapa minggu tanpa memengaruhi perilaku pencarian pengobatan warga',
      'Kewajiban seluruh rumah sakit menutup akses pendampingan keluarga di ruang bersalin secara permanen guna mencegah kebocoran dokumentasi tindakan medis',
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
      'Tahapan berduka bersifat dinamis dan non-linier; stresor kehilangan baru dapat memicu kembalinya fase Anger sehingga perlu penerimaan tenang dan dukungan koping',
      'Pasien sebenarnya belum pernah mencapai fase Acceptance sejati dua bulan lalu karena secara teoretis fase penerimaan bersifat final dan tidak bisa mundur lagi',
      'Kemunculan kemarahan setelah fase penerimaan menandakan transisi langsung menuju berduka patologis kronis yang memerlukan rujukan farmakoterapi psikiatri',
      'Perilaku membanting buku menunjukkan pasien memasuki fase Bargaining terselubung untuk menunda jadwal operasi perbaikan fistula akses vaskulernya hari ini',
      'Perawat perlu langsung mengonfrontasi pasien bahwa kemarahannya tidak rasional agar pasien segera sadar dan kembali tenang pada tahap Acceptance sebelumnya',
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
      'Kesiapan untuk Berduka yang Lebih Mendalam (NANDA 00285) karena klien menunjukkan motivasi aktif dan pola koping konstruktif menuju resolusi duka sehat',
      'Berduka Maladaptif (NANDA 00301) karena klien masih merasakan kesedihan dan rasa rindu yang berulang hingga bulan keempat pascakepergian istrinya',
      'Risiko Berduka Maladaptif (NANDA 00302) karena keterlibatan klien pada kelompok dukungan komunitas menandakan ketergantungan emosional pada pihak luar',
      'Penyangkalan Tidak Efektif karena keinginan merapikan jadwal makan anak dianggap sebagai upaya menghindari rasa sedih akibat kehilangan pasangan hidupnya',
      'Koping Keluarga Menurun karena klien memilih mencari kelompok dukungan di luar rumah alih-alih menyimpan seluruh perasaan dukanya secara mandiri di rumah',
    ],
    correct: 0,
    explanation: 'NANDA 00285 (Kesiapan untuk Berduka yang Lebih Mendalam / Promosi Kesehatan) ditegakkan ketika klien yang mengalami kehilangan menunjukkan keinginan dan langkah konstruktif untuk memproses dukanya menuju pemulihan.',
  },
  {
    tm: 13,
    topic: 'Studi Kasus TM 13 — Janda 58 Tahun (7 Bulan Pasca-Kehilangan Suami)',
    text: 'Pada studi kasus resmi slide TM 13, seorang perempuan berusia 58 tahun telah kehilangan suaminya 7 bulan yang lalu. Saat dikunjungi perawat, klien masih tampak sangat murung, mengalami insomnia kronis, nafsu makan turun drastis, jarang keluar kamar, dan berkata bahwa hidupnya terasa hampa karena selama 35 tahun pernikahan seluruh urusan rumah tangga dan sosial selalu bergantung penuh pada almarhum suaminya. Mengapa klien pada kasus ini mengalami hambatan berat menuju tahap Acceptance, dan apa intervensi NIC yang paling tepat?',
    options: [
      'Ketergantungan peran tinggi dan sempitnya dukungan sosial memicu Berduka Maladaptif; intervensi memadukan NIC Dukungan Berduka dan Peningkatan Koping bertahap',
      'Faktor usia 58 tahun merupakan penyebab tunggal hambatan duka sehingga intervensi difokuskan penuh pada terapi nutrisi tinggi kalori dan obat tidur rutin',
      'Durasi tujuh bulan masih tergolong fase Denial awal sehingga perawat cukup melakukan observasi pasif tanpa melatih kemandirian peran sosial maupun rumah tangga',
      'Klien perlu segera diminta menyingkirkan seluruh barang kenangan almarhum suami agar proses pelepasan ikatan emosional berlangsung cepat menuju Acceptance',
      'Intervensi NIC difokuskan pada pembatasan pembicaraan mengenai almarhum suami setiap kunjungan supaya klien tidak terus-menerus mengingat masa lalu pernikahannya',
    ],
    correct: 0,
    explanation: 'Dari 8 faktor yang memengaruhi berduka, sifat hubungan yang sangat bergantung (high dependency relationship) dan minimnya aktivitas sosial membuat kehilangan pasangan sekaligus meruntuhkan peran harian klien, sehingga butuh fasilitasi duka dan pemberdayaan koping bertahap.',
  },
  {
    tm: 13,
    topic: 'Anticipatory Grief (Berduka Antisipatif) — Risiko Pelepasan Ikatan Prematur',
    text: 'Keluarga dari seorang pasien koma berkepanjangan di ruang rawat intensif telah melalui proses berduka antisipatif (anticipatory grief) selama dua bulan. Pada minggu kesembilan, perawat memperhatikan bahwa keluarga mulai sangat jarang berkunjung, tidak lagi mengajak bicara atau menyentuh tangan pasien saat datang, dan berbicara seolah-olah pasien sudah tiada. Risiko psikososial apa yang sedang terjadi pada proses anticipatory grief tersebut, dan bagaimana peran perawat?',
    options: [
      'Terjadi pelepasan ikatan emosional prematur sebelum pasien wafat; perawat mendampingi keluarga menjaga kehadiran hangat sekaligus kesiapan koping realistis',
      'Keluarga telah mencapai resolusi berduka antisipatif secara sehat sehingga perawat perlu mendukung pengurangan frekuensi kunjungan demi mencegah kelelahan emosional',
      'Kondisi tersebut menandakan keluarga masih terjebak pada fase Denial sehingga perawat harus menegaskan ulang prognosis terminal pasien dengan bahasa lebih keras',
      'Perilaku menjauh merupakan mekanisme perlindungan wajar pada pasien koma yang tidak lagi membutuhkan stimulasi sentuhan maupun kehadiran suara keluarganya',
      'Perawat perlu membatasi interaksi langsung keluarga dengan pasien dan mengalihkan seluruh dukungan psikososial kepada sesi konseling pascakematian saja nanti',
    ],
    correct: 0,
    explanation: 'Meskipun anticipatory grief membantu keluarga bersiap menghadapi kehilangan, apabila berlangsung lama dapat memicu risiko pelepasan ikatan prematur (keluarga menjauh saat pasien masih hidup dan masih butuh sentuhan/kehadiran keluarga).',
  },
  {
    tm: 13,
    topic: 'Perceived Loss vs Actual Loss pada Pasien Pensiun & Penyakit Kronis',
    text: 'Seorang mantan kepala sekolah berusia 61 tahun yang baru pensiun dan didiagnosis hipertensi ringan mengeluh merasa tidak berharga, mudah tersinggung, dan merasa tidak lagi dihormati oleh orang sekitar, meskipun secara finansial tabungannya sangat cukup dan kondisi fisiknya bugar. Tetangganya menganggap keluhan tersebut mengada-ada karena tidak ada anggota keluarga atau harta yang hilang. Analisis konsep kehilangan (TM 13) yang paling tepat digunakan perawat adalah…',
    options: [
      'Klien mengalami Perceived Loss pada aspek diri (peran, status, harga diri) yang berdampak nyata secara psikologis sehingga perlu validasi empatik dan peran baru',
      'Klien mengalami Actual Loss kategori objek eksternal karena berakhirnya masa dinas otomatis menghilangkan fasilitas jabatan dan lingkungan kerja sehari-harinya',
      'Respons emosional klien belum tergolong kehilangan menurut konsep keperawatan karena tidak disertai kematian orang terdekat maupun hilangnya fungsi organ fisik',
      'Keluhan mudah tersinggung semata-mata merupakan efek fisiologis diagnosis hipertensi ringan sehingga cukup ditangani lewat edukasi diet rendah garam dan obat',
      'Klien mengalami Anticipatory Grief terhadap proses penuaan sehingga intervensi terbaik adalah menasihatinya agar bersyukur atas kondisi finansial yang sudah mapan',
    ],
    correct: 0,
    explanation: 'Perceived loss (kehilangan yang dirasakan secara internal/subjektif, seperti hilangnya peran sosial, wibawa, atau rasa percaya diri saat pensiun) memicu respons berduka nyata yang wajib divalidasi dan difasilitasi adaptasinya oleh perawat.',
  },
  {
    tm: 13,
    topic: 'Menghadapi Fase Anger (Kemarahan) yang Diarahkan kepada Perawat',
    text: 'Seorang suami yang istrinya baru saja didiagnosis mengalami kegagalan organ multipel di ICU berkata dengan nada tinggi kepada perawat: "Kenapa dari kemarin infus dan alat-alat ini tidak membuat istri saya sadar?! Kalian semua di sini kerjanya lambat sekali!" Padahal seluruh terapi dan pemantauan telah dijalankan tepat waktu sesuai standar. Respons terapeutik perawat yang memahami mekanisme fase Anger (Kübler-Ross) adalah…',
    options: [
      'Tetap tenang dan non-defensif karena memahami marah itu proyeksi cemas, memvalidasi perasaan suami, lalu menjelaskan perkembangan perawatan secara terstruktur',
      'Menunjukkan lembar catatan tindakan lengkap secara tegas agar suami menyadari seluruh prosedur sudah tepat waktu dan segera menarik kembali tuduhan kelambatan',
      'Meminta suami meninggalkan ruang tunggu ICU terlebih dahulu hingga emosinya mereda sepenuhnya sebelum tim perawat bersedia memberikan penjelasan perkembangan',
      'Menyetujui keluhan suami secara umum bahwa proses pemulihan memang lambat agar perdebatan segera berakhir tanpa perlu membahas kondisi gagal organ istrinya',
      'Mengalihkan sepenuhnya komunikasi dengan suami kepada dokter spesialis karena perawat pelaksana sebaiknya tidak menanggapi ekspresi kemarahan keluarga pasien',
    ],
    correct: 0,
    explanation: 'Pada fase Anger, keluarga sering memproyeksikan rasa tidak berdaya kepada staf terdekat; sikap tenang, non-defensif, dan empatik perawat meredakan eskalasi emosi dan membuka ruang komunikasi terapeutik.',
  },
  {
    tm: 13,
    topic: 'Kepekaan Budaya dalam Ekspresi Berduka (Cultural Grief Expression)',
    text: 'Di sebuah ruang rawat inap, terdapat dua keluarga yang baru saja kehilangan anggota keluarganya pada malam yang sama. Keluarga pertama berasal dari latar budaya yang mengekspresikan duka dengan menangis meratap keras bersama kerabat, sedangkan keluarga kedua berasal dari latar budaya yang memandang ketabahan harus ditunjukkan dengan sikap diam tenang tanpa meneteskan air mata di depan orang luar. Bagaimana penilaian dan tindakan keperawatan yang peka budaya (culturally congruent grief care)?',
    options: [
      'Memahami keduanya ekspresi duka valid sesuai norma budaya; memfasilitasi ruang privat bagi keluarga pertama serta hadir suportif bagi keluarga kedua tanpa menghakimi',
      'Mendorong keluarga kedua agar segera mengekspresikan tangisan di ruang perawatan karena sikap diam tenang selalu menandakan penyangkalan duka yang tidak sehat',
      'Meminta keluarga pertama menahan suara ratapan demi ketenangan bangsal sekaligus menilai mereka berisiko lebih tinggi mengalami berduka maladaptif dibanding keluarga kedua',
      'Menerapkan protokol pendampingan duka yang seragam bagi kedua keluarga tanpa membedakan latar budaya agar pelayanan keperawatan dianggap objektif dan adil',
      'Mengurangi kehadiran perawat pada keluarga kedua karena sikap tenang mereka menandakan kebutuhan dukungan psikososial sudah terpenuhi secara mandiri oleh keluarga',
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
      'Kejadian 1 konflik sebaya setara, sedangkan Kejadian 2 bullying (relasional, fisik barang, cyberbullying) karena sengaja menyakiti, berulang, dan timpang kuasa',
      'Kejadian 1 termasuk bullying verbal sementara karena melibatkan adu argumen keras di kelas, sedangkan Kejadian 2 hanya kenakalan digital tanpa kontak fisik',
      'Kedua kejadian sama-sama termasuk kategori bullying ringan karena sama-sama menimbulkan ketidaknyamanan emosional pada siswa di lingkungan sekolah menengah',
      'Kejadian 2 hanya memenuhi unsur cyberbullying melalui grup obrolan, sementara melarang teman berbicara dan menyembunyikan tas bukan bagian dari pola perundungan',
      'Kejadian 2 belum dapat diklasifikasikan sebagai bullying berat selama orang tua siswa pendiam belum mengajukan laporan resmi dan tidak ada cedera fisik terlihat',
    ],
    correct: 0,
    explanation: 'Inti pembeda bullying (LKM 4) adalah adanya kesengajaan merugikan, repetisi (berulang selama dua bulan), dan ketidakseimbangan kuasa/kekuatan (kelompok 5 siswa populer vs 1 siswa pendiam), baik melalui pengucilan relasional maupun media digital.',
  },
  {
    tm: 14,
    topic: 'Asuhan Terpadu Korban Bullying dengan Gejala Psikosomatis & Penolakan Sekolah',
    text: 'Seorang siswi kelas VII SMP (13 tahun) dibawa ibunya ke Puskesmas karena setiap Senin sampai Jumat pagi selalu mengeluh mual hebat, nyeri ulu hati, dan gemetar saat hendak memakai seragam sekolah, namun keluhan fisik tersebut hilang saat hari libur. Pemeriksaan fisik abdomen dan laboratorium dalam batas normal. Saat perawat mengajak siswi tersebut berbicara secara empat mata di ruang PKPR yang aman, siswi menangis dan mengaku diejek fisiknya setiap hari di grup angkatan dan di kantin sekolah. Langkah intervensi keperawatan yang paling komprehensif adalah…',
    options: [
      'Memvalidasi trauma siswi, mengkaji kecemasan/keamanan jiwa, mengedukasi dukungan komunikasi keluarga, dan berkolaborasi rahasia dengan BK/UKS untuk menghentikan bullying',
      'Menjelaskan kepada ibu bahwa keluhan mual bersifat psikogenik ringan sehingga cukup diberikan vitamin penambah nafsu makan dan latihan relaksasi sebelum berangkat sekolah',
      'Menjaga kerahasiaan total dengan tidak memberi tahu orang tua maupun pihak sekolah sama sekali sambil hanya melatih siswi mengabaikan ejekan teman sebayanya di kantin',
      'Menyarankan ibu segera mengajukan surat izin belajar dari rumah selama satu semester penuh agar keluhan nyeri ulu hati mereda tanpa melibatkan pihak guru BK sekolah',
      'Memfokuskan intervensi pada terapi simtomatik keluhan lambung terlebih dahulu di Puskesmas selama sebulan sebelum mempertimbangkan pengkajian ulang masalah perundungan',
    ],
    correct: 0,
    explanation: 'Keluhan psikosomatis pagi hari (school refusal) adalah manifestasi fisik dari kecemasan/trauma bullying; penanganannya menuntut konseling terapeutik korban, edukasi pola asuh suportif keluarga, dan intervensi lingkungan sekolah.',
  },
  {
    tm: 14,
    topic: '6 Langkah Dasar Remaja Mengatasi Bullying — Meluruskan Sikap Victim-Blaming',
    text: 'Saat seorang siswa SMP memberanikan diri melapor (*speak up*) bahwa dirinya diancam dan diperas uang sakunya secara berulang oleh kakak kelas di belakang kantin, seorang oknum dewasa justru berkata: "Kamu sih jalan sendirian lewat belakang kantin dan kelihatan lemah, makanya jangan cengeng, lawan saja sendiri!" Ditinjau dari 4 Faktor Pemicu dan 6 Langkah Dasar pada materi LKM 4, mengapa respons tersebut sangat merusak upaya pencegahan *bullying*?',
    options: [
      'Karena victim-blaming dan anjuran melawan sendiri mengabaikan ketimpangan kuasa, mematikan keberanian speak up, serta memperparah trauma psikologis korban',
      'Karena anjuran melawan sendiri hanya tepat diterapkan pada perundungan verbal di media sosial dan kurang sesuai bila pelaku berasal dari tingkat kelas berbeda',
      'Karena dalam 6 Langkah Dasar LKM 4 korban memang seharusnya menghindari area kantin sepenuhnya dahulu sebelum melapor kepada guru atau orang tua di sekolah',
      'Karena respons tersebut sebenarnya efektif membangun ketahanan mental remaja namun kurang tepat apabila disampaikan sebelum orang tua korban dipanggil ke sekolah',
      'Karena masalah pemerasan uang saku di belakang kantin tergolong konflik disiplin biasa sehingga tidak memerlukan perlindungan sistemik dari otoritas sekolah',
    ],
    correct: 0,
    explanation: 'Dalam bullying terdapat ketidakseimbangan kuasa (power imbalance) sehingga korban tidak berada pada posisi setara untuk "melawan sendiri"; keberanian melapor ke otoritas sekolah justru adalah langkah benar yang wajib dilindungi.',
  },
  {
    tm: 14,
    topic: 'Intervensi Keperawatan Jiwa pada Pelaku Bullying & Keluarga Pelaku',
    text: 'Dalam program kolaborasi Puskesmas dan SMP untuk menangani seorang siswa remaja yang berulang kali menjadi pelaku intimidasi verbal dan *cyberbullying*, perawat kesehatan jiwa melakukan pengkajian keluarga dan menemukan bahwa siswa tersebut sering menerima hukuman fisik keras serta makian verbal di rumah setiap kali nilai ujiannya turun. Pendekatan intervensi keperawatan yang tepat terhadap pelaku dan keluarganya adalah…',
    options: [
      'Menegakkan konsekuensi disiplin edukatif yang jelas, memberi konseling regulasi emosi dan empati bagi remaja, serta mengedukasi pola asuh tanpa kekerasan di rumah',
      'Membebaskan remaja pelaku dari sanksi disiplin sekolah karena perilaku intimidasinya terbukti merupakan dampak langsung dari kekerasan pola asuh di lingkungan keluarga',
      'Menfokuskan sanksi skorsing tegas kepada remaja pelaku saja di sekolah tanpa mengintervensi dinamika komunikasi orang tua karena urusan rumah di luar kewenangan UKS',
      'Mempertemukan pelaku dan korban dalam satu ruangan secara langsung pada sesi pertama untuk bermaafan sebelum pelaku mendapatkan pelatihan regulasi emosi maupun empati',
      'Mengarahkan konseling hanya pada peningkatan strategi belajar remaja agar nilai ujiannya membaik sehingga orang tuanya tidak lagi memberikan hukuman keras di rumah',
    ],
    correct: 0,
    explanation: 'Perspektif keperawatan kesehatan jiwa pada LKM 4 menangani pelaku secara akuntabel sekaligus terapeutik: menghentikan perilaku agresif, membangun empati/regulasi emosi, dan memutus rantai kekerasan dalam pola asuh keluarga.',
  },
  {
    tm: 14,
    topic: 'Sinergi 5 Pihak (Sekolah, Keluarga, Masyarakat, Nakes, & Inovasi Digital) dalam LKM 4',
    text: 'Sebuah SMP telah memasang poster anti-bullying di koridor sekolah, tetapi insiden perundungan di luar gerbang sekolah dan di grup media sosial tetap tinggi karena orang tua acuh terhadap aktivitas gawai anak, warung sekitar sekolah membiarkan siswa berkumpul mengintimidasi adik kelas, dan belum ada alur rujukan konseling ke Puskesmas. Berdasarkan analisis Faktor Pemicu ke-4 pada LKM 4, mengapa program sekolah tersebut belum berhasil?',
    options: [
      'Karena pencegahan tidak cukup parsial di sekolah, melainkan butuh sinergi 5 pihak: Sekolah, Keluarga, Masyarakat sekitar, Layanan Kesehatan, dan Inovasi Digital',
      'Karena poster anti-bullying di koridor sekolah perlu diganti seluruhnya dengan pemasangan kamera pengawas di gerbang sekolah tanpa melibatkan warga maupun Puskesmas',
      'Karena pencegahan perundungan di luar jam pelajaran sepenuhnya merupakan tanggung jawab orang tua di rumah dan bukan bagian dari jejaring kolaborasi sekolah',
      'Karena program anti-bullying baru dapat berjalan efektif apabila seluruh siswa SMP dilarang menggunakan gawai dan media sosial hingga lulus jenjang menengah pertama',
      'Karena fokus utama pencegahan seharusnya diarahkan pada pemberian sanksi denda bagi pemilik warung sekitar dibandingkan membangun alur konseling bersama tenaga kesehatan',
    ],
    correct: 0,
    explanation: 'Resume LKM 4 menegaskan bahwa bullying terjadi lintas ruang (sekolah, rumah/gawai digital, lingkungan masyarakat), sehingga solusinya wajib melibatkan kolaborasi terpadu 5 elemen: sekolah, keluarga, masyarakat, tenaga kesehatan, dan inovasi digital.',
  },
  {
    tm: 14,
    topic: 'Integrasi Praktik Berduka LKM 4 — Remaja dengan Kehilangan Orang Tua & Penurunan Akademik',
    text: 'Seorang siswa SMP berusia 14 tahun yang kehilangan ayahnya dua bulan lalu akibat serangan jantung mendadak tampak sering melamun di kelas, nilai ulangannya turun, dan mudah menangis ketika guru menanyakan tugas rumah. Beberapa teman sekelasnya mulai mengejeknya sebagai "anak cengeng dan pemalas". Tindakan kolaboratif perawat UKS/Puskesmas bersama guru yang mengintegrasikan Bagian A (Asuhan Berduka) dan Bagian B (Pencegahan Bullying) LKM 4 adalah…',
    options: [
      'Memberi pendampingan duka individual bersama ibu, mengoordinasikan penyesuaian beban belajar suportif dengan guru, serta mengintervensi kelas menumbuhkan empati',
      'Memfokuskan intervensi pada teguran disiplin terhadap teman yang mengejek saja sambil tetap mewajibkan siswa mengejar ketertinggalan nilai agar fokusnya kembali',
      'Menyarankan siswa mengambil cuti belajar penuh selama dua bulan ke depan di rumah supaya terhindar dari ejekan teman sekelas dan tekanan tugas pelajaran sekolah',
      'Mengarahkan siswa segera mengikuti bimbingan belajar tambahan setiap sore untuk memperbaiki nilai ulangannya agar tidak lagi mendapat julukan pemalas dari teman',
      'Menunggu hingga enam bulan pascakehilangan ayah sebelum memberikan konseling duka terstruktur karena reaksi menangis dan melamun masih dianggap wajar pada remaja',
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
      'Segera mengomunikasikan potensi kontradiksi terapi via SBAR bersama apoteker klinis dan kedua dokter sebelum obat diberikan agar regimen nyeri disesuaikan aman',
      'Tetap memberikan obat NSAID dosis pertama sesuai instruksi tertulis konsulen nyeri, lalu memantau ketat produksi urine pasien selama 24 jam sebelum melapor ulang',
      'Menunda sendiri pemberian NSAID tanpa menghubungi konsulen nyeri maupun apoteker klinis karena instruksi spesialis jantung dinilai memiliki prioritas klinis lebih tinggi',
      'Menyerahkan sepenuhnya evaluasi interaksi obat kepada apoteker ruangan pada jadwal rekonsiliasi besok pagi agar tidak melampaui kewenangan profesi medis di CPPT',
      'Memberikan separuh dosis NSAID yang diinstruksikan sebagai jalan tengah sementara sambil menuliskan catatan kecil di lembar CPPT untuk dibaca saat visite siang',
    ],
    correct: 0,
    explanation: 'Perawat dan apoteker klinis yang berkolaborasi aktif menelaah CPPT (Domain 2 Roles & Domain 4 Teamwork) berfungsi sebagai jaring pengaman yang mencegah bahaya siloed care/fragmentasi resep antar-spesialis.',
  },
  {
    tm: 15,
    topic: 'Aplikasi Komunikasi SBAR & TBAK pada Situasi Kritis Sepsis Maternal',
    text: 'Pada pukul 02.00 dini hari, seorang ibu pascapersalinan hari ke-2 mengalami demam menggigil 39,4°C, tekanan darah turun menjadi 85/50 mmHg, nadi 128×/m, frekuensi napas 28×/m, dan lokia berbau busuk. Perawat menghubungi dokter spesialis obstetri melalui telepon. Urutan pelaporan dan konfirmasi instruksi yang paling akurat mencerminkan standar komunikasi interprofesional (Domain 3 IPEC) adalah…',
    options: [
      'Melaporkan terstruktur via SBAR (Situasi syok/sepsis, Background persalinan H+2, Assessment TTV/lokia, Recommendation resusitasi/antibiotik) lalu TBAK instruksi',
      'Menyampaikan kronologi persalinan secara rinci dari pembukaan awal dahulu baru melaporkan tekanan darah terakhir, lalu langsung menyiapkan infus sebelum menutup telepon',
      'Mengirimkan foto lembar observasi tanda vital melalui pesan singkat ke dokter spesialis terlebih dahulu lalu menunggu balasan tertulis sebelum memulai tindakan cairan',
      'Melaporkan keluhan demam tinggi dan meminta instruksi antipiretik lewat telepon, sedangkan verifikasi ulang TBAK cukup dilakukan saat visite dokter pukul 07.00 pagi',
      'Menjalankan protokol pemberian cairan pemeliharaan dan kompres hangat mandiri hingga subuh lalu menyampaikan ringkasan SBAR lengkap pada jam kerja dokter spesialis',
    ],
    correct: 0,
    explanation: 'Kombinasi SBAR (untuk menyampaikan urgensi klinis secara padat dan sistematis) serta TBAK/Read-Back (untuk memverifikasi akurasi instruksi verbal darurat) adalah standar emas Domain 3 IPEC.',
  },
  {
    tm: 15,
    topic: 'Shared Decision-Making (Pengambilan Keputusan Bersama) Lintas Profesi & Keluarga',
    text: 'Seorang pasien stroke iskemik mengalami disfagia (gangguan menelan) sedang. Tim interprofesional mengadakan rapat bersama pasien dan istrinya: dokter mengusulkan pemasangan NGT sementara demi mencegah pneumonia aspirasi, terapis wicara/menelan memaparkan hasil latihan menelan bertahap, ahli gizi menghitung kebutuhan cairan dan protein kental, sedangkan perawat menyampaikan bahwa pasien sangat cemas jika dipasang selang hidung karena trauma masa lalu. Bagaimana proses Shared Decision-Making (Domain 1 & 4 IPEC) yang paling tepat dijalankan?',
    options: [
      'Memaparkan manfaat dan risiko transparan, menghormati trauma pasien, lalu menyepakati uji diet tekstur modifikasi terawasi dengan kriteria objektif pemasangan NGT',
      'Menetapkan pemasangan NGT sementara sebagai keputusan final tim medis dengan alasan pencegahan pneumonia aspirasi selalu mengesampingkan kecemasan subjektif pasien',
      'Menyetujui penuh keinginan pasien menolak NGT tanpa menetapkan batas evaluasi objektif asupan kalori dan keamanan menelan demi menghormati prinsip otonomi pasien',
      'Meminta dokter, ahli gizi, dan terapis menelan menyampaikan rekomendasinya masing-masing secara terpisah di kamar pasien agar istri dapat memilih salah satu saran',
      'Menunda keputusan jalur nutrisi selama tiga hari sambil menunggu pasien beradaptasi secara emosional terhadap gagasan pemasangan selang NGT di ruang perawatan',
    ],
    correct: 0,
    explanation: 'Shared decision-making menyatukan kepakaran lintas profesi (dokter, perawat, ahli gizi, terapis) dengan nilai dan preferensi pasien/keluarga untuk menghasilkan rencana asuhan yang aman sekaligus dihormati oleh pasien.',
  },
  {
    tm: 15,
    topic: 'Resolusi Konflik Hierarki & Budaya Keselamatan Pasien dalam Tim Bedah/Klinis',
    text: 'Sebelum insisi operasi орtopedi dimulai, pada prosedur Time-Out Surgical Safety Checklist, perawat sirkuler menyadari bahwa sisi tungkai yang ditandai di kamar rawat adalah lutut KANAN, sedangkan lembar jadwal di papan tulis ruang operasi tertulis lutut KIRI. Ketika perawat menghentikan proses untuk verifikasi, salah satu anggota tim bedah berkata dengan nada kesal: "Jangan menghambat waktu, ikuti saja papan tulis!" Sikap perawat yang mencerminkan Domain 1 (Values/Ethics) dan Domain 4 (Teamwork) IPEC adalah…',
    options: [
      'Tetap tegas namun santun menghentikan insisi (stop the line) sampai tim memverifikasi silang rekam medis, radiologi, dan informed consent untuk cegah salah sisi',
      'Mengikuti arahan tim bedah mengacu papan tulis ruang operasi sambil mencatat perbedaan data tersebut di laporan insiden pascaoperasi untuk evaluasi kepala kamar bedah',
      'Menyetujui dimulainya persiapan insisi sementara perawat sirkuler secara paralel menelepon perawat bangsal untuk mengonfirmasi ulang sisi lutut yang seharusnya dioperasi',
      'Mengacu sepenuhnya pada tanda spidol di kulit lutut kanan pasien tanpa perlu memeriksa ulang foto radiologi maupun formulir informed consent demi menghemat waktu operasi',
      'Menyerahkan keputusan verifikasi sisi operasi sepenuhnya kepada dokter anestesi yang bertugas karena perawat sirkuler hanya bertugas membaca daftar tilik Time-Out',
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
      'Karena kontribusi unik perawat di tim dan CPPT lahir dari data Pengkajian 24 jam, ketajaman Diagnosis respons manusia, Perencanaan, Implementasi, dan Evaluasi',
      'Karena 5 Standar Praktik PPNI berfungsi membatasi peran profesi kesehatan lain agar tidak ikut memberikan masukan dalam penyusunan rencana pemulangan pasien',
      'Karena dalam praktik IPC, perawat hanya diwajibkan menguasai Standar I Pengkajian dan Standar IV Implementasi, sedangkan evaluasi luaran menjadi tugas dokter utama',
      'Karena penerapan 5 Standar Praktik PPNI memungkinkan perawat menggantikan peran apoteker dan ahli gizi ketika anggota tim lain berhalangan hadir saat visite bersama',
      'Karena kelima standar tersebut merupakan persyaratan administratif akreditasi bangsal yang terpisah dari substansi diskusi klinis lintas profesi di ruang rawat inap',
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
      'Mengkaji luka dan TTV akurat, melapor segera via SBAR ke dokter keluarga untuk terapi/rujukan sesuai batas kewenangan legal, serta mengedukasi keluarga berbasis bukti',
      'Melakukan perawatan luka steril dan memberikan antibiotik oral lini pertama sesuai pengalaman klinis lalu melaporkan hasilnya ke dokter keluarga pada kunjungan pekan depan',
      'Menunda pembersihan luka dan langsung meminta keluarga membawa pasien ke IGD rumah sakit sendiri tanpa menyertakan dokumentasi pengkajian luka maupun koordinasi SBAR',
      'Meningkatkan frekuensi ganti balutan menjadi dua kali sehari dengan salep antiseptik tambahan sambil menunggu hasil evaluasi kadar gula darah rutin akhir bulan ini',
      'Mengalihkan pemantauan tanda demam dan perluasan kemerahan luka sepenuhnya kepada fisioterapis yang dijadwalkan mengunjungi pasien keesokan paginya di rumah',
    ],
    correct: 0,
    explanation: 'Tindakan tersebut menyatukan inti Kepmenkes 425/2020 (taat batas Etik-Legal UU 17/2023), ketajaman klinis, manajemen kolaborasi rujukan SBAR lintas profesi (IPC), dan edukasi berbasis bukti.',
  },
  {
    tm: 15,
    topic: 'Evaluasi Mutu Kolaborasi Tim (Debriefing & Quality Improvement Lintas Profesi)',
    text: 'Sebuah tim interprofesional di IGD baru saja selesai menangani kasus resusitasi trauma multipel yang kompleks. Meskipun nyawa pasien berhasil diselamatkan dan dipindahkan ke ruang operasi, selama proses resusitasi tadi sempat terjadi keterlambatan 8 menit dalam penyediaan darah transfusi darurat akibat kesalahpahaman alur permintaan antara perawat IGD, dokter jaga, dan petugas bank darah. Langkah tindak lanjut tim yang paling mencerminkan kematangan Domain 4 IPEC (Teams & Teamwork) adalah…',
    options: [
      'Mengadakan debriefing reflektif lintas unit tanpa menyalahkan pribadi, memetakan titik sumbatan komunikasi, dan menyepakati protokol alur permintaan darah cito',
      'Menutup evaluasi kasus secara langsung karena pasien berhasil selamat ke ruang operasi, sehingga keterlambatan delapan menit dianggap variasi wajar situasi darurat',
      'Meminta masing-masing unit (IGD dan Bank Darah) mengadakan rapat evaluasi internal secara terpisah agar tidak memicu ketegangan komunikasi antarprofesi rumah sakit',
      'Menyusun laporan tertulis khusus yang menunjuk petugas penerima telepon bank darah sebagai penyebab utama keterlambatan untuk ditindaklanjuti bagian kepegawaian',
      'Menambahkan formulir tanda tangan berlapis baru pada setiap permintaan darah darurat tanpa mengevaluasi akar kesalahpahaman komunikasi verbal yang terjadi di IGD',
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
