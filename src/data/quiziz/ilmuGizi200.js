// src/data/quiziz/ilmuGizi200.js
// Bank 200 Soal Ilmu Gizi khusus Prodi Gizi Klinik (akses kode 200408).
// Mengadaptasi data asli `soalIlmuGizi` (200 soal, 5 materi) ke format QuizEngine
// sekaligus menyertakan pemetaan ilustrasi SVG vektor interaktif (sorotan kuning #facc15)
// pada 80 soal representatif di seluruh 5 topik materi.

import { soalIlmuGizi } from './ilmuGiziRaw.js';

export const ILMU_GIZI_SECTIONS = [
  {
    id: 'air_mineral',
    title: 'Air dan Mineral Mikro',
    materiName: 'Air dan mineral mikro',
    range: [1, 40],
    icon: '💧',
    desc: 'Kompartemen cairan (TBW, ICF, ECF), osmoregulasi ADH & RAAS, bioavailabilitas besi/seng/iodium/selenium/fluor, dan ADIME.',
  },
  {
    id: 'tkpi_dbmp',
    title: 'TKPI, DKBM, dan DBMP',
    materiName: 'TKPI, DKBM, dan DBMP',
    range: [41, 80],
    icon: '⚖️',
    desc: 'Perhitungan Bagian Dapat Dimakan (%BDD), rumus zat gizi porsi per 100g TKPI/DKBM, serta 8 golongan Daftar Bahan Makanan Penukar (DBMP).',
  },
  {
    id: 'pgs',
    title: 'Pedoman Umum Gizi Seimbang',
    materiName: 'Pedoman Umum Gizi Seimbang',
    range: [81, 120],
    icon: '🥗',
    desc: '4 Pilar Gizi Seimbang, 10 Pesan PGS, Tumpeng Gizi Seimbang, visual Isi Piringku, pembatasan G4-G1-L5, serta ASI/MPASI.',
  },
  {
    id: 'label_ing',
    title: 'Informasi Nilai Gizi pada Label Pangan',
    materiName: 'Informasi nilai gizi pada label pangan',
    range: [121, 160],
    icon: '🏷️',
    desc: 'Anatomi label pangan olahan, perhitungan takaran saji & jumlah sajian, kontribusi %AKG, natrium tersembunyi, klaim gizi, dan PerBPOM 10/2026.',
  },
  {
    id: 'malnutrisi',
    title: 'Akibat Kekurangan & Kelebihan Zat Gizi',
    materiName: 'Akibat kekurangan dan kelebihan zat gizi',
    range: [161, 200],
    icon: '🩺',
    desc: 'Triple burden of malnutrition, stunting/wasting/underweight, marasmus vs kwashiorkor, defisiensi & toksisitas vitamin-mineral, serta obesitas.',
  },
];

const SECTION_BY_MATERI = new Map(
  ILMU_GIZI_SECTIONS.map((s) => [s.materiName.toLowerCase(), s])
);

/**
 * Peta 80 soal representatif yang dilengkapi ilustrasi SVG khusus Ilmu Gizi.
 * Bagian/konsep yang ditanyakan disorot kuning (#facc15).
 */
export const ILMU_GIZI_VISUAL_MAP = {
  // ── 1. Air & Kompartemen Cairan Tubuh (tbw_compartments) ──
  1:  { diagram: 'tbw_compartments', part: 'thermo', label: 'Evaporasi keringat melepaskan panas tubuh untuk menjaga homeostasis suhu' },
  4:  { diagram: 'tbw_compartments', part: 'tbw',    label: 'Total Body Water (TBW) dewasa ≈ 60% BB (70 kg → 42 liter)' },
  5:  { diagram: 'tbw_compartments', part: 'icf',    label: 'Cairan Intraseluler (ICF) ≈ 2/3 TBW (28 liter dari 42 liter)' },
  6:  { diagram: 'tbw_compartments', part: 'ecf',    label: 'Cairan Ekstraseluler (ECF) ≈ 1/3 TBW: plasma, cairan interstisial & transeluler' },
  7:  { diagram: 'tbw_compartments', part: 'intake', label: 'Total cairan masuk: air minuman + air dalam makanan + air metabolik oksidasi' },
  9:  { diagram: 'tbw_compartments', part: 'adh_raa', label: 'Osmoreseptor hipotalamus mendeteksi kenaikan osmolalitas → memicu rasa haus' },
  10: { diagram: 'tbw_compartments', part: 'adh_raa', label: 'Hormon ADH (vasopresin) meningkatkan reabsorpsi air di duktus kolektivus ginjal' },
  11: { diagram: 'tbw_compartments', part: 'adh_raa', label: 'Sistem Renin–Angiotensin–Aldosteron (RAAS) mempertahankan natrium & volume cairan' },
  12: { diagram: 'tbw_compartments', part: 'tbw',    label: 'Estimasi kebutuhan cairan dewasa sehat: 30–35 mL/kgBB/hari (60 kg × 30 = 1.800 mL)' },
  14: { diagram: 'tbw_compartments', part: 'status', label: 'Tanda klinis dehidrasi: rasa haus meningkat, oliguria, dan urine tampak pekat' },
  15: { diagram: 'tbw_compartments', part: 'status', label: 'Overload cairan: akumulasi cairan interstisial (edema) pada gangguan ginjal/jantung' },

  // ── 2. Mineral Mikro, Bioavailabilitas & ADIME (trace_minerals) ──
  19: { diagram: 'trace_minerals', part: 'fe',        label: 'Zat Besi (Fe): inti cincin heme pada hemoglobin eritrosit & mioglobin otot' },
  20: { diagram: 'trace_minerals', part: 'fe',        label: 'Besi heme (pangan hewani) diserap lebih efisien dibanding besi nonheme (nabati)' },
  21: { diagram: 'trace_minerals', part: 'fe',        label: 'Enhancer absorpsi: Vitamin C mereduksi besi nonheme sehingga lebih mudah diserap' },
  22: { diagram: 'trace_minerals', part: 'fe',        label: 'Inhibitor absorpsi: Polifenol/tanin teh mengikat besi nonheme di lumen usus' },
  23: { diagram: 'trace_minerals', part: 'zn_cu',     label: 'Seng (Zn): kofaktor enzim untuk sintesis protein, pertumbuhan, imunitas & luka' },
  24: { diagram: 'trace_minerals', part: 'zn_cu',     label: 'Interaksi Zn–Cu: suplemen seng dosis tinggi menghambat absorpsi tembaga (Cu)' },
  25: { diagram: 'trace_minerals', part: 'iodine',    label: 'Iodium (I): komponen esensial sintesis hormon tiroid T3 (triiodotironin) & T4 (tiroksin)' },
  27: { diagram: 'trace_minerals', part: 'iodine',    label: 'Selenium (Se): kofaktor selenoprotein & enzim konversi hormon tiroid' },
  30: { diagram: 'trace_minerals', part: 'fluor',     label: 'Fluor (F): memperkuat kristal hidroksiapatit enamel gigi (kelebihan → fluorosis)' },
  33: { diagram: 'trace_minerals', part: 'akg_table', label: 'Acuan Besi Dewasa (19–50 th): Perempuan 18 mg/hari vs Laki-laki 8 mg/hari' },
  34: { diagram: 'trace_minerals', part: 'akg_table', label: 'Acuan Seng Dewasa (19–50 th): Laki-laki 11 mg/hari vs Perempuan 8 mg/hari' },
  37: { diagram: 'trace_minerals', part: 'adime',     label: 'Tahap Assessment (A) pada ADIME: pengumpulan recall, antropometri, fisik & lab' },
  39: { diagram: 'trace_minerals', part: 'adime',     label: 'Tahap Intervention (I) pada ADIME: edukasi gizi, modifikasi diet & pengaturan cairan' },

  // ── 3. Perhitungan TKPI/DKBM & BDD (tkpi_bdd) ──
  41: { diagram: 'tkpi_bdd', part: 'tkpi_vs_dbmp',  label: 'TKPI/DKBM digunakan untuk menghitung nilai energi & zat gizi per 100 g BDD' },
  44: { diagram: 'tkpi_bdd', part: 'porsi_formula', label: 'Standar tabel TKPI/DKBM: kkal dan zat gizi per 100 gram Bagian Dapat Dimakan (BDD)' },
  45: { diagram: 'tkpi_bdd', part: 'porsi_formula', label: 'Zat Gizi Porsi = (Berat BDD / 100) × Nilai TKPI → (150/100) × 175 = 262,5 kkal' },
  47: { diagram: 'tkpi_bdd', part: 'bdd_formula',   label: 'Berat BDD = Berat Kotor × (%BDD / 100) → 200 g × (65/100) = 130 g' },
  48: { diagram: 'tkpi_bdd', part: 'bdd_formula',   label: 'Berat Kotor 400 g dengan BDD 75% menghasilkan 300 g bagian yang dapat dimakan' },
  50: { diagram: 'tkpi_bdd', part: 'porsi_formula', label: 'Penyesuaian porsi 175 g: kalikan nilai per 100 g dengan faktor 175/100' },
  53: { diagram: 'tkpi_bdd', part: 'bdd_formula',   label: 'Menggunakan berat kotor tanpa koreksi %BDD menyebabkan estimasi zat gizi terlalu tinggi' },
  78: { diagram: 'tkpi_bdd', part: 'workflow',      label: 'Alur Analisis Konsumsi: UKUR (URT→g) → SESUAIKAN (BDD) → HITUNG (TKPI) → RANCANG (DBMP)' },

  // ── 4. Daftar Bahan Makanan Penukar / 8 Golongan DBMP (dbmp_golongan) ──
  42: { diagram: 'dbmp_golongan', part: 'gol1_sp', label: 'DBMP digunakan untuk menyusun menu & menukar porsi bahan pangan dalam golongan setara' },
  55: { diagram: 'dbmp_golongan', part: 'gol1_sp', label: 'Golongan I DBMP: Sumber Karbohidrat / Makanan Pokok (~175 kkal, 4g P, 40g KH per SP)' },
  56: { diagram: 'dbmp_golongan', part: 'gol2_3',  label: 'Golongan II DBMP: Sumber Protein Hewani (ikan, telur, daging, ayam)' },
  57: { diagram: 'dbmp_golongan', part: 'gol2_3',  label: 'Golongan III DBMP: Sumber Protein Nabati (tempe, tahu, kacang-kacangan)' },
  58: { diagram: 'dbmp_golongan', part: 'gol4_5',  label: 'Golongan IV DBMP: Sayuran (bayam, wortel, buncis — sumber serat & mikronutrien)' },
  59: { diagram: 'dbmp_golongan', part: 'gol4_5',  label: 'Golongan V DBMP: Buah-buahan (pepaya, mangga, pisang — perhatikan BDD & porsi)' },
  60: { diagram: 'dbmp_golongan', part: 'gol6_8',  label: 'Golongan VI DBMP: Susu cair & susu bubuk (perhatikan kategori lemak)' },
  61: { diagram: 'dbmp_golongan', part: 'gol6_8',  label: 'Golongan VII DBMP: Minyak & Lemak (kelompok pangan padat energi)' },
  63: { diagram: 'dbmp_golongan', part: 'gol1_sp', label: '1 Satuan Penukar (SP) Nasi Putih Matang = 100 gram (URT ± 3/4 gelas)' },
  64: { diagram: 'dbmp_golongan', part: 'gol1_sp', label: '1 Satuan Penukar (SP) Kentang = 200 gram (URT ± 2 buah sedang)' },
  65: { diagram: 'dbmp_golongan', part: 'gol1_sp', label: '1 Satuan Penukar (SP) Roti Putih = 80 gram (URT ± 4 iris)' },
  66: { diagram: 'dbmp_golongan', part: 'gol1_sp', label: '1 Satuan Penukar (SP) Singkong = 100 gram (URT ± 1 potong sedang)' },
  68: { diagram: 'dbmp_golongan', part: 'gol1_sp', label: '2 SP Kentang = 2 × 200 g = 400 g (setara 2 SP nasi ≈ 350 kkal)' },
  70: { diagram: 'dbmp_golongan', part: 'gol2_3',  label: 'Pertukaran Golongan II membedakan lauk hewani rendah, sedang, dan tinggi lemak' },

  // ── 5. Tumpeng Gizi Seimbang, 4 Pilar & G4-G1-L5 (tumpeng_pgs) ──
  83:  { diagram: 'tumpeng_pgs', part: 'pilar4',  label: 'Paradigma PGS: menekankan keragaman, porsi individual, dan 4 pilar perilaku sehat' },
  85:  { diagram: 'tumpeng_pgs', part: 'pilar4',  label: '4 Pilar Gizi Seimbang: Anekaragam Pangan, Hidup Bersih, Aktivitas Fisik & Pantau BB' },
  87:  { diagram: 'tumpeng_pgs', part: 'pilar4',  label: 'Pilar 2 (Hidup Bersih): cuci tangan dengan sabun & air mengalir sebelum makan' },
  90:  { diagram: 'tumpeng_pgs', part: 'pilar4',  label: 'Pilar 3 (Aktivitas Fisik): rekomendasi WHO dewasa 150–300 menit/minggu intensitas sedang' },
  101: { diagram: 'tumpeng_pgs', part: 'tumpeng', label: 'Tumpeng Gizi Seimbang (TGS): panduan proporsi kelompok pangan harian dari dasar ke puncak' },
  102: { diagram: 'tumpeng_pgs', part: 'tumpeng', label: 'Lapisan Dasar Tumpeng Gizi Seimbang: sumber karbohidrat / makanan pokok beragam' },
  108: { diagram: 'tumpeng_pgs', part: 'ggl',     label: 'Anjuran G4-G1-L5 — Gula (G4): maksimal 4 sendok makan (50 gram) per orang/hari' },
  109: { diagram: 'tumpeng_pgs', part: 'ggl',     label: 'Anjuran G4-G1-L5 — Garam (G1): maksimal 1 sendok teh (5 g garam ≈ 2.000 mg natrium)' },
  110: { diagram: 'tumpeng_pgs', part: 'ggl',     label: 'Anjuran G4-G1-L5 — Lemak (L5): maksimal 5 sendok makan (67 gram minyak/lemak)' },

  // ── 6. Isi Piringku & Gizi 1000 HPK (isi_piringku) ──
  103: { diagram: 'isi_piringku', part: 'plate_halves', label: 'Isi Piringku: ½ piring Sayur & Buah + ½ piring Makanan Pokok & Lauk-Pauk' },
  104: { diagram: 'isi_piringku', part: 'sayur_buah',   label: 'Setengah Piring Sayur & Buah: porsi Sayuran (2/3) lebih besar daripada Buah (1/3)' },
  106: { diagram: 'isi_piringku', part: 'pokok_lauk',   label: 'Setengah Piring Pokok & Lauk: Makanan Pokok (2/3) didampingi Lauk Hewani & Nabati (1/3)' },
  115: { diagram: 'isi_piringku', part: 'asi_mpasi',    label: 'Bayi 0–6 Bulan: ASI Eksklusif penuh tanpa tambahan makanan/minuman lain' },
  116: { diagram: 'isi_piringku', part: 'asi_mpasi',    label: 'Bayi Usia 6 Bulan: mulai pemberian MPASI adekuat & responsif pendamping ASI' },
  118: { diagram: 'isi_piringku', part: 'sayur_buah',   label: 'Evaluasi Menu Isi Piringku: lengkapi setengah piring dengan sayur-buah & batasi GGL' },

  // ── 7. Anatomi Label Pangan & Tabel Informasi Nilai Gizi / ING (label_ing) ──
  122: { diagram: 'label_ing', part: 'ing_table',    label: 'Tabel Informasi Nilai Gizi (ING): menampilkan kandungan zat gizi per takaran saji' },
  124: { diagram: 'label_ing', part: 'komposisi',    label: 'Komposisi & Alergen: daftar bahan baku yang digunakan pada produk pangan olahan' },
  131: { diagram: 'label_ing', part: 'takaran_saji', label: 'Takaran Saji: acuan berat/volume satu porsi yang menjadi dasar seluruh angka ING' },
  133: { diagram: 'label_ing', part: 'takaran_saji', label: 'Faktor Pengali Sajian = Jumlah Dikonsumsi (45 g) ÷ Takaran Saji (30 g) = 1,5 sajian' },
  134: { diagram: 'label_ing', part: 'energi_gula',  label: 'Energi Dikonsumsi = Energi per Sajian (120 kkal) × 1,5 sajian = 180 kkal' },
  138: { diagram: 'label_ing', part: 'energi_gula',  label: 'Kemasan 400 mL (2 sajian @ 200 mL): 2 × 90 kkal = 180 kkal & 2 × 12 g = 24 g gula' },
  140: { diagram: 'label_ing', part: 'natrium',      label: 'Baris Natrium (mg) pada ING: parameter utama saat menilai produk gurih/instan/olahan' },
  143: { diagram: 'label_ing', part: 'persen_akg',   label: 'Kolom %AKG: persentase kontribusi zat gizi per sajian terhadap acuan label populasi' },
  145: { diagram: 'label_ing', part: 'persen_akg',   label: 'Perhitungan %AKG = (300 mg ÷ 2.000 mg) × 100% = 15% dari nilai acuan' },
  150: { diagram: 'label_ing', part: 'klaim_bpom',   label: 'Klaim Gizi ("Tinggi Protein" / "Sumber Serat") wajib diverifikasi dengan tabel ING & PerBPOM 10/2026' },

  // ── 8. Triple Burden of Malnutrition, Antropometri & KEP Berat (triple_burden) ──
  163: { diagram: 'triple_burden', part: 'triple',       label: 'Triple Burden of Malnutrition: Kurang Gizi, Defisiensi Mikronutrien (Hidden Hunger) & Gizi Lebih' },
  165: { diagram: 'triple_burden', part: 'stunting',     label: 'Stunting (TB/U atau PB/U rendah): kegagalan pertumbuhan linear akibat kekurangan gizi kronis' },
  166: { diagram: 'triple_burden', part: 'wasting',      label: 'Wasting (BB/TB atau BB/PB rendah): defisit berat badan akut terhadap tinggi/panjang badan' },
  167: { diagram: 'triple_burden', part: 'underweight',  label: 'Underweight (BB/U rendah): berat badan rendah dibandingkan standar umur anak' },
  185: { diagram: 'triple_burden', part: 'marasmus',     label: 'Marasmus: wasting ekstrem dengan hilangnya lemak subkutan & atrofi massa otot tanpa edema' },
  186: { diagram: 'triple_burden', part: 'kwashiorkor',  label: 'Kwashiorkor: malnutrisi akut berat dengan edema pitting bilateral yang menyamarkan BB aktual' },
  199: { diagram: 'triple_burden', part: 'overnutrition', label: 'Obesitas Kronis: meningkatkan risiko Diabetes Melitus Tipe 2, hipertensi & penyakit kardiovaskular' },

  // ── 9. Defisiensi & Toksisitas Vitamin-Mineral Klinis (mikro_defisiensi) ──
  174: { diagram: 'mikro_defisiensi', part: 'vit_a',         label: 'Defisiensi Vitamin A Awal: gangguan adaptasi gelap retina → rabun senja (nyctalopia)' },
  175: { diagram: 'mikro_defisiensi', part: 'vit_a',         label: 'Defisiensi Vitamin A Berat: xerophthalmia, bercak Bitot, dan ulserasi/kerusakan kornea' },
  176: { diagram: 'mikro_defisiensi', part: 'vit_d_ca',      label: 'Defisiensi Vitamin D & Kalsium: Rakitis pada masa pertumbuhan anak & Osteomalasia pada dewasa' },
  179: { diagram: 'mikro_defisiensi', part: 'vit_c',         label: 'Defisiensi Vitamin C (Skorbut): gangguan sintesis kolagen → perdarahan gusi, petekie & luka lambat sembuh' },
  180: { diagram: 'mikro_defisiensi', part: 'vit_b12_folat', label: 'Defisiensi Vitamin B12: anemia megaloblastik disertai gangguan neurologis (parestesia/kesemutan)' },
  182: { diagram: 'mikro_defisiensi', part: 'vit_b12_folat', label: 'Defisiensi Folat Perikonsepsi/Awal Kehamilan: risiko Neural Tube Defect (cacat tabung saraf janin)' },
  183: { diagram: 'mikro_defisiensi', part: 'iodium_zn',     label: 'Defisiensi Iodium Kronis: hiperplasia tiroid kompensatorik (gondok/goiter) & hipotiroidisme' },
  189: { diagram: 'mikro_defisiensi', part: 'fe_stage',      label: 'Tahap Deplesi Besi: cadangan ferritin serum turun lebih dulu sebelum kadar Hb ikut turun' },
  191: { diagram: 'mikro_defisiensi', part: 'vit_b1_b3',     label: 'Defisiensi Vitamin B1 (Tiamin): Beri-beri (kardiovaskular/saraf) & ensefalopati Wernicke' },
  192: { diagram: 'mikro_defisiensi', part: 'vit_b1_b3',     label: 'Defisiensi Vitamin B3 (Niasin) — Pellagra (3D): Dermatitis, Diare, dan Demensia' },
  200: { diagram: 'mikro_defisiensi', part: 'fe_stage',      label: 'Tata Laksana Anemia Defisiensi Besi: tingkatkan besi heme/nonheme + Vitamin C & beri jeda minum teh' },
};

const KEY_TO_INDEX = { A: 0, B: 1, C: 2, D: 3, E: 4 };
const KEYS = ['A', 'B', 'C', 'D', 'E'];

export const ILMU_GIZI_200_QUESTIONS = soalIlmuGizi.map((item) => {
  const sec = SECTION_BY_MATERI.get(String(item.materi || '').trim().toLowerCase()) || ILMU_GIZI_SECTIONS[0];
  const options = KEYS.map((k) => item.opsi?.[k] ?? '');
  const answerKey = String(item.jawaban || 'A').trim().toUpperCase();
  const correct = KEY_TO_INDEX[answerKey] ?? 0;
  const visual = ILMU_GIZI_VISUAL_MAP[item.id] || null;

  return {
    id: item.id,
    section: sec.id,
    sectionTitle: sec.title,
    materi: item.materi,
    text: item.pertanyaan,
    options,
    correct,
    answerKey,
    answerText: options[correct] || '',
    explanation: `PEMBAHASAN:\n${item.pembahasan}`,
    visual,
  };
});

export function summarizeIlmuGiziVisuals(questions = ILMU_GIZI_200_QUESTIONS) {
  let total = 0;
  let withDiagram = 0;
  for (const q of questions) {
    total += 1;
    if (q?.visual) withDiagram += 1;
  }
  return {
    total,
    withDiagram,
    conceptualOnly: total - withDiagram,
  };
}

export { soalIlmuGizi };
export default ILMU_GIZI_200_QUESTIONS;
