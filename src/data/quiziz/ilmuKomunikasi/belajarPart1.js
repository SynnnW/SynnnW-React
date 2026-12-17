// src/data/quiziz/ilmuKomunikasi/belajarPart1.js
// 35 Soal Belajar Bagian 1 (Ilmu Komunikasi · Prodi Gizi Klinik):
// - PPT 1: Komunikasi Massa (ilkom-b-001 .. ilkom-b-012) — 12 soal
// - PPT 2: Psikologi Komunikasi (ilkom-b-013 .. ilkom-b-023) — 11 soal
// - PPT 3: Berpikir Kritis & Problem Solving (ilkom-b-024 .. ilkom-b-035) — 12 soal
// Kunci seimbang tepat: 7×A, 7×B, 7×C, 7×D, 7×E (tanpa kunci berurutan sama)
// Pola jawaban: campuran soal beropsi pendek & soal beropsi panjang analitis (seluruh opsi A–E seimbang per soal)

export const ILKOM_BELAJAR_PART_1 = [
  // ===================== PPT 1: KOMUNIKASI MASSA (12 SOAL) =====================
  {
    id: 'ilkom-b-001',
    deckId: 'kommassa',
    topic: 'Komunikasi Massa',
    slideRef: 'PPT 1 · Slide 2–3',
    bloom: 'C2',
    question:
      'Dalam pengantar materi Komunikasi Massa, media massa disebut berfungsi sebagai apa ketika manusia modern tidak lagi hanya mengandalkan pengamatan langsung untuk memahami realitas?',
    options: [
      'Cermin sosial paling objektif',
      'Mata dan telinga ketiga manusia',
      'Pengganti panca indera primer',
      'Filter utama kesadaran kolektif',
      'Jembatan tunggal realitas empiris',
    ],
    correct: 1,
    explanation:
      'Pada slide pengantar Komunikasi Massa, media massa disebut sebagai "mata dan telinga ketiga" manusia modern dalam memahami realitas, menilai benar-salah, serta membentuk cara pandang terhadap dunia.',
    optionExplanations: [
      'Keliru: istilah tersebut bukan metafora yang digunakan pada slide pengantar materi.',
      'Benar: media massa diibaratkan sebagai "mata dan telinga ketiga" karena memperluas jangkauan pengamatan di luar indera langsung.',
      'Keliru: media massa melengkapi pengamatan langsung, bukan menggantikan seluruh panca indera primer.',
      'Keliru: fokus metafora di materi adalah perluasan pengamatan realitas, bukan filter tunggal kesadaran.',
      'Keliru: manusia tetap menggunakan pengamatan langsung selain media massa sebagai sumber informasi.',
    ],
  },
  {
    id: 'ilkom-b-002',
    deckId: 'kommassa',
    topic: 'Komunikasi Massa',
    slideRef: 'PPT 1 · Slide 5–6',
    bloom: 'C2',
    question:
      'Tokoh komunikasi massa yang mendefinisikan komunikasi massa sebagai proses di mana suatu organisasi kompleks dengan bantuan satu atau lebih mesin memproduksi dan mengirimkan pesan kepada khalayak besar, heterogen, dan tersebar adalah siapa?',
    options: [
      'Jalaluddin Rakhmat',
      'Harold D. Lasswell',
      'George Gerbner',
      'John R. Bittner',
      'Joseph R. Dominick',
    ],
    correct: 4,
    explanation:
      'Joseph R. Dominick menekankan peran organisasi kompleks yang memakai satu atau lebih mesin untuk memproduksi dan menyalurkan pesan ke khalayak besar, heterogen, dan tersebar.',
    optionExplanations: [
      'Keliru: Jalaluddin Rakhmat menekankan khalayak tersebar, heterogen, anonim melalui media cetak/elektronis secara serentak dan sesaat.',
      'Keliru: Lasswell merumuskan lima unsur komunikasi (who, what, which, whom, with what effect).',
      'Keliru: Gerbner menyoroti produksi dan distribusi berlandaskan teknologi lembaga dari arus pesan kontinyu.',
      'Keliru: Bittner mendefinisikan secara ringkas sebagai pesan yang dikomunikasikan melalui media massa pada sejumlah besar orang.',
      'Benar: definisi organisasi kompleks dengan bantuan satu atau lebih mesin berasal dari Joseph R. Dominick.',
    ],
  },
  {
    id: 'ilkom-b-003',
    deckId: 'kommassa',
    topic: 'Komunikasi Massa',
    slideRef: 'PPT 1 · Slide 8',
    bloom: 'C2',
    question:
      'Dalam lima unsur komunikasi massa menurut rumus Lasswell, unsur "which" merujuk pada komponen apa dalam proses penyampaian informasi?',
    options: [
      'Saluran atau media massa',
      'Sumber atau komunikator',
      'Khalayak atau audiens luas',
      'Dampak atau efek pesan',
      'Isi atau muatan pesan',
    ],
    correct: 0,
    explanation:
      'Lima unsur komunikasi massa adalah who (komunikator), what (pesan), which (saluran atau media), whom (penerima/khalayak/audien), dan with what effect (efek yang ditimbulkan).',
    optionExplanations: [
      'Benar: unsur "which" (in which channel) menunjukkan saluran atau media yang digunakan menyebarkan pesan.',
      'Keliru: sumber atau komunikator diwakili oleh unsur "who".',
      'Keliru: khalayak, penerima, atau audiens diwakili oleh unsur "whom".',
      'Keliru: dampak atau efek pesan diwakili oleh unsur "with what effect".',
      'Keliru: isi atau muatan pesan diwakili oleh unsur "what".',
    ],
  },
  {
    id: 'ilkom-b-004',
    deckId: 'kommassa',
    topic: 'Komunikasi Massa',
    slideRef: 'PPT 1 · Slide 9–10',
    bloom: 'C3',
    question:
      'Setelah menonton kampanye gizi seimbang di televisi, seorang ibu berdiskusi dengan kader posyandu sebelum akhirnya mengubah menu makan balitanya. Hubungan komunikasi massa dan interpersonal pada kasus ini paling tepat mencerminkan peran apa?',
    options: [
      'Media massa menggantikan komunikasi tatap muka dalam seluruh tahapan perubahan perilaku kesehatan masyarakat.',
      'Komunikasi interpersonal menggugurkan fungsi informasi media massa ketika khalayak meragukan pesan iklan.',
      'Komunikasi massa secara otomatis membentuk perilaku baru tanpa memerlukan penguatan dari interaksi sosial.',
      'Komunikasi interpersonal menjadi variabel intervening antara media massa dan perubahan perilaku.',
      'Media massa membatasi diskusi antarindividu agar interpretasi pesan kesehatan tetap seragam di setiap wilayah.',
    ],
    correct: 3,
    explanation:
      'Slide hubungan komunikasi massa dengan interpersonal menjelaskan tiga pola: komunikasi interpersonal sebagai variabel intervening (perantara) menuju perubahan perilaku, peran saling melengkapi saat menerima/menolak inovasi, dan efek sosialisasi media massa.',
    optionExplanations: [
      'Keliru: media massa tidak menggantikan tatap muka, melainkan bekerja saling melengkapi.',
      'Keliru: diskusi dengan kader justru memperkuat dan menjembatani pesan media, bukan menggugurkannya.',
      'Keliru: pada praktik perubahan perilaku, paparan media massa biasanya tetap membutuhkan perantara interpersonal.',
      'Benar: komunikasi interpersonal (diskusi dengan kader) menjadi variabel intervening antara pesan TV dan tindakan nyata ibu.',
      'Keliru: media massa justru sering memicu bahan percakapan dan sosialisasi pada tingkat interpersonal.',
    ],
  },
  {
    id: 'ilkom-b-005',
    deckId: 'kommassa',
    topic: 'Komunikasi Massa',
    slideRef: 'PPT 1 · Slide 11',
    bloom: 'C2',
    question:
      'Berdasarkan tabel perbandingan Komunikasi Massa dengan Komunikasi Interpersonal, pasangan karakteristik yang tepat dimiliki oleh Komunikasi Massa adalah yang mana?',
    options: [
      'Interactive, face to face, feedback tinggi',
      'One way, face to face, ubah perilaku',
      'One way, interposed, ubah pengetahuan',
      'Interactive, interposed, atasi seleksi tinggi',
      'One way, kecepatan rendah, feedback tinggi',
    ],
    correct: 2,
    explanation:
      'Dalam tabel perbedaan: Komunikasi Massa berarus One Way, berkonteks Interposed (diperantarai media), feedback rendah, kemampuan mengatasi seleksi rendah, kecepatan menjangkau audiens luas tinggi, dan efek dominannya perubahan pengetahuan.',
    optionExplanations: [
      'Keliru: arus interactive, face to face, dan feedback tinggi merupakan ciri komunikasi interpersonal.',
      'Keliru: komunikasi massa berkonteks interposed (bukan face to face) dengan efek utama perubahan pengetahuan.',
      'Benar: komunikasi massa bersifat satu arah (one way), diperantarai media (interposed), dan efektif mengubah pengetahuan.',
      'Keliru: sifat interactive dan kemampuan mengatasi seleksi yang tinggi adalah milik komunikasi interpersonal.',
      'Keliru: komunikasi massa justru memiliki kecepatan tinggi menjangkau audiens luas dengan feedback rendah.',
    ],
  },
  {
    id: 'ilkom-b-006',
    deckId: 'kommassa',
    topic: 'Komunikasi Massa',
    slideRef: 'PPT 1 · Slide 12',
    bloom: 'C2',
    question:
      'Salah satu dari sembilan karakteristik komunikasi massa adalah adanya pihak penyaring, penyunting, dan penentu berita atau konten apa yang layak diterbitkan ke publik. Istilah untuk pihak tersebut adalah apa?',
    options: [
      'Gatekeeper media',
      'Opinion leader',
      'Encoder publik',
      'Moderator arus',
      'Komunikator inti',
    ],
    correct: 0,
    explanation:
      'Gatekeeper (penjaga gerbang informasi) seperti editor, redaktur, atau produser menentukan pesan apa yang lolos, disunting, atau ditahan sebelum disiarkan oleh lembaga media massa.',
    optionExplanations: [
      'Benar: gatekeeper adalah penjaga gerbang informasi yang menyaring dan mengontrol pesan media massa.',
      'Keliru: opinion leader adalah pemuka pendapat di masyarakat yang memengaruhi orang lain lewat interaksi sosial.',
      'Keliru: encoder adalah penyandi pesan secara umum dalam model komunikasi, bukan istilah khusus penyaring redaksi.',
      'Keliru: istilah moderator arus bukan terminologi karakteristik komunikasi massa pada materi.',
      'Keliru: komunikator dalam komunikasi massa bersifat lembaga, sedangkan fungsi penyaring disebut gatekeeper.',
    ],
  },
  {
    id: 'ilkom-b-007',
    deckId: 'kommassa',
    topic: 'Komunikasi Massa',
    slideRef: 'PPT 1 · Slide 13–14',
    bloom: 'C2',
    question:
      'Dalam klasifikasi enam bentuk media komunikasi massa pada materi kuliah, brosur, leaflet, poster, majalah, koran, dan billboard termasuk dalam kelompok media apa?',
    options: [
      'Media elektronik visual',
      'Media digital interaktif',
      'Media audio rekaman',
      'Media siaran terpadu',
      'Media cetak (printing)',
    ],
    correct: 4,
    explanation:
      'Enam bentuk media komunikasi massa dalam materi adalah: (1) Printing (brosur, leaflet, buku, koran, majalah, poster, billboard), (2) Televisi–Film–Video, (3) Radio, (4) Rekaman/Kaset, (5) Internet, dan (6) Cellular Phone.',
    optionExplanations: [
      'Keliru: media elektronik visual mencakup televisi, film, dan video.',
      'Keliru: media digital merujuk pada internet dan perangkat seluler modern.',
      'Keliru: media audio rekaman merujuk pada kaset dan sejenisnya.',
      'Keliru: media siaran merujuk pada radio dan televisi yang dipancarkan via gelombang.',
      'Benar: brosur, leaflet, buku, koran, majalah, poster, dan billboard tergolong bentuk media printing (cetak).',
    ],
  },
  {
    id: 'ilkom-b-008',
    deckId: 'kommassa',
    topic: 'Komunikasi Massa',
    slideRef: 'PPT 1 · Slide 15',
    bloom: 'C3',
    question:
      'Sebuah stasiun televisi menayangkan editorial dan talkshow yang mengupas makna kenaikan harga pangan terhadap risiko gizi kurang pada keluarga prasejahtera. Tayangan tersebut menjalankan fungsi komunikasi massa yang mana?',
    options: [
      'Fungsi hiburan',
      'Fungsi korelasi',
      'Fungsi mobilisasi',
      'Fungsi sosialisasi',
      'Fungsi informasi',
    ],
    correct: 1,
    explanation:
      'Fungsi korelasi/interpretasi bertujuan menjelaskan dan mengaitkan makna suatu peristiwa bagi masyarakat, dengan contoh khas berupa editorial, analisis berita, dan talkshow.',
    optionExplanations: [
      'Keliru: fungsi hiburan bertujuan memberi kesenangan dan mengurangi ketegangan (film, musik, komedi, game show).',
      'Benar: editorial, analisis berita, dan talkshow menjalankan fungsi korelasi atau interpretasi makna peristiwa.',
      'Keliru: fungsi mobilisasi menggerakkan aksi nyata bersama seperti donor darah atau gerakan lingkungan.',
      'Keliru: fungsi sosialisasi menanamkan nilai, norma, dan budaya seperti tayangan budaya dan nasionalisme.',
      'Keliru: fungsi informasi sebatas menyampaikan berita dan data peristiwa tanpa pendalaman tafsir editorial.',
    ],
  },
  {
    id: 'ilkom-b-009',
    deckId: 'kommassa',
    topic: 'Komunikasi Massa',
    slideRef: 'PPT 1 · Slide 15',
    bloom: 'C2',
    question:
      'Ketika media massa melakukan liputan investigasi terhadap dugaan korupsi anggaran program makanan tambahan balita untuk mengawasi kekuasaan dan lingkungan sosial, fungsi komunikasi massa yang bekerja disebut apa?',
    options: [
      'Fungsi edukasi',
      'Fungsi persuasi',
      'Fungsi sosialisasi',
      'Fungsi pengawasan',
      'Fungsi mobilisasi',
    ],
    correct: 3,
    explanation:
      'Fungsi pengawasan (surveillance) atau fungsi "watchdog" berarti media mengawasi lingkungan sosial dan kekuasaan, misalnya melalui liputan investigasi terhadap korupsi.',
    optionExplanations: [
      'Keliru: fungsi edukasi berfokus memberi pengetahuan dan wawasan baru seperti dokumenter dan artikel ilmiah.',
      'Keliru: fungsi persuasi berfokus memengaruhi opini, sikap, dan perilaku seperti iklan dan kampanye.',
      'Keliru: fungsi sosialisasi berfokus menanamkan nilai, norma, dan budaya masyarakat.',
      'Benar: pengawasan (surveillance / watchdog) berperan memantau kekuasaan dan mengungkap penyimpangan publik.',
      'Keliru: fungsi mobilisasi berfokus menggerakkan partisipasi aksi kolektif seperti donor darah.',
    ],
  },
  {
    id: 'ilkom-b-010',
    deckId: 'kommassa',
    topic: 'Komunikasi Massa',
    slideRef: 'PPT 1 · Slide 16',
    bloom: 'C3',
    question:
      'Seorang ahli gizi diundang wawancara radio lokal, tetapi ia berulang kali memakai istilah "hiperglikemia postprandial" dan "indeks glikemik rendah" tanpa padanan sederhana sehingga pendengar awam salah paham. Hambatan yang terjadi adalah apa?',
    options: [
      'Hambatan psikologis akibat prasangka emosional pendengar terhadap profesi tenaga kesehatan.',
      'Hambatan teknis karena kualitas gelombang siaran radio lokal tidak diterima secara jernih.',
      'Hambatan semantik akibat penggunaan istilah teknis yang tidak dipahami masyarakat awam.',
      'Hambatan sosial budaya karena nilai adat daerah bertentangan dengan anjuran diet modern.',
      'Hambatan fisik ekologis karena kebisingan lingkungan rumah tangga mengganggu konsentrasi.',
    ],
    correct: 2,
    explanation:
      'Hambatan semantik (bahasa) timbul akibat perbedaan makna, istilah, atau simbol antara komunikator dan komunikan, seperti penggunaan istilah teknis medis yang tidak dipahami masyarakat awam.',
    optionExplanations: [
      'Keliru: hambatan psikologis berasal dari emosi, prasangka, sikap, atau motivasi penerima pesan.',
      'Keliru: hambatan teknis terjadi akibat gangguan sinyal atau perangkat saluran media.',
      'Benar: istilah teknis tanpa penjelasan sederhana memicu salah tafsir makna, yang merupakan hambatan semantik.',
      'Keliru: hambatan sosial budaya muncul karena perbedaan norma, adat, dan nilai lokal dengan isi pesan.',
      'Keliru: hambatan fisik ekologis disebabkan gangguan lingkungan sekitar seperti suara bising.',
    ],
  },
  {
    id: 'ilkom-b-011',
    deckId: 'kommassa',
    topic: 'Komunikasi Massa',
    slideRef: 'PPT 1 · Slide 16',
    bloom: 'C3',
    question:
      'Sebuah portal berita mengubah sudut pandang liputan mengenai pajak minuman berpemanis agar sejalan dengan kepentingan bisnis pemilik perusahaan medianya. Jenis hambatan komunikasi massa tersebut adalah apa?',
    options: [
      'Hambatan persepsi penafsiran',
      'Hambatan organisasi struktural',
      'Hambatan teknologis digital',
      'Hambatan psikologis audiens',
      'Hambatan sosial dan budaya',
    ],
    correct: 1,
    explanation:
      'Hambatan organisasi (struktural) terjadi di dalam lembaga media ketika kebijakan redaksi atau kepentingan politik/bisnis pemilik media memengaruhi isi dan sudut pandang pesan.',
    optionExplanations: [
      'Keliru: hambatan persepsi terjadi di sisi khalayak saat individu menafsirkan berita sesuai latar belakangnya.',
      'Benar: intervensi kebijakan redaksi atau kepentingan pemilik lembaga media tergolong hambatan organisasi/struktural.',
      'Keliru: hambatan teknologis digital terkait kesenjangan akses internet dan rendahnya literasi digital masyarakat.',
      'Keliru: hambatan psikologis bersumber dari emosi, prasangka, atau motivasi penerima pesan.',
      'Keliru: hambatan sosial budaya timbul karena ketidaksesuaian norma dan adat antara pengirim dan khalayak.',
    ],
  },
  {
    id: 'ilkom-b-012',
    deckId: 'kommassa',
    topic: 'Komunikasi Massa',
    slideRef: 'PPT 1 · Slide 17',
    bloom: 'C3',
    question:
      'Setelah melihat iklan minuman buah siap saji yang tayang berulang kali di televisi, konsumen langsung pergi ke minimarket dan membelinya. Dalam klasifikasi delapan efek komunikasi massa, perubahan ini termasuk jenis efek apa?',
    options: [
      'Efek kognitif karena konsumen memperoleh wawasan baru mengenai kandungan vitamin minuman tersebut.',
      'Efek afektif karena tayangan iklan membangkitkan perasaan senang sesaat saat melihat kemasan produk.',
      'Efek sosial karena media massa membentuk norma kolektif baru dalam pergaulan kelompok masyarakat.',
      'Efek jangka panjang karena paparan media bertahun-tahun mengubah struktur kepribadian konsumen.',
      'Efek konatif karena pesan media mendorong munculnya tindakan atau perilaku nyata berupa pembelian.',
    ],
    correct: 4,
    explanation:
      'Efek konatif (perilaku) adalah efek komunikasi massa yang memengaruhi tindakan atau perilaku nyata khalayak setelah terpapar pesan media, misalnya memutuskan membeli minuman setelah melihat iklan.',
    optionExplanations: [
      'Keliru: efek kognitif berhenti pada peningkatan pengetahuan, pemahaman, atau kesadaran.',
      'Keliru: efek afektif berhenti pada perubahan perasaan, emosi, atau sikap tanpa tindakan nyata.',
      'Keliru: efek sosial merujuk perubahan norma atau tren kolektif masyarakat secara luas.',
      'Keliru: efek jangka panjang terbentuk dari paparan berulang dalam waktu lama seperti anak menjadi agresif.',
      'Benar: keputusan dan tindakan nyata membeli produk setelah melihat iklan merupakan contoh efek konatif.',
    ],
  },

  // ===================== PPT 2: PSIKOLOGI KOMUNIKASI (11 SOAL) =====================
  {
    id: 'ilkom-b-013',
    deckId: 'psikom',
    topic: 'Psikologi Komunikasi',
    slideRef: 'PPT 2 · Slide 3',
    bloom: 'C2',
    question:
      'Manakah rumusan yang paling tepat membedakan konsep "perilaku komunikasi" dari "psikologi komunikasi" berdasarkan materi dasar psikologi dalam ilmu komunikasi?',
    options: [
      'Perilaku komunikasi adalah tindakan verbal-nonverbal menyampaikan pesan, sedangkan psikologi komunikasi mengkaji hubungannya dengan proses psikologis.',
      'Perilaku komunikasi hanya mencakup penyampaian pesan lisan terstruktur, sedangkan psikologi komunikasi hanya mengkaji ekspresi emosi di media sosial.',
      'Perilaku komunikasi merupakan reaksi refleks biologis di luar kesadaran, sedangkan psikologi komunikasi hanya meneliti teknik persuasi iklan komersial.',
      'Perilaku komunikasi dibatasi pada interaksi antarkelompok formal, sedangkan psikologi komunikasi hanya diterapkan pada konseling pasien gangguan jiwa.',
      'Perilaku komunikasi berfokus pada saluran teknologi penyampai pesan, sedangkan psikologi komunikasi berfokus pada struktur organisasi lembaga media.',
    ],
    correct: 0,
    explanation:
      'Perilaku komunikasi adalah segala tindakan/respon menyampaikan dan menerima pesan baik verbal (kata-kata) maupun nonverbal (isyarat, ekspresi, gerak tubuh), sedangkan psikologi komunikasi mempelajari hubungan proses psikologis manusia dengan perilaku komunikasi tersebut.',
    optionExplanations: [
      'Benar: definisi tersebut tepat membedakan tindakan verbal-nonverbal (perilaku komunikasi) dengan kajian hubungan proses psikologisnya (psikologi komunikasi).',
      'Keliru: perilaku komunikasi mencakup verbal maupun nonverbal, dan psikologi komunikasi tidak terbatas pada media sosial.',
      'Keliru: perilaku komunikasi mencakup respon sadar verbal dan nonverbal, bukan sekadar refleks biologis.',
      'Keliru: keduanya berlaku lintas konteks komunikasi sehari-hari, kesehatan, organisasi, maupun massa.',
      'Keliru: saluran teknologi dan struktur media lebih banyak dikaji dalam komunikasi massa dan organisasi.',
    ],
  },
  {
    id: 'ilkom-b-014',
    deckId: 'psikom',
    topic: 'Psikologi Komunikasi',
    slideRef: 'PPT 2 · Slide 5',
    bloom: 'C2',
    question:
      'Seseorang yang sedang diliputi amarah cenderung berbicara dengan nada suara tinggi kepada lawan bicaranya. Fenomena ini merupakan contoh konkret dari aspek hubungan psikologi dengan komunikasi yang mana?',
    options: [
      'Pengaruh faktor budaya eksternal',
      'Prediksi efektivitas iklan produk',
      'Perubahan perilaku lewat kampanye',
      'Psikologi memahami perilaku manusia',
      'Penguatan respon dari lingkungan',
    ],
    correct: 3,
    explanation:
      'Pada aspek pertama tabel hubungan psikologi dengan perilaku dalam ilmu komunikasi, psikologi mempelajari pikiran, emosi, dan motivasi manusia yang memengaruhi cara berbicara—contohnya orang marah berbicara dengan nada tinggi.',
    optionExplanations: [
      'Keliru: marah adalah kondisi emosi internal individu, bukan faktor budaya eksternal.',
      'Keliru: contoh iklan menyentuh emosi berada pada aspek menjelaskan reaksi terhadap pesan.',
      'Keliru: kampanye kesehatan merupakan contoh aspek mengubah perilaku melalui komunikasi.',
      'Benar: contoh orang marah berbicara nada tinggi secara eksplisit menggambarkan aspek psikologi memahami perilaku manusia.',
      'Keliru: penguatan respon dari lingkungan termasuk prinsip operant conditioning atau reinforcement.',
    ],
  },
  {
    id: 'ilkom-b-015',
    deckId: 'psikom',
    topic: 'Psikologi Komunikasi',
    slideRef: 'PPT 2 · Slide 5',
    bloom: 'C3',
    question:
      'Seorang mahasiswa gizi menguasai teori diet diabetes dengan baik, tetapi saat tampil menyuluh di puskesmas suaranya bergetar dan penyampaiannya tersendat karena cemas berlebih. Kasus ini mengilustrasikan prinsip psikologi komunikasi yang mana?',
    options: [
      'Perilaku komunikasi masyarakat hanya dibentuk oleh tekanan norma sosial dan budaya setempat.',
      'Pengetahuan teoritis yang tinggi menjamin efektivitas pesan tanpa dipengaruhi kondisi mental.',
      'Keterampilan komunikasi turut dipengaruhi kondisi psikologis seperti rasa percaya diri dan kecemasan.',
      'Reaksi audiens terhadap pesan kesehatan tidak berkaitan dengan proses persepsi maupun emosi pembicara.',
      'Kampanye kesehatan selalu berhasil mengubah perilaku apabila disampaikan melalui media cetak resmi.',
    ],
    correct: 2,
    explanation:
      'Aspek keenam hubungan psikologi dengan perilaku komunikasi menegaskan bahwa keterampilan komunikasi dipengaruhi kondisi psikologis individu, seperti rasa percaya diri, kecemasan, dan empati.',
    optionExplanations: [
      'Keliru: perilaku komunikasi dipengaruhi kombinasi faktor internal (emosi, motivasi) dan eksternal (sosial, budaya).',
      'Keliru: kasus justru membuktikan bahwa penguasaan materi saja terganggu bila kondisi psikologis cemas.',
      'Benar: rasa percaya diri, kecemasan, dan empati secara langsung memengaruhi cara seseorang berinteraksi dan menyampaikan pesan.',
      'Keliru: proses persepsi, perhatian, dan emosi justru menentukan cara pesan ditafsirkan dan direspons.',
      'Keliru: keberhasilan kampanye memerlukan pendekatan psikologis yang tepat, bukan sekadar jenis media.',
    ],
  },
  {
    id: 'ilkom-b-016',
    deckId: 'psikom',
    topic: 'Psikologi Komunikasi',
    slideRef: 'PPT 2 · Slide 6',
    bloom: 'C2',
    question:
      'Dalam tabel Lingkup Psikologi Perilaku dalam Ilmu Komunikasi, komponen kualitas Stimulus (S) yang sangat menentukan efektivitas komunikasi terdiri atas tiga unsur utama, yaitu apa saja?',
    options: [
      'Persepsi, sikap, dan motivasi',
      'Ekspresi wajah, gestur, dan opini',
      'Pengalaman, observasi, dan memori',
      'Reward, punishment, dan pengulangan',
      'Daya tarik, kredibilitas, konteks',
    ],
    correct: 4,
    explanation:
      'Pada lingkup Stimulus (S), kualitas stimulus yang sangat menentukan efektivitas komunikasi meliputi daya tarik pesan, kredibilitas sumber, dan konteks sosial.',
    optionExplanations: [
      'Keliru: persepsi, sikap, dan motivasi termasuk tahap Proses Internal Psikologis.',
      'Keliru: ekspresi wajah, gestur, dan opini merupakan bentuk Respon (R) verbal dan nonverbal.',
      'Keliru: pengalaman dan observasi masuk dalam Proses Internal Psikologis dan pembelajaran perilaku.',
      'Keliru: reward, punishment, dan pengulangan merupakan mekanisme bentuk perilaku operan dan kebiasaan.',
      'Benar: daya tarik pesan, kredibilitas sumber, dan konteks sosial merupakan penentu kualitas Stimulus (S).',
    ],
  },
  {
    id: 'ilkom-b-017',
    deckId: 'psikom',
    topic: 'Psikologi Komunikasi',
    slideRef: 'PPT 2 · Slide 6',
    bloom: 'C2',
    question:
      'Tahap dalam lingkup psikologi perilaku komunikasi yang menggambarkan bagaimana individu memaknai stimulus melalui persepsi, motivasi, sikap, pengalaman masa lalu, serta pembelajaran dari observasi disebut tahap apa?',
    options: [
      'Stimulus eksternal pesan',
      'Proses internal psikologis',
      'Respon perilaku verbal',
      'Pengkondisian lingkungan',
      'Lingkup aplikasi massa',
    ],
    correct: 1,
    explanation:
      'Proses Internal Psikologis menggambarkan bagaimana individu memproses stimulus berdasarkan persepsi, motivasi, sikap, pengalaman masa lalu, serta pembelajaran perilaku melalui pengalaman atau observasi.',
    optionExplanations: [
      'Keliru: stimulus adalah masukan eksternal berupa pesan, simbol, media, dan konteks sosial.',
      'Benar: tahap pengolahan makna berdasarkan persepsi, motivasi, sikap, dan pengalaman adalah proses internal psikologis.',
      'Keliru: respon verbal adalah keluaran perilaku seperti menjawab, beropini, atau berdebat.',
      'Keliru: pengkondisian lingkungan bukan nama baris komponen pada tabel lingkup tersebut.',
      'Keliru: lingkup aplikasi merujuk bidang penerapan (interpersonal, massa, organisasi, iklan/persuasi).',
    ],
  },
  {
    id: 'ilkom-b-018',
    deckId: 'psikom',
    topic: 'Psikologi Komunikasi',
    slideRef: 'PPT 2 · Slide 6',
    bloom: 'C2',
    question:
      'Dalam komponen Respon (R) pada lingkup psikologi perilaku komunikasi, contoh reaksi nonverbal yang menunjukkan efektivitas proses komunikasi terhadap individu adalah yang mana?',
    options: [
      'Ekspresi wajah, kontak mata, gestur',
      'Menjawab pertanyaan dan beropini',
      'Berdebat aktif dalam forum kelas',
      'Menulis rangkuman materi penyuluhan',
      'Menyampaikan kritik secara lisan',
    ],
    correct: 0,
    explanation:
      'Pada tabel lingkup psikologi perilaku, Respon (R) terbagi menjadi reaksi verbal (menjawab, memberikan opini, berdebat) dan reaksi nonverbal (ekspresi wajah, kontak mata, gestur tubuh).',
    optionExplanations: [
      'Benar: ekspresi wajah, kontak mata, dan gestur tubuh merupakan contoh eksplisit reaksi nonverbal.',
      'Keliru: menjawab pertanyaan dan memberi opini termasuk kategori reaksi verbal.',
      'Keliru: berdebat merupakan contoh reaksi verbal dalam tabel lingkup psikologi perilaku.',
      'Keliru: menulis rangkuman termasuk komunikasi verbal tertulis, bukan isyarat nonverbal.',
      'Keliru: menyampaikan kritik lisan merupakan respon verbal.',
    ],
  },
  {
    id: 'ilkom-b-019',
    deckId: 'psikom',
    topic: 'Psikologi Komunikasi',
    slideRef: 'PPT 2 · Slide 7',
    bloom: 'C2',
    question:
      'Materi Psikologi Komunikasi merumuskan empat tujuan utama psikologi perilaku dalam ilmu komunikasi. Manakah pernyataan yang BUKAN termasuk salah satu dari keempat tujuan tersebut?',
    options: [
      'Memahami perilaku manusia secara mendalam saat berlangsungnya proses komunikasi.',
      'Mempelajari bagaimana pengaruh lingkungan sosial dan pengalaman membentuk komunikasi.',
      'Membantu mengubah perilaku sasaran secara terarah melalui strategi komunikasi efektif.',
      'Menghilangkan seluruh perbedaan persepsi individu melalui standarisasi media elektronik.',
      'Memprediksi reaksi atau tanggapan orang lain terhadap pesan komunikasi yang disampaikan.',
    ],
    correct: 3,
    explanation:
      'Empat tujuan psikologi perilaku dalam ilmu komunikasi adalah: (1) memahami perilaku manusia saat berkomunikasi, (2) mempelajari pengaruh lingkungan dan pengalaman, (3) membantu mengubah perilaku lewat komunikasi, dan (4) memprediksi reaksi orang terhadap pesan.',
    optionExplanations: [
      'Keliru: memahami perilaku manusia saat berkomunikasi merupakan tujuan pertama pada materi.',
      'Keliru: mempelajari pengaruh lingkungan dan pengalaman merupakan tujuan kedua pada materi.',
      'Keliru: membantu mengubah perilaku lewat komunikasi merupakan tujuan ketiga pada materi.',
      'Benar: menghilangkan perbedaan persepsi via standarisasi media tidak mungkin dan bukan tujuan psikologi perilaku.',
      'Keliru: memprediksi reaksi orang terhadap pesan merupakan tujuan keempat pada materi.',
    ],
  },
  {
    id: 'ilkom-b-020',
    deckId: 'psikom',
    topic: 'Psikologi Komunikasi',
    slideRef: 'PPT 2 · Slide 8',
    bloom: 'C3',
    question:
      'Sebuah iklan minuman sehat selalu memutar jingle musik yang ceria sehingga penonton otomatis merasa senang setiap kali melihat logo merek tersebut di rak supermarket. Bentuk psikologi perilaku komunikasi ini disebut apa?',
    options: [
      'Stimulus–Respons (S–R)',
      'Operant Conditioning',
      'Classical Conditioning',
      'Social Learning',
      'Habit Formation',
    ],
    correct: 2,
    explanation:
      'Pengkondisian Klasik (Classical Conditioning) membentuk perilaku melalui asosiasi antara dua hal—contoh langsung di slide adalah musik ceria dalam iklan minuman yang membuat penonton merasa senang setiap melihat merek tersebut.',
    optionExplanations: [
      'Keliru: S–R menjelaskan reaksi langsung pesan ke respon (lihat iklan makanan → ingin membeli) tanpa asosiasi dua rangsangan.',
      'Keliru: operant conditioning memperkuat atau melemahkan perilaku melalui penghargaan (reward) atau hukuman (punishment).',
      'Benar: pengkondisian klasik (classical conditioning) terjadi lewat asosiasi musik ceria dengan logo merek minuman.',
      'Keliru: social learning terjadi dengan mengamati dan meniru perilaku tokoh atau influencer.',
      'Keliru: habit formation terbentuk dari pengulangan perilaku yang sama secara terus-menerus.',
    ],
  },
  {
    id: 'ilkom-b-021',
    deckId: 'psikom',
    topic: 'Psikologi Komunikasi',
    slideRef: 'PPT 2 · Slide 8',
    bloom: 'C3',
    question:
      'Seorang dosen gizi memberikan pujian hangat setiap kali mahasiswa aktif bertanya di kelas sehingga mahasiswa semakin percaya diri berbicara. Bentuk psikologi perilaku komunikasi yang bekerja pada situasi ini adalah apa?',
    options: [
      'Pengkondisian klasik',
      'Pembelajaran sosial',
      'Kebiasaan pengulangan',
      'Stimulus respons tunggal',
      'Pengkondisian operan',
    ],
    correct: 4,
    explanation:
      'Pengkondisian Operan (Operant Conditioning) memperkuat atau melemahkan perilaku melalui penghargaan (reward) atau hukuman (punishment), seperti pujian kepada siswa aktif agar makin percaya diri berkomunikasi.',
    optionExplanations: [
      'Keliru: pengkondisian klasik mengandalkan asosiasi dua stimulus (misalnya musik ceria dan merek).',
      'Keliru: pembelajaran sosial terjadi melalui observasi dan peniruan figur model.',
      'Keliru: kebiasaan dan pengulangan fokus pada praktik rutin berulang hingga otomatis.',
      'Keliru: S–R tidak menitikberatkan mekanisme konsekuensi reward atau punishment setelah perilaku muncul.',
      'Benar: pemberian pujian (reward) untuk memperkuat keberanian berbicara merupakan contoh pengkondisian operan.',
    ],
  },
  {
    id: 'ilkom-b-022',
    deckId: 'psikom',
    topic: 'Psikologi Komunikasi',
    slideRef: 'PPT 2 · Slide 8',
    bloom: 'C3',
    question:
      'Banyak remaja meniru gaya bicara serta kebiasaan membawa botol minum milik seorang influencer kebugaran setelah rutin menonton videonya di media sosial. Proses ini mencerminkan bentuk perilaku komunikasi yang mana?',
    options: [
      'Pembelajaran sosial (Social)',
      'Pengkondisian klasik (Classical)',
      'Pengkondisian operan (Operant)',
      'Kebiasaan pengulangan (Habit)',
      'Stimulus respons refleks (S–R)',
    ],
    correct: 0,
    explanation:
      'Pembelajaran Sosial (Social Learning) terjadi ketika individu belajar dengan mengamati dan meniru perilaku orang lain, misalnya masyarakat meniru gaya berbicara tokoh publik atau influencer di media sosial.',
    optionExplanations: [
      'Benar: mengamati lalu meniru gaya bicara serta kebiasaan influencer merupakan ciri khas Social Learning.',
      'Keliru: classical conditioning berbasis asosiasi stimulus netral dengan emosi, bukan peniruan figur.',
      'Keliru: operant conditioning mengandalkan pemberian hadiah atau hukuman langsung atas tindakan individu.',
      'Keliru: habit formation berfokus pada pengulangan mandiri perilaku seperti membiasakan bahasa sopan.',
      'Keliru: S–R tidak menjelaskan mekanisme observasi dan modeling terhadap tokoh panutan.',
    ],
  },
  {
    id: 'ilkom-b-023',
    deckId: 'psikom',
    topic: 'Psikologi Komunikasi',
    slideRef: 'PPT 2 · Slide 9',
    bloom: 'C3',
    question:
      'Di masyarakat, penerapan psikologi perilaku komunikasi dilakukan pada enam bidang utama. Manakah pasangan bidang penerapan beserta contoh kegiatannya yang paling sesuai dengan materi kuliah?',
    options: [
      'Komunikasi pemerintahan dicontohkan melalui penayangan iklan komersial berulang untuk mendongkrak pembelian konsumen.',
      'Kampanye sosial dicontohkan melalui pengulangan pesan "Buang Sampah pada Tempatnya" dan "Cuci Tangan Sebelum Makan".',
      'Iklan dan promosi dicontohkan melalui penyusunan pesan keselamatan lalu lintas serta imbauan membayar pajak tepat waktu.',
      'Pendidikan dan penyuluhan dicontohkan melalui pembentukan tren viral gaya hidup remaja di berbagai platform media sosial.',
      'Komunikasi kesehatan dicontohkan melalui pemberian sanksi administratif kepada warga yang melanggar aturan tata tertib kota.',
    ],
    correct: 1,
    explanation:
      'Pada tabel penerapan psikologi perilaku di masyarakat: Kampanye Sosial memakai pengulangan pesan seperti "Buang Sampah pada Tempatnya" atau "Cuci Tangan Sebelum Makan"; Komunikasi Kesehatan mencakup imunisasi, gizi seimbang, dan berhenti merokok.',
    optionExplanations: [
      'Keliru: iklan komersial berulang termasuk bidang Iklan dan Promosi, bukan Komunikasi Pemerintahan.',
      'Benar: kampanye sosial secara spesifik mencontohkan "Buang Sampah pada Tempatnya" dan "Cuci Tangan Sebelum Makan".',
      'Keliru: keselamatan lalu lintas dan imbauan pajak tepat waktu merupakan contoh Komunikasi Pemerintahan dan Layanan Publik.',
      'Keliru: tren positif media sosial termasuk bidang Media Massa dan Media Sosial, sedangkan pendidikan/penyuluhan memberi pujian/penghargaan.',
      'Keliru: komunikasi kesehatan berfokus pada edukasi imunisasi, gizi seimbang, atau berhenti merokok.',
    ],
  },

  // ===================== PPT 3: BERPIKIR KRITIS & PROBLEM SOLVING (12 SOAL) =====================
  {
    id: 'ilkom-b-024',
    deckId: 'kritis',
    topic: 'Berpikir Kritis & Problem Solving',
    slideRef: 'PPT 3 · Slide 2–3',
    bloom: 'C3',
    question:
      'Seorang pasien datang ke poli gizi dengan penurunan berat badan 6 kg dalam dua bulan. Penerapan berpikir kritis dalam bidang gizi yang tepat sebelum menyimpulkan intervensi adalah tindakan mana?',
    options: [
      'Langsung meresepkan susu tinggi kalori tanpa meninjau riwayat medis maupun kebiasaan makan harian pasien.',
      'Menerima pengakuan singkat pasien bahwa nafsu makannya normal lalu segera menutup sesi asesmen awal.',
      'Mengikuti pola diet populer dari media sosial yang sedang banyak digunakan untuk menaikkan berat badan.',
      'Mengevaluasi keakuratan data asupan serta menelusuri apakah penyebabnya pola makan, penyakit, atau psikologis.',
      'Menyeragamkan menu tinggi karbohidrat dengan pasien sebelumnya agar waktu konsultasi berlangsung lebih cepat.',
    ],
    correct: 3,
    explanation:
      'Berpikir kritis dalam gizi berarti menganalisis data, mengevaluasi informasi, dan membuat keputusan berbasis bukti ilmiah (evidence-based)—contoh di slide: menilai apakah penurunan BB disebabkan pola makan, penyakit, atau psikologis serta mengevaluasi keakuratan data asupan.',
    optionExplanations: [
      'Keliru: memberi intervensi tanpa menganalisis penyebab bertentangan dengan prinsip berpikir kritis.',
      'Keliru: menerima data mentah tanpa verifikasi keakuratan berisiko menghasilkan diagnosis gizi keliru.',
      'Keliru: mengikuti tren media sosial tanpa telaah ilmiah bertentangan dengan prinsip evidence-based.',
      'Benar: memverifikasi akurasi data asupan dan membedakan penyebab pola makan, medis, atau psikologis adalah inti berpikir kritis gizi.',
      'Keliru: menyeragamkan menu mengabaikan evaluasi objektif terhadap kondisi unik setiap klien.',
    ],
  },
  {
    id: 'ilkom-b-025',
    deckId: 'kritis',
    topic: 'Berpikir Kritis & Problem Solving',
    slideRef: 'PPT 3 · Slide 4',
    bloom: 'C2',
    question:
      'Salah satu dari enam ciri orang yang berpikir kritis adalah selalu mengumpulkan data dan menganalisisnya terlebih dahulu sebelum menarik kesimpulan. Ciri ini disebut sebagai apa?',
    options: [
      'Berpikir konseptual',
      'Berpikir independen',
      'Berpikir reflektif',
      'Berpikir terbuka',
      'Berpikir rasional',
    ],
    correct: 2,
    explanation:
      'Enam ciri orang berpikir kritis meliputi: gemar mengkonseptualisasikan, rasional berlandaskan alasan, berpikir reflektif (mengumpulkan data dan menganalisisnya dahulu), kemandirian berpikir, adil dan terbuka, serta berpikir lengkap.',
    optionExplanations: [
      'Keliru: konseptualisasi berkaitan dengan kebiasaan merumuskan kerangka konsep atas berbagai hal.',
      'Keliru: kemandirian berpikir berarti tidak mudah ikut-ikutan opini orang lain tanpa penilaian sendiri.',
      'Benar: pada slide ciri berpikir kritis, berpikir reflektif didefinisikan secara spesifik sebagai mengumpulkan data dan menganalisisnya dahulu.',
      'Keliru: berpikir adil dan terbuka berarti bersedia mempertimbangkan sudut pandang lain secara objektif.',
      'Keliru: berpikir rasional menekankan penalaran logis yang berlandaskan alasan kuat.',
    ],
  },
  {
    id: 'ilkom-b-026',
    deckId: 'kritis',
    topic: 'Berpikir Kritis & Problem Solving',
    slideRef: 'PPT 3 · Slide 5',
    bloom: 'C2',
    question:
      'Materi Berpikir Kritis merinci empat cara konkret agar seseorang dapat melatih kemampuan berpikir kritis. Manakah rangkaian yang tepat mencerminkan cara-cara tersebut?',
    options: [
      'Mengevaluasi argumen isu menarik, memahami hubungan logis antaride, memecahkan masalah sistematis, dan menilai relevansi ide.',
      'Menghafalkan seluruh teori komunikasi secara verbatim, menghindari perbedaan pendapat, dan mengambil keputusan secepat mungkin.',
      'Mengandalkan intuisi emosional saat diskusi, memilih argumen paling populer, dan membatasi sumber bacaan pada satu referensi.',
      'Menolak seluruh gagasan baru yang berbeda dari kebiasaan lama sambil mempertahankan asumsi pribadi tanpa verifikasi data.',
      'Menyederhanakan setiap persoalan kompleks menjadi dua pilihan mutlak agar analisis tidak memerlukan pengujian fakta lapangan.',
    ],
    correct: 0,
    explanation:
      'Empat cara agar berpikir kritis pada slide adalah: (1) mengidentifikasi dan mengevaluasi argumen terkait isu menarik, (2) memahami hubungan logis setiap ide, (3) memecahkan masalah secara sistematis, dan (4) mengidentifikasi relevansi ide yang tersedia.',
    optionExplanations: [
      'Benar: keempat langkah tersebut persis sesuai empat poin "Cara agar berpikir kritis" pada slide.',
      'Keliru: hafalan verbatim dan menghindari perbedaan pendapat justru menghambat daya kritis.',
      'Keliru: mengandalkan intuisi atau argumen populer tanpa evaluasi logis bukan cara berpikir kritis.',
      'Keliru: menolak gagasan baru bertentangan dengan sikap terbuka dan adil dalam berpikir kritis.',
      'Keliru: menyederhanakan masalah tanpa pengujian fakta bertentangan dengan pemecahan masalah sistematis.',
    ],
  },
  {
    id: 'ilkom-b-027',
    deckId: 'kritis',
    topic: 'Berpikir Kritis & Problem Solving',
    slideRef: 'PPT 3 · Slide 6',
    bloom: 'C2',
    question:
      'Menurut materi kuliah, terdapat tiga manfaat utama berpikir kritis dalam kehidupan sehari-hari dan kerja tim. Ketiga manfaat tersebut adalah memiliki banyak alternatif ide, mudah memahami sudut pandang orang lain, dan apa lagi?',
    options: [
      'Menghindari konflik di forum',
      'Meningkatkan kecepatan hafalan',
      'Menguasai seluruh opini tim',
      'Menghapus kebutuhan supervisi',
      'Menjadi seorang rekan yang baik',
    ],
    correct: 4,
    explanation:
      'Slide Manfaat Berpikir Kritis menyebutkan tiga manfaat: (1) memiliki banyak alternatif jawaban dan ide-ide, (2) mudah memahami sudut pandang orang lain, dan (3) menjadi seorang rekan yang baik.',
    optionExplanations: [
      'Keliru: berpikir kritis bukan bertujuan menghindari perbedaan pendapat, melainkan mengelolanya secara rasional.',
      'Keliru: manfaat utama bukan pada kecepatan hafalan, melainkan kekayaan alternatif ide dan empati perspektif.',
      'Keliru: berpikir kritis mendorong kolaborasi adil, bukan dominasi atas opini rekan tim.',
      'Keliru: supervisi dan kerja tim tetap penting dalam praktik profesional kesehatan.',
      'Benar: poin ketiga pada slide Manfaat Berpikir Kritis secara eksplisit adalah "Menjadi seorang rekan yang baik".',
    ],
  },
  {
    id: 'ilkom-b-028',
    deckId: 'kritis',
    topic: 'Berpikir Kritis & Problem Solving',
    slideRef: 'PPT 3 · Slide 7',
    bloom: 'C3',
    question:
      'Pada pasien dengan hasil pemeriksaan laboratorium hemoglobin (Hb) rendah, penerapan berpikir kritis dalam bidang asuhan gizi ditunjukkan dengan langkah apa?',
    options: [
      'Menyimpulkan otomatis bahwa pasien hanya kekurangan vitamin C lalu mengabaikan data antropometri.',
      'Menelusuri apakah Hb rendah disebabkan defisiensi zat besi, kehilangan darah, atau faktor lain.',
      'Memberikan tablet tambah darah dosis maksimal kepada semua pasien tanpa mengevaluasi keberhasilan terapi.',
      'Menunggu keluhan pusing mereda sendiri tanpa mengkaji pola makan maupun data biokimia penunjang.',
      'Menyalin rencana menu dari pasien anemia lain tanpa menyesuaikan kondisi klinis masing-masing klien.',
    ],
    correct: 1,
    explanation:
      'Dalam Asuhan Gizi, berpikir kritis berarti menilai data antropometri, biokimia, dan pola makan secara objektif, menganalisis penyebab (kekurangan zat besi, kehilangan darah, atau faktor lain), lalu mengevaluasi dan menyesuaikan terapi gizi.',
    optionExplanations: [
      'Keliru: asuhan gizi objektif harus mengintegrasikan data biokimia, antropometri, dan pola makan secara menyeluruh.',
      'Benar: contoh slide menegaskan ahli gizi menelusuri penyebab Hb rendah (kekurangan zat besi, kehilangan darah, atau faktor lain).',
      'Keliru: pemberian intervensi harus disertai analisis penyebab dan evaluasi keberhasilan terapi.',
      'Keliru: menunda pengkajian pola makan dan biokimia tidak sesuai prosedur asuhan gizi berbasis bukti.',
      'Keliru: terapi gizi harus individual berdasarkan hasil analisis objektif setiap pasien.',
    ],
  },
  {
    id: 'ilkom-b-029',
    deckId: 'kritis',
    topic: 'Berpikir Kritis & Problem Solving',
    slideRef: 'PPT 3 · Slide 8',
    bloom: 'C3',
    question:
      'Seorang penyuluh gizi menemukan banyak orang tua di desa percaya bahwa "bayi gemuk pasti sehat", lalu ia menyusun materi edukasi gizi seimbang bayi yang sesuai budaya setempat. Ini merupakan contoh aplikasi berpikir kritis pada bidang apa?',
    options: [
      'Penelitian gizi klinik',
      'Kebijakan fortifikasi pangan',
      'Asuhan gizi rawat inap',
      'Edukasi dan komunikasi gizi',
      'Audit mutu layanan pangan',
    ],
    correct: 3,
    explanation:
      'Dalam Edukasi & Komunikasi Gizi, berpikir kritis digunakan untuk memilah informasi benar dari media, menganalisis kepercayaan masyarakat tentang makanan (seperti mitos "bayi gemuk pasti sehat"), dan menyusun pesan sesuai budaya audiens.',
    optionExplanations: [
      'Keliru: penelitian gizi berfokus pada identifikasi masalah ilmiah, analisis hasil, dan pencegahan bias data.',
      'Keliru: kebijakan gizi berfokus pada evaluasi PMT, fortifikasi, suplementasi, dan rekomendasi kebijakan berbasis data.',
      'Keliru: asuhan gizi berfokus pada penilaian antropometri/biokimia dan terapi gizi klien individual.',
      'Benar: mengkaji mitos "bayi gemuk pasti sehat" dan merancang materi gizi seimbang bayi adalah contoh Edukasi & Komunikasi Gizi.',
      'Keliru: audit mutu layanan pangan bukan salah satu dari empat bidang aplikasi pada slide materi.',
    ],
  },
  {
    id: 'ilkom-b-030',
    deckId: 'kritis',
    topic: 'Berpikir Kritis & Problem Solving',
    slideRef: 'PPT 3 · Slide 9',
    bloom: 'C3',
    question:
      'Saat menelaah hasil riset tentang efektivitas "diet rendah karbohidrat", mengapa peneliti gizi perlu menerapkan prinsip berpikir kritis dalam tahap analisis data?',
    options: [
      'Agar hasil studi selalu sejalan dengan ekspektasi sponsor meskipun sampel penelitian sangat terbatas.',
      'Agar data yang tidak mendukung hipotesis awal dapat segera dihapus sebelum penyusunan laporan akhir.',
      'Agar kesimpulan ditarik secara logis serta terhindar dari bias dan kesalahan interpretasi berlebihan.',
      'Agar publikasi ilmiah dapat dipersingkat tanpa perlu mencantumkan keterbatasan metode penelitian.',
      'Agar temuan awal langsung dijadikan pedoman gizi nasional tanpa menunggu replikasi studi lanjutan.',
    ],
    correct: 2,
    explanation:
      'Pada aplikasi dalam Penelitian Gizi, berpikir kritis membantu mengidentifikasi masalah dengan dasar ilmiah kuat, menarik kesimpulan logis, serta menghindari bias dan kesalahan interpretasi (contoh slide: tidak menyimpulkan berlebihan pada riset diet rendah karbohidrat).',
    optionExplanations: [
      'Keliru: menyesuaikan hasil demi sponsor justru menciptakan bias yang bertentangan dengan etika ilmiah.',
      'Keliru: menghapus data yang tidak sesuai hipotesis adalah manipulasi data, bukan analisis kritis.',
      'Benar: berpikir kritis dalam penelitian gizi menjaga kelogisan simpulan dan mencegah bias atau generalisasi berlebihan.',
      'Keliru: menyembunyikan keterbatasan metode menurunkan transparansi dan validitas ilmiah.',
      'Keliru: satu studi awal tidak boleh langsung digeneralisasi secara berlebihan menjadi kebijakan nasional.',
    ],
  },
  {
    id: 'ilkom-b-031',
    deckId: 'kritis',
    topic: 'Berpikir Kritis & Problem Solving',
    slideRef: 'PPT 3 · Slide 10',
    bloom: 'C3',
    question:
      'Tim gizi dinas kesehatan daerah mengevaluasi data stunting untuk menentukan apakah akar masalah utamanya terletak pada asupan gizi, sanitasi lingkungan, atau kurangnya edukasi sebelum merekomendasikan program PMT dan fortifikasi. Langkah ini termasuk bidang apa?',
    options: [
      'Kebijakan dan program gizi masyarakat',
      'Asuhan gizi klinik perseorangan',
      'Konseling diet pasien rawat jalan',
      'Penelitian laboratorium biokimia',
      'Promosi produk suplemen komersial',
    ],
    correct: 0,
    explanation:
      'Dalam Kebijakan & Program Gizi Masyarakat, berpikir kritis dipakai untuk mengevaluasi efektivitas PMT, fortifikasi, dan suplementasi, menganalisis faktor sosio-ekonomi dan budaya, serta menentukan penyebab utama stunting berbasis data.',
    optionExplanations: [
      'Benar: evaluasi stunting lintas faktor (asupan, sanitasi, edukasi) serta program PMT/fortifikasi merupakan aplikasi Kebijakan & Program Gizi Masyarakat.',
      'Keliru: asuhan gizi klinik perseorangan berfokus pada asesmen dan terapi pasien individu.',
      'Keliru: konseling rawat jalan bersifat interpersonal terhadap satu klien, bukan perencanaan program daerah.',
      'Keliru: kegiatan ini berfokus pada data populasi dan intervensi publik, bukan uji laboratorium biokimia.',
      'Keliru: tim gizi daerah menyusun rekomendasi kebijakan berbasis data, bukan promosi komersial.',
    ],
  },
  {
    id: 'ilkom-b-032',
    deckId: 'kritis',
    topic: 'Berpikir Kritis & Problem Solving',
    slideRef: 'PPT 3 · Slide 11',
    bloom: 'C3',
    question:
      'Banyak warga mengikuti tren diet ekstrem dari media sosial. Berdasarkan empat langkah pendekatan berpikir kritis di masyarakat, urutan tindakan ahli gizi yang paling tepat adalah yang mana?',
    options: [
      'Langsung melarang warga memakai media sosial, membandingkan biaya diet, lalu mendata berat badan peserta.',
      'Mewawancarai selebgram pembuat konten, menyusun resep tandingan, lalu membagikan suplemen pengganti makan.',
      'Menarik kesimpulan bahwa diet berbahaya, membuat poster peringatan, baru kemudian mencari sumber informasinya.',
      'Membandingkan tren dengan kebiasaan adat lokal, mencatat testimoni pengikut, lalu membiarkan warga memilih bebas.',
      'Evaluasi sumber info, bandingkan dengan Gizi Seimbang Kemenkes/WHO, tarik simpulan, lalu edukasi berbasis bukti.',
    ],
    correct: 4,
    explanation:
      'Empat langkah berpikir kritis pada kasus tren diet ekstrem medsos adalah: (1) evaluasi sumber & keabsahan informasi, (2) bandingkan dengan pedoman Gizi Seimbang Kemenkes atau WHO, (3) tarik kesimpulan tidak sesuai prinsip kesehatan, dan (4) berikan edukasi berbasis bukti.',
    optionExplanations: [
      'Keliru: melarang penggunaan media sosial tidak menyelesaikan akar masalah literasi gizi.',
      'Keliru: pendekatan ilmiah dimulai dari verifikasi bukti dan pedoman resmi, bukan membuat resep tandingan spontan.',
      'Keliru: urutan ini terbalik karena kesimpulan ditarik sebelum sumber dan keabsahan dievaluasi.',
      'Keliru: standar pembanding klinis yang ditetapkan pada materi adalah pedoman Gizi Seimbang Kemenkes/WHO.',
      'Benar: urutan evaluasi sumber → pembandingan Kemenkes/WHO → penarikan kesimpulan → edukasi berbasis bukti sesuai persis dengan slide.',
    ],
  },
  {
    id: 'ilkom-b-033',
    deckId: 'kritis',
    topic: 'Berpikir Kritis & Problem Solving',
    slideRef: 'PPT 3 · Slide 12',
    bloom: 'C2',
    question:
      'Selain memiliki rasa keingintahuan tinggi serta kerendahan hati dan keterbukaan, sikap apa yang menjadi salah satu dari tiga tips utama untuk mengasah kemampuan berpikir kritis?',
    options: [
      'Dogmatis terhadap teori lama',
      'Impulsif mengambil simpulan',
      'Konformis mengikuti mayoritas',
      'Skeptis dan tidak mudah percaya',
      'Apatis terhadap isu terkini',
    ],
    correct: 3,
    explanation:
      'Tiga tips mengasah kemampuan berpikir kritis pada slide adalah: (1) memiliki rasa keingintahuan yang tinggi, (2) skeptis (ragu-ragu/tidak mudah percaya sebelum ada bukti), dan (3) kerendahan hati serta terbuka.',
    optionExplanations: [
      'Keliru: sikap dogmatis menutup ruang pengujian ulang dan bertentangan dengan keterbukaan.',
      'Keliru: impulsif mengambil kesimpulan berlawanan dengan prinsip berpikir reflektif.',
      'Keliru: konformis berarti sekadar ikut mayoritas tanpa kemandirian berpikir.',
      'Benar: bersikap skeptis (tidak mudah percaya begitu saja sebelum mengecek bukti) adalah tips kedua pada slide.',
      'Keliru: sikap apatis bertentangan dengan rasa keingintahuan yang tinggi.',
    ],
  },
  {
    id: 'ilkom-b-034',
    deckId: 'kritis',
    topic: 'Berpikir Kritis & Problem Solving',
    slideRef: 'PPT 3 · Slide 13–14',
    bloom: 'C2',
    question:
      'Dalam konsep Problem Solving, dua kemampuan kognitif utama yang harus dipadukan ketika memecahkan masalah adalah berpikir kritis untuk melihat masalah secara menyeluruh dan kemampuan apa untuk menyelesaikannya?',
    options: [
      'Berpikir prosedural',
      'Berpikir kreatif',
      'Berpikir normatif',
      'Berpikir mekanis',
      'Berpikir deduktif',
    ],
    correct: 1,
    explanation:
      'Slide Problem Solving menjelaskan bahwa pemecahan masalah merupakan kemampuan kognitif kompleks yang memadukan berpikir kritis (melihat masalah secara menyeluruh) dan berpikir kreatif (menyelesaikan masalah).',
    optionExplanations: [
      'Keliru: istilah berpikir prosedural bukan pasangan konseptual yang disebut pada slide Problem Solving.',
      'Benar: pemecahan masalah menggabungkan berpikir kritis untuk menelaah menyeluruh dan berpikir kreatif untuk merancang solusi.',
      'Keliru: berpikir normatif hanya menilai kepatuhan terhadap norma, bukan menciptakan solusi inovatif.',
      'Keliru: berpikir mekanis cenderung kaku dan berulang, bukan kecerdasan kompleks pemecahan masalah.',
      'Keliru: berpikir deduktif adalah satu teknik penalaran logis, bukan pasangan yang dirumuskan pada slide tersebut.',
    ],
  },
  {
    id: 'ilkom-b-035',
    deckId: 'kritis',
    topic: 'Berpikir Kritis & Problem Solving',
    slideRef: 'PPT 3 · Slide 15–17',
    bloom: 'C3',
    question:
      'Berdasarkan tabel perbandingan Berpikir Kritis vs Problem Solving dalam Gizi, perbedaan hasil (output) keduanya yang paling tepat adalah pernyataan mana?',
    options: [
      'Berpikir kritis menghasilkan slogan kampanye media massa, sedangkan problem solving menghasilkan laporan literatur ilmiah.',
      'Berpikir kritis menghasilkan jadwal intervensi lapangan, sedangkan problem solving menghasilkan daftar keraguan atas data.',
      'Berpikir kritis menghasilkan keputusan rasional berbasis bukti, sedangkan problem solving menghasilkan tindakan atau strategi efektif.',
      'Berpikir kritis menghasilkan kesepakatan konseling pasien, sedangkan problem solving menghasilkan penilaian objektif status gizi.',
      'Berpikir kritis menghasilkan distribusi paket suplementasi, sedangkan problem solving menghasilkan evaluasi validitas sumber berita.',
    ],
    correct: 2,
    explanation:
      'Pada tabel perbandingan slide 17: Berpikir Kritis bertujuan menilai/memahami informasi lewat analisis-evaluasi data dengan hasil keputusan rasional berbasis bukti; sedangkan Problem Solving bertujuan menemukan solusi lewat identifikasi–alternatif–implementasi dengan hasil tindakan atau strategi efektif.',
    optionExplanations: [
      'Keliru: slogan kampanye merupakan implementasi strategi komunikasi, bukan hasil khusus berpikir kritis.',
      'Keliru: pernyataan ini menukar fungsi kedua konsep tersebut secara terbalik.',
      'Benar: hasil berpikir kritis adalah keputusan rasional berbasis bukti, sedangkan hasil problem solving adalah tindakan/strategi efektif.',
      'Keliru: penilaian objektif status gizi adalah ranah berpikir kritis, sedangkan strategi konseling tergolong problem solving.',
      'Keliru: evaluasi validitas sumber adalah berpikir kritis, sementara distribusi intervensi merupakan tahap pelaksanaan solusi.',
    ],
  },
];
