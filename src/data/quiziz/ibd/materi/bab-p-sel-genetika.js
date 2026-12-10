// DIHASILKAN oleh scripts/materi/build.py — jangan edit manual, ubah sumbernya di scripts/materi/src/
export default {
 "id": "p-sel-genetika",
 "title": "Prak 1: Biologi Sel & Konsep Genetika",
 "sumber": "ibd-prak-sel-genetika.md",
 "blocks": [
  {
   "t": "p",
   "x": "*Sumber: Modul Praktikum & Lembar Kerja Praktikum (LKP) 1 — Biologi Sel dan Konsep Genetika (dosen pengampu). Indikator capaian: memahami struktur & fungsi organel sel prokariotik vs eukariotik, kromosom, pembelahan sel, pewarisan sifat Mendel & Non-Mendel, serta kelainan genetik klinis.*"
  },
  {
   "t": "h",
   "x": "Konsep Dasar Sel & Perbedaan Prokariotik vs Eukariotik"
  },
  {
   "t": "p",
   "x": "Sel merupakan unit struktural, fungsional, dan herediter terkecil pada makhluk hidup. Berdasarkan ada tidaknya membran inti, sel dibagi menjadi dua kelompok utama:"
  },
  {
   "t": "table",
   "head": [
    "Aspek Pembeda",
    "Sel Prokariotik",
    "Sel Eukariotik"
   ],
   "rows": [
    [
     "Membran inti (kariotheka)",
     "Tidak ada (DNA berada di nukleoid)",
     "Ada (nukleus sejati bermembran ganda)"
    ],
    [
     "Organel bermembran",
     "Tidak ada (mitokondria, RE, Golgi absen)",
     "Lengkap (mitokondria, RE, Golgi, lisosom)"
    ],
    [
     "Ukuran sel",
     "Relatif kecil (0,5–5 µm)",
     "Lebih besar (10–100 µm)"
    ],
    [
     "Ribosom",
     "70S (50S + 30S)",
     "80S (60S + 40S) + 70S di mitokondria"
    ],
    [
     "Contoh organisme",
     "Bakteri, Archaea",
     "Manusia, hewan, tumbuhan, fungi"
    ]
   ]
  },
  {
   "t": "img",
   "src": "/assets/ibd/sel-eukariotik.png",
   "alt": "Struktur Sel Hewan Eukariotik",
   "cap": "Ilustrasi organel sel eukariotik manusia beserta pembelahan bagian inti dan sitoplasma"
  },
  {
   "t": "h",
   "x": "Organel Sel Eukariotik (Checklist 10 Struktur LKP)"
  },
  {
   "t": "ol",
   "items": [
    "**Membran Plasma:** Lapisan ganda fosfolipid (*fluid mosaic model*) selektif permeabel yang melindungi sel dan mengatur lalu-lintas transport zat.",
    "**Nukleus & Nukleolus:** Mengandung kromatin/DNA sebagai pusat komando genetik; nukleolus menyintesis rRNA untuk perakitan subunit ribosom.",
    "**Retikulum Endoplasma Kasar (REK):** Ditempeli ribosom, menyintesis dan melipat protein sekretorik maupun protein membran.",
    "**Retikulum Endoplasma Halus (REH):** Menyintesis lipid, hormon steroid, metabolisme karbohidrat, detoksifikasi racun di hepatosit, serta menyimpan ion Ca²⁺ (retikulum sarkoplasma di otot).",
    "**Aparatus / Badan Golgi:** Memodifikasi (glikosilasi), menyortir, mengemas protein-lipid ke dalam vesikel sekretorik, serta membentuk lisosom.",
    "**Mitokondria:** Organel bermembran ganda tempat fosforilasi oksidatif dan siklus Krebs berlangsung untuk menghasilkan **ATP** (*powerhouse of the cell*).",
    "**Lisosom:** Mengandung enzim hidrolitik asam untuk mencerna organel rusak (autofagi) dan partikel asing yang difagositosis.",
    "**Peroksisom:** Memecah asam lemak rantai sangat panjang dan menetralkan H₂O₂ beracun menggunakan enzim **katalase**.",
    "**Sentrosom / Sentriol:** Mengorganisasi mikrotubulus gelendong mitotik (*spindle fibers*) saat pembelahan sel hewan.",
    "**Sitoskeleton (Mikrotubulus, Mikrofilamen, Filamen Intermediet):** Memberi bentuk sel, jalur transport vesikel, dan berperan dalam sitokinesis maupun pergerakan sel."
   ]
  },
  {
   "t": "h",
   "x": "Pembelahan Sel (Mitosis & Meiosis) dan Anatomi Kromosom"
  },
  {
   "t": "img",
   "src": "/assets/ibd/kromosom-bagian.png",
   "alt": "Struktur Bagian Kromosom",
   "cap": "Kromatid saudara, sentromer (kinetokor), lengan pendek (p), dan lengan panjang (q)"
  },
  {
   "t": "ul",
   "items": [
    "**Bagian Kromosom:** **Kromatid** (dua salinan identik DNA pasca-fase S), **Sentromer** (daerah konstriksi tempat menempel benang spindel melalui kinetokor), **Lengan p (*petit*)** = lengan pendek, dan **Lengan q** = lengan panjang.",
    "**Klasifikasi Kromosom Berdasarkan Letak Sentromer:**",
    "– **Metasentrik:** sentromer tepat di tengah (lengan p = q, berbentuk huruf V saat anafase).",
    "– **Submetasentrik:** sentromer agak bergeser dari tengah (lengan p sedikit lebih pendek dari q, berbentuk L).",
    "– **Akrosentrik:** sentromer dekat salah satu ujung (lengan p sangat pendek, q panjang, berbentuk J).",
    "– **Telosentrik:** sentromer di ujung kromosom (hanya memiliki satu lengan; tidak dijumpai normal pada manusia).",
    "**Kariotipe Normal Manusia (46 kromosom / 23 pasang):** **44 autosom (22 pasang)** + **2 gonosom/kromosom seks (XX pada perempuan, XY pada laki-laki)**."
   ]
  },
  {
   "t": "table",
   "head": [
    "Pembeda",
    "Mitosis",
    "Meiosis"
   ],
   "rows": [
    [
     "Lokasi",
     "Sel somatik tubuh",
     "Sel germinal (gonad: testis & ovarium)"
    ],
    [
     "Jumlah pembelahan",
     "1 kali (Profase–Metafase–Anafase–Telofase)",
     "2 kali berurutan (Meiosis I reduksional & Meiosis II ekuasional)"
    ],
    [
     "Hasil sel anak",
     "2 sel anak **diploid (2n = 46)** identik genetik",
     "4 sel anak **haploid (n = 23)** unik (ada pindah silang di Profase I)"
    ],
    [
     "Tujuan biologis",
     "Pertumbuhan, regenerasi & perbaikan jaringan",
     "Pembentukan gamet (spermatozoa & ovum) serta variasi genetik"
    ]
   ]
  },
  {
   "t": "h",
   "x": "Konsep Genetika: Hukum Mendel, Non-Mendel (Morgan) & Kelainan Klinis"
  },
  {
   "t": "ol",
   "items": [
    "**Hukum Mendel I (*Segregasi*):** Pasangan alel berpisah secara bebas selama pembentukan gamet (monohibrid Aa × Aa menghasilkan rasio fenotip **3:1**, genotip **1:2:1**).",
    "**Hukum Mendel II (*Asortasi Bebas*):** Alel dari lokus berbeda mengelompok secara independen jika terletak pada kromosom berbeda (dihibrid AaBb × AaBb menghasilkan rasio fenotip klasik **9:3:3:1**).",
    "**Penyimpangan Non-Mendel (Konsep Thomas Hunt Morgan):**",
    "– **Pautan Gen (*Gene Linkage*):** Gen-gen pada satu kromosom yang sama cenderung diwariskan bersama-sama.",
    "– **Pindah Silang (*Crossing Over*):** Pertukaran segmen kromatid non-saudara selama Profase I Meiosis, membentuk kombinasi rekombinan baru.",
    "– **Gagal Berpisah (*Nondisjunction*):** Kegagalan kromosom homolog (Meiosis I) atau kromatid saudara (Meiosis II, sering disorot saat anafase II) untuk berpisah sehingga menghasilkan gamet aneuploid (trisomi/monosomi, contoh Sindrom Down trisomi 21 atau Turner 45,X).",
    "**Aplikasi Kasus Kelainan Genetik LKP:**",
    "– **Albinisme (Autosomal Resesif `aa`):** Persilangan dua orang tua *carrier* (`Aa` × `Aa`) memiliki peluang **25%** anak normal homozigot (`AA`), **50%** *carrier* (`Aa`), dan **25%** albino (`aa`) akibat defisiensi enzim tirosinase pembentuk melanin.",
    "– **Fibrosis Sistik (*Cystic Fibrosis*, Autosomal Resesif `cc`):** Mutasi gen **CFTR** mengganggu kanal transpor ion klorida (**Cl⁻**) pada membran sel epitel saluran napas, pankreas, dan kelenjar keringat sehingga mukus menjadi kental dan lengket. Peluang dua *carrier* (`Cc` × `Cc`) melahirkan anak sakit adalah **25%**.",
    "– **Hemofilia A/B (Terpaut Kromosom X Resesif):** Apabila ibu *carrier* (`XᴴXʰ`) menikah dengan ayah penderita hemofilia (`XʰY`), kombinasi genotip anaknya adalah: `XᴴXʰ` (perempuan *carrier* 25%), `XʰXʰ` (perempuan hemofilia 25%), `XᴴY` (laki-laki normal 25%), dan `XʰY` (laki-laki hemofilia 25%)."
   ]
  },
  {
   "t": "h",
   "x": "LKP Praktikum 1 (Checklist Tugas)"
  },
  {
   "t": "ol",
   "items": [
    "Lengkapi identifikasi nama serta fungsi ke-10 organel pada diagram sel eukariotik.",
    "Gambar ulang struktur kromosom beserta perbedaan tipe sentromer (metasentrik–telosentrik).",
    "Selesaikan perhitungan persilangan probabilitas keluarga untuk kasus **albinisme**, **fibrosis sistik**, dan **hemofilia terpaut-X**."
   ]
  }
 ]
};
