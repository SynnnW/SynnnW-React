// src/components/quiz/IkmVisual.jsx
// Ilustrasi SVG vektor khusus Ilmu Kesehatan Masyarakat (IKM · Prodi Gizi Klinik Polije).
// Menyediakan 9 diagram vektor beresolusi tajam dari 5 PPT kuliah (Dessya Putri Ayu & Dahlia Indah Amareta)
// dengan sorotan kuning (#facc15) pada bagian/konsep yang sedang diujikan pada soal:
//   1. manajemen_6m_poace  — 6M, Fungsi Manajemen POACE & Sistem Input-Process-Output-Outcome-Impact (TM 1)
//   2. posyandu_5meja_ilp  — 5 Meja Posyandu, Posbindu PTM, 5 Langkah Posyandu Remaja & ILP (TM 2)
//   3. puskesmas_basicsix  — 6 Prinsip, Basic Six Programs, UPGK/UPGI/SKPG & P1-P2-P3 Puskesmas (TM 3)
//   4. rs_pagt_makanan     — Klasifikasi RS, 4 Langkah PAGT (ADIME), 3 Sistem Penyelenggaraan Makanan & RD/TRD (TM 4)
//   5. pemberdayaan_5tahap — 5 Prinsip, 5 Tahap Siklus, 5 Strategi & DASHAT/P2L/Desa Siaga (TM 5)
//   6. rujukan_berjenjang  — Skema Rujukan Vertikal/Horizontal/Parsial & 5 Level Leavell-Clark (TM 6)
//   7. wabah_ar_cfr_klb    — Person-Place-Time, Rumus AR & CFR, 4 Kriteria KLB & Surveilens (TM 7)
//   8. gizi_triple_1000hpk — Triple Burden, Marasmus vs Kwashiorkor, 1000 HPK & Spesifik 30% vs Sensitif 70% (TM 8)
//   9. hl_blum_germas      — Teori H.L. Blum (1974), 4 Upaya Kesehatan, GERMAS, AKSI Bergizi & MUDAH Anemia (TM 8)
import { useState } from 'react';
import VisualZoomModal from './VisualZoomModal';
import '../../styles/quizUas.css';

const Y = '#facc15';
const Y_SOFT = 'rgba(250, 204, 21, 0.24)';
const TEXT_LIGHT = '#e2e8f0';
const TEXT_MUTED = '#94a3b8';

function boxStyle(active, accentFill = 'rgba(56, 189, 248, 0.14)', accentStroke = '#475569') {
  return {
    fill: active ? Y_SOFT : accentFill,
    stroke: active ? Y : accentStroke,
    strokeWidth: active ? 2.5 : 1.4,
  };
}

function HighlightDot({ x, y }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r="7.5" fill="rgba(250, 204, 21, 0.28)" />
      <circle cx={x} cy={y} r="4.2" fill={Y} stroke="#ca8a04" strokeWidth="1.4" />
    </g>
  );
}

/* ── 1. Manajemen Pelayanan Kesehatan: 6M, POACE & Sistem Input-Impact (TM 1) ── */
function Manajemen6mPoaceSvg({ part }) {
  const is6m = part === '6m';
  const isPoace = part === 'poace';
  const isSystem = part === 'system';
  const isEfektif = part === 'efektif_efisien';
  const isLevel = part === 'tingkatan';

  return (
    <svg viewBox="0 0 460 232" className="anfis-svg" role="img" aria-label="Diagram 6M, POACE, dan sistem manajemen pelayanan kesehatan">
      {/* Kiri Atas: Unsur 6M */}
      <rect x="12" y="12" width="214" height="72" rx="10" {...boxStyle(is6m, 'rgba(56, 189, 248, 0.14)', '#475569')} />
      <text x="22" y="30" fontSize="10.2" fontWeight="700" fill={is6m ? Y : '#7dd3fc'}>
        Unsur Sumber Daya Manajemen (6M)
      </text>
      <text x="22" y="47" fontSize="8.8" fill={TEXT_LIGHT}>
        • Man (SDM) · Money (Dana) · Material (Bahan)
      </text>
      <text x="22" y="62" fontSize="8.8" fill={TEXT_LIGHT}>
        • Machine (Alat) · Method (SOP) · Market (Sasaran)
      </text>
      <text x="22" y="76" fontSize="8.1" fill={TEXT_MUTED}>
        Efektif = tujuan tercapai · Efisien = hemat sumber daya
      </text>
      {is6m && <HighlightDot x={214} y={24} />}

      {/* Kanan Atas: Efektif vs Efisien & Tingkatan Yankes */}
      <rect x="234" y="12" width="214" height="72" rx="10" {...boxStyle(isEfektif || isLevel, 'rgba(16, 185, 129, 0.14)', '#475569')} />
      <text x="244" y="30" fontSize="10.2" fontWeight="700" fill={isEfektif || isLevel ? Y : '#6ee7b7'}>
        3 Tingkatan Pelayanan Kesehatan
      </text>
      <text x="244" y="47" fontSize="8.8" fill={TEXT_LIGHT}>
        1. Primer: Puskesmas, Klinik, Posyandu (promotif)
      </text>
      <text x="244" y="61" fontSize="8.8" fill={TEXT_LIGHT}>
        2. Sekunder: RS tipe B/C/D (spesialistik)
      </text>
      <text x="244" y="75" fontSize="8.8" fill={TEXT_LIGHT}>
        3. Tersier: RS Rujukan Nasional/A (subspesialistik)
      </text>
      {(isEfektif || isLevel) && <HighlightDot x={436} y={24} />}

      {/* Tengah: 5 Fungsi Manajemen POACE */}
      <rect x="12" y="92" width="436" height="62" rx="10" {...boxStyle(isPoace, 'rgba(245, 158, 11, 0.14)', '#475569')} />
      <text x="22" y="110" fontSize="10.2" fontWeight="700" fill={isPoace ? Y : '#fcd34d'}>
        5 Fungsi Manajemen Pelayanan Kesehatan (POACE)
      </text>
      <g transform="translate(22, 118)">
        {[
          ['P · Planning', 'Rencana PMT'],
          ['O · Organizing', 'Bentuk Tim'],
          ['A · Actuating', 'Edukasi Gizi'],
          ['C · Controlling', 'Monitoring'],
          ['E · Evaluating', 'Capaian Gizi'],
        ].map(([t, s], idx) => (
          <g key={t} transform={`translate(${idx * 84}, 0)`}>
            <rect x="0" y="0" width="79" height="28" rx="6" fill="rgba(15, 23, 42, 0.8)" stroke={isPoace ? Y : '#475569'} />
            <text x="39.5" y="12" textAnchor="middle" fontSize="7.7" fontWeight="700" fill={isPoace ? Y : TEXT_LIGHT}>{t}</text>
            <text x="39.5" y="23" textAnchor="middle" fontSize="7" fill={TEXT_MUTED}>{s}</text>
          </g>
        ))}
      </g>
      {isPoace && <HighlightDot x={436} y={104} />}

      {/* Bawah: Komponen Sistem Pelayanan Kesehatan */}
      <rect x="12" y="162" width="436" height="58" rx="10" {...boxStyle(isSystem, 'rgba(59, 130, 246, 0.14)', '#475569')} />
      <text x="22" y="179" fontSize="10" fontWeight="700" fill={isSystem ? Y : '#93c5fd'}>
        Alur Komponen Sistem Pelayanan Kesehatan
      </text>
      <g transform="translate(22, 187)">
        {[
          ['INPUT', 'SDM·Dana·Alat'],
          ['PROCESS', 'Pelayanan'],
          ['OUTPUT', 'Jml Dilayani'],
          ['OUTCOME', 'Status Naik'],
          ['IMPACT', 'AKI/Stunting↓'],
        ].map(([t, s], idx) => (
          <g key={t} transform={`translate(${idx * 84}, 0)`}>
            <rect x="0" y="0" width="76" height="25" rx="5" fill="rgba(15, 23, 42, 0.82)" stroke={isSystem ? Y : '#475569'} />
            <text x="38" y="11" textAnchor="middle" fontSize="7.8" fontWeight="700" fill={isSystem ? Y : TEXT_LIGHT}>{t}</text>
            <text x="38" y="21" textAnchor="middle" fontSize="6.8" fill={TEXT_MUTED}>{s}</text>
            {idx < 4 && (
              <text x="80" y="16" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={isSystem ? Y : '#94a3b8'}>→</text>
            )}
          </g>
        ))}
      </g>
      {isSystem && <HighlightDot x={436} y={174} />}
    </svg>
  );
}

/* ── 2. Posyandu, Posbindu PTM, Posyandu Remaja & ILP (TM 2) ── */
function Posyandu5MejaIlpSvg({ part }) {
  const isMeja = part === '5meja' || part === 'kegiatan';
  const isPosbindu = part === 'posbindu';
  const isRemaja = part === 'remaja';
  const isIlp = part === 'ilp' || part === 'sejarah';

  return (
    <svg viewBox="0 0 460 232" className="anfis-svg" role="img" aria-label="Diagram 5 Meja Posyandu, Posbindu PTM, Posyandu Remaja, dan Transformasi ILP">
      {/* Atas: Alur 5 Meja Posyandu */}
      <rect x="12" y="12" width="436" height="66" rx="10" {...boxStyle(isMeja, 'rgba(16, 185, 129, 0.14)', '#475569')} />
      <text x="22" y="30" fontSize="10.2" fontWeight="700" fill={isMeja ? Y : '#6ee7b7'}>
        Sistem 5 Meja Posyandu (UKBM · 1×/Bulan · PKMD 1975 → Integrasi 1984)
      </text>
      <g transform="translate(22, 38)">
        {[
          ['Meja 1', 'Pendaftaran'],
          ['Meja 2', 'Penimbangan'],
          ['Meja 3', 'Pencatatan KMS'],
          ['Meja 4', 'Penyuluhan'],
          ['Meja 5', 'Yankes (Nakes)'],
        ].map(([t, s], idx) => (
          <g key={t} transform={`translate(${idx * 84}, 0)`}>
            <rect x="0" y="0" width="79" height="31" rx="6" fill="rgba(15, 23, 42, 0.8)" stroke={isMeja ? Y : '#475569'} />
            <text x="39.5" y="13" textAnchor="middle" fontSize="8" fontWeight="700" fill={isMeja ? Y : TEXT_LIGHT}>{t}</text>
            <text x="39.5" y="25" textAnchor="middle" fontSize="7" fill={TEXT_MUTED}>{s}</text>
          </g>
        ))}
      </g>
      {isMeja && <HighlightDot x={436} y={24} />}

      {/* Kiri Bawah: Posbindu PTM */}
      <rect x="12" y="86" width="214" height="74" rx="10" {...boxStyle(isPosbindu, 'rgba(244, 63, 94, 0.14)', '#475569')} />
      <text x="22" y="104" fontSize="10" fontWeight="700" fill={isPosbindu ? Y : '#fda4af'}>
        Posbindu PTM (Deteksi Dini Faktor Risiko)
      </text>
      <text x="22" y="120" fontSize="8.6" fill={TEXT_LIGHT}>
        • Ukur BB, TB, IMT, Lingkar Perut &amp; Lemak
      </text>
      <text x="22" y="134" fontSize="8.6" fill={TEXT_LIGHT}>
        • Cek TD, GDS, Kolesterol, Peakflowmeter
      </text>
      <text x="22" y="148" fontSize="8.4" fill={TEXT_MUTED}>
        • Tes IVA (oleh bidan terlatih) &amp; konseling rujukan
      </text>
      {isPosbindu && <HighlightDot x={214} y={98} />}

      {/* Kanan Bawah: Posyandu Remaja */}
      <rect x="234" y="86" width="214" height="74" rx="10" {...boxStyle(isRemaja, 'rgba(56, 189, 248, 0.14)', '#475569')} />
      <text x="244" y="104" fontSize="10" fontWeight="700" fill={isRemaja ? Y : '#7dd3fc'}>
        Posyandu Remaja (Usia 10–18 Thn · 5 Langkah)
      </text>
      <text x="244" y="120" fontSize="8.6" fill={TEXT_LIGHT}>
        1. Daftar + Kuesioner Kecerdasan Majemuk
      </text>
      <text x="244" y="134" fontSize="8.6" fill={TEXT_LIGHT}>
        2. BB/TB/TD/LILA/Cek Anemia · 3. Catat Register
      </text>
      <text x="244" y="148" fontSize="8.4" fill={TEXT_MUTED}>
        4. Konseling/TTD/Rujuk · 5. KIE/PKHS/Senam
      </text>
      {isRemaja && <HighlightDot x={436} y={98} />}

      {/* Paling Bawah: Transformasi Posyandu Era ILP */}
      <rect x="12" y="168" width="436" height="52" rx="10" {...boxStyle(isIlp, 'rgba(245, 158, 11, 0.14)', '#475569')} />
      <text x="22" y="186" fontSize="10" fontWeight="700" fill={isIlp ? Y : '#fcd34d'}>
        Transformasi Posyandu Era ILP (Integrasi Layanan Primer)
      </text>
      <text x="22" y="202" fontSize="8.7" fill={TEXT_LIGHT}>
        • Layanan terintegrasi seluruh siklus hidup (Bumil → Balita → Remaja → Dewasa → Lansia)
      </text>
      <text x="22" y="214" fontSize="8.2" fill={TEXT_MUTED}>
        • Pembagian wilayah bersama Pustu + Kunjungan rumah terjadwal · Sumber dana: swadaya, swasta, KUB, pemerintah
      </text>
      {isIlp && <HighlightDot x={436} y={180} />}
    </svg>
  );
}

/* ── 3. Puskesmas, 6 Prinsip, Basic Six & Program Gizi (TM 3) ── */
function PuskesmasBasicSixSvg({ part }) {
  const isPrinsip = part === 'prinsip' || part === 'wilayah';
  const isBasic6 = part === 'basic6';
  const isGizi = part === 'gizi_prog';
  const isP123 = part === 'p123' || part === 'hubungan';

  return (
    <svg viewBox="0 0 460 232" className="anfis-svg" role="img" aria-label="Diagram 6 Prinsip Puskesmas, Basic Six Programs, Program Gizi, dan Manajemen P1-P2-P3">
      {/* Kiri Atas: 6 Prinsip & Kategori Wilayah */}
      <rect x="12" y="12" width="214" height="96" rx="10" {...boxStyle(isPrinsip, 'rgba(16, 185, 129, 0.14)', '#475569')} />
      <text x="22" y="30" fontSize="10" fontWeight="700" fill={isPrinsip ? Y : '#6ee7b7'}>
        6 Prinsip &amp; Kategori Wilayah (PMK 43/2019)
      </text>
      <text x="22" y="47" fontSize="8.5" fill={TEXT_LIGHT}>
        1. Paradigma sehat · 2. Pertanggungjawaban wil.
      </text>
      <text x="22" y="61" fontSize="8.5" fill={TEXT_LIGHT}>
        3. Kemandirian masy. · 4. Ketersediaan akses
      </text>
      <text x="22" y="75" fontSize="8.5" fill={TEXT_LIGHT}>
        5. Teknologi tepat guna · 6. Keterpaduan
      </text>
      <text x="22" y="95" fontSize="8.2" fill={TEXT_MUTED}>
        Wilayah: Kota · Desa · Terpencil · Sangat Terpencil
      </text>
      {isPrinsip && <HighlightDot x={214} y={24} />}

      {/* Kanan Atas: Basic Six Programs */}
      <rect x="234" y="12" width="214" height="96" rx="10" {...boxStyle(isBasic6, 'rgba(56, 189, 248, 0.14)', '#475569')} />
      <text x="244" y="30" fontSize="10" fontWeight="700" fill={isBasic6 ? Y : '#7dd3fc'}>
        Basic Six Programs Puskesmas (UKM + UKP)
      </text>
      <text x="244" y="47" fontSize="8.6" fill={TEXT_LIGHT}>
        1. Promosi Kesehatan (Promkes)
      </text>
      <text x="244" y="61" fontSize="8.6" fill={TEXT_LIGHT}>
        2. Kesehatan Lingkungan (Kesling)
      </text>
      <text x="244" y="75" fontSize="8.6" fill={TEXT_LIGHT}>
        3. P2PM · 4. Perbaikan Gizi Masyarakat
      </text>
      <text x="244" y="89" fontSize="8.6" fill={TEXT_LIGHT}>
        5. Penyembuhan Penyakit · 6. KIA &amp; KB
      </text>
      {isBasic6 && <HighlightDot x={436} y={24} />}

      {/* Kiri Bawah: Kegiatan Perbaikan Gizi Puskesmas */}
      <rect x="12" y="116" width="214" height="104" rx="10" {...boxStyle(isGizi, 'rgba(245, 158, 11, 0.14)', '#475569')} />
      <text x="22" y="134" fontSize="10" fontWeight="700" fill={isGizi ? Y : '#fcd34d'}>
        4 Pilar Kegiatan Perbaikan Gizi Puskesmas
      </text>
      <text x="22" y="151" fontSize="8.6" fill={TEXT_LIGHT}>
        • UPGK: Perbaikan gizi keluarga → KADARZI
      </text>
      <text x="22" y="167" fontSize="8.6" fill={TEXT_LIGHT}>
        • UPGI: Sekolah, pesantren, panti, pabrik
      </text>
      <text x="22" y="183" fontSize="8.6" fill={TEXT_LIGHT}>
        • Kelainan Gizi: Gizi buruk, GAKY, KVA
      </text>
      <text x="22" y="199" fontSize="8.6" fill={TEXT_LIGHT}>
        • SKPG: PSG, TB anak, IMT, survei &amp; KLB
      </text>
      {isGizi && <HighlightDot x={214} y={128} />}

      {/* Kanan Bawah: Manajemen P1-P2-P3 & Hubungan Kerja */}
      <rect x="234" y="116" width="214" height="104" rx="10" {...boxStyle(isP123, 'rgba(59, 130, 246, 0.14)', '#475569')} />
      <text x="244" y="134" fontSize="10" fontWeight="700" fill={isP123 ? Y : '#93c5fd'}>
        Manajemen P1–P2–P3 &amp; Jejaring Kerja
      </text>
      <text x="244" y="151" fontSize="8.6" fill={TEXT_LIGHT}>
        • P1: Perencanaan · P2: Penggerakan/Pelaksanaan
      </text>
      <text x="244" y="166" fontSize="8.6" fill={TEXT_LIGHT}>
        • P3: Pengawasan, Pengendalian, Penilaian
      </text>
      <text x="244" y="183" fontSize="8.3" fill={TEXT_MUTED}>
        • Dinkes: Pertanggungjawaban &amp; Pembinaan
      </text>
      <text x="244" y="198" fontSize="8.3" fill={TEXT_MUTED}>
        • Kecamatan/LS: Koordinasi · Strata I: Mitra
      </text>
      {isP123 && <HighlightDot x={436} y={128} />}
    </svg>
  );
}

/* ── 4. Rumah Sakit, PAGT (ADIME) & Penyelenggaraan Makanan RS (TM 4) ── */
function RsPagtMakananSvg({ part }) {
  const isRs = part === 'rs_uu';
  const isPagt = part === 'pagt';
  const isMakanan = part === 'makanan';
  const isRd = part === 'rd_trd' || part === 'litbang';

  return (
    <svg viewBox="0 0 460 232" className="anfis-svg" role="img" aria-label="Diagram Rumah Sakit, 4 Langkah PAGT, Penyelenggaraan Makanan RS, dan RD vs TRD">
      {/* Atas: 4 Langkah PAGT (PGRS 2013) */}
      <rect x="12" y="12" width="436" height="72" rx="10" {...boxStyle(isPagt, 'rgba(56, 189, 248, 0.14)', '#475569')} />
      <text x="22" y="29" fontSize="10.2" fontWeight="700" fill={isPagt ? Y : '#7dd3fc'}>
        4 Langkah Proses Asuhan Gizi Terstandar (PAGT · PGRS 2013)
      </text>
      <g transform="translate(22, 37)">
        {[
          ['1. Assesmen', '5 data: Gizi, Lab, Antro, Klinis, Personal'],
          ['2. Diagnosis', '3 domain: Asupan, Klinis, Perilaku'],
          ['3. Intervensi', 'Perencanaan Diet & Implementasi'],
          ['4. Monev', 'Monitor, Ukur, Evaluasi & Catat'],
        ].map(([t, s], idx) => (
          <g key={t} transform={`translate(${idx * 105}, 0)`}>
            <rect x="0" y="0" width="99" height="39" rx="6" fill="rgba(15, 23, 42, 0.82)" stroke={isPagt ? Y : '#475569'} />
            <text x="49.5" y="13" textAnchor="middle" fontSize="8" fontWeight="700" fill={isPagt ? Y : TEXT_LIGHT}>{t}</text>
            <text x="49.5" y="25" textAnchor="middle" fontSize="6.7" fill={TEXT_MUTED}>{s.slice(0, 22)}</text>
            <text x="49.5" y="34" textAnchor="middle" fontSize="6.7" fill={TEXT_MUTED}>{s.slice(22)}</text>
          </g>
        ))}
      </g>
      {isPagt && <HighlightDot x={436} y={24} />}

      {/* Kiri Bawah: Klasifikasi & Hukum RS */}
      <rect x="12" y="92" width="214" height="62" rx="10" {...boxStyle(isRs, 'rgba(16, 185, 129, 0.14)', '#475569')} />
      <text x="22" y="109" fontSize="9.8" fontWeight="700" fill={isRs ? Y : '#6ee7b7'}>
        UU No. 44/2009 &amp; PMK No. 30/2019
      </text>
      <text x="22" y="125" fontSize="8.5" fill={TEXT_LIGHT}>
        • Paripurna: Rawat Inap, Jalan, Gawat Darurat
      </text>
      <text x="22" y="139" fontSize="8.4" fill={TEXT_MUTED}>
        • RSU Kelas A–D · RSK Kelas A–C · Publik vs Privat
      </text>
      {isRs && <HighlightDot x={214} y={104} />}

      {/* Kanan Bawah: RD vs TRD & Litbang */}
      <rect x="234" y="92" width="214" height="62" rx="10" {...boxStyle(isRd, 'rgba(245, 158, 11, 0.14)', '#475569')} />
      <text x="244" y="109" fontSize="9.8" fontWeight="700" fill={isRd ? Y : '#fcd34d'}>
        Kualifikasi Tenaga Gizi &amp; Litbang RS
      </text>
      <text x="244" y="125" fontSize="8.5" fill={TEXT_LIGHT}>
        • RD: Tanggung jawab penuh asuhan gizi/dietetik
      </text>
      <text x="244" y="139" fontSize="8.4" fill={TEXT_MUTED}>
        • TRD: Membantu RD · Litbang: Proposal→Laksana→Lapor
      </text>
      {isRd && <HighlightDot x={436} y={104} />}

      {/* Paling Bawah: Penyelenggaraan Makanan RS */}
      <rect x="12" y="162" width="436" height="58" rx="10" {...boxStyle(isMakanan, 'rgba(244, 63, 94, 0.14)', '#475569')} />
      <text x="22" y="179" fontSize="10" fontWeight="700" fill={isMakanan ? Y : '#fda4af'}>
        Penyelenggaraan Makanan RS · 3 Sistem (Swakelola · Outsourcing · Kombinasi)
      </text>
      <text x="22" y="196" fontSize="8.4" fill={TEXT_LIGHT}>
        Alur: Rencana Menu → Hitung Bahan → Anggaran → Pengadaan → Terima/Simpan → Masak → Distribusi → Evaluasi
      </text>
      <text x="22" y="210" fontSize="8.1" fill={TEXT_MUTED}>
        Normatif (sosial murni) bergeser ke Utilitarian (sosial-ekonomis) · BLU/BLUD (non-profit) vs PT/Persero (profit)
      </text>
      {isMakanan && <HighlightDot x={436} y={174} />}
    </svg>
  );
}

/* ── 5. Pemberdayaan Masyarakat (TM 5) ── */
function Pemberdayaan5TahapSvg({ part }) {
  const isPrinsip = part === 'prinsip';
  const isTahap = part === 'tahapan';
  const isStrategi = part === 'strategi';
  const isProgram = part === 'program';

  return (
    <svg viewBox="0 0 460 232" className="anfis-svg" role="img" aria-label="Diagram 5 Prinsip, 5 Tahapan Siklus, 5 Strategi, dan Program Pemberdayaan Masyarakat">
      {/* Atas: 5 Tahapan Siklus Berkelanjutan */}
      <rect x="12" y="12" width="436" height="66" rx="10" {...boxStyle(isTahap, 'rgba(16, 185, 129, 0.14)', '#475569')} />
      <text x="22" y="29" fontSize="10.2" fontWeight="700" fill={isTahap ? Y : '#6ee7b7'}>
        5 Tahapan Siklus Pemberdayaan Masyarakat (WHO 2020 · Haldane 2019)
      </text>
      <g transform="translate(22, 37)">
        {[
          ['1. Identifikasi', 'Gali Masalah'],
          ['2. Prioritisasi', 'Urgensi/Dampak'],
          ['3. Perencanaan', 'Indikator & PJ'],
          ['4. Pelaksanaan', 'Demo MP-ASI'],
          ['5. Monev', 'Ukur Praktik'],
        ].map(([t, s], idx) => (
          <g key={t} transform={`translate(${idx * 84}, 0)`}>
            <rect x="0" y="0" width="78" height="31" rx="6" fill="rgba(15, 23, 42, 0.8)" stroke={isTahap ? Y : '#475569'} />
            <text x="39" y="13" textAnchor="middle" fontSize="7.7" fontWeight="700" fill={isTahap ? Y : TEXT_LIGHT}>{t}</text>
            <text x="39" y="25" textAnchor="middle" fontSize="6.9" fill={TEXT_MUTED}>{s}</text>
          </g>
        ))}
      </g>
      {isTahap && <HighlightDot x={436} y={24} />}

      {/* Kiri Bawah: 5 Prinsip */}
      <rect x="12" y="86" width="214" height="78" rx="10" {...boxStyle(isPrinsip, 'rgba(56, 189, 248, 0.14)', '#475569')} />
      <text x="22" y="103" fontSize="10" fontWeight="700" fill={isPrinsip ? Y : '#7dd3fc'}>
        5 Prinsip Utama Pemberdayaan
      </text>
      <text x="22" y="119" fontSize="8.5" fill={TEXT_LIGHT}>
        1. Berbasis Kebutuhan · 2. Kesetaraan &amp; Kemitraan
      </text>
      <text x="22" y="134" fontSize="8.5" fill={TEXT_LIGHT}>
        3. Kemandirian · 4. Keberlanjutan
      </text>
      <text x="22" y="149" fontSize="8.5" fill={TEXT_LIGHT}>
        5. Monitoring Partisipatif (masyarakat = pelaku)
      </text>
      {isPrinsip && <HighlightDot x={214} y={98} />}

      {/* Kanan Bawah: 5 Strategi */}
      <rect x="234" y="86" width="214" height="78" rx="10" {...boxStyle(isStrategi, 'rgba(245, 158, 11, 0.14)', '#475569')} />
      <text x="244" y="103" fontSize="10" fontWeight="700" fill={isStrategi ? Y : '#fcd34d'}>
        5 Strategi Pemberdayaan Masyarakat
      </text>
      <text x="244" y="119" fontSize="8.5" fill={TEXT_LIGHT}>
        • Community Organizing &amp; Development
      </text>
      <text x="244" y="134" fontSize="8.5" fill={TEXT_LIGHT}>
        • Capacity Building (latih keterampilan kader)
      </text>
      <text x="244" y="149" fontSize="8.5" fill={TEXT_LIGHT}>
        • Partnership/Networking &amp; Community Advocacy
      </text>
      {isStrategi && <HighlightDot x={436} y={98} />}

      {/* Paling Bawah: 4 Program Nyata */}
      <rect x="12" y="172" width="436" height="48" rx="10" {...boxStyle(isProgram, 'rgba(59, 130, 246, 0.14)', '#475569')} />
      <text x="22" y="190" fontSize="10" fontWeight="700" fill={isProgram ? Y : '#93c5fd'}>
        4 Program Nyata Pemberdayaan Gizi di Indonesia
      </text>
      <text x="22" y="207" fontSize="8.7" fill={TEXT_LIGHT}>
        Posyandu · Pekarangan Pangan Lestari (P2L) · Desa Siaga · DASHAT (Dapur Sehat Atasi Stunting)
      </text>
      {isProgram && <HighlightDot x={436} y={184} />}
    </svg>
  );
}

/* ── 6. Sistem Rujukan Kesehatan & 5 Level Prevention (TM 6) ── */
function RujukanBerjenjangSvg({ part }) {
  const isLeavell = part === 'leavell';
  const isSkema = part === 'skema';
  const isJenis = part === 'jenis_arah';
  const isMedik = part === 'medik_kesmas';

  return (
    <svg viewBox="0 0 460 232" className="anfis-svg" role="img" aria-label="Diagram Sistem Rujukan Kesehatan Berjenjang dan 5 Level Prevention Leavell-Clark">
      {/* Atas: Skema Rujukan Berjenjang Indonesia */}
      <rect x="12" y="12" width="436" height="62" rx="10" {...boxStyle(isSkema, 'rgba(56, 189, 248, 0.14)', '#475569')} />
      <text x="22" y="29" fontSize="10" fontWeight="700" fill={isSkema ? Y : '#7dd3fc'}>
        Alur Rujukan Berjenjang Indonesia (FKTP → FKRTL Sekunder → FKRTL Tersier)
      </text>
      <g transform="translate(22, 37)">
        {[
          ['Masyarakat', 'Posyandu/Pustu'],
          ['FKTP', 'Puskesmas/Klinik'],
          ['RS Tipe C/D', 'Kabupaten'],
          ['RS Tipe B', 'Provinsi'],
          ['RS Tipe A', 'Subspesialis'],
        ].map(([t, s], idx) => (
          <g key={t} transform={`translate(${idx * 84}, 0)`}>
            <rect x="0" y="0" width="76" height="28" rx="5" fill="rgba(15, 23, 42, 0.82)" stroke={isSkema ? Y : '#475569'} />
            <text x="38" y="12" textAnchor="middle" fontSize="7.7" fontWeight="700" fill={isSkema ? Y : TEXT_LIGHT}>{t}</text>
            <text x="38" y="22" textAnchor="middle" fontSize="6.7" fill={TEXT_MUTED}>{s}</text>
            {idx < 4 && <text x="80" y="17" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={isSkema ? Y : '#94a3b8'}>→</text>}
          </g>
        ))}
      </g>
      {isSkema && <HighlightDot x={436} y={24} />}

      {/* Kiri Tengah: Rujukan Medik vs Kesehatan Masyarakat */}
      <rect x="12" y="82" width="214" height="76" rx="10" {...boxStyle(isMedik, 'rgba(16, 185, 129, 0.14)', '#475569')} />
      <text x="22" y="99" fontSize="9.8" fontWeight="700" fill={isMedik ? Y : '#6ee7b7'}>
        Rujukan Medik vs Kesehatan Masyarakat
      </text>
      <text x="22" y="116" fontSize="8.5" fill={TEXT_LIGHT}>
        • Medik (Kuratif): Penderita, Pengetahuan,
      </text>
      <text x="22" y="129" fontSize="8.5" fill={TEXT_LIGHT}>
        Bahan Pemeriksaan (spesimen/lab)
      </text>
      <text x="22" y="146" fontSize="8.4" fill={TEXT_MUTED}>
        • Kesmas (Prom/Prev): Teknologi, Sarana, Operasional
      </text>
      {isMedik && <HighlightDot x={214} y={94} />}

      {/* Kanan Tengah: Horizontal vs Vertikal vs Parsial */}
      <rect x="234" y="82" width="214" height="76" rx="10" {...boxStyle(isJenis, 'rgba(245, 158, 11, 0.14)', '#475569')} />
      <text x="244" y="99" fontSize="9.8" fontWeight="700" fill={isJenis ? Y : '#fcd34d'}>
        Arah Rujukan: Horizontal · Vertikal · Parsial
      </text>
      <text x="244" y="116" fontSize="8.5" fill={TEXT_LIGHT}>
        • Horizontal: 1 tingkatan (tuntas di FKTP)
      </text>
      <text x="244" y="131" fontSize="8.5" fill={TEXT_LIGHT}>
        • Vertikal: Beda tingkat (naik &amp; rujuk balik)
      </text>
      <text x="244" y="146" fontSize="8.5" fill={TEXT_LIGHT}>
        • Parsial: Kirim pasien/spesimen utk penunjang
      </text>
      {isJenis && <HighlightDot x={436} y={94} />}

      {/* Bawah: Five Levels of Prevention (Leavell & Clark) */}
      <rect x="12" y="166" width="436" height="54" rx="10" {...boxStyle(isLeavell, 'rgba(244, 63, 94, 0.14)', '#475569')} />
      <text x="22" y="183" fontSize="10" fontWeight="700" fill={isLeavell ? Y : '#fda4af'}>
        Five Levels of Prevention (Leavell &amp; Clark)
      </text>
      <text x="22" y="199" fontSize="8.5" fill={TEXT_LIGHT}>
        1. Health Promotion → 2. Specific Protection → 3. Early Diagnosis &amp; Prompt Treatment
      </text>
      <text x="22" y="212" fontSize="8.5" fill={TEXT_LIGHT}>
        → 4. Disability Limitation → 5. Rehabilitation (Pemulihan fungsi optimal)
      </text>
      {isLeavell && <HighlightDot x={436} y={178} />}
    </svg>
  );
}

/* ── 7. Wabah, KLB, Rumus AR/CFR & Surveilens Epidemiologi (TM 7) ── */
function WabahArCfrKlbSvg({ part }) {
  const isIstilah = part === 'istilah';
  const isRumus = part === 'rumus';
  const isKlb = part === 'klb';
  const isPe = part === 'pe_surveilens';

  return (
    <svg viewBox="0 0 460 232" className="anfis-svg" role="img" aria-label="Diagram Wabah, Rumus Attack Rate dan CFR, Kriteria KLB, dan Surveilens Epidemiologi">
      {/* Kiri Atas: Endemi vs Epidemi vs Pandemi vs KLB */}
      <rect x="12" y="12" width="214" height="92" rx="10" {...boxStyle(isIstilah, 'rgba(56, 189, 248, 0.14)', '#475569')} />
      <text x="22" y="29" fontSize="10" fontWeight="700" fill={isIstilah ? Y : '#7dd3fc'}>
        Endemi · Epidemi · Pandemi · KLB
      </text>
      <text x="22" y="46" fontSize="8.5" fill={TEXT_LIGHT}>
        • Endemi: Menetap konsisten di wilayah (malaria)
      </text>
      <text x="22" y="61" fontSize="8.5" fill={TEXT_LIGHT}>
        • Epidemi: Melebihi perkiraan (campak 1 kab.)
      </text>
      <text x="22" y="76" fontSize="8.5" fill={TEXT_LIGHT}>
        • Pandemi: Lintas negara/benua (COVID-19)
      </text>
      <text x="22" y="92" fontSize="8.2" fill={TEXT_MUTED}>
        • PMK 82/2014 (Wabah) · PMK 1501/2010 (Penyakit)
      </text>
      {isIstilah && <HighlightDot x={214} y={24} />}

      {/* Kanan Atas: Rumus Attack Rate & CFR */}
      <rect x="234" y="12" width="214" height="92" rx="10" {...boxStyle(isRumus, 'rgba(245, 158, 11, 0.15)', '#475569')} />
      <text x="244" y="29" fontSize="10" fontWeight="700" fill={isRumus ? Y : '#fcd34d'}>
        Indikator &amp; Rumus Epidemiologi Wabah
      </text>
      <rect x="244" y="36" width="194" height="24" rx="5" fill="rgba(15, 23, 42, 0.82)" stroke={isRumus ? Y : '#334155'} />
      <text x="341" y="51" textAnchor="middle" fontSize="8.4" fontWeight="700" fill={Y}>
        AR = (Kasus Baru ÷ Pop. Berisiko) × 100%
      </text>
      <rect x="244" y="64" width="194" height="24" rx="5" fill="rgba(15, 23, 42, 0.82)" stroke={isRumus ? Y : '#334155'} />
      <text x="341" y="79" textAnchor="middle" fontSize="8.4" fontWeight="700" fill={Y}>
        CFR = (Jumlah Mati ÷ Jumlah Kasus) × 100%
      </text>
      <text x="244" y="99" fontSize="7.9" fill={TEXT_MUTED}>
        Contoh PPT: 50/200 → AR 25% · 2/50 → CFR 4%
      </text>
      {isRumus && <HighlightDot x={436} y={24} />}

      {/* Kiri Bawah: 4 Kriteria Kerja KLB */}
      <rect x="12" y="112" width="214" height="108" rx="10" {...boxStyle(isKlb, 'rgba(244, 63, 94, 0.14)', '#475569')} />
      <text x="22" y="130" fontSize="10" fontWeight="700" fill={isKlb ? Y : '#fda4af'}>
        4 Kriteria Kerja Penetapan KLB
      </text>
      <text x="22" y="147" fontSize="8.5" fill={TEXT_LIGHT}>
        1. Timbul penyakit baru / belum dikenal
      </text>
      <text x="22" y="163" fontSize="8.5" fill={TEXT_LIGHT}>
        2. Naik terus 3 kurun waktu berturut-turut
      </text>
      <text x="22" y="179" fontSize="8.5" fill={TEXT_LIGHT}>
        3. Kasus naik ≥ 2× dibanding periode lalu
      </text>
      <text x="22" y="195" fontSize="8.5" fill={TEXT_LIGHT}>
        4. CFR naik ≥ 50% dibanding bulan lalu
      </text>
      {isKlb && <HighlightDot x={214} y={124} />}

      {/* Kanan Bawah: 9 Tahap PE & Surveilens vs Survey */}
      <rect x="234" y="112" width="214" height="108" rx="10" {...boxStyle(isPe, 'rgba(16, 185, 129, 0.14)', '#475569')} />
      <text x="244" y="130" fontSize="10" fontWeight="700" fill={isPe ? Y : '#6ee7b7'}>
        Investigasi (PPT) · 9 Tahap PE · Surveilens
      </text>
      <text x="244" y="147" fontSize="8.5" fill={TEXT_LIGHT}>
        • Variabel: Person (Siapa), Place, Time (Kapan)
      </text>
      <text x="244" y="163" fontSize="8.5" fill={TEXT_LIGHT}>
        • 9 Tahap PE: Siap → Konfirmasi → Definisi →
      </text>
      <text x="244" y="176" fontSize="8.5" fill={TEXT_LIGHT}>
        Catat → Analisis → Hipotesis → Kendali → Lapor
      </text>
      <text x="244" y="196" fontSize="8.2" fill={TEXT_MUTED}>
        • Survey = satu saat vs Surveilens = rutin menerus
      </text>
      {isPe && <HighlightDot x={436} y={124} />}
    </svg>
  );
}

/* ── 8. Gizi Masyarakat: Triple Burden, KEP, 1000 HPK & Spesifik vs Sensitif (TM 8) ── */
function GiziTriple1000HpkSvg({ part }) {
  const isTriple = part === 'triple';
  const isKep = part === 'kep_stunting';
  const isHpk = part === '1000hpk';
  const isIntervensi = part === 'spesifik_sensitif';

  return (
    <svg viewBox="0 0 460 232" className="anfis-svg" role="img" aria-label="Diagram Triple Burden, Kwashiorkor vs Marasmus, 1000 HPK, dan Intervensi Gizi Spesifik vs Sensitif">
      {/* Atas: Triple Burden + Akar Pemersatu */}
      <rect x="12" y="12" width="436" height="50" rx="10" {...boxStyle(isTriple, 'rgba(56, 189, 248, 0.14)', '#475569')} />
      <text x="22" y="29" fontSize="10" fontWeight="700" fill={isTriple ? Y : '#7dd3fc'}>
        Triple Burden of Malnutrition (GNR 2020 · Akar: Low Nutrient Density)
      </text>
      <text x="22" y="47" fontSize="8.6" fill={TEXT_LIGHT}>
        1. Undernutrition (Stunting/Wasting) · 2. Hidden Hunger (Anemia/Mikronutrien) · 3. Overnutrition (Obesitas)
      </text>
      {isTriple && <HighlightDot x={436} y={24} />}

      {/* Kiri Tengah: Kwashiorkor vs Marasmus & Stunting */}
      <rect x="12" y="70" width="214" height="86" rx="10" {...boxStyle(isKep, 'rgba(244, 63, 94, 0.14)', '#475569')} />
      <text x="22" y="88" fontSize="9.8" fontWeight="700" fill={isKep ? Y : '#fda4af'}>
        KEP Berat &amp; Tren Stunting Indonesia
      </text>
      <text x="22" y="104" fontSize="8.4" fill={TEXT_LIGHT}>
        • Kwashiorkor (Protein↓): Edema kaki, moon face
      </text>
      <text x="22" y="119" fontSize="8.4" fill={TEXT_LIGHT}>
        • Marasmus (Energi↓): Old man&apos;s face, no edema
      </text>
      <text x="22" y="135" fontSize="8.3" fill={TEXT_MUTED}>
        • Stunting (TB/U &lt;-2SD): 19,8% → Target 14,2%
      </text>
      <text x="22" y="148" fontSize="8" fill={TEXT_MUTED}>
        (2029) · UNICEF: Asupan &amp; Infeksi = sebab langsung
      </text>
      {isKep && <HighlightDot x={214} y={82} />}

      {/* Kanan Tengah: Spesifik 30% vs Sensitif 70% */}
      <rect x="234" y="70" width="214" height="86" rx="10" {...boxStyle(isIntervensi, 'rgba(16, 185, 129, 0.14)', '#475569')} />
      <text x="244" y="88" fontSize="9.8" fontWeight="700" fill={isIntervensi ? Y : '#6ee7b7'}>
        Intervensi Gizi Spesifik vs Sensitif
      </text>
      <text x="244" y="105" fontSize="8.6" fill={TEXT_LIGHT}>
        • Spesifik (~30%): Sektor kesehatan, sebab
      </text>
      <text x="244" y="118" fontSize="8.4" fill={TEXT_MUTED}>
        langsung (PMT, TTD, IMD, ASIx, MP-ASI, Zink)
      </text>
      <text x="244" y="135" fontSize="8.6" fill={TEXT_LIGHT}>
        • Sensitif (~70%): Lintas sektor, sebab tak
      </text>
      <text x="244" y="148" fontSize="8.4" fill={TEXT_MUTED}>
        langsung (Air bersih, sanitasi, KB, fortifikasi)
      </text>
      {isIntervensi && <HighlightDot x={436} y={82} />}

      {/* Bawah: 1000 HPK (280 + 180 + 540 Hari) */}
      <rect x="12" y="164" width="436" height="56" rx="10" {...boxStyle(isHpk, 'rgba(245, 158, 11, 0.15)', '#475569')} />
      <text x="22" y="181" fontSize="10" fontWeight="700" fill={isHpk ? Y : '#fcd34d'}>
        1000 Hari Pertama Kehidupan (1000 HPK) &amp; 4 Target Kunci
      </text>
      <g transform="translate(22, 188)">
        <rect x="0" y="0" width="136" height="24" rx="5" fill="rgba(15, 23, 42, 0.82)" stroke={isHpk ? Y : '#475569'} />
        <text x="68" y="15" textAnchor="middle" fontSize="8" fontWeight="700" fill={isHpk ? Y : TEXT_LIGHT}>Hamil 280 hr · ANC ≥6×/2×USG</text>

        <rect x="144" y="0" width="130" height="24" rx="5" fill="rgba(15, 23, 42, 0.82)" stroke={isHpk ? Y : '#475569'} />
        <text x="209" y="15" textAnchor="middle" fontSize="8" fontWeight="700" fill={isHpk ? Y : TEXT_LIGHT}>0–6 bln: 180 hr (IMD+ASIx)</text>

        <rect x="282" y="0" width="134" height="24" rx="5" fill="rgba(15, 23, 42, 0.82)" stroke={isHpk ? Y : '#475569'} />
        <text x="349" y="15" textAnchor="middle" fontSize="8" fontWeight="700" fill={isHpk ? Y : TEXT_LIGHT}>6–24 bln: 540 hr (MP-ASI)</text>
      </g>
      {isHpk && <HighlightDot x={436} y={176} />}
    </svg>
  );
}

/* ── 9. Paradigma Sehat, Teori H.L. Blum, GERMAS, PHBS & Anemia MUDAH (TM 8) ── */
function HlBlumGermasSvg({ part }) {
  const isBlum = part === 'hl_blum';
  const isAnemia = part === 'anemia_mudah';
  const isGermas = part === 'germas_phbs';
  const isAksi = part === 'aksi_bergizi' || part === 'obesitas';

  return (
    <svg viewBox="0 0 460 232" className="anfis-svg" role="img" aria-label="Diagram Teori H.L. Blum 1974, GERMAS, AKSI Bergizi, dan Pencegahan Anemia MUDAH">
      {/* Kiri Atas: Teori H.L. Blum (1974) */}
      <rect x="12" y="12" width="214" height="96" rx="10" {...boxStyle(isBlum, 'rgba(56, 189, 248, 0.14)', '#475569')} />
      <text x="22" y="30" fontSize="10" fontWeight="700" fill={isBlum ? Y : '#7dd3fc'}>
        Paradigma Sehat &amp; Teori H.L. Blum (1974)
      </text>
      <text x="22" y="47" fontSize="8.5" fill={TEXT_LIGHT}>
        4 Determinan Derajat Kesehatan:
      </text>
      <text x="22" y="62" fontSize="8.5" fill={TEXT_LIGHT}>
        1. Lingkungan (terbesar) · 2. Perilaku
      </text>
      <text x="22" y="77" fontSize="8.5" fill={TEXT_LIGHT}>
        3. Pelayanan Kesehatan · 4. Genetik/Keturunan
      </text>
      <text x="22" y="96" fontSize="8.1" fill={TEXT_MUTED}>
        Upaya: Promotif · Preventif · Kuratif · Rehabilitatif
      </text>
      {isBlum && <HighlightDot x={214} y={24} />}

      {/* Kanan Atas: Cut-off Hb & Pencegahan Anemia MUDAH */}
      <rect x="234" y="12" width="214" height="96" rx="10" {...boxStyle(isAnemia, 'rgba(244, 63, 94, 0.14)', '#475569')} />
      <text x="244" y="30" fontSize="10" fontWeight="700" fill={isAnemia ? Y : '#fda4af'}>
        Anemia: Cut-off Hb &amp; Strategi MUDAH
      </text>
      <text x="244" y="47" fontSize="8.4" fill={TEXT_LIGHT}>
        • Hb: Balita &amp; Bumil &lt;11 · Anak &amp; WUS &lt;12 ·
      </text>
      <text x="244" y="60" fontSize="8.4" fill={TEXT_LIGHT}>
        Laki-laki Dewasa &lt;13 g/dL (Bumil 48,9%)
      </text>
      <text x="244" y="76" fontSize="8.3" fill={TEXT_LIGHT}>
        • M(TTD) · U(Air jeruk/putih) · D(Vit C)
      </text>
      <text x="244" y="90" fontSize="8.3" fill={TEXT_MUTED}>
        • A(Asupan Fe) · H(Hindari teh/kopi/susu)
      </text>
      {isAnemia && <HighlightDot x={436} y={24} />}

      {/* Kiri Bawah: 7 Langkah GERMAS & PHBS Sekolah */}
      <rect x="12" y="116" width="214" height="104" rx="10" {...boxStyle(isGermas, 'rgba(16, 185, 129, 0.14)', '#475569')} />
      <text x="22" y="134" fontSize="10" fontWeight="700" fill={isGermas ? Y : '#6ee7b7'}>
        7 Kegiatan GERMAS &amp; 10 PHBS Sekolah
      </text>
      <text x="22" y="151" fontSize="8.5" fill={TEXT_LIGHT}>
        • Aktivitas fisik · Makan sayur &amp; buah
      </text>
      <text x="22" y="166" fontSize="8.5" fill={TEXT_LIGHT}>
        • Tidak merokok · Tidak minum alkohol
      </text>
      <text x="22" y="181" fontSize="8.5" fill={TEXT_LIGHT}>
        • Cek rutin · Bersih lingkungan · Jamban sehat
      </text>
      <text x="22" y="199" fontSize="8.2" fill={TEXT_MUTED}>
        • PHBS: CTPS, jajanan sehat, PSN, timbang BB/TB
      </text>
      {isGermas && <HighlightDot x={214} y={128} />}

      {/* Kanan Bawah: 4 Pilar AKSI Bergizi & Obesitas SKI 2023 */}
      <rect x="234" y="116" width="214" height="104" rx="10" {...boxStyle(isAksi, 'rgba(245, 158, 11, 0.14)', '#475569')} />
      <text x="244" y="134" fontSize="10" fontWeight="700" fill={isAksi ? Y : '#fcd34d'}>
        4 Pilar AKSI Bergizi &amp; Obesitas SKI 2023
      </text>
      <text x="244" y="151" fontSize="8.5" fill={TEXT_LIGHT}>
        • AKSI (1 hr/mgg): Senam, Sarapan Bergizi,
      </text>
      <text x="244" y="165" fontSize="8.5" fill={TEXT_LIGHT}>
        Edukasi Gizi, Minum TTD Remaja Putri
      </text>
      <text x="244" y="183" fontSize="8.4" fill={TEXT_MUTED}>
        • Obesitas Anak SKI 2023: 19,7% (5–12 th) · 16%
      </text>
      <text x="244" y="198" fontSize="8.4" fill={TEXT_MUTED}>
        • 4 Prinsip: Makan, Fisik, Emosi/Stres, Tidur
      </text>
      {isAksi && <HighlightDot x={436} y={128} />}
    </svg>
  );
}

export const IKM_DIAGRAM_META = [
  { id: 'manajemen_6m_poace', tm: 1, title: '1. 6M, POACE & Sistem Yankes', defaultPart: 'poace', label: 'Unsur 6M, Siklus POACE & Alur Input–Impact (TM 1)' },
  { id: 'posyandu_5meja_ilp', tm: 2, title: '2. 5 Meja Posyandu, PTM, Remaja & ILP', defaultPart: '5meja', label: '5 Meja Posyandu, Posbindu PTM, Remaja & ILP (TM 2)' },
  { id: 'puskesmas_basicsix', tm: 3, title: '3. 6 Prinsip, Basic Six & Gizi Puskesmas', defaultPart: 'basic6', label: 'Basic Six Programs, UPGK/UPGI/SKPG & P1–P3 (TM 3)' },
  { id: 'rs_pagt_makanan', tm: 4, title: '4. RS, 4 Langkah PAGT & Makanan RS', defaultPart: 'pagt', label: '4 Langkah PAGT (ADIME) & 3 Sistem Makanan RS (TM 4)' },
  { id: 'pemberdayaan_5tahap', tm: 5, title: '5. 5 Tahapan & Strategi Pemberdayaan', defaultPart: 'tahapan', label: 'Siklus 5 Tahapan, 5 Prinsip & DASHAT/P2L (TM 5)' },
  { id: 'rujukan_berjenjang', tm: 6, title: '6. Rujukan Berjenjang & Leavell-Clark', defaultPart: 'skema', label: 'Alur Rujukan FKTP–FKRTL & 5 Level Prevention (TM 6)' },
  { id: 'wabah_ar_cfr_klb', tm: 7, title: '7. Rumus AR/CFR, KLB & Surveilens', defaultPart: 'rumus', label: 'Attack Rate, CFR, 4 Kriteria KLB & 9 Tahap PE (TM 7)' },
  { id: 'gizi_triple_1000hpk', tm: 8, title: '8. Triple Burden, KEP & 1000 HPK', defaultPart: '1000hpk', label: 'Triple Burden, Kwashiorkor/Marasmus & 1000 HPK (TM 8)' },
  { id: 'hl_blum_germas', tm: 8, title: '9. Teori H.L. Blum, GERMAS & MUDAH', defaultPart: 'hl_blum', label: 'Teori H.L. Blum (1974), GERMAS, AKSI & Anemia (TM 8)' },
];

const DIAGRAM_COMPONENTS = {
  manajemen_6m_poace: Manajemen6mPoaceSvg,
  posyandu_5meja_ilp: Posyandu5MejaIlpSvg,
  puskesmas_basicsix: PuskesmasBasicSixSvg,
  rs_pagt_makanan: RsPagtMakananSvg,
  pemberdayaan_5tahap: Pemberdayaan5TahapSvg,
  rujukan_berjenjang: RujukanBerjenjangSvg,
  wabah_ar_cfr_klb: WabahArCfrKlbSvg,
  gizi_triple_1000hpk: GiziTriple1000HpkSvg,
  hl_blum_germas: HlBlumGermasSvg,
};

export default function IkmVisual({ question, diagramId, part, label, isRevealed = false }) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const v = question?.visual || (diagramId ? { diagram: diagramId, part, label } : null);
  if (!v) return null;

  const DiagramComp = DIAGRAM_COMPONENTS[v.diagram];
  if (!DiagramComp) return null;

  return (
    <figure className="anfis-vis-card" aria-label={`Ilustrasi konsep IKM: ${v.label || v.diagram}`}>
      <div className="anfis-vis-head">
        <div className="anfis-vis-legend">
          <span className="anfis-vis-dot" aria-hidden="true" />
          <span className="anfis-vis-status">
            {isRevealed ? v.label : 'Bagian bertanda kuning menyoroti konsep IKM yang sedang diuji'}
          </span>
        </div>
        <div className="anfis-vis-actions">
          <button
            type="button"
            className="anfis-vis-zoom-btn"
            onClick={() => setZoomOpen(true)}
            aria-label="Perbesar diagram SVG IKM"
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
            SVG IKM · PPT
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
        title={isRevealed ? (v.label || 'Diagram SVG IKM · PPT') : 'Diagram SVG IKM · PPT'}
        subtitle="Gunakan tombol + / − untuk memperbesar hingga 220% · tekan Esc untuk menutup"
      >
        <DiagramComp part={v.part} isRevealed={isRevealed} />
      </VisualZoomModal>
    </figure>
  );
}
