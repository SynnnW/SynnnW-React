// src/components/quiz/IlmuGiziVisual.jsx
// Ilustrasi SVG vektor khusus Ilmu Gizi (Prodi Gizi Klinik · 200 Soal).
// Menyediakan 9 diagram klinis & gizi beresolusi vektor dengan sorotan kuning terang (#facc15)
// pada bagian/konsep yang sedang ditanyakan pada soal:
//   1. tbw_compartments — Kompartemen Cairan Tubuh (TBW, ICF 2/3, ECF 1/3), Keseimbangan & ADH/RAAS
//   2. trace_minerals   — Peta Mineral Mikro (Fe, Zn/Cu, I/Se, Fluor), Bioavailabilitas & ADIME
//   3. tkpi_bdd         — Rumus Konversi %BDD, Zat Gizi Porsi TKPI/DKBM & Alur Analisis Konsumsi
//   4. dbmp_golongan    — 8 Golongan DBMP & Kesetaraan 1 Satuan Penukar (SP)
//   5. tumpeng_pgs      — Tumpeng Gizi Seimbang, 4 Pilar PGS & Batas G4-G1-L5
//   6. isi_piringku     — Panduan Visual Isi Piringku Sekali Makan & Gizi 1000 HPK (ASI/MPASI)
//   7. label_ing        — Anatomi Kemasan & Tabel Informasi Nilai Gizi (ING) + PerBPOM 10/2026
//   8. triple_burden    — Triple Burden of Malnutrition, Antropometri (Stunting/Wasting) & Marasmus vs Kwashiorkor
//   9. mikro_defisiensi — Peta Klinis Defisiensi & Toksisitas Vitamin-Mineral
import { useState } from 'react';
import VisualZoomModal from './VisualZoomModal';
import '../../styles/quizUas.css';

const Y = '#facc15';
const Y_SOFT = 'rgba(250, 204, 21, 0.24)';
const Y_STROKE = '#eab308';
const BASE_FILL = 'rgba(148, 163, 184, 0.14)';
const BASE_STROKE = '#64748b';
const TEXT_LIGHT = '#e2e8f0';
const TEXT_MUTED = '#94a3b8';
const DARK_TEXT = '#0f172a';

function boxStyle(active, accentFill = 'rgba(56, 189, 248, 0.14)', accentStroke = '#475569') {
  return {
    fill: active ? Y_SOFT : accentFill,
    stroke: active ? Y : accentStroke,
    strokeWidth: active ? 2.6 : 1.4,
  };
}

function GlowDefs() {
  return (
    <defs>
      <filter id="gizi-glow" x="-25%" y="-25%" width="150%" height="150%">
        <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#facc15" floodOpacity="0.65" />
      </filter>
    </defs>
  );
}

function HighlightDot({ x, y }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r="8" fill="rgba(250, 204, 21, 0.28)" />
      <circle cx={x} cy={y} r="4.5" fill={Y} stroke="#ca8a04" strokeWidth="1.5" />
    </g>
  );
}

/* ── 1. Kompartemen Cairan Tubuh & Homeostasis (tbw_compartments) ── */
function TbwCompartmentsSvg({ part }) {
  const isTbw = part === 'tbw';
  const isIcf = part === 'icf';
  const isEcf = part === 'ecf';
  const isIntake = part === 'intake' || part === 'thermo';
  const isAdh = part === 'adh_raa';
  const isStatus = part === 'status';

  return (
    <svg viewBox="0 0 460 230" className="anfis-svg" role="img" aria-label="Diagram kompartemen cairan tubuh dan osmoregulasi">
      <GlowDefs />
      {/* Kolom Kiri: TBW = ICF (2/3) + ECF (1/3) */}
      <rect
        x="14"
        y="16"
        width="206"
        height="198"
        rx="12"
        {...boxStyle(isTbw, 'rgba(15, 23, 42, 0.7)', '#334155')}
      />
      <text x="26" y="36" fontSize="11" fontWeight="700" fill={isTbw ? Y : TEXT_LIGHT}>
        TOTAL BODY WATER (50–60% BB)
      </text>
      <text x="26" y="51" fontSize="9.5" fill={TEXT_MUTED}>
        Contoh BB 70 kg → TBW ≈ 42 L (30–35 mL/kg/hr)
      </text>

      {/* Blok ICF 2/3 */}
      <rect
        x="26"
        y="60"
        width="182"
        height="76"
        rx="9"
        {...boxStyle(isIcf, 'rgba(56, 189, 248, 0.16)', '#0284c7')}
      />
      <text x="38" y="80" fontSize="11" fontWeight="700" fill={isIcf ? Y : '#7dd3fc'}>
        ICF · Cairan Intraseluler (2/3 TBW)
      </text>
      <text x="38" y="97" fontSize="9.5" fill={TEXT_LIGHT}>
        Cairan di dalam sel tubuh (± 28 L dari 42 L)
      </text>
      <text x="38" y="114" fontSize="9" fill={TEXT_MUTED}>
        Kaya K⁺ &amp; fosfat · dipengaruhi massa otot
      </text>
      {isIcf && <HighlightDot x={194} y={76} />}

      {/* Blok ECF 1/3 */}
      <rect
        x="26"
        y="144"
        width="182"
        height="60"
        rx="9"
        {...boxStyle(isEcf, 'rgba(16, 185, 129, 0.15)', '#059669')}
      />
      <text x="38" y="163" fontSize="10.5" fontWeight="700" fill={isEcf ? Y : '#6ee7b7'}>
        ECF · Cairan Ekstraseluler (1/3 TBW)
      </text>
      <text x="38" y="179" fontSize="9.2" fill={TEXT_LIGHT}>
        Plasma + Interstisial + Transeluler (± 14 L)
      </text>
      <text x="38" y="193" fontSize="8.8" fill={TEXT_MUTED}>
        Kaya Na⁺ &amp; Cl⁻ · menjaga volume sirkulasi
      </text>
      {isEcf && <HighlightDot x={194} y={160} />}

      {/* Kolom Kanan Atas: Balance Cairan Masuk vs Keluar */}
      <rect
        x="232"
        y="16"
        width="214"
        height="62"
        rx="10"
        {...boxStyle(isIntake, 'rgba(59, 130, 246, 0.13)', '#475569')}
      />
      <text x="244" y="35" fontSize="10.5" fontWeight="700" fill={isIntake ? Y : TEXT_LIGHT}>
        Keseimbangan Cairan &amp; Termoregulasi
      </text>
      <text x="244" y="51" fontSize="9" fill={TEXT_LIGHT}>
        Masuk: Minuman + Air Makanan + Air Metabolik
      </text>
      <text x="244" y="66" fontSize="9" fill={TEXT_MUTED}>
        Keluar: Urine, Keringat (lepas panas), Napas, Feses
      </text>
      {isIntake && <HighlightDot x={432} y={32} />}

      {/* Kolom Kanan Tengah: Regulasi Hormonal (Osmoreseptor, ADH, RAAS) */}
      <rect
        x="232"
        y="86"
        width="214"
        height="62"
        rx="10"
        {...boxStyle(isAdh, 'rgba(168, 85, 247, 0.14)', '#475569')}
      />
      <text x="244" y="105" fontSize="10.5" fontWeight="700" fill={isAdh ? Y : TEXT_LIGHT}>
        Regulasi Osmolalitas &amp; Volume
      </text>
      <text x="244" y="121" fontSize="9" fill={TEXT_LIGHT}>
        • Osmoreseptor → deteksi osmolalitas &amp; picu haus
      </text>
      <text x="244" y="136" fontSize="9" fill={TEXT_LIGHT}>
        • ADH (reabsorpsi air ginjal) &amp; RAAS (atur Na⁺)
      </text>
      {isAdh && <HighlightDot x={432} y={102} />}

      {/* Kolom Kanan Bawah: Gangguan Klinis (Dehidrasi vs Overload) */}
      <rect
        x="232"
        y="156"
        width="214"
        height="58"
        rx="10"
        {...boxStyle(isStatus, 'rgba(244, 63, 94, 0.14)', '#475569')}
      />
      <text x="244" y="175" fontSize="10.5" fontWeight="700" fill={isStatus ? Y : TEXT_LIGHT}>
        Gangguan Klinis Cairan &amp; Natrium
      </text>
      <text x="244" y="191" fontSize="9" fill={TEXT_LIGHT}>
        • Dehidrasi: haus, urine pekat &amp; oliguria
      </text>
      <text x="244" y="205" fontSize="9" fill={TEXT_LIGHT}>
        • Overload: edema · Hipo/Hipernatremia serum
      </text>
      {isStatus && <HighlightDot x={432} y={172} />}
    </svg>
  );
}

/* ── 2. Mineral Mikro, Bioavailabilitas & Siklus ADIME (trace_minerals) ── */
function TraceMineralsSvg({ part }) {
  const isFe = part === 'fe';
  const isZnCu = part === 'zn_cu';
  const isIodine = part === 'iodine';
  const isFluor = part === 'fluor' || part === 'akg_table';
  const isAdime = part === 'adime';

  return (
    <svg viewBox="0 0 460 230" className="anfis-svg" role="img" aria-label="Peta mineral mikro, bioavailabilitas, dan siklus ADIME">
      <GlowDefs />
      {/* Kartu 1: Besi (Fe) Heme vs Nonheme */}
      <rect x="14" y="14" width="212" height="66" rx="10" {...boxStyle(isFe, 'rgba(239, 68, 68, 0.15)', '#475569')} />
      <text x="26" y="33" fontSize="10.5" fontWeight="700" fill={isFe ? Y : '#fca5a5'}>
        Besi (Fe) · Hemoglobin &amp; Mioglobin
      </text>
      <text x="26" y="49" fontSize="9" fill={TEXT_LIGHT}>
        • Heme (hewani) &gt; Nonheme (nabati)
      </text>
      <text x="26" y="64" fontSize="8.8" fill={TEXT_MUTED}>
        (+) Vitamin C tingkatkan serap · (–) Polifenol teh hambat
      </text>
      {isFe && <HighlightDot x={212} y={28} />}

      {/* Kartu 2: Seng (Zn) & Tembaga (Cu) */}
      <rect x="234" y="14" width="212" height="66" rx="10" {...boxStyle(isZnCu, 'rgba(16, 185, 129, 0.15)', '#475569')} />
      <text x="246" y="33" fontSize="10.5" fontWeight="700" fill={isZnCu ? Y : '#6ee7b7'}>
        Seng (Zn) &amp; Tembaga (Cu)
      </text>
      <text x="246" y="49" fontSize="9" fill={TEXT_LIGHT}>
        • Zn: enzim, imunitas, tumbuh &amp; sembuh luka
      </text>
      <text x="246" y="64" fontSize="8.8" fill={TEXT_MUTED}>
        • Suplemen Zn dosis tinggi hambat absorpsi Cu
      </text>
      {isZnCu && <HighlightDot x={432} y={28} />}

      {/* Kartu 3: Iodium (I) & Selenium (Se) */}
      <rect x="14" y="88" width="212" height="64" rx="10" {...boxStyle(isIodine, 'rgba(56, 189, 248, 0.15)', '#475569')} />
      <text x="26" y="107" fontSize="10.5" fontWeight="700" fill={isIodine ? Y : '#7dd3fc'}>
        Iodium (I) &amp; Selenium (Se) · Tiroid
      </text>
      <text x="26" y="123" fontSize="9" fill={TEXT_LIGHT}>
        • Iodium: sintesis T3/T4 (150 µg/hr dewasa)
      </text>
      <text x="26" y="138" fontSize="8.8" fill={TEXT_MUTED}>
        • Se: selenoprotein &amp; tiroid (berlebih → selenosis)
      </text>
      {isIodine && <HighlightDot x={212} y={102} />}

      {/* Kartu 4: Fluor & Tabel Acuan Dewasa 19-50 th */}
      <rect x="234" y="88" width="212" height="64" rx="10" {...boxStyle(isFluor, 'rgba(245, 158, 11, 0.14)', '#475569')} />
      <text x="246" y="107" fontSize="10.5" fontWeight="700" fill={isFluor ? Y : '#fcd34d'}>
        Fluor (F) &amp; Acuan Dewasa (19–50 th)
      </text>
      <text x="246" y="123" fontSize="9" fill={TEXT_LIGHT}>
        • Fluor: ketahanan enamel gigi (lebih → fluorosis)
      </text>
      <text x="246" y="138" fontSize="8.8" fill={TEXT_LIGHT}>
        • Fe: L 8 mg / P 18 mg · Zn: L 11 mg / P 8 mg
      </text>
      {isFluor && <HighlightDot x={432} y={102} />}

      {/* Baris Bawah: Siklus Asuhan Gizi ADIME */}
      <rect x="14" y="160" width="432" height="56" rx="10" {...boxStyle(isAdime, 'rgba(99, 102, 241, 0.15)', '#475569')} />
      <text x="26" y="179" fontSize="10.5" fontWeight="700" fill={isAdime ? Y : '#c7d2fe'}>
        Asuhan Gizi Terstandar (ADIME):
      </text>
      <text x="26" y="198" fontSize="9.2" fill={TEXT_LIGHT}>
        [A] Assessment (Recall/BB/Klinis/Lab) → [D] Diagnosis → [I] Intervention (Edukasi/Diet) → [ME] Monitoring &amp; Evaluasi
      </text>
      {isAdime && <HighlightDot x={432} y={176} />}
    </svg>
  );
}

/* ── 3. Rumus TKPI/DKBM, Konversi %BDD & Alur Analisis (tkpi_bdd) ── */
function TkpiBddSvg({ part }) {
  const isBdd = part === 'bdd_formula';
  const isPorsi = part === 'porsi_formula' || part === 'tkpi_vs_dbmp';
  const isWorkflow = part === 'workflow';

  return (
    <svg viewBox="0 0 460 230" className="anfis-svg" role="img" aria-label="Diagram rumus BDD, perhitungan zat gizi porsi TKPI, dan alur analisis">
      <GlowDefs />
      {/* Blok 1: Rumus Berat BDD */}
      <rect x="14" y="14" width="212" height="122" rx="11" {...boxStyle(isBdd, 'rgba(16, 185, 129, 0.15)', '#475569')} />
      <text x="26" y="35" fontSize="11" fontWeight="700" fill={isBdd ? Y : '#6ee7b7'}>
        1. Koreksi Bagian Dapat Dimakan (BDD)
      </text>
      <rect x="26" y="45" width="188" height="32" rx="7" fill="rgba(15, 23, 42, 0.78)" stroke={isBdd ? Y : '#334155'} />
      <text x="120" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fill={Y}>
        Berat BDD = Berat Kotor × (%BDD / 100)
      </text>
      <text x="26" y="95" fontSize="9.2" fill={TEXT_LIGHT}>
        • Contoh 1: 200 g × 65% = 130 g BDD
      </text>
      <text x="26" y="111" fontSize="9.2" fill={TEXT_LIGHT}>
        • Contoh 2: 400 g × 75% = 300 g BDD
      </text>
      <text x="26" y="126" fontSize="8.5" fill={TEXT_MUTED}>
        *Tanpa koreksi BDD → nilai gizi terhitung berlebih
      </text>
      {isBdd && <HighlightDot x={212} y={30} />}

      {/* Blok 2: Rumus Zat Gizi Porsi (TKPI/DKBM per 100 g BDD) */}
      <rect x="234" y="14" width="212" height="122" rx="11" {...boxStyle(isPorsi, 'rgba(56, 189, 248, 0.15)', '#475569')} />
      <text x="246" y="35" fontSize="11" fontWeight="700" fill={isPorsi ? Y : '#7dd3fc'}>
        2. Rumus Zat Gizi Porsi (TKPI/DKBM)
      </text>
      <rect x="246" y="45" width="188" height="32" rx="7" fill="rgba(15, 23, 42, 0.78)" stroke={isPorsi ? Y : '#334155'} />
      <text x="340" y="65" textAnchor="middle" fontSize="9.6" fontWeight="700" fill={Y}>
        Gizi Porsi = (Berat BDD / 100) × Nilai TKPI
      </text>
      <text x="246" y="95" fontSize="9.2" fill={TEXT_LIGHT}>
        • Basis tabel TKPI: per 100 gram BDD
      </text>
      <text x="246" y="111" fontSize="9.2" fill={TEXT_LIGHT}>
        • Porsi 150 g (175 kkal/100g) → 262,5 kkal
      </text>
      <text x="246" y="126" fontSize="8.5" fill={TEXT_MUTED}>
        *Pilih entri sesuai kondisi olahan (matang vs mentah)
      </text>
      {isPorsi && <HighlightDot x={432} y={30} />}

      {/* Blok 3: Alur Kerja 4 Langkah Analisis Konsumsi */}
      <rect x="14" y="146" width="432" height="68" rx="11" {...boxStyle(isWorkflow, 'rgba(168, 85, 247, 0.14)', '#475569')} />
      <text x="26" y="166" fontSize="10.5" fontWeight="700" fill={isWorkflow ? Y : '#e9d5ff'}>
        Alur Kerja Analisis Konsumsi Pangan (4 Tahap):
      </text>
      <g transform="translate(26, 175)">
        <rect x="0" y="0" width="94" height="28" rx="6" fill="rgba(15,23,42,0.8)" stroke={isWorkflow ? Y : '#475569'} />
        <text x="47" y="18" textAnchor="middle" fontSize="9" fontWeight="700" fill={TEXT_LIGHT}>1. UKUR (URT→g)</text>

        <rect x="106" y="0" width="102" height="28" rx="6" fill="rgba(15,23,42,0.8)" stroke={isWorkflow ? Y : '#475569'} />
        <text x="157" y="18" textAnchor="middle" fontSize="9" fontWeight="700" fill={TEXT_LIGHT}>2. SESUAIKAN BDD</text>

        <rect x="220" y="0" width="94" height="28" rx="6" fill="rgba(15,23,42,0.8)" stroke={isWorkflow ? Y : '#475569'} />
        <text x="267" y="18" textAnchor="middle" fontSize="9" fontWeight="700" fill={TEXT_LIGHT}>3. HITUNG TKPI</text>

        <rect x="326" y="0" width="84" height="28" rx="6" fill="rgba(15,23,42,0.8)" stroke={isWorkflow ? Y : '#475569'} />
        <text x="368" y="18" textAnchor="middle" fontSize="9" fontWeight="700" fill={TEXT_LIGHT}>4. RANCANG DBMP</text>
      </g>
      {isWorkflow && <HighlightDot x={432} y={162} />}
    </svg>
  );
}

/* ── 4. 8 Golongan DBMP & Satuan Penukar (dbmp_golongan) ── */
function DbmpGolonganSvg({ part }) {
  const isGol1 = part === 'gol1_sp';
  const isGol23 = part === 'gol2_3';
  const isGol45 = part === 'gol4_5';
  const isGol68 = part === 'gol6_8';

  return (
    <svg viewBox="0 0 460 230" className="anfis-svg" role="img" aria-label="Diagram 8 golongan Daftar Bahan Makanan Penukar (DBMP)">
      <GlowDefs />
      {/* Golongan I: Makanan Pokok / Karbohidrat */}
      <rect x="14" y="14" width="212" height="96" rx="10" {...boxStyle(isGol1, 'rgba(245, 158, 11, 0.16)', '#475569')} />
      <text x="26" y="34" fontSize="10.5" fontWeight="700" fill={isGol1 ? Y : '#fcd34d'}>
        Golongan I · Makanan Pokok (1 SP ≈ 175 kkal)
      </text>
      <text x="26" y="51" fontSize="9.2" fill={TEXT_LIGHT}>
        • Nasi putih matang: 100 g (¾ gelas)
      </text>
      <text x="26" y="66" fontSize="9.2" fill={TEXT_LIGHT}>
        • Kentang: 200 g (2 bj sdg) · Roti putih: 80 g (4 iris)
      </text>
      <text x="26" y="81" fontSize="9.2" fill={TEXT_LIGHT}>
        • Singkong: 100 g (1 ptg) · 2 SP Kentang = 400 g
      </text>
      <text x="26" y="97" fontSize="8.3" fill={TEXT_MUTED}>
        *Kesetaraan SP bersifat pendekatan, bukan nilai identik
      </text>
      {isGol1 && <HighlightDot x={212} y={28} />}

      {/* Golongan II & III: Protein Hewani & Nabati */}
      <rect x="234" y="14" width="212" height="96" rx="10" {...boxStyle(isGol23, 'rgba(239, 68, 68, 0.15)', '#475569')} />
      <text x="246" y="34" fontSize="10.5" fontWeight="700" fill={isGol23 ? Y : '#fca5a5'}>
        Golongan II &amp; III · Sumber Protein
      </text>
      <text x="246" y="52" fontSize="9.2" fill={TEXT_LIGHT}>
        • Gol II (Hewani): Ikan, telur, daging, ayam
      </text>
      <text x="246" y="67" fontSize="8.8" fill={TEXT_MUTED}>
        (Dibedakan: rendah, sedang, tinggi lemak)
      </text>
      <text x="246" y="83" fontSize="9.2" fill={TEXT_LIGHT}>
        • Gol III (Nabati): Tempe, tahu, kacang-kacangan
      </text>
      <text x="246" y="97" fontSize="8.3" fill={TEXT_MUTED}>
        (Perhatikan variasi protein &amp; lemak per porsi)
      </text>
      {isGol23 && <HighlightDot x={432} y={28} />}

      {/* Golongan IV & V: Sayuran & Buah */}
      <rect x="14" y="120" width="212" height="94" rx="10" {...boxStyle(isGol45, 'rgba(16, 185, 129, 0.15)', '#475569')} />
      <text x="26" y="140" fontSize="10.5" fontWeight="700" fill={isGol45 ? Y : '#6ee7b7'}>
        Golongan IV (Sayur) &amp; Golongan V (Buah)
      </text>
      <text x="26" y="158" fontSize="9.2" fill={TEXT_LIGHT}>
        • Gol IV Sayuran: Bayam, wortel, kangkung
      </text>
      <text x="26" y="173" fontSize="8.8" fill={TEXT_MUTED}>
        (Edukasi variasi serat, vitamin &amp; mineral)
      </text>
      <text x="26" y="189" fontSize="9.2" fill={TEXT_LIGHT}>
        • Gol V Buah: Pepaya, mangga, pisang
      </text>
      <text x="26" y="203" fontSize="8.3" fill={TEXT_MUTED}>
        (Perhatikan ukuran porsi, karbohidrat &amp; %BDD)
      </text>
      {isGol45 && <HighlightDot x={212} y={134} />}

      {/* Golongan VI, VII, VIII: Susu, Minyak/Lemak, Gula */}
      <rect x="234" y="120" width="212" height="94" rx="10" {...boxStyle(isGol68, 'rgba(56, 189, 248, 0.15)', '#475569')} />
      <text x="246" y="140" fontSize="10.5" fontWeight="700" fill={isGol68 ? Y : '#7dd3fc'}>
        Golongan VI (Susu), VII (Minyak), VIII (Gula)
      </text>
      <text x="246" y="158" fontSize="9.2" fill={TEXT_LIGHT}>
        • Gol VI Susu: Susu cair/bubuk (cek kadar lemak)
      </text>
      <text x="246" y="175" fontSize="9.2" fill={TEXT_LIGHT}>
        • Gol VII Minyak &amp; Lemak: Padat energi
      </text>
      <text x="246" y="192" fontSize="9.2" fill={TEXT_LIGHT}>
        • Gol VIII Gula: Gula pasir, sirup, madu
      </text>
      {isGol68 && <HighlightDot x={432} y={134} />}
    </svg>
  );
}

/* ── 5. Tumpeng Gizi Seimbang, 4 Pilar & G4-G1-L5 (tumpeng_pgs) ── */
function TumpengPgsSvg({ part }) {
  const isTumpeng = part === 'tumpeng';
  const isPilar = part === 'pilar4';
  const isGgl = part === 'ggl';

  return (
    <svg viewBox="0 0 460 230" className="anfis-svg" role="img" aria-label="Diagram Tumpeng Gizi Seimbang, 4 Pilar PGS, dan batas G4-G1-L5">
      <GlowDefs />
      {/* Kiri: Visual Piramida / Tumpeng Gizi Seimbang */}
      <g>
        {/* Puncak: G4-G1-L5 */}
        <polygon
          points="115,20 75,64 155,64"
          fill={isGgl || isTumpeng ? Y_SOFT : 'rgba(244, 63, 94, 0.22)'}
          stroke={isGgl || isTumpeng ? Y : '#f43f5e'}
          strokeWidth={isGgl || isTumpeng ? 2.5 : 1.4}
        />
        <text x="115" y="54" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={TEXT_LIGHT}>
          GGL (Batasi)
        </text>

        {/* Lapisan 3: Lauk Hewani & Nabati (2-4 porsi) */}
        <polygon
          points="73,68 53,108 177,108 157,68"
          fill={isTumpeng ? Y_SOFT : 'rgba(251, 146, 60, 0.2)'}
          stroke={isTumpeng ? Y : '#fb923c'}
          strokeWidth={isTumpeng ? 2.4 : 1.3}
        />
        <text x="115" y="92" textAnchor="middle" fontSize="9" fontWeight="700" fill={TEXT_LIGHT}>
          Lauk Hewani &amp; Nabati (2–4 porsi)
        </text>

        {/* Lapisan 2: Sayur (3-4 porsi) & Buah (2-3 porsi) */}
        <polygon
          points="51,112 31,154 199,154 179,112"
          fill={isTumpeng ? Y_SOFT : 'rgba(34, 197, 94, 0.2)'}
          stroke={isTumpeng ? Y : '#22c55e'}
          strokeWidth={isTumpeng ? 2.4 : 1.3}
        />
        <text x="115" y="137" textAnchor="middle" fontSize="9" fontWeight="700" fill={TEXT_LIGHT}>
          Sayur (3–4 porsi) &amp; Buah (2–3 porsi)
        </text>

        {/* Lapisan Dasar: Makanan Pokok (3-4 porsi) */}
        <polygon
          points="29,158 12,204 218,204 201,158"
          fill={isTumpeng ? Y : 'rgba(234, 179, 8, 0.22)'}
          stroke={isTumpeng ? '#ca8a04' : '#eab308'}
          strokeWidth={isTumpeng ? 2.6 : 1.5}
        />
        <text
          x="115"
          y="185"
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="700"
          fill={isTumpeng ? DARK_TEXT : TEXT_LIGHT}
        >
          Makanan Pokok Beragam (3–4 porsi)
        </text>
      </g>

      {/* Kanan Atas: 4 Pilar Gizi Seimbang (Permenkes 41/2014) */}
      <rect x="232" y="16" width="214" height="106" rx="10" {...boxStyle(isPilar, 'rgba(56, 189, 248, 0.14)', '#475569')} />
      <text x="244" y="35" fontSize="10.5" fontWeight="700" fill={isPilar ? Y : '#7dd3fc'}>
        4 Pilar Gizi Seimbang (PGS)
      </text>
      <text x="244" y="53" fontSize="9" fill={TEXT_LIGHT}>
        1. Konsumsi anekaragam pangan
      </text>
      <text x="244" y="69" fontSize="9" fill={TEXT_LIGHT}>
        2. Perilaku hidup bersih (cuci tangan sabun)
      </text>
      <text x="244" y="85" fontSize="9" fill={TEXT_LIGHT}>
        3. Aktivitas fisik (Dewasa 150–300 mnt/mgg)
      </text>
      <text x="244" y="101" fontSize="9" fill={TEXT_LIGHT}>
        4. Pantau BB teratur (IMT / kurva tumbuh)
      </text>
      {isPilar && <HighlightDot x={432} y={32} />}

      {/* Kanan Bawah: Batas G4 - G1 - L5 */}
      <rect x="232" y="130" width="214" height="84" rx="10" {...boxStyle(isGgl, 'rgba(244, 63, 94, 0.15)', '#475569')} />
      <text x="244" y="149" fontSize="10.5" fontWeight="700" fill={isGgl ? Y : '#fda4af'}>
        Batas Harian G4 – G1 – L5
      </text>
      <text x="244" y="167" fontSize="9.2" fill={TEXT_LIGHT}>
        • Gula (G4): maks 4 sdm (50 gram/hari)
      </text>
      <text x="244" y="183" fontSize="9.2" fill={TEXT_LIGHT}>
        • Garam (G1): maks 1 sdt (5 g ≈ 2.000 mg Na)
      </text>
      <text x="244" y="199" fontSize="9.2" fill={TEXT_LIGHT}>
        • Lemak (L5): maks 5 sdm (67 gram/hari)
      </text>
      {isGgl && <HighlightDot x={432} y={146} />}
    </svg>
  );
}

/* ── 6. Visual Isi Piringku & 1000 HPK (isi_piringku) ── */
function IsiPiringkuSvg({ part }) {
  const isSayurBuah = part === 'sayur_buah' || part === 'plate_halves';
  const isPokokLauk = part === 'pokok_lauk' || part === 'plate_halves';
  const isAsi = part === 'asi_mpasi';

  return (
    <svg viewBox="0 0 460 230" className="anfis-svg" role="img" aria-label="Diagram Isi Piringku sekali makan dan ASI/MPASI">
      <GlowDefs />
      {/* Lingkaran Piring di Kiri */}
      <circle cx="118" cy="115" r="94" fill="rgba(15, 23, 42, 0.85)" stroke="#64748b" strokeWidth="2" />

      {/* Setengah Kiri Piring: Sayuran (2/3 atas) & Buah (1/3 bawah) */}
      <path
        d="M 118 27 A 88 88 0 0 0 118 203 Z"
        fill={isSayurBuah ? Y_SOFT : 'rgba(34, 197, 94, 0.2)'}
        stroke={isSayurBuah ? Y : '#22c55e'}
        strokeWidth={isSayurBuah ? 2.6 : 1.5}
      />
      <line x1="34" y1="138" x2="118" y2="138" stroke={isSayurBuah ? Y : '#22c55e'} strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="74" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill={isSayurBuah ? Y : '#86efac'}>
        SAYURAN
      </text>
      <text x="74" y="99" textAnchor="middle" fontSize="8.5" fill={TEXT_LIGHT}>
        (2/3 dari ½ piring)
      </text>
      <text x="78" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fill={isSayurBuah ? Y : '#fde047'}>
        BUAH
      </text>
      <text x="78" y="178" textAnchor="middle" fontSize="8.5" fill={TEXT_LIGHT}>
        (1/3 dari ½ piring)
      </text>

      {/* Setengah Kanan Piring: Makanan Pokok (2/3 bawah) & Lauk-Pauk (1/3 atas) */}
      <path
        d="M 118 27 A 88 88 0 0 1 118 203 Z"
        fill={isPokokLauk ? Y_SOFT : 'rgba(56, 189, 248, 0.18)'}
        stroke={isPokokLauk ? Y : '#38bdf8'}
        strokeWidth={isPokokLauk ? 2.6 : 1.5}
      />
      <line x1="118" y1="92" x2="202" y2="92" stroke={isPokokLauk ? Y : '#38bdf8'} strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="160" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={isPokokLauk ? Y : '#fca5a5'}>
        LAUK-PAUK
      </text>
      <text x="160" y="78" textAnchor="middle" fontSize="8.3" fill={TEXT_LIGHT}>
        (1/3 dari ½ piring)
      </text>
      <text x="162" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={isPokokLauk ? Y : '#bae6fd'}>
        MAKANAN
      </text>
      <text x="162" y="153" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={isPokokLauk ? Y : '#bae6fd'}>
        POKOK
      </text>
      <text x="162" y="167" textAnchor="middle" fontSize="8.3" fill={TEXT_LIGHT}>
        (2/3 dari ½ piring)
      </text>

      {/* Panel Kanan Atas: Proporsi Isi Piringku */}
      <rect
        x="228"
        y="18"
        width="218"
        height="94"
        rx="10"
        {...boxStyle(isSayurBuah || isPokokLauk, 'rgba(15, 23, 42, 0.72)', '#475569')}
      />
      <text x="240" y="38" fontSize="10.5" fontWeight="700" fill={isSayurBuah || isPokokLauk ? Y : TEXT_LIGHT}>
        Panduan Sekali Makan (Isi Piringku)
      </text>
      <text x="240" y="56" fontSize="9" fill={TEXT_LIGHT}>
        • ½ Piring: Sayuran (lebih banyak) + Buah
      </text>
      <text x="240" y="72" fontSize="9" fill={TEXT_LIGHT}>
        • ½ Piring: Makanan Pokok + Lauk Hewani/Nabati
      </text>
      <text x="240" y="88" fontSize="8.6" fill={TEXT_MUTED}>
        • Disesuaikan usia, aktivitas &amp; kondisi individu
      </text>
      <text x="240" y="102" fontSize="8.6" fill={TEXT_MUTED}>
        • Teknik masak sehat: rebus, kukus, panggang
      </text>

      {/* Panel Kanan Bawah: PGS Bayi & Anak (ASI Eksklusif & MPASI) */}
      <rect
        x="228"
        y="122"
        width="218"
        height="90"
        rx="10"
        {...boxStyle(isAsi, 'rgba(168, 85, 247, 0.15)', '#475569')}
      />
      <text x="240" y="142" fontSize="10.5" fontWeight="700" fill={isAsi ? Y : '#e9d5ff'}>
        PGS pada Bayi &amp; Baduta
      </text>
      <text x="240" y="160" fontSize="9" fill={TEXT_LIGHT}>
        • 0–6 Bulan: ASI Eksklusif + pantau tumbuh
      </text>
      <text x="240" y="176" fontSize="9" fill={TEXT_LIGHT}>
        • ≥ 6 Bulan: Mulai MPASI padat gizi &amp; aman
      </text>
      <text x="240" y="192" fontSize="8.8" fill={TEXT_MUTED}>
        • Responsive feeding (tekstur &amp; frekuensi bertahap)
      </text>
      {isAsi && <HighlightDot x={432} y={138} />}
    </svg>
  );
}

/* ── 7. Anatomi Label Pangan & Tabel Informasi Nilai Gizi / ING (label_ing) ── */
function LabelIngSvg({ part }) {
  const isTakaran = part === 'takaran_saji';
  const isEnergi = part === 'energi_gula' || part === 'ing_table';
  const isNatrium = part === 'natrium';
  const isAkg = part === 'persen_akg';
  const isKomposisi = part === 'komposisi';
  const isKlaim = part === 'klaim_bpom';

  return (
    <svg viewBox="0 0 460 230" className="anfis-svg" role="img" aria-label="Diagram Tabel Informasi Nilai Gizi (ING) pada label pangan">
      <GlowDefs />
      {/* Panel Kiri: Tabel Informasi Nilai Gizi (ING) */}
      <rect x="14" y="12" width="224" height="206" rx="10" fill="rgba(15, 23, 42, 0.9)" stroke="#64748b" strokeWidth="1.6" />
      <text x="126" y="30" textAnchor="middle" fontSize="11" fontWeight="800" fill={TEXT_LIGHT}>
        INFORMASI NILAI GIZI
      </text>
      <line x1="24" y1="36" x2="228" y2="36" stroke="#475569" strokeWidth="2" />

      {/* Baris Takaran Saji & Jumlah Sajian */}
      <rect
        x="22"
        y="40"
        width="208"
        height="34"
        rx="6"
        {...boxStyle(isTakaran, 'rgba(56, 189, 248, 0.14)', 'transparent')}
      />
      <text x="28" y="54" fontSize="9.2" fontWeight="700" fill={isTakaran ? Y : TEXT_LIGHT}>
        Takaran Saji: 30 g (atau 200 mL)
      </text>
      <text x="28" y="68" fontSize="8.8" fill={TEXT_MUTED}>
        Jumlah Sajian per Kemasan: 2–4 sajian
      </text>
      {isTakaran && <HighlightDot x={220} y={56} />}

      {/* Baris Energi & Gula per Sajian */}
      <rect
        x="22"
        y="78"
        width="208"
        height="48"
        rx="6"
        {...boxStyle(isEnergi, 'rgba(245, 158, 11, 0.14)', 'transparent')}
      />
      <text x="28" y="93" fontSize="9.5" fontWeight="700" fill={isEnergi ? Y : TEXT_LIGHT}>
        Energi Total per Sajian: 120 kkal
      </text>
      <text x="28" y="107" fontSize="8.8" fill={TEXT_LIGHT}>
        Lemak Total 4 g · Protein 3 g · Karbohidrat 18 g
      </text>
      <text x="28" y="120" fontSize="8.8" fill={isEnergi ? Y : TEXT_LIGHT}>
        Serat Pangan 3 g · Gula Total 8 g (× pengali porsi)
      </text>
      {isEnergi && <HighlightDot x={220} y={94} />}

      {/* Baris Natrium */}
      <rect
        x="22"
        y="130"
        width="208"
        height="30"
        rx="6"
        {...boxStyle(isNatrium, 'rgba(244, 63, 94, 0.16)', 'transparent')}
      />
      <text x="28" y="148" fontSize="9.5" fontWeight="700" fill={isNatrium ? Y : '#fda4af'}>
        Natrium (Sodium): 150 mg – 300 mg
      </text>
      {isNatrium && <HighlightDot x={220} y={145} />}

      {/* Baris %AKG */}
      <rect
        x="22"
        y="164"
        width="208"
        height="46"
        rx="6"
        {...boxStyle(isAkg, 'rgba(16, 185, 129, 0.15)', 'transparent')}
      />
      <text x="28" y="180" fontSize="9.2" fontWeight="700" fill={isAkg ? Y : '#6ee7b7'}>
        Kolom %AKG (Acuan Populasi Label)
      </text>
      <text x="28" y="194" fontSize="8.5" fill={TEXT_LIGHT}>
        Contoh: 300 mg / 2.000 mg × 100% = 15% AKG
      </text>
      <text x="28" y="205" fontSize="8" fill={TEXT_MUTED}>
        *Bukan angka mutlak kebutuhan tiap individu
      </text>
      {isAkg && <HighlightDot x={220} y={180} />}

      {/* Panel Kanan Atas: Rumus Pengali Sajian & Komposisi */}
      <rect
        x="248"
        y="12"
        width="198"
        height="98"
        rx="10"
        {...boxStyle(isKomposisi || isTakaran || isEnergi, 'rgba(59, 130, 246, 0.13)', '#475569')}
      />
      <text x="258" y="32" fontSize="10" fontWeight="700" fill={isKomposisi ? Y : TEXT_LIGHT}>
        Komposisi &amp; Rumus Sajian
      </text>
      <text x="258" y="49" fontSize="8.8" fill={TEXT_LIGHT}>
        • Faktor = Porsi Makan ÷ Takaran Saji
      </text>
      <text x="258" y="64" fontSize="8.8" fill={Y}>
        Contoh: 45 g ÷ 30 g = 1,5 sajian
      </text>
      <text x="258" y="79" fontSize="8.6" fill={TEXT_LIGHT}>
        → Energi 180 kkal · Gula 12 g · Na 225 mg
      </text>
      <text x="258" y="95" fontSize="8.4" fill={TEXT_MUTED}>
        • Komposisi: daftar bahan &amp; info alergen
      </text>
      {isKomposisi && <HighlightDot x={432} y={28} />}

      {/* Panel Kanan Bawah: Klaim Gizi, Keterbacaan & PerBPOM 10/2026 */}
      <rect
        x="248"
        y="118"
        width="198"
        height="100"
        rx="10"
        {...boxStyle(isKlaim, 'rgba(168, 85, 247, 0.14)', '#475569')}
      />
      <text x="258" y="138" fontSize="10" fontWeight="700" fill={isKlaim ? Y : '#e9d5ff'}>
        Klaim Gizi &amp; Regulasi Label
      </text>
      <text x="258" y="155" fontSize="8.8" fill={TEXT_LIGHT}>
        • Klaim depan ("Tinggi Protein" / "Sumber
      </text>
      <text x="258" y="168" fontSize="8.8" fill={TEXT_LIGHT}>
        Serat") wajib cocok dengan tabel ING
      </text>
      <text x="258" y="184" fontSize="8.8" fill={TEXT_LIGHT}>
        • Prinsip: Benar data &amp; Mudah dibaca
      </text>
      <text x="258" y="200" fontSize="8.4" fill={Y}>
        • Rujukan: PerBPOM No. 10 Tahun 2026
      </text>
      {isKlaim && <HighlightDot x={432} y={134} />}
    </svg>
  );
}

/* ── 8. Triple Burden of Malnutrition, Antropometri & KEP Berat (triple_burden) ── */
function TripleBurdenSvg({ part }) {
  const isTriple = part === 'triple';
  const isStunting = part === 'stunting';
  const isWasting = part === 'wasting';
  const isUnderweight = part === 'underweight';
  const isMarasmus = part === 'marasmus';
  const isKwashiorkor = part === 'kwashiorkor';
  const isOver = part === 'overnutrition';

  return (
    <svg viewBox="0 0 460 230" className="anfis-svg" role="img" aria-label="Diagram Triple Burden of Malnutrition, Stunting vs Wasting, dan Marasmus vs Kwashiorkor">
      <GlowDefs />
      {/* Baris Atas: Triple Burden of Malnutrition */}
      <rect
        x="14"
        y="12"
        width="432"
        height="52"
        rx="10"
        {...boxStyle(isTriple, 'rgba(56, 189, 248, 0.14)', '#475569')}
      />
      <text x="26" y="31" fontSize="10.5" fontWeight="700" fill={isTriple ? Y : '#7dd3fc'}>
        Triple Burden of Malnutrition (3 Beban Gizi Populasi Bersamaan)
      </text>
      <text x="26" y="49" fontSize="9" fill={TEXT_LIGHT}>
        1. Undernutrition (Stunting/Wasting/Underweight) · 2. Defisiensi Mikronutrien (Anemia) · 3. Overweight/Obesitas &amp; PTM
      </text>
      {isTriple && <HighlightDot x={432} y={28} />}

      {/* Kiri Bawah: Indikator Antropometri Anak (Stunting vs Wasting vs Underweight) */}
      <rect
        x="14"
        y="72"
        width="212"
        height="146"
        rx="10"
        {...boxStyle(isStunting || isWasting || isUnderweight, 'rgba(16, 185, 129, 0.13)', '#475569')}
      />
      <text x="26" y="91" fontSize="10.2" fontWeight="700" fill={TEXT_LIGHT}>
        Indikator Pertumbuhan Anak
      </text>

      {/* Siluet Visual 4 Anak: Normal, Stunting, Wasting, Underweight */}
      {/* Normal */}
      <g transform="translate(28, 102)">
        <circle cx="16" cy="12" r="8" fill="#64748b" />
        <rect x="8" y="22" width="16" height="44" rx="5" fill="#64748b" />
        <text x="16" y="79" textAnchor="middle" fontSize="8" fill={TEXT_MUTED}>Normal</text>
      </g>
      {/* Stunting: pendek (TB/U rendah) */}
      <g transform="translate(74, 102)">
        <circle cx="18" cy="24" r="8" fill={isStunting ? Y : '#94a3b8'} />
        <rect x="10" y="34" width="16" height="32" rx="5" fill={isStunting ? Y : '#94a3b8'} />
        <text x="18" y="79" textAnchor="middle" fontSize="8" fontWeight="700" fill={isStunting ? Y : TEXT_LIGHT}>Stunting</text>
        <text x="18" y="90" textAnchor="middle" fontSize="7.2" fill={TEXT_MUTED}>TB/U rendah</text>
      </g>
      {/* Wasting: tinggi normal tapi sangat kurus (BB/TB rendah) */}
      <g transform="translate(124, 102)">
        <circle cx="18" cy="12" r="8" fill={isWasting ? Y : '#94a3b8'} />
        <rect x="13" y="22" width="10" height="44" rx="4" fill={isWasting ? Y : '#94a3b8'} />
        <text x="18" y="79" textAnchor="middle" fontSize="8" fontWeight="700" fill={isWasting ? Y : TEXT_LIGHT}>Wasting</text>
        <text x="18" y="90" textAnchor="middle" fontSize="7.2" fill={TEXT_MUTED}>BB/TB rendah</text>
      </g>
      {/* Underweight: BB/U rendah */}
      <g transform="translate(172, 102)">
        <circle cx="18" cy="18" r="8" fill={isUnderweight ? Y : '#94a3b8'} />
        <rect x="12" y="28" width="12" height="38" rx="4" fill={isUnderweight ? Y : '#94a3b8'} />
        <text x="18" y="79" textAnchor="middle" fontSize="8" fontWeight="700" fill={isUnderweight ? Y : TEXT_LIGHT}>Underwt</text>
        <text x="18" y="90" textAnchor="middle" fontSize="7.2" fill={TEXT_MUTED}>BB/U rendah</text>
      </g>
      <text x="26" y="210" fontSize="8.2" fill={TEXT_MUTED}>
        Stunting = gangguan linear · Wasting = kurus akut
      </text>

      {/* Kanan Tengah: Marasmus vs Kwashiorkor */}
      <rect
        x="234"
        y="72"
        width="212"
        height="84"
        rx="10"
        {...boxStyle(isMarasmus || isKwashiorkor, 'rgba(244, 63, 94, 0.14)', '#475569')}
      />
      <text x="246" y="91" fontSize="10.2" fontWeight="700" fill={isMarasmus || isKwashiorkor ? Y : '#fda4af'}>
        Malnutrisi Akut Berat (KEP Berat)
      </text>
      <text x="246" y="108" fontSize="8.9" fill={isMarasmus ? Y : TEXT_LIGHT}>
        • Marasmus: wasting berat, hilang lemak &amp; otot
      </text>
      <text x="246" y="125" fontSize="8.9" fill={isKwashiorkor ? Y : TEXT_LIGHT}>
        • Kwashiorkor: edema bilateral (samarkan BB)
      </text>
      <text x="246" y="142" fontSize="8.2" fill={TEXT_MUTED}>
        *Butuh tata laksana klinis terstandar, bukan sekadar porsi
      </text>
      {(isMarasmus || isKwashiorkor) && <HighlightDot x={432} y={88} />}

      {/* Kanan Bawah: Gizi Lebih & Obesitas */}
      <rect
        x="234"
        y="162"
        width="212"
        height="56"
        rx="10"
        {...boxStyle(isOver, 'rgba(245, 158, 11, 0.15)', '#475569')}
      />
      <text x="246" y="180" fontSize="10" fontWeight="700" fill={isOver ? Y : '#fcd34d'}>
        Kelebihan Energi Kronis &amp; Obesitas
      </text>
      <text x="246" y="196" fontSize="8.7" fill={TEXT_LIGHT}>
        Asupan &gt; Pengeluaran → adipositas naik
      </text>
      <text x="246" y="209" fontSize="8.4" fill={TEXT_MUTED}>
        Risiko: DM Tipe 2, hipertensi, jantung &amp; stroke
      </text>
      {isOver && <HighlightDot x={432} y={178} />}
    </svg>
  );
}

/* ── 9. Defisiensi & Toksisitas Vitamin-Mineral Klinis (mikro_defisiensi) ── */
function MikroDefisiensiSvg({ part }) {
  const isVitA = part === 'vit_a';
  const isVitD = part === 'vit_d_ca';
  const isVitC = part === 'vit_c';
  const isB12 = part === 'vit_b12_folat';
  const isB1B3 = part === 'vit_b1_b3';
  const isFeIod = part === 'fe_stage' || part === 'iodium_zn';

  return (
    <svg viewBox="0 0 460 230" className="anfis-svg" role="img" aria-label="Peta manifestasi klinis defisiensi dan toksisitas mikronutrien">
      <GlowDefs />
      {/* Kartu 1: Vitamin A (Retina & Kornea) */}
      <rect x="14" y="12" width="138" height="98" rx="9" {...boxStyle(isVitA, 'rgba(245, 158, 11, 0.15)', '#475569')} />
      <text x="22" y="30" fontSize="9.8" fontWeight="700" fill={isVitA ? Y : '#fcd34d'}>
        Vitamin A · Mata
      </text>
      <text x="22" y="46" fontSize="8.5" fill={TEXT_LIGHT}>
        • Awal: Rabun senja
      </text>
      <text x="22" y="60" fontSize="8.5" fill={TEXT_LIGHT}>
        • Lanjut: Xerophthalmia,
      </text>
      <text x="22" y="72" fontSize="8.5" fill={TEXT_LIGHT}>
        Bercak Bitot &amp; kornea
      </text>
      <text x="22" y="88" fontSize="8" fill={TEXT_MUTED}>
        • Lebih: Hipervitaminosis A
      </text>
      {isVitA && <HighlightDot x={140} y={24} />}

      {/* Kartu 2: Vitamin D & Kalsium (Tulang) */}
      <rect x="161" y="12" width="138" height="98" rx="9" {...boxStyle(isVitD, 'rgba(56, 189, 248, 0.15)', '#475569')} />
      <text x="169" y="30" fontSize="9.8" fontWeight="700" fill={isVitD ? Y : '#7dd3fc'}>
        Vit D &amp; Kalsium · Tulang
      </text>
      <text x="169" y="46" fontSize="8.5" fill={TEXT_LIGHT}>
        • Anak: Rakitis
      </text>
      <text x="169" y="60" fontSize="8.5" fill={TEXT_LIGHT}>
        • Dewasa: Osteomalasia
      </text>
      <text x="169" y="74" fontSize="8.5" fill={TEXT_LIGHT}>
        • Kurang Ca: massa tulang↓
      </text>
      <text x="169" y="88" fontSize="8" fill={TEXT_MUTED}>
        • Toksik D: suplemen lebih
      </text>
      {isVitD && <HighlightDot x={287} y={24} />}

      {/* Kartu 3: Vitamin C (Kolagen & Skorbut) */}
      <rect x="308" y="12" width="138" height="98" rx="9" {...boxStyle(isVitC, 'rgba(16, 185, 129, 0.15)', '#475569')} />
      <text x="316" y="30" fontSize="9.8" fontWeight="700" fill={isVitC ? Y : '#6ee7b7'}>
        Vitamin C · Kolagen
      </text>
      <text x="316" y="46" fontSize="8.5" fill={TEXT_LIGHT}>
        • Sintesis kolagen jaringan
      </text>
      <text x="316" y="60" fontSize="8.5" fill={TEXT_LIGHT}>
        • Defisiensi berat: Skorbut
      </text>
      <text x="316" y="74" fontSize="8.5" fill={TEXT_LIGHT}>
        (gusi bengkak/berdarah,
      </text>
      <text x="316" y="88" fontSize="8.5" fill={TEXT_LIGHT}>
        petekie &amp; luka lambat)
      </text>
      {isVitC && <HighlightDot x={434} y={24} />}

      {/* Kartu 4: Vitamin B12 vs Folat */}
      <rect x="14" y="118" width="138" height="100" rx="9" {...boxStyle(isB12, 'rgba(168, 85, 247, 0.15)', '#475569')} />
      <text x="22" y="136" fontSize="9.8" fontWeight="700" fill={isB12 ? Y : '#e9d5ff'}>
        Vit B12 &amp; Folat (B9)
      </text>
      <text x="22" y="152" fontSize="8.5" fill={TEXT_LIGHT}>
        • B12: Anemia megaloblastik
      </text>
      <text x="22" y="165" fontSize="8.5" fill={TEXT_LIGHT}>
        + gangguan saraf/kesemutan
      </text>
      <text x="22" y="180" fontSize="8.3" fill={TEXT_MUTED}>
        (Folat saja tak atasi saraf)
      </text>
      <text x="22" y="196" fontSize="8.5" fill={TEXT_LIGHT}>
        • Kurang Folat hamil: NTD
      </text>
      {isB12 && <HighlightDot x={140} y={130} />}

      {/* Kartu 5: Vitamin B1 (Tiamin) & B3 (Niasin) */}
      <rect x="161" y="118" width="138" height="100" rx="9" {...boxStyle(isB1B3, 'rgba(244, 63, 94, 0.15)', '#475569')} />
      <text x="169" y="136" fontSize="9.8" fontWeight="700" fill={isB1B3 ? Y : '#fda4af'}>
        Vit B1 &amp; B3 (Niasin)
      </text>
      <text x="169" y="152" fontSize="8.5" fill={TEXT_LIGHT}>
        • Defisiensi B1 (Tiamin):
      </text>
      <text x="169" y="165" fontSize="8.5" fill={TEXT_LIGHT}>
        Beri-beri &amp; sindrom Wernicke
      </text>
      <text x="169" y="181" fontSize="8.5" fill={TEXT_LIGHT}>
        • Defisiensi B3: Pellagra
      </text>
      <text x="169" y="195" fontSize="8.3" fill={Y}>
        (Dermatitis, Diare, Demensia)
      </text>
      {isB1B3 && <HighlightDot x={287} y={130} />}

      {/* Kartu 6: Tahap Defisiensi Besi & Iodium */}
      <rect x="308" y="118" width="138" height="100" rx="9" {...boxStyle(isFeIod, 'rgba(59, 130, 246, 0.15)', '#475569')} />
      <text x="316" y="136" fontSize="9.8" fontWeight="700" fill={isFeIod ? Y : '#93c5fd'}>
        Besi (Fe) &amp; Iodium
      </text>
      <text x="316" y="152" fontSize="8.5" fill={TEXT_LIGHT}>
        • Awal kurang Fe: cadangan
      </text>
      <text x="316" y="165" fontSize="8.5" fill={TEXT_LIGHT}>
        ferritin↓ sebelum Hb turun
      </text>
      <text x="316" y="181" fontSize="8.5" fill={TEXT_LIGHT}>
        • Kurang Iodium: Gondok &amp;
      </text>
      <text x="316" y="195" fontSize="8.5" fill={TEXT_LIGHT}>
        hipotiroid · atur jarak teh
      </text>
      {isFeIod && <HighlightDot x={434} y={130} />}
    </svg>
  );
}

const DIAGRAM_COMPONENTS = {
  tbw_compartments: TbwCompartmentsSvg,
  trace_minerals: TraceMineralsSvg,
  tkpi_bdd: TkpiBddSvg,
  dbmp_golongan: DbmpGolonganSvg,
  tumpeng_pgs: TumpengPgsSvg,
  isi_piringku: IsiPiringkuSvg,
  label_ing: LabelIngSvg,
  triple_burden: TripleBurdenSvg,
  mikro_defisiensi: MikroDefisiensiSvg,
};

export default function IlmuGiziVisual({ question, isRevealed = false }) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const v = question?.visual;
  if (!v) return null;

  const DiagramComp = DIAGRAM_COMPONENTS[v.diagram];
  if (!DiagramComp) return null;

  return (
    <figure className="anfis-vis-card" aria-label="Ilustrasi konsep Ilmu Gizi">
      <div className="anfis-vis-head">
        <div className="anfis-vis-legend">
          <span className="anfis-vis-dot" aria-hidden="true" />
          <span className="anfis-vis-status">
            {isRevealed ? v.label : 'Bagian bertanda kuning menyoroti konsep gizi yang ditanyakan'}
          </span>
        </div>
        <div className="anfis-vis-actions">
          <button
            type="button"
            className="anfis-vis-zoom-btn"
            onClick={() => setZoomOpen(true)}
            aria-label="Perbesar diagram SVG Ilmu Gizi"
          >
            <i className="fa-solid fa-up-right-and-down-left-from-center" aria-hidden="true" /> Perbesar
          </button>
          <span
            style={{
              fontSize: '.72rem',
              fontFamily: 'var(--font-mono)',
              color: '#facc15',
              padding: '2px 8px',
              borderRadius: 6,
              background: 'rgba(250, 204, 21, 0.12)',
              border: '1px solid rgba(250, 204, 21, 0.3)',
            }}
          >
            SVG ILMU GIZI
          </span>
        </div>
      </div>
      <div
        className="anfis-vis-2d-frame anfis-vis-2d-frame--zoomable"
        onClick={() => setZoomOpen(true)}
        title="Klik untuk memperbesar diagram"
      >
        <DiagramComp part={v.part} isRevealed={isRevealed} />
      </div>
      <VisualZoomModal
        open={zoomOpen}
        onClose={() => setZoomOpen(false)}
        title={isRevealed ? (v.label || 'Diagram SVG Ilmu Gizi') : 'Diagram SVG Ilmu Gizi'}
        subtitle="Gunakan tombol + / − untuk memperbesar hingga 220% · tekan Esc untuk menutup"
      >
        <DiagramComp part={v.part} isRevealed={isRevealed} />
      </VisualZoomModal>
    </figure>
  );
}
