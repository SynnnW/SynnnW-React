// src/data/quiziz/ikm/materi/bab-tm8-gizi-masyarakat.js
export default {
  id: 'tm8-gizi-masyarakat',
  title: 'Gizi Masyarakat, Triple Burden, 1000 HPK, H.L. Blum & GERMAS',
  sumber: 'TM 8 IKM — Dahlia Indah Amareta, S.KM., M.Kes (Prodi Gizi Klinik Polije)',
  blocks: [
    { t: 'p', x: '*Sumber: Slide Kuliah TM 8 Gizi Masyarakat, 1000 HPK, Paradigma Sehat & GERMAS — Dahlia Indah Amareta, S.KM., M.Kes.*' },
    { t: 'h', x: '7 Pilar IKM, Gizi Klinik vs Masyarakat & Triple Burden' },
    { t: 'p', x: 'Gizi Klinik berfokus pada terapi diet individu sakit di faskes, sedangkan **Gizi Masyarakat** menyasar pencegahan dan peningkatan status gizi tingkat populasi pada **5 kelompok rentan** (bayi/balita, ibu hamil, ibu menyusui, remaja putri, dan lansia). Dari **WNPG 1993 hingga GNR 2020**, Indonesia menghadapi **Triple Burden of Malnutrition**: **Undernutrition** (stunting/wasting/underweight), **Hidden Hunger** (defisiensi mikronutrien/anemia), dan **Overnutrition** (obesitas) dengan akar bersama berupa **low nutrient density**.' },
    { t: 'h', x: 'KEP (Kwashiorkor vs Marasmus), Bagan UNICEF & Stunting' },
    {
      t: 'table',
      head: ['Aspek', 'Kwashiorkor', 'Marasmus'],
      rows: [
        ['**Defisiensi Utama**', 'Kekurangan **protein** dominan', 'Kekurangan **energi** kronis'],
        ['**Tanda Klinis Khas**', '**Edema pitting kaki**, *moon face*, rambut merah kusam mudah dicabut', '**Tanpa edema**, *old man’s face*, perut cekung, iga gambang menonjol, *baggy pants*'],
      ],
    },
    { t: 'p', x: '**Bagan Penyebab Malnutrisi UNICEF**: *Penyebab Langsung* (asupan makanan tidak adekuat & penyakit infeksi) ← *Penyebab Tidak Langsung* (ketahanan pangan keluarga, pola asuh, akses sanitasi/air bersih & yankes) ← *Masalah Pokok* (kemiskinan, pendidikan, lapangan kerja) ← *Akar Masalah* (krisis politik, ekonomi, sosial).' },
    { t: 'p', x: '**Stunting (TB/U < -2 SD)** membentuk sindrom lintas siklus hidup (**Prendergast & Humphrey 2014**) dan **dapat terjadi pula pada keluarga mampu**. Tren nasional: **37,6% (2013) → 21,6% (2022) → 19,8% (2024–2025)** menuju target **14,2% (2029)**, dengan kontribusi **Intervensi Spesifik (~30%, sektor kesehatan)** dan **Intervensi Sensitif (~70%, lintas sektor)**.' },
    { t: 'h', x: '1000 HPK, Anemia (MUDAH) & Obesitas SKI 2023' },
    {
      t: 'ul',
      items: [
        '**1000 HPK (280 + 180 + 540 hari)**: 280 hr hamil (**ANC ≥6×, ≥2× USG**, PMT ibu hamil KEK) + 180 hr usia 0–6 bln (ASI eksklusif) + 540 hr usia 6–24 bln (MP-ASI tinggi protein hewani + imunisasi PCV/Rotavirus + pantau *weight faltering*).',
        '**Transisi Tekstur MP-ASI**: usia **6–8 bln** lumat/halus → **8–12 bln** lembek/semi padat → **12–24 bln** makanan padat keluarga.',
        '**Anemia & Cut-off Hb**: menyumbang ~20% kematian ibu (bumil 37,1% → 48,9%). Cut-off Hb: **Balita & Bumil <11 g/dL**, **Anak & WUS <12 g/dL**, **Laki-laki Dewasa <13 g/dL**.',
        '**Akronim MUDAH Konsumsi TTD**: **M**inum TTD teratur, **U**payakan dengan air putih/jeruk, **D**ampingi Vitamin C, **A**supan makanan kaya Fe, **H**indari teh, kopi, dan susu saat minum TTD.',
        '**Obesitas SKI 2023**: 19,7% (5–12 th), 16% (13–15 th); dewasa tertinggi **PNS/TNI/Polri/BUMN (32%)** vs terendah **pelajar (12,9%)**. **4 Prinsip**: pola makan, aktivitas fisik, emosi/stres, tidur. **4 Kebijakan**: kendali UPF, batasi gawai, GERMAS, cukai/pajak SSB.',
      ],
    },
    { t: 'h', x: 'Teori H.L. Blum (1974), 7 GERMAS, 10 PHBS Sekolah & AKSI Bergizi' },
    { t: 'p', x: 'Menurut **H.L. Blum (1974)**, 4 determinan derajat kesehatan berurutan dari pengaruh terbesar adalah: **Lingkungan**, **Perilaku**, **Pelayanan Kesehatan**, dan **Genetik/Keturunan**. Sejalan dengan **Paradigma Sehat** (4 upaya: promotif, preventif, kuratif, rehabilitatif), Kemenkes (2017) menggerakkan **7 Langkah GERMAS** (aktivitas fisik, makan buah-sayur, tidak merokok, tidak alkohol, cek kesehatan rutin, bersih lingkungan, gunakan jamban), **10 PHBS Sekolah** (CTPS, jajanan sehat, PSN, timbang BB/TB, olahraga, bebas rokok, dll.), serta **4 Pilar AKSI Bergizi** (1 hari/minggu: *senam bersama, sarapan bergizi, edukasi gizi, dan minum TTD serentak bagi remaja putri*).' },
    {
      t: 'quiz',
      id: 'ikm-m8-q1',
      q: 'Berapa proporsi kontribusi Intervensi Spesifik vs Intervensi Sensitif dalam percepatan penurunan stunting serta target nasional 2029?',
      opts: [
        'Spesifik 70% · Sensitif 30% · Target 21,6%',
        'Spesifik 30% · Sensitif 70% · Target 14,2%',
        'Spesifik 50% · Sensitif 50% · Target 19,8%',
        'Spesifik 80% · Sensitif 20% · Target 10,0%',
        'Spesifik 10% · Sensitif 90% · Target 37,6%',
      ],
      ans: 1,
      exp: 'Intervensi Spesifik sektor kesehatan menyumbang ~30%, Intervensi Sensitif lintas sektor menyumbang ~70%, dengan target prevalensi stunting nasional 14,2% pada 2029.',
    },
  ],
};
