import { slideRef } from './manifest.js';

// 40 Soal Belajar Bagian 1:
// - 20 Soal Tabu Makanan & Aspek Gizi (sos-b-001 .. sos-b-020) — kunci 4x A, 4x B, 4x C, 4x D, 4x E
// - 20 Soal Nilai Sosial Pangan & Makanan (sos-b-021 .. sos-b-040) — kunci 4x A, 4x B, 4x C, 4x D, 4x E

export const BELAJAR_PART_1 = [
  // ================= MATERI 1: TABU MAKANAN & ASPEK GIZI (20 SOAL) =================
  {
    id: 'sos-b-001',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C3',
    question:
      'Menurut analisis antropologi Harris (1985), alasan mendasar munculnya larangan konsumsi hewan tertentu pada masyarakat tradisional lebih tepat dipahami sebagai mekanisme apa?',
    options: [
      'Adaptasi ekologis sekaligus strategi kolektif menjaga kelestarian sumber daya alam.',
      'Kodifikasi mistis untuk menegaskan dominasi pemimpin ritual terhadap distribusi pangan.',
      'Respons psikologis spontan akibat trauma wabah yang diwariskan melalui mitos lisan.',
      'Kesepakatan perdagangan lokal guna melindungi komoditas ternak bernilai tukar tinggi.',
      'Instrumen pembeda kelas sosial agar kaum bangsawan memonopoli sumber protein hewani.',
    ],
    correct: 0,
    explanation:
      'Harris (1985) menegaskan bahwa tabu makanan masyarakat tradisional bukan sekadar kepercayaan mistis, melainkan bentuk adaptasi ekologis dan strategi perlindungan sumber daya alam agar lingkungan tetap berkelanjutan.',
    optionExplanations: [
      'Benar: Harris (1985) menekankan fungsi rasional tabu sebagai adaptasi ekologis dan pelestarian sumber daya alam.',
      'Keliru: fokus Harris bukan monopoli elite ritual, melainkan keseimbangan ekologis masyarakat.',
      'Keliru: penjelasan ini terlalu mereduksi tabu menjadi reaksi trauma psikologis semata.',
      'Keliru: sistem tabu tradisional berakar pada keseimbangan ekologi-budaya, bukan proteksi komoditas dagang.',
      'Keliru: monopoli kelas sosial merupakan ciri tabu status/hierarki, bukan tesis utama Harris (1985).',
    ],
    slideImg: slideRef('tabu', 3, 'reference'),
  },
  {
    id: 'sos-b-002',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C2',
    question:
      'Secara konseptual, perbedaan utama antara tabu makanan yang bersifat sementara dan yang bersifat permanen dalam kajian sosioantropologi gizi terletak pada aspek mana?',
    options: [
      'Tingkat sanksi adat yang dijatuhkan apabila anggota komunitas melanggar pantangan tersebut.',
      'Keterkaitan pantangan dengan fase fisiologis tertentu dibandingkan larangan sepanjang hayat.',
      'Jenis sumber zat gizi yang dilarang, yakni pangan hewani dibandingkan komoditas nabati.',
      'Sumber legitimasi aturan, yakni hukum negara dibandingkan tradisi lisan kelompok etnis.',
      'Besarnya dampak defisiensi mikronutrien yang ditimbulkan terhadap kelompok usia dewasa.',
    ],
    correct: 1,
    explanation:
      'Tabu makanan dibedakan menjadi sementara (terikat fase khusus seperti kehamilan, nifas, atau masa duka) dan permanen (berlaku sepanjang hidup berdasarkan agama, adat, atau identitas kelompok).',
    optionExplanations: [
      'Keliru: berat ringannya sanksi adat bukan pembeda definisi antara tabu sementara dan permanen.',
      'Benar: tabu sementara terikat periode/fase tertentu seperti hamil atau nifas, sedangkan permanen berlaku terus-menerus.',
      'Keliru: baik tabu sementara maupun permanen dapat mencakup pangan hewani maupun nabati.',
      'Keliru: tabu makanan berakar pada norma agama, budaya, dan adat, bukan hukum positif negara.',
      'Keliru: kedua sifat tabu sama-sama berpotensi memengaruhi status gizi bila tidak ada substitusi.',
    ],
    slideImg: slideRef('tabu', 2, 'reference'),
  },
  {
    id: 'sos-b-003',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C3',
    question:
      'Larangan mengonsumsi daging babi di wilayah beriklim panas pada masa lampau memiliki rasionalitas biologis dan kesehatan masyarakat yang kuat, yakni untuk mencegah risiko apa?',
    options: [
      'Penumpukan asam urat akibat tingginya purin daging merah di suhu lingkungan ekstrem.',
      'Reaksi alergi histamin akut karena proses pengeringan daging tanpa fermentasi garam.',
      'Infeksi parasit Taenia solium serta pembusukan daging cepat tanpa sarana pendingin.',
      'Keracunan logam berat akibat pola pakan ternak yang mencari makan di perairan dangkal.',
      'Gangguan absorpsi zat besi non-heme akibat interaksi lemak jenuh dengan tanin lokal.',
    ],
    correct: 2,
    explanation:
      'Dalam fungsi perlindungan kesehatan zaman dahulu, daging babi di iklim panas cepat membusuk tanpa pendingin dan berisiko menularkan cacing pita (Taenia solium), sehingga larangannya melindungi kesehatan komunitas.',
    optionExplanations: [
      'Keliru: purin dan asam urat bukan mekanisme historis utama yang dibahas dalam materi tabu makanan.',
      'Keliru: reaksi histamin lebih khas pada ikan tertentu yang tidak segar, bukan alasan historis larangan babi.',
      'Benar: pembusukan cepat di iklim panas tanpa pendingin dan risiko cacing pita Taenia solium menjadi dasar ekologis-kesehatannya.',
      'Keliru: bioakumulasi logam berat merupakan isu pencemaran modern, bukan penyebab tabu kuno tersebut.',
      'Keliru: lemak jenuh tidak menghambat absorpsi besi non-heme melalui ikatan tanin.',
    ],
    slideImg: slideRef('tabu', 3, 'reference'),
  },
  {
    id: 'sos-b-004',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C3',
    question:
      'Pada catatan peradaban kuno, kelompok masyarakat yang memberlakukan tabu konsumsi makanan laut tertentu bagi perempuan maupun kepala suku untuk menegaskan penghormatan dan hierarki sosial adalah?',
    options: [
      'Masyarakat Mesir Kuno di sepanjang hilir lembah Sungai Nil.',
      'Komunitas Yahudi Kuno yang merujuk ketentuan Kitab Imamat.',
      'Penganut ajaran Hindu kuno di kawasan anak benua India.',
      'Bangsa Polinesia dan Melanesia di wilayah kepulauan Pasifik.',
      'Masyarakat tradisional Suku Batak dan Toraja pada masa duka.',
    ],
    correct: 3,
    explanation:
      'Bangsa Polinesia dan Melanesia menerapkan larangan makanan laut tertentu bagi perempuan atau kepala suku sebagai bentuk penghormatan spiritual sekaligus penegasan hierarki sosial.',
    optionExplanations: [
      'Keliru: Mesir Kuno melarang babi dan ikan tertentu Sungai Nil karena kaitan dengan dewa-dewi/najis.',
      'Keliru: Yahudi Kuno (Taurat/Kitab Imamat) melarang babi, hewan berkuku belah tak memamah biak, dan ikan tanpa sisik.',
      'Keliru: Hindu India menganggap sapi sebagai hewan suci simbol kehidupan.',
      'Benar: Polinesia dan Melanesia menjadikan pantangan makanan laut tertentu sebagai simbol penghormatan dan hierarki sosial.',
      'Keliru: Suku Batak dan Toraja melarang hewan tertentu pada masa duka atau upacara adat untuk menghormati leluhur.',
    ],
    slideImg: slideRef('tabu', 4, 'reference'),
  },
  {
    id: 'sos-b-005',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C3',
    question:
      'Di sebuah desa pesisir, masyarakat adat menetapkan larangan menangkap ikan kerapu dan udang selama empat bulan musim pemijahan agar populasi laut pulih. Berdasarkan klasifikasi 6 jenis tabu makanan, praktik tersebut termasuk kategori mana?',
    options: [
      'Tabu kultural atau adat yang terikat pada siklus kalender pertanian.',
      'Tabu ritual atau upacara yang mensyaratkan penyucian diri kolektif.',
      'Tabu sosial berbasis status yang membatasi akses pangan antarprofesi.',
      'Tabu fisiologis atau medis untuk mencegah keracunan musim pancaroba.',
      'Tabu ekologis atau lingkungan untuk menjaga keseimbangan sumber daya.',
    ],
    correct: 4,
    explanation:
      'Larangan menangkap ikan pada musim kawin/pemijahan atau berburu hewan langka termasuk tabu ekologis/lingkungan karena berfungsi menjaga keberlanjutan populasi sumber pangan.',
    optionExplanations: [
      'Keliru: tabu kultural/adat umumnya terkait keyakinan kehamilan atau masa berkabung, bukan musim pemijahan.',
      'Keliru: tabu ritual/upacara berkaitan dengan puasa atau pantangan menjelang prosesi sakral tertentu.',
      'Keliru: tabu status/gender membedakan hak makan menurut kedudukan sosial atau jenis kelamin.',
      'Keliru: tabu fisiologis/medis merupakan pantangan karena kondisi penyakit tertentu seperti hipertensi.',
      'Benar: pembatasan panen saat musim kawin untuk menjaga stok ikan adalah contoh klasik tabu ekologis.',
    ],
    slideImg: slideRef('tabu', 5, 'reference'),
  },
  {
    id: 'sos-b-006',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C3',
    question:
      'Seorang pasien hipertensi stadium II secara konsisten menghindari makanan tinggi lemak jenuh dan jeroan atas anjuran tenaga kesehatan. Dalam taksonomi tabu makanan, pembatasan konsumsi tersebut diklasifikasikan sebagai?',
    options: [
      'Tabu fisiologis atau medis yang didasarkan pada kondisi kesehatan tubuh.',
      'Tabu ekologis yang menyesuaikan pola konsumsi dengan ketersediaan pangan.',
      'Tabu sosial yang lahir dari tuntutan gaya hidup kelas menengah perkotaan.',
      'Tabu kultural yang muncul dari persepsi tubuh "panas" dan "dingin".',
      'Tabu ritual yang menuntut pengendalian diri sebelum aktivitas keagamaan.',
    ],
    correct: 0,
    explanation:
      'Pembatasan makanan berlemak bagi penderita hipertensi merupakan contoh tabu fisiologis/medis dalam klasifikasi enam jenis tabu makanan karena didasarkan pada pertimbangan klinis tubuh.',
    optionExplanations: [
      'Benar: pantangan makanan berlemak pada penderita hipertensi masuk kategori tabu fisiologis/medis.',
      'Keliru: tabu ekologis bertujuan melindungi keberlanjutan hayati, bukan terapi penyakit degeneratif.',
      'Keliru: tabu sosial berkaitan dengan stratifikasi status, jabatan adat, atau gender.',
      'Keliru: persepsi "panas-dingin" tanpa dasar klinis termasuk tabu kultural/adat.',
      'Keliru: tabu ritual berkaitan dengan upacara adat atau keagamaan, bukan indikasi medis hipertensi.',
    ],
    slideImg: slideRef('tabu', 5, 'reference'),
  },
  {
    id: 'sos-b-007',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C4',
    question:
      'Tradisi pola makan vegetarian berbasis ajaran Hindu dan Buddha sering dikaji sebagai salah satu dampak positif tabu makanan terhadap gizi karena mekanisme utamanya adalah?',
    options: [
      'Menjamin kecukupan vitamin B12 dan besi heme secara alami dari fermentasi serealia.',
      'Menurunkan asupan lemak jenuh serta meningkatkan serat sehingga menekan risiko PTM.',
      'Menghilangkan seluruh potensi kontaminasi mikroba patogen pada rantai pengolahan pangan.',
      'Meningkatkan densitas energi harian balita tanpa memerlukan diversifikasi lauk nabati.',
      'Mengurangi kebutuhan asam amino esensial tubuh melalui adaptasi metabolisme jangka panjang.',
    ],
    correct: 1,
    explanation:
      'Dampak positif tradisi vegetarian Hindu/Buddha dalam materi adalah pola makan sederhana dan efisien yang rendah lemak serta tinggi serat, sehingga membantu menurunkan risiko penyakit degeneratif (PTM).',
    optionExplanations: [
      'Keliru: pola makan vegetarian justru rentan defisiensi vitamin B12 dan zat besi bila tidak terencana baik.',
      'Benar: rendah lemak jenuh dan tinggi serat berperan protektif terhadap penyakit degeneratif.',
      'Keliru: bahan nabati tetap dapat terkontaminasi mikroba jika higiene pengolahan buruk.',
      'Keliru: pola makan nabati murni cenderung lebih rendah densitas energi sehingga tetap butuh variasi lauk.',
      'Keliru: kebutuhan asam amino esensial manusia tetap mutlak dan tidak berkurang akibat adaptasi budaya.',
    ],
    slideImg: slideRef('tabu', 6, 'reference'),
  },
  {
    id: 'sos-b-008',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C4',
    question:
      'Pantangan mengonsumsi ikan laut pada ibu hamil di sebagian wilayah Jawa tradisional karena anggapan menimbulkan "bau amis" atau sifat "panas" secara spesifik berisiko menghambat aspek perkembangan janin yang mana?',
    options: [
      'Kalsifikasi enamel gigi sulung akibat minimnya asupan fluorida alami dari perairan.',
      'Pembentukan jaringan kolagen plasenta karena berkurangnya asupan vitamin C larut air.',
      'Perkembangan otak janin akibat rendahnya asupan protein hewani dan asam lemak omega-3.',
      'Pematangan surfaktan paru janin karena menurunnya sintesis vitamin K di saluran cerna.',
      'Pengaturan keseimbangan elektrolit cairan ketuban akibat minimnya natrium laut.',
    ],
    correct: 2,
    explanation:
      'Materi menjelaskan bahwa larangan ikan laut pada ibu hamil menimbulkan kekurangan protein dan asam lemak esensial (omega-3) yang sangat penting bagi perkembangan otak janin.',
    optionExplanations: [
      'Keliru: fluorida bukan zat gizi utama yang menjadi fokus risiko pantangan ikan laut pada ibu hamil.',
      'Keliru: vitamin C bersumber utama dari buah dan sayur, bukan dari ikan laut.',
      'Benar: ikan laut kaya protein bermutu tinggi dan omega-3 yang krusial untuk neurodevelopment janin.',
      'Keliru: vitamin K berperan pada pembekuan darah, bukan mekanisme utama risiko pantangan ikan laut.',
      'Keliru: natrium mudah diperoleh dari sumber pangan lain sehingga bukan defisiensi utama dari pantang ikan.',
    ],
    slideImg: slideRef('tabu', 7, 'reference'),
  },
  {
    id: 'sos-b-009',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C4',
    question:
      'Dalam kajian dampak negatif tabu makanan, fenomena "perpetuasi kemiskinan gizi lintas generasi" paling tepat digambarkan melalui rangkaian kejadian biologis-sosial yang mana?',
    options: [
      'Anak balita dipantang makan sayur hijau sehingga memicu karies gigi saat memasuki usia sekolah.',
      'Keluarga menghindari buah musiman selama ritual panen sehingga pengeluaran pangan rumah tangga naik.',
      'Ayah sebagai kepala keluarga mengurangi porsi karbohidrat sehingga produktivitas kerjanya menurun.',
      'Ibu hamil kurang zat besi akibat tabu daging merah lalu melahirkan bayi dengan berat lahir rendah.',
      'Lansia membatasi konsumsi produk susu fermentasi sehingga kepadatan massa tulang menurun cepat.',
    ],
    correct: 3,
    explanation:
      'Perpetuasi kemiskinan gizi lintas generasi terjadi ketika ibu hamil mengalami kekurangan zat besi (misalnya karena tabu daging merah), yang berdampak pada kelahiran bayi BBLR dan meneruskan siklus kurang gizi ke generasi berikutnya.',
    optionExplanations: [
      'Keliru: karies gigi lebih terkait gula bebas dan kebersihan mulut, bukan siklus gizi lintas generasi.',
      'Keliru: pengeluaran pangan saat panen tidak menjelaskan transmisi biologis kurang gizi antargenerasi.',
      'Keliru: penurunan karbohidrat ayah tidak langsung memutus atau meneruskan siklus gizi maternal-janin.',
      'Benar: anemia/defisiensi Fe pada ibu akibat pantang daging merah meningkatkan risiko BBLR yang berlanjut ke generasi berikutnya.',
      'Keliru: penurunan massa tulang lansia tidak ditransmisikan secara biologis ke keturunan berikutnya.',
    ],
    slideImg: slideRef('tabu', 7, 'reference'),
  },
  {
    id: 'sos-b-010',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C3',
    question:
      'Di kalangan sebagian masyarakat Suku Sasak di Lombok, terdapat pantangan konsumsi daging kambing bagi remaja putri karena dipercaya memicu "darah panas". Risiko klinis gizi utama yang mengintai kelompok ini adalah?',
    options: [
      'Defisiensi vitamin A yang memicu penurunan ketajaman penglihatan pada senja hari.',
      'Kekurangan iodium yang memperbesar kelenjar tiroid selama lonjakan pertumbuhan pubertas.',
      'Defisiensi asam folat murni yang menghambat pembentukan sel epitel saluran cerna.',
      'Kekurangan serat pangan larut yang memicu gangguan motilitas usus besar kronis.',
      'Anemia defisiensi zat besi akibat terbatasnya asupan sumber besi heme saat menstruasi.',
    ],
    correct: 4,
    explanation:
      'Pada kasus Lombok (Suku Sasak), pantangan daging kambing bagi remaja putri karena alasan "darah panas" berisiko memicu kekurangan zat besi (anemia), apalagi remaja putri mengalami kehilangan darah rutin saat menstruasi.',
    optionExplanations: [
      'Keliru: vitamin A lebih banyak dipasok oleh hati, telur, serta sayur dan buah berwarna kuning-jingga.',
      'Keliru: iodium terutama bersumber dari garam beriodium dan pangan laut, bukan daging kambing.',
      'Keliru: asam folat lebih dominan pada sayuran hijau tua dan kacang-kacangan dibanding daging kambing.',
      'Keliru: daging tidak mengandung serat pangan sehingga pantangannya tidak menyebabkan defisiensi serat.',
      'Benar: daging merah seperti kambing kaya besi heme; pantangannya pada remaja putri meningkatkan risiko anemia.',
    ],
    slideImg: slideRef('tabu', 10, 'reference'),
  },
  {
    id: 'sos-b-011',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C3',
    question:
      'Mengapa larangan konsumsi daging sapi pada masyarakat Hindu di Bali umumnya dinilai TIDAK menimbulkan dampak defisiensi gizi yang signifikan dibandingkan pantangan telur dan ikan pada ibu hamil Suku Dani di Papua?',
    options: [
      'Ketersediaan substitusi protein hewani seperti ayam dan ikan relatif mudah diakses dan diterima budaya Bali.',
      'Kebutuhan protein basal masyarakat agraris di Bali secara genetik lebih rendah dibanding penduduk pegunungan.',
      'Daging sapi memiliki nilai biologis protein yang jauh lebih rendah daripada karbohidrat kompleks lokal.',
      'Masyarakat Hindu di Bali hanya menerapkan pantangan daging sapi secara sementara pada hari raya tertentu.',
      'Penduduk Papua secara tradisional sudah memenuhi seluruh kebutuhan besi heme dari umbi-umbian lokal.',
    ],
    correct: 0,
    explanation:
      'Tabu daging sapi di Bali bersifat permanen namun dampaknya terhadap gizi tidak signifikan karena masyarakat tetap leluasa mengonsumsi substitusi protein hewani lain seperti ayam dan ikan, berbeda dengan tabu telur dan ikan pada ibu hamil Suku Dani yang mempersempit akses protein hewani dan memicu risiko anemia.',
    optionExplanations: [
      'Benar: keberadaan substitusi hewani yang diterima budaya (ayam, ikan) menetralkan risiko defisiensi gizi.',
      'Keliru: kebutuhan protein fisiologis manusia tidak ditentukan secara genetik lebih rendah pada etnis tertentu.',
      'Keliru: daging sapi justru memiliki nilai biologis protein tinggi dan kaya zat besi heme.',
      'Keliru: larangan daging sapi dalam ajaran Hindu bersifat permanen, bukan sekadar sementara saat hari raya.',
      'Keliru: umbi-umbian mengandung besi non-heme rendah, bukan sumber besi heme.',
    ],
    slideImg: slideRef('tabu', 9, 'reference'),
  },
  {
    id: 'sos-b-012',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C3',
    question:
      'Pada tradisi sebagian masyarakat Bugis dan Makassar di Sulawesi Selatan, anak kecil kerap dilarang mengonsumsi udang dan kepiting karena kekhawatiran gatal atau alergi. Dalam perspektif evaluasi gizi masyarakat, kondisi ini menjadi masalah gizi apabila?',
    options: [
      'Anak tetap menerima asupan ikan kembung, telur ayam, dan tempe secara teratur setiap hari.',
      'Keluarga tidak menyediakan sumber protein hewani maupun mineral laut alternatif yang setara.',
      'Orang tua mengganti udang dan kepiting dengan daging ayam kampung pada menu makan siang.',
      'Larangan hanya diterapkan pada anak yang memiliki riwayat medis alergi krustasea terkonfirmasi.',
      'Anak memperoleh variasi kacang-kacangan, tahu, dan susu pertumbuhan sesuai kebutuhan usianya.',
    ],
    correct: 1,
    explanation:
      'Dalam tabel kasus Indonesia, pantangan udang dan kepiting pada anak Bugis-Makassar berdampak kurangnya protein laut apabila keluarga tidak menyediakan sumber protein alternatif yang memadai.',
    optionExplanations: [
      'Keliru: jika ikan, telur, dan tempe tersedia rutin, kebutuhan protein anak tetap dapat terpenuhi.',
      'Benar: dampak negatif tabu muncul bila pangan bergizi yang dipantang tidak diganti alternatif sepadan.',
      'Keliru: substitusi dengan daging ayam kampung sudah menutupi kehilangan protein dari krustasea.',
      'Keliru: menghindari alergen pada anak yang terbukti alergi secara klinis adalah langkah medis tepat.',
      'Keliru: kombinasi protein nabati dan susu yang cukup tetap menjaga kecukupan gizi anak.',
    ],
    slideImg: slideRef('tabu', 9, 'reference'),
  },
  {
    id: 'sos-b-013',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C3',
    question:
      'Di wilayah Afrika Timur, suku Masai di Kenya secara kultural menolak mengonsumsi ikan karena dianggap makanan "orang miskin" atau tidak sesuai adat penggembala. Konsekuensi gizi paling menonjol dari tabu sosial ini di daerah tandus adalah?',
    options: [
      'Meningkatnya kasus keracunan merkuri pada anak-anak akibat substitusi susu ternak berlebih.',
      'Kelebihan asupan karbohidrat rafinasi karena ikan digantikan seluruhnya oleh roti putih impor.',
      'Hilangnya akses terhadap sumber protein hewani alternatif yang penting saat musim kering.',
      'Penurunan drastis kadar vitamin C darah akibat berkurangnya konsumsi minyak hati ikan.',
      'Terjadinya obesitas sentral dini akibat penggantian ikan dengan sayuran hijau lokal.',
    ],
    correct: 2,
    explanation:
      'Suku Masai memandang ikan sebagai makanan "orang miskin", sehingga di daerah tandus tabu ini mengurangi peluang memperoleh sumber protein hewani alternatif yang berharga.',
    optionExplanations: [
      'Keliru: susu ternak bukan sumber utama keracunan merkuri.',
      'Keliru: pola makan tradisional Masai berbasis produk ternak, bukan substitusi roti putih impor.',
      'Benar: penolakan ikan membuat komunitas kehilangan sumber protein alternatif di ekosistem tandus.',
      'Keliru: minyak hati ikan kaya vitamin A dan D, bukan vitamin C.',
      'Keliru: sayuran hijau lokal tidak memicu obesitas sentral dini.',
    ],
    slideImg: slideRef('tabu', 12, 'reference'),
  },
  {
    id: 'sos-b-014',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C4',
    question:
      'Larangan konsumsi daging hewan darat pada masa Jepang zaman Edo yang dipengaruhi ajaran Buddhis menghasilkan konsekuensi historis-gizi yang unik, yakni?',
    options: [
      'Terjadinya epidemi pelagra massal akibat ketergantungan total pada beras giling tanpa lauk.',
      'Ketergantungan penuh pada impor produk susu Eropa untuk menutup defisit kalsium tulang.',
      'Meningkatnya prevalensi cacing pita akibat peralihan cepat ke daging unggas mentah.',
      'Terbentuknya pola makan berbasis ikan dan pangan laut yang kaya asam lemak omega-3.',
      'Menghilangnya seluruh tradisi fermentasi kedelai karena dianggap menyerupai tekstur daging.',
    ],
    correct: 3,
    explanation:
      'Pada zaman Edo di Jepang, larangan Buddhis terhadap daging hewan darat justru mendorong berkembangnya pola makan berbasis ikan yang kaya omega-3.',
    optionExplanations: [
      'Keliru: pelagra terkait defisiensi niasin pada diet jagung murni, bukan pola makan ikan Jepang.',
      'Keliru: Jepang zaman Edo menjalankan kebijakan isolasi (Sakoku) dan tidak bergantung pada susu Eropa.',
      'Keliru: peralihan utama masyarakat Edo adalah menuju ikan dan hasil laut, bukan unggas mentah.',
      'Benar: larangan daging darat membentuk budaya kuliner ikan Jepang yang kaya asam lemak omega-3.',
      'Keliru: fermentasi kedelai (miso, natto, shoyu) justru berkembang kuat sebagai pendamping protein nabati.',
    ],
    slideImg: slideRef('tabu', 12, 'reference'),
  },
  {
    id: 'sos-b-015',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C3',
    question:
      'Dalam ketentuan Kosher Law (Torah) pada tradisi Yahudi, salah satu aturan kombinasi pangan yang secara khusus dilarang di samping konsumsi babi, udang, dan kerang adalah?',
    options: [
      'Mengonsumsi serealia beragi bersama buah-buahan segar pada jamuan makan pagi.',
      'Mengolah daging unggas dengan minyak nabati hasil perasan biji zaitun murni.',
      'Menyajikan ikan bersisik bersama sayuran umbi akar dalam satu wadah saji.',
      'Mengonsumsi kacang-kacangan kering bersamaan dengan madu alami tanpa dimasak.',
      'Mencampurkan produk susu dengan daging dalam satu hidangan atau waktu makan.',
    ],
    correct: 4,
    explanation:
      'Kosher Law dalam tradisi Yahudi (Torah/Kitab Imamat) melarang babi, hewan laut tanpa sisik/sirip seperti udang dan kerang, serta melarang pencampuran susu dan daging.',
    optionExplanations: [
      'Keliru: serealia dan buah tidak dilarang dikombinasikan dalam aturan Kosher sehari-hari.',
      'Keliru: minyak zaitun bersifat netral (pareve) dan boleh digunakan bersama daging unggas kosher.',
      'Keliru: ikan bersisik dan sayuran umbi diperbolehkan bersama dalam hukum Kosher.',
      'Keliru: kacang-kacangan dan madu tidak termasuk pasangan terlarang dalam Kosher Law.',
      'Benar: pemisahan ketat antara susu dan daging merupakan ciri khas utama Kosher Law.',
    ],
    slideImg: slideRef('tabu', 11, 'reference'),
  },
  {
    id: 'sos-b-016',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C3',
    question:
      'Pantangan mengonsumsi telur pada anak balita di beberapa komunitas karena anggapan bahwa telur bersifat "panas" atau menyebabkan bisul berdampak langsung pada risiko masalah gizi berikut, yaitu?',
    options: [
      'Anemia gizi dan stunting akibat berkurangnya asupan protein lengkap serta mikronutrien.',
      'Hipervitaminosis A karena keluarga mengganti telur dengan konsumsi wortel berlebihan.',
      'Obesitas dini akibat meningkatnya asupan lemak tak jenuh ganda dari lauk nabati.',
      'Gangguan pembekuan darah akibat rendahnya asupan vitamin K dari kuning telur.',
      'Defisiensi iodium berat karena telur merupakan satu-satunya sumber iodium pedalaman.',
    ],
    correct: 0,
    explanation:
      'Telur kaya protein bermutu tinggi, zat besi, kolin, dan vitamin-mineral penting bagi tumbuh kembang; pantang telur pada balita karena dianggap "panas" meningkatkan risiko defisiensi mikronutrien, anemia, dan stunting.',
    optionExplanations: [
      'Benar: hilangnya telur tanpa pengganti setara pada balita memperbesar risiko anemia dan stunting.',
      'Keliru: beta-karoten dari wortel tidak menyebabkan hipervitaminosis A toksik seperti retinol hewani.',
      'Keliru: lemak tak jenuh ganda dari lauk nabati tidak serta-merta menyebabkan obesitas dini.',
      'Keliru: sumber utama vitamin K adalah sayuran hijau gelap dan sintesis flora usus, bukan telur.',
      'Keliru: sumber utama iodium masyarakat adalah garam beriodium dan hasil laut, bukan semata telur.',
    ],
    slideImg: slideRef('tabu', 7, 'reference'),
  },
  {
    id: 'sos-b-017',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C2',
    question:
      'Selain melindungi kesehatan dan mengatur sumber daya alam, fungsi sosial tabu makanan pada masyarakat tradisional yang berperan memperkuat solidaritas internal komunitas disebut fungsi?',
    options: [
      'Efisiensi ekonomi rumah tangga dalam menekan biaya konsumsi lauk hewani.',
      'Identitas sosial dan spiritual yang membedakan batas "kami" dan "mereka".',
      'Standardisasi kuliner daerah guna memudahkan pertukaran bahan antarsuku.',
      'Modernisasi distribusi pangan untuk menjamin pemerataan stok musim paceklik.',
      'Netralisasi konflik agraria melalui pembagian lahan berburu secara merata.',
    ],
    correct: 1,
    explanation:
      'Salah satu dari 4 fungsi sosial-ekologis tabu zaman dahulu adalah membangun identitas sosial dan spiritual, yang menumbuhkan kohesi kelompok sekaligus membedakan "kami" dan "mereka".',
    optionExplanations: [
      'Keliru: efisiensi biaya bukan salah satu dari empat fungsi sosial-ekologis klasik tabu makanan.',
      'Benar: identitas sosial-spiritual menciptakan kohesi internal serta penanda batas "kami" versus "mereka".',
      'Keliru: tabu justru membedakan praktik makan antarkelompok, bukan menyeragamkannya.',
      'Keliru: konsep modernisasi distribusi pangan tidak relevan dengan fungsi tabu zaman dahulu.',
      'Keliru: pembagian lahan agraria merupakan ranah hukum adat pertanahan, bukan fungsi identitas tabu.',
    ],
    slideImg: slideRef('tabu', 3, 'reference'),
  },
  {
    id: 'sos-b-018',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C3',
    question:
      'Di Sumatera Barat (Minangkabau), sebagian ibu hamil menghindari buah nanas karena kepercayaan dapat memicu keguguran. Evaluasi gizi terhadap tabu ini menunjukkan bahwa dampaknya relatif tidak signifikan apabila?',
    options: [
      'Ibu hamil meningkatkan konsumsi suplemen kalsium dosis tinggi untuk mengganti enzim bromelain.',
      'Keluarga mengganti porsi buah harian ibu dengan tambahan nasi dan lauk tinggi lemak jenuh.',
      'Kebutuhan vitamin, mineral, dan serat ibu tetap tercukupi dari aneka buah lokal lainnya.',
      'Ibu hamil hanya mengonsumsi nanas olahan yang telah direbus bersama gula dalam jumlah besar.',
      'Konsumsi sayur hijau ikut dibatasi sementara agar keseimbangan asam lambung ibu terjaga.',
    ],
    correct: 2,
    explanation:
      'Pantangan nanas pada ibu hamil di Minangkabau tidak menimbulkan dampak gizi signifikan selama kebutuhan vitamin, mineral, dan serat tetap dipenuhi dari jenis buah lain yang tidak dipantang.',
    optionExplanations: [
      'Keliru: kalsium bukan pengganti fungsi vitamin dan serat buah, dan bromelain bukan zat gizi esensial.',
      'Keliru: nasi dan lemak jenuh tidak menggantikan vitamin C, folat, dan serat dari buah-buahan.',
      'Benar: substitusi dengan aneka buah lain yang diterima budaya menjaga kecukupan mikronutrien ibu.',
      'Keliru: merebus nanas dengan gula tinggi tidak menyelesaikan aspek pantangan budaya maupun gizi buah.',
      'Keliru: membatasi sayur hijau justru memperburuk risiko defisiensi folat dan zat besi ibu hamil.',
    ],
    slideImg: slideRef('tabu', 9, 'reference'),
  },
  {
    id: 'sos-b-019',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C2',
    question:
      'Manakah tiga kelompok masyarakat yang secara khusus diidentifikasi paling rentan mengalami dampak negatif tabu makanan terhadap status gizi?',
    options: [
      'Pekerja lapangan usia produktif, atlet remaja, serta lansia di panti wreda.',
      'Kepala keluarga, tokoh adat pedesaan, serta pedagang pasar tradisional.',
      'Laki-laki dewasa, mahasiswa rantau, serta pekerja sektor industri malam.',
      'Ibu hamil dan menyusui, balita dan anak-anak, serta kelompok remaja putri.',
      'Penderita alergi musiman, pekerja kantoran, serta wisatawan lintas budaya.',
    ],
    correct: 3,
    explanation:
      'Kelompok rentan terdampak tabu makanan adalah ibu hamil & menyusui, balita & anak-anak, serta remaja putri karena kebutuhan zat gizi (protein, Fe, Ca, omega-3) mereka meningkat tajam sementara pantangan adat kerap menyasar kelompok ini.',
    optionExplanations: [
      'Keliru: pekerja produktif dan atlet tidak termasuk tiga kelompok rentan utama dalam materi tabu.',
      'Keliru: kepala keluarga dan tokoh adat umumnya justru mendapat prioritas pangan dalam struktur sosial.',
      'Keliru: laki-laki dewasa dan pekerja industri jarang menjadi sasaran utama pantangan reproduktif.',
      'Benar: ibu hamil/menyusui, balita/anak, dan remaja putri adalah tiga kelompok paling rentan terhadap tabu.',
      'Keliru: wisatawan dan pekerja kantoran bukan kelompok sasaran kerentanan gizi akibat tabu adat.',
    ],
    slideImg: slideRef('tabu', 8, 'reference'),
  },
  {
    id: 'sos-b-020',
    topic: 'Tabu Makanan & Aspek Gizi',
    deckId: 'tabu',
    bloom: 'C3',
    question:
      'Pada tradisi Suku Batak dan Toraja, larangan mengonsumsi hewan tertentu pada masa duka atau upacara adat memiliki latar belakang sosial-budaya utama berupa?',
    options: [
      'Klasifikasi hewan najis sebagaimana tercantum dalam hukum pangan Semitik kuno.',
      'Pembatasan ekologis akibat kelangkaan satwa endemik di kawasan hutan lindung.',
      'Pencegahan infeksi parasit zoonosis yang menular cepat saat musim kemarau panjang.',
      'Pembedaan status ekonomi antara keluarga penyelenggara pesta dan tamu undangan.',
      'Penghormatan kepada leluhur serta pemeliharaan kesakralan prosesi ritual adat.',
    ],
    correct: 4,
    explanation:
      'Pada Suku Batak dan Toraja, pantangan hewan tertentu saat masa duka atau upacara adat dilakukan sebagai bentuk penghormatan kepada leluhur dan menjaga kesakralan ritual.',
    optionExplanations: [
      'Keliru: konsep najis Semitik merujuk pada tradisi Mesir Kuno, Yahudi, atau Islam, bukan Batak/Toraja.',
      'Keliru: alasan utamanya adalah kesakralan ritual dan penghormatan leluhur, bukan konservasi satwa.',
      'Keliru: motif pencegahan zoonosis merupakan penjelasan kesehatan historis larangan babi di iklim panas.',
      'Keliru: pantangan masa duka tidak ditujukan untuk membedakan kelas ekonomi tamu undangan.',
      'Benar: penghormatan terhadap leluhur dan kesakralan upacara adat menjadi dasar tabu tersebut.',
    ],
    slideImg: slideRef('tabu', 4, 'reference'),
  },

  // ================= MATERI 2: NILAI SOSIAL PANGAN & MAKANAN (20 SOAL) =================
  {
    id: 'sos-b-021',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C3',
    question:
      'Dalam evolusi tiga fase terbentuknya pola hidangan manusia, pergeseran dari sub-fase "berburu dan memetik" menuju sub-fase "berburu dan meramu" pada Fase Ekstraksi ditandai oleh perubahan ekologis apa?',
    options: [
      'Mengecilnya ukuran hewan buruan akibat adaptasi lingkungan sehingga pangan nabati makin dominan.',
      'Ditemukannya teknologi pengeringan dan pengasinan industri yang menggeser pangan segar.',
      'Mulainya kegiatan menggembala ternak ruminansia dan bercocok tanam menetap di lembah sungai.',
      'Meningkatnya populasi predator besar yang memaksa manusia meninggalkan seluruh bahan nabati.',
      'Terbentuknya sistem perdagangan barter antarbenua yang memperkaya jenis rempah olahan.',
    ],
    correct: 0,
    explanation:
      'Pada Fase Ekstraksi, awalnya manusia berburu hewan besar & memetik (dominan hewani), lalu bergeser ke berburu & meramu (dominan nabati) karena ukuran hewan buruan mengecil akibat adaptasi lingkungan, tetap tanpa mengembalikan/memperbaiki lingkungan.',
    optionExplanations: [
      'Benar: mengecilnya hewan buruan membuat proporsi pangan nabati hasil meramu menjadi lebih dominan.',
      'Keliru: pengolahan industri termasuk Fase 3 (Produksi dan Sintesis Teknokimia).',
      'Keliru: menggembala dan bercocok tanam merupakan ciri Fase 2 (Ekstraksi dan Rehabilitasi/Regenerasi).',
      'Keliru: pergeseran sub-fase justru meningkatkan peran nabati, bukan meninggalkannya.',
      'Keliru: perdagangan barter antarbenua muncul jauh setelah fase ekstraksi prasejarah.',
    ],
    slideImg: slideRef('nilai', 3, 'reference'),
  },
  {
    id: 'sos-b-022',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C2',
    question:
      'Ciri pembeda utama antara Fase Ekstraksi dengan Fase Ekstraksi dan Rehabilitasi/Regenerasi dalam sejarah perkembangan pola hidangan masyarakat adalah?',
    options: [
      'Penggunaan bahan tambahan pangan sintetis untuk memperpanjang masa simpan bahan pokok.',
      'Adanya upaya memperbaiki atau mengembalikan sumber pangan melalui bertani dan beternak.',
      'Ketergantungan total pada distribusi pasar modern serta rantai pasok pendingin regional.',
      'Larangan mutlak mengonsumsi hasil buruan liar demi menjaga ketertiban hukum kerajaan.',
      'Peralihan lengkap dari makanan pokok berbasis serealia menuju pangan olahan siap saji.',
    ],
    correct: 1,
    explanation:
      'Fase Ekstraksi hanya mengambil dari alam tanpa mengembalikan/memperbaiki lingkungan, sedangkan Fase Ekstraksi dan Rehabilitasi/Regenerasi melibatkan kegiatan menggembala, bercocok tanam, beternak, dan bertani serta menghasilkan makanan olahan.',
    optionExplanations: [
      'Keliru: sintesis bahan tambahan dan olahan industri adalah ciri Fase 3 (Produksi & Sintesis Teknokimia).',
      'Benar: rehabilitasi/regenerasi ditandai oleh budidaya (bertani, bercocok tanam, beternak, menggembala).',
      'Keliru: pasar modern dan rantai dingin merupakan perkembangan teknologi pangan modern.',
      'Keliru: pembeda fase ini bersifat ekologis-produktif, bukan sekadar larangan hukum kerajaan.',
      'Keliru: makanan olahan siap saji modern bukan ciri transisi dari Fase 1 ke Fase 2.',
    ],
    slideImg: slideRef('nilai', 4, 'reference'),
  },
  {
    id: 'sos-b-023',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C3',
    question:
      'Dalam struktur kewenangan pangan keluarga muda yang masih tinggal serumah dengan orang tua, figur yang sering kali memegang kekuasaan paling besar menentukan makanan anak, ibu hamil, dan ibu menyusui adalah?',
    options: [
      'Ayah melalui penetapan anggaran belanja mingguan di pasar tradisional.',
      'Ibu melalui penguasaan penuh teknik pengolahan makanan di dapur.',
      'Nenek melalui otoritas pengalaman tradisi dalam keluarga besar.',
      'Kakak tertua melalui pengaruh preferensi jajan di lingkungan sebaya.',
      'Kader kesehatan setempat melalui kunjungan posyandu setiap bulan.',
    ],
    correct: 2,
    explanation:
      'Materi menjelaskan bahwa dalam keluarga inti ibu berwenang atas makanan dan ayah mengontrol rasa secara tidak langsung, namun pada keluarga muda yang tinggal serumah dengan orang tua, nenek sering berkuasa menentukan makanan anak, ibu hamil, dan ibu menyusui.',
    optionExplanations: [
      'Keliru: ayah umumnya menjalankan peran kontrol tidak langsung terhadap cita rasa hidangan.',
      'Keliru: dalam keluarga besar serumah, kewenangan ibu muda sering tersubordinasi oleh nenek.',
      'Benar: nenek kerap memegang otoritas penentuan menu anak, bumil, dan busui pada keluarga muda serumah.',
      'Keliru: kakak tertua tidak memegang kewenangan struktural penentuan makan ibu hamil/menyusui.',
      'Keliru: kader posyandu merupakan figur eksternal, bukan bagian dari struktur kewenangan internal serumah.',
    ],
    slideImg: slideRef('nilai', 6, 'reference'),
  },
  {
    id: 'sos-b-024',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C3',
    question:
      'Mengapa pendapat tokoh tidak resmi dalam suatu masyarakat sering kali mampu mengalahkan efektivitas anjuran pejabat atau tokoh resmi dalam mengubah pola konsumsi pangan?',
    options: [
      'Tokoh tidak resmi memiliki wewenang hukum untuk menetapkan pajak serta subsidi pangan daerah.',
      'Tokoh tidak resmi selalu memiliki latar belakang pendidikan formal ilmu gizi yang lebih tinggi.',
      'Tokoh resmi tidak memiliki akses komunikasi langsung terhadap jaringan distribusi pangan lokal.',
      'Tokoh tidak resmi memperoleh legitimasi sosial dari popularitas, status, kearifan, atau pengalaman.',
      'Masyarakat modern secara sistematis menolak seluruh program pangan yang berasal dari pemerintah.',
    ],
    correct: 3,
    explanation:
      'Pendapat tokoh tidak resmi muncul dari popularitas, kekayaan, status sosial, kearifan, atau pengalaman yang dekat dengan keseharian warga, sehingga pengaruhnya sering mengalahkan tokoh atau pejabat resmi.',
    optionExplanations: [
      'Keliru: pajak dan subsidi merupakan kewenangan formal pemerintah, bukan tokoh tidak resmi.',
      'Keliru: pengaruh tokoh tidak resmi bukan karena gelar akademik gizi, melainkan kharisma/kearifan sosial.',
      'Keliru: pejabat resmi justru memiliki jalur birokrasi dan regulasi distribusi pangan.',
      'Benar: popularitas, status sosial, kekayaan, dan kearifan pengalaman membuat pesannya sangat persuasif.',
      'Keliru: pernyataan bahwa masyarakat menolak seluruh program pemerintah tidak akurat dan terlalu mutlak.',
    ],
    slideImg: slideRef('nilai', 7, 'reference'),
  },
  {
    id: 'sos-b-025',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C3',
    question:
      'Strategi pemasaran perusahaan makanan komersial yang menampilkan gaya hidup kelas ekonomi atas untuk menarik konsumen kelas menengah memanfaatkan mekanisme sosial yang disebut?',
    options: [
      'Kewenangan formal negara dalam standardisasi bahan pokok nasional.',
      'Fungsi religi dan magis makanan dalam memperkuat ikatan genealogis.',
      'Kewibawaan tokoh adat dalam menjaga kesakralan resep tradisional.',
      'Adaptasi fisiologis gastronomi akibat perbedaan iklim geografis.',
      'Pengaruh panutan dan kelompok referensi guna menyamai strata lebih tinggi.',
    ],
    correct: 4,
    explanation:
      'Panutan dan kelompok sebaya/referensi bekerja melalui keinginan individu meniru kebiasaan strata sosial lebih tinggi agar dianggap berstatus sama—celah psikososial inilah yang banyak dimanfaatkan perusahaan komersial.',
    optionExplanations: [
      'Keliru: standardisasi negara adalah instrumen kebijakan publik, bukan iklan gaya hidup.',
      'Keliru: fungsi religi/magis berkaitan dengan ritual dan simbol kepercayaan, bukan aspirasi kelas iklan.',
      'Keliru: tokoh adat menjaga norma tradisional, bukan strategi komersial produk modern.',
      'Keliru: fungsi gastronomi berkaitan dengan cita rasa dan tekstur lokal, bukan aspirasi status iklan.',
      'Benar: aspirasi meniru kelompok referensi/strata lebih tinggi dimanfaatkan luas oleh industri pangan.',
    ],
    slideImg: slideRef('nilai', 8, 'reference'),
  },
  {
    id: 'sos-b-026',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C3',
    question:
      'Hubungan antara jumlah anggota rumah tangga dengan kecukupan konsumsi gizi per kapita yang ditunjukkan dalam kajian faktor sosial rumah tangga adalah?',
    options: [
      'Bertambahnya anggota rumah tangga menurunkan asupan energi-protein per kapita, terutama >6 orang.',
      'Rumah tangga besar meningkatkan keragaman lauk harian karena efisiensi pembagian kerja memasak.',
      'Jumlah anggota rumah tangga utamanya berdampak pada vitamin larut air dibandingkan asupan energi.',
      'Prevalensi defisit protein per kapita paling sering ditemukan pada keluarga inti 2 hingga 3 jiwa.',
      'Penurunan asupan per kapita pada rumah tangga besar lebih dominan terjadi bila ayah bekerja di kota.',
    ],
    correct: 0,
    explanation:
      'Semakin banyak jumlah anggota rumah tangga, distribusi pangan makin terbagi sehingga asupan energi dan protein per kapita per hari cenderung menurun, dengan prevalensi masalah tertinggi pada rumah tangga beranggotakan >6 orang.',
    optionExplanations: [
      'Benar: beban tanggungan besar (>6 orang) berkorelasi dengan penurunan asupan energi dan protein per kapita.',
      'Keliru: pada pendapatan tetap, jumlah anggota besar justru memperkecil porsi dan keragaman per kapita.',
      'Keliru: dampak utama yang tercatat justru pada penurunan asupan energi dan protein per kapita.',
      'Keliru: rumah tangga kecil (2–3 orang) umumnya memiliki alokasi pangan per kapita lebih baik.',
      'Keliru: penurunan per kapita terjadi karena rasio pendapatan-pangan terhadap jumlah tanggungan, bukan semata pekerjaan ayah.',
    ],
    slideImg: slideRef('nilai', 10, 'reference'),
  },
  {
    id: 'sos-b-027',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C4',
    question:
      'Mengapa peningkatan penghasilan ibu yang bekerja sering kali memberikan perbaikan konsumsi pangan seluruh rumah tangga yang lebih nyata dibandingkan kenaikan penghasilan ayah dalam jumlah setara?',
    options: [
      'Ibu bekerja memiliki kewenangan formal menentukan harga bahan pokok di pasar lokal.',
      'Ibu cenderung mengalokasikan proporsi uang lebih besar untuk belanja pangan rumah tangga.',
      'Ayah secara kultural dilarang membelanjakan penghasilannya untuk kebutuhan konsumsi anak.',
      'Ibu bekerja selalu memiliki waktu memasak lebih panjang dibandingkan ibu rumah tangga penuh.',
      'Kenaikan penghasilan ayah secara otomatis dialihkan seluruhnya untuk biaya upacara adat.',
    ],
    correct: 1,
    explanation:
      'Dalam kajian status pekerjaan orang tua, meskipun ayah berperan instrumental/produktif, ibu lebih cenderung mengalokasikan pendapatan yang dikelolanya langsung untuk belanja makanan, sehingga naiknya penghasilan ibu bekerja memperbaiki konsumsi seluruh rumah tangga.',
    optionExplanations: [
      'Keliru: ibu tidak menentukan harga pasar, melainkan memengaruhi keputusan alokasi belanja keluarga.',
      'Benar: proporsi pendapatan ibu yang diarahkan pada belanja pangan keluarga relatif lebih tinggi.',
      'Keliru: tidak ada larangan kultural bagi ayah untuk membiayai pangan anak; perbedaannya pada pola alokasi.',
      'Keliru: ibu bekerja justru sering menghadapi keterbatasan waktu memasak.',
      'Keliru: pengeluaran ayah tidak otomatis dialihkan seluruhnya ke upacara adat.',
    ],
    slideImg: slideRef('nilai', 10, 'reference'),
  },
  {
    id: 'sos-b-028',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C2',
    question:
      'Menurut Almatsier (2002), preferensi masyarakat Eropa terhadap "soft food", kesukaan masyarakat Afrika tropis terhadap makanan yang dikunyah seperti daging, serta pilihan struktur granula beras tertentu di Asia mencerminkan fungsi sosial makanan yang mana?',
    options: [
      'Fungsi komunikasi sosial dalam membangun keakraban antarbangsa.',
      'Pernyataan status sosial untuk membedakan golongan ekonomi atas.',
      'Gastronomic function yang berkaitan dengan kenikmatan psikologis dan budaya.',
      'Simbol kekuasaan dan kekuatan dalam hubungan politik internasional.',
      'Fungsi religi dan magis yang menghubungkan manusia dengan alam gaib.',
    ],
    correct: 2,
    explanation:
      'Gastronomic function (fungsi dalam perut besar) menurut Almatsier (2002) menjelaskan bagaimana latar budaya membentuk kenikmatan psikologis terhadap tekstur dan cita rasa—misalnya soft food di Eropa, tekstur kunyah di Afrika tropis, granula beras di Asia, dan rempah/pedas di Indonesia.',
    optionExplanations: [
      'Keliru: fungsi komunikasi berkaitan dengan penyampaian pesan sosial seperti silaturahmi dan jamuan.',
      'Keliru: pernyataan status sosial dicontohkan oleh roti putih vs roti cokelat di Eropa.',
      'Benar: preferensi tekstur, granula, dan rempah lintas kawasan merupakan wujud gastronomic function.',
      'Keliru: simbol kekuasaan merujuk pada prioritas pangan ayah/majikan atau diplomasi bantuan pangan.',
      'Keliru: fungsi religi/magis menyangkut makna sakral upacara seperti tumpeng, padi Dewi Sri, atau sagu.',
    ],
    slideImg: slideRef('nilai', 13, 'reference'),
  },
  {
    id: 'sos-b-029',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C3',
    question:
      'Asal-usul penamaan kelompok "Eskimo" oleh suku tetangganya, Algonquin Indians, karena kebiasaan mengonsumsi daging mentah menjadi ilustrasi klasik dari fungsi sosial makanan menurut Almatsier (2002) sebagai?',
    options: [
      'Pernyataan status ekonomi melalui prestise teknik pengolahan pangan.',
      'Fungsi komunikasi antarsuku dalam perjanjian damai wilayah perburuan.',
      'Simbol kekuasaan politik kelompok mayoritas atas wilayah tundra.',
      'Arti dan identitas budaya yang membedakan ciri khas satu komunitas.',
      'Fungsi magis untuk memperoleh kekuatan hewan buruan di iklim kutub.',
    ],
    correct: 3,
    explanation:
      'Penamaan Eskimo oleh Algonquin Indians karena kebiasaan makan daging mentah—sebagaimana larangan sapi pada Hindu dan babi pada Islam—merupakan contoh makanan sebagai arti dan identitas budaya.',
    optionExplanations: [
      'Keliru: penamaan itu bukan soal prestise ekonomi, melainkan penanda identitas kebiasaan makan.',
      'Keliru: konteksnya adalah pelabelan identitas budaya oleh tetangga, bukan jamuan perjanjian damai.',
      'Keliru: ini bukan contoh bantuan pangan atau hierarki kekuasaan politik.',
      'Benar: kebiasaan pangan dijadikan penanda identitas budaya yang membedakan suatu kelompok etnis.',
      'Keliru: contoh fungsi magis dalam materi adalah Dewi Sri, sagu "Agustina", jagung Madura, dan tumpeng.',
    ],
    slideImg: slideRef('nilai', 14, 'reference'),
  },
  {
    id: 'sos-b-030',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C3',
    question:
      'Dalam kajian fungsi religi dan magis pangan di Indonesia, komoditas sagu di sebagian budaya lokal dipersonifikasikan sebagai sosok wanita bernama "Agustina" sehingga memiliki aturan sosial-budaya tertentu, yakni?',
    options: [
      'Hanya boleh dimasak oleh perempuan lansia pada puncak musim panen raya.',
      'Wajib diolah bersama santan dan kunyit sebelum disajikan pada jamuan adat.',
      'Dilarang dikonsumsi oleh laki-laki dewasa menjelang keberangkatan melaut.',
      'Harus ditanam di dekat perbatasan kampung agar melindungi warga dari wabah.',
      'Tidak boleh dipanen oleh perempuan sehingga proses pemanenannya dilakukan laki-laki.',
    ],
    correct: 4,
    explanation:
      'Dalam materi fungsi religi dan magis, sagu dipandang sebagai figur wanita bernama "Agustina", sehingga secara adat tidak boleh dipanen oleh perempuan dan harus dipanen oleh laki-laki.',
    optionExplanations: [
      'Keliru: aturan adatnya mengatur siapa yang boleh memanen, bukan larangan memasak selain lansia.',
      'Keliru: olahan santan dan kunyit lebih identik dengan simbolisme nasi kuning/tumpeng.',
      'Keliru: tidak ada larangan konsumsi sagu bagi laki-laki melaut dalam simbolisme "Agustina".',
      'Keliru: sagu tumbuh alami di lahan rawa dan simbolismenya terkait pembagian gender saat panen.',
      'Benar: personifikasi sagu sebagai wanita "Agustina" membuat pemanenannya hanya boleh dilakukan laki-laki.',
    ],
    slideImg: slideRef('nilai', 15, 'reference'),
  },
  {
    id: 'sos-b-031',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C3',
    question:
      'Simbolisme filosofis tanaman jagung dalam budaya masyarakat Madura yang tercermin pada susunan butirannya yang rapat di satu bonggol dimaknai sebagai representasi nilai sosial apa?',
    options: [
      'Ikatan genealogis dan kekerabatan masyarakat yang kuat serta tersusun erat.',
      'Kerendahan hati manusia yang semakin berilmu akan semakin menunduk.',
      'Keluwesan perantau dalam beradaptasi di berbagai kondisi geografis baru.',
      'Penyerahan diri penuh sepasang pengantin dalam membangun rumah tangga.',
      'Keseimbangan status sosial antara golongan bangsawan dan rakyat jelata.',
    ],
    correct: 0,
    explanation:
      'Dalam fungsi religi dan magis pangan: padi (Dewi Sri) melambangkan makin berisi makin merunduk; singkong melambangkan kemudahan beradaptasi karena tumbuh di mana-mana; sedangkan jagung bagi orang Madura melambangkan ikatan genealogis yang kuat seperti butiran jagung tersusun rapi di bonggol.',
    optionExplanations: [
      'Benar: susunan rapi butiran jagung di bonggol dimaknai sebagai ikatan genealogis kuat masyarakat Madura.',
      'Keliru: filosofi "makin berisi makin merunduk" melekat pada tanaman padi (Dewi Sri).',
      'Keliru: kemampuan tumbuh dan menyesuaikan diri di mana-mana adalah simbolisme tanaman singkong.',
      'Keliru: penyerahan diri pengantin adalah makna ritual saling suap nasi pada fungsi komunikasi.',
      'Keliru: simbolisme jagung Madura berfokus pada kohesi kekerabatan, bukan hierarki kelas sosial.',
    ],
    slideImg: slideRef('nilai', 15, 'reference'),
  },
  {
    id: 'sos-b-032',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C3',
    question:
      'Tradisi "saling suap nasi" pada upacara perkawinan, kebiasaan membawakan makanan kesukaan calon mertua, serta penyajian makanan nadzar merupakan manifestasi fungsi sosial makanan menurut Almatsier (2002) sebagai?',
    options: [
      'Pernyataan status sosial untuk menampakkan kemampuan finansial keluarga.',
      'Fungsi komunikasi ("say it with foods") dengan sesama maupun Yang Maha Kuasa.',
      'Simbol kekuasaan yang menegaskan posisi dominan pihak pemberi hidangan.',
      'Gastronomic function yang menonjolkan kekayaan rempah khas suatu daerah.',
      'Arti budaya yang membedakan kelompok etnis berdasarkan bahan pokoknya.',
    ],
    correct: 1,
    explanation:
      'Fungsi komunikasi ("say it with foods" / hospitality) mencakup makan bersama, silaturahmi, jamuan bisnis, saling suap nasi saat menikah (penyerahan diri), membawa makanan untuk calon mertua, hingga makanan nadzar sebagai komunikasi dengan Yang Maha Kuasa.',
    optionExplanations: [
      'Keliru: tujuan utamanya adalah penyampaian pesan relasional dan spiritual, bukan pamer kelas sosial.',
      'Benar: seluruh praktik tersebut menyampaikan pesan kasih, hormat, kesepakatan, dan syukur melalui makanan.',
      'Keliru: saling suap nasi dan nadzar bukan bentuk dominasi politik atau kekuasaan struktural.',
      'Keliru: gastronomic function berfokus pada kenikmatan sensorik rasa dan tekstur, bukan pesan sosial.',
      'Keliru: arti budaya berfungsi menandai identitas kolektif antarkelompok etnis atau agama.',
    ],
    slideImg: slideRef('nilai', 17, 'reference'),
  },
  {
    id: 'sos-b-033',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C3',
    question:
      'Dalam sejarah sosial masyarakat Eropa, perbedaan persepsi prestise antara roti putih (white bread) yang diasosiasikan dengan kelas ekonomi tinggi dan roti cokelat (brown bread) bagi kelas bawah menggambarkan fungsi sosial makanan berupa?',
    options: [
      'Gastronomic function akibat keunggulan nilai serat alami roti putih.',
      'Fungsi religi yang membedakan jenis roti harian dan roti perjamuan.',
      'Pernyataan status sosial melalui konsumsi makanan berprestise tertentu.',
      'Fungsi komunikasi bisnis dalam mempererat relasi perdagangan gandum.',
      'Simbol kekuasaan militer dalam mengamankan jalur distribusi pangan.',
    ],
    correct: 2,
    explanation:
      'Contoh klasik fungsi pernyataan status sosial (Almatsier, 2002) adalah roti putih (white bread) di Eropa yang dianggap simbol golongan ekonomi tinggi dibandingkan roti sawo matang (brown bread) milik golongan kurang mampu—meski secara gizi roti utuh justru lebih kaya serat.',
    optionExplanations: [
      'Keliru: roti putih justru lebih rendah serat dibanding brown bread; pembeda utamanya adalah prestise sosial.',
      'Keliru: pembagian white bread vs brown bread dalam materi adalah kategori stratifikasi ekonomi, bukan ritual.',
      'Benar: jenis roti dijadikan penanda kelas sosial dan prestise ekonomi di masyarakat Eropa.',
      'Keliru: ini bukan praktik hospitality atau komunikasi dagang, melainkan pembeda status kelas.',
      'Keliru: simbol kekuasaan militer lebih terkait bantuan pangan antarnegara.',
    ],
    slideImg: slideRef('nilai', 19, 'reference'),
  },
  {
    id: 'sos-b-034',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C4',
    question:
      'Praktik bantuan pangan dari negara maju kepada negara miskin yang disertai kepentingan kendali politik dan militer sejajar secara konseptual dengan praktik rumah tangga yang mana menurut klasifikasi Almatsier (2002)?',
    options: [
      'Kebiasaan bertukar masakan antartetangga pada perayaan hari besar keagamaan.',
      'Penyajian bubur merah putih untuk menandai kelahiran anggota keluarga baru.',
      'Pemilihan beras pera atau pulen berdasarkan kebiasaan kuliner turun-temurun.',
      'Pengutamaan porsi terbaik bagi ayah dan pembedaan makanan majikan dengan pembantu.',
      'Pembelian bahan pangan impor organik agar keluarga dipandang modern oleh kerabat.',
    ],
    correct: 3,
    explanation:
      'Keduanya merupakan wujud fungsi ke-6 Almatsier (2002): Simbol Kekuasaan dan Kekuatan—baik pada tingkat mikro rumah tangga (pengutamaan makanan ayah/suami dan pembedaan makanan majikan vs pembantu) maupun tingkat makro antarbangsa (bantuan pangan demi kendali politik/militer).',
    optionExplanations: [
      'Keliru: bertukar masakan antartetangga termasuk fungsi komunikasi dan hospitality.',
      'Keliru: bubur merah putih merupakan contoh fungsi religi dan magis dalam siklus hidup.',
      'Keliru: preferensi beras pera vs pulen merupakan contoh gastronomic function.',
      'Benar: keduanya sama-sama merepresentasikan fungsi makanan sebagai simbol kekuasaan dan kekuatan.',
      'Keliru: konsumsi pangan impor demi citra modern termasuk fungsi pernyataan status sosial.',
    ],
    slideImg: slideRef('nilai', 20, 'reference'),
  },
  {
    id: 'sos-b-035',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C3',
    question:
      'Mengapa tingkat pendidikan formal ibu berkorelasi positif kuat dengan pola konsumsi dan status gizi anak dalam analisis faktor sosial rumah tangga?',
    options: [
      'Pendidikan formal mempercepat transisi kuliner keluarga menuju menu internasional modern.',
      'Ibu berpendidikan tinggi umumnya memercayakan pengaturan menu anak pada layanan katering.',
      'Pendidikan formal membuat ibu lebih selektif menyaring pengaruh iklan serta kelompok sebaya.',
      'Ibu berpendidikan tinggi cenderung memiliki jumlah anggota rumah tangga lebih besar di rumah.',
      'Pendidikan memudahkan ibu menyerap dan menerapkan informasi gizi dalam pengasuhan makan.',
    ],
    correct: 4,
    explanation:
      'Tingkat pendidikan formal ibu merupakan ukuran kesejahteraan sekaligus faktor kunci yang memudahkan ibu menyerap informasi kesehatan dan gizi, sehingga berdampak positif pada pola konsumsi dan status gizi anak.',
    optionExplanations: [
      'Keliru: pendidikan tidak otomatis menghapus tradisi lokal, melainkan membantu memilah praktik yang sehat.',
      'Keliru: ketergantungan pada katering bukan mekanisme yang menjelaskan hubungan positif pendidikan ibu dan gizi.',
      'Keliru: pendidikan meningkatkan daya kritis, bukan membuat seseorang kebal mutlak dari paparan iklan.',
      'Keliru: rumah tangga dengan ibu berpendidikan tinggi umumnya justru memiliki jumlah tanggungan lebih terkendali.',
      'Benar: kemudahan menyerap dan menerapkan informasi gizi menjadi jembatan utama pendidikan ibu terhadap gizi anak.',
    ],
    slideImg: slideRef('nilai', 9, 'reference'),
  },
  {
    id: 'sos-b-036',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C2',
    question:
      'Tahap evolusi pola hidangan manusia yang ditandai oleh hadirnya makanan hasil olahan industri secara massal dan rekayasa bahan disebut?',
    options: [
      'Fase Produksi dan Sintesis Teknokimia.',
      'Fase Ekstraksi Berburu dan Meramu Lanjut.',
      'Fase Rehabilitasi Agraris dan Peternakan.',
      'Fase Regenerasi Ekologis Berbasis Komunitas.',
      'Fase Transisi Gastronomi Tradisional Lokal.',
    ],
    correct: 0,
    explanation:
      'Tiga fase pola hidangan makanan adalah: (1) Fase Ekstraksi, (2) Fase Ekstraksi dan Rehabilitasi/Regenerasi, dan (3) Fase Produksi dan Sintesis Teknokimia yang mencakup hasil olahan industri.',
    optionExplanations: [
      'Benar: Fase Produksi dan Sintesis Teknokimia mencakup produk pangan hasil olahan industri.',
      'Keliru: Fase Ekstraksi berburu dan meramu hanya mengambil bahan langsung dari alam.',
      'Keliru: Fase Rehabilitasi/Regenerasi ditandai bertani, bercocok tanam, menggembala, dan beternak.',
      'Keliru: istilah ini bukan nama fase ketiga dalam klasifikasi evolusi pola hidangan.',
      'Keliru: gastronomi tradisional bukan tahap yang merujuk pada industri dan sintesis teknokimia.',
    ],
    slideImg: slideRef('nilai', 4, 'reference'),
  },
  {
    id: 'sos-b-037',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C3',
    question:
      'Bentuk intervensi pemerintah melalui regulasi perdagangan, kebijakan pajak, serta skema subsidi bahan pokok dalam memengaruhi pola konsumsi masyarakat termasuk ke dalam determinan sosial yang mana?',
    options: [
      'Pengaruh panutan dan kelompok sebaya dalam ruang sosial perkotaan.',
      'Pengaruh kewibawaan, kewenangan, dan kekuasaan struktural.',
      'Fungsi komunikasi sosial dalam menjaga stabilitas hubungan antarwarga.',
      'Pengaruh pendapat tokoh tidak resmi berbasis popularitas media.',
      'Fungsi gastronomi dalam membentuk cita rasa nasional yang seragam.',
    ],
    correct: 1,
    explanation:
      'Pengaruh pemerintah melalui kebijakan produksi, perdagangan, pajak, dan subsidi merupakan bagian dari dimensi kewibawaan, kewenangan, dan kekuasaan yang membentuk pola pangan masyarakat.',
    optionExplanations: [
      'Keliru: kelompok sebaya bekerja lewat interaksi horizontal dan peniruan, bukan regulasi fiskal.',
      'Benar: pemerintah menjalankan kewenangan dan kekuasaan struktural melalui pajak, subsidi, dan regulasi.',
      'Keliru: kebijakan pajak dan subsidi adalah instrumen otoritas, bukan fungsi komunikasi "say it with foods".',
      'Keliru: pemerintah adalah institusi resmi, bukan tokoh tidak resmi.',
      'Keliru: regulasi fiskal mengatur akses dan harga pangan, bukan cita rasa gastronomi.',
    ],
    slideImg: slideRef('nilai', 5, 'reference'),
  },
  {
    id: 'sos-b-038',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C3',
    question:
      'Dalam kajian simbolisme pangan Nusantara, tanaman singkong yang dapat tumbuh di berbagai kondisi lahan diinterpretasikan secara kultural melambangkan karakter konsumennya yang?',
    options: [
      'Menjunjung tinggi hierarki kelas dan kemewahan jamuan bangsawan.',
      'Memiliki ikatan genealogis yang kaku serta sulit menerima pendatang.',
      'Mudah menyesuaikan diri di berbagai situasi dan lingkungan baru.',
      'Menekankan sikap merunduk dan menghindari konflik sosial terbuka.',
      'Memegang teguh pemisahan tugas gender secara ketat saat bercocok tanam.',
    ],
    correct: 2,
    explanation:
      'Dalam fungsi religi dan magis pangan: singkong yang dapat ditanam di mana-mana menyimbolkan konsumennya yang mudah menyesuaikan diri di berbagai tempat dan kondisi.',
    optionExplanations: [
      'Keliru: simbol kemewahan bangsawan lebih dikaitkan dengan makanan berprestise seperti roti putih.',
      'Keliru: ikatan genealogis kuat merupakan simbolisme tanaman jagung pada masyarakat Madura.',
      'Benar: daya tumbuh singkong di berbagai lahan dimaknai sebagai keluwesan beradaptasi.',
      'Keliru: sikap makin berisi makin merunduk merupakan simbolisme tanaman padi (Dewi Sri).',
      'Keliru: pemisahan gender saat panen merupakan simbolisme sagu sebagai sosok "Agustina".',
    ],
    slideImg: slideRef('nilai', 15, 'reference'),
  },
  {
    id: 'sos-b-039',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C3',
    question:
      'Dalam pembagian peran pangan pada rumah tangga inti tradisional, posisi ayah yang jarang memasak namun menentukan apakah suatu hidangan dianggap enak, pedas, atau layak disajikan mencerminkan mekanisme apa?',
    options: [
      'Kewenangan langsung ayah dalam mengelola anggaran belanja bahan segar harian.',
      'Dominasi fungsi religi ayah dalam memimpin ritual penyajian makanan harian.',
      'Pengaruh kelompok referensi luar rumah yang menuntut standar restoran.',
      'Kontrol tidak langsung ayah terhadap cita rasa meski ibu berwenang atas dapur.',
      'Hilangnya kewenangan ibu dalam menentukan komposisi bahan pokok keluarga.',
    ],
    correct: 3,
    explanation:
      'Dalam struktur kewenangan keluarga, ibu memegang kewenangan langsung atas pengelolaan makanan, sementara ayah menjalankan kontrol tidak langsung terhadap cita rasa hidangan yang disajikan di meja makan.',
    optionExplanations: [
      'Keliru: pengelolaan belanja harian umumnya berada di tangan ibu, sedangkan ayah mengontrol selera/rasa.',
      'Keliru: preferensi enak/pedas bukan merupakan fungsi religi melainkan kontrol selera dalam rumah tangga.',
      'Keliru: fenomena ini berasal dari dinamika kekuasaan internal keluarga, bukan kelompok referensi luar.',
      'Benar: ibu berwenang mengolah makanan, tetapi ayah memberi kontrol tidak langsung melalui penilaian rasa.',
      'Keliru: ibu tetap memiliki kewenangan operasional dapur, meski dipengaruhi selera ayah.',
    ],
    slideImg: slideRef('nilai', 6, 'reference'),
  },
  {
    id: 'sos-b-040',
    topic: 'Nilai Sosial Pangan & Makanan',
    deckId: 'nilai',
    bloom: 'C3',
    question:
      'Pemberian hantaran makanan berkualitas kepada kolega guna memperlancar negosiasi tender bisnis atau proses kenaikan pangkat dalam klasifikasi fungsi sosial makanan Almatsier (2002) dikategorikan sebagai?',
    options: [
      'Pernyataan status sosial untuk memamerkan jenis bahan impor.',
      'Fungsi religi untuk memohon keberkahan melalui makanan nadzar.',
      'Arti budaya yang menandai identitas profesi dunia korporasi.',
      'Gastronomic function yang mengutamakan kenikmatan cita rasa lokal.',
      'Fungsi komunikasi sosial dalam membangun dukungan dan kelancaran urusan.',
    ],
    correct: 4,
    explanation:
      'Dalam materi fungsi komunikasi ("say it with foods"), selain silaturahmi dan pernikahan, makanan juga digunakan sebagai alat komunikasi sosial untuk jamuan bisnis hingga memperlancar lamaran, tender, atau kenaikan pangkat.',
    optionExplanations: [
      'Keliru: motif utamanya bukan pamer prestise bahan impor, melainkan pesan relasional untuk kelancaran urusan.',
      'Keliru: makanan nadzar ditujukan sebagai komunikasi dengan Tuhan, bukan negosiasi tender bisnis.',
      'Keliru: fungsi arti budaya merujuk pada penanda etnis/agama, bukan relasi bisnis profesional.',
      'Keliru: fokusnya adalah pesan sosial di balik pemberian, bukan sekadar sensasi gastronomi.',
      'Benar: jamuan bisnis dan hantaran untuk memperlancar lamaran/tender/pangkat termasuk fungsi komunikasi.',
    ],
    slideImg: slideRef('nilai', 18, 'reference'),
  },
];
