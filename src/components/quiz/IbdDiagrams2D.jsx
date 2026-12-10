// src/components/quiz/IbdDiagrams2D.jsx
// Ilustrasi SVG 2D khusus Ilmu Biomedik Dasar (IBD) + delegasi ke AnfisDiagram2D untuk 42 diagram anatomi umum.
// Bagian yang ditanyakan selalu disorot kuning terang (#facc15) dan legenda nama ilmiah dibuka setelah jawab (showLegend).
import { useState } from 'react';
import AnfisDiagram2D from './AnfisDiagrams2D';

const Y = '#facc15';
const Y_SOFT = 'rgba(250, 204, 21, 0.28)';
const Y_STROKE = '#ca8a04';
const BASE_FILL = 'rgba(148, 163, 184, 0.16)';
const BASE_FILL_ALT = 'rgba(148, 163, 184, 0.28)';
const BASE_STROKE = '#64748b';
const TEXT_MUTED = '#94a3b8';
const TEXT_LIGHT = '#e2e8f0';

function hl(part, ...targets) {
  const active = targets.includes(part);
  return {
    fill: active ? Y : BASE_FILL,
    stroke: active ? Y_STROKE : BASE_STROKE,
    strokeWidth: active ? 2.4 : 1.35,
    filter: active ? 'url(#ibd-glow)' : undefined,
  };
}

function GlowDefs() {
  return (
    <defs>
      <filter id="ibd-glow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="0" stdDeviation="3.4" floodColor="#facc15" floodOpacity="0.72" />
      </filter>
    </defs>
  );
}

function BloodTypingAboDiagram({ part }) {
  const isAgg = (key) => part === key || part === 'agglutination';
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram uji kartu golongan darah ABO dan Rhesus">
      <GlowDefs />
      <rect x="20" y="24" width="380" height="172" rx="14" fill="rgba(15,23,42,0.75)" stroke={BASE_STROKE} strokeWidth="1.5" />
      <text x="210" y="45" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={TEXT_LIGHT}>
        Kartu Uji Aglutinasi Slide — Serum Antisera
      </text>

      {[
        { key: 'anti_a', x: 70, title: 'Anti-A', color: '#38bdf8', clumped: true },
        { key: 'anti_b', x: 162, title: 'Anti-B', color: '#facc15', clumped: false },
        { key: 'anti_ab', x: 254, title: 'Anti-AB', color: '#a855f7', clumped: true },
        { key: 'anti_d', x: 346, title: 'Anti-D (Rh)', color: '#fb7185', clumped: true },
      ].map((well) => {
        const active = part === well.key || (well.clumped && part === 'agglutination') || (!well.clumped && part === 'negative');
        return (
          <g key={well.key}>
            <rect
              x={well.x - 36}
              y={58}
              width={72}
              height={118}
              rx={10}
              fill={active ? Y_SOFT : BASE_FILL}
              stroke={active ? Y : BASE_STROKE}
              strokeWidth={active ? 2.4 : 1.3}
              filter={active ? 'url(#ibd-glow)' : undefined}
            />
            <text x={well.x} y={76} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={active ? Y : well.color}>
              {well.title}
            </text>
            <circle cx={well.x} cy={120} r="25" fill="rgba(255,255,255,0.06)" stroke={active ? Y : BASE_STROKE} strokeWidth="1.4" />
            {well.clumped ? (
              <g fill="#ef4444" stroke={isAgg(well.key) ? Y : '#991b1b'} strokeWidth="0.9">
                <circle cx={well.x - 9} cy={112} r="4.8" />
                <circle cx={well.x + 8} cy={115} r="5.4" />
                <circle cx={well.x - 2} cy={127} r="6.2" />
                <circle cx={well.x + 11} cy={129} r="4.2" />
                <circle cx={well.x - 11} cy={125} r="3.8" />
              </g>
            ) : (
              <circle cx={well.x} cy={120} r="18" fill="rgba(239,68,68,0.48)" />
            )}
            <text x={well.x} y={164} textAnchor="middle" fontSize="9.5" fill={active ? Y : TEXT_MUTED}>
              {well.clumped ? 'Aglutinasi (+)' : 'Homogen (−)'}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function ImmunityDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Skema sistem imun non-spesifik dan spesifik">
      <GlowDefs />
      <text x="210" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={TEXT_LIGHT}>
        Pertahanan Tubuh: Imunitas Non-Spesifik (Innate) → Spesifik (Adaptive)
      </text>

      <rect x="20" y="42" width="115" height="68" rx="10" {...hl(part, 'innate_barrier')} />
      <text x="77" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={part === 'innate_barrier' ? '#0f172a' : TEXT_LIGHT}>Lini 1: Barier</text>
      <text x="77" y="81" textAnchor="middle" fontSize="9" fill={part === 'innate_barrier' ? '#1e293b' : TEXT_MUTED}>Kulit, Mukosa, Lisozim</text>
      <text x="77" y="95" textAnchor="middle" fontSize="9" fill={part === 'innate_barrier' ? '#1e293b' : TEXT_MUTED}>Asam Lambung, Batuk</text>

      <rect x="20" y="130" width="115" height="68" rx="10" {...hl(part, 'phagocyte')} />
      <text x="77" y="152" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={part === 'phagocyte' ? '#0f172a' : TEXT_LIGHT}>Lini 2: Seluler Innate</text>
      <text x="77" y="169" textAnchor="middle" fontSize="9" fill={part === 'phagocyte' ? '#1e293b' : TEXT_MUTED}>Neutrofil &amp; Makrofag</text>
      <text x="77" y="183" textAnchor="middle" fontSize="9" fill={part === 'phagocyte' ? '#1e293b' : TEXT_MUTED}>Inflamasi (Rubor-Dolor)</text>

      <path d="M 140 112 L 166 112" stroke={TEXT_MUTED} strokeWidth="2.2" markerEnd="url(#arr)" />

      <rect x="172" y="42" width="115" height="68" rx="10" {...hl(part, 't_cell')} />
      <text x="229" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={part === 't_cell' ? '#0f172a' : TEXT_LIGHT}>Limfosit T (Timus)</text>
      <text x="229" y="81" textAnchor="middle" fontSize="9" fill={part === 't_cell' ? '#1e293b' : TEXT_MUTED}>CD4+ Helper &amp; CD8+ Killer</text>
      <text x="229" y="95" textAnchor="middle" fontSize="9" fill={part === 't_cell' ? '#1e293b' : TEXT_MUTED}>Imunitas Seluler</text>

      <rect x="172" y="130" width="115" height="68" rx="10" {...hl(part, 'b_cell')} />
      <text x="229" y="152" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={part === 'b_cell' ? '#0f172a' : TEXT_LIGHT}>Limfosit B → Plasma</text>
      <text x="229" y="169" textAnchor="middle" fontSize="9" fill={part === 'b_cell' ? '#1e293b' : TEXT_MUTED}>Diferensiasi Sel Plasma</text>
      <text x="229" y="183" textAnchor="middle" fontSize="9" fill={part === 'b_cell' ? '#1e293b' : TEXT_MUTED}>Imunitas Humoral</text>

      <rect x="306" y="42" width="96" height="68" rx="10" {...hl(part, 'antibody')} />
      <text x="354" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={part === 'antibody' ? '#0f172a' : TEXT_LIGHT}>Antibodi (Ig)</text>
      <text x="354" y="81" textAnchor="middle" fontSize="9" fill={part === 'antibody' ? '#1e293b' : TEXT_MUTED}>IgM (Akut Primer)</text>
      <text x="354" y="95" textAnchor="middle" fontSize="9" fill={part === 'antibody' ? '#1e293b' : TEXT_MUTED}>IgG, IgA, IgE, IgD</text>

      <rect x="306" y="130" width="96" height="68" rx="10" {...hl(part, 'memory_cell')} />
      <text x="354" y="152" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={part === 'memory_cell' ? '#0f172a' : TEXT_LIGHT}>Sel Memori</text>
      <text x="354" y="169" textAnchor="middle" fontSize="9" fill={part === 'memory_cell' ? '#1e293b' : TEXT_MUTED}>Respons Sekunder</text>
      <text x="354" y="183" textAnchor="middle" fontSize="9" fill={part === 'memory_cell' ? '#1e293b' : TEXT_MUTED}>Dasar Vaksinasi</text>
    </svg>
  );
}

function FluidOsmosisDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Kompartemen cairan tubuh dan tonisitas sel">
      <GlowDefs />
      <text x="118" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill={TEXT_LIGHT}>Kompartemen Cairan (60% BB)</text>
      <rect x="22" y="36" width="95" height="156" rx="10" {...hl(part, 'icf')} />
      <text x="69" y="102" textAnchor="middle" fontSize="12" fontWeight="700" fill={part === 'icf' ? '#0f172a' : TEXT_LIGHT}>ICF</text>
      <text x="69" y="120" textAnchor="middle" fontSize="10" fill={part === 'icf' ? '#1e293b' : TEXT_MUTED}>~40% BB (K⁺ tinggi)</text>

      <rect x="124" y="36" width="92" height="106" rx="10" {...hl(part, 'interstitial')} />
      <text x="170" y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill={part === 'interstitial' ? '#0f172a' : TEXT_LIGHT}>Interstisial</text>
      <text x="170" y="99" textAnchor="middle" fontSize="9.5" fill={part === 'interstitial' ? '#1e293b' : TEXT_MUTED}>~15% BB (ECF)</text>

      <rect x="124" y="148" width="92" height="44" rx="10" {...hl(part, 'plasma')} />
      <text x="170" y="169" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={part === 'plasma' ? '#0f172a' : TEXT_LIGHT}>Plasma Darah</text>
      <text x="170" y="184" textAnchor="middle" fontSize="9" fill={part === 'plasma' ? '#1e293b' : TEXT_MUTED}>~5% BB (Na⁺/Albumin)</text>

      <text x="318" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill={TEXT_LIGHT}>Efek Osmolaritas pada Eritrosit</text>
      {[
        { key: 'hypotonic', y: 40, label: 'Hipotonik (<285)', sub: 'Air masuk → Sel bengkak/lisis', rx: 22 },
        { key: 'isotonic', y: 96, label: 'Isotonik (NaCl 0,9%)', sub: 'Seimbang → Bentuk bikonkaf normal', rx: 16 },
        { key: 'hypertonic', y: 152, label: 'Hipertonik (>295)', sub: 'Air keluar → Sel mengkerut (krenasi)', rx: 10 },
      ].map((row) => (
        <g key={row.key}>
          <rect x="234" y={row.y} width="168" height="46" rx="9" {...hl(part, row.key)} />
          <circle cx="258" cy={row.y + 23} r={row.rx} fill="#ef4444" stroke="#fee2e2" strokeWidth="1" opacity="0.85" />
          <text x="284" y={row.y + 20} fontSize="10" fontWeight="700" fill={part === row.key ? '#0f172a' : TEXT_LIGHT}>{row.label}</text>
          <text x="284" y={row.y + 34} fontSize="8.5" fill={part === row.key ? '#1e293b' : TEXT_MUTED}>{row.sub}</text>
        </g>
      ))}
    </svg>
  );
}

function AcidBaseAgdDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Peta keseimbangan asam-basa AGD dan kompensasi">
      <GlowDefs />
      <rect x="22" y="16" width="176" height="46" rx="10" {...hl(part, 'lung_reg')} />
      <text x="110" y="36" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={part === 'lung_reg' ? '#0f172a' : TEXT_LIGHT}>Paru (Regulasi Cepat)</text>
      <text x="110" y="51" textAnchor="middle" fontSize="9" fill={part === 'lung_reg' ? '#1e293b' : TEXT_MUTED}>Atur PaCO₂ (35–45 mmHg)</text>

      <rect x="222" y="16" width="176" height="46" rx="10" {...hl(part, 'kidney_reg')} />
      <text x="310" y="36" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={part === 'kidney_reg' ? '#0f172a' : TEXT_LIGHT}>Ginjal (Regulasi Lambat)</text>
      <text x="310" y="51" textAnchor="middle" fontSize="9" fill={part === 'kidney_reg' ? '#1e293b' : TEXT_MUTED}>Reabsorpsi HCO₃⁻ (22–26) &amp; H⁺</text>

      {[
        { key: 'resp_acidosis', x: 22, y: 78, title: 'Asidosis Respiratorik', line: 'pH ↓ (<7,35) · PaCO₂ ↑ (>45)' },
        { key: 'resp_alkalosis', x: 222, y: 78, title: 'Alkalosis Respiratorik', line: 'pH ↑ (>7,45) · PaCO₂ ↓ (<35)' },
        { key: 'met_acidosis', x: 22, y: 146, title: 'Asidosis Metabolik', line: 'pH ↓ (<7,35) · HCO₃⁻ ↓ (<22)' },
        { key: 'met_alkalosis', x: 222, y: 146, title: 'Alkalosis Metabolik', line: 'pH ↑ (>7,45) · HCO₃⁻ ↑ (>26)' },
      ].map((c) => (
        <g key={c.key}>
          <rect x={c.x} y={c.y} width="176" height="58" rx="10" {...hl(part, c.key)} />
          <text x={c.x + 88} y={c.y + 24} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={part === c.key ? '#0f172a' : TEXT_LIGHT}>{c.title}</text>
          <text x={c.x + 88} y={c.y + 42} textAnchor="middle" fontSize="9.5" fill={part === c.key ? '#1e293b' : TEXT_MUTED}>{c.line}</text>
        </g>
      ))}
    </svg>
  );
}

function ThermoregulationDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Integrasi termoregulasi dan barorefleks homeostasis">
      <GlowDefs />
      <rect x="130" y="14" width="160" height="44" rx="10" {...hl(part, 'hypothalamus_thermo')} />
      <text x="210" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill={part === 'hypothalamus_thermo' ? '#0f172a' : TEXT_LIGHT}>Hipotalamus &amp; Medula</text>
      <text x="210" y="49" textAnchor="middle" fontSize="9" fill={part === 'hypothalamus_thermo' ? '#1e293b' : TEXT_MUTED}>Set-Point Suhu &amp; Tekanan Darah</text>

      <rect x="18" y="76" width="122" height="58" rx="10" {...hl(part, 'vasodilation')} />
      <text x="79" y="99" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={part === 'vasodilation' ? '#0f172a' : TEXT_LIGHT}>Vasodilatasi Kulit</text>
      <text x="79" y="116" textAnchor="middle" fontSize="9" fill={part === 'vasodilation' ? '#1e293b' : TEXT_MUTED}>Radiasi &amp; Konveksi↑</text>

      <rect x="18" y="146" width="122" height="58" rx="10" {...hl(part, 'sweat_evaporation')} />
      <text x="79" y="169" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={part === 'sweat_evaporation' ? '#0f172a' : TEXT_LIGHT}>Keringat Ekrin</text>
      <text x="79" y="186" textAnchor="middle" fontSize="9" fill={part === 'sweat_evaporation' ? '#1e293b' : TEXT_MUTED}>Evaporasi + ADH Ginjal</text>

      <rect x="280" y="76" width="122" height="58" rx="10" {...hl(part, 'vasoconstriction')} />
      <text x="341" y="99" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={part === 'vasoconstriction' ? '#0f172a' : TEXT_LIGHT}>Vasokonstriksi</text>
      <text x="341" y="116" textAnchor="middle" fontSize="9" fill={part === 'vasoconstriction' ? '#1e293b' : TEXT_MUTED}>Piloereksi &amp; Hemat Panas</text>

      <rect x="280" y="146" width="122" height="58" rx="10" {...hl(part, 'shivering')} />
      <text x="341" y="169" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={part === 'shivering' ? '#0f172a' : TEXT_LIGHT}>Menggigil + T3/T4</text>
      <text x="341" y="186" textAnchor="middle" fontSize="9" fill={part === 'shivering' ? '#1e293b' : TEXT_MUTED}>Termogenesis Otot ATP</text>

      <rect x="150" y="96" width="120" height="84" rx="10" {...hl(part, 'baroreceptor_loop')} />
      <text x="210" y="126" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={part === 'baroreceptor_loop' ? '#0f172a' : TEXT_LIGHT}>Barorefleks &amp; CO</text>
      <text x="210" y="143" textAnchor="middle" fontSize="9" fill={part === 'baroreceptor_loop' ? '#1e293b' : TEXT_MUTED}>Sinus Karotikus &amp; Aorta</text>
      <text x="210" y="159" textAnchor="middle" fontSize="9" fill={part === 'baroreceptor_loop' ? '#1e293b' : TEXT_MUTED}>Simpatis vs Vagus (HR×SV)</text>
    </svg>
  );
}

function MenstrualCycleDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Siklus ovarium dan endometrium 28 hari">
      <GlowDefs />
      <text x="210" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={TEXT_LIGHT}>Siklus Menstruasi &amp; Ovarium 28 Hari</text>

      <rect x="20" y="38" width="150" height="62" rx="10" {...hl(part, 'follicular')} />
      <text x="95" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={part === 'follicular' ? '#0f172a' : TEXT_LIGHT}>Fase Folikular (H1–13)</text>
      <text x="95" y="81" textAnchor="middle" fontSize="9" fill={part === 'follicular' ? '#1e293b' : TEXT_MUTED}>FSH matangkan folikel → E2↑</text>

      <rect x="178" y="38" width="84" height="62" rx="10" {...hl(part, 'lh_surge', 'ovulation')} />
      <text x="220" y="62" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={(part === 'lh_surge' || part === 'ovulation') ? '#0f172a' : TEXT_LIGHT}>Hari ke-14</text>
      <text x="220" y="79" textAnchor="middle" fontSize="9" fill={(part === 'lh_surge' || part === 'ovulation') ? '#1e293b' : TEXT_MUTED}>LH Surge + Ovulasi</text>

      <rect x="270" y="38" width="130" height="62" rx="10" {...hl(part, 'luteal')} />
      <text x="335" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={part === 'luteal' ? '#0f172a' : TEXT_LIGHT}>Fase Luteal (H15–28)</text>
      <text x="335" y="81" textAnchor="middle" fontSize="9" fill={part === 'luteal' ? '#1e293b' : TEXT_MUTED}>Korpus Luteum → Progesteron↑</text>

      <rect x="20" y="122" width="108" height="72" rx="10" {...hl(part, 'menstrual_phase')} />
      <text x="74" y="152" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={part === 'menstrual_phase' ? '#0f172a' : TEXT_LIGHT}>Fase Menstruasi</text>
      <text x="74" y="169" textAnchor="middle" fontSize="9" fill={part === 'menstrual_phase' ? '#1e293b' : TEXT_MUTED}>Hari 1–5 (Peluruhan)</text>

      <rect x="136" y="122" width="126" height="72" rx="10" {...hl(part, 'proliferative')} />
      <text x="199" y="152" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={part === 'proliferative' ? '#0f172a' : TEXT_LIGHT}>Fase Proliferatif</text>
      <text x="199" y="169" textAnchor="middle" fontSize="9" fill={part === 'proliferative' ? '#1e293b' : TEXT_MUTED}>Hari 6–14 (Dominan Estrogen)</text>

      <rect x="270" y="122" width="130" height="72" rx="10" {...hl(part, 'secretory')} />
      <text x="335" y="152" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={part === 'secretory' ? '#0f172a' : TEXT_LIGHT}>Fase Sekretori</text>
      <text x="335" y="169" textAnchor="middle" fontSize="9" fill={part === 'secretory' ? '#1e293b' : TEXT_MUTED}>Hari 15–28 (Siap Implantasi)</text>
    </svg>
  );
}

function CellTransportDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Transpor membran sel, organel, dan genetika kromosom">
      <GlowDefs />
      {[
        { key: 'membrane_transport', x: 18, y: 24, t: 'Difusi / Osmosis / Pompa Na⁺-K⁺', s: 'Fosfolipid bilayer selektif' },
        { key: 'sglt1_glut', x: 214, y: 24, t: 'SGLT-1, GLUT-5 & GLUT-4', s: 'Absorpsi enterosit & ambilan otot' },
        { key: 'rer_golgi', x: 18, y: 88, t: 'RE Kasar → Badan Golgi', s: 'Sintesis, glikosilasi & sekresi protein' },
        { key: 'mitochondria_atp', x: 214, y: 88, t: 'Mitokondria (ATP)', s: 'Siklus Krebs & fosforilasi oksidatif' },
        { key: 'chromosome_parts', x: 18, y: 152, t: 'Kromosom (44A + XX/XY)', s: 'Kromatid, sentromer, lengan p & q' },
        { key: 'nondisjunction', x: 214, y: 152, t: 'Mendel & Non-Mendel', s: 'Segregasi, pindah silang & nondisjunction' },
      ].map((b) => (
        <g key={b.key}>
          <rect x={b.x} y={b.y} width="188" height="50" rx="10" {...hl(part, b.key)} />
          <text x={b.x + 94} y={b.y + 22} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={part === b.key ? '#0f172a' : TEXT_LIGHT}>{b.t}</text>
          <text x={b.x + 94} y={b.y + 38} textAnchor="middle" fontSize="8.8" fill={part === b.key ? '#1e293b' : TEXT_MUTED}>{b.s}</text>
        </g>
      ))}
    </svg>
  );
}

function ActionPotentialDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Grafik potensial aksi neuron dan transmisi sinaps">
      <GlowDefs />
      <line x1="46" y1="26" x2="46" y2="188" stroke={BASE_STROKE} strokeWidth="1.6" />
      <line x1="46" y1="188" x2="394" y2="188" stroke={BASE_STROKE} strokeWidth="1.6" />
      <line x1="46" y1="142" x2="394" y2="142" stroke={BASE_STROKE} strokeDasharray="4 4" strokeWidth="1" />
      <text x="16" y="146" fontSize="9" fill={TEXT_MUTED}>-55mV</text>
      <text x="16" y="166" fontSize="9" fill={TEXT_MUTED}>-70mV</text>
      <text x="16" y="42" fontSize="9" fill={TEXT_MUTED}>+30mV</text>

      <path
        d="M 50 162 L 106 162 L 136 142 L 166 40 L 204 162 L 236 178 L 284 162 L 380 162"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {[
        { key: 'resting_potential', x: 78, y: 162, lbl: 'Istirahat (-70 mV)' },
        { key: 'threshold', x: 136, y: 142, lbl: 'Ambang (-55 mV)' },
        { key: 'depolarization_na', x: 162, y: 66, lbl: 'Na⁺ Masuk (Depolarisasi)' },
        { key: 'repolarization_k', x: 196, y: 108, lbl: 'K⁺ Keluar (Repolarisasi)' },
        { key: 'hyperpolarization', x: 236, y: 178, lbl: 'Hiperpolarisasi' },
        { key: 'synapse_ca', x: 334, y: 112, lbl: 'Sinaps: Ca²⁺ → ACh' },
      ].map((pt) => {
        const active = part === pt.key;
        return (
          <g key={pt.key}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r={active ? 8 : 5}
              fill={active ? Y : BASE_FILL_ALT}
              stroke={active ? Y_STROKE : BASE_STROKE}
              strokeWidth="2"
              filter={active ? 'url(#ibd-glow)' : undefined}
            />
            <text
              x={pt.x}
              y={pt.y > 150 ? pt.y + 18 : pt.y - 12}
              textAnchor="middle"
              fontSize="8.8"
              fontWeight={active ? '700' : '500'}
              fill={active ? Y : TEXT_MUTED}
            >
              {pt.lbl}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function EndocrineMessengerDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Mekanisme reseptor hormon dan umpan balik endokrin">
      <GlowDefs />
      {[
        { key: 'gpcr_camp', x: 18, y: 24, t: 'Jalur cAMP (Reseptor GPCR)', s: 'TSH, ACTH, FSH/LH, Glukagon, ADH-V2' },
        { key: 'ip3_dag', x: 214, y: 24, t: 'Jalur IP3–DAG (Ca²⁺ / PKC)', s: 'TRH, GnRH, Oksitosin, Angiotensin II' },
        { key: 'tyrosine_jak', x: 18, y: 88, t: 'Tirosin Kinase & JAK-STAT', s: 'Insulin (TK) & GH / Prolaktin (JAK)' },
        { key: 'intracellular_steroid', x: 214, y: 88, t: 'Reseptor Intraseluler (DNA)', s: 'Steroid (Kortisol, Estrogen) & T3/T4' },
        { key: 'negative_feedback', x: 18, y: 152, t: 'Umpan Balik Negatif (Utama)', s: 'T3/T4 ↑ menekan TRH & TSH' },
        { key: 'positive_feedback', x: 214, y: 152, t: 'Umpan Balik Positif (Khusus)', s: 'Oksitosin Persalinan & LH Surge' },
      ].map((b) => (
        <g key={b.key}>
          <rect x={b.x} y={b.y} width="188" height="50" rx="10" {...hl(part, b.key)} />
          <text x={b.x + 94} y={b.y + 22} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={part === b.key ? '#0f172a' : TEXT_LIGHT}>{b.t}</text>
          <text x={b.x + 94} y={b.y + 38} textAnchor="middle" fontSize="8.8" fill={part === b.key ? '#1e293b' : TEXT_MUTED}>{b.s}</text>
        </g>
      ))}
    </svg>
  );
}

const CUSTOM_IBD_DIAGRAMS = {
  blood_typing_abo: BloodTypingAboDiagram,
  immunity_innate_adaptive: ImmunityDiagram,
  fluid_compartments_osmosis: FluidOsmosisDiagram,
  acid_base_agd: AcidBaseAgdDiagram,
  thermoregulation_homeostasis: ThermoregulationDiagram,
  menstrual_ovarian_cycle: MenstrualCycleDiagram,
  cell_transport_cycle: CellTransportDiagram,
  action_potential_neuron: ActionPotentialDiagram,
  endocrine_second_messenger: EndocrineMessengerDiagram,
};

const CUSTOM_IBD_LEGENDS = {
  blood_typing_abo: [
    { part: 'anti_a', nameId: 'Kolom Anti-A', nameLatin: 'Deteksi Antigen A pada eritrosit', color: '#38bdf8' },
    { part: 'anti_b', nameId: 'Kolom Anti-B', nameLatin: 'Deteksi Antigen B pada eritrosit', color: '#facc15' },
    { part: 'anti_ab', nameId: 'Kolom Anti-AB', nameLatin: 'Konfirmasi ganda A/B lemah', color: '#a855f7' },
    { part: 'anti_d', nameId: 'Kolom Anti-D (Rhesus)', nameLatin: 'Antigen D → Rh+ bila menggumpal', color: '#fb7185' },
  ],
  immunity_innate_adaptive: [
    { part: 'innate_barrier', nameId: 'Pertahanan Lini 1', nameLatin: 'Barier mekanik-kimiawi', color: '#38bdf8' },
    { part: 'phagocyte', nameId: 'Fagosit & Inflamasi', nameLatin: 'Neutrofil, makrofag, rubor-dolor', color: '#fb923c' },
    { part: 't_cell', nameId: 'Limfosit T', nameLatin: 'Cell-mediated immunity', color: '#10b981' },
    { part: 'b_cell', nameId: 'Limfosit B & Sel Plasma', nameLatin: 'Humoral immunity', color: '#a855f7' },
    { part: 'antibody', nameId: 'Imunoglobulin', nameLatin: 'IgM, IgG, IgA, IgE, IgD', color: '#f43f5e' },
    { part: 'memory_cell', nameId: 'Sel Memori', nameLatin: 'Respons imun sekunder & vaksin', color: '#eab308' },
  ],
  fluid_compartments_osmosis: [
    { part: 'icf', nameId: 'Intraselular (ICF)', nameLatin: '~40% BB (dominan K⁺)', color: '#38bdf8' },
    { part: 'interstitial', nameId: 'Cairan Interstisial', nameLatin: '~15% BB (ruang antar sel)', color: '#10b981' },
    { part: 'plasma', nameId: 'Plasma Intravaskular', nameLatin: '~5% BB (albumin & Na⁺)', color: '#fb7185' },
    { part: 'hypotonic', nameId: 'Larutan Hipotonik', nameLatin: 'Hemolisis/sel membengkak', color: '#60a5fa' },
    { part: 'isotonic', nameId: 'Larutan Isotonik', nameLatin: 'NaCl 0,9% / RL seimbang', color: '#22c55e' },
    { part: 'hypertonic', nameId: 'Larutan Hipertonik', nameLatin: 'Krenasi/sel menyusut', color: '#f97316' },
  ],
  acid_base_agd: [
    { part: 'lung_reg', nameId: 'Regulasi Paru', nameLatin: 'Ekskresi/retensi PaCO₂ (cepat)', color: '#38bdf8' },
    { part: 'kidney_reg', nameId: 'Regulasi Ginjal', nameLatin: 'Reabsorpsi HCO₃⁻ & ekskresi H⁺', color: '#10b981' },
    { part: 'resp_acidosis', nameId: 'Asidosis Respiratorik', nameLatin: 'pH ↓, PaCO₂ ↑', color: '#ef4444' },
    { part: 'resp_alkalosis', nameId: 'Alkalosis Respiratorik', nameLatin: 'pH ↑, PaCO₂ ↓', color: '#f59e0b' },
    { part: 'met_acidosis', nameId: 'Asidosis Metabolik', nameLatin: 'pH ↓, HCO₃⁻ ↓', color: '#ec4899' },
    { part: 'met_alkalosis', nameId: 'Alkalosis Metabolik', nameLatin: 'pH ↑, HCO₃⁻ ↑', color: '#a855f7' },
  ],
  thermoregulation_homeostasis: [
    { part: 'hypothalamus_thermo', nameId: 'Hipotalamus & Medula', nameLatin: 'Pusat integrasi suhu & BP', color: '#f97316' },
    { part: 'vasodilation', nameId: 'Vasodilatasi Kulit', nameLatin: 'Pelepasan panas radiasi/konveksi', color: '#ef4444' },
    { part: 'sweat_evaporation', nameId: 'Evaporasi Keringat & ADH', nameLatin: 'Termoregulasi & hemat air', color: '#38bdf8' },
    { part: 'vasoconstriction', nameId: 'Vasokonstriksi & Piloereksi', nameLatin: 'Konservasi panas saat dingin', color: '#6366f1' },
    { part: 'shivering', nameId: 'Menggigil (Shivering)', nameLatin: 'Termogenesis otot rangka', color: '#a855f7' },
    { part: 'baroreceptor_loop', nameId: 'Barorefleks Ortostatik', nameLatin: 'N.IX/X → Medula → Simpatis', color: '#10b981' },
  ],
  menstrual_ovarian_cycle: [
    { part: 'follicular', nameId: 'Fase Folikular', nameLatin: 'Dominan FSH & Estradiol', color: '#f472b6' },
    { part: 'lh_surge', nameId: 'Lonjakan LH (Ovulasi)', nameLatin: 'Umpan balik positif hari ke-14', color: '#eab308' },
    { part: 'luteal', nameId: 'Fase Luteal', nameLatin: 'Korpus luteum → Progesteron', color: '#a855f7' },
    { part: 'menstrual_phase', nameId: 'Menstruasi', nameLatin: 'Peluruhan endometrium (H1–5)', color: '#ef4444' },
    { part: 'proliferative', nameId: 'Fase Proliferatif', nameLatin: 'Penebalan endometrium (E2)', color: '#38bdf8' },
    { part: 'secretory', nameId: 'Fase Sekretori', nameLatin: 'Vaskularisasi & glikogen (P4)', color: '#10b981' },
  ],
  cell_transport_cycle: [
    { part: 'membrane_transport', nameId: 'Transpor Membran', nameLatin: 'Difusi, osmosis & pompa ATP', color: '#38bdf8' },
    { part: 'sglt1_glut', nameId: 'Transporter Glukosa', nameLatin: 'SGLT-1, GLUT-5, GLUT-2, GLUT-4', color: '#10b981' },
    { part: 'rer_golgi', nameId: 'RE Kasar & Badan Golgi', nameLatin: 'Jalur sekretorik protein', color: '#a855f7' },
    { part: 'mitochondria_atp', nameId: 'Mitokondria', nameLatin: 'Sintesis ATP fosforilasi oksidatif', color: '#ef4444' },
    { part: 'chromosome_parts', nameId: 'Kromosom', nameLatin: 'Sentromer, kromatid, lengan p/q', color: '#f97316' },
    { part: 'nondisjunction', nameId: 'Mendel & Morgan', nameLatin: 'Pindah silang & gagal berpisah', color: '#ec4899' },
  ],
  action_potential_neuron: [
    { part: 'resting_potential', nameId: 'Potensial Istirahat', nameLatin: '−70 mV (pompa Na⁺/K⁺ & bocor K⁺)', color: '#38bdf8' },
    { part: 'threshold', nameId: 'Ambang Batas', nameLatin: '−55 mV (All-or-none)', color: '#fb923c' },
    { part: 'depolarization_na', nameId: 'Depolarisasi', nameLatin: 'Influks Na⁺ cepat (+30 mV)', color: '#ef4444' },
    { part: 'repolarization_k', nameId: 'Repolarisasi', nameLatin: 'Efluks K⁺ keluar sel', color: '#10b981' },
    { part: 'hyperpolarization', nameId: 'Hiperpolarisasi', nameLatin: 'Kanal K⁺ menutup lambat', color: '#a855f7' },
    { part: 'synapse_ca', nameId: 'Transmisi Sinaps Kimia', nameLatin: 'Influks Ca²⁺ → eksositosis ACh', color: '#eab308' },
  ],
  endocrine_second_messenger: [
    { part: 'gpcr_camp', nameId: 'Jalur cAMP', nameLatin: 'Adenilat siklase → PKA', color: '#38bdf8' },
    { part: 'ip3_dag', nameId: 'Jalur IP3–DAG', nameLatin: 'Ca²⁺ retikulum & PKC', color: '#f97316' },
    { part: 'tyrosine_jak', nameId: 'Tirosin Kinase & JAK-STAT', nameLatin: 'Insulin, GH, Prolaktin, EPO', color: '#10b981' },
    { part: 'intracellular_steroid', nameId: 'Reseptor Intraseluler', nameLatin: 'Steroid & T3/T4 (regulasi gen)', color: '#a855f7' },
    { part: 'negative_feedback', nameId: 'Umpan Balik Negatif', nameLatin: 'Homeostasis sumbu HPT/HPA', color: '#22c55e' },
    { part: 'positive_feedback', nameId: 'Umpan Balik Positif', nameLatin: 'Oksitosin & LH Surge', color: '#ef4444' },
  ],
};

export const ALL_CUSTOM_IBD_DIAGRAM_KEYS = Object.keys(CUSTOM_IBD_DIAGRAMS);

export const ANFIS_PART_ALIASES = {
  airway_upper: { epiglottis: 'larynx', nasopharynx: 'pharynx', sinuses: 'pharynx' },
  alveoli: {
    bronchiole: 'bronchial_tree',
    gas_exchange: 'alveolus',
    macrophage: 'alveolus',
    respiratory_membrane: 'alveolus',
    type1: 'alveolus',
    type2: 'alveolus',
  },
  blood_circulation: { pulmonary: 'pulmonary_circuit', systemic: 'systemic_circuit' },
  bone_histology: { haversian: 'osteon', osteoclast: 'osteocytes', osteocyte: 'osteocytes', periosteum: 'compact_bone' },
  cell_animal: { centrosome: 'er', nucleolus: 'nucleus' },
  cell_dna: { chromosome: 'backbone' },
  cell_muscle: { cardiac: 'myofibril', skeletal: 'myofibril', smooth: 'myofibril' },
  cochlea: { basilar: 'organ_of_corti', organ_corti: 'organ_of_corti' },
  cranial_spinal_nerves: { cranial: 'cranial_12', spinal: 'spinal_31' },
  ear: { eardrum: 'tympanic_membrane', eustachian: 'middle_ear', vestibule: 'inner_ear' },
  endocrine_brain: { pineal: 'hypothalamus', pituitary: 'pituitary_sella', adrenal: 'pituitary_sella' },
  eye_accessory: { muscles: 'eyelid' },
  eye: { ciliary_body: 'iris' },
  heart_chambers_valves: {
    aortic_valve: 'valve_aortic',
    left_ventricle: 'lv',
    mitral_valve: 'valve_mitral',
    right_atrium: 'ra',
  },
  hepatobiliary_pancreas: { bile_duct: 'gallbladder' },
  joints_synovial: { ball_socket: 'diarthrosis', capsule: 'diarthrosis', hinge: 'diarthrosis', pivot: 'diarthrosis' },
  nephron: { collecting_duct: 'dct', loop_of_henle: 'loop_henle' },
  nose: { olfactory_bulb: 'olfactory_pathway', turbinates: 'concha' },
  pancreas: { beta_cell: 'islets' },
  repro_female: { fallopian_tube: 'fallopian' },
  repro_male: { scrotum: 'testis', urethra: 'prostate' },
  respiratory: {
    alveoli: 'bronchus_right',
    diaphragm: 'lung_right_lobes',
    lungs: 'lung_right_lobes',
    pleural_cavity: 'pleura',
  },
  respiratory_muscles: {
    accessory_expiratory: 'intercostals_both',
    accessory_inspiratory: 'intercostals_ext',
    diaphragm: 'diaphragm_in',
  },
  skeleton_axial_appendicular: { spine: 'vertebrae' },
  skin: { hair_follicle: 'dermis', nerve: 'dermis', receptors: 'dermis', sebaceous: 'sebaceous_gland' },
  thyroid: { follicles: 'follicle_cells', thyroid_gland: 'isthmus' },
  tongue: { anterior_two_thirds: 'fungiform', filiform: 'papillae', taste_buds: 'papillae' },
  urinary_tract: { kidney_left: 'kidney', kidney_right: 'kidney' },
};

export function resolveIbdDiagramPart(diagram, part) {
  if (!diagram || !part) return part;
  return ANFIS_PART_ALIASES[diagram]?.[part] || part;
}

export default function IbdDiagram2D({
  diagram,
  part,
  interactive = false,
  showLegend = false,
  onSelectPart,
}) {
  const [selection, setSelection] = useState({ key: '', override: null });
  const CustomRenderer = CUSTOM_IBD_DIAGRAMS[diagram];

  if (!CustomRenderer) {
    return (
      <AnfisDiagram2D
        diagram={diagram}
        part={resolveIbdDiagramPart(diagram, part)}
        interactive={interactive}
        showLegend={showLegend}
        onSelectPart={onSelectPart}
      />
    );
  }

  const selKey = `${diagram}::${part || ''}`;
  const override = selection.key === selKey ? selection.override : null;
  const activePart = override || part;
  const legendItems = CUSTOM_IBD_LEGENDS[diagram] || [];

  const handleClick = (targetPart) => {
    if (!interactive) return;
    const next = override === targetPart ? null : targetPart;
    setSelection({ key: selKey, override: next });
    onSelectPart?.(next || part);
  };

  return (
    <div className="anfis-2d-diagram-block" style={{ width: '100%' }}>
      <CustomRenderer part={activePart} />
      {showLegend && legendItems.length > 0 && (
        <div
          className="anfis-2d-legend"
          style={{
            marginTop: 8,
            padding: '8px 10px',
            borderRadius: 10,
            background: 'rgba(15, 23, 42, 0.78)',
            border: '1px solid rgba(148, 163, 184, 0.2)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {legendItems.map((item) => {
              const isCur = activePart === item.part;
              return (
                <button
                  key={item.part}
                  type="button"
                  onClick={() => handleClick(item.part)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '4px 8px',
                    borderRadius: 8,
                    fontSize: '.72rem',
                    cursor: interactive ? 'pointer' : 'default',
                    background: isCur ? 'rgba(250, 204, 21, 0.18)' : 'rgba(30, 41, 59, 0.75)',
                    border: isCur ? `1.5px solid ${Y}` : '1px solid rgba(148, 163, 184, 0.2)',
                    color: isCur ? '#fef08a' : '#e2e8f0',
                    textAlign: 'left',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: '50%',
                      flexShrink: 0,
                      background: isCur ? Y : item.color,
                    }}
                  />
                  <span>
                    <strong>{item.nameId}</strong>{' '}
                    <em style={{ opacity: 0.78, fontSize: '.68rem' }}>({item.nameLatin})</em>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
