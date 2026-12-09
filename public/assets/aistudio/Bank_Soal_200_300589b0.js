/*
 * BANK SOAL ILMU GIZI — 200 SOAL
 * Dibuat berdasarkan materi dalam ZIP yang diunggah.
 * Setiap soal memiliki opsi A-E, jawaban, dan pembahasan.
 * Kunci diacak secara deterministik agar distribusinya seimbang tetapi tidak rata persis.
 *
 * React/Vite: import soalIlmuGizi from "./Bank_Soal_Ilmu_Gizi_200_Soal.js";
 * Format item: { id, materi, pertanyaan, opsi: {A..E}, jawaban, pembahasan }
 */

const soalIlmuGizi = [
  {
    "id": 1,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Seorang pekerja lapangan menghabiskan waktu di bawah terik matahari dan berkeringat banyak. Fungsi air yang paling langsung membantu menjaga suhu tubuhnya adalah ...",
    "opsi": {
      "A": "Membentuk hemoglobin untuk membawa oksigen",
      "B": "Menyimpan energi dalam jaringan adiposa",
      "C": "Membentuk hormon tiroid untuk mengatur metabolisme",
      "D": "Membantu pelepasan panas melalui penguapan keringat",
      "E": "Mengubah mineral menjadi sumber energi utama"
    },
    "jawaban": "D",
    "pembahasan": "Penguapan keringat membantu melepaskan panas. Materi juga menyebut air sebagai pelarut, media reaksi, alat transportasi, pelumas, dan penjaga volume sirkulasi."
  },
  {
    "id": 2,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Seorang pasien mendapat zat gizi dari makanan, lalu zat tersebut diedarkan menuju jaringan. Peran air yang paling sesuai dengan proses ini adalah ...",
    "opsi": {
      "A": "Menjadi media transportasi nutrien dan hormon",
      "B": "Menghentikan reaksi metabolisme di dalam sel",
      "C": "Mengubah seluruh zat gizi menjadi lemak",
      "D": "Membatasi pengeluaran hasil metabolisme",
      "E": "Menggantikan fungsi sistem peredaran darah"
    },
    "jawaban": "A",
    "pembahasan": "Air menjadi media transportasi nutrien, hormon, dan hasil metabolisme. Karena itu, air penting dalam fungsi sirkulasi dan homeostasis."
  },
  {
    "id": 3,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Dua orang memiliki berat badan sama. Orang pertama memiliki massa otot lebih tinggi, sedangkan orang kedua memiliki proporsi lemak tubuh lebih tinggi. Kesimpulan yang sesuai mengenai total air tubuh adalah ...",
    "opsi": {
      "A": "Air tubuh hanya ditentukan oleh tinggi badan",
      "B": "Massa otot tidak berhubungan dengan air tubuh",
      "C": "Proporsi air tubuh hanya ditentukan jumlah minuman",
      "D": "Proporsi air tubuh dapat berbeda karena komposisi tubuh berbeda",
      "E": "Proporsi air tubuh pasti sama karena berat badan sama"
    },
    "jawaban": "D",
    "pembahasan": "Materi menyatakan jumlah air tubuh berbeda menurut usia, jenis kelamin, massa otot, dan proporsi lemak. Berat badan yang sama tidak menjamin total air tubuh yang sama."
  },
  {
    "id": 4,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Seorang dewasa memiliki berat badan 70 kg. Jika total body water (TBW) diperkirakan 60% dari berat badan, jumlah TBW-nya sekitar ...",
    "opsi": {
      "A": "28 liter",
      "B": "42 liter",
      "C": "35 liter",
      "D": "21 liter",
      "E": "14 liter"
    },
    "jawaban": "B",
    "pembahasan": "TBW = 60% × 70 kg = 42 kg, yang secara pendekatan setara sekitar 42 liter. Materi memberi kisaran TBW dewasa 50–60% berat badan."
  },
  {
    "id": 5,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Jika TBW seseorang adalah 42 liter, perkiraan cairan intraseluler menurut pembagian dua pertiga TBW adalah ...",
    "opsi": {
      "A": "14 liter",
      "B": "28 liter",
      "C": "35 liter",
      "D": "21 liter",
      "E": "30 liter"
    },
    "jawaban": "B",
    "pembahasan": "ICF sekitar dua pertiga TBW. Jadi 2/3 × 42 = 28 liter; sisanya sekitar 14 liter merupakan ECF."
  },
  {
    "id": 6,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Bagian cairan tubuh yang mencakup plasma, cairan interstisial, dan sebagian kecil cairan transeluler disebut ...",
    "opsi": {
      "A": "Air metabolik",
      "B": "Cairan otot",
      "C": "Cairan intraseluler",
      "D": "Cairan ekstraseluler",
      "E": "Total cairan plasma"
    },
    "jawaban": "D",
    "pembahasan": "ECF adalah cairan di luar sel yang mencakup plasma, cairan antar-sel, dan sebagian kecil cairan transeluler."
  },
  {
    "id": 7,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Dalam pencatatan keseimbangan cairan, mahasiswa hanya memasukkan air putih yang diminum. Sumber cairan masuk lain yang juga perlu dicatat adalah ...",
    "opsi": {
      "A": "Urine dan keringat",
      "B": "Pernapasan dan urine",
      "C": "Feses dan penguapan kulit",
      "D": "Kehilangan cairan dari kulit",
      "E": "Air dari makanan dan air metabolik"
    },
    "jawaban": "E",
    "pembahasan": "Cairan masuk terdiri dari minuman, air dari makanan, dan air metabolik. Urine, kulit/keringat, pernapasan, serta feses termasuk jalur keluar."
  },
  {
    "id": 8,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Pasien demam mengalami peningkatan keringat dan kehilangan cairan. Pernyataan yang paling tepat untuk memperkirakan kebutuhannya adalah ...",
    "opsi": {
      "A": "Kebutuhan menurun karena suhu tubuh meningkat",
      "B": "Kebutuhan dapat meningkat karena kehilangan cairan bertambah",
      "C": "Kebutuhan tidak dipengaruhi kondisi klinis",
      "D": "Kebutuhan selalu tetap karena berat badan tidak berubah",
      "E": "Kebutuhan hanya dipengaruhi jumlah protein"
    },
    "jawaban": "B",
    "pembahasan": "Materi menyebut kebutuhan cairan meningkat saat aktivitas berat, demam, atau kehilangan cairan; estimasi perlu disesuaikan dengan kondisi klinis dan lingkungan."
  },
  {
    "id": 9,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Perubahan osmolalitas cairan tubuh terdeteksi dan memicu rasa haus. Struktur yang berperan dalam mekanisme ini adalah ...",
    "opsi": {
      "A": "Osmoreseptor",
      "B": "Eritrosit",
      "C": "Hemoglobin",
      "D": "Trombosit",
      "E": "Mioglobin"
    },
    "jawaban": "A",
    "pembahasan": "Osmoreseptor merespons perubahan osmolalitas dan berkaitan dengan munculnya rasa haus sehingga asupan cairan dapat disesuaikan."
  },
  {
    "id": 10,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Ketika tubuh perlu mempertahankan air, ADH membantu dengan cara ...",
    "opsi": {
      "A": "Menghambat seluruh ekskresi elektrolit",
      "B": "Meningkatkan reabsorpsi air di ginjal",
      "C": "Mengubah natrium menjadi glukosa",
      "D": "Meningkatkan pengeluaran air melalui urine",
      "E": "Mengurangi penyerapan air di ginjal"
    },
    "jawaban": "B",
    "pembahasan": "ADH meningkatkan reabsorpsi air di ginjal. Dengan begitu, lebih banyak air dipertahankan di dalam tubuh."
  },
  {
    "id": 11,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Sistem hormonal yang membantu mengatur natrium dan volume cairan tubuh adalah ...",
    "opsi": {
      "A": "Insulin–glukagon–amilase",
      "B": "Renin–angiotensin–aldosteron",
      "C": "Kalsium–fosfor–vitamin D",
      "D": "Vitamin C–kolagen",
      "E": "Hemoglobin–mioglobin"
    },
    "jawaban": "B",
    "pembahasan": "Materi menyebut sistem renin–angiotensin–aldosteron membantu mengatur natrium dan volume, sementara ginjal mengatur ekskresi air dan elektrolit."
  },
  {
    "id": 12,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Orang dewasa sehat memiliki berat badan 60 kg. Dengan pendekatan 30 mL/kg/hari, estimasi cairan per hari adalah ...",
    "opsi": {
      "A": "1.650 mL",
      "B": "1.500 mL",
      "C": "2.100 mL",
      "D": "1.800 mL",
      "E": "2.000 mL"
    },
    "jawaban": "D",
    "pembahasan": "60 kg × 30 mL/kg = 1.800 mL per hari. Ini merupakan estimasi praktis, bukan angka mutlak untuk semua kondisi."
  },
  {
    "id": 13,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Pasien dengan berat badan 55 kg dihitung menggunakan pendekatan 35 mL/kg/hari. Estimasi cairan hariannya adalah ...",
    "opsi": {
      "A": "2.100 mL",
      "B": "1.650 mL",
      "C": "1.800 mL",
      "D": "1.750 mL",
      "E": "1.925 mL"
    },
    "jawaban": "E",
    "pembahasan": "55 × 35 = 1.925 mL per hari. Materi memberi rentang pendekatan dewasa sehat 30–35 mL/kg/hari."
  },
  {
    "id": 14,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Seseorang mengeluh haus, urine tampak pekat, dan jumlah urine menurun. Gambaran tersebut paling sesuai dengan ...",
    "opsi": {
      "A": "Dehidrasi",
      "B": "Hiponatremia",
      "C": "Selenosis",
      "D": "Overload cairan",
      "E": "Fluorosis"
    },
    "jawaban": "A",
    "pembahasan": "Materi mencantumkan haus, urine pekat, dan penurunan produksi urine sebagai gambaran dehidrasi."
  },
  {
    "id": 15,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Pasien dengan gangguan ginjal mengalami edema. Gangguan keseimbangan cairan yang patut dipertimbangkan adalah ...",
    "opsi": {
      "A": "Overload cairan",
      "B": "Dehidrasi",
      "C": "Defisiensi iodium",
      "D": "Anemia defisiensi besi",
      "E": "Defisiensi seng"
    },
    "jawaban": "A",
    "pembahasan": "Edema merupakan gambaran overload cairan yang berisiko pada gangguan jantung atau ginjal."
  },
  {
    "id": 16,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Hasil pemeriksaan menunjukkan kadar natrium serum di bawah rentang normal. Istilah yang digunakan dalam materi adalah ...",
    "opsi": {
      "A": "Hiperkalsemia",
      "B": "Selenosis",
      "C": "Hipernatremia",
      "D": "Hiponatremia",
      "E": "Fluorosis"
    },
    "jawaban": "D",
    "pembahasan": "Hiponatremia berarti natrium serum rendah; gejala neurologis dapat terjadi."
  },
  {
    "id": 17,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Natrium serum pasien meningkat dan kondisi tersebut sering berkaitan dengan defisit air relatif. Istilah yang sesuai adalah ...",
    "opsi": {
      "A": "Hiponatremia",
      "B": "Hipernatremia",
      "C": "Dehidrasi protein",
      "D": "Defisiensi zat besi",
      "E": "Overload mineral"
    },
    "jawaban": "B",
    "pembahasan": "Hipernatremia merupakan natrium serum tinggi dan dalam materi sering terkait defisit air relatif."
  },
  {
    "id": 18,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Mineral mikro diperlukan dalam jumlah kecil, tetapi tetap penting bagi fungsi enzim, hormon, imunitas, dan pertumbuhan. Makna utama pernyataan tersebut adalah ...",
    "opsi": {
      "A": "Mineral mikro hanya diperlukan saat sakit",
      "B": "Mineral mikro tidak harus diperoleh dari pangan",
      "C": "Kebutuhan kecil tidak berarti fungsi mineral tidak penting",
      "D": "Mineral mikro menjadi sumber energi utama",
      "E": "Seluruh mineral mikro memiliki fungsi identik"
    },
    "jawaban": "C",
    "pembahasan": "Materi menekankan bahwa trace minerals dibutuhkan sedikit tetapi berperan penting pada enzim, hormon, imunitas, dan pertumbuhan."
  },
  {
    "id": 19,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Seorang perempuan jarang mengonsumsi lauk hewani. Hemoglobin dan ferritin-nya rendah. Mineral yang berhubungan langsung dengan pembentukan hemoglobin adalah ...",
    "opsi": {
      "A": "Kromium",
      "B": "Fluor",
      "C": "Mangan",
      "D": "Besi",
      "E": "Molibdenum"
    },
    "jawaban": "D",
    "pembahasan": "Besi merupakan komponen hemoglobin dan mioglobin serta berperan dalam transport oksigen. Defisiensinya dapat menyebabkan anemia defisiensi besi."
  },
  {
    "id": 20,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Sumber besi heme dan besi nonheme dikonsumsi dalam pola makan. Pernyataan yang sesuai dengan materi adalah ...",
    "opsi": {
      "A": "Besi nonheme selalu diserap lebih tinggi daripada besi heme",
      "B": "Besi heme dari pangan hewani umumnya lebih mudah diserap",
      "C": "Bentuk besi tidak memengaruhi bioavailabilitas",
      "D": "Besi heme hanya terdapat pada sayuran berdaun hijau",
      "E": "Kedua bentuk besi selalu diserap dengan persentase sama"
    },
    "jawaban": "B",
    "pembahasan": "Materi menyebut besi heme dari pangan hewani lebih mudah diserap daripada besi nonheme."
  },
  {
    "id": 21,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Seseorang mengonsumsi kacang sebagai sumber besi nonheme bersama buah kaya vitamin C. Alasan kombinasi tersebut dianjurkan adalah ...",
    "opsi": {
      "A": "Vitamin C mengubah besi menjadi natrium",
      "B": "Vitamin C menggantikan fungsi hemoglobin",
      "C": "Vitamin C menghambat semua penyerapan mineral",
      "D": "Vitamin C meningkatkan absorpsi besi nonheme",
      "E": "Vitamin C menurunkan ketersediaan besi dalam makanan"
    },
    "jawaban": "D",
    "pembahasan": "Vitamin C membantu meningkatkan absorpsi besi nonheme, sebagaimana dijelaskan pada bagian besi dan bioavailabilitas mineral."
  },
  {
    "id": 22,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Kebiasaan minum teh berdekatan dengan waktu makan dapat menurunkan absorpsi besi nonheme karena teh mengandung ...",
    "opsi": {
      "A": "Klorofil heme",
      "B": "Polifenol",
      "C": "Hemoglobin",
      "D": "Asam lemak esensial",
      "E": "Selenoprotein"
    },
    "jawaban": "B",
    "pembahasan": "Polifenol teh dapat menghambat absorpsi besi nonheme saat dikonsumsi berdekatan dengan makan."
  },
  {
    "id": 23,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Anak mengalami gangguan pertumbuhan dan luka lebih lambat sembuh. Mineral yang perlu diperhatikan karena berkaitan dengan pertumbuhan, imunitas, dan penyembuhan luka adalah ...",
    "opsi": {
      "A": "Molibdenum",
      "B": "Mangan",
      "C": "Kromium",
      "D": "Fluor",
      "E": "Seng"
    },
    "jawaban": "E",
    "pembahasan": "Seng berperan dalam fungsi enzim, imunitas, pertumbuhan, dan penyembuhan luka. Defisiensinya dapat menimbulkan gangguan pertumbuhan dan penyembuhan luka."
  },
  {
    "id": 24,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Konsumsi suplemen seng dosis tinggi dalam jangka panjang dapat mengganggu status mineral lain. Mineral yang dimaksud adalah ...",
    "opsi": {
      "A": "Tembaga",
      "B": "Iodium",
      "C": "Selenium",
      "D": "Fluor",
      "E": "Mangan"
    },
    "jawaban": "A",
    "pembahasan": "Materi menyebut seng dosis tinggi dapat mengganggu absorpsi dan status tembaga, bahkan berkontribusi pada anemia dan neutropenia."
  },
  {
    "id": 25,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Mineral yang diperlukan untuk sintesis hormon tiroid T3 dan T4 adalah ...",
    "opsi": {
      "A": "Selenium",
      "B": "Iodium",
      "C": "Besi",
      "D": "Tembaga",
      "E": "Seng"
    },
    "jawaban": "B",
    "pembahasan": "Iodium diperlukan untuk pembentukan hormon tiroid T3/T4. Garam beriodium menjadi strategi kesehatan masyarakat untuk mencegah kekurangan iodium."
  },
  {
    "id": 26,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Defisiensi iodium berat pada masa kehamilan dan awal kehidupan dapat mengganggu ...",
    "opsi": {
      "A": "Penyerapan lemak saja",
      "B": "Perkembangan neurologis dan kognitif",
      "C": "Pembentukan kolagen saja",
      "D": "Ketahanan enamel saja",
      "E": "Penyembuhan luka saja"
    },
    "jawaban": "B",
    "pembahasan": "Materi mengaitkan defisiensi iodium berat pada kehamilan dan awal kehidupan dengan gangguan perkembangan neurologis dan kognitif."
  },
  {
    "id": 27,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Mineral yang mendukung selenoprotein dan metabolisme tiroid serta dapat menimbulkan selenosis bila berlebihan kronis adalah ...",
    "opsi": {
      "A": "Mangan",
      "B": "Fluor",
      "C": "Kromium",
      "D": "Selenium",
      "E": "Tembaga"
    },
    "jawaban": "D",
    "pembahasan": "Selenium mendukung selenoprotein dan metabolisme tiroid. Kelebihan kronis dapat menyebabkan selenosis."
  },
  {
    "id": 28,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Mineral yang membantu metabolisme besi dan menjadi bagian fungsi beberapa enzim adalah ...",
    "opsi": {
      "A": "Tembaga",
      "B": "Kromium",
      "C": "Fluor",
      "D": "Iodium",
      "E": "Molibdenum"
    },
    "jawaban": "A",
    "pembahasan": "Tembaga berperan dalam metabolisme besi dan fungsi enzim. Materi menyebut hati dan kacang sebagai contoh sumber."
  },
  {
    "id": 29,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Serealia utuh dan kacang merupakan sumber mineral yang berfungsi sebagai kofaktor enzim, yaitu ...",
    "opsi": {
      "A": "Mangan",
      "B": "Selenium",
      "C": "Iodium",
      "D": "Fluor",
      "E": "Besi"
    },
    "jawaban": "A",
    "pembahasan": "Mangan berfungsi sebagai kofaktor enzim, dengan contoh sumber serealia utuh dan kacang."
  },
  {
    "id": 30,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Mineral yang berperan dalam ketahanan enamel gigi dan bila berlebihan dapat menyebabkan fluorosis adalah ...",
    "opsi": {
      "A": "Kromium",
      "B": "Molibdenum",
      "C": "Seng",
      "D": "Tembaga",
      "E": "Fluor"
    },
    "jawaban": "E",
    "pembahasan": "Fluor berperan dalam ketahanan enamel. Kelebihan paparan dapat menimbulkan fluorosis."
  },
  {
    "id": 31,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Pada materi, peran metabolik mineral kromium dinyatakan ...",
    "opsi": {
      "A": "Sebagai pengatur utama reabsorpsi air",
      "B": "Belum sepenuhnya pasti",
      "C": "Sebagai pembentuk hormon T3/T4",
      "D": "Sebagai pembentuk enamel gigi",
      "E": "Sebagai komponen hemoglobin utama"
    },
    "jawaban": "B",
    "pembahasan": "Materi menyebut peran metabolik kromium belum sepenuhnya pasti; sumber pangan yang dicontohkan adalah daging dan serealia."
  },
  {
    "id": 32,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Mineral yang disebut sebagai kofaktor enzim dan sumbernya antara lain legum serta serealia adalah ...",
    "opsi": {
      "A": "Iodium",
      "B": "Seng",
      "C": "Besi",
      "D": "Fluor",
      "E": "Molibdenum"
    },
    "jawaban": "E",
    "pembahasan": "Molibdenum berfungsi sebagai kofaktor enzim dan dalam materi dicontohkan berasal dari legum serta serealia."
  },
  {
    "id": 33,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Berdasarkan tabel acuan dewasa usia 19–50 tahun pada materi, kebutuhan besi perempuan adalah ...",
    "opsi": {
      "A": "11 mg per hari",
      "B": "55 µg per hari",
      "C": "8 mg per hari",
      "D": "150 µg per hari",
      "E": "18 mg per hari"
    },
    "jawaban": "E",
    "pembahasan": "Tabel materi mencantumkan besi 8 mg untuk laki-laki dan 18 mg untuk perempuan usia 19–50 tahun."
  },
  {
    "id": 34,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Berdasarkan tabel yang sama, kebutuhan seng laki-laki dan perempuan secara berurutan adalah ...",
    "opsi": {
      "A": "900 µg dan 900 µg",
      "B": "11 mg dan 8 mg",
      "C": "55 µg dan 55 µg",
      "D": "8 mg dan 18 mg",
      "E": "150 µg dan 150 µg"
    },
    "jawaban": "B",
    "pembahasan": "Acuan pada materi mencantumkan seng 11 mg untuk laki-laki dan 8 mg untuk perempuan dewasa."
  },
  {
    "id": 35,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Untuk dewasa usia 19–50 tahun, kebutuhan iodium pada laki-laki dan perempuan menurut tabel materi adalah ...",
    "opsi": {
      "A": "150 µg untuk keduanya",
      "B": "900 µg untuk keduanya",
      "C": "18 mg untuk keduanya",
      "D": "55 µg untuk keduanya",
      "E": "2,3 mg untuk keduanya"
    },
    "jawaban": "A",
    "pembahasan": "Tabel mencantumkan kebutuhan iodium 150 µg per hari pada laki-laki maupun perempuan."
  },
  {
    "id": 36,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Kondisi saluran cerna dapat memengaruhi penyerapan mineral. Faktor lain yang turut menentukan bioavailabilitas mineral adalah ...",
    "opsi": {
      "A": "Jumlah langkah saat berjalan",
      "B": "Merek produk dan ukuran huruf",
      "C": "Waktu tidur dan suhu ruangan saja",
      "D": "Warna kemasan dan bentuk piring",
      "E": "Bentuk kimia mineral dan komponen makanan"
    },
    "jawaban": "E",
    "pembahasan": "Bioavailabilitas dipengaruhi bentuk kimia mineral, komponen makanan seperti vitamin C dan fitat, serta kondisi gastrointestinal."
  },
  {
    "id": 37,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Dalam ADIME, pengumpulan recall cairan/pangan, berat badan, tanda klinis, dan hasil laboratorium termasuk tahap ...",
    "opsi": {
      "A": "Assessment",
      "B": "Monitoring",
      "C": "Intervention",
      "D": "Diagnosis",
      "E": "Evaluasi akhir program"
    },
    "jawaban": "A",
    "pembahasan": "Assessment adalah pengumpulan data awal untuk memahami asupan dan kondisi pasien; data tersebut menjadi dasar tahap berikutnya."
  },
  {
    "id": 38,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Setelah mengumpulkan data, ahli gizi mengidentifikasi masalah asupan cairan atau mineral berdasarkan bukti. Tahap tersebut adalah ...",
    "opsi": {
      "A": "Diagnosis",
      "B": "Assessment",
      "C": "Pelaporan menu",
      "D": "Monitoring",
      "E": "Intervention"
    },
    "jawaban": "A",
    "pembahasan": "Diagnosis mengidentifikasi masalah asupan berdasarkan data yang telah dikumpulkan pada tahap assessment."
  },
  {
    "id": 39,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Ahli gizi memberi edukasi sumber pangan, pengaturan cairan, dan modifikasi diet sesuai masalah pasien. Kegiatan tersebut merupakan ...",
    "opsi": {
      "A": "Assessment",
      "B": "Diagnosis",
      "C": "Intervention",
      "D": "Skrining awal",
      "E": "Monitoring"
    },
    "jawaban": "C",
    "pembahasan": "Intervention adalah pelaksanaan tindakan, seperti edukasi sumber pangan, pengaturan cairan, dan modifikasi diet."
  },
  {
    "id": 40,
    "materi": "Air dan mineral mikro",
    "pertanyaan": "Setelah intervensi, ahli gizi menilai ulang asupan, berat badan, gejala, dan hasil laboratorium yang relevan. Kegiatan ini termasuk ...",
    "opsi": {
      "A": "Monitoring",
      "B": "Pengelompokan bahan pangan",
      "C": "Assessment awal",
      "D": "Penyusunan menu",
      "E": "Diagnosis awal"
    },
    "jawaban": "A",
    "pembahasan": "Monitoring menilai respons terhadap intervensi menggunakan indikator yang relevan, seperti asupan, berat badan, gejala, dan laboratorium."
  },
  {
    "id": 41,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Seorang analis ingin mengetahui energi dan protein dari 150 gram nasi matang berdasarkan data komposisi per 100 gram BDD. Alat yang paling sesuai adalah ...",
    "opsi": {
      "A": "Isi Piringku",
      "B": "Daftar pemantauan berat badan",
      "C": "TKPI atau DKBM",
      "D": "Tumpeng Gizi Seimbang",
      "E": "DBMP saja"
    },
    "jawaban": "C",
    "pembahasan": "TKPI/DKBM digunakan untuk analisis kandungan gizi pangan. DBMP mengatur porsi dan substitusi bahan dalam kelompok penukar."
  },
  {
    "id": 42,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Seorang dietisien hendak mengganti satu porsi nasi dengan bahan lain yang berada dalam kelompok setara. Rujukan yang lebih tepat adalah ...",
    "opsi": {
      "A": "DBMP",
      "B": "Label pangan olahan",
      "C": "Daftar angka kecukupan cairan",
      "D": "TKPI saja",
      "E": "Tabel antropometri anak"
    },
    "jawaban": "A",
    "pembahasan": "DBMP digunakan untuk mengatur porsi dan substitusi bahan makanan dalam kelompok yang setara."
  },
  {
    "id": 43,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Dalam analisis recall 24 jam, tujuan utama menggunakan TKPI/DKBM adalah ...",
    "opsi": {
      "A": "Menentukan jumlah aktivitas fisik mingguan",
      "B": "Mengubah semua bahan menjadi kelompok usia",
      "C": "Menentukan angka penukar tanpa melihat jenis pangan",
      "D": "Menetapkan diagnosis penyakit berdasarkan keluhan",
      "E": "Menghitung kandungan energi dan zat gizi dari pangan yang dikonsumsi"
    },
    "jawaban": "E",
    "pembahasan": "Materi menyebut TKPI/DKBM digunakan untuk analisis recall, food record, perhitungan energi dan zat gizi makro, serta menilai kecukupan zat gizi mikro."
  },
  {
    "id": 44,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Pada tabel komposisi pangan, nilai energi umumnya ditulis sebagai ...",
    "opsi": {
      "A": "kkal per satu sendok untuk semua bahan",
      "B": "kkal per 100 gram berat kotor tanpa koreksi",
      "C": "kkal per satu hari konsumsi",
      "D": "kkal per 100 gram BDD",
      "E": "kkal per seluruh kemasan"
    },
    "jawaban": "D",
    "pembahasan": "Kolom energi pada tabel dinyatakan per 100 gram bagian yang dapat dimakan, bukan otomatis per porsi atau per kemasan."
  },
  {
    "id": 45,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Sebuah pangan memiliki energi 175 kkal per 100 gram BDD. Jika dikonsumsi 150 gram BDD, energi porsinya adalah ...",
    "opsi": {
      "A": "175 kkal",
      "B": "262,5 kkal",
      "C": "225 kkal",
      "D": "350 kkal",
      "E": "300 kkal"
    },
    "jawaban": "B",
    "pembahasan": "Energi porsi = 150/100 × 175 = 262,5 kkal. Rumus ini mengikuti formula zat gizi porsi pada PPT."
  },
  {
    "id": 46,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Tabel menunjukkan protein 4 gram per 100 gram BDD. Kandungan protein dari 150 gram BDD adalah ...",
    "opsi": {
      "A": "4 gram",
      "B": "5 gram",
      "C": "6 gram",
      "D": "8 gram",
      "E": "10 gram"
    },
    "jawaban": "C",
    "pembahasan": "Protein porsi = 150/100 × 4 = 6 gram."
  },
  {
    "id": 47,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Berat kotor suatu bahan pangan 200 gram dan persentase BDD 65%. Berat bagian yang dapat dimakan adalah ...",
    "opsi": {
      "A": "130 gram",
      "B": "100 gram",
      "C": "165 gram",
      "D": "115 gram",
      "E": "150 gram"
    },
    "jawaban": "A",
    "pembahasan": "Berat BDD = 200 × 65/100 = 130 gram. Materi memberikan contoh angka yang sama."
  },
  {
    "id": 48,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Bahan pangan dengan berat kotor 400 gram memiliki BDD 75%. Berat BDD bahan tersebut adalah ...",
    "opsi": {
      "A": "250 gram",
      "B": "325 gram",
      "C": "350 gram",
      "D": "275 gram",
      "E": "300 gram"
    },
    "jawaban": "E",
    "pembahasan": "400 × 75/100 = 300 gram bagian dapat dimakan."
  },
  {
    "id": 49,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Seseorang mencatat konsumsi nasi putih matang, tetapi mahasiswa memilih entri beras mentah pada TKPI. Kesalahan yang terjadi adalah ...",
    "opsi": {
      "A": "Menggunakan satuan energi yang salah",
      "B": "Menghitung berat kotor sebagai BDD",
      "C": "Mencampur satuan miligram dan gram",
      "D": "Mengabaikan jumlah sajian kemasan",
      "E": "Memilih entri pangan yang tidak sesuai kondisi olahan"
    },
    "jawaban": "E",
    "pembahasan": "PPT mencontohkan nasi matang harus menggunakan entri pangan yang sesuai kondisi olahan, bukan data beras mentah."
  },
  {
    "id": 50,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Mahasiswa sudah memperoleh nilai zat gizi per 100 gram, tetapi lupa menyesuaikan dengan porsi 175 gram. Perhitungan yang benar harus ...",
    "opsi": {
      "A": "Membagi nilai per 100 gram dengan 175",
      "B": "Mengalikan nilai per 100 gram dengan 175/100",
      "C": "Menambahkan 175 pada setiap zat gizi",
      "D": "Menggunakan angka porsi sebagai persentase BDD",
      "E": "Mengurangi nilai per 100 gram sebanyak 75"
    },
    "jawaban": "B",
    "pembahasan": "Rumus pada PPT adalah (berat BDD/100) × nilai per 100 gram; porsi harus disesuaikan agar hasil mencerminkan jumlah yang dimakan."
  },
  {
    "id": 51,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Langkah awal analisis konsumsi sebelum memilih entri TKPI adalah ...",
    "opsi": {
      "A": "Menentukan total kebutuhan energi dahulu",
      "B": "Menjumlahkan seluruh pangan tanpa konversi",
      "C": "Mencatat jenis, bentuk olahan, dan jumlah makanan",
      "D": "Memilih nilai tertinggi dari tabel",
      "E": "Menetapkan kelompok penukar sebelum tahu pangan"
    },
    "jawaban": "C",
    "pembahasan": "Materi mengurutkan langkah dari pencatatan jenis, bentuk olahan, dan jumlah pangan sebelum konversi URT dan perhitungan."
  },
  {
    "id": 52,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Ukuran rumah tangga seperti sendok, gelas, dan potong perlu diubah ke gram agar ...",
    "opsi": {
      "A": "Semua bahan otomatis menjadi satuan penukar",
      "B": "Setiap porsi memiliki energi identik",
      "C": "Kandungan air bahan menjadi sama",
      "D": "Mengubah URT menjadi gram untuk perhitungan pangan",
      "E": "Berat kotor tidak lagi perlu diperiksa"
    },
    "jawaban": "D",
    "pembahasan": "Konversi URT ke gram merupakan langkah kedua dalam analisis konsumsi menurut alur PPT."
  },
  {
    "id": 53,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Jika data pangan yang dipilih tepat tetapi berat yang digunakan masih berat kotor, risiko kesalahannya adalah ...",
    "opsi": {
      "A": "Nilai mineral selalu berubah menjadi nol",
      "B": "Hasil perhitungan sama persis dengan DBMP",
      "C": "Nilai zat gizi terhitung terlalu besar karena BDD diabaikan",
      "D": "Jumlah energi selalu lebih rendah",
      "E": "Tidak ada pengaruh terhadap hasil"
    },
    "jawaban": "C",
    "pembahasan": "Tabel komposisi menggunakan basis BDD. Berat kotor mencakup bagian yang tidak dimakan sehingga harus dikonversi terlebih dahulu."
  },
  {
    "id": 54,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Apa batas utama penggunaan satu satuan penukar menurut materi?",
    "opsi": {
      "A": "Satuan penukar hanya berlaku untuk air putih",
      "B": "Kesetaraannya merupakan pendekatan, bukan nilai identik",
      "C": "Satuan penukar menggantikan pengkajian konsumsi",
      "D": "Semua bahan dalam kelompok memiliki komposisi identik",
      "E": "Semua lauk dapat ditukar berdasarkan berat mentah sama"
    },
    "jawaban": "B",
    "pembahasan": "PPT menegaskan satu satuan penukar kira-kira setara komposisi zat gizi kelompok; kesetaraan adalah pendekatan, bukan nilai identik."
  },
  {
    "id": 55,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Golongan I pada DBMP mencakup bahan pangan sumber ...",
    "opsi": {
      "A": "Buah",
      "B": "Karbohidrat atau makanan pokok",
      "C": "Protein nabati",
      "D": "Sayuran",
      "E": "Protein hewani"
    },
    "jawaban": "B",
    "pembahasan": "Golongan I adalah sumber karbohidrat/makanan pokok, misalnya nasi, roti, dan kentang."
  },
  {
    "id": 56,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Ikan, telur, dan daging pada DBMP termasuk kelompok ...",
    "opsi": {
      "A": "Susu",
      "B": "Protein nabati",
      "C": "Sayuran",
      "D": "Protein hewani",
      "E": "Buah"
    },
    "jawaban": "D",
    "pembahasan": "Golongan II adalah protein hewani, contohnya ikan, telur, dan daging."
  },
  {
    "id": 57,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Tempe dan tahu termasuk golongan ...",
    "opsi": {
      "A": "Minyak dan lemak",
      "B": "Protein hewani",
      "C": "Protein nabati",
      "D": "Buah",
      "E": "Sayuran"
    },
    "jawaban": "C",
    "pembahasan": "Golongan III adalah protein nabati, contohnya tempe dan tahu."
  },
  {
    "id": 58,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Bayam dan wortel merupakan contoh bahan pangan golongan ...",
    "opsi": {
      "A": "Susu",
      "B": "Sayuran",
      "C": "Buah",
      "D": "Gula",
      "E": "Protein hewani"
    },
    "jawaban": "B",
    "pembahasan": "Golongan IV adalah sayuran, dengan contoh bayam dan wortel pada PPT."
  },
  {
    "id": 59,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Pepaya dan mangga pada daftar penukar tergolong ...",
    "opsi": {
      "A": "Susu",
      "B": "Buah",
      "C": "Protein nabati",
      "D": "Makanan pokok",
      "E": "Sayuran"
    },
    "jawaban": "B",
    "pembahasan": "Golongan V pada DBMP adalah buah, contohnya pepaya dan mangga."
  },
  {
    "id": 60,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Susu cair dan susu bubuk ditempatkan pada golongan ...",
    "opsi": {
      "A": "Protein hewani",
      "B": "Minyak dan lemak",
      "C": "Susu",
      "D": "Sayuran",
      "E": "Gula"
    },
    "jawaban": "C",
    "pembahasan": "Golongan VI mencakup susu; materi menekankan perhatian pada jenis dan kadar lemaknya."
  },
  {
    "id": 61,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Minyak dan margarin termasuk golongan ...",
    "opsi": {
      "A": "Makanan pokok",
      "B": "Gula",
      "C": "Susu",
      "D": "Protein nabati",
      "E": "Minyak dan lemak"
    },
    "jawaban": "E",
    "pembahasan": "Golongan VII adalah minyak dan lemak. Materi menandainya sebagai kelompok padat energi."
  },
  {
    "id": 62,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Gula pasir dan sirup termasuk golongan ...",
    "opsi": {
      "A": "Buah",
      "B": "Gula",
      "C": "Susu",
      "D": "Sayuran",
      "E": "Protein hewani"
    },
    "jawaban": "B",
    "pembahasan": "Golongan VIII mencakup gula, contohnya gula pasir dan sirup."
  },
  {
    "id": 63,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Berapa berat nasi putih matang untuk satu satuan penukar menurut tabel contoh pada PPT?",
    "opsi": {
      "A": "70 gram",
      "B": "80 gram",
      "C": "150 gram",
      "D": "200 gram",
      "E": "100 gram"
    },
    "jawaban": "E",
    "pembahasan": "PPT mencantumkan nasi putih matang 100 gram sebagai satu satuan penukar, dengan URT perkiraan tiga perempat gelas."
  },
  {
    "id": 64,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Menurut tabel contoh satu satuan penukar, kentang memiliki berat ...",
    "opsi": {
      "A": "150 gram",
      "B": "200 gram",
      "C": "80 gram",
      "D": "250 gram",
      "E": "100 gram"
    },
    "jawaban": "B",
    "pembahasan": "PPT mencantumkan kentang 200 gram atau sekitar dua biji sedang untuk satu satuan penukar."
  },
  {
    "id": 65,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Berapa berat roti putih untuk satu satuan penukar pada tabel yang ada di PPT?",
    "opsi": {
      "A": "80 gram",
      "B": "70 gram",
      "C": "150 gram",
      "D": "200 gram",
      "E": "100 gram"
    },
    "jawaban": "A",
    "pembahasan": "Tabel pada PPT mencantumkan roti putih 80 gram atau sekitar empat iris per satu satuan penukar."
  },
  {
    "id": 66,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Satu satuan penukar singkong pada tabel contoh memiliki berat ...",
    "opsi": {
      "A": "150 gram",
      "B": "100 gram",
      "C": "80 gram",
      "D": "200 gram",
      "E": "120 gram"
    },
    "jawaban": "B",
    "pembahasan": "PPT mencantumkan singkong 100 gram, sekitar satu potong sedang, sebagai satu satuan penukar."
  },
  {
    "id": 67,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Pada contoh penukaran, dua SP nasi masing-masing 100 gram menghasilkan total ...",
    "opsi": {
      "A": "200 gram nasi matang",
      "B": "250 gram nasi matang",
      "C": "400 gram nasi matang",
      "D": "100 gram nasi matang",
      "E": "150 gram nasi matang"
    },
    "jawaban": "A",
    "pembahasan": "Dua SP × 100 gram = 200 gram nasi matang, sebagaimana contoh pada PPT."
  },
  {
    "id": 68,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Dalam contoh PPT, dua SP kentang setara dengan berat ...",
    "opsi": {
      "A": "300 gram kentang",
      "B": "350 gram kentang",
      "C": "500 gram kentang",
      "D": "400 gram kentang",
      "E": "200 gram kentang"
    },
    "jawaban": "D",
    "pembahasan": "Satu SP kentang adalah 200 gram; dua SP menjadi 400 gram. Sistem penukar memperkirakan sekitar 350 kkal."
  },
  {
    "id": 69,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Contoh dua SP nasi dan dua SP kentang sama-sama diperkirakan sekitar 350 kkal. Interpretasi yang tepat adalah ...",
    "opsi": {
      "A": "Nilai TKPI kedua bahan harus selalu identik",
      "B": "Angka 350 kkal berlaku untuk setiap berat kentang",
      "C": "Keduanya memiliki kandungan setiap zat gizi yang persis sama",
      "D": "Kesetaraan penukar adalah pendekatan, bukan nilai identik",
      "E": "Kentang tidak mengandung karbohidrat"
    },
    "jawaban": "D",
    "pembahasan": "PPT secara eksplisit menyebut kesetaraan sistem penukar adalah pendekatan dan angka TKPI aktual dapat berbeda."
  },
  {
    "id": 70,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Saat menukar protein hewani dalam menu, hal yang perlu diperhatikan adalah ...",
    "opsi": {
      "A": "Ukuran piring yang digunakan",
      "B": "Persentase BDD semua bahan harus sama",
      "C": "Kategori kandungan lemak rendah, sedang, atau tinggi",
      "D": "Jumlah air putih yang diminum bersamaan",
      "E": "Warna bahan pangan setelah dimasak"
    },
    "jawaban": "C",
    "pembahasan": "PPT mengingatkan pengelompokan protein hewani memperhatikan kategori rendah, sedang, atau tinggi lemak."
  },
  {
    "id": 71,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Pada protein nabati, alasan tidak boleh menganggap semua lauk setara per 100 gram adalah ...",
    "opsi": {
      "A": "Tempe dan tahu tidak dapat ditukar",
      "B": "Berat pangan tidak memengaruhi zat gizi",
      "C": "Semua kacang memiliki BDD yang sama",
      "D": "Seluruh protein nabati tidak mengandung energi",
      "E": "Protein dan lemak per porsinya dapat berbeda"
    },
    "jawaban": "E",
    "pembahasan": "PPT menyatakan tempe, tahu, dan kacang perlu diperhatikan perbedaan protein dan lemak per porsi."
  },
  {
    "id": 72,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Poin edukasi yang paling sesuai untuk kelompok sayuran adalah ...",
    "opsi": {
      "A": "Menganggap semua sayur memiliki kandungan sama",
      "B": "Mendorong variasi sumber serat, vitamin, dan mineral",
      "C": "Membatasi seluruh sayuran karena mengandung air",
      "D": "Menghindari sayur berwarna berbeda",
      "E": "Menggantikan semua makanan pokok dengan sayur"
    },
    "jawaban": "B",
    "pembahasan": "Materi menempatkan variasi serat, vitamin, dan mineral sebagai fokus edukasi sayuran."
  },
  {
    "id": 73,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Saat memberikan edukasi buah, aspek yang secara khusus diminta diperhatikan dalam materi adalah ...",
    "opsi": {
      "A": "Kadar protein dan kolesterol saja",
      "B": "Kadar mineral tembaga pada semua buah",
      "C": "Porsi, karbohidrat, dan BDD",
      "D": "Jumlah natrium dan air metabolik",
      "E": "Kategori lemak hewani"
    },
    "jawaban": "C",
    "pembahasan": "PPT mencantumkan porsi, karbohidrat, dan BDD sebagai fokus edukasi buah."
  },
  {
    "id": 74,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Untuk kelompok susu dalam sistem penukar, hal yang perlu diperhatikan adalah ...",
    "opsi": {
      "A": "Warna kemasan serta merek",
      "B": "Jumlah natrium dari bumbu",
      "C": "Kategori protein hewani dan nabati",
      "D": "Jenis susu dan kadar lemak",
      "E": "Kadar serat dan BDD kulit"
    },
    "jawaban": "D",
    "pembahasan": "Materi menyebut susu cair/bubuk dan meminta perhatian terhadap jenis serta kadar lemak."
  },
  {
    "id": 75,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Kelompok minyak dan lemak ditandai dalam PPT sebagai ...",
    "opsi": {
      "A": "Sumber utama vitamin C",
      "B": "Sumber utama serat pangan",
      "C": "Kelompok protein nabati",
      "D": "Kelompok tinggi air",
      "E": "Padat energi"
    },
    "jawaban": "E",
    "pembahasan": "Minyak dan margarin berada pada golongan VII dan merupakan kelompok padat energi."
  },
  {
    "id": 76,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Jika pertanyaannya 'berapa energi dan protein dari 150 gram bahan pangan?', rujukan yang dipilih adalah ...",
    "opsi": {
      "A": "TKPI/DKBM",
      "B": "Isi Piringku",
      "C": "Tumpeng Gizi Seimbang",
      "D": "Empat Pilar Gizi Seimbang",
      "E": "DBMP"
    },
    "jawaban": "A",
    "pembahasan": "TKPI/DKBM menjawab kandungan energi dan zat gizi dari jumlah pangan tertentu; DBMP menjawab substitusi porsi."
  },
  {
    "id": 77,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Jika pertanyaannya 'apa pengganti satu porsi nasi yang setara dalam kelompok?', alat yang digunakan adalah ...",
    "opsi": {
      "A": "Tabel energi per 100 gram saja",
      "B": "Tabel zat besi",
      "C": "Daftar asupan cairan",
      "D": "DBMP",
      "E": "TKPI saja"
    },
    "jawaban": "D",
    "pembahasan": "DBMP digunakan memilih bahan dengan satuan penukar sebanding untuk mengatur substitusi porsi."
  },
  {
    "id": 78,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Urutan alur kerja analisis konsumsi yang diringkas dalam PPT adalah ...",
    "opsi": {
      "A": "Pilih menu, tentukan berat kotor, lalu jumlahkan tanpa konversi",
      "B": "Ukur URT ke gram, sesuaikan BDD/olahan, hitung TKPI/DKBM, lalu rancang DBMP/menu",
      "C": "Tentukan kebutuhan energi, abaikan BDD, dan gunakan satu nilai untuk semua pangan",
      "D": "Ubah seluruh pangan menjadi penukar sebelum mencatat jumlah",
      "E": "Hitung DBMP, tetapkan diagnosis, pilih angka tertinggi, lalu ukur URT"
    },
    "jawaban": "B",
    "pembahasan": "Ringkasan PPT menyebut urutan UKUR, SESUAIKAN, HITUNG, lalu RANCANG."
  },
  {
    "id": 79,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Mengapa edisi rujukan TKPI/DKBM perlu dicatat ketika hasil analisis dibandingkan antarwaktu?",
    "opsi": {
      "A": "Agar edisi dan dasar data dapat ditelusuri konsisten",
      "B": "Agar semua bahan otomatis memiliki angka yang sama",
      "C": "Agar berat kotor dapat diabaikan",
      "D": "Agar jumlah porsi tidak perlu dicatat",
      "E": "Agar nilai DBMP selalu sama dengan nilai TKPI"
    },
    "jawaban": "A",
    "pembahasan": "Materi mengingatkan rujukan dan edisi harus jelas serta konsisten agar hasil analisis dapat dipertanggungjawabkan."
  },
  {
    "id": 80,
    "materi": "TKPI, DKBM, dan DBMP",
    "pertanyaan": "Seorang analis ingin menghitung kandungan protein menu rumah sakit dari beberapa bahan yang berbeda. Setelah menghitung setiap bahan berdasarkan berat BDD, langkah akhir yang sesuai adalah ...",
    "opsi": {
      "A": "Menjumlahkan kandungan zat gizi dari seluruh bahan",
      "B": "Memilih hanya bahan dengan nilai protein tertinggi",
      "C": "Membagi total protein dengan jumlah bahan tanpa dasar",
      "D": "Mengganti seluruh nilai dengan satu satuan penukar",
      "E": "Menggunakan berat kotor sebagai pengganti porsi"
    },
    "jawaban": "A",
    "pembahasan": "Alur analisis meminta menghitung zat gizi setiap bahan lalu menjumlahkannya untuk memperoleh total menu."
  },
  {
    "id": 81,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Seseorang menganggap pola makan sehat cukup ditentukan dari jumlah kalori. Berdasarkan kerangka PGS, penilaian tersebut belum lengkap karena juga perlu memperhatikan ...",
    "opsi": {
      "A": "Berat badan tanpa memperhatikan kebiasaan makan",
      "B": "Jumlah kalori saja tanpa melihat variasi pangan",
      "C": "Susu sebagai penyempurna setiap menu",
      "D": "Variasi, porsi, kebersihan, aktivitas, dan pemantauan berat",
      "E": "Jenis makanan pokok tanpa lauk dan sayur"
    },
    "jawaban": "D",
    "pembahasan": "PGS tidak hanya mengatur apa yang dimakan, tetapi juga keragaman, jumlah/porsi, kebersihan, aktivitas fisik, dan pemantauan berat badan."
  },
  {
    "id": 82,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Seorang mahasiswa menjelaskan definisi gizi seimbang menurut materi. Pernyataan yang paling sesuai adalah ...",
    "opsi": {
      "A": "Menu yang harus sama untuk semua usia dan kondisi",
      "B": "Pola makan yang hanya berisi pangan berenergi tinggi",
      "C": "Konsumsi satu kelompok pangan dalam jumlah besar",
      "D": "Menu yang selalu dilengkapi susu sebagai penyempurna",
      "E": "Menu sesuai jenis dan jumlah zat gizi yang dibutuhkan"
    },
    "jawaban": "E",
    "pembahasan": "Materi mendefinisikan gizi seimbang sebagai susunan makanan sehari-hari dengan zat gizi dalam jenis dan jumlah sesuai kebutuhan serta perilaku sehat."
  },
  {
    "id": 83,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Perbedaan penting antara konsep 4 Sehat 5 Sempurna dan PGS adalah ...",
    "opsi": {
      "A": "PGS menekankan keragaman, porsi, kebutuhan individu, dan perilaku hidup sehat",
      "B": "PGS hanya mengatur kelompok pangan",
      "C": "PGS menganggap susu sebagai penyempurna universal",
      "D": "4 Sehat 5 Sempurna mengatur aktivitas fisik dan berat badan",
      "E": "Keduanya menganggap kebutuhan semua orang sama"
    },
    "jawaban": "A",
    "pembahasan": "Materi menyatakan 4 Sehat 5 Sempurna menekankan kelompok makanan dan susu sebagai penyempurna, sedangkan PGS meliputi keragaman, porsi, kebutuhan dan perilaku sehat."
  },
  {
    "id": 84,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Satu keluarga mengonsumsi menu yang sama tanpa mempertimbangkan usia dan aktivitas anggota keluarga. Prinsip PGS yang belum diterapkan adalah ...",
    "opsi": {
      "A": "Kewajiban mengonsumsi semua bahan impor",
      "B": "Pemantauan berat badan hanya pada anak",
      "C": "Menyesuaikan penerapan menurut usia dan kondisi individu",
      "D": "Penghilangan sumber protein nabati",
      "E": "Penggunaan susu sebagai satu-satunya pelengkap"
    },
    "jawaban": "C",
    "pembahasan": "Materi menyebut penerapan PGS perlu mempertimbangkan usia, aktivitas, kondisi fisiologis, budaya, akses pangan, dan kesehatan."
  },
  {
    "id": 85,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Empat pilar Gizi Seimbang mencakup ...",
    "opsi": {
      "A": "Air putih, suplemen, olahraga, dan tidur",
      "B": "Makanan pokok, susu, buah, dan vitamin",
      "C": "Variasi pangan, kebersihan, aktivitas, dan pemantauan berat",
      "D": "Sarapan, makan siang, makan malam, dan camilan",
      "E": "Energi, protein, lemak, dan karbohidrat"
    },
    "jawaban": "C",
    "pembahasan": "Empat pilar pada Permenkes 41/2014 dalam materi adalah konsumsi anekaragam pangan, perilaku hidup bersih, aktivitas fisik, dan pemantauan berat badan."
  },
  {
    "id": 86,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Seseorang memilih menu dengan variasi nasi, ikan, tempe, sayur, dan buah. Perilaku ini paling langsung mencerminkan pilar ...",
    "opsi": {
      "A": "Mengonsumsi anekaragam pangan",
      "B": "Membatasi seluruh sumber lemak",
      "C": "Melakukan aktivitas fisik",
      "D": "Memantau berat badan secara teratur",
      "E": "Membiasakan perilaku hidup bersih"
    },
    "jawaban": "A",
    "pembahasan": "Variasi kelompok pangan dan sumber protein hewani maupun nabati mencerminkan pilar keragaman pangan."
  },
  {
    "id": 87,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Mencuci tangan dengan sabun dan air mengalir sebelum makan merupakan contoh penerapan pilar ...",
    "opsi": {
      "A": "Pemantauan berat badan",
      "B": "Perilaku hidup bersih",
      "C": "Pengaturan energi harian",
      "D": "Anekaragam pangan",
      "E": "Aktivitas fisik"
    },
    "jawaban": "B",
    "pembahasan": "Pilar perilaku hidup bersih mencakup cuci tangan dengan sabun dan air mengalir terutama sebelum makan dan setelah dari toilet."
  },
  {
    "id": 88,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Memisahkan bahan mentah dari makanan matang saat menyiapkan makanan bertujuan terutama untuk ...",
    "opsi": {
      "A": "Mengganti kebutuhan mencuci tangan",
      "B": "Meningkatkan kandungan vitamin secara otomatis",
      "C": "Menghindari kontaminasi silang",
      "D": "Meningkatkan kadar protein makanan",
      "E": "Mengurangi kebutuhan aktivitas fisik"
    },
    "jawaban": "C",
    "pembahasan": "Materi pilar hidup bersih menyebut pemisahan bahan mentah dan matang serta penyimpanan yang tepat untuk menghindari kontaminasi silang."
  },
  {
    "id": 89,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Seorang dewasa memilih berjalan kaki, bersepeda, dan melakukan pekerjaan rumah secara aktif. Menurut PGS, kegiatan tersebut ...",
    "opsi": {
      "A": "Hanya termasuk aktivitas jika menggunakan alat",
      "B": "Tidak termasuk aktivitas fisik karena bukan olahraga",
      "C": "Tidak berpengaruh pada kebugaran",
      "D": "Hanya dihitung bila dilakukan di pusat kebugaran",
      "E": "Termasuk aktivitas fisik"
    },
    "jawaban": "E",
    "pembahasan": "Materi menyebut olahraga, berjalan, bersepeda, pekerjaan rumah, transportasi aktif, dan kegiatan sehari-hari sebagai aktivitas fisik."
  },
  {
    "id": 90,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Menurut angka yang dicantumkan dalam materi, orang dewasa umumnya dianjurkan melakukan aktivitas aerobik intensitas sedang sebanyak ...",
    "opsi": {
      "A": "500–600 menit per hari",
      "B": "60 menit per minggu",
      "C": "10 menit per minggu",
      "D": "30 menit per bulan",
      "E": "150–300 menit per minggu"
    },
    "jawaban": "E",
    "pembahasan": "Materi PGS menyebut rekomendasi WHO untuk orang dewasa umumnya 150–300 menit aktivitas aerobik intensitas sedang per minggu atau ekuivalen."
  },
  {
    "id": 91,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Untuk anak dan remaja usia 5–17 tahun, angka aktivitas fisik yang dicantumkan dalam materi adalah rata-rata ...",
    "opsi": {
      "A": "10 menit aktivitas sedang setiap hari",
      "B": "60 menit aktivitas berat per minggu",
      "C": "150–300 menit aktivitas sedang per minggu",
      "D": "Sekurang-kurangnya 60 menit aktivitas sedang–berat per hari",
      "E": "30 menit aktivitas ringan per bulan"
    },
    "jawaban": "D",
    "pembahasan": "PPT menyebut anak/remaja 5–17 tahun rata-rata minimal 60 menit aktivitas sedang hingga berat per hari."
  },
  {
    "id": 92,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Seseorang menilai keberhasilan pola makan hanya berdasarkan satu kali pengukuran berat badan. Prinsip pilar pemantauan yang lebih tepat adalah ...",
    "opsi": {
      "A": "Mengabaikan tinggi badan dan komposisi tubuh",
      "B": "Memastikan berat badan selalu turun setiap minggu",
      "C": "Memantau tren berat dengan indikator sesuai usia dan konteks",
      "D": "Melakukan pengukuran hanya saat sakit",
      "E": "Menggunakan IMT dewasa untuk semua kelompok usia"
    },
    "jawaban": "C",
    "pembahasan": "Pilar keempat menekankan pemantauan rutin, tren perubahan, dan indikator sesuai konteks seperti IMT dewasa atau indikator pertumbuhan anak."
  },
  {
    "id": 93,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Untuk menilai pertumbuhan anak, indikator yang disebut dalam materi sebagai salah satu pilihan sesuai konteks adalah ...",
    "opsi": {
      "A": "IMT dewasa saja untuk semua usia",
      "B": "Berat badan tanpa umur dan tinggi badan",
      "C": "Lingkar lengan sebagai satu-satunya ukuran wajib",
      "D": "Jumlah kalori sarapan",
      "E": "IMT menurut umur atau indikator pertumbuhan anak"
    },
    "jawaban": "E",
    "pembahasan": "Materi menegaskan gunakan indikator sesuai umur dan konteks, termasuk IMT/U atau indikator pertumbuhan anak."
  },
  {
    "id": 94,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Pesan Gizi Seimbang nomor awal yang menekankan variasi serta menikmati makanan adalah ...",
    "opsi": {
      "A": "Ganti air putih dengan minuman manis",
      "B": "Makan menu yang sama setiap hari",
      "C": "Hindari semua sumber protein hewani",
      "D": "Batasi seluruh makanan pokok",
      "E": "Syukuri dan nikmati anekaragam makanan"
    },
    "jawaban": "E",
    "pembahasan": "Pesan pertama dari daftar 10 pesan adalah syukuri dan nikmati anekaragam makanan."
  },
  {
    "id": 95,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Kebiasaan mengonsumsi sayuran lebih banyak dan buah secukupnya berkaitan langsung dengan pesan ...",
    "opsi": {
      "A": "Biasakan sarapan",
      "B": "Lakukan aktivitas fisik cukup",
      "C": "Memantau berat badan setiap hari",
      "D": "Banyak makan sayuran dan cukup buah-buahan",
      "E": "Biasakan membaca label pangan"
    },
    "jawaban": "D",
    "pembahasan": "Pesan kedua dari 10 pesan adalah banyak makan sayuran dan cukup buah-buahan."
  },
  {
    "id": 96,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Pesan mengenai pilihan lauk pauk dalam 10 Pesan Gizi Seimbang menganjurkan ...",
    "opsi": {
      "A": "Memilih lauk hanya berdasarkan warna",
      "B": "Menggantikan lauk dengan minuman berpemanis",
      "C": "Menghilangkan seluruh lauk hewani dan nabati",
      "D": "Menghindari variasi lauk",
      "E": "Membiasakan konsumsi lauk pauk yang mengandung protein tinggi"
    },
    "jawaban": "E",
    "pembahasan": "Pesan ketiga menekankan kebiasaan mengonsumsi lauk pauk yang mengandung protein tinggi."
  },
  {
    "id": 97,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Mengonsumsi nasi, jagung, ubi, atau sumber makanan pokok lain secara bervariasi mencerminkan pesan ...",
    "opsi": {
      "A": "Membatasi seluruh karbohidrat",
      "B": "Membaca informasi nilai gizi saja",
      "C": "Membiasakan mengonsumsi anekaragam makanan pokok",
      "D": "Mengurangi konsumsi sayur dan buah",
      "E": "Memantau berat badan"
    },
    "jawaban": "C",
    "pembahasan": "Pesan keempat menekankan anekaragam makanan pokok."
  },
  {
    "id": 98,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Seorang mahasiswa ingin menerapkan pesan kelima dalam 10 Pesan Gizi Seimbang. Perilaku yang sesuai adalah ...",
    "opsi": {
      "A": "Menghindari semua makanan yang mengandung air",
      "B": "Menambah gula pada minuman sehari-hari",
      "C": "Membatasi konsumsi pangan manis, asin, dan berlemak",
      "D": "Mengganti semua makanan dengan suplemen",
      "E": "Meningkatkan konsumsi makanan tinggi natrium"
    },
    "jawaban": "C",
    "pembahasan": "Pesan kelima berbunyi membatasi konsumsi pangan manis, asin, dan berlemak."
  },
  {
    "id": 99,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Kebiasaan sarapan dan minum air putih yang cukup tercantum dalam pesan nomor ...",
    "opsi": {
      "A": "Dua dan tiga",
      "B": "Empat dan lima",
      "C": "Enam dan tujuh",
      "D": "Sembilan dan sepuluh",
      "E": "Satu dan dua"
    },
    "jawaban": "C",
    "pembahasan": "Pesan keenam adalah biasakan sarapan; ketujuh adalah biasakan minum air putih yang cukup dan aman."
  },
  {
    "id": 100,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Seseorang membandingkan dua produk makanan kemasan sebelum membeli. Tindakan ini secara langsung mencerminkan pesan ...",
    "opsi": {
      "A": "Konsumsi lauk tinggi protein",
      "B": "Biasakan mencuci tangan",
      "C": "Syukuri anekaragam makanan",
      "D": "Biasakan membaca label pada kemasan pangan",
      "E": "Lakukan aktivitas fisik"
    },
    "jawaban": "D",
    "pembahasan": "Pesan kedelapan dari daftar materi adalah membiasakan membaca label pada kemasan pangan."
  },
  {
    "id": 101,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Tumpeng Gizi Seimbang (TGS) digunakan terutama sebagai ...",
    "opsi": {
      "A": "Standar jumlah energi yang sama bagi setiap orang",
      "B": "Daftar zat gizi yang harus dikonsumsi dalam satu kali makan",
      "C": "Visual panduan konsumsi harian yang dilengkapi kebiasaan hidup sehat",
      "D": "Pedoman khusus untuk satu jenis penyakit",
      "E": "Pengganti pemeriksaan klinis dan pengkajian diet"
    },
    "jawaban": "C",
    "pembahasan": "TGS merupakan visual panduan konsumsi sehari-hari; materi mengaitkannya dengan empat pilar serta air, kebersihan, aktivitas, dan pemantauan berat badan."
  },
  {
    "id": 102,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Pada Tumpeng Gizi Seimbang, kelompok pangan yang berada pada dasar susunan konsumsi adalah ...",
    "opsi": {
      "A": "Pangan tinggi natrium",
      "B": "Suplemen vitamin",
      "C": "Pangan pokok",
      "D": "Gula dan lemak",
      "E": "Protein hewani saja"
    },
    "jawaban": "C",
    "pembahasan": "Visual TGS pada materi menempatkan pangan pokok di bagian dasar, diikuti sayur-buah dan protein, sedangkan gula-garam-lemak dibatasi."
  },
  {
    "id": 103,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Menurut Isi Piringku, pembagian visual satu kali makan adalah ...",
    "opsi": {
      "A": "Sepertiga sayur, sepertiga buah, sepertiga susu",
      "B": "Seluruh piring makanan pokok dan sedikit buah",
      "C": "½ sayur-buah dan ½ makanan pokok-lauk",
      "D": "Setengah piring lauk dan setengah sisanya minuman",
      "E": "Sepertiga masing-masing untuk gula, garam, dan lemak"
    },
    "jawaban": "C",
    "pembahasan": "Materi Isi Piringku membagi setengah piring untuk sayur dan buah serta setengah lainnya untuk makanan pokok dan lauk."
  },
  {
    "id": 104,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Dalam Isi Piringku, proporsi sayur dan buah pada setengah piring tersebut memiliki catatan bahwa ...",
    "opsi": {
      "A": "Buah tidak boleh dikombinasikan dengan sayur",
      "B": "Buah harus selalu lebih banyak daripada sayur",
      "C": "Semua jenis buah harus dikonsumsi sekaligus",
      "D": "Sayur umumnya lebih banyak dibanding buah",
      "E": "Sayur dan buah harus selalu sama berat"
    },
    "jawaban": "D",
    "pembahasan": "PPT menyebut secara visual setengah piring sayur dan buah, dengan sayur umumnya lebih banyak dibanding buah."
  },
  {
    "id": 105,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Porsi Isi Piringku tidak boleh diterapkan secara kaku karena ...",
    "opsi": {
      "A": "Usia, kebutuhan, aktivitas, serta kondisi individu",
      "B": "Semua orang memiliki kebutuhan energi identik",
      "C": "Porsi tidak dipengaruhi kondisi kesehatan",
      "D": "Pembagian hanya berlaku untuk anak sekolah",
      "E": "Menu lokal tidak dapat digunakan"
    },
    "jawaban": "A",
    "pembahasan": "PPT menegaskan Isi Piringku merupakan ilustrasi, bukan pengganti penilaian individual; porsinya perlu disesuaikan."
  },
  {
    "id": 106,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Nasi, jagung, ubi, singkong, kentang, sagu, roti, dan oat pada materi dimasukkan ke kelompok ...",
    "opsi": {
      "A": "Sayuran",
      "B": "Lauk-pauk",
      "C": "Makanan pokok",
      "D": "Buah",
      "E": "Susu"
    },
    "jawaban": "C",
    "pembahasan": "Materi mengenali bahan tersebut sebagai contoh makanan pokok pada visual pengelompokan pangan lokal."
  },
  {
    "id": 107,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Ikan, telur, ayam, daging, tahu, tempe, dan kacang dimasukkan ke kelompok ...",
    "opsi": {
      "A": "Lauk-pauk",
      "B": "Makanan pokok",
      "C": "Minyak dan lemak",
      "D": "Buah",
      "E": "Sayuran"
    },
    "jawaban": "A",
    "pembahasan": "PPT mengelompokkan sumber protein hewani dan nabati tersebut sebagai lauk-pauk."
  },
  {
    "id": 108,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Batas anjuran gula per orang per hari menurut G4-G1-L5 pada materi adalah ...",
    "opsi": {
      "A": "Maksimal 5 gram atau sekitar 1 sendok teh",
      "B": "Maksimal 20 gram atau sekitar 2 sendok makan",
      "C": "Maksimal 67 gram atau sekitar 5 sendok makan",
      "D": "Maksimal 150 gram atau sekitar 10 sendok makan",
      "E": "Maksimal 50 gram atau sekitar 4 sendok makan"
    },
    "jawaban": "E",
    "pembahasan": "G4-G1-L5 mencantumkan gula maksimal 50 g atau sekitar 4 sdm per orang per hari dari seluruh sumber."
  },
  {
    "id": 109,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Batas garam harian pada G4-G1-L5 dalam materi adalah ...",
    "opsi": {
      "A": "Maksimal 50 gram atau sekitar 4 sendok makan",
      "B": "Maksimal 100 gram atau sekitar 6 sendok makan",
      "C": "Maksimal 15 gram atau sekitar 3 sendok teh",
      "D": "Maksimal 67 gram atau sekitar 5 sendok makan",
      "E": "Maksimal 5 gram atau sekitar 1 sendok teh"
    },
    "jawaban": "E",
    "pembahasan": "PPT mencantumkan garam maksimal 5 g atau sekitar 1 sdt, setara maksimal 2.000 mg natrium."
  },
  {
    "id": 110,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Angka lemak/minyak pada G4-G1-L5 di materi adalah ...",
    "opsi": {
      "A": "Maksimal 50 gram atau sekitar 4 sendok makan",
      "B": "Maksimal 150 gram atau sekitar 10 sendok makan",
      "C": "Maksimal 67 gram atau sekitar 5 sendok makan",
      "D": "Maksimal 5 gram atau sekitar 1 sendok teh",
      "E": "Maksimal 20 gram atau sekitar 2 sendok makan"
    },
    "jawaban": "C",
    "pembahasan": "Materi mencantumkan lemak/minyak maksimal 67 g atau sekitar 5 sdm per hari."
  },
  {
    "id": 111,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Mengurangi gula tambahan pada teh atau kopi dan lebih sering memilih air putih merupakan strategi ...",
    "opsi": {
      "A": "Mengurangi konsumsi gula, garam, dan lemak",
      "B": "Meningkatkan jumlah sajian kemasan",
      "C": "Menghentikan pemantauan berat badan",
      "D": "Mengurangi keragaman pangan",
      "E": "Mengganti semua makanan pokok"
    },
    "jawaban": "A",
    "pembahasan": "Strategi pengurangan GGL mencakup mengurangi gula tambahan pada minuman dan memilih air putih lebih sering."
  },
  {
    "id": 112,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Untuk menurunkan natrium dari makanan, langkah yang tepat menurut materi adalah ...",
    "opsi": {
      "A": "Mengganti air putih dengan minuman isotonik manis",
      "B": "Mengabaikan label pada pangan olahan",
      "C": "Memilih pangan instan sebagai menu utama",
      "D": "Menggunakan garam, kecap, saus, dan kaldu bubuk dengan bijak",
      "E": "Menambahkan saus pada setiap makanan"
    },
    "jawaban": "D",
    "pembahasan": "Materi mengingatkan garam, kecap, saus, kaldu bubuk, dan bumbu tinggi natrium perlu digunakan dengan bijak."
  },
  {
    "id": 113,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Pilih teknik pengolahan yang secara eksplisit disebut sebagai variasi untuk mengurangi gorengan dan lemak berlebih ...",
    "opsi": {
      "A": "Gunakan minyak sebanyak mungkin",
      "B": "Masak dengan saus tinggi natrium",
      "C": "Tambahkan margarin pada semua bahan",
      "D": "Goreng berulang dengan minyak banyak",
      "E": "Rebus, kukus, panggang, atau tumis ringan"
    },
    "jawaban": "E",
    "pembahasan": "PPT menyarankan teknik seperti rebus, kukus, panggang, atau tumis ringan untuk mengurangi lemak berlebih."
  },
  {
    "id": 114,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Pernyataan yang tepat tentang anjuran minum delapan gelas menurut materi adalah ...",
    "opsi": {
      "A": "Kebutuhan mutlak bagi semua orang tanpa pengecualian",
      "B": "Pesan edukasi umum, bukan angka universal bagi setiap orang",
      "C": "Hanya berlaku untuk orang dewasa yang tidak aktif",
      "D": "Menggantikan penilaian kondisi medis",
      "E": "Berlaku sama pada semua iklim dan usia"
    },
    "jawaban": "B",
    "pembahasan": "Materi menyebut anjuran delapan gelas sebagai pesan edukasi umum; kebutuhan cairan bervariasi menurut aktivitas, iklim, usia, dan kondisi."
  },
  {
    "id": 115,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Penerapan PGS pada bayi usia 0–6 bulan dalam materi menekankan ...",
    "opsi": {
      "A": "ASI eksklusif dan pemantauan pertumbuhan",
      "B": "Penggantian ASI dengan menu keluarga",
      "C": "Pembatasan frekuensi menyusui",
      "D": "Pemberian minuman manis sebagai tambahan rutin",
      "E": "MPASI bertekstur kasar sejak lahir"
    },
    "jawaban": "A",
    "pembahasan": "PPT menyebut ASI eksklusif selama 6 bulan pertama dan pemantauan pertumbuhan."
  },
  {
    "id": 116,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "MPASI menurut catatan khusus pada materi mulai diberikan ketika bayi berusia ...",
    "opsi": {
      "A": "6 bulan",
      "B": "3 bulan",
      "C": "12 bulan",
      "D": "4 bulan",
      "E": "2 bulan"
    },
    "jawaban": "A",
    "pembahasan": "Materi menyatakan MPASI dimulai pada usia 6 bulan dengan tekstur, frekuensi, dan jumlah sesuai perkembangan."
  },
  {
    "id": 117,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Pemberian makan responsif pada bayi dan anak disebut sebagai bagian dari penerapan PGS karena ...",
    "opsi": {
      "A": "Semua anak harus makan dalam jumlah sama",
      "B": "Pilihan pangan tidak perlu memperhatikan keamanan",
      "C": "Tekstur makanan tidak perlu disesuaikan",
      "D": "Pemberian makan memperhatikan respons serta perkembangan anak",
      "E": "Porsi harus dipaksakan sampai habis"
    },
    "jawaban": "D",
    "pembahasan": "PPT menekankan pemberian makan responsif, tekstur sesuai perkembangan, dan pangan padat zat gizi, beragam, serta aman."
  },
  {
    "id": 118,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Dalam audit menu, seseorang menemukan nasi putih, ayam goreng, kerupuk, dan teh manis tanpa sayur atau buah. Kesimpulan evaluasi yang paling sesuai adalah ...",
    "opsi": {
      "A": "Menambah sayur-buah serta menilai gula, natrium, dan lemak",
      "B": "Menu hanya perlu ditambah garam agar lebih lengkap",
      "C": "Menu cukup diubah dengan menghilangkan makanan pokok",
      "D": "Menu tidak perlu dievaluasi karena ada sumber protein",
      "E": "Menu sudah seimbang karena terdiri atas empat jenis makanan"
    },
    "jawaban": "A",
    "pembahasan": "Mini case PGS meminta menilai keragaman, sayur-buah, metode masak, serta gula-garam-lemak; menu contoh belum lengkap dalam komponen tersebut."
  },
  {
    "id": 119,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Seorang remaja sering melewatkan sarapan dan hanya mengonsumsi minuman manis sebelum sekolah. Perbaikan yang sejalan dengan materi adalah ...",
    "opsi": {
      "A": "Menunda makan hingga malam tanpa memperhatikan aktivitas",
      "B": "Mengganti sarapan dengan minuman manis agar lebih praktis",
      "C": "Membiasakan sarapan seimbang yang memuat pangan pokok dan sumber protein",
      "D": "Mengonsumsi suplemen sebagai pengganti semua kelompok pangan",
      "E": "Menghindari semua sumber karbohidrat pada pagi hari"
    },
    "jawaban": "C",
    "pembahasan": "Materi menyebut sarapan membantu memenuhi kebutuhan energi dan zat gizi; contoh sederhana adalah pangan pokok bersama lauk/sumber protein dan sayur/buah bila memungkinkan."
  },
  {
    "id": 120,
    "materi": "Pedoman Umum Gizi Seimbang",
    "pertanyaan": "Sebuah keluarga memasak ayam mentah di talenan yang sama dengan makanan matang tanpa mencuci alat. Pilar PGS yang perlu diperbaiki paling langsung adalah ...",
    "opsi": {
      "A": "Keragaman makanan pokok",
      "B": "Pemantauan berat badan secara teratur",
      "C": "Aktivitas fisik sedang mingguan",
      "D": "Perilaku hidup bersih dan pencegahan kontaminasi silang",
      "E": "Pembatasan konsumsi buah"
    },
    "jawaban": "D",
    "pembahasan": "Materi pilar hidup bersih meminta bahan mentah dan makanan matang dipisahkan untuk menghindari kontaminasi silang."
  },
  {
    "id": 121,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Sebuah kemasan mencantumkan nama produk, komposisi, berat bersih, tabel gizi, dan alamat produsen. Keterangan yang menyertai pangan olahan pada kemasan tersebut disebut ...",
    "opsi": {
      "A": "Label pangan",
      "B": "Tabel bahan makanan penukar",
      "C": "Catatan konsumsi harian",
      "D": "Pedoman gizi seimbang",
      "E": "Daftar komposisi tubuh"
    },
    "jawaban": "A",
    "pembahasan": "Materi mendefinisikan label pangan sebagai keterangan tentang pangan olahan yang berbentuk gambar, tulisan, kombinasi, atau bentuk lain yang disertakan pada/menjadi bagian kemasan."
  },
  {
    "id": 122,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Informasi nilai gizi (ING) pada label terutama berisi ...",
    "opsi": {
      "A": "Daftar seluruh makanan yang dimakan konsumen",
      "B": "Informasi komposisi tubuh pembeli",
      "C": "Hasil pemeriksaan kesehatan pemilik produk",
      "D": "Kandungan zat gizi pangan per sajian dan satuan",
      "E": "Informasi tentang harga jual dan lokasi toko"
    },
    "jawaban": "D",
    "pembahasan": "ING adalah keterangan kandungan zat gizi pada pangan yang disajikan dalam format dan satuan tertentu."
  },
  {
    "id": 123,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Seseorang melihat klaim pada bagian depan kemasan lalu langsung menyimpulkan produknya sehat. Kelemahan penilaian tersebut adalah ...",
    "opsi": {
      "A": "Klaim depan kemasan selalu memuat seluruh informasi produk",
      "B": "ING bukan penentu sehat tanpa konteks porsi dan pola makan",
      "C": "Kebutuhan individu selalu sama",
      "D": "Kandungan gizi tidak berkaitan dengan porsi",
      "E": "Semua produk dengan label gizi memiliki komposisi identik"
    },
    "jawaban": "B",
    "pembahasan": "Materi menegaskan ING tidak otomatis menunjukkan produk sehat/tidak sehat; konteks porsi, pola makan, dan kebutuhan individu tetap penting."
  },
  {
    "id": 124,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Bagian label yang menjelaskan bahan-bahan yang digunakan dan membantu mengenali alergen adalah ...",
    "opsi": {
      "A": "Identitas produsen",
      "B": "Kode produksi",
      "C": "Isi bersih",
      "D": "Komposisi",
      "E": "Petunjuk penyimpanan"
    },
    "jawaban": "D",
    "pembahasan": "Komposisi memuat daftar bahan yang digunakan dan penting untuk mengenali bahan maupun alergen."
  },
  {
    "id": 125,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Nama pangan, merek, varian, dan jenis produk merupakan bagian ...",
    "opsi": {
      "A": "Komposisi kimia darah",
      "B": "Kode kedaluwarsa",
      "C": "Informasi produsen",
      "D": "Identitas produk",
      "E": "Informasi nilai gizi"
    },
    "jawaban": "D",
    "pembahasan": "Identitas produk memuat nama pangan, merek, varian, dan jenis produk."
  },
  {
    "id": 126,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Takaran saji, jumlah sajian, energi, dan zat gizi terdapat pada bagian ...",
    "opsi": {
      "A": "Alamat produsen",
      "B": "Isi bersih",
      "C": "Nomor batch saja",
      "D": "Informasi nilai gizi",
      "E": "Identitas produk"
    },
    "jawaban": "D",
    "pembahasan": "Bagian ING memuat takaran saji, jumlah sajian, energi, dan zat gizi."
  },
  {
    "id": 127,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Kode produksi, kedaluwarsa, izin edar, dan petunjuk penyimpanan termasuk ...",
    "opsi": {
      "A": "Informasi nilai gizi saja",
      "B": "Informasi lain pada label",
      "C": "Komposisi pangan",
      "D": "Persentase AKG",
      "E": "Identitas kelompok pangan"
    },
    "jawaban": "B",
    "pembahasan": "Materi menempatkan kode produksi, kedaluwarsa, izin edar, petunjuk simpan, serta keterangan wajib lain pada bagian informasi lain."
  },
  {
    "id": 128,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Salah satu tujuan informasi nilai gizi adalah membantu konsumen membandingkan produk. Perbandingan yang tepat dilakukan dengan ...",
    "opsi": {
      "A": "Melihat klaim depan kemasan saja",
      "B": "Membandingkan merek tanpa membaca takaran saji",
      "C": "Memperhatikan porsi dan satuan yang setara",
      "D": "Membandingkan angka dari satu sajian dengan seluruh kemasan",
      "E": "Mengabaikan berat bersih produk"
    },
    "jawaban": "C",
    "pembahasan": "PPT menyebut ING membantu perbandingan produk sejenis dengan memperhatikan porsi dan satuan yang setara."
  },
  {
    "id": 129,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Sebuah pabrik mengubah formula dan bahan baku produk. Prinsip penulisan ING yang paling perlu diperhatikan adalah ...",
    "opsi": {
      "A": "Label cukup menampilkan klaim pemasaran",
      "B": "Perubahan bahan tidak mungkin mengubah nilai gizi",
      "C": "Takaran saji otomatis berubah menjadi isi bersih",
      "D": "Nilai perlu ditinjau ulang setelah perubahan formula atau proses",
      "E": "Data lama harus dipertahankan selamanya"
    },
    "jawaban": "D",
    "pembahasan": "Materi menjelaskan bahwa perubahan formula, bahan baku, atau proses dapat mengubah kandungan gizi sehingga data perlu dievaluasi."
  },
  {
    "id": 130,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Sumber nilai gizi pada label menurut materi dapat berasal dari ...",
    "opsi": {
      "A": "Rata-rata semua jenis pangan tanpa identifikasi",
      "B": "Klaim dari iklan semata",
      "C": "Perkiraan penjual tanpa metode dan bukti",
      "D": "Angka produk pesaing tanpa penyesuaian",
      "E": "Uji laboratorium representatif atau hitung berbasis komposisi"
    },
    "jawaban": "E",
    "pembahasan": "Materi menyatakan sumber nilai dapat berasal dari analisis laboratorium representatif atau perhitungan berdasarkan data komposisi yang sesuai metode dan ketentuan."
  },
  {
    "id": 131,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Takaran saji pada label adalah ...",
    "opsi": {
      "A": "Jumlah pangan yang harus dimakan setiap orang",
      "B": "Jumlah seluruh isi kemasan tanpa pengecualian",
      "C": "Batas maksimum konsumsi harian universal",
      "D": "Jumlah pangan yang menjadi dasar penyajian informasi nilai gizi",
      "E": "Berat pangan sebelum proses produksi"
    },
    "jawaban": "D",
    "pembahasan": "Takaran saji menjadi basis penyajian nilai ING dan harus dipahami sebelum angka gizi dihitung."
  },
  {
    "id": 132,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Satu kemasan berisi empat takaran saji. Konsumen menghabiskan seluruh kemasan. Jumlah sajian yang dikonsumsi adalah ...",
    "opsi": {
      "A": "Satu sajian",
      "B": "Dua sajian",
      "C": "Tiga sajian",
      "D": "Empat sajian",
      "E": "Lima sajian"
    },
    "jawaban": "D",
    "pembahasan": "Jumlah sajian per kemasan menunjukkan berapa kali takaran saji terdapat di dalam satu kemasan; menghabiskan semua berarti empat sajian."
  },
  {
    "id": 133,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Label menyatakan takaran saji 30 gram. Konsumen memakan 45 gram. Faktor pengali untuk menghitung asupan adalah ...",
    "opsi": {
      "A": "2,5",
      "B": "2,0",
      "C": "1,5",
      "D": "1,0",
      "E": "1,25"
    },
    "jawaban": "C",
    "pembahasan": "Faktor pengali = jumlah dikonsumsi ÷ takaran saji = 45/30 = 1,5."
  },
  {
    "id": 134,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Jika energi label adalah 120 kkal per sajian 30 gram dan konsumen makan 45 gram, energi yang dikonsumsi adalah ...",
    "opsi": {
      "A": "180 kkal",
      "B": "150 kkal",
      "C": "200 kkal",
      "D": "240 kkal",
      "E": "120 kkal"
    },
    "jawaban": "A",
    "pembahasan": "45 gram setara 1,5 sajian. Energi = 120 × 1,5 = 180 kkal sebagaimana contoh di PPT."
  },
  {
    "id": 135,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Label menunjukkan gula 8 gram per sajian 30 gram. Jika konsumen makan 45 gram, asupan gula menjadi ...",
    "opsi": {
      "A": "12 gram",
      "B": "8 gram",
      "C": "15 gram",
      "D": "10 gram",
      "E": "18 gram"
    },
    "jawaban": "A",
    "pembahasan": "45/30 = 1,5 sajian; gula = 8 × 1,5 = 12 gram."
  },
  {
    "id": 136,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Label menunjukkan natrium 150 mg per sajian 30 gram. Konsumsi 45 gram menghasilkan asupan natrium ...",
    "opsi": {
      "A": "225 mg",
      "B": "300 mg",
      "C": "450 mg",
      "D": "180 mg",
      "E": "150 mg"
    },
    "jawaban": "A",
    "pembahasan": "Faktor pengali 1,5; natrium = 150 mg × 1,5 = 225 mg."
  },
  {
    "id": 137,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Sebuah produk memiliki isi bersih 400 mL dengan takaran saji 200 mL. Jika konsumen menghabiskan semuanya, jumlah sajian yang dikonsumsi adalah ...",
    "opsi": {
      "A": "Lima sajian",
      "B": "Empat sajian",
      "C": "Tiga sajian",
      "D": "Satu sajian",
      "E": "Dua sajian"
    },
    "jawaban": "E",
    "pembahasan": "400 mL ÷ 200 mL = 2 sajian, sesuai pembahasan studi kasus label minuman di PPT."
  },
  {
    "id": 138,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Pada kasus minuman 400 mL, ING per 200 mL menunjukkan energi 90 kkal dan gula 12 gram. Jika seluruh kemasan diminum, totalnya adalah ...",
    "opsi": {
      "A": "400 kkal dan 48 gram gula",
      "B": "200 kkal dan 30 gram gula",
      "C": "180 kkal dan 24 gram gula",
      "D": "120 kkal dan 18 gram gula",
      "E": "90 kkal dan 12 gram gula"
    },
    "jawaban": "C",
    "pembahasan": "Ada dua sajian; energi 90 × 2 = 180 kkal dan gula 12 × 2 = 24 gram."
  },
  {
    "id": 139,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Pada label pangan, energi total umumnya menggambarkan energi yang disediakan oleh ...",
    "opsi": {
      "A": "Satu gram bahan pangan",
      "B": "Seluruh kebutuhan energi harian konsumen",
      "C": "Seluruh kemasan dalam semua kondisi",
      "D": "Satu kilogram berat bersih",
      "E": "Satu takaran saji"
    },
    "jawaban": "E",
    "pembahasan": "Materi menekankan energi total pada label adalah energi per satu takaran saji, bukan otomatis seluruh kemasan."
  },
  {
    "id": 140,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Ketika membandingkan dua produk gurih atau instan, zat gizi yang perlu dicermati secara khusus dalam materi adalah ...",
    "opsi": {
      "A": "Air metabolik",
      "B": "Serat tidak larut saja",
      "C": "Kalsium saja",
      "D": "Natrium",
      "E": "Vitamin C saja"
    },
    "jawaban": "D",
    "pembahasan": "PPT meminta perhatian pada natrium, terutama saat membandingkan produk gurih, olahan, atau instan."
  },
  {
    "id": 141,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Produk dengan rasa tidak terlalu asin tetap dapat menyumbang natrium karena ...",
    "opsi": {
      "A": "Natrium dapat tersembunyi dalam pangan olahan atau bahan tambahan",
      "B": "Label tidak mencantumkan natrium",
      "C": "Rasa asin selalu berbanding lurus sempurna dengan natrium",
      "D": "Semua natrium berasal dari garam yang ditaburkan setelah masak",
      "E": "Natrium hanya terdapat pada makanan laut"
    },
    "jawaban": "A",
    "pembahasan": "Materi menyebut produk yang tidak terasa terlalu asin pun dapat menyumbang natrium, termasuk dari pangan olahan."
  },
  {
    "id": 142,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Serat pangan pada label dapat membantu konsumen menilai ...",
    "opsi": {
      "A": "Jumlah sajian seluruh keluarga",
      "B": "Jumlah protein hewani dalam menu",
      "C": "Kontribusi produk terhadap asupan serat",
      "D": "Kandungan air dalam tubuh",
      "E": "Tingkat aktivitas fisik konsumen"
    },
    "jawaban": "C",
    "pembahasan": "PPT menyebut serat membantu menilai kontribusi terhadap asupan serat; klaim tinggi serat tetap harus memenuhi kriteria regulasi."
  },
  {
    "id": 143,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "%AKG pada label menunjukkan ...",
    "opsi": {
      "A": "Persentase zat gizi per sajian terhadap acuan AKG label",
      "B": "Persentase kebutuhan pribadi yang pasti terpenuhi",
      "C": "Persentase semua zat gizi yang diserap tubuh",
      "D": "Persentase kandungan bahan baku dalam resep",
      "E": "Nilai kesehatan produk secara keseluruhan"
    },
    "jawaban": "A",
    "pembahasan": "%AKG adalah persentase kontribusi zat gizi dalam satu sajian terhadap acuan AKG pada label."
  },
  {
    "id": 144,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Mengapa %AKG tidak boleh langsung dianggap sebagai kebutuhan individual seseorang?",
    "opsi": {
      "A": "AKG populasi; kebutuhan tiap individu dapat berbeda",
      "B": "%AKG hanya menunjukkan berat kemasan",
      "C": "Semua label menggunakan acuan yang sama untuk setiap zat gizi",
      "D": "Kebutuhan individu tidak dipengaruhi usia dan kondisi",
      "E": "%AKG selalu merupakan hasil laboratorium darah"
    },
    "jawaban": "A",
    "pembahasan": "Materi menyatakan AKG merupakan acuan populasi menurut usia/jenis kelamin/kondisi; kebutuhan seseorang dapat berbeda."
  },
  {
    "id": 145,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Jika kandungan zat gizi per sajian 300 mg dan nilai acuan contoh 2.000 mg, kontribusi persentasenya adalah ...",
    "opsi": {
      "A": "12%",
      "B": "30%",
      "C": "10%",
      "D": "20%",
      "E": "15%"
    },
    "jawaban": "E",
    "pembahasan": "% kontribusi = 300/2.000 × 100% = 15%. PPT menandai 2.000 mg sebagai ilustrasi matematis, bukan acuan resmi universal."
  },
  {
    "id": 146,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Apa interpretasi paling tepat dari angka kontribusi 15% pada contoh %AKG?",
    "opsi": {
      "A": "Produk otomatis tergolong sehat",
      "B": "Konsumen harus mengonsumsi tepat tujuh sajian",
      "C": "Kebutuhan setiap orang pasti 2.000 mg",
      "D": "Satu sajian menyumbang 15% dari nilai acuan contoh",
      "E": "Sebanyak 15% zat gizi pasti diserap tubuh"
    },
    "jawaban": "D",
    "pembahasan": "Angka tersebut adalah kontribusi terhadap nilai acuan contoh, bukan bukti bahwa kebutuhan tiap orang sama atau produk otomatis sehat/tidak sehat."
  },
  {
    "id": 147,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Label menampilkan angka natrium 1.200 mg, tetapi analis membaca satuannya sebagai gram. Kesalahan ini menunjukkan pentingnya ...",
    "opsi": {
      "A": "Konsistensi satuan g, mg, dan µg",
      "B": "Penentuan kelompok umur",
      "C": "Pemisahan bahan mentah dan matang",
      "D": "Penggunaan daftar penukar",
      "E": "Pemantauan berat badan"
    },
    "jawaban": "A",
    "pembahasan": "PPT mengingatkan bahwa g, mg, dan µg tidak boleh tertukar karena dapat menimbulkan interpretasi yang keliru."
  },
  {
    "id": 148,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Saat membandingkan dua produk dengan takaran saji berbeda, tindakan yang paling tepat adalah ...",
    "opsi": {
      "A": "Membandingkan isi bersih saja",
      "B": "Samakan porsi atau konversi ke berat/volume sebanding",
      "C": "Memilih produk dengan angka terbesar",
      "D": "Mengabaikan takaran saji karena kemasan sejenis",
      "E": "Membandingkan angka mentah tanpa mengubah porsi"
    },
    "jawaban": "B",
    "pembahasan": "Materi menekankan perbandingan harus menggunakan basis porsi yang sama atau dikonversi ke berat/volume yang setara."
  },
  {
    "id": 149,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Pernyataan 'tinggi protein' pada kemasan termasuk ...",
    "opsi": {
      "A": "Petunjuk penyimpanan",
      "B": "Kode produksi",
      "C": "Daftar alergen",
      "D": "Klaim gizi",
      "E": "Informasi isi bersih"
    },
    "jawaban": "D",
    "pembahasan": "Klaim gizi adalah pernyataan yang menyatakan, menyarankan, atau menyiratkan sifat gizi tertentu, misalnya tinggi protein."
  },
  {
    "id": 150,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Sebuah produk mengklaim 'sumber serat'. Sikap analis yang paling tepat adalah ...",
    "opsi": {
      "A": "Cocokkan klaim dengan data ING dan aturan",
      "B": "Menganggap klaim depan selalu lebih akurat",
      "C": "Menerima klaim tanpa membaca tabel gizi",
      "D": "Menilai hanya dari warna kemasan",
      "E": "Mengabaikan daftar komposisi"
    },
    "jawaban": "A",
    "pembahasan": "Materi menyatakan klaim harus didukung bukti dan memenuhi kriteria kuantitatif serta ketentuan yang berlaku."
  },
  {
    "id": 151,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Prinsip keterbacaan dan aksesibilitas label mencakup ...",
    "opsi": {
      "A": "Warna teks dibuat serupa dengan latar",
      "B": "Informasi ditutup elemen desain",
      "C": "Tulisan dibuat sekecil mungkin untuk menghemat ruang",
      "D": "Tulisan jelas, kontras cukup, mudah ditemukan, dan utuh",
      "E": "Istilah dibuat tidak konsisten"
    },
    "jawaban": "D",
    "pembahasan": "PPT menyebut ukuran huruf, kontras, penempatan, bahasa yang jelas, dan kondisi kemasan sebagai unsur keterbacaan."
  },
  {
    "id": 152,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Jika informasi nilai gizi tertutup lipatan kemasan sehingga sulit dibaca, prinsip yang tidak terpenuhi adalah ...",
    "opsi": {
      "A": "Kecukupan aktivitas fisik",
      "B": "Keanekaragaman pangan",
      "C": "Kebenaran laboratorium",
      "D": "Keterbacaan dan aksesibilitas",
      "E": "Kesetaraan satuan penukar"
    },
    "jawaban": "D",
    "pembahasan": "Informasi harus mudah ditemukan dan tidak tertutup lipatan, segel, atau elemen desain."
  },
  {
    "id": 153,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Alur sistematis membaca label yang sesuai materi dimulai dari ...",
    "opsi": {
      "A": "Langsung menyimpulkan produk sehat",
      "B": "Menjumlahkan seluruh angka tanpa satuan",
      "C": "Mengidentifikasi produk",
      "D": "Menghitung %AKG sebelum melihat takaran saji",
      "E": "Memilih klaim yang paling menarik"
    },
    "jawaban": "C",
    "pembahasan": "Alur PPT dimulai dari identifikasi produk, pemeriksaan sajian, pembacaan ING, pencermatan klaim, evaluasi konteks, lalu kesimpulan."
  },
  {
    "id": 154,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Setelah mengidentifikasi produk, langkah berikutnya dalam alur membaca label adalah ...",
    "opsi": {
      "A": "Memeriksa aktivitas fisik konsumen",
      "B": "Menghitung energi tanpa mengetahui porsi",
      "C": "Menerima klaim depan kemasan",
      "D": "Memeriksa takaran saji dan jumlah sajian per kemasan",
      "E": "Menentukan berat badan ideal"
    },
    "jawaban": "D",
    "pembahasan": "Materi menempatkan pemeriksaan takaran saji dan jumlah sajian sebelum membaca rincian ING."
  },
  {
    "id": 155,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Dalam menilai klaim kemasan, informasi yang harus dicocokkan adalah ...",
    "opsi": {
      "A": "Komposisi tubuh pemilik merek",
      "B": "Warna desain kemasan dan ukuran logo",
      "C": "Data ING dan ketentuan yang berlaku",
      "D": "Harga dan lokasi penjualan saja",
      "E": "Jumlah langkah kaki konsumen"
    },
    "jawaban": "C",
    "pembahasan": "PPT meminta klaim dicocokkan dengan data pada ING dan aturan, bukan diterima hanya dari sisi depan kemasan."
  },
  {
    "id": 156,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Materi menyebut PerBPOM Nomor 10 Tahun 2026 sebagai pembaruan penting untuk ...",
    "opsi": {
      "A": "Kriteria antropometri anak",
      "B": "Klasifikasi aktivitas fisik dewasa",
      "C": "Informasi Nilai Gizi pada Label Pangan Olahan",
      "D": "Kebutuhan mineral mikro",
      "E": "Penggunaan daftar bahan makanan penukar"
    },
    "jawaban": "C",
    "pembahasan": "PPT label menyatakan PerBPOM 10/2026 tentang Informasi Nilai Gizi pada Label Pangan Olahan berlaku sejak 17 Juni 2026 dan mencabut beberapa aturan sebelumnya."
  },
  {
    "id": 157,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Pernyataan yang paling tepat ketika menggunakan materi konseptual label dan menilai kepatuhan hukum adalah ...",
    "opsi": {
      "A": "Regulasi tidak perlu diperiksa jika label tampak rapi",
      "B": "Semua contoh pada slide menjadi ambang resmi",
      "C": "Contoh lama selalu dapat dijadikan hukum terbaru",
      "D": "Latihan mengikuti BKPM; kepatuhan hukum mengikuti aturan terbaru",
      "E": "Cukup menggunakan klaim produsen tanpa pembuktian"
    },
    "jawaban": "D",
    "pembahasan": "PPT memberi catatan untuk menggunakan prinsip BKPM secara konseptual dan merujuk PerBPOM 10/2026 saat menilai kepatuhan hukum."
  },
  {
    "id": 158,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Seseorang menyimpulkan produk sehat hanya karena rendah gula, tanpa memeriksa zat gizi lain dan porsi. Kesalahan interpretasinya adalah ...",
    "opsi": {
      "A": "Menghitung jumlah sajian dengan benar",
      "B": "Memeriksa terlalu banyak komponen label",
      "C": "Asupan dan infeksi saling memengaruhi status gizi",
      "D": "Membaca komposisi sebelum membeli",
      "E": "Menggunakan satuan massa yang konsisten"
    },
    "jawaban": "C",
    "pembahasan": "PPT mencantumkan kesalahan menyimpulkan sehat dari satu zat gizi; produk dan pola makan perlu dinilai secara keseluruhan."
  },
  {
    "id": 159,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Sebuah label memiliki data gizi yang valid, tetapi tata letaknya sulit dibaca, tulisan rendah kontras dan tertutup segel. Kesimpulan yang paling tepat adalah ...",
    "opsi": {
      "A": "Label telah sempurna karena angka gizi tersedia",
      "B": "Klaim gizi otomatis menjadi valid",
      "C": "Keterbacaan tidak termasuk prinsip informasi nilai gizi",
      "D": "Takaran saji tidak perlu dicantumkan",
      "E": "Kebenaran data belum cukup; prinsip keterbacaan juga harus dipenuhi"
    },
    "jawaban": "E",
    "pembahasan": "PPT memisahkan prinsip kebenaran data dan keterbacaan; keduanya perlu diperhatikan."
  },
  {
    "id": 160,
    "materi": "Informasi nilai gizi pada label pangan",
    "pertanyaan": "Keputusan pemilihan produk berdasarkan label sebaiknya mempertimbangkan ...",
    "opsi": {
      "A": "Klaim di bagian depan saja",
      "B": "Porsi, komposisi, klaim, dan kebutuhan konsumen",
      "C": "Satu angka energi tanpa konteks",
      "D": "Merek dan gambar pada kemasan saja",
      "E": "Harga dan warna kemasan saja"
    },
    "jawaban": "B",
    "pembahasan": "Pesan kunci materi meminta membaca seluruh informasi dan mengambil keputusan proporsional menurut porsi, komposisi, klaim, dan kebutuhan."
  },
  {
    "id": 161,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Status gizi seseorang dipengaruhi oleh asupan zat gizi dan infeksi. Hubungan keduanya menurut materi adalah ...",
    "opsi": {
      "A": "Tiga beban gizi dapat muncul bersamaan dalam populasi",
      "B": "Tidak berhubungan dengan status gizi",
      "C": "Keduanya hanya berpengaruh pada berat badan",
      "D": "Hanya asupan yang memengaruhi infeksi",
      "E": "Hanya infeksi yang menentukan pola makan"
    },
    "jawaban": "A",
    "pembahasan": "Materi menyatakan asupan dan infeksi merupakan faktor langsung yang saling memengaruhi; infeksi dapat meningkatkan kebutuhan energi serta zat gizi."
  },
  {
    "id": 162,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Seseorang menganggap malnutrisi hanya berarti kelaparan. Definisi yang lebih sesuai dengan materi adalah ...",
    "opsi": {
      "A": "Kondisi akibat berat badan rendah saja",
      "B": "Penyakit yang hanya muncul pada anak",
      "C": "Gangguan pertumbuhan linear pada anak",
      "D": "Kondisi yang selalu disertai anemia",
      "E": "Kondisi akibat kekurangan protein saja"
    },
    "jawaban": "C",
    "pembahasan": "Malnutrisi mencakup ketidakseimbangan asupan dan kebutuhan, baik kekurangan maupun kelebihan zat gizi."
  },
  {
    "id": 163,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Triple burden of malnutrition terdiri dari ...",
    "opsi": {
      "A": "Infeksi, alergi, dan intoleransi",
      "B": "Stunting, demam, dan dehidrasi",
      "C": "Asupan, aktivitas, dan tidur",
      "D": "Kurang gizi, defisiensi mikro, dan gizi lebih",
      "E": "Protein, karbohidrat, dan lemak"
    },
    "jawaban": "D",
    "pembahasan": "Materi menjabarkan tiga beban: stunting/wasting/underweight, kekurangan mikronutrien seperti anemia, serta overweight/obesitas dan risiko PTM."
  },
  {
    "id": 164,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Dalam satu populasi, anak mengalami stunting, sebagian remaja mengalami anemia, dan orang dewasa banyak mengalami obesitas. Gambaran tersebut menunjukkan ...",
    "opsi": {
      "A": "Masalah gizi populasi hanya berupa infeksi",
      "B": "Hanya terjadi kekurangan energi",
      "C": "Obesitas meniadakan masalah kekurangan gizi",
      "D": "Ketiga bentuk triple burden dapat muncul bersamaan",
      "E": "Anemia selalu merupakan kelebihan gizi"
    },
    "jawaban": "D",
    "pembahasan": "Triple burden mencakup kekurangan gizi, defisiensi mikronutrien, dan kelebihan gizi yang dapat terjadi bersamaan."
  },
  {
    "id": 165,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Stunting dalam materi didefinisikan sebagai ...",
    "opsi": {
      "A": "Gangguan kadar hemoglobin",
      "B": "Gangguan pertumbuhan linear pada anak",
      "C": "Berat badan rendah dibanding tinggi/panjang badan",
      "D": "Berat badan rendah menurut umur",
      "E": "Kelebihan lemak tubuh pada dewasa"
    },
    "jawaban": "B",
    "pembahasan": "Materi mendefinisikan stunting sebagai gangguan pertumbuhan linear pada anak."
  },
  {
    "id": 166,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Seorang anak memiliki berat badan rendah dibandingkan tinggi atau panjang badannya. Istilah masalah gizi yang sesuai adalah ...",
    "opsi": {
      "A": "Underweight",
      "B": "Stunting",
      "C": "Wasting",
      "D": "Overweight",
      "E": "Anemia"
    },
    "jawaban": "C",
    "pembahasan": "Wasting dijelaskan sebagai berat badan rendah dibandingkan tinggi/panjang badan."
  },
  {
    "id": 167,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Berat badan anak rendah menurut umurnya. Istilah yang digunakan dalam materi adalah ...",
    "opsi": {
      "A": "Wasting",
      "B": "Underweight",
      "C": "Obesitas",
      "D": "Anemia",
      "E": "Stunting"
    },
    "jawaban": "B",
    "pembahasan": "Underweight adalah berat badan rendah menurut umur."
  },
  {
    "id": 168,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Anemia pada materi dijelaskan sebagai ...",
    "opsi": {
      "A": "Penumpukan cairan ekstraseluler",
      "B": "Gangguan kadar hemoglobin",
      "C": "Kadar natrium serum yang tinggi",
      "D": "Gangguan pertumbuhan linear",
      "E": "Kelebihan lemak tubuh"
    },
    "jawaban": "B",
    "pembahasan": "Materi menjelaskan anemia sebagai gangguan kadar hemoglobin yang dapat berkaitan dengan kekurangan zat gizi, termasuk besi."
  },
  {
    "id": 169,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Ketika menilai dugaan kekurangan gizi, pengumpulan data antropometri sebaiknya memperhatikan ...",
    "opsi": {
      "A": "Indikator pertumbuhan dan berat badan sesuai kelompok umur",
      "B": "Jumlah kalori dari satu kali makan saja",
      "C": "Berat badan saja tanpa umur atau tinggi badan",
      "D": "Warna kulit tanpa konteks",
      "E": "Merek suplemen yang dikonsumsi"
    },
    "jawaban": "A",
    "pembahasan": "Materi meminta indikator pertumbuhan dan status berat badan sesuai kelompok umur pada komponen antropometri."
  },
  {
    "id": 170,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Dalam asesmen riwayat asupan, aspek yang perlu dikaji menurut materi adalah ...",
    "opsi": {
      "A": "Satu jenis pangan yang paling sering disukai",
      "B": "Jumlah aktivitas tanpa data makanan",
      "C": "Jumlah, kualitas, variasi, frekuensi, dan durasi asupan",
      "D": "Harga pangan tanpa jumlah konsumsi",
      "E": "Warna, merek, serta bentuk piring"
    },
    "jawaban": "C",
    "pembahasan": "PPT menyebut jumlah, kualitas, variasi, frekuensi, dan durasi asupan sebagai bagian riwayat asupan."
  },
  {
    "id": 171,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Selain antropometri dan riwayat asupan, data klinis yang perlu dikaji mencakup ...",
    "opsi": {
      "A": "Warna label produk",
      "B": "Gejala fisik, riwayat penyakit, dan infeksi",
      "C": "Harga pangan dan metode pembayaran",
      "D": "Jumlah sajian per kemasan saja",
      "E": "Merek bahan makanan saja"
    },
    "jawaban": "B",
    "pembahasan": "Komponen klinis dalam materi meliputi tanda dan gejala fisik, riwayat penyakit, serta kemungkinan infeksi."
  },
  {
    "id": 172,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Pemeriksaan laboratorium untuk menilai kemungkinan defisiensi dalam materi ditempatkan sebagai bagian ...",
    "opsi": {
      "A": "Aktivitas fisik",
      "B": "Data laboratorium bila diperlukan",
      "C": "Identitas produk",
      "D": "Pengelompokan bahan penukar",
      "E": "Penyusunan resep"
    },
    "jawaban": "B",
    "pembahasan": "Materi menempatkan pemeriksaan laboratorium bila relevan pada komponen biokimia untuk membantu konfirmasi dugaan defisiensi."
  },
  {
    "id": 173,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Seorang anak mengalami kesulitan memperoleh pangan bergizi dan pola asuh kurang mendukung. Dalam asesmen masalah gizi, faktor tersebut termasuk ...",
    "opsi": {
      "A": "Konteks sosial dan akses pangan",
      "B": "Kandungan zat gizi label",
      "C": "Komponen antropometri",
      "D": "Indikator aktivitas aerobik",
      "E": "Biokimia darah"
    },
    "jawaban": "A",
    "pembahasan": "PPT memasukkan akses pangan, kondisi sosial ekonomi, pola asuh, dan pengetahuan gizi sebagai konteks yang perlu dikaji."
  },
  {
    "id": 174,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Defisiensi vitamin A dapat ditandai pada tahap awal dengan ...",
    "opsi": {
      "A": "Pusing akibat hiponatremia",
      "B": "Rabun senja saat melihat dalam cahaya redup",
      "C": "Gusi bengkak dan mudah berdarah",
      "D": "Fluorosis pada enamel gigi",
      "E": "Edema bilateral dan hati berlemak"
    },
    "jawaban": "B",
    "pembahasan": "Materi menyebut rabun senja sebagai tanda klasik awal defisiensi vitamin A karena peran vitamin A pada fungsi retina."
  },
  {
    "id": 175,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Pada defisiensi vitamin A yang berat, manifestasi lanjut yang disebut dalam materi adalah ...",
    "opsi": {
      "A": "Hiperkalsemia dan batu ginjal",
      "B": "Anemia megaloblastik dan kesemutan",
      "C": "Rakitis dan osteomalasia",
      "D": "Pellagra berupa dermatitis, diare, dan demensia",
      "E": "Xerophthalmia, bercak Bitot, dan kerusakan kornea"
    },
    "jawaban": "E",
    "pembahasan": "Defisiensi vitamin A dapat menyebabkan xerophthalmia, bercak Bitot, dan kerusakan kornea yang dapat berujung kebutaan bila berat."
  },
  {
    "id": 176,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Defisiensi vitamin D pada anak dapat menyebabkan ...",
    "opsi": {
      "A": "Pellagra",
      "B": "Skorbut",
      "C": "Beri-beri",
      "D": "Fluorosis",
      "E": "Rakitis"
    },
    "jawaban": "E",
    "pembahasan": "Materi menghubungkan defisiensi vitamin D dengan rakitis pada anak dan osteomalasia pada dewasa."
  },
  {
    "id": 177,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Defisiensi vitamin D pada orang dewasa dapat menyebabkan ...",
    "opsi": {
      "A": "Rakitis pada dewasa",
      "B": "Anemia sideroblastik",
      "C": "Osteomalasia",
      "D": "Pellagra",
      "E": "Skorbut"
    },
    "jawaban": "C",
    "pembahasan": "Materi menyebut defisiensi vitamin D dapat menyebabkan osteomalasia pada dewasa; vitamin D membantu absorpsi kalsium dan fosfor."
  },
  {
    "id": 178,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Asupan kalsium yang tidak memadai dalam jangka panjang dapat mengganggu ...",
    "opsi": {
      "A": "Sintesis hormon tiroid saja",
      "B": "Fungsi retina dan epitel",
      "C": "Penyerapan zat besi heme",
      "D": "Pembentukan hemoglobin saja",
      "E": "Mineralisasi tulang dan massa tulang"
    },
    "jawaban": "E",
    "pembahasan": "PPT menyebut asupan kalsium yang kurang jangka panjang dapat mengganggu mineralisasi tulang dan berkontribusi pada rendahnya massa tulang."
  },
  {
    "id": 179,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Vitamin C berperan dalam sintesis kolagen. Defisiensi berat berkepanjangan dapat menimbulkan ...",
    "opsi": {
      "A": "Hiperkalsemia dan batu ginjal",
      "B": "Rakitis dan deformitas tulang",
      "C": "Selenosis dan rambut rontok",
      "D": "Skorbut dengan perdarahan gusi dan luka",
      "E": "Gondok dan hipotiroidisme"
    },
    "jawaban": "D",
    "pembahasan": "Defisiensi vitamin C dapat menyebabkan skorbut, ditandai gusi bengkak/berdarah, mudah memar, perdarahan perifolikular, dan gangguan penyembuhan luka."
  },
  {
    "id": 180,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Defisiensi vitamin B12 dapat ditandai dengan anemia megaloblastik dan ...",
    "opsi": {
      "A": "Rabun senja saja",
      "B": "Karies gigi saja",
      "C": "Gangguan saraf seperti kesemutan",
      "D": "Hipertensi akibat natrium",
      "E": "Edema bilateral saja"
    },
    "jawaban": "C",
    "pembahasan": "Materi menyebut defisiensi B12 dapat menyebabkan lemas, pucat, kesemutan, gangguan keseimbangan, dan gangguan kognitif; kelainan neurologis dapat terjadi bahkan tanpa anemia."
  },
  {
    "id": 181,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Mengapa pemberian folat saja perlu kehati-hatian bila seseorang sebenarnya mengalami defisiensi B12?",
    "opsi": {
      "A": "Folat menghambat penyerapan semua mineral",
      "B": "Folat menyebabkan gangguan penglihatan",
      "C": "B12 hanya berfungsi dalam pembentukan tulang",
      "D": "Folat selalu menurunkan kadar hemoglobin",
      "E": "Folat memperbaiki anemia, bukan gangguan saraf B12"
    },
    "jawaban": "E",
    "pembahasan": "Materi menekankan folat saja dapat memperbaiki anemia, tetapi tidak mengatasi kerusakan neurologis akibat defisiensi B12."
  },
  {
    "id": 182,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Defisiensi folat pada awal kehamilan meningkatkan risiko ...",
    "opsi": {
      "A": "Kelebihan natrium pada janin",
      "B": "Cacat tabung saraf janin",
      "C": "Fluorosis pada gigi ibu",
      "D": "Peningkatan penyerapan zat besi heme",
      "E": "Hiperkalsemia pada ibu"
    },
    "jawaban": "B",
    "pembahasan": "PPT menyebut defisiensi folat pada awal kehamilan meningkatkan risiko cacat tabung saraf janin."
  },
  {
    "id": 183,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Defisiensi iodium pada orang dewasa dapat menimbulkan ...",
    "opsi": {
      "A": "Gondok dan hipotiroidisme",
      "B": "Rakitis dan osteomalasia",
      "C": "Pellagra dan dermatitis",
      "D": "Fluorosis dan karies",
      "E": "Skorbut dan perdarahan gusi"
    },
    "jawaban": "A",
    "pembahasan": "Materi menyebut pembesaran kelenjar tiroid (gondok) dan hipotiroidisme sebagai manifestasi defisiensi iodium."
  },
  {
    "id": 184,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Defisiensi zinc dapat menimbulkan gabungan manifestasi ...",
    "opsi": {
      "A": "Edema bilateral dan kehilangan lemak subkutan",
      "B": "Rabun senja, bercak Bitot, dan kerusakan kornea",
      "C": "Pertumbuhan terganggu, diare, dermatitis, dan luka lambat sembuh",
      "D": "Gondok dan hipotiroidisme",
      "E": "Hiperkalsemia dan batu ginjal"
    },
    "jawaban": "C",
    "pembahasan": "PPT menyebut zinc berperan dalam pertumbuhan, sintesis DNA/protein, imunitas, pengecapan, dan penyembuhan luka; gejala defisiensi dapat mencakup gangguan tersebut."
  },
  {
    "id": 185,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Ciri yang paling membedakan marasmus dari kwashiorkor pada materi adalah ...",
    "opsi": {
      "A": "Marasmus hanya ditandai gondok",
      "B": "Wasting berat dengan hilangnya lemak dan massa otot",
      "C": "Marasmus selalu ditandai edema bilateral",
      "D": "Marasmus disebabkan kelebihan vitamin D",
      "E": "Marasmus merupakan kelebihan energi kronis"
    },
    "jawaban": "B",
    "pembahasan": "Materi menjelaskan marasmus sebagai kekurangan energi dan protein berat dengan wasting nyata, kehilangan lemak subkutan dan massa otot."
  },
  {
    "id": 186,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Pada kwashiorkor, tanda yang secara khusus ditekankan dalam materi adalah ...",
    "opsi": {
      "A": "Hiperkalsemia",
      "B": "Gusi berdarah",
      "C": "Hipertensi",
      "D": "Edema bilateral",
      "E": "Rabun senja"
    },
    "jawaban": "D",
    "pembahasan": "Kwashiorkor adalah malnutrisi akut berat dengan edema bilateral; edema dapat menyamarkan berat badan."
  },
  {
    "id": 187,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Mengapa edema bilateral penting dikenali ketika menilai kwashiorkor?",
    "opsi": {
      "A": "Edema hanya terjadi akibat defisiensi vitamin C",
      "B": "Edema selalu menandakan kelebihan energi",
      "C": "Edema membuktikan status gizi sudah normal",
      "D": "Edema membuat antropometri tidak diperlukan sama sekali",
      "E": "Edema dapat menyamarkan berat badan saat penilaian"
    },
    "jawaban": "E",
    "pembahasan": "Materi menyebut edema bilateral perlu dikenali karena dapat menyamarkan berat badan; penilaian harus memakai kriteria antropometri dan tanda klinis."
  },
  {
    "id": 188,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Malnutrisi akut berat tidak cukup ditangani hanya dengan meningkatkan porsi makan karena ...",
    "opsi": {
      "A": "Tidak membutuhkan penilaian antropometri",
      "B": "Selalu disebabkan kurang minum air",
      "C": "Memerlukan tata laksana terstandar dan pemantauan klinis",
      "D": "Hanya memerlukan aktivitas fisik ringan",
      "E": "Tidak berkaitan dengan risiko komplikasi"
    },
    "jawaban": "C",
    "pembahasan": "PPT menyatakan malnutrisi akut berat memerlukan tata laksana terstandar dan pemantauan klinis."
  },
  {
    "id": 189,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Pada tahap awal defisiensi besi, perubahan yang dapat terjadi sebelum hemoglobin turun adalah ...",
    "opsi": {
      "A": "Kadar vitamin A selalu turun",
      "B": "Natrium serum meningkat",
      "C": "Cadangan besi menurun dan ferritin rendah",
      "D": "Edema bilateral muncul lebih dahulu",
      "E": "Hemoglobin meningkat tajam"
    },
    "jawaban": "C",
    "pembahasan": "Materi menjelaskan ferritin rendah dapat menandakan cadangan besi menurun sebelum hemoglobin turun."
  },
  {
    "id": 190,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Faktor penyebab defisiensi besi yang dicantumkan dalam materi adalah ...",
    "opsi": {
      "A": "Kebiasaan membaca label",
      "B": "Asupan rendah, kebutuhan naik, atau kehilangan darah",
      "C": "Aktivitas fisik sedang secara teratur",
      "D": "Konsumsi air putih yang cukup",
      "E": "Variasi pangan yang baik"
    },
    "jawaban": "B",
    "pembahasan": "PPT menyebut asupan besi rendah, kebutuhan meningkat (misalnya kehamilan/remaja), kehilangan darah menstruasi/perdarahan, atau malabsorpsi."
  },
  {
    "id": 191,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Defisiensi vitamin B1 (tiamin) berat dapat menyebabkan ...",
    "opsi": {
      "A": "Gondok dan hipotiroidisme",
      "B": "Beri-beri atau sindrom Wernicke",
      "C": "Skorbut dan rabun senja",
      "D": "Fluorosis dan karies",
      "E": "Osteomalasia dan rakitis"
    },
    "jawaban": "B",
    "pembahasan": "Materi menyebut defisiensi berat tiamin dapat menyebabkan beri-beri dan sindrom Wernicke pada kelompok berisiko."
  },
  {
    "id": 192,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Defisiensi vitamin B3 (niasin) berat dapat menyebabkan pellagra dengan kombinasi ...",
    "opsi": {
      "A": "Hiperkalsemia, poliuria, dan batu ginjal",
      "B": "Rabun senja, bercak Bitot, dan xerophthalmia",
      "C": "Edema bilateral, wasting, dan hipotermia",
      "D": "Gusi berdarah, mudah memar, dan luka lambat sembuh",
      "E": "Dermatitis, diare, dan demensia"
    },
    "jawaban": "E",
    "pembahasan": "Materi menyebut pellagra akibat defisiensi niasin ditandai dermatitis, diare, dan demensia."
  },
  {
    "id": 193,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Toksisitas vitamin A yang disebut dalam materi disebut ...",
    "opsi": {
      "A": "Pellagra",
      "B": "Selenosis",
      "C": "Skorbut",
      "D": "Fluorosis",
      "E": "Hipervitaminosis A"
    },
    "jawaban": "E",
    "pembahasan": "Kelebihan vitamin A disebut hipervitaminosis A dan dapat terjadi terutama akibat asupan retinol/preformed vitamin A berlebihan."
  },
  {
    "id": 194,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Toksisitas vitamin D hampir selalu dikaitkan dalam materi dengan ...",
    "opsi": {
      "A": "Aktivitas fisik harian",
      "B": "Kurang minum saat sarapan saja",
      "C": "Suplemen vitamin D berlebihan, bukan paparan matahari",
      "D": "Konsumsi sayuran hijau dalam jumlah cukup",
      "E": "Paparan sinar matahari normal"
    },
    "jawaban": "C",
    "pembahasan": "PPT menyatakan toksisitas vitamin D hampir selalu terkait suplemen berlebihan, bukan paparan matahari."
  },
  {
    "id": 195,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Kelebihan besi dapat terjadi akibat hemokromatosis herediter, transfusi berulang, atau ...",
    "opsi": {
      "A": "Konsumsi buah kaya vitamin C",
      "B": "Minum air putih setelah makan",
      "C": "Aktivitas aerobik sedang",
      "D": "Konsumsi sayuran beragam",
      "E": "Suplemen besi berlebihan atau tidak tepat"
    },
    "jawaban": "E",
    "pembahasan": "Materi mencantumkan suplementasi besi tidak tepat sebagai salah satu penyebab kelebihan besi."
  },
  {
    "id": 196,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Asupan zinc berlebihan dalam beberapa minggu dapat menghambat absorpsi ...",
    "opsi": {
      "A": "Iodium",
      "B": "Vitamin A",
      "C": "Fluor",
      "D": "Besi heme saja",
      "E": "Tembaga"
    },
    "jawaban": "E",
    "pembahasan": "PPT menyatakan dosis tinggi zinc dapat menghambat absorpsi tembaga dan menimbulkan konsekuensi defisiensi tembaga."
  },
  {
    "id": 197,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Sumber natrium tinggi yang perlu dicermati dalam pola makan adalah ...",
    "opsi": {
      "A": "Garam, saus, pangan olahan, dan instan",
      "B": "Serealia utuh tanpa tambahan",
      "C": "Minuman air biasa",
      "D": "Buah segar dan air putih",
      "E": "Sayuran tanpa bumbu saja"
    },
    "jawaban": "A",
    "pembahasan": "PPT menyebut sumber utama natrium tinggi termasuk garam dapur, bumbu/saus, makanan olahan, instan, dan pangan restoran."
  },
  {
    "id": 198,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Jika asupan energi terus-menerus melampaui pengeluaran energi, kondisi yang dapat terjadi adalah ...",
    "opsi": {
      "A": "Peningkatan berat badan dan adipositas",
      "B": "Penurunan massa tubuh secara pasti",
      "C": "Penurunan risiko metabolik",
      "D": "Defisiensi vitamin A otomatis",
      "E": "Peningkatan penyerapan zat besi"
    },
    "jawaban": "A",
    "pembahasan": "PPT menjelaskan kelebihan energi kronis dapat meningkatkan berat badan dan adipositas."
  },
  {
    "id": 199,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Obesitas pada materi dikaitkan dengan beberapa risiko klinis. Pasangan yang sesuai adalah ...",
    "opsi": {
      "A": "Karies, anemia, dan osteomalasia saja",
      "B": "Peningkatan fungsi retina dan enamel",
      "C": "Diabetes tipe 2, hipertensi, dan penyakit jantung",
      "D": "Skorbut, rabun senja, dan beri-beri",
      "E": "Fluorosis, gondok, dan hiponatremia"
    },
    "jawaban": "C",
    "pembahasan": "Materi mengaitkan obesitas dengan diabetes tipe 2, hipertensi, penyakit jantung/stroke, osteoartritis, sleep apnea, dan beberapa kanker."
  },
  {
    "id": 200,
    "materi": "Akibat kekurangan dan kelebihan zat gizi",
    "pertanyaan": "Kasus remaja putri mengalami pusing dan lemas, Hb serta ferritin rendah, jarang makan sumber besi, dan minum teh setelah makan. Interpretasi dan arah edukasi yang paling didukung materi adalah ...",
    "opsi": {
      "A": "Defisiensi besi mungkin terjadi; perbaiki asupan besi dan vitamin C serta atur teh",
      "B": "Pasti kelebihan besi; hentikan semua lauk hewani",
      "C": "Masalah utamanya kelebihan energi; batasi semua karbohidrat",
      "D": "Pasti anemia karena kekurangan vitamin A; tingkatkan wortel saja",
      "E": "Teh meningkatkan absorpsi besi nonheme sehingga tidak perlu perubahan"
    },
    "jawaban": "A",
    "pembahasan": "Materi kasus menyebut temuan konsisten dengan kemungkinan anemia defisiensi besi; edukasi meliputi sumber besi heme/nonheme, vitamin C, dan jarak teh/kopi dari waktu makan. Penyebab kehilangan darah dan respons terapi juga perlu dinilai."
  }
];

export default soalIlmuGizi;
export { soalIlmuGizi };
