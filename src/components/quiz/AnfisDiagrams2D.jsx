// src/components/quiz/AnfisDiagrams2D.jsx
// Ilustrasi SVG anatomi & histologi beresolusi vektor untuk soal ANFIS (Mode Cepat Tanpa 3D & pendamping 3D)
// dan seluruh 11 sistem pada Anatomy Lab.
// Bagian/struktur yang ditanyakan disorot warna kuning terang (#facc15) dengan penunjuk visual.
import { useEffect, useState } from 'react';

const Y = '#facc15'; // bright yellow highlight fill
const Y_SOFT = 'rgba(250, 204, 21, 0.34)';
const Y_STROKE = '#ca8a04';
const BASE_FILL = 'rgba(148, 163, 184, 0.18)';
const BASE_FILL_ALT = 'rgba(148, 163, 184, 0.28)';
const BASE_STROKE = '#64748b';
const TEXT_MUTED = '#94a3b8';
const TEXT_LIGHT = '#cbd5e1';

function hl(part, ...targets) {
  const active = targets.includes(part);
  return {
    fill: active ? Y : BASE_FILL,
    stroke: active ? Y_STROKE : BASE_STROKE,
    strokeWidth: active ? 2.4 : 1.35,
    filter: active ? 'url(#anfis-glow)' : undefined,
  };
}

function hlStroke(part, ...targets) {
  const active = targets.includes(part);
  return {
    fill: 'none',
    stroke: active ? Y : BASE_STROKE,
    strokeWidth: active ? 4.2 : 1.7,
    filter: active ? 'url(#anfis-glow)' : undefined,
  };
}

function Marker({ x, y, r = 5 }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r + 4} fill="rgba(250, 204, 21, 0.28)" />
      <circle cx={x} cy={y} r={r} fill={Y} stroke={Y_STROKE} strokeWidth="1.6" />
    </g>
  );
}

function EyeDiagram({ part }) {
  const activeLens = part === 'lens';
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram penampang mata">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Sklera (lapisan terluar putih) */}
      <circle cx="205" cy="110" r="82" {...hl(part, 'sclera')} fill={part === 'sclera' ? Y : BASE_FILL} />
      {/* Koroid (lapisan tengah vaskular) */}
      <circle cx="205" cy="110" r="73" {...hl(part, 'choroid')} fill={part === 'choroid' ? Y : 'rgba(239, 68, 68, 0.14)'} />
      {/* Retina (lapisan terdalam penerima cahaya) */}
      <path
        d="M 150 62 A 64 64 0 1 1 150 158"
        fill="none"
        stroke={part === 'retina' ? Y : '#64748b'}
        strokeWidth={part === 'retina' ? 6.5 : 3}
        strokeLinecap="round"
        filter={part === 'retina' ? 'url(#anfis-glow)' : undefined}
      />
      {/* Vitreous humor (ruang posterior antara lensa dan retina) */}
      <circle
        cx="210"
        cy="110"
        r="56"
        fill={part === 'vitreous' ? Y_SOFT : 'rgba(56, 189, 248, 0.08)'}
        stroke={part === 'vitreous' ? Y_STROKE : 'none'}
        strokeWidth={part === 'vitreous' ? 2 : 0}
        strokeDasharray={part === 'vitreous' ? '4 3' : undefined}
      />
      {/* Aqueous humor (bilik depan antara kornea & iris/lensa) */}
      <path
        d="M 122 80 Q 100 110 122 140 L 148 136 L 148 84 Z"
        fill={part === 'aqueous' ? Y : 'rgba(56, 189, 248, 0.18)'}
        stroke={part === 'aqueous' ? Y_STROKE : BASE_STROKE}
        strokeWidth={part === 'aqueous' ? 2 : 1}
      />
      {/* Kornea (tonjolan depan bening) */}
      <path
        d="M 126 68 Q 92 110 126 152"
        fill={part === 'cornea' ? Y_SOFT : 'rgba(186, 230, 253, 0.16)'}
        stroke={part === 'cornea' ? Y : '#38bdf8'}
        strokeWidth={part === 'cornea' ? 5 : 2.5}
        strokeLinecap="round"
        filter={part === 'cornea' ? 'url(#anfis-glow)' : undefined}
      />
      {/* Iris (atas & bawah pupil) */}
      <rect x="136" y="72" width="10" height="24" rx="4" {...hl(part, 'iris')} />
      <rect x="136" y="124" width="10" height="24" rx="4" {...hl(part, 'iris')} />
      {/* Lensa */}
      <ellipse cx="156" cy="110" rx="10" ry="26" fill={activeLens ? Y : BASE_FILL_ALT} stroke={activeLens ? Y_STROKE : BASE_STROKE} strokeWidth="1.5" />
      {/* Saraf optik */}
      <path d="M 284 98 L 348 90 L 348 128 L 284 122 Z" fill={BASE_FILL_ALT} stroke={BASE_STROKE} strokeWidth="1.4" />
      <text x="58" y="34" fontSize="11" fill={TEXT_MUTED}>Depan (Cahaya →)</text>
      <text x="315" y="148" fontSize="10" fill={TEXT_MUTED}>Saraf Optik</text>
      {part === 'cornea' && <Marker x={108} y={110} />}
      {part === 'aqueous' && <Marker x={127} y={110} />}
      {part === 'iris' && <Marker x={141} y={84} />}
      {part === 'vitreous' && <Marker x={215} y={110} />}
      {part === 'retina' && <Marker x={264} y={110} />}
      {part === 'choroid' && <Marker x={205} y={37} />}
      {part === 'sclera' && <Marker x={205} y={28} />}
    </svg>
  );
}

function EyeAccessoryDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram struktur aksesori mata">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Alis */}
      <path d="M 105 48 Q 210 26 315 52" fill="none" stroke={BASE_STROKE} strokeWidth="7" strokeLinecap="round" opacity="0.55" />
      {/* Kelopak mata */}
      <path
        d="M 118 116 Q 210 64 302 116 Q 210 86 118 116 Z"
        {...hl(part, 'eyelid')}
      />
      <path
        d="M 118 116 Q 210 166 302 116 Q 210 144 118 116 Z"
        {...hl(part, 'eyelid')}
      />
      {/* Bola mata tengah */}
      <ellipse cx="210" cy="116" rx="76" ry="34" fill="rgba(248, 250, 252, 0.14)" stroke={BASE_STROKE} strokeWidth="1.4" />
      <circle cx="210" cy="116" r="24" fill={BASE_FILL_ALT} stroke={BASE_STROKE} strokeWidth="1.4" />
      <circle cx="210" cy="116" r="10" fill="#1e293b" />
      {/* Aparatus lakrimal (kelenjar air mata & saluran) */}
      <g {...hl(part, 'lacrimal')}>
        <ellipse cx="288" cy="74" rx="22" ry="13" />
        <path d="M 276 85 L 266 98 M 286 87 L 280 100" fill="none" stroke={part === 'lacrimal' ? Y_STROKE : BASE_STROKE} strokeWidth="1.8" />
        <path d="M 122 122 Q 96 135 96 172" fill="none" stroke={part === 'lacrimal' ? Y : BASE_STROKE} strokeWidth={part === 'lacrimal' ? 3.5 : 1.6} />
      </g>
      {part === 'lacrimal' && <Marker x={288} y={74} />}
      {part === 'eyelid' && <Marker x={210} y={82} />}
    </svg>
  );
}

function SkinDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram penampang lapisan kulit">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Epidermis */}
      <rect x="65" y="34" width="290" height="36" rx="4" {...hl(part, 'epidermis')} />
      {/* Garis stratum epidermis */}
      <line x1="65" y1="43" x2="355" y2="43" stroke={BASE_STROKE} strokeWidth="0.7" strokeDasharray="3 3" />
      <line x1="65" y1="52" x2="355" y2="52" stroke={BASE_STROKE} strokeWidth="0.7" strokeDasharray="3 3" />
      <line x1="65" y1="61" x2="355" y2="61" stroke={BASE_STROKE} strokeWidth="0.7" strokeDasharray="3 3" />

      {/* Dermis */}
      <rect x="65" y="70" width="290" height="72" {...hl(part, 'dermis')} />

      {/* Hipodermis */}
      <rect x="65" y="142" width="290" height="50" rx="4" {...hl(part, 'hypodermis')} />
      {/* Globul lemak hipodermis */}
      {[90, 130, 175, 220, 265, 315].map((cx) => (
        <circle key={cx} cx={cx} cy="167" r="11" fill={part === 'hypodermis' ? Y : 'rgba(251, 191, 36, 0.2)'} stroke={part === 'hypodermis' ? Y_STROKE : BASE_STROKE} strokeWidth="1" />
      ))}

      {/* Folikel rambut */}
      <path d="M 162 20 L 162 132 Q 162 142 152 142 Q 142 142 142 132 L 148 70" fill="rgba(100,116,139,0.35)" stroke={BASE_STROKE} strokeWidth="1.5" />

      {/* Kelenjar sebasea menempel di folikel rambut */}
      <ellipse cx="182" cy="95" rx="18" ry="11" {...hl(part, 'sebaceous_gland')} />

      {/* Kelenjar keringat bergelung di dermis dalam */}
      <path
        d="M 278 34 L 278 106 Q 294 114 280 124 Q 264 134 282 138 Q 296 130 288 118"
        fill={part === 'sweat_gland' ? Y_SOFT : 'none'}
        stroke={part === 'sweat_gland' ? Y : BASE_STROKE}
        strokeWidth={part === 'sweat_gland' ? 4 : 2.2}
        strokeLinecap="round"
        filter={part === 'sweat_gland' ? 'url(#anfis-glow)' : undefined}
      />
      <circle cx="282" cy="126" r="13" fill={part === 'sweat_gland' ? Y : BASE_FILL} stroke={part === 'sweat_gland' ? Y_STROKE : BASE_STROKE} strokeWidth="1.6" />

      <text x="364" y="56" fontSize="10" fill={TEXT_MUTED}>Lapisan 1</text>
      <text x="364" y="108" fontSize="10" fill={TEXT_MUTED}>Lapisan 2</text>
      <text x="364" y="170" fontSize="10" fill={TEXT_MUTED}>Lapisan 3</text>

      {part === 'epidermis' && <Marker x={115} y={52} />}
      {part === 'dermis' && <Marker x={115} y={106} />}
      {part === 'hypodermis' && <Marker x={130} y={167} />}
      {part === 'sebaceous_gland' && <Marker x={182} y={95} />}
      {part === 'sweat_gland' && <Marker x={282} y={126} />}
    </svg>
  );
}

function NoseDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram rongga hidung dan jalur penciuman">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Profil hidung & rongga hidung */}
      <path d="M 85 150 L 128 70 L 290 60 L 315 160 L 105 160 Z" fill={BASE_FILL} stroke={BASE_STROKE} strokeWidth="1.6" />
      {/* Konka nasalis (3 lipatan) */}
      <g {...hl(part, 'concha')}>
        <ellipse cx="205" cy="96" rx="46" ry="9" />
        <ellipse cx="205" cy="120" rx="52" ry="10" />
        <ellipse cx="205" cy="144" rx="56" ry="9" />
      </g>
      {/* Vestibulum & rambut halus hidung */}
      <g>
        <ellipse cx="115" cy="150" rx="18" ry="10" fill={part === 'nasal_hairs' ? Y_SOFT : 'transparent'} stroke={part === 'nasal_hairs' ? Y_STROKE : 'none'} />
        {[106, 112, 118, 124].map((x) => (
          <line key={x} x1={x} y1="158" x2={x - 3} y2="145" stroke={part === 'nasal_hairs' ? Y : BASE_STROKE} strokeWidth={part === 'nasal_hairs' ? 2.8 : 1.5} />
        ))}
      </g>
      {/* Epitel olfaktori + saraf olfaktorius + olfactory bulb */}
      <path d="M 162 66 L 246 62 L 246 76 L 162 78 Z" {...hl(part, 'olfactory_pathway', 'olfactory_nerve')} />
      <rect x="172" y="34" width="84" height="16" rx="8" {...hl(part, 'olfactory_pathway', 'olfactory_nerve')} />
      {[184, 204, 224, 240].map((x) => (
        <line key={x} x1={x} y1="50" x2={x} y2="66" stroke={part === 'olfactory_nerve' || part === 'olfactory_pathway' ? Y : BASE_STROKE} strokeWidth={part === 'olfactory_nerve' || part === 'olfactory_pathway' ? 2.6 : 1.5} />
      ))}
      <path d="M 256 42 L 330 42" {...hlStroke(part, 'olfactory_pathway', 'olfactory_nerve')} strokeDasharray="5 3" />
      <text x="48" y="176" fontSize="10" fill={TEXT_MUTED}>Nostril</text>
      <text x="334" y="45" fontSize="10" fill={TEXT_MUTED}>Otak</text>
      {part === 'concha' && <Marker x={205} y={120} />}
      {part === 'nasal_hairs' && <Marker x={115} y={149} />}
      {(part === 'olfactory_nerve' || part === 'olfactory_pathway') && <Marker x={208} y={56} />}
    </svg>
  );
}

function TongueDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram struktur lidah dan papila">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Bentuk dasar lidah */}
      <path d="M 145 34 C 140 120 155 186 210 190 C 265 186 280 120 275 34 Q 210 52 145 34 Z" fill={BASE_FILL} stroke={BASE_STROKE} strokeWidth="1.8" />
      {/* Sulkus terminalis & Papila circumvallata bentuk V */}
      <path d="M 162 64 L 210 86 L 258 64" fill="none" stroke={part === 'circumvallate' ? Y_STROKE : BASE_STROKE} strokeWidth="1.8" />
      {[
        [168, 66], [188, 75], [210, 84], [232, 75], [252, 66],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="5.5" {...hl(part, 'circumvallate', 'papillae')} />
      ))}
      {/* Papila fungiformis tersebar di dorsum & tepi */}
      {[
        [176, 110], [242, 108], [194, 132], [226, 134], [182, 152], [236, 150], [210, 114],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="4.2" {...hl(part, 'fungiform', 'papillae')} />
      ))}
      {/* Apex linguae (ujung lidah / area manis) */}
      <path d="M 176 164 Q 210 198 244 164 Q 210 172 176 164 Z" {...hl(part, 'sweet_apex')} />
      <text x="292" y="68" fontSize="10" fill={TEXT_MUTED}>Pangkal (Radiks)</text>
      <text x="292" y="120" fontSize="10" fill={TEXT_MUTED}>Badan (Korpus)</text>
      <text x="292" y="182" fontSize="10" fill={TEXT_MUTED}>Ujung (Apeks)</text>
      {part === 'circumvallate' && <Marker x={210} y={84} />}
      {part === 'fungiform' && <Marker x={194} y={132} />}
      {part === 'papillae' && <Marker x={210} y={114} />}
      {part === 'sweet_apex' && <Marker x={210} y={176} />}
    </svg>
  );
}

function EarDiagram({ part }) {
  const all = part === 'all_parts';
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram anatomi telinga luar, tengah, dan dalam">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Pinna / Auricle */}
      <path d="M 88 54 C 52 54 48 138 78 164 C 95 176 112 156 106 130 C 102 110 112 96 104 72 Z" {...hl(part, 'pinna', all ? 'pinna' : '')} fill={part === 'pinna' || all ? Y : BASE_FILL} />
      {/* Saluran telinga luar */}
      <path d="M 104 102 L 195 104 L 195 126 L 104 128" fill={all ? Y_SOFT : BASE_FILL} stroke={BASE_STROKE} strokeWidth="1.5" />
      {/* Membran timpani */}
      <ellipse cx="198" cy="115" rx="6" ry="20" transform="rotate(-14 198 115)" {...hl(part, 'tympanic_membrane')} />
      {/* Kavum timpani (telinga tengah) */}
      <rect x="206" y="82" width="70" height="66" rx="10" fill={part === 'middle_ear' || all ? Y_SOFT : 'rgba(148,163,184,0.1)'} stroke={part === 'middle_ear' || all ? Y_STROKE : BASE_STROKE} strokeWidth={part === 'middle_ear' ? 2.2 : 1.2} strokeDasharray="3 3" />
      {/* Osikula: Malleus, Incus, Stapes */}
      <g stroke={part === 'ossicles' || part === 'middle_ear' ? Y : BASE_STROKE} strokeWidth={part === 'ossicles' || part === 'middle_ear' ? 4 : 2.5} strokeLinecap="round" fill="none">
        <path d="M 201 110 L 222 96" />
        <path d="M 222 96 L 244 108" />
        <path d="M 244 108 L 270 112" />
      </g>
      {/* Telinga dalam: kanalis semisirkularis & koklea */}
      <g {...hl(part, 'inner_ear', all ? 'inner_ear' : '')} fill={part === 'inner_ear' || all ? Y : BASE_FILL}>
        <circle cx="298" cy="82" r="14" fill="none" stroke={part === 'inner_ear' || all ? Y : BASE_STROKE} strokeWidth="3.5" />
        <path d="M 294 114 C 294 98 334 96 334 118 C 334 140 296 146 296 124 C 296 112 320 110 320 122 C 320 130 308 130 308 122" fill={part === 'inner_ear' || all ? Y_SOFT : BASE_FILL} stroke={part === 'inner_ear' || all ? Y : BASE_STROKE} strokeWidth="3.5" />
      </g>
      <text x="64" y="192" fontSize="10" fill={TEXT_MUTED}>Luar</text>
      <text x="218" y="192" fontSize="10" fill={TEXT_MUTED}>Tengah</text>
      <text x="302" y="192" fontSize="10" fill={TEXT_MUTED}>Dalam</text>
      {part === 'pinna' && <Marker x={78} y={108} />}
      {part === 'tympanic_membrane' && <Marker x={198} y={115} />}
      {(part === 'ossicles' || part === 'middle_ear') && <Marker x={236} y={104} />}
      {part === 'inner_ear' && <Marker x={315} y={120} />}
    </svg>
  );
}

function CochleaDiagram({ part }) {
  const showFluids = part === 'fluids' || part === 'compartments';
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram potongan melintang koklea dan Organ Corti">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Skala Vestibuli (atas - perilimfe) */}
      <path d="M 95 72 Q 210 26 325 72 L 325 95 L 95 95 Z" fill={showFluids ? Y_SOFT : BASE_FILL} stroke={showFluids ? Y_STROKE : BASE_STROKE} strokeWidth={showFluids ? 2.2 : 1.4} />
      {/* Skala Media (tengah - endolimfe) */}
      <rect x="95" y="95" width="230" height="44" fill={part === 'compartments' || part === 'fluids' ? Y_SOFT : 'rgba(56,189,248,0.12)'} stroke={part === 'compartments' || part === 'fluids' ? Y_STROKE : BASE_STROKE} strokeWidth={part === 'compartments' ? 2.4 : 1.4} />
      {/* Skala Timpani (bawah - perilimfe) */}
      <path d="M 95 139 L 325 139 L 325 162 Q 210 206 95 162 Z" fill={showFluids ? Y_SOFT : BASE_FILL} stroke={showFluids ? Y_STROKE : BASE_STROKE} strokeWidth={showFluids ? 2.2 : 1.4} />
      {/* Membran basilaris + Organ Corti + Sel rambut */}
      <rect x="160" y="122" width="102" height="17" rx="5" {...hl(part, 'organ_of_corti', 'hair_cells')} />
      {[180, 196, 212, 228, 244].map((x) => (
        <line key={x} x1={x} y1="122" x2={x} y2="111" stroke={part === 'hair_cells' || part === 'organ_of_corti' ? Y : BASE_STROKE} strokeWidth={part === 'hair_cells' ? 3 : 1.8} />
      ))}
      <text x="112" y="74" fontSize="10" fill={TEXT_MUTED}>Kompartemen Atas</text>
      <text x="112" y="114" fontSize="10" fill={TEXT_MUTED}>Kompartemen Tengah</text>
      <text x="112" y="160" fontSize="10" fill={TEXT_MUTED}>Kompartemen Bawah</text>
      {(part === 'organ_of_corti' || part === 'hair_cells') && <Marker x={211} y={120} />}
      {showFluids && <Marker x={256} y={116} />}
    </svg>
  );
}

function ReproMaleDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram organ reproduksi pria">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Kandung kemih referensi */}
      <ellipse cx="210" cy="64" rx="44" ry="28" fill={BASE_FILL} stroke={BASE_STROKE} strokeWidth="1.4" />
      <text x="184" y="68" fontSize="9.5" fill={TEXT_MUTED}>Vesika</text>
      {/* Vesika seminalis */}
      <ellipse cx="268" cy="74" rx="20" ry="10" transform="rotate(-20 268 74)" {...hl(part, 'seminal_vesicle')} />
      {/* Kelenjar prostat */}
      <path d="M 184 94 L 236 94 L 228 118 L 192 118 Z" {...hl(part, 'prostate')} />
      {/* Kelenjar Cowper */}
      <circle cx="234" cy="126" r="7" {...hl(part, 'cowper')} />
      {/* Uretra & saluran keluar */}
      <path d="M 210 92 L 210 185" fill="none" stroke={BASE_STROKE} strokeWidth="5" opacity="0.5" />
      {/* Vas deferens */}
      <path d="M 142 156 Q 130 40 210 38 Q 256 38 254 88" {...hlStroke(part, 'vas_deferens')} />
      {/* Epididimis */}
      <path d="M 142 146 C 122 146 122 186 146 188" fill="none" stroke={part === 'epididymis' ? Y : BASE_STROKE} strokeWidth={part === 'epididymis' ? 6.5 : 4} strokeLinecap="round" filter={part === 'epididymis' ? 'url(#anfis-glow)' : undefined} />
      {/* Testis */}
      <ellipse cx="154" cy="172" rx="16" ry="22" {...hl(part, 'testis')} />
      {part === 'testis' && <Marker x={154} y={172} />}
      {part === 'epididymis' && <Marker x={130} y={166} />}
      {part === 'vas_deferens' && <Marker x={165} y={56} />}
      {part === 'seminal_vesicle' && <Marker x={268} y={74} />}
      {part === 'prostate' && <Marker x={210} y={106} />}
      {part === 'cowper' && <Marker x={234} y={126} />}
    </svg>
  );
}

function SpermDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram struktur sel sperma">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Akrosom di ujung kepala */}
      <path d="M 78 110 C 78 86 112 86 122 94 L 122 126 C 112 134 78 134 78 110 Z" {...hl(part, 'acrosome')} />
      {/* Kepala / nukleus */}
      <ellipse cx="126" cy="110" rx="28" ry="20" fill={BASE_FILL_ALT} stroke={BASE_STROKE} strokeWidth="1.5" />
      {/* Badan sperma (mitokondria) */}
      <rect x="156" y="99" width="66" height="22" rx="9" {...hl(part, 'midpiece')} />
      {[166, 178, 190, 202, 214].map((x) => (
        <line key={x} x1={x} y1="101" x2={x} y2="119" stroke={part === 'midpiece' ? Y_STROKE : BASE_STROKE} strokeWidth="1.4" />
      ))}
      {/* Ekor / flagela */}
      <path d="M 222 110 Q 260 92 292 110 Q 324 128 356 106" fill="none" stroke={BASE_STROKE} strokeWidth="4" strokeLinecap="round" />
      {part === 'acrosome' && <Marker x={95} y={110} />}
      {part === 'midpiece' && <Marker x={189} y={110} />}
    </svg>
  );
}

function ReproFemaleDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram organ reproduksi wanita">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Tuba Fallopii kiri & kanan */}
      <path d="M 180 78 Q 124 58 98 92" {...hlStroke(part, 'fallopian')} />
      <path d="M 240 78 Q 296 58 322 92" {...hlStroke(part, 'fallopian')} />
      {/* Ovarium kiri & kanan */}
      <ellipse cx="108" cy="108" rx="18" ry="12" {...hl(part, 'ovary')} />
      <ellipse cx="312" cy="108" rx="18" ry="12" {...hl(part, 'ovary')} />
      {/* Uterus */}
      <path d="M 176 72 Q 210 56 244 72 L 230 132 L 190 132 Z" {...hl(part, 'uterus')} />
      {/* Endometrium ektopik jika endometriosis */}
      {part === 'uterus_ectopic' && (
        <>
          <circle cx="116" cy="108" r="8" fill={Y} stroke={Y_STROKE} strokeWidth="2" filter="url(#anfis-glow)" />
          <circle cx="292" cy="90" r="7" fill={Y} stroke={Y_STROKE} strokeWidth="2" filter="url(#anfis-glow)" />
        </>
      )}
      {/* Vagina */}
      <rect x="195" y="134" width="30" height="44" rx="5" {...hl(part, 'vagina')} />
      {/* Vulva eksternal */}
      <path d="M 182 182 Q 210 202 238 182" fill="none" stroke={part === 'vulva' ? Y : BASE_STROKE} strokeWidth={part === 'vulva' ? 6 : 3} strokeLinecap="round" filter={part === 'vulva' ? 'url(#anfis-glow)' : undefined} />
      {part === 'ovary' && <Marker x={108} y={108} />}
      {part === 'fallopian' && <Marker x={135} y={69} />}
      {part === 'uterus' && <Marker x={210} y={96} />}
      {part === 'uterus_ectopic' && <Marker x={116} y={108} />}
      {part === 'vagina' && <Marker x={210} y={156} />}
      {part === 'vulva' && <Marker x={210} y={190} />}
    </svg>
  );
}

function RespiratoryDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram saluran napas bawah dan paru-paru">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Trakea */}
      <rect x="198" y="26" width="24" height="62" rx="6" {...hl(part, 'trachea')} />
      {[36, 46, 56, 66, 76].map((y) => (
        <line key={y} x1="200" y1={y} x2="220" y2={y} stroke={BASE_STROKE} strokeWidth="1.2" />
      ))}
      {/* Bronkus kanan (anatomis di kiri gambar: lebih lebar & vertikal) dan kiri */}
      <path d="M 206 86 L 165 110" stroke={part === 'bronchus_right' ? Y : BASE_STROKE} strokeWidth={part === 'bronchus_right' ? 8 : 5} strokeLinecap="round" filter={part === 'bronchus_right' ? 'url(#anfis-glow)' : undefined} />
      <path d="M 214 86 L 260 112" stroke={BASE_STROKE} strokeWidth="4" strokeLinecap="round" />

      {/* Paru Kanan (3 lobus: kiri di view anatomi) */}
      <path d="M 185 68 C 132 68 104 128 112 184 L 185 184 Z" {...hl(part, 'lung_right_lobes')} />
      <line x1="120" y1="118" x2="184" y2="124" stroke={BASE_STROKE} strokeWidth="1.3" strokeDasharray="3 3" />
      <line x1="114" y1="150" x2="184" y2="146" stroke={BASE_STROKE} strokeWidth="1.3" strokeDasharray="3 3" />

      {/* Paru Kiri (2 lobus oleh fissura oblique) */}
      <path d="M 235 68 C 288 68 316 128 308 184 L 235 184 Z" {...hl(part, 'lung_left_fissure')} />
      <line x1="238" y1="120" x2="306" y2="150" stroke={part === 'lung_left_fissure' ? Y_STROKE : BASE_STROKE} strokeWidth={part === 'lung_left_fissure' ? 2.5 : 1.3} strokeDasharray="4 2" />

      {/* Lapisan Pleura mengelilingi paru */}
      {part === 'pleura' && (
        <>
          <path d="M 188 63 C 127 63 97 128 106 188 L 188 188" fill="none" stroke={Y} strokeWidth="3.5" strokeDasharray="5 3" filter="url(#anfis-glow)" />
          <path d="M 232 63 C 293 63 323 128 314 188 L 232 188" fill="none" stroke={Y} strokeWidth="3.5" strokeDasharray="5 3" filter="url(#anfis-glow)" />
        </>
      )}
      <text x="122" y="204" fontSize="10" fill={TEXT_MUTED}>Sisi Kanan</text>
      <text x="252" y="204" fontSize="10" fill={TEXT_MUTED}>Sisi Kiri</text>
      {part === 'trachea' && <Marker x={210} y={56} />}
      {part === 'bronchus_right' && <Marker x={182} y={100} />}
      {part === 'lung_right_lobes' && <Marker x={150} y={136} />}
      {part === 'lung_left_fissure' && <Marker x={274} y={134} />}
      {part === 'pleura' && <Marker x={108} y={118} />}
    </svg>
  );
}

function AirwayUpperDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram saluran napas atas: faring, orofaring, laring">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Rongga hidung & mulut */}
      <path d="M 110 52 L 220 52 L 220 82 L 110 82 Z" fill={BASE_FILL} stroke={BASE_STROKE} strokeWidth="1.2" />
      <path d="M 110 92 L 220 92 L 220 116 L 110 116 Z" fill={BASE_FILL} stroke={BASE_STROKE} strokeWidth="1.2" />
      {/* Faring (naso + oro + laringofaring) */}
      <rect x="220" y="50" width="38" height="84" rx="6" {...hl(part, 'pharynx')} />
      {/* Orofaring (bagian tengah persimpangan) */}
      <rect x="220" y="84" width="38" height="32" {...hl(part, 'oropharynx', 'pharynx')} />
      {/* Laring */}
      <rect x="218" y="136" width="42" height="34" rx="6" {...hl(part, 'larynx')} />
      {/* Trakea di bawahnya */}
      <rect x="224" y="172" width="30" height="34" fill={BASE_FILL} stroke={BASE_STROKE} strokeWidth="1.2" />
      <text x="272" y="72" fontSize="10" fill={TEXT_MUTED}>Atas</text>
      <text x="272" y="104" fontSize="10" fill={TEXT_MUTED}>Tengah</text>
      <text x="272" y="156" fontSize="10" fill={TEXT_MUTED}>Pita Suara</text>
      {part === 'pharynx' && <Marker x={239} y={88} />}
      {part === 'oropharynx' && <Marker x={239} y={100} />}
      {part === 'larynx' && <Marker x={239} y={153} />}
    </svg>
  );
}

function AlveoliDiagram({ part }) {
  const isAlv = part === 'alveolus' || part === 'emphysema' || part === 'pneumonia';
  const isBronch = part === 'bronchial_tree' || part === 'asthma';
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram bronkiolus dan alveoli">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Percabangan bronkiolus */}
      <path d="M 105 110 L 185 110 L 235 76 M 185 110 L 235 144" stroke={isBronch ? Y : BASE_STROKE} strokeWidth={isBronch ? 10 : 7} strokeLinecap="round" fill="none" filter={isBronch ? 'url(#anfis-glow)' : undefined} />
      {/* Kluster Alveoli */}
      {[
        [258, 66], [284, 62], [274, 86], [250, 90],
        [258, 134], [284, 138], [274, 162], [250, 158],
      ].map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r={part === 'emphysema' ? 17 : 15}
          fill={isAlv ? Y_SOFT : BASE_FILL}
          stroke={isAlv ? Y_STROKE : BASE_STROKE}
          strokeWidth={isAlv ? 2.2 : 1.4}
          strokeDasharray={part === 'emphysema' ? '4 3' : undefined}
        />
      ))}
      {part === 'pneumonia' && (
        <text x="308" y="114" fontSize="10.5" fill={Y}>Eksudat / Cairan</text>
      )}
      {isBronch && <Marker x={165} y={110} />}
      {isAlv && <Marker x={272} y={76} />}
    </svg>
  );
}

function RespiratoryMusclesDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram otot-otot pernapasan dan diafragma">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Sternum */}
      <rect x="200" y="54" width="20" height="84" rx="5" {...hl(part, 'sternocleidomastoid')} />
      {/* M. sternokleidomastoid (mengangkat sternum) */}
      <path d="M 164 24 L 204 56 M 256 24 L 216 56" stroke={part === 'sternocleidomastoid' ? Y : BASE_STROKE} strokeWidth={part === 'sternocleidomastoid' ? 6 : 3.5} strokeLinecap="round" filter={part === 'sternocleidomastoid' ? 'url(#anfis-glow)' : undefined} />
      {/* Iga kiri & kanan */}
      {[70, 94, 118].map((y) => (
        <g key={y}>
          <path d={`M 200 ${y} Q 140 ${y + 6} 125 ${y + 22}`} fill="none" stroke={BASE_STROKE} strokeWidth="6" strokeLinecap="round" opacity="0.55" />
          <path d={`M 220 ${y} Q 280 ${y + 6} 295 ${y + 22}`} fill="none" stroke={BASE_STROKE} strokeWidth="6" strokeLinecap="round" opacity="0.55" />
        </g>
      ))}
      {/* Otot interkostalis */}
      <path
        d="M 142 84 L 146 108 M 278 84 L 274 108 M 136 108 L 140 132 M 284 108 L 280 132"
        stroke={part === 'intercostals_ext' || part === 'intercostals_both' ? Y : BASE_STROKE}
        strokeWidth={part === 'intercostals_ext' || part === 'intercostals_both' ? 5.5 : 2.5}
        strokeLinecap="round"
        filter={part === 'intercostals_ext' || part === 'intercostals_both' ? 'url(#anfis-glow)' : undefined}
      />
      {/* Diafragma */}
      <path
        d={part === 'diaphragm_in' ? 'M 118 170 Q 210 158 302 170' : 'M 118 164 Q 210 134 302 164'}
        fill="none"
        stroke={part === 'diaphragm_in' ? Y : BASE_STROKE}
        strokeWidth={part === 'diaphragm_in' ? 8 : 5}
        strokeLinecap="round"
        filter={part === 'diaphragm_in' ? 'url(#anfis-glow)' : undefined}
      />
      {part === 'sternocleidomastoid' && <Marker x={182} y={40} />}
      {(part === 'intercostals_ext' || part === 'intercostals_both') && <Marker x={276} y={96} />}
      {part === 'diaphragm_in' && <Marker x={210} y={164} />}
    </svg>
  );
}

function UrinaryTractDiagram({ part }) {
  const hlKidneyL = part === 'kidney';
  const hlKidneyR = part === 'kidney' || part === 'kidney_right_lower';
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram saluran kemih">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Ginjal Kanan (anatomis lebih rendah) */}
      <ellipse cx="164" cy="70" rx="18" ry="26" fill={hlKidneyR ? Y : BASE_FILL} stroke={hlKidneyR ? Y_STROKE : BASE_STROKE} strokeWidth={hlKidneyR ? 2.4 : 1.5} />
      {/* Ginjal Kiri (sedikit lebih tinggi) */}
      <ellipse cx="256" cy="58" rx="18" ry="26" fill={hlKidneyL ? Y : BASE_FILL} stroke={hlKidneyL ? Y_STROKE : BASE_STROKE} strokeWidth={hlKidneyL ? 2.4 : 1.5} />
      {/* Ureter kanan & kiri */}
      <path d="M 176 80 Q 186 122 198 150 M 244 68 Q 234 115 222 150" {...hlStroke(part, 'ureter')} />
      {/* Vesika Urinaria */}
      <ellipse cx="210" cy="160" rx="28" ry="20" {...hl(part, 'bladder')} />
      {part === 'bladder_fundus' && (
        <path d="M 184 156 Q 210 132 236 156 Z" fill={Y} stroke={Y_STROKE} strokeWidth="2" filter="url(#anfis-glow)" />
      )}
      {/* Uretra */}
      <rect x="206" y="180" width="8" height="28" rx="3" {...hl(part, 'urethra')} />
      <text x="92" y="72" fontSize="10" fill={TEXT_MUTED}>Kanan</text>
      <text x="282" y="62" fontSize="10" fill={TEXT_MUTED}>Kiri</text>
      {(part === 'kidney' || part === 'kidney_right_lower') && <Marker x={164} y={70} />}
      {part === 'ureter' && <Marker x={186} y={118} />}
      {part === 'bladder' && <Marker x={210} y={160} />}
      {part === 'bladder_fundus' && <Marker x={210} y={146} />}
      {part === 'urethra' && <Marker x={210} y={194} />}
    </svg>
  );
}

function KidneyCrossDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram potongan longitudinal ginjal">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Kapsula fibrosa + Korteks */}
      <path
        d="M 218 28 C 145 28 122 76 122 110 C 122 148 145 192 218 192 C 254 192 266 156 246 132 C 236 120 236 100 246 88 C 266 64 254 28 218 28 Z"
        fill={part === 'cortex' ? Y : BASE_FILL}
        stroke={part === 'capsule' ? Y : BASE_STROKE}
        strokeWidth={part === 'capsule' ? 5.5 : 2}
        filter={part === 'capsule' || part === 'cortex' ? 'url(#anfis-glow)' : undefined}
      />
      {/* Medula / Piramida Renalis */}
      {[
        'M 164 62 L 194 86 L 182 100 Z',
        'M 150 110 L 188 104 L 188 120 Z',
        'M 164 158 L 194 134 L 182 120 Z',
      ].map((d, i) => (
        <path key={i} d={d} {...hl(part, 'medulla')} />
      ))}
      {/* Pelvis renalis + ureter keluar */}
      <path d="M 192 92 L 246 102 L 290 150 L 274 158 L 236 122 L 192 128 Z" {...hl(part, 'pelvis')} />
      {part === 'capsule' && <Marker x={123} y={110} />}
      {part === 'cortex' && <Marker x={142} y={76} />}
      {part === 'medulla' && <Marker x={174} y={110} />}
      {part === 'pelvis' && <Marker x={222} y={112} />}
    </svg>
  );
}

function NephronDiagram({ part }) {
  const all = part === 'all' || part === 'pathway';
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram struktur nefron ginjal">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Arteriol aferen */}
      <path d="M 48 64 L 86 72" {...hlStroke(part, 'afferent_arteriole')} />
      {/* Glomerulus */}
      <circle cx="102" cy="76" r="14" {...hl(part, 'glomerulus', all ? 'glomerulus' : '')} />
      {/* Kapsula Bowman */}
      <path d="M 92 54 A 24 24 0 1 0 116 98" fill="none" stroke={part === 'bowman' || all ? Y : BASE_STROKE} strokeWidth={part === 'bowman' ? 5 : 3} strokeLinecap="round" />
      {/* Tubulus Kontortus Proksimal (PCT) */}
      <path d="M 122 86 Q 145 58 164 82 Q 182 104 202 82" {...hlStroke(part, 'pct', 'pathway', 'all')} />
      {/* Loop of Henle */}
      <path
        d={part === 'juxtamedullary' ? 'M 202 82 L 202 192 Q 214 204 226 192 L 226 82' : 'M 202 82 L 202 162 Q 214 176 226 162 L 226 82'}
        {...hlStroke(part, 'loop_henle', 'cortical_nephron', 'juxtamedullary', 'pathway', 'all')}
      />
      {/* Tubulus Kontortus Distal (DCT) */}
      <path d="M 226 82 Q 248 56 268 80 Q 288 100 310 78" {...hlStroke(part, 'dct', 'pathway', 'all')} />
      {/* Duktus kolektivus */}
      <rect x="310" y="54" width="16" height="128" rx="6" fill={all ? Y_SOFT : BASE_FILL} stroke={BASE_STROKE} strokeWidth="1.4" />
      {part === 'afferent_arteriole' && <Marker x={68} y={68} />}
      {part === 'glomerulus' && <Marker x={102} y={76} />}
      {part === 'bowman' && <Marker x={86} y={88} />}
      {part === 'pct' && <Marker x={164} y={82} />}
      {(part === 'loop_henle' || part === 'cortical_nephron' || part === 'juxtamedullary') && <Marker x={214} y={160} />}
      {part === 'dct' && <Marker x={268} y={80} />}
    </svg>
  );
}

function EndocrineBrainDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram hipotalamus dan kelenjar hipofisis">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Dasar os sphenoidalis / Sella tursika */}
      <path d="M 118 164 L 166 164 Q 210 198 254 164 L 302 164" fill="none" stroke={part === 'pituitary_sella' ? Y : BASE_STROKE} strokeWidth={part === 'pituitary_sella' ? 5.5 : 3} strokeLinecap="round" />
      {/* Hipotalamus */}
      <path d="M 155 42 Q 210 26 265 42 L 245 84 L 175 84 Z" {...hl(part, 'hypothalamus')} />
      {/* Infundibulum & sistem portal */}
      <rect x="200" y="84" width="20" height="36" {...hl(part, 'portal_system')} />
      {/* Lobus anterior hipofisis */}
      <path d="M 206 120 C 176 120 174 164 206 164 Z" {...hl(part, 'anterior_pituitary', 'pituitary_sella')} />
      {/* Lobus posterior hipofisis */}
      <path d="M 214 120 C 246 120 244 164 214 164 Z" {...hl(part, 'posterior_pituitary', 'pituitary_sella')} />
      <text x="116" y="144" fontSize="10" fill={TEXT_MUTED}>Anterior</text>
      <text x="258" y="144" fontSize="10" fill={TEXT_MUTED}>Posterior</text>
      {part === 'hypothalamus' && <Marker x={210} y={60} />}
      {part === 'portal_system' && <Marker x={210} y={102} />}
      {part === 'anterior_pituitary' && <Marker x={192} y={142} />}
      {part === 'posterior_pituitary' && <Marker x={228} y={142} />}
      {part === 'pituitary_sella' && <Marker x={210} y={168} />}
    </svg>
  );
}

function ThyroidDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram kelenjar tiroid dan paratiroid">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Trakea belakang */}
      <rect x="194" y="28" width="32" height="160" rx="6" fill={BASE_FILL} stroke={BASE_STROKE} strokeWidth="1.2" />
      {/* Lobus kanan & kiri tiroid */}
      <ellipse cx="164" cy="108" rx="28" ry="48" {...hl(part, 'follicle_cells')} />
      <ellipse cx="256" cy="108" rx="28" ry="48" {...hl(part, 'follicle_cells')} />
      {/* Isthmus penghubung tengah */}
      <rect x="184" y="100" width="52" height="20" rx="4" {...hl(part, 'isthmus')} />
      {/* Koloid folikel (inset visual) */}
      <circle cx="164" cy="108" r="14" {...hl(part, 'colloid')} />
      {/* 4 Kelenjar Paratiroid (posterior) */}
      {[
        [156, 80], [156, 134], [264, 80], [264, 134],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="6.5" {...hl(part, 'parathyroid')} />
      ))}
      {part === 'isthmus' && <Marker x={210} y={110} />}
      {part === 'follicle_cells' && <Marker x={256} y={108} />}
      {part === 'colloid' && <Marker x={164} y={108} />}
      {part === 'parathyroid' && <Marker x={264} y={80} />}
    </svg>
  );
}

function AdrenalDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram kelenjar adrenal di atas ginjal">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Ginjal di bawah */}
      <ellipse cx="210" cy="148" rx="52" ry="40" fill={BASE_FILL} stroke={BASE_STROKE} strokeWidth="1.4" />
      {/* Kelenjar Adrenal triangular (Korteks luar) */}
      <path d="M 164 106 L 210 38 L 256 106 Z" {...hl(part, 'adrenal', 'cortex')} />
      {/* Medula adrenal di tengah */}
      <path d="M 186 96 L 210 62 L 234 96 Z" {...hl(part, 'medulla', 'adrenal')} />
      <text x="184" y="152" fontSize="10.5" fill={TEXT_MUTED}>Ginjal</text>
      {part === 'adrenal' && <Marker x={210} y={76} />}
      {part === 'cortex' && <Marker x={182} y={92} />}
      {part === 'medulla' && <Marker x={210} y={84} />}
    </svg>
  );
}

function PancreasDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram kelenjar pankreas dan pulau Langerhans">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      <path d="M 92 128 C 86 96 122 86 154 96 L 296 76 C 324 72 332 96 308 110 L 154 142 C 122 152 96 150 92 128 Z" fill={BASE_FILL} stroke={BASE_STROKE} strokeWidth="1.8" />
      {/* Pulau Langerhans (sel beta) */}
      {[
        [154, 118], [202, 110], [244, 102], [284, 94],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="7.5" {...hl(part, 'islets')} />
      ))}
      {part === 'islets' && <Marker x={202} y={110} />}
    </svg>
  );
}

function ColonDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram anatomi usus besar">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Mesokolon transversum */}
      <path d="M 122 46 Q 210 30 298 46 L 292 64 Q 210 50 128 64 Z" {...hl(part, 'mesocolon')} />
      {/* Sekum (bawah kanan anatomi = kiri gambar) */}
      <ellipse cx="122" cy="148" rx="22" ry="20" {...hl(part, 'cecum')} />
      {/* Katup ileosekal + ujung ileum */}
      <path d="M 76 142 L 106 142" stroke={part === 'ileocecal_valve' ? Y : BASE_STROKE} strokeWidth={part === 'ileocecal_valve' ? 6 : 4} strokeLinecap="round" />
      {/* Apendiks vermiformis */}
      <path d="M 118 168 Q 112 192 128 196" fill="none" stroke={part === 'appendix' ? Y : BASE_STROKE} strokeWidth={part === 'appendix' ? 6 : 3.5} strokeLinecap="round" filter={part === 'appendix' ? 'url(#anfis-glow)' : undefined} />
      {/* Kolon asendens */}
      <rect x="108" y="72" width="28" height="62" rx="8" {...hl(part, 'ascending', 'haustra')} />
      {/* Fleksura hepatika */}
      <circle cx="124" cy="68" r="14" {...hl(part, 'hepatic_flexure')} />
      {/* Kolon transversum */}
      <rect x="134" y="54" width="152" height="26" rx="8" {...hl(part, 'transverse', 'haustra')} />
      {/* Fleksura splenika */}
      <circle cx="294" cy="66" r="14" {...hl(part, 'splenic_flexure')} />
      {/* Kolon desendens */}
      <rect x="282" y="72" width="28" height="72" rx="8" {...hl(part, 'descending', 'haustra')} />
      {/* Kolon sigmoid */}
      <path d="M 294 144 Q 290 170 250 164 Q 212 158 210 176" {...hlStroke(part, 'sigmoid')} />
      {/* Rektum */}
      <rect x="198" y="176" width="24" height="26" rx="4" {...hl(part, 'rectum')} />
      {/* Sfingter anal eksternal */}
      <ellipse cx="210" cy="208" rx="16" ry="5.5" {...hl(part, 'anal_sphincter')} />
      {/* Taenia coli (pita longitudinal tengah kolon) */}
      <path d="M 122 134 L 122 68 L 296 68 L 296 144" fill="none" stroke={part === 'taenia_coli' ? Y : BASE_STROKE} strokeWidth={part === 'taenia_coli' ? 4 : 1.3} strokeDasharray={part === 'taenia_coli' ? undefined : '4 3'} filter={part === 'taenia_coli' ? 'url(#anfis-glow)' : undefined} />
      {/* Epiploic appendages */}
      {[
        [164, 84], [202, 84], [244, 84], [314, 108],
      ].map(([cx, cy], idx) => (
        <ellipse key={idx} cx={cx} cy={cy} rx="5.5" ry="3.5" {...hl(part, 'epiploic')} />
      ))}

      {part === 'cecum' && <Marker x={122} y={148} />}
      {part === 'ileocecal_valve' && <Marker x={102} y={142} />}
      {part === 'appendix' && <Marker x={122} y={186} />}
      {part === 'ascending' && <Marker x={122} y={104} />}
      {part === 'hepatic_flexure' && <Marker x={124} y={68} />}
      {part === 'transverse' && <Marker x={210} y={67} />}
      {part === 'splenic_flexure' && <Marker x={294} y={66} />}
      {part === 'descending' && <Marker x={296} y={108} />}
      {part === 'sigmoid' && <Marker x={252} y={163} />}
      {part === 'rectum' && <Marker x={210} y={189} />}
      {part === 'anal_sphincter' && <Marker x={210} y={208} />}
      {part === 'haustra' && <Marker x={190} y={67} />}
      {part === 'taenia_coli' && <Marker x={232} y={68} />}
      {part === 'epiploic' && <Marker x={202} y={84} />}
      {part === 'mesocolon' && <Marker x={210} y={44} />}
    </svg>
  );
}

function ColonHistologyDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram preparat histologi usus besar">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>
      {/* Submukosa */}
      <rect x="65" y="160" width="290" height="36" rx="4" {...hl(part, 'submucosa')} />
      {/* Muscularis mucosae */}
      <rect x="65" y="146" width="290" height="14" fill={BASE_FILL_ALT} stroke={BASE_STROKE} strokeWidth="1.2" />
      {/* Kripta / Intestinal gland (lekukan ke dalam mukosa) */}
      <path d="M 90 56 L 164 56 L 172 138 L 248 138 L 256 56 L 330 56 L 330 146 L 90 146 Z" {...hl(part, 'intestinal_gland')} />
      {/* Sel absorptif sepanjang epitel */}
      {[100, 122, 144, 276, 298, 318].map((x) => (
        <rect key={x} x={x} y="48" width="16" height="36" rx="3" {...hl(part, 'absorptive_cell')} />
      ))}
      {/* Mikrovili di permukaan apikal sel absorptif */}
      {[102, 108, 114, 124, 130, 136, 278, 284, 290].map((x) => (
        <line key={x} x1={x} y1="48" x2={x} y2="39" stroke={part === 'microvilli' ? Y : BASE_STROKE} strokeWidth={part === 'microvilli' ? 2.8 : 1.3} />
      ))}
      {/* Sel goblet (piala berisi mukus di dalam kripta) */}
      {[
        [192, 92], [228, 92], [192, 120], [228, 120],
      ].map(([cx, cy], idx) => (
        <ellipse key={idx} cx={cx} cy={cy} rx="10" ry="13" {...hl(part, 'goblet_cell')} />
      ))}
      <text x="72" y="28" fontSize="10" fill={TEXT_MUTED}>Lumen</text>
      {part === 'microvilli' && <Marker x={112} y={42} />}
      {part === 'absorptive_cell' && <Marker x={130} y={66} />}
      {part === 'goblet_cell' && <Marker x={192} y={92} />}
      {part === 'intestinal_gland' && <Marker x={210} y={132} />}
      {part === 'submucosa' && <Marker x={210} y={178} />}
    </svg>
  );
}

// ── 24. Jantung: 4 Ruang, 4 Katup, Pembuluh Besar & Lapisan Dinding (Cor) ──
function HeartChambersValvesDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 230" className="anfis-svg" role="img" aria-label="Diagram 2D potongan koronal jantung: 4 ruang, 4 katup, dan pembuluh darah besar">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* Vena Kava Superior & Inferior (Biru Vena) */}
      <path
        d="M 118 22 L 118 76 M 118 164 L 118 206"
        stroke={part === 'vena_cava' ? Y : '#3b82f6'}
        strokeWidth={part === 'vena_cava' ? 11 : 8}
        strokeLinecap="round"
        filter={part === 'vena_cava' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Aorta & Arkus Aorta (Merah Arteri) */}
      <path
        d="M 222 104 L 222 44 C 222 20 268 20 274 44 L 274 70"
        fill="none"
        stroke={part === 'aorta' ? Y : '#ef4444'}
        strokeWidth={part === 'aorta' ? 12 : 9}
        strokeLinecap="round"
        filter={part === 'aorta' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Arteri Pulmonalis / Trunkus Pulmonalis (Ungu) */}
      <path
        d="M 188 106 L 188 52 L 146 38 M 188 52 L 242 38"
        fill="none"
        stroke={part === 'pulmonary_artery' ? Y : '#8b5cf6'}
        strokeWidth={part === 'pulmonary_artery' ? 9 : 6.5}
        strokeLinecap="round"
        filter={part === 'pulmonary_artery' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Vena Pulmonalis Kiri & Kanan menuju Atrium Kiri */}
      <path
        d="M 314 76 L 278 86 M 316 96 L 278 98"
        fill="none"
        stroke={part === 'pulmonary_vein' ? Y : '#f43f5e'}
        strokeWidth={part === 'pulmonary_vein' ? 7 : 5}
        strokeLinecap="round"
        filter={part === 'pulmonary_vein' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Lapisan Dinding Jantung / Miokardium Luar & Septum Interventrikular */}
      <path
        d="M 102 74 C 84 114 96 176 206 210 C 306 176 318 114 294 74 C 270 54 130 54 102 74 Z"
        fill={part === 'myocardium' ? 'rgba(250,204,21,0.22)' : 'rgba(184, 59, 72, 0.22)'}
        stroke={part === 'myocardium' ? Y : '#e11d48'}
        strokeWidth={part === 'myocardium' ? 3.5 : 2}
        filter={part === 'myocardium' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Atrium Kanan (RA - Sisi Kiri Gambar) */}
      <path
        d="M 110 74 C 102 92 106 116 136 118 L 176 118 L 176 74 Z"
        fill={part === 'ra' ? Y_SOFT : 'rgba(59, 130, 246, 0.36)'}
        stroke={part === 'ra' ? Y : '#60a5fa'}
        strokeWidth={part === 'ra' ? 2.8 : 1.6}
        filter={part === 'ra' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Atrium Kiri (LA - Sisi Kanan Gambar) */}
      <path
        d="M 228 74 L 276 74 C 288 90 284 114 260 118 L 228 118 Z"
        fill={part === 'la' ? Y_SOFT : 'rgba(239, 68, 68, 0.36)'}
        stroke={part === 'la' ? Y : '#f87171'}
        strokeWidth={part === 'la' ? 2.8 : 1.6}
        filter={part === 'la' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Ventrikel Kanan (RV) */}
      <path
        d="M 114 126 L 194 126 L 196 196 C 144 182 114 156 114 126 Z"
        fill={part === 'rv' ? Y_SOFT : 'rgba(37, 99, 235, 0.42)'}
        stroke={part === 'rv' ? Y : '#3b82f6'}
        strokeWidth={part === 'rv' ? 2.8 : 1.6}
        filter={part === 'rv' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Ventrikel Kiri (LV - Dinding Miokardium Tebal) */}
      <path
        d="M 212 126 L 282 126 C 282 160 254 188 210 198 Z"
        fill={part === 'lv' ? Y_SOFT : 'rgba(220, 38, 38, 0.45)'}
        stroke={part === 'lv' ? Y : '#ef4444'}
        strokeWidth={part === 'lv' ? 3.2 : 2.2}
        filter={part === 'lv' ? 'url(#anfis-glow)' : undefined}
      />

      {/* 1. Katup Trikuspid (Valva tricuspidalis - antara RA & RV) */}
      <g filter={part === 'valve_tricuspid' ? 'url(#anfis-glow)' : undefined}>
        <ellipse
          cx="150"
          cy="122"
          rx="24"
          ry="7.5"
          fill={part === 'valve_tricuspid' ? Y : '#f8fafc'}
          stroke={part === 'valve_tricuspid' ? '#ca8a04' : '#38bdf8'}
          strokeWidth={part === 'valve_tricuspid' ? 2.8 : 1.8}
        />
        <path d="M 134 122 L 150 132 L 166 122" fill="none" stroke={part === 'valve_tricuspid' ? '#713f12' : '#0284c7'} strokeWidth="1.8" />
      </g>

      {/* 2. Katup Bikuspid / Mitral (Valva mitralis - antara LA & LV) */}
      <g filter={part === 'valve_mitral' ? 'url(#anfis-glow)' : undefined}>
        <ellipse
          cx="252"
          cy="122"
          rx="23"
          ry="7.5"
          fill={part === 'valve_mitral' ? Y : '#f8fafc'}
          stroke={part === 'valve_mitral' ? '#ca8a04' : '#fb7185'}
          strokeWidth={part === 'valve_mitral' ? 2.8 : 1.8}
        />
        <path d="M 238 122 L 252 132 L 266 122" fill="none" stroke={part === 'valve_mitral' ? '#713f12' : '#e11d48'} strokeWidth="1.8" />
      </g>

      {/* 3. Katup Semilunar Pulmonal (Valva semilunaris pulmonalis - pintu keluar RV ke Trunkus Pulmonalis) */}
      <circle
        cx="188"
        cy="108"
        r="10"
        fill={part === 'valve_pulmonary' ? Y : '#e2e8f0'}
        stroke={part === 'valve_pulmonary' ? '#ca8a04' : '#8b5cf6'}
        strokeWidth={part === 'valve_pulmonary' ? 3 : 2}
        filter={part === 'valve_pulmonary' ? 'url(#anfis-glow)' : undefined}
      />

      {/* 4. Katup Semilunar Aorta (Valva semilunaris aortae - pintu keluar LV ke Aorta) */}
      <circle
        cx="222"
        cy="108"
        r="10"
        fill={part === 'valve_aortic' ? Y : '#e2e8f0'}
        stroke={part === 'valve_aortic' ? '#ca8a04' : '#ef4444'}
        strokeWidth={part === 'valve_aortic' ? 3 : 2}
        filter={part === 'valve_aortic' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Arteri Koronaria di permukaan miokardium */}
      <path
        d="M 228 114 Q 244 148 222 184 M 216 114 Q 176 144 186 180"
        fill="none"
        stroke={part === 'coronary' ? Y : '#fb923c'}
        strokeWidth={part === 'coronary' ? 4.2 : 2.2}
        strokeDasharray={part === 'coronary' ? undefined : '4 2'}
        filter={part === 'coronary' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Label Ringkas Ilmiah */}
      <text x="120" y="98" fontSize="9.5" fontWeight="700" fill="#e2e8f0">RA (Atrium Kanan)</text>
      <text x="234" y="98" fontSize="9.5" fontWeight="700" fill="#e2e8f0">LA (Atrium Kiri)</text>
      <text x="126" y="160" fontSize="9.5" fontWeight="700" fill="#bae6fd">RV (Ventrikel Kanan)</text>
      <text x="224" y="160" fontSize="9.5" fontWeight="700" fill="#fecdd3">LV (Ventrikel Kiri)</text>
      <text x="18" y="125" fontSize="9" fill="#fde047">Katup Trikuspid</text>
      <text x="312" y="125" fontSize="9" fill="#fde047">Katup Mitral</text>

      {part === 'ra' && <Marker x={142} y={96} />}
      {part === 'la' && <Marker x={254} y={96} />}
      {part === 'rv' && <Marker x={156} y={156} />}
      {part === 'lv' && <Marker x={246} y={156} />}
      {part === 'valve_tricuspid' && <Marker x={150} y={122} />}
      {part === 'valve_mitral' && <Marker x={252} y={122} />}
      {part === 'valve_pulmonary' && <Marker x={188} y={108} />}
      {part === 'valve_aortic' && <Marker x={222} y={108} />}
      {part === 'aorta' && <Marker x={246} y={32} />}
      {part === 'vena_cava' && <Marker x={118} y={48} />}
      {part === 'pulmonary_artery' && <Marker x={188} y={54} />}
      {part === 'pulmonary_vein' && <Marker x={296} y={84} />}
      {part === 'coronary' && <Marker x={232} y={152} />}
      {part === 'myocardium' && <Marker x={206} y={204} />}
    </svg>
  );
}

// ── 25. Sistem Konduksi Listrik Jantung (SA Node, AV Node, Berkas His, Purkinje) ──
function HeartConductionDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 225" className="anfis-svg" role="img" aria-label="Diagram sistem konduksi listrik jantung: Nodus SA, Nodus AV, Berkas His, dan Serat Purkinje">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* Siluet Jantung & 4 Ruang */}
      <path
        d="M 106 64 C 86 106 98 172 206 206 C 308 172 318 106 292 64 C 266 44 134 44 106 64 Z"
        fill={part === 'cardiac_cycle' ? 'rgba(250,204,21,0.16)' : BASE_FILL}
        stroke={part === 'cardiac_cycle' ? Y : BASE_STROKE}
        strokeWidth="2"
      />
      {/* Septum Interatrial & Interventrikular */}
      <line x1="204" y1="56" x2="204" y2="198" stroke={BASE_STROKE} strokeWidth="3.5" />
      <line x1="104" y1="116" x2="296" y2="116" stroke={BASE_STROKE} strokeWidth="2.5" strokeDasharray="5 3" />

      {/* Jalur Internodal dari SA ke AV */}
      <path
        d="M 136 74 Q 168 80 196 108 M 136 74 Q 154 102 196 108"
        fill="none"
        stroke={part === 'sa_node' || part === 'av_node' ? Y : '#38bdf8'}
        strokeWidth="2.4"
        strokeDasharray="4 2"
      />

      {/* 1. Nodus SA (Sinoatrial Node - Pacemaker 60-100x/mnt) */}
      <circle
        cx="136"
        cy="74"
        r="11"
        fill={part === 'sa_node' ? Y : '#10b981'}
        stroke="#0f172a"
        strokeWidth="2"
        filter={part === 'sa_node' ? 'url(#anfis-glow)' : undefined}
      />

      {/* 2. Nodus AV (Atrioventricular Node - Delay ~0.1 dtk) */}
      <circle
        cx="196"
        cy="108"
        r="10"
        fill={part === 'av_node' ? Y : '#06b6d4'}
        stroke="#0f172a"
        strokeWidth="2"
        filter={part === 'av_node' ? 'url(#anfis-glow)' : undefined}
      />

      {/* 3. Berkas His (Fasciculus atrioventricularis) & Cabang Berkas Kanan-Kiri */}
      <path
        d="M 196 118 L 204 138 M 204 138 L 184 174 M 204 138 L 226 174"
        fill="none"
        stroke={part === 'bundle_his' ? Y : '#a855f7'}
        strokeWidth={part === 'bundle_his' ? 6 : 4}
        strokeLinecap="round"
        filter={part === 'bundle_his' ? 'url(#anfis-glow)' : undefined}
      />

      {/* 4. Serat Purkinje (Myofibrae conducentes Purkinje) */}
      <path
        d="M 184 174 C 150 184 124 162 122 134 M 164 178 L 144 156 M 226 174 C 260 184 282 162 284 134 M 248 178 L 266 156"
        fill="none"
        stroke={part === 'purkinje' ? Y : '#ec4899'}
        strokeWidth={part === 'purkinje' ? 5.5 : 3.5}
        strokeLinecap="round"
        filter={part === 'purkinje' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Gelombang EKG P-QRS-T di pojok kanan */}
      <path
        d="M 318 176 L 330 176 Q 336 166 342 176 L 348 176 L 352 184 L 358 142 L 364 190 L 370 176 L 378 176 Q 386 162 394 176 L 406 176"
        fill="none"
        stroke={part === 'cardiac_cycle' ? Y : '#22c55e'}
        strokeWidth="2.5"
      />
      <text x="328" y="198" fontSize="8.5" fill={TEXT_LIGHT}>EKG: P - QRS - T</text>

      <text x="20" y="76" fontSize="9.5" fontWeight="700" fill="#6ee7b7">1. Nodus SA (Pacemaker)</text>
      <text x="20" y="110" fontSize="9.5" fontWeight="700" fill="#67e8f9">2. Nodus AV (Delay 0.1s)</text>
      <text x="20" y="142" fontSize="9.5" fontWeight="700" fill="#d8b4fe">3. Berkas His (Septum)</text>
      <text x="20" y="174" fontSize="9.5" fontWeight="700" fill="#f9a8d4">4. Serat Purkinje</text>

      {part === 'sa_node' && <Marker x={136} y={74} />}
      {part === 'av_node' && <Marker x={196} y={108} />}
      {part === 'bundle_his' && <Marker x={204} y={142} />}
      {part === 'purkinje' && <Marker x={264} y={168} />}
      {part === 'cardiac_cycle' && <Marker x={358} y={164} />}
    </svg>
  );
}

// ── 26. Sirkulasi Darah Pulmonal & Sistemik (Peredaran Darah Kecil & Besar) ──
function BloodCirculationDiagram({ part }) {
  const isPulm = part === 'pulmonary_circuit' || part === 'both_circuits';
  const isSyst = part === 'systemic_circuit' || part === 'both_circuits';
  return (
    <svg viewBox="0 0 420 230" className="anfis-svg" role="img" aria-label="Diagram sirkulasi darah pulmonal dan sistemik lengkap dengan saturasi O2">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* Kapiler Paru-Paru (Atas) */}
      <rect
        x="130"
        y="16"
        width="160"
        height="42"
        rx="14"
        fill={isPulm ? Y_SOFT : 'rgba(56, 189, 248, 0.2)'}
        stroke={isPulm ? Y : '#38bdf8'}
        strokeWidth={isPulm ? 2.8 : 1.8}
        filter={isPulm ? 'url(#anfis-glow)' : undefined}
      />
      <text x="152" y="34" fontSize="10" fontWeight="700" fill="#e0f2fe">Kapiler Alveolus Paru</text>
      <text x="150" y="48" fontSize="8.5" fill="#7dd3fc">Pertukaran CO₂ → O₂ (Pulmo)</text>

      {/* Jalur Sirkulasi Pulmonal: RV -> Arteri Pulmonalis (Kiri, Biru) -> Paru -> Vena Pulmonalis (Kanan, Merah) -> LA */}
      <path
        d="M 176 102 C 110 102 104 38 130 38"
        fill="none"
        stroke={isPulm ? Y : '#3b82f6'}
        strokeWidth={isPulm ? 5.5 : 4}
        filter={isPulm ? 'url(#anfis-glow)' : undefined}
      />
      <path
        d="M 290 38 C 316 38 310 102 244 102"
        fill="none"
        stroke={isPulm ? Y : '#ef4444'}
        strokeWidth={isPulm ? 5.5 : 4}
        filter={isPulm ? 'url(#anfis-glow)' : undefined}
      />

      {/* Jantung Tengah (RA/RV Kanan = Biru, LA/LV Kiri = Merah) */}
      <rect x="166" y="86" width="42" height="54" rx="8" fill="rgba(37,99,235,0.45)" stroke="#60a5fa" strokeWidth="1.8" />
      <rect x="212" y="86" width="42" height="54" rx="8" fill="rgba(220,38,38,0.45)" stroke="#f87171" strokeWidth="1.8" />
      <text x="174" y="106" fontSize="9.5" fontWeight="700" fill="#dbeafe">RA</text>
      <text x="174" y="128" fontSize="9.5" fontWeight="700" fill="#dbeafe">RV</text>
      <text x="224" y="106" fontSize="9.5" fontWeight="700" fill="#fee2e2">LA</text>
      <text x="224" y="128" fontSize="9.5" fontWeight="700" fill="#fee2e2">LV</text>

      {/* Jalur Sirkulasi Sistemik: LV -> Aorta (Kanan, Merah) -> Kapiler Jaringan -> Vena Kava (Kiri, Biru) -> RA */}
      <path
        d="M 244 132 C 324 132 324 192 290 192"
        fill="none"
        stroke={isSyst ? Y : '#ef4444'}
        strokeWidth={isSyst ? 6 : 4.5}
        filter={isSyst ? 'url(#anfis-glow)' : undefined}
      />
      <path
        d="M 130 192 C 96 192 96 132 176 132"
        fill="none"
        stroke={isSyst ? Y : '#3b82f6'}
        strokeWidth={isSyst ? 6 : 4.5}
        filter={isSyst ? 'url(#anfis-glow)' : undefined}
      />

      {/* Kapiler Jaringan Sistemik (Bawah) */}
      <rect
        x="130"
        y="170"
        width="160"
        height="44"
        rx="14"
        fill={isSyst ? Y_SOFT : 'rgba(244, 63, 94, 0.2)'}
        stroke={isSyst ? Y : '#fb7185'}
        strokeWidth={isSyst ? 2.8 : 1.8}
        filter={isSyst ? 'url(#anfis-glow)' : undefined}
      />
      <text x="145" y="189" fontSize="10" fontWeight="700" fill="#ffe4e6">Kapiler Organ & Jaringan</text>
      <text x="148" y="203" fontSize="8.5" fill="#fda4af">Sirkulasi Sistemik (Seluruh Tubuh)</text>

      {/* Label Samping */}
      <text x="16" y="64" fontSize="9" fill="#93c5fd">Arteri Pulmonalis (CO₂)</text>
      <text x="304" y="64" fontSize="9" fill="#fca5a5">Vena Pulmonalis (O₂)</text>
      <text x="16" y="162" fontSize="9" fill="#93c5fd">Vena Kava (CO₂)</text>
      <text x="314" y="162" fontSize="9" fill="#fca5a5">Aorta Sistemik (O₂)</text>

      {part === 'pulmonary_circuit' && <Marker x={210} y={36} />}
      {part === 'systemic_circuit' && <Marker x={210} y={192} />}
      {part === 'both_circuits' && <Marker x={210} y={114} />}
    </svg>
  );
}

// ── 27. Histologi Pembuluh Darah: Arteri, Vena (Katup) & Kapiler Endotel ──
function BloodVesselsDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 225" className="anfis-svg" role="img" aria-label="Diagram perbandingan struktur histologi arteri, vena berkatup, dan kapiler">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* 1. ARTERI (Kiri): Tunika Media Otot Polos Tebal & Lumen Bulat Sempit */}
      <g filter={part === 'artery' ? 'url(#anfis-glow)' : undefined}>
        <circle cx="88" cy="108" r="54" fill="rgba(239,68,68,0.22)" stroke={part === 'artery' ? Y : '#f87171'} strokeWidth={part === 'artery' ? 3 : 1.8} />
        <circle cx="88" cy="108" r="42" fill="rgba(220,38,38,0.48)" stroke={part === 'artery' ? Y : '#ef4444'} strokeWidth="2.5" />
        <circle cx="88" cy="108" r="18" fill="#0f172a" stroke="#fecdd3" strokeWidth="2" />
        <text x="48" y="38" fontSize="10.5" fontWeight="700" fill={part === 'artery' ? Y : '#fca5a5'}>1. ARTERI (Arteria)</text>
        <text x="28" y="180" fontSize="8.5" fill={TEXT_LIGHT}>Tunika Media Tebal & Elastis</text>
        <text x="38" y="193" fontSize="8" fill={TEXT_MUTED}>Tekanan tinggi · Tanpa katup</text>
      </g>

      {/* 2. KAPILER (Tengah): Hanya 1 Lapis Sel Endotel & Membran Basal */}
      <g filter={part === 'capillary' ? 'url(#anfis-glow)' : undefined}>
        <path
          d="M 142 108 L 274 108"
          stroke={part === 'capillary' ? Y : '#a855f7'}
          strokeWidth={part === 'capillary' ? 18 : 14}
          strokeLinecap="round"
        />
        <line x1="150" y1="108" x2="266" y2="108" stroke="#0f172a" strokeWidth="6" strokeDasharray="8 5" />
        <text x="156" y="64" fontSize="10.5" fontWeight="700" fill={part === 'capillary' ? Y : '#d8b4fe'}>2. KAPILER (Capillare)</text>
        <text x="158" y="80" fontSize="8.5" fill={TEXT_LIGHT}>1 Lapis Endotel Selapis</text>
        <text x="156" y="142" fontSize="8.5" fill="#6ee7b7">Difusi O₂, CO₂, Glukosa</text>
      </g>

      {/* 3. VENA (Kanan): Dinding Tipis, Lumen Lebar & Katup Satu Arah (Valvula venosa) */}
      <g filter={part === 'vein' ? 'url(#anfis-glow)' : undefined}>
        <circle cx="332" cy="108" r="54" fill="rgba(59,130,246,0.22)" stroke={part === 'vein' ? Y : '#60a5fa'} strokeWidth={part === 'vein' ? 3 : 1.8} />
        <circle cx="332" cy="108" r="46" fill="rgba(37,99,235,0.34)" stroke="#3b82f6" strokeWidth="1.5" />
        <circle cx="332" cy="108" r="34" fill="#0f172a" stroke="#bfdbfe" strokeWidth="1.8" />
        {/* Katup Vena Satu Arah */}
        <path
          d="M 302 114 Q 324 94 330 88 M 362 114 Q 340 94 334 88"
          fill="none"
          stroke={part === 'vein' ? Y : '#38bdf8'}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <text x="292" y="38" fontSize="10.5" fontWeight="700" fill={part === 'vein' ? Y : '#93c5fd'}>3. VENA (Vena)</text>
        <text x="278" y="180" fontSize="8.5" fill={TEXT_LIGHT}>Lumen Lebar · Katup Satu Arah</text>
        <text x="282" y="193" fontSize="8" fill={TEXT_MUTED}>Cegah aliran balik (Valvula)</text>
      </g>

      {part === 'artery' && <Marker x={88} y={108} />}
      {part === 'capillary' && <Marker x={208} y={108} />}
      {part === 'vein' && <Marker x={332} y={96} />}
    </svg>
  );
}

// ── 28. Sel Hewan Eukariotik (Cellula Animalis) — Berwarna & Nama Ilmiah ──
function CellAnimalDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 225" className="anfis-svg" role="img" aria-label="Diagram 2D organel sel hewan eukariotik lengkap dengan nama ilmiah Latin">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* Membran Plasma & Sitoplasma (Biru) */}
      <ellipse
        cx="210"
        cy="112"
        rx="145"
        ry="86"
        fill="rgba(30, 58, 138, 0.28)"
        stroke={part === 'membrane' ? Y : '#3b82f6'}
        strokeWidth={part === 'membrane' ? 4 : 2.5}
        filter={part === 'membrane' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Nukleus & Nukleolus (Ungu) */}
      <g filter={part === 'nucleus' ? 'url(#anfis-glow)' : undefined}>
        <circle
          cx="210"
          cy="110"
          r="38"
          fill={part === 'nucleus' ? Y_SOFT : 'rgba(139, 92, 246, 0.42)'}
          stroke={part === 'nucleus' ? Y : '#a855f7'}
          strokeWidth={part === 'nucleus' ? 3 : 2.2}
        />
        <circle cx="210" cy="110" r="14" fill={part === 'nucleus' ? Y : '#7c3aed'} />
      </g>

      {/* Retikulum Endoplasma Kasar & Halus (Sian) */}
      <path
        d="M 164 88 C 144 82 144 102 162 106 C 140 112 142 132 166 130 M 154 74 C 132 72 130 140 158 144"
        fill="none"
        stroke={part === 'er' ? Y : '#06b6d4'}
        strokeWidth={part === 'er' ? 5 : 3.5}
        strokeLinecap="round"
        filter={part === 'er' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Aparatus Golgi (Hijau Zamrud) */}
      <path
        d="M 258 84 Q 282 94 262 106 M 266 78 Q 294 94 270 114 M 274 72 Q 304 94 278 122"
        fill="none"
        stroke={part === 'golgi' ? Y : '#10b981'}
        strokeWidth={part === 'golgi' ? 5 : 3.5}
        strokeLinecap="round"
        filter={part === 'golgi' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Mitokondria dengan Krista (Merah-Oranye) */}
      {[
        [114, 108, -18],
        [296, 138, 22],
      ].map(([cx, cy, rot], idx) => (
        <g
          key={idx}
          transform={`translate(${cx},${cy}) rotate(${rot})`}
          filter={part === 'mitochondria' ? 'url(#anfis-glow)' : undefined}
        >
          <ellipse
            cx="0"
            cy="0"
            rx="22"
            ry="11"
            fill={part === 'mitochondria' ? Y_SOFT : 'rgba(239, 68, 68, 0.45)'}
            stroke={part === 'mitochondria' ? Y : '#ef4444'}
            strokeWidth="2"
          />
          <path d="M -14 0 L -8 -6 L -2 6 L 4 -6 L 10 6 L 14 0" fill="none" stroke={part === 'mitochondria' ? Y : '#fca5a5'} strokeWidth="1.5" />
        </g>
      ))}

      {/* Lisosom & Sentrosom (Pink Magenta) */}
      <g filter={part === 'lysosome' ? 'url(#anfis-glow)' : undefined}>
        <circle cx="144" cy="158" r="11" fill={part === 'lysosome' ? Y : '#ec4899'} stroke="#fbcfe8" strokeWidth="1.5" />
        <circle cx="250" cy="160" r="10" fill={part === 'lysosome' ? Y : '#f43f5e'} stroke="#fecdd3" strokeWidth="1.5" />
      </g>

      <text x="164" y="54" fontSize="9.5" fontWeight="700" fill="#d8b4fe">Nucleus &amp; Nucleolus</text>
      <text x="36" y="72" fontSize="8.5" fill="#67e8f9">Reticulum Endoplasmicum</text>
      <text x="278" y="68" fontSize="8.5" fill="#6ee7b7">Complexus Golgiensis</text>
      <text x="48" y="142" fontSize="8.5" fill="#fca5a5">Mitochondrion (ATP)</text>
      <text x="274" y="172" fontSize="8.5" fill="#f9a8d4">Lysosoma &amp; Centriolum</text>
      <text x="150" y="212" fontSize="8.5" fill="#93c5fd">Membrana Plasmatica (Bilayer)</text>

      {part === 'nucleus' && <Marker x={210} y={110} />}
      {part === 'er' && <Marker x={150} y={108} />}
      {part === 'golgi' && <Marker x={278} y={96} />}
      {part === 'mitochondria' && <Marker x={114} y={108} />}
      {part === 'lysosome' && <Marker x={144} y={158} />}
      {part === 'membrane' && <Marker x={210} y={26} />}
    </svg>
  );
}

// ── 29. Sel Tumbuhan Eukariotik (Cellula Plantae) ──
function CellPlantDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 225" className="anfis-svg" role="img" aria-label="Diagram 2D organel sel tumbuhan: dinding sel, vakuola sentral, dan kloroplas">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* Dinding Sel Selulosa Poligonal (Hijau Tua) */}
      <polygon
        points="90,26 330,26 368,112 330,198 90,198 52,112"
        fill="rgba(21, 128, 61, 0.22)"
        stroke={part === 'wall' ? Y : '#22c55e'}
        strokeWidth={part === 'wall' ? 5 : 3.5}
        filter={part === 'wall' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Vakuola Sentral Besar & Tonoplas (Biru Muda) */}
      <ellipse
        cx="176"
        cy="114"
        rx="76"
        ry="54"
        fill={part === 'vacuole' ? Y_SOFT : 'rgba(56, 189, 248, 0.36)'}
        stroke={part === 'vacuole' ? Y : '#38bdf8'}
        strokeWidth={part === 'vacuole' ? 3 : 2}
        filter={part === 'vacuole' ? 'url(#anfis-glow)' : undefined}
      />
      <text x="128" y="114" fontSize="9.5" fontWeight="700" fill="#e0f2fe">Vacuola Centralis</text>
      <text x="134" y="127" fontSize="8" fill="#7dd3fc">(Tonoplastus · Turgor)</text>

      {/* Nukleus & RE (Ungu) */}
      <circle
        cx="292"
        cy="92"
        r="28"
        fill={part === 'nucleus' ? Y_SOFT : 'rgba(168, 85, 247, 0.45)'}
        stroke={part === 'nucleus' ? Y : '#a855f7'}
        strokeWidth="2.2"
        filter={part === 'nucleus' ? 'url(#anfis-glow)' : undefined}
      />
      <circle cx="292" cy="92" r="10" fill={part === 'nucleus' ? Y : '#9333ea'} />

      {/* Kloroplas dengan Tumpukan Tilakoid/Grana (Hijau Cerah) */}
      {[
        [114, 52],
        [232, 50],
        [284, 154],
      ].map(([cx, cy], idx) => (
        <g key={idx} filter={part === 'chloroplast' ? 'url(#anfis-glow)' : undefined}>
          <ellipse
            cx={cx}
            cy={cy}
            rx="22"
            ry="11"
            fill={part === 'chloroplast' ? Y : 'rgba(34, 197, 94, 0.55)'}
            stroke="#4ade80"
            strokeWidth="1.8"
          />
          <line x1={cx - 10} y1={cy} x2={cx + 10} y2={cy} stroke="#052e16" strokeWidth="2.5" strokeDasharray="3 2" />
        </g>
      ))}

      {/* Mitokondria & Diktiosom (Oranye) */}
      <ellipse
        cx="124"
        cy="176"
        rx="20"
        ry="9"
        fill={part === 'mitochondria' ? Y : 'rgba(249, 115, 22, 0.55)'}
        stroke="#fb923c"
        strokeWidth="1.8"
        filter={part === 'mitochondria' ? 'url(#anfis-glow)' : undefined}
      />

      <text x="148" y="214" fontSize="8.5" fill="#86efac">Paries Cellularis (Dinding Selulosa) & Plasmodesmata</text>

      {part === 'vacuole' && <Marker x={176} y={114} />}
      {part === 'nucleus' && <Marker x={292} y={92} />}
      {part === 'chloroplast' && <Marker x={232} y={50} />}
      {part === 'mitochondria' && <Marker x={124} y={176} />}
      {part === 'wall' && <Marker x={90} y={26} />}
    </svg>
  );
}

// ── 30. Sel Saraf / Neuron Multipolair (Cellula Nervosa) ──
function CellNeuronDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram struktur neuron multipolair: dendrit, soma, akson, selubung mielin, sel Schwann, dan nodus Ranvier">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* Percabangan Dendrit (Kiri) */}
      <path
        d="M 74 88 L 34 52 M 74 88 L 28 74 M 66 110 L 22 110 M 74 132 L 32 164 M 74 132 L 48 176 M 98 76 L 82 38"
        fill="none"
        stroke={part === 'dendrites' ? Y : '#38bdf8'}
        strokeWidth={part === 'dendrites' ? 5 : 3.2}
        strokeLinecap="round"
        filter={part === 'dendrites' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Badan Sel / Soma (Perikaryon) & Nukleus */}
      <g filter={part === 'soma' ? 'url(#anfis-glow)' : undefined}>
        <circle
          cx="104"
          cy="110"
          r="36"
          fill={part === 'soma' ? Y_SOFT : 'rgba(168, 85, 247, 0.42)'}
          stroke={part === 'soma' ? Y : '#a855f7'}
          strokeWidth="2.5"
        />
        <circle cx="104" cy="110" r="14" fill={part === 'soma' ? Y : '#7c3aed'} />
      </g>

      {/* Batang Akson (Neurit) */}
      <line
        x1="140"
        y1="110"
        x2="348"
        y2="110"
        stroke={part === 'axon' || part === 'hillock' ? Y : '#f43f5e'}
        strokeWidth={part === 'axon' || part === 'hillock' ? 7 : 4.5}
        filter={part === 'axon' || part === 'hillock' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Segmen Selubung Mielin, Sel Schwann & Neurilemma */}
      {[160, 218, 276].map((x) => {
        const isMyelin = part === 'myelin' || part === 'schwann' || part === 'neurilemma';
        return (
          <g key={x} filter={isMyelin ? 'url(#anfis-glow)' : undefined}>
            <rect
              x={x}
              y="92"
              width="44"
              height="36"
              rx="10"
              fill={isMyelin ? Y_SOFT : 'rgba(16, 185, 129, 0.42)'}
              stroke={isMyelin ? Y : '#10b981'}
              strokeWidth={part === 'neurilemma' ? 3.2 : 2}
            />
            {/* Inti Sel Schwann */}
            <circle cx={x + 22} cy="97" r="4" fill={part === 'schwann' ? Y : '#6ee7b7'} />
          </g>
        );
      })}

      {/* Nodus Ranvier (Celah Akson Tak Bermielin) */}
      {[211, 269].map((x) => (
        <circle
          key={x}
          cx={x}
          cy="110"
          r={part === 'ranvier' ? 7 : 4.5}
          fill={part === 'ranvier' ? Y : '#fb923c'}
          filter={part === 'ranvier' ? 'url(#anfis-glow)' : undefined}
        />
      ))}

      {/* Terminal Akson / Sinaps (Kanan) */}
      <path
        d="M 348 110 L 386 76 M 348 110 L 392 110 M 348 110 L 386 144"
        fill="none"
        stroke={part === 'terminal' ? Y : '#ec4899'}
        strokeWidth={part === 'terminal' ? 5 : 3.2}
        strokeLinecap="round"
        filter={part === 'terminal' ? 'url(#anfis-glow)' : undefined}
      />
      {[76, 110, 144].map((cy, idx) => (
        <circle key={idx} cx={idx === 1 ? 394 : 388} cy={cy} r="5.5" fill={part === 'terminal' ? Y : '#f472b6'} />
      ))}

      <text x="18" y="32" fontSize="9" fontWeight="700" fill="#7dd3fc">Dendritae</text>
      <text x="76" y="164" fontSize="9" fontWeight="700" fill="#d8b4fe">Soma (Perikaryon)</text>
      <text x="172" y="78" fontSize="9" fontWeight="700" fill="#6ee7b7">Myelinum & Cellula Schwann</text>
      <text x="196" y="148" fontSize="9" fontWeight="700" fill="#fdba74">Nodus Ranvieri</text>
      <text x="328" y="168" fontSize="9" fontWeight="700" fill="#f9a8d4">Terminalia Axonis</text>

      {part === 'dendrites' && <Marker x={44} y={74} />}
      {part === 'soma' && <Marker x={104} y={110} />}
      {(part === 'axon' || part === 'hillock') && <Marker x={148} y={110} />}
      {(part === 'myelin' || part === 'schwann' || part === 'neurilemma') && <Marker x={182} y={110} />}
      {part === 'ranvier' && <Marker x={211} y={110} />}
      {part === 'terminal' && <Marker x={386} y={110} />}
    </svg>
  );
}

// ── 31. Sel Otot / Miosit & Sarkomer (Myocytus & Sarcomerus) ──
function CellMuscleDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram struktur serat otot lurik: sarkolema, retikulum sarkoplasma, dan sarkomer aktin-miosin">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* Sarkolema & Tubulus T (Lapisan Luar) */}
      <rect
        x="38"
        y="44"
        width="344"
        height="132"
        rx="22"
        fill="rgba(236, 72, 153, 0.16)"
        stroke={part === 'sarcolemma' ? Y : '#ec4899'}
        strokeWidth={part === 'sarcolemma' ? 4 : 2.2}
        filter={part === 'sarcolemma' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Retikulum Sarkoplasma (Jaring Biru Penyimpan Ca2+) */}
      <path
        d="M 64 58 L 356 58 M 64 162 L 356 162 M 136 44 L 136 176 M 284 44 L 284 176"
        stroke={part === 'sr' ? Y : '#38bdf8'}
        strokeWidth={part === 'sr' ? 4 : 2.2}
        strokeDasharray="6 3"
        filter={part === 'sr' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Miofibril & Sarkomer: Garis Z, Filamen Tipis Aktin, Filamen Tebal Miosin */}
      <g filter={part === 'myofibril' ? 'url(#anfis-glow)' : undefined}>
        {/* Garis Z Kiri & Kanan */}
        <line x1="88" y1="68" x2="88" y2="152" stroke={part === 'myofibril' ? Y : '#f8fafc'} strokeWidth="4" />
        <line x1="210" y1="68" x2="210" y2="152" stroke={part === 'myofibril' ? Y : '#f8fafc'} strokeWidth="4" />
        <line x1="332" y1="68" x2="332" y2="152" stroke={part === 'myofibril' ? Y : '#f8fafc'} strokeWidth="4" />

        {/* Filamen Aktin (Tipis) */}
        {[80, 100, 120, 140].map((y) => (
          <g key={y}>
            <line x1="88" y1={y} x2="138" y2={y} stroke="#60a5fa" strokeWidth="2.2" />
            <line x1="160" y1={y} x2="260" y2={y} stroke="#60a5fa" strokeWidth="2.2" />
            <line x1="282" y1={y} x2="332" y2={y} stroke="#60a5fa" strokeWidth="2.2" />
          </g>
        ))}

        {/* Filamen Miosin (Tebal Merah di Pita A) */}
        {[90, 110, 130].map((y) => (
          <g key={y}>
            <line x1="112" y1={y} x2="186" y2={y} stroke={part === 'myofibril' ? Y : '#ef4444'} strokeWidth="4.5" strokeLinecap="round" />
            <line x1="234" y1={y} x2="308" y2={y} stroke={part === 'myofibril' ? Y : '#ef4444'} strokeWidth="4.5" strokeLinecap="round" />
          </g>
        ))}
      </g>

      {/* Mitokondria Sarkosom (Ungu) */}
      {[110, 310].map((cx) => (
        <ellipse
          key={cx}
          cx={cx}
          cy="166"
          rx="18"
          ry="7"
          fill={part === 'mitochondria' ? Y : '#8b5cf6'}
          filter={part === 'mitochondria' ? 'url(#anfis-glow)' : undefined}
        />
      ))}

      <text x="52" y="32" fontSize="9.5" fontWeight="700" fill="#f9a8d4">Sarcolemma & Tubulus T</text>
      <text x="232" y="32" fontSize="9.5" fontWeight="700" fill="#7dd3fc">Reticulum Sarcoplasmicum (Ca²⁺)</text>
      <text x="124" y="202" fontSize="9.5" fontWeight="700" fill="#fca5a5">Sarcomerus: Garis Z — Aktin (Tipis) & Miosin (Tebal)</text>

      {part === 'sarcolemma' && <Marker x="52" y="110" />}
      {part === 'sr' && <Marker x="136" y="64" />}
      {part === 'myofibril' && <Marker x="150" y="110" />}
      {part === 'mitochondria' && <Marker x="110" y="166" />}
    </svg>
  );
}

// ── 32. Sel Darah Putih / Leukosit (Leukocytus) ──
function CellWbcDiagram({ part }) {
  const isNuc = part === 'nucleus' || part === 'neutrophil';
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram struktur leukosit polimorfonuklear dengan nukleus berlobus, granula lisosom, dan pseudopodia">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* Membran Plasma & Juluran Pseudopodia (Biru Sian) */}
      <path
        d="M 118 72 C 94 54 78 86 102 108 C 78 134 98 168 132 158 C 164 188 242 192 276 164 C 318 174 342 136 312 112 C 338 82 310 48 272 64 C 234 38 156 42 118 72 Z"
        fill={part === 'pseudopodia' ? Y_SOFT : 'rgba(56, 189, 248, 0.25)'}
        stroke={part === 'pseudopodia' ? Y : '#38bdf8'}
        strokeWidth={part === 'pseudopodia' ? 3.5 : 2.2}
        filter={part === 'pseudopodia' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Nukleus Berlobus 3 (Polimorfonuklear — Ungu) */}
      <g filter={isNuc ? 'url(#anfis-glow)' : undefined}>
        <path
          d="M 164 106 L 210 82 L 248 112"
          fill="none"
          stroke={isNuc ? Y : '#c084fc'}
          strokeWidth="5"
        />
        <circle cx="164" cy="106" r="22" fill={isNuc ? Y : '#8b5cf6'} stroke="#e9d5ff" strokeWidth="1.8" />
        <circle cx="210" cy="82" r="20" fill={isNuc ? Y : '#7c3aed'} stroke="#e9d5ff" strokeWidth="1.8" />
        <circle cx="248" cy="112" r="22" fill={isNuc ? Y : '#8b5cf6'} stroke="#e9d5ff" strokeWidth="1.8" />
      </g>

      {/* Granula Azurofilik & Lisosom Bakterisidal (Pink) */}
      {[
        [136, 82], [146, 138], [192, 142], [230, 148], [278, 92], [272, 138],
      ].map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r="6.5"
          fill={part === 'granules' ? Y : '#ec4899'}
          filter={part === 'granules' ? 'url(#anfis-glow)' : undefined}
        />
      ))}

      <text x="142" y="34" fontSize="10" fontWeight="700" fill="#d8b4fe">Nucleus Lobatus (PMN Neutrofil)</text>
      <text x="24" y="106" fontSize="8.5" fill="#7dd3fc">Pseudopodia (Diapedesis)</text>
      <text x="278" y="182" fontSize="8.5" fill="#f9a8d4">Granula Azurophilica & Lysosoma</text>

      {isNuc && <Marker x={210} y={82} />}
      {part === 'granules' && <Marker x={192} y={142} />}
      {part === 'pseudopodia' && <Marker x={96} y={108} />}
    </svg>
  );
}

// ── 33. Heliks Ganda DNA (Acidum Deoxyribonucleicum) ──
function CellDnaDiagram({ part }) {
  const isBase = part === 'base_pairs' || part === 'at' || part === 'gc';
  return (
    <svg viewBox="0 0 420 220" className="anfis-svg" role="img" aria-label="Diagram struktur molekul heliks ganda DNA: tulang punggung gula-fosfat dan pasangan basa A-T serta G-C">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* Anak Tangga Pasangan Basa Nitrogen (A=T Merah & G≡C Hijau) */}
      {[
        [72, 74, 146, 'A = T', '#ef4444'],
        [112, 66, 154, 'G ≡ C', '#10b981'],
        [174, 72, 148, 'T = A', '#ef4444'],
        [246, 72, 148, 'C ≡ G', '#10b981'],
        [308, 66, 154, 'A = T', '#ef4444'],
        [348, 74, 146, 'G ≡ C', '#10b981'],
      ].map(([x, y1, y2, lbl, col], idx) => (
        <g key={idx} filter={isBase ? 'url(#anfis-glow)' : undefined}>
          <line
            x1={x}
            y1={y1}
            x2={x}
            y2={y2}
            stroke={isBase ? Y : col}
            strokeWidth={isBase ? 6 : 4.5}
            strokeLinecap="round"
          />
          <text x={x - 12} y="114" fontSize="8" fontWeight="700" fill="#f8fafc">{lbl}</text>
        </g>
      ))}

      {/* Dua Untai Tulang Punggung Gula Deoksiribosa-Fosfat Antiparalel (5'->3' dan 3'->5') */}
      <path
        d="M 40 60 C 96 60 118 160 174 160 C 230 160 252 60 308 60 C 350 60 368 110 384 136"
        fill="none"
        stroke={part === 'backbone' ? Y : '#38bdf8'}
        strokeWidth={part === 'backbone' ? 7 : 5}
        strokeLinecap="round"
        filter={part === 'backbone' ? 'url(#anfis-glow)' : undefined}
      />
      <path
        d="M 40 160 C 96 160 118 60 174 60 C 230 60 252 160 308 160 C 350 160 368 110 384 84"
        fill="none"
        stroke={part === 'backbone' ? Y : '#a855f7'}
        strokeWidth={part === 'backbone' ? 7 : 5}
        strokeLinecap="round"
        filter={part === 'backbone' ? 'url(#anfis-glow)' : undefined}
      />

      <text x="40" y="34" fontSize="9.5" fontWeight="700" fill="#7dd3fc">Untai 5&apos; → 3&apos; (Gula Deoksiribosa-Fosfat)</text>
      <text x="64" y="196" fontSize="9" fill="#fca5a5">Adenin = Timin (2 Ikatan H)</text>
      <text x="236" y="196" fontSize="9" fill="#6ee7b7">Guanin ≡ Sitosin (3 Ikatan H)</text>

      {isBase && <Marker x={174} y={110} />}
      {part === 'backbone' && <Marker x={112} y={64} />}
    </svg>
  );
}

// ── 34. Histologi 9 Lapisan Jaringan Gigi & Periodonsium (Dens et Periodontium) ──
function HistologyToothDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 230" className="anfis-svg" role="img" aria-label="Diagram histologi 9 lapisan jaringan gigi: email, dentin, pulpa, gingiva, sementum, ligamen periodontal, lamina dura, tulang alveolar, dan saraf apikal">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* Tulang Alveolar (Os alveolare) */}
      <path
        d="M 112 104 L 112 208 L 308 208 L 308 104 L 266 104 L 254 192 L 166 192 L 154 104 Z"
        fill={part === 'bone' ? Y_SOFT : 'rgba(214, 184, 140, 0.35)'}
        stroke={part === 'bone' ? Y : '#d6b88c'}
        strokeWidth="2"
        filter={part === 'bone' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Gingiva / Gusi (Tunica mucosa) */}
      <path
        d="M 106 108 C 116 84 142 84 156 96 L 154 114 L 106 114 Z M 314 108 C 304 84 278 84 264 96 L 266 114 L 314 114 Z"
        fill={part === 'gingiva' ? Y : 'rgba(244, 114, 182, 0.55)'}
        stroke="#f472b6"
        strokeWidth="1.8"
        filter={part === 'gingiva' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Ligamen Periodontal (PDL) & Sementum */}
      <path
        d="M 156 98 L 168 188 M 264 98 L 252 188"
        stroke={part === 'pdl' || part === 'cementum' || part === 'lamina_dura' ? Y : '#38bdf8'}
        strokeWidth={part === 'pdl' || part === 'cementum' ? 6 : 3.5}
        strokeDasharray="4 2"
        filter={part === 'pdl' || part === 'cementum' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Dentin (Substantia eburnea) */}
      <path
        d="M 154 54 C 154 36 266 36 266 54 L 250 184 L 222 184 L 216 128 L 204 128 L 198 184 L 170 184 Z"
        fill={part === 'dentin' ? Y_SOFT : 'rgba(245, 158, 11, 0.42)'}
        stroke={part === 'dentin' ? Y : '#f59e0b'}
        strokeWidth="2.2"
        filter={part === 'dentin' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Email Mahkota Gigi (Enamelum — 96% Hidroksiapatit) */}
      <path
        d="M 148 92 C 144 42 166 22 210 28 C 254 22 276 42 272 92 C 258 64 162 64 148 92 Z"
        fill={part === 'enamel' ? Y : '#f8fafc'}
        stroke={part === 'enamel' ? '#ca8a04' : '#94a3b8'}
        strokeWidth="2.5"
        filter={part === 'enamel' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Ruang Pulpa & Saluran Akar (Cavitas dentis) */}
      <path
        d="M 178 76 C 178 62 242 62 242 76 L 234 118 L 224 186 L 214 186 L 210 122 L 206 186 L 196 186 L 186 118 Z"
        fill={part === 'pulp' || part === 'neurovascular' ? Y : 'rgba(239, 68, 68, 0.7)'}
        stroke="#ef4444"
        strokeWidth="1.8"
        filter={part === 'pulp' || part === 'neurovascular' ? 'url(#anfis-glow)' : undefined}
      />

      <text x="24" y="46" fontSize="9" fontWeight="700" fill="#f8fafc">1. Enamelum (Email)</text>
      <text x="24" y="72" fontSize="9" fontWeight="700" fill="#fcd34d">2. Dentinum (Dentin)</text>
      <text x="24" y="98" fontSize="9" fontWeight="700" fill="#f9a8d4">3. Gingiva (Gusi)</text>
      <text x="308" y="64" fontSize="9" fontWeight="700" fill="#fca5a5">4. Pulpa Dentis</text>
      <text x="308" y="134" fontSize="9" fontWeight="700" fill="#7dd3fc">5. Lig. Periodontal & Sementum</text>
      <text x="308" y="168" fontSize="9" fontWeight="700" fill="#e2e8f0">6. Os Alveolare</text>

      {part === 'enamel' && <Marker x={210} y={42} />}
      {part === 'dentin' && <Marker x={172} y={66} />}
      {part === 'pulp' && <Marker x={210} y={88} />}
      {part === 'gingiva' && <Marker x={130} y={98} />}
      {(part === 'pdl' || part === 'cementum' || part === 'lamina_dura') && <Marker x={162} y={142} />}
      {part === 'bone' && <Marker x={136} y={168} />}
    </svg>
  );
}

// ── 35. Histologi Tulang: Osteon (Sistem Havers), Tulang Kompak vs Spongiosa ──
function BoneHistologyDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 225" className="anfis-svg" role="img" aria-label="Diagram mikroskopis tulang: sistem Havers (osteon), tulang kompak, tulang spongiosa, dan sel tulang">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* 1. Osteon / Sistem Havers & Tulang Kompak (Kiri) */}
      <g filter={part === 'osteon' || part === 'compact_bone' ? 'url(#anfis-glow)' : undefined}>
        <circle cx="116" cy="112" r="64" fill="rgba(226, 212, 183, 0.25)" stroke={part === 'compact_bone' || part === 'osteon' ? Y : '#e2d4b7'} strokeWidth="2.8" />
        <circle cx="116" cy="112" r="46" fill="none" stroke="#cbd5e1" strokeWidth="1.6" strokeDasharray="5 3" />
        <circle cx="116" cy="112" r="28" fill="none" stroke="#cbd5e1" strokeWidth="1.6" strokeDasharray="4 2" />
        {/* Kanalis Havers Sentral (Arteri + Vena + Saraf) */}
        <circle cx="116" cy="112" r="12" fill="#ef4444" stroke="#3b82f6" strokeWidth="3" />
        {/* Lakuna berisi Osteosit */}
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <ellipse
              key={deg}
              cx={116 + Math.cos(rad) * 37}
              cy={112 + Math.sin(rad) * 37}
              rx="4.5"
              ry="2.5"
              fill={part === 'osteocytes' ? Y : '#38bdf8'}
            />
          );
        })}
      </g>

      {/* 2. Tulang Spongiosa / Trabekula & Sumsum Merah (Kanan) */}
      <g filter={part === 'spongy_bone' ? 'url(#anfis-glow)' : undefined}>
        <rect
          x="218"
          y="48"
          width="164"
          height="128"
          rx="14"
          fill="rgba(220, 38, 38, 0.22)"
          stroke={part === 'spongy_bone' ? Y : '#f87171'}
          strokeWidth="2.2"
        />
        {/* Jaring Trabekula */}
        <path
          d="M 224 74 Q 276 96 300 52 M 254 172 Q 294 114 376 132 M 224 134 Q 302 108 358 64 M 298 52 L 324 172"
          fill="none"
          stroke={part === 'spongy_bone' ? Y : '#e2d4b7'}
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>

      <text x="38" y="34" fontSize="10" fontWeight="700" fill="#fde68a">Osteon (Sistem Havers Kompak)</text>
      <text x="54" y="196" fontSize="8.5" fill={TEXT_LIGHT}>Kanalis Havers · Lamela · Lakuna Osteosit</text>
      <text x="224" y="34" fontSize="10" fontWeight="700" fill="#fca5a5">Os Spongiosum (Trabekula)</text>
      <text x="234" y="196" fontSize="8.5" fill={TEXT_LIGHT}>Rongga Trabekula · Hematopoiesis Sumsum</text>

      {(part === 'osteon' || part === 'compact_bone') && <Marker x={116} y={112} />}
      {part === 'osteocytes' && <Marker x={153} y={112} />}
      {part === 'spongy_bone' && <Marker x={300} y={112} />}
    </svg>
  );
}

// ── 36. Rangka Aksial vs Rangka Apendikular (206 Tulang — Rincian Per Tulang) ──
function SkeletonAxialAppendicularDiagram({ part }) {
  const isAxialAll = part === 'axial';
  const isAppAll = part === 'appendicular' || part === 'bone_shapes';
  const hlSkull = part === 'skull' || isAxialAll;
  const hlMandible = part === 'mandible' || part === 'skull' || isAxialAll;
  const hlCervical = part === 'cervical' || part === 'vertebrae' || isAxialAll;
  const hlThoracic = part === 'thoracic' || part === 'vertebrae' || isAxialAll;
  const hlLumbar = part === 'lumbar' || part === 'vertebrae' || isAxialAll;
  const hlSternum = part === 'sternum' || part === 'ribcage' || isAxialAll;
  const hlRibs = part === 'ribcage' || isAxialAll;
  const hlClavicle = part === 'clavicle' || part === 'shoulder_girdle' || isAppAll;
  const hlScapula = part === 'shoulder_girdle' || isAppAll;
  const hlHumerus = part === 'humerus' || isAppAll;
  const hlForearm = part === 'forearm' || isAppAll;
  const hlHand = part === 'hand' || isAppAll;
  const hlPelvis = part === 'pelvis' || isAppAll;
  const hlFemur = part === 'femur' || isAppAll;
  const hlPatella = part === 'patella' || isAppAll;
  const hlLowerLeg = part === 'lower_leg' || isAppAll;
  const hlFoot = part === 'foot' || isAppAll;

  return (
    <svg viewBox="0 0 420 245" className="anfis-svg" role="img" aria-label="Diagram detail sistem rangka manusia: 80 tulang rangka aksial dan 126 tulang rangka apendikular">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* 1. RANGKA AKSIAL (Biru Sian / Kuning saat disorot) */}
      {/* Cranium (Tengkorak) */}
      <ellipse
        cx="210"
        cy="26"
        rx="16"
        ry="15"
        fill={hlSkull ? Y : '#38bdf8'}
        stroke="#e0f2fe"
        strokeWidth="1.6"
        filter={hlSkull ? 'url(#anfis-glow)' : undefined}
      />
      {/* Mandibula (Rahang Bawah) */}
      <path
        d="M 197 34 Q 210 47 223 34"
        fill="none"
        stroke={hlMandible ? Y : '#0ea5e9'}
        strokeWidth={hlMandible ? 5 : 3.5}
        strokeLinecap="round"
        filter={part === 'mandible' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Vertebra Servikalis (C1-C7) */}
      <line
        x1="210"
        y1="43"
        x2="210"
        y2="58"
        stroke={hlCervical ? Y : '#38bdf8'}
        strokeWidth={hlCervical ? 6.5 : 5}
        strokeDasharray="3 1.5"
        filter={part === 'cervical' ? 'url(#anfis-glow)' : undefined}
      />
      {/* Vertebra Torakalis (T1-T12) */}
      <line
        x1="210"
        y1="59"
        x2="210"
        y2="104"
        stroke={hlThoracic ? Y : '#0284c7'}
        strokeWidth={hlThoracic ? 6.5 : 5}
        strokeDasharray="4 1.5"
        filter={part === 'thoracic' ? 'url(#anfis-glow)' : undefined}
      />
      {/* Vertebra Lumbalis (L1-L5) & Sakrum */}
      <line
        x1="210"
        y1="105"
        x2="210"
        y2="140"
        stroke={hlLumbar ? Y : '#0369a1'}
        strokeWidth={hlLumbar ? 7.5 : 6}
        strokeDasharray="5 2"
        filter={part === 'lumbar' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Sangkar Rusuk (12 Pasang Costae) */}
      <ellipse
        cx="210"
        cy="82"
        rx="28"
        ry="22"
        fill={hlRibs ? 'rgba(250, 204, 21, 0.2)' : 'rgba(56, 189, 248, 0.18)'}
        stroke={hlRibs ? Y : '#38bdf8'}
        strokeWidth={hlRibs ? 2.8 : 2}
        filter={part === 'ribcage' ? 'url(#anfis-glow)' : undefined}
      />
      {/* Sternum (Tulang Dada: Manubrium, Corpus, Xiphoideus) */}
      <rect
        x="206"
        y="61"
        width="8"
        height="34"
        rx="3"
        fill={hlSternum ? Y : '#7dd3fc'}
        stroke="#0f172a"
        strokeWidth="1"
        filter={part === 'sternum' ? 'url(#anfis-glow)' : undefined}
      />

      {/* 2. RANGKA APENDIKULAR ATAS (Ungu / Kuning saat disorot) */}
      {/* Scapula (Belikat Kiri & Kanan) */}
      <polygon
        points="174,60 190,62 182,82"
        fill={hlScapula ? Y : 'rgba(168, 85, 247, 0.45)'}
        stroke={hlScapula ? Y : '#c084fc'}
        strokeWidth="1.6"
        filter={part === 'shoulder_girdle' ? 'url(#anfis-glow)' : undefined}
      />
      <polygon
        points="246,60 230,62 238,82"
        fill={hlScapula ? Y : 'rgba(168, 85, 247, 0.45)'}
        stroke={hlScapula ? Y : '#c084fc'}
        strokeWidth="1.6"
        filter={part === 'shoulder_girdle' ? 'url(#anfis-glow)' : undefined}
      />
      {/* Clavicula (Selangka) */}
      <path
        d="M 168 58 Q 188 53 206 59 M 214 59 Q 232 53 252 58"
        fill="none"
        stroke={hlClavicle ? Y : '#d8b4fe'}
        strokeWidth={hlClavicle ? 5 : 3.6}
        strokeLinecap="round"
        filter={part === 'clavicle' ? 'url(#anfis-glow)' : undefined}
      />
      {/* Humerus (Lengan Atas) */}
      <path
        d="M 168 60 L 154 96 M 252 60 L 266 96"
        fill="none"
        stroke={hlHumerus ? Y : '#a855f7'}
        strokeWidth={hlHumerus ? 6 : 4.8}
        strokeLinecap="round"
        filter={part === 'humerus' ? 'url(#anfis-glow)' : undefined}
      />
      {/* Radius & Ulna (Lengan Bawah) */}
      <path
        d="M 154 98 L 142 128 M 266 98 L 278 128"
        fill="none"
        stroke={hlForearm ? Y : '#9333ea'}
        strokeWidth={hlForearm ? 5.5 : 4.2}
        strokeLinecap="round"
        filter={part === 'forearm' ? 'url(#anfis-glow)' : undefined}
      />
      {/* Ossa Manus (Karpal, Metakarpal, Falang) */}
      <circle
        cx="138"
        cy="136"
        r="6"
        fill={hlHand ? Y : '#c084fc'}
        filter={part === 'hand' ? 'url(#anfis-glow)' : undefined}
      />
      <circle
        cx="282"
        cy="136"
        r="6"
        fill={hlHand ? Y : '#c084fc'}
        filter={part === 'hand' ? 'url(#anfis-glow)' : undefined}
      />

      {/* 3. RANGKA APENDIKULAR BAWAH */}
      {/* Pelvis / Os Coxae (Ilium, Ischium, Pubis) */}
      <ellipse
        cx="210"
        cy="136"
        rx="26"
        ry="12"
        fill={hlPelvis ? 'rgba(250, 204, 21, 0.35)' : 'rgba(168, 85, 247, 0.35)'}
        stroke={hlPelvis ? Y : '#a855f7'}
        strokeWidth={hlPelvis ? 3 : 2.4}
        filter={part === 'pelvis' ? 'url(#anfis-glow)' : undefined}
      />
      {/* Femur (Tulang Paha) */}
      <path
        d="M 192 146 L 188 184 M 228 146 L 232 184"
        fill="none"
        stroke={hlFemur ? Y : '#a855f7'}
        strokeWidth={hlFemur ? 6.5 : 5.5}
        strokeLinecap="round"
        filter={part === 'femur' ? 'url(#anfis-glow)' : undefined}
      />
      {/* Patella (Tempurung Lutut) */}
      <circle
        cx="188"
        cy="187"
        r="4.2"
        fill={hlPatella ? Y : '#e9d5ff'}
        filter={part === 'patella' ? 'url(#anfis-glow)' : undefined}
      />
      <circle
        cx="232"
        cy="187"
        r="4.2"
        fill={hlPatella ? Y : '#e9d5ff'}
        filter={part === 'patella' ? 'url(#anfis-glow)' : undefined}
      />
      {/* Tibia & Fibula (Tungkai Bawah) */}
      <path
        d="M 188 191 L 186 224 M 232 191 L 234 224"
        fill="none"
        stroke={hlLowerLeg ? Y : '#9333ea'}
        strokeWidth={hlLowerLeg ? 6 : 4.8}
        strokeLinecap="round"
        filter={part === 'lower_leg' ? 'url(#anfis-glow)' : undefined}
      />
      {/* Ossa Pedis (Tarsal, Metatarsal, Falang Kaki) */}
      <ellipse
        cx="181"
        cy="230"
        rx="9"
        ry="4.5"
        fill={hlFoot ? Y : '#c084fc'}
        filter={part === 'foot' ? 'url(#anfis-glow)' : undefined}
      />
      <ellipse
        cx="239"
        cy="230"
        rx="9"
        ry="4.5"
        fill={hlFoot ? Y : '#c084fc'}
        filter={part === 'foot' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Label Ringkas Kiri & Kanan */}
      <text x="14" y="28" fontSize="9.5" fontWeight="700" fill="#7dd3fc">Rangka Aksial (80 Tulang)</text>
      <text x="14" y="43" fontSize="8" fill={TEXT_LIGHT}>• Cranium (8) &amp; Wajah/Mandibula (14)</text>
      <text x="14" y="56" fontSize="8" fill={TEXT_LIGHT}>• Columna Vertebralis (C7·T12·L5·S5·Co4)</text>
      <text x="14" y="69" fontSize="8" fill={TEXT_LIGHT}>• Sternum (1) &amp; 12 Pasang Costae (24)</text>

      <text x="272" y="28" fontSize="9.5" fontWeight="700" fill="#d8b4fe">Apendikular (126 Tulang)</text>
      <text x="272" y="43" fontSize="8" fill={TEXT_LIGHT}>• Clavicula, Scapula, Humerus</text>
      <text x="272" y="56" fontSize="8" fill={TEXT_LIGHT}>• Radius, Ulna, Karpal, Metakarpal</text>
      <text x="272" y="69" fontSize="8" fill={TEXT_LIGHT}>• Pelvis, Femur, Patella, Tibia, Fibula</text>
      <text x="272" y="82" fontSize="8" fill={TEXT_LIGHT}>• Tarsal (7), Metatarsal (5), Falang (14)</text>

      {part === 'skull' && <Marker x={210} y={24} />}
      {part === 'mandible' && <Marker x={210} y={40} />}
      {part === 'cervical' && <Marker x={210} y={50} />}
      {part === 'thoracic' && <Marker x={210} y={82} />}
      {part === 'lumbar' && <Marker x={210} y={118} />}
      {part === 'vertebrae' && <Marker x={210} y={108} />}
      {part === 'sternum' && <Marker x={210} y={76} />}
      {part === 'ribcage' && <Marker x={186} y={82} />}
      {part === 'clavicle' && <Marker x={186} y={56} />}
      {part === 'shoulder_girdle' && <Marker x={180} y={68} />}
      {part === 'humerus' && <Marker x={160} y={78} />}
      {part === 'forearm' && <Marker x={148} y={112} />}
      {part === 'hand' && <Marker x={138} y={136} />}
      {part === 'pelvis' && <Marker x={210} y={136} />}
      {part === 'femur' && <Marker x={190} y={166} />}
      {part === 'patella' && <Marker x={188} y={187} />}
      {part === 'lower_leg' && <Marker x={187} y={208} />}
      {part === 'foot' && <Marker x={181} y={230} />}
      {part === 'axial' && <Marker x={210} y={82} />}
      {isAppAll && <Marker x={190} y={166} />}
    </svg>
  );
}

// ── 37. Klasifikasi Sendi (Articulatio): Sinartrosis, Amfiartrosis & Diartrosis (Sinovial) ──
function JointsSynovialDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 225" className="anfis-svg" role="img" aria-label="Diagram perbandingan 3 jenis persendian: sinartrosis, amfiartrosis, dan diartrosis sinovial">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* 1. SINARTROSIS (Sutura Tengkorak - Sendi Mati) */}
      <g filter={part === 'synarthrosis' ? 'url(#anfis-glow)' : undefined}>
        <rect x="24" y="54" width="108" height="106" rx="14" fill={BASE_FILL} stroke={part === 'synarthrosis' ? Y : '#f43f5e'} strokeWidth="2.2" />
        <path d="M 38 106 L 52 98 L 62 114 L 74 96 L 86 114 L 98 98 L 118 106" fill="none" stroke={part === 'synarthrosis' ? Y : '#fb7185'} strokeWidth="3" />
        <text x="30" y="40" fontSize="9.5" fontWeight="700" fill="#fda4af">1. SINARTROSIS</text>
        <text x="34" y="178" fontSize="8.5" fill={TEXT_LIGHT}>Sendi Mati (Sutura Cranii)</text>
      </g>

      {/* 2. AMFIARTROSIS (Diskus Intervertebralis - Sendi Kaku) */}
      <g filter={part === 'amphiarthrosis' ? 'url(#anfis-glow)' : undefined}>
        <rect x="156" y="54" width="108" height="106" rx="14" fill={BASE_FILL} stroke={part === 'amphiarthrosis' ? Y : '#38bdf8'} strokeWidth="2.2" />
        <rect x="176" y="66" width="68" height="28" rx="6" fill="#cbd5e1" />
        <rect x="174" y="96" width="72" height="18" rx="6" fill={part === 'amphiarthrosis' ? Y : '#0ea5e9'} />
        <rect x="176" y="116" width="68" height="28" rx="6" fill="#cbd5e1" />
        <text x="158" y="40" fontSize="9.5" fontWeight="700" fill="#7dd3fc">2. AMFIARTROSIS</text>
        <text x="156" y="178" fontSize="8.5" fill={TEXT_LIGHT}>Sendi Kaku (Fibrokartilago)</text>
      </g>

      {/* 3. DIARTROSIS (Sendi Sinovial - Gerak Bebas) */}
      <g filter={part === 'diarthrosis' ? 'url(#anfis-glow)' : undefined}>
        <rect x="288" y="54" width="108" height="106" rx="14" fill={BASE_FILL} stroke={part === 'diarthrosis' ? Y : '#10b981'} strokeWidth="2.2" />
        {/* Kapsul Sinovial & Rongga Cairan Sinovial */}
        <ellipse cx="342" cy="107" rx="38" ry="42" fill="rgba(16, 185, 129, 0.25)" stroke={part === 'diarthrosis' ? Y : '#10b981'} strokeWidth="2.5" />
        <path d="M 322 64 L 322 92 C 322 102 362 102 362 92 L 362 64" fill="#e2d4b7" />
        <path d="M 322 150 L 322 122 C 322 112 362 112 362 122 L 362 150" fill="#e2d4b7" />
        <text x="296" y="40" fontSize="9.5" fontWeight="700" fill="#6ee7b7">3. DIARTROSIS</text>
        <text x="292" y="178" fontSize="8.5" fill={TEXT_LIGHT}>Sendi Sinovial (Gerak Bebas)</text>
      </g>

      {part === 'synarthrosis' && <Marker x={78} y={106} />}
      {part === 'amphiarthrosis' && <Marker x={210} y={105} />}
      {part === 'diarthrosis' && <Marker x={342} y={107} />}
    </svg>
  );
}

// ── 38. Otak & Sistem Saraf Pusat: 4 Lobus Serebrum, Diencephalon, Batang Otak & Serebelum ──
function BrainCnsDiagram({ part }) {
  const isCerebrum = part === 'cerebrum';
  const isBrainstem = part === 'brainstem';
  return (
    <svg viewBox="0 0 420 230" className="anfis-svg" role="img" aria-label="Diagram sagital-lateral otak: 4 lobus serebrum, talamus, hipotalamus, batang otak, serebelum, dan medula spinalis">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* Selaput Meninges & Ruang Subaraknoid CSF */}
      <ellipse
        cx="210"
        cy="98"
        rx="132"
        ry="78"
        fill="none"
        stroke={part === 'meninges' || part === 'csf' ? Y : '#38bdf8'}
        strokeWidth={part === 'meninges' || part === 'csf' ? 4 : 1.6}
        strokeDasharray="6 3"
        filter={part === 'meninges' || part === 'csf' ? 'url(#anfis-glow)' : undefined}
      />

      {/* 1. Lobus Frontal (Merah Koral) */}
      <path
        d="M 90 108 C 86 58 134 32 198 32 L 198 98 L 136 116 Z"
        fill={part === 'frontal' || isCerebrum ? Y_SOFT : 'rgba(244, 63, 94, 0.42)'}
        stroke={part === 'frontal' || isCerebrum ? Y : '#fb7185'}
        strokeWidth="2.2"
        filter={part === 'frontal' || isCerebrum ? 'url(#anfis-glow)' : undefined}
      />

      {/* 2. Lobus Parietal (Ungu) */}
      <path
        d="M 198 32 C 254 32 296 52 310 86 L 236 102 L 198 98 Z"
        fill={part === 'parietal' || isCerebrum ? Y_SOFT : 'rgba(168, 85, 247, 0.42)'}
        stroke={part === 'parietal' || isCerebrum ? Y : '#c084fc'}
        strokeWidth="2.2"
        filter={part === 'parietal' || isCerebrum ? 'url(#anfis-glow)' : undefined}
      />

      {/* 3. Lobus Oksipital (Hijau Zamrud) */}
      <path
        d="M 310 86 C 330 104 326 134 294 142 L 252 122 L 236 102 Z"
        fill={part === 'occipital' || isCerebrum ? Y_SOFT : 'rgba(16, 185, 129, 0.42)'}
        stroke={part === 'occipital' || isCerebrum ? Y : '#34d399'}
        strokeWidth="2.2"
        filter={part === 'occipital' || isCerebrum ? 'url(#anfis-glow)' : undefined}
      />

      {/* 4. Lobus Temporal (Biru) */}
      <path
        d="M 136 116 L 236 102 L 252 122 C 220 144 144 144 136 116 Z"
        fill={part === 'temporal' || isCerebrum ? Y_SOFT : 'rgba(59, 130, 246, 0.45)'}
        stroke={part === 'temporal' || isCerebrum ? Y : '#60a5fa'}
        strokeWidth="2.2"
        filter={part === 'temporal' || isCerebrum ? 'url(#anfis-glow)' : undefined}
      />

      {/* Talamus & Hipotalamus (Diensefalon Tengah) */}
      <ellipse
        cx="202"
        cy="98"
        rx="20"
        ry="12"
        fill={part === 'thalamus' ? Y : '#2dd4bf'}
        stroke="#0f172a"
        strokeWidth="1.5"
        filter={part === 'thalamus' ? 'url(#anfis-glow)' : undefined}
      />
      <ellipse
        cx="182"
        cy="112"
        rx="12"
        ry="7"
        fill={part === 'hypothalamus' ? Y : '#f97316'}
        stroke="#0f172a"
        strokeWidth="1.5"
        filter={part === 'hypothalamus' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Batang Otak: Mesensefalon, Pons, Medula Oblongata */}
      <rect
        x="194"
        y="122"
        width="22"
        height="16"
        rx="5"
        fill={part === 'midbrain' || isBrainstem ? Y : '#38bdf8'}
        filter={part === 'midbrain' || isBrainstem ? 'url(#anfis-glow)' : undefined}
      />
      <ellipse
        cx="202"
        cy="150"
        rx="17"
        ry="12"
        fill={part === 'pons' || isBrainstem ? Y : '#ec4899'}
        filter={part === 'pons' || isBrainstem ? 'url(#anfis-glow)' : undefined}
      />
      <rect
        x="195"
        y="162"
        width="18"
        height="24"
        rx="6"
        fill={part === 'medulla' || isBrainstem ? Y : '#818cf8'}
        filter={part === 'medulla' || isBrainstem ? 'url(#anfis-glow)' : undefined}
      />

      {/* Medula Spinalis */}
      <rect
        x="197"
        y="186"
        width="14"
        height="34"
        rx="4"
        fill={part === 'spinal_cord' ? Y : '#93c5fd'}
        filter={part === 'spinal_cord' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Serebelum / Otak Kecil */}
      <ellipse
        cx="264"
        cy="158"
        rx="34"
        ry="22"
        fill={part === 'cerebellum' ? Y_SOFT : 'rgba(244, 114, 182, 0.45)'}
        stroke={part === 'cerebellum' ? Y : '#f472b6'}
        strokeWidth="2.2"
        filter={part === 'cerebellum' ? 'url(#anfis-glow)' : undefined}
      />

      <text x="112" y="72" fontSize="9" fontWeight="700" fill="#ffe4e6">Frontalis</text>
      <text x="234" y="68" fontSize="9" fontWeight="700" fill="#f3e8ff">Parietalis</text>
      <text x="166" y="130" fontSize="8.5" fontWeight="700" fill="#dbeafe">Temporalis</text>
      <text x="276" y="114" fontSize="8.5" fontWeight="700" fill="#d1fae5">Occipitalis</text>
      <text x="242" y="162" fontSize="8.5" fontWeight="700" fill="#fce7f3">Cerebellum</text>
      <text x="110" y="168" fontSize="8.5" fill="#c7d2fe">Pons & Medulla</text>

      {(part === 'frontal' || isCerebrum) && <Marker x={144} y={70} />}
      {part === 'parietal' && <Marker x={252} y={66} />}
      {part === 'temporal' && <Marker x={188} y={124} />}
      {part === 'occipital' && <Marker x={294} y={114} />}
      {part === 'thalamus' && <Marker x={202} y={98} />}
      {part === 'hypothalamus' && <Marker x={182} y={112} />}
      {part === 'midbrain' && <Marker x={205} y={130} />}
      {part === 'pons' && <Marker x={202} y={150} />}
      {(part === 'medulla' || isBrainstem) && <Marker x={204} y={172} />}
      {part === 'cerebellum' && <Marker x={264} y={158} />}
      {part === 'spinal_cord' && <Marker x={204} y={204} />}
      {(part === 'meninges' || part === 'csf') && <Marker x={210} y={20} />}
    </svg>
  );
}

// ── 39. Sistem Saraf Tepi: 12 Saraf Kranial, 31 Saraf Spinal & Lengkung Refleks ──
function CranialSpinalNervesDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 225" className="anfis-svg" role="img" aria-label="Diagram sistem saraf tepi: 12 pasang saraf kranial, 31 pasang saraf spinal, dan lengkung refleks">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* 1. 12 Pasang Saraf Kranial (CN I - XII di Otak & Batang Otak) */}
      <g filter={part === 'cranial_12' ? 'url(#anfis-glow)' : undefined}>
        <ellipse cx="96" cy="58" rx="44" ry="30" fill="rgba(56, 189, 248, 0.25)" stroke={part === 'cranial_12' ? Y : '#38bdf8'} strokeWidth="2.2" />
        {[-26, -12, 2, 16, 28].map((dy, idx) => (
          <g key={idx}>
            <line x1="60" y1={58 + dy * 0.6} x2="26" y2={58 + dy} stroke={part === 'cranial_12' ? Y : '#67e8f9'} strokeWidth="2.2" />
            <line x1="132" y1={58 + dy * 0.6} x2="166" y2={58 + dy} stroke={part === 'cranial_12' ? Y : '#67e8f9'} strokeWidth="2.2" />
          </g>
        ))}
        <text x="34" y="20" fontSize="9.5" fontWeight="700" fill="#67e8f9">12 Pasang Nervi Craniales (I–XII)</text>
      </g>

      {/* 2. 31 Pasang Saraf Spinal (8C, 12T, 5L, 5S, 1Co) */}
      <g filter={part === 'spinal_31' ? 'url(#anfis-glow)' : undefined}>
        <rect x="88" y="88" width="16" height="116" rx="6" fill={part === 'spinal_31' ? Y : '#818cf8'} />
        {[100, 122, 144, 166, 188].map((y, idx) => (
          <g key={y}>
            <path d={`M 88 ${y} L 42 ${y + 8} M 104 ${y} L 150 ${y + 8}`} stroke={part === 'spinal_31' ? Y : '#a5b4fc'} strokeWidth="2.4" />
            <text x="156" y={y + 10} fontSize="8" fill={TEXT_LIGHT}>
              {['C1–C8 (8)', 'T1–T12 (12)', 'L1–L5 (5)', 'S1–S5 (5)', 'Co1 (1)'][idx]}
            </text>
          </g>
        ))}
        <text x="26" y="216" fontSize="9" fontWeight="700" fill="#a5b4fc">31 Pasang Nervi Spinales</text>
      </g>

      {/* 3. Lengkung Refleks: Neuron Sensorik (Aferen Dorsal), Interneuron, Motorik (Eferen Ventral) */}
      <g filter={part === 'reflex_arc' ? 'url(#anfis-glow)' : undefined}>
        <ellipse cx="318" cy="112" rx="52" ry="38" fill="rgba(30, 41, 59, 0.85)" stroke={part === 'reflex_arc' ? Y : '#94a3b8'} strokeWidth="2" />
        {/* Substansia Grisea Kupu-Kupu */}
        <path d="M 296 92 Q 318 112 296 132 M 340 92 Q 318 112 340 132" fill="none" stroke="#c084fc" strokeWidth="6" strokeLinecap="round" />
        {/* Aferen Sensorik (Biru) */}
        <path d="M 232 82 L 298 96" stroke={part === 'reflex_arc' ? Y : '#38bdf8'} strokeWidth="3" />
        {/* Eferen Motorik (Merah) */}
        <path d="M 298 128 L 232 144" stroke={part === 'reflex_arc' ? Y : '#ef4444'} strokeWidth="3" />
        <text x="242" y="54" fontSize="9.5" fontWeight="700" fill="#e2e8f0">Jalur Refleks Medula Spinalis</text>
        <text x="232" y="74" fontSize="8.5" fill="#7dd3fc">1. Sensorik (Aferen · Radiks Dorsal)</text>
        <text x="232" y="164" fontSize="8.5" fill="#fca5a5">2. Motorik (Eferen · Radiks Ventral)</text>
      </g>

      {part === 'cranial_12' && <Marker x={96} y={58} />}
      {part === 'spinal_31' && <Marker x={96} y={144} />}
      {part === 'reflex_arc' && <Marker x={318} y={112} />}
    </svg>
  );
}

// ── 40. Sistem Saraf Otonom: Simpatis (Torakolumbal) vs Parasimpatis (Kraniosakral) ──
function AutonomicNervousDiagram({ part }) {
  const isSym = part === 'sympathetic' || part === 'both_ans';
  const isPara = part === 'parasympathetic' || part === 'both_ans';
  return (
    <svg viewBox="0 0 420 225" className="anfis-svg" role="img" aria-label="Diagram perbandingan sistem saraf otonom simpatis dan parasimpatis">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* Kolom Kiri: SIMPATIS (Torakolumbal T1-L2 — Fight or Flight) */}
      <g filter={isSym ? 'url(#anfis-glow)' : undefined}>
        <rect
          x="22"
          y="26"
          width="174"
          height="176"
          rx="14"
          fill={isSym ? 'rgba(250,204,21,0.14)' : 'rgba(239, 68, 68, 0.16)'}
          stroke={isSym ? Y : '#ef4444'}
          strokeWidth="2.2"
        />
        <text x="36" y="48" fontSize="10" fontWeight="700" fill="#fca5a5">SIMPATIS (Torakolumbal)</text>
        <text x="36" y="64" fontSize="8.5" fill="#fde047">Fight or Flight · Norepinefrin</text>
        <text x="36" y="86" fontSize="8.5" fill={TEXT_LIGHT}>• Pupil Midriasis (Melebar)</text>
        <text x="36" y="104" fontSize="8.5" fill={TEXT_LIGHT}>• Bronkodilatasi Paru</text>
        <text x="36" y="122" fontSize="8.5" fill={TEXT_LIGHT}>• Denyut Jantung ↑ (Takikardia)</text>
        <text x="36" y="140" fontSize="8.5" fill={TEXT_LIGHT}>• Motilitas & Sekresi Cerna ↓</text>
        <text x="36" y="158" fontSize="8.5" fill={TEXT_LIGHT}>• Glikogenolisis Hepar ↑</text>
        <text x="36" y="176" fontSize="8.5" fill={TEXT_LIGHT}>• Relaksasi Detrusor Urinaria</text>
      </g>

      {/* Kolom Kanan: PARASIMPATIS (Kraniosakral CN III, VII, IX, X & S2-S4 — Rest and Digest) */}
      <g filter={isPara ? 'url(#anfis-glow)' : undefined}>
        <rect
          x="224"
          y="26"
          width="174"
          height="176"
          rx="14"
          fill={isPara ? 'rgba(250,204,21,0.14)' : 'rgba(16, 185, 129, 0.16)'}
          stroke={isPara ? Y : '#10b981'}
          strokeWidth="2.2"
        />
        <text x="236" y="48" fontSize="10" fontWeight="700" fill="#6ee7b7">PARASIMPATIS (Kraniosakral)</text>
        <text x="236" y="64" fontSize="8.5" fill="#7dd3fc">Rest & Digest · Asetilkolin (N. X)</text>
        <text x="236" y="86" fontSize="8.5" fill={TEXT_LIGHT}>• Pupil Miosis (Menyempit)</text>
        <text x="236" y="104" fontSize="8.5" fill={TEXT_LIGHT}>• Bronkokonstriksi</text>
        <text x="236" y="122" fontSize="8.5" fill={TEXT_LIGHT}>• Denyut Jantung ↓ (Bradikardia)</text>
        <text x="236" y="140" fontSize="8.5" fill={TEXT_LIGHT}>• Peristaltik & Enzim Cerna ↑</text>
        <text x="236" y="158" fontSize="8.5" fill={TEXT_LIGHT}>• Kontraksi Kandung Empedu</text>
        <text x="236" y="176" fontSize="8.5" fill={TEXT_LIGHT}>• Kontraksi Detrusor (Miksi)</text>
      </g>

      {part === 'sympathetic' && <Marker x={109} y={114} />}
      {part === 'parasympathetic' && <Marker x={311} y={114} />}
      {part === 'both_ans' && <Marker x={210} y={114} />}
    </svg>
  );
}

// ── 41. Saluran Pencernaan Lengkap: Rongga Mulut, Kelenjar Saliva, Esofagus, Lambung & Usus Halus ──
function DigestiveTractDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 230" className="anfis-svg" role="img" aria-label="Diagram saluran pencernaan lengkap: rongga mulut, kelenjar saliva, esofagus, lambung, dan usus halus">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* Rongga Mulut (Cavum oris) */}
      <ellipse
        cx="192"
        cy="28"
        rx="26"
        ry="14"
        fill={part === 'oral_cavity' ? Y : 'rgba(244, 114, 182, 0.45)'}
        stroke="#f472b6"
        strokeWidth="2"
        filter={part === 'oral_cavity' ? 'url(#anfis-glow)' : undefined}
      />

      {/* 3 Pasang Kelenjar Saliva (Parotis, Submandibularis, Sublingualis) */}
      <g filter={part === 'salivary' ? 'url(#anfis-glow)' : undefined}>
        <circle cx="226" cy="24" r="8" fill={part === 'salivary' ? Y : '#38bdf8'} />
        <circle cx="216" cy="38" r="6.5" fill={part === 'salivary' ? Y : '#38bdf8'} />
        <circle cx="198" cy="40" r="5.5" fill={part === 'salivary' ? Y : '#38bdf8'} />
      </g>

      {/* Esofagus (Kerongkongan Peristaltik) */}
      <path
        d="M 206 38 L 206 102"
        stroke={part === 'esophagus' ? Y : '#fb7185'}
        strokeWidth={part === 'esophagus' ? 11 : 8}
        strokeLinecap="round"
        filter={part === 'esophagus' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Lambung (Gaster: Kardia, Fundus, Korpus, Pilorus) */}
      <path
        d="M 202 98 C 218 76 264 82 262 118 C 260 152 214 156 178 142 C 172 138 176 126 196 128 C 214 130 222 114 202 98 Z"
        fill={part === 'stomach' ? Y_SOFT : 'rgba(244, 63, 94, 0.45)'}
        stroke={part === 'stomach' ? Y : '#f43f5e'}
        strokeWidth="2.5"
        filter={part === 'stomach' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Usus Halus: Duodenum, Jejunum, Ileum (Intestinum tenue) */}
      <path
        d="M 176 138 C 154 138 154 166 184 166 C 228 166 168 184 226 184 C 268 184 176 204 238 204"
        fill="none"
        stroke={part === 'small_intestine' ? Y : '#fb923c'}
        strokeWidth={part === 'small_intestine' ? 11 : 8}
        strokeLinecap="round"
        filter={part === 'small_intestine' ? 'url(#anfis-glow)' : undefined}
      />

      <text x="64" y="30" fontSize="9" fontWeight="700" fill="#f9a8d4">1. Cavum Oris (Mulut)</text>
      <text x="244" y="32" fontSize="9" fontWeight="700" fill="#7dd3fc">2. Glandula Salivaria (Amilase)</text>
      <text x="96" y="74" fontSize="9" fontWeight="700" fill="#fda4af">3. Esophagus (Peristaltik)</text>
      <text x="272" y="118" fontSize="9.5" fontWeight="700" fill="#fecdd3">4. Gaster (Lambung · HCl & Pepsin)</text>
      <text x="256" y="186" fontSize="9.5" fontWeight="700" fill="#fdba74">5. Intestinum Tenue (Duodenum, Jejunum, Ileum)</text>

      {part === 'oral_cavity' && <Marker x={192} y={28} />}
      {part === 'salivary' && <Marker x={226} y={24} />}
      {part === 'esophagus' && <Marker x={206} y={70} />}
      {part === 'stomach' && <Marker x={236} y={118} />}
      {part === 'small_intestine' && <Marker x={206} y={184} />}
    </svg>
  );
}

// ── 42. Sistem Hepatobilier & Pankreas Eksokrin (Saluran Empedu & Duktus Pankreatikus) ──
function HepatobiliaryPancreasDiagram({ part }) {
  return (
    <svg viewBox="0 0 420 225" className="anfis-svg" role="img" aria-label="Diagram sistem hepatobilier: hati, kandung empedu, duktus koledokus, pankreas, dan duodenum">
      <defs>
        <filter id="anfis-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#facc15" floodOpacity="0.7" />
        </filter>
      </defs>

      {/* Hati / Hepar (Lobus Kanan & Kiri) */}
      <path
        d="M 68 88 C 64 38 140 24 226 42 L 264 62 C 220 82 146 104 68 88 Z"
        fill={part === 'liver' ? Y_SOFT : 'rgba(185, 28, 28, 0.48)'}
        stroke={part === 'liver' ? Y : '#ef4444'}
        strokeWidth="2.4"
        filter={part === 'liver' ? 'url(#anfis-glow)' : undefined}
      />

      {/* Kandung Empedu (Vesica fellea) & Saluran Empedu (Duktus Sistikus & Koledokus) */}
      <g filter={part === 'gallbladder' ? 'url(#anfis-glow)' : undefined}>
        <ellipse
          cx="128"
          cy="106"
          rx="22"
          ry="13"
          transform="rotate(-18 128 106)"
          fill={part === 'gallbladder' ? Y : 'rgba(34, 197, 94, 0.6)'}
          stroke="#4ade80"
          strokeWidth="2"
        />
        <path
          d="M 148 102 L 184 96 L 184 156"
          fill="none"
          stroke={part === 'gallbladder' ? Y : '#22c55e'}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </g>

      {/* Duodenum C-Loop */}
      <path
        d="M 210 112 C 166 112 162 188 214 192"
        fill="none"
        stroke="#fb7185"
        strokeWidth="16"
        strokeLinecap="round"
      />

      {/* Pankreas & Duktus Pankreatikus Mayor (Wirsung) */}
      <g filter={part === 'pancreas_exocrine' ? 'url(#anfis-glow)' : undefined}>
        <path
          d="M 192 146 C 192 128 232 126 332 118 C 352 118 352 138 330 144 L 210 168 C 196 168 192 158 192 146 Z"
          fill={part === 'pancreas_exocrine' ? Y_SOFT : 'rgba(245, 158, 11, 0.45)'}
          stroke={part === 'pancreas_exocrine' ? Y : '#f59e0b'}
          strokeWidth="2.2"
        />
        <path d="M 184 156 L 324 132" fill="none" stroke={part === 'pancreas_exocrine' ? Y : '#fef08a'} strokeWidth="2.5" strokeDasharray="5 2" />
      </g>

      <text x="114" y="64" fontSize="10" fontWeight="700" fill="#fecaca">1. Hepar (Hati · Produksi Empedu)</text>
      <text x="26" y="138" fontSize="9" fontWeight="700" fill="#86efac">2. Vesica Fellea & Ductus Choledochus</text>
      <text x="228" y="186" fontSize="9.5" fontWeight="700" fill="#fde68a">3. Pancreas & Ductus Pancreaticus</text>
      <text x="150" y="212" fontSize="8.5" fill="#fda4af">Muara: Papila Duodeni Mayor (Ampula Vater)</text>

      {part === 'liver' && <Marker x={156} y={58} />}
      {part === 'gallbladder' && <Marker x={128} y={106} />}
      {part === 'pancreas_exocrine' && <Marker x={256} y={142} />}
    </svg>
  );
}

const DIAGRAM_MAP = {
  eye: EyeDiagram,
  eye_accessory: EyeAccessoryDiagram,
  skin: SkinDiagram,
  nose: NoseDiagram,
  tongue: TongueDiagram,
  ear: EarDiagram,
  cochlea: CochleaDiagram,
  repro_male: ReproMaleDiagram,
  sperm: SpermDiagram,
  repro_female: ReproFemaleDiagram,
  respiratory: RespiratoryDiagram,
  airway_upper: AirwayUpperDiagram,
  alveoli: AlveoliDiagram,
  respiratory_muscles: RespiratoryMusclesDiagram,
  urinary_tract: UrinaryTractDiagram,
  kidney_cross: KidneyCrossDiagram,
  nephron: NephronDiagram,
  endocrine_brain: EndocrineBrainDiagram,
  thyroid: ThyroidDiagram,
  adrenal: AdrenalDiagram,
  pancreas: PancreasDiagram,
  colon: ColonDiagram,
  colon_histology: ColonHistologyDiagram,
  heart_chambers_valves: HeartChambersValvesDiagram,
  heart_conduction: HeartConductionDiagram,
  blood_circulation: BloodCirculationDiagram,
  blood_vessels: BloodVesselsDiagram,
  cell_animal: CellAnimalDiagram,
  cell_plant: CellPlantDiagram,
  cell_neuron: CellNeuronDiagram,
  cell_muscle: CellMuscleDiagram,
  cell_wbc: CellWbcDiagram,
  cell_dna: CellDnaDiagram,
  histology_tooth: HistologyToothDiagram,
  bone_histology: BoneHistologyDiagram,
  skeleton_axial_appendicular: SkeletonAxialAppendicularDiagram,
  joints_synovial: JointsSynovialDiagram,
  brain_cns: BrainCnsDiagram,
  cranial_spinal_nerves: CranialSpinalNervesDiagram,
  autonomic_nervous: AutonomicNervousDiagram,
  digestive_tract: DigestiveTractDiagram,
  hepatobiliary_pancreas: HepatobiliaryPancreasDiagram,
};

// ── Daftar Bagian Berwarna & Nama Ilmiah Latin untuk Legenda Interaktif 2D ──
const DIAGRAM_SCIENTIFIC_LEGENDS = {
  heart_chambers_valves: [
    { part: 'ra', nameId: 'Atrium Kanan', nameLatin: 'Atrium dextrum', color: '#3b82f6' },
    { part: 'rv', nameId: 'Ventrikel Kanan', nameLatin: 'Ventriculus dexter', color: '#2563eb' },
    { part: 'la', nameId: 'Atrium Kiri', nameLatin: 'Atrium sinistrum', color: '#f87171' },
    { part: 'lv', nameId: 'Ventrikel Kiri', nameLatin: 'Ventriculus sinister', color: '#dc2626' },
    { part: 'valve_tricuspid', nameId: 'Katup Trikuspid', nameLatin: 'Valva tricuspidalis', color: '#38bdf8' },
    { part: 'valve_mitral', nameId: 'Katup Mitral / Bikuspid', nameLatin: 'Valva mitralis', color: '#fb7185' },
    { part: 'valve_pulmonary', nameId: 'Katup Semilunar Pulmonal', nameLatin: 'Valva semilunaris pulmonalis', color: '#a855f7' },
    { part: 'valve_aortic', nameId: 'Katup Semilunar Aorta', nameLatin: 'Valva semilunaris aortae', color: '#ef4444' },
    { part: 'aorta', nameId: 'Aorta & Arkus Aorta', nameLatin: 'Aorta', color: '#ef4444' },
    { part: 'vena_cava', nameId: 'Vena Kava Superior & Inferior', nameLatin: 'Vena cava', color: '#3b82f6' },
    { part: 'pulmonary_artery', nameId: 'Arteri Pulmonalis', nameLatin: 'Arteria pulmonalis', color: '#8b5cf6' },
    { part: 'pulmonary_vein', nameId: 'Vena Pulmonalis', nameLatin: 'Venae pulmonales', color: '#f43f5e' },
    { part: 'coronary', nameId: 'Arteri Koronaria', nameLatin: 'Arteria coronaria', color: '#fb923c' },
    { part: 'myocardium', nameId: 'Dinding Miokardium', nameLatin: 'Myocardium', color: '#e11d48' },
  ],
  heart_conduction: [
    { part: 'sa_node', nameId: 'Nodus Sinoatrial (SA Node)', nameLatin: 'Nodus sinuatrialis', color: '#10b981' },
    { part: 'av_node', nameId: 'Nodus Atrioventrikular (AV Node)', nameLatin: 'Nodus atrioventricularis', color: '#06b6d4' },
    { part: 'bundle_his', nameId: 'Berkas His (Berkas AV)', nameLatin: 'Fasciculus atrioventricularis', color: '#a855f7' },
    { part: 'purkinje', nameId: 'Serat Purkinje', nameLatin: 'Myofibrae conducentes Purkinje', color: '#ec4899' },
    { part: 'cardiac_cycle', nameId: 'Siklus Jantung & EKG', nameLatin: 'Cyclus cardiacus (Sistol/Diastol)', color: '#22c55e' },
  ],
  blood_circulation: [
    { part: 'pulmonary_circuit', nameId: 'Sirkulasi Pulmonal (Kecil)', nameLatin: 'Circulatio pulmonalis (RV → Paru → LA)', color: '#38bdf8' },
    { part: 'systemic_circuit', nameId: 'Sirkulasi Sistemik (Besar)', nameLatin: 'Circulatio systemica (LV → Tubuh → RA)', color: '#fb7185' },
    { part: 'both_circuits', nameId: 'Sistem Sirkulasi Ganda', nameLatin: 'Circulatio sanguinis', color: '#a855f7' },
  ],
  blood_vessels: [
    { part: 'artery', nameId: 'Arteri (Dinding Otot Tebal)', nameLatin: 'Arteria (Tunica media tebal)', color: '#ef4444' },
    { part: 'capillary', nameId: 'Kapiler (Endotel Selapis)', nameLatin: 'Vas capillare (Pertukaran zat)', color: '#a855f7' },
    { part: 'vein', nameId: 'Vena & Katup Vena', nameLatin: 'Vena et Valvula venosa', color: '#3b82f6' },
  ],
  cell_animal: [
    { part: 'nucleus', nameId: 'Nukleus & Nukleolus', nameLatin: 'Nucleus et Nucleolus', color: '#a855f7' },
    { part: 'er', nameId: 'Retikulum Endoplasma', nameLatin: 'Reticulum Endoplasmicum', color: '#06b6d4' },
    { part: 'golgi', nameId: 'Aparatus Golgi', nameLatin: 'Complexus Golgiensis', color: '#10b981' },
    { part: 'mitochondria', nameId: 'Mitokondria (ATP)', nameLatin: 'Mitochondrion', color: '#ef4444' },
    { part: 'lysosome', nameId: 'Lisosom & Sentrosom', nameLatin: 'Lysosoma et Centrosoma', color: '#ec4899' },
    { part: 'membrane', nameId: 'Membran Plasma', nameLatin: 'Membrana Plasmatica', color: '#3b82f6' },
  ],
  cell_plant: [
    { part: 'vacuole', nameId: 'Vakuola Sentral & Tonoplas', nameLatin: 'Vacuola Centralis', color: '#38bdf8' },
    { part: 'nucleus', nameId: 'Nukleus (Inti Sel)', nameLatin: 'Nucleus', color: '#a855f7' },
    { part: 'chloroplast', nameId: 'Kloroplas (Fotosintesis)', nameLatin: 'Chloroplastus', color: '#22c55e' },
    { part: 'mitochondria', nameId: 'Mitokondria & Diktiosom', nameLatin: 'Mitochondrion', color: '#f97316' },
    { part: 'wall', nameId: 'Dinding Sel Selulosa', nameLatin: 'Paries Cellularis', color: '#15803d' },
  ],
  cell_neuron: [
    { part: 'dendrites', nameId: 'Dendrit', nameLatin: 'Dendritae', color: '#38bdf8' },
    { part: 'soma', nameId: 'Badan Sel (Soma / Perikarion)', nameLatin: 'Corpus Neuronis', color: '#a855f7' },
    { part: 'axon', nameId: 'Akson (Neurit)', nameLatin: 'Axon', color: '#f43f5e' },
    { part: 'myelin', nameId: 'Selubung Mielin', nameLatin: 'Myelinum', color: '#10b981' },
    { part: 'schwann', nameId: 'Sel Schwann & Neurilemma', nameLatin: 'Cellula Schwann', color: '#34d399' },
    { part: 'ranvier', nameId: 'Nodus Ranvier', nameLatin: 'Nodus Ranvieri', color: '#fb923c' },
    { part: 'terminal', nameId: 'Terminal Akson (Sinaps)', nameLatin: 'Terminalia Axonis', color: '#ec4899' },
  ],
  cell_muscle: [
    { part: 'sarcolemma', nameId: 'Sarkolema & Tubulus T', nameLatin: 'Sarcolemma', color: '#ec4899' },
    { part: 'sr', nameId: 'Retikulum Sarkoplasma (Ca²⁺)', nameLatin: 'Reticulum Sarcoplasmicum', color: '#38bdf8' },
    { part: 'myofibril', nameId: 'Miofibril & Sarkomer (Aktin-Miosin)', nameLatin: 'Myofibrilla et Sarcomerus', color: '#ef4444' },
    { part: 'mitochondria', nameId: 'Mitokondria Sarkosom', nameLatin: 'Sarcosoma', color: '#8b5cf6' },
  ],
  cell_wbc: [
    { part: 'neutrophil', nameId: 'Nukleus Berlobus (PMN)', nameLatin: 'Nucleus Lobatus Leukocyti', color: '#8b5cf6' },
    { part: 'granules', nameId: 'Granula & Lisosom', nameLatin: 'Granula Azurophilica', color: '#ec4899' },
    { part: 'pseudopodia', nameId: 'Membran & Pseudopodia', nameLatin: 'Membrana et Pseudopodia', color: '#38bdf8' },
  ],
  cell_dna: [
    { part: 'backbone', nameId: 'Tulang Punggung Gula-Fosfat (5\'→3\')', nameLatin: 'Catena Deoxyribosum-Phosphoricum', color: '#38bdf8' },
    { part: 'base_pairs', nameId: 'Pasangan Basa (A=T & G≡C)', nameLatin: 'Paria Basium Nitrogenarum', color: '#10b981' },
  ],
  histology_tooth: [
    { part: 'enamel', nameId: 'Email Mahkota Gigi', nameLatin: 'Enamelum', color: '#f8fafc' },
    { part: 'dentin', nameId: 'Dentin (Tubulus Dentinalis)', nameLatin: 'Dentinum', color: '#f59e0b' },
    { part: 'pulp', nameId: 'Ruang & Jaringan Pulpa', nameLatin: 'Pulpa dentis', color: '#ef4444' },
    { part: 'gingiva', nameId: 'Gingiva (Mukosa Gusi)', nameLatin: 'Gingiva', color: '#f472b6' },
    { part: 'pdl', nameId: 'Ligamen Periodontal & Sementum', nameLatin: 'Periodontium et Cementum', color: '#38bdf8' },
    { part: 'bone', nameId: 'Tulang Alveolar', nameLatin: 'Os alveolare', color: '#d6b88c' },
  ],
  bone_histology: [
    { part: 'compact_bone', nameId: 'Tulang Kompak & Osteon (Havers)', nameLatin: 'Os compactum (Osteonum)', color: '#e2d4b7' },
    { part: 'osteocytes', nameId: 'Osteosit di dalam Lakuna', nameLatin: 'Osteocytus in Lacuna', color: '#38bdf8' },
    { part: 'spongy_bone', nameId: 'Tulang Spongiosa (Trabekula)', nameLatin: 'Os spongiosum (Trabeculae)', color: '#f87171' },
  ],
  skeleton_axial_appendicular: [
    { part: 'skull', nameId: 'Tengkorak (Cranium)', nameLatin: 'Neurocranium et Viscerocranium', color: '#38bdf8' },
    { part: 'mandible', nameId: 'Rahang Bawah (Mandibula)', nameLatin: 'Mandibula', color: '#0ea5e9' },
    { part: 'cervical', nameId: 'Vertebra Servikalis (C1–C7)', nameLatin: 'Vertebrae cervicales', color: '#38bdf8' },
    { part: 'thoracic', nameId: 'Vertebra Torakalis (T1–T12)', nameLatin: 'Vertebrae thoracicae', color: '#0284c7' },
    { part: 'lumbar', nameId: 'Vertebra Lumbalis (L1–L5) & Sakrum', nameLatin: 'Vertebrae lumbales et Os sacrum', color: '#0369a1' },
    { part: 'sternum', nameId: 'Tulang Dada (Sternum)', nameLatin: 'Sternum', color: '#7dd3fc' },
    { part: 'ribcage', nameId: '12 Pasang Tulang Rusuk', nameLatin: 'Costae verae, spuriae, fluctuantes', color: '#22d3ee' },
    { part: 'clavicle', nameId: 'Tulang Selangka', nameLatin: 'Clavicula', color: '#d8b4fe' },
    { part: 'shoulder_girdle', nameId: 'Tulang Belikat (Scapula)', nameLatin: 'Scapula', color: '#c084fc' },
    { part: 'humerus', nameId: 'Tulang Lengan Atas', nameLatin: 'Os humerus', color: '#a855f7' },
    { part: 'forearm', nameId: 'Lengan Bawah (Radius & Ulna)', nameLatin: 'Radius et Ulna', color: '#9333ea' },
    { part: 'hand', nameId: 'Tulang Tangan (27 Tulang)', nameLatin: 'Carpalia, Metacarpalia, Phalanges', color: '#c084fc' },
    { part: 'pelvis', nameId: 'Gelang Panggul (Pelvis)', nameLatin: 'Os coxae (Ilium, Ischium, Pubis)', color: '#a855f7' },
    { part: 'femur', nameId: 'Tulang Paha (Femur)', nameLatin: 'Os femur', color: '#a855f7' },
    { part: 'patella', nameId: 'Tempurung Lutut', nameLatin: 'Patella', color: '#e9d5ff' },
    { part: 'lower_leg', nameId: 'Tungkai Bawah (Tibia & Fibula)', nameLatin: 'Tibia et Fibula', color: '#9333ea' },
    { part: 'foot', nameId: 'Tulang Kaki (26 Tulang)', nameLatin: 'Tarsalia, Metatarsalia, Phalanges', color: '#c084fc' },
  ],
  joints_synovial: [
    { part: 'synarthrosis', nameId: 'Sinartrosis (Sendi Mati / Sutura)', nameLatin: 'Synarthrosis', color: '#fb7185' },
    { part: 'amphiarthrosis', nameId: 'Amfiartrosis (Sendi Kaku / Diskus)', nameLatin: 'Amphiarthrosis', color: '#38bdf8' },
    { part: 'diarthrosis', nameId: 'Diartrosis (Sendi Gerak / Sinovial)', nameLatin: 'Diarthrosis (Articulatio synovialis)', color: '#10b981' },
  ],
  brain_cns: [
    { part: 'frontal', nameId: 'Lobus Frontal', nameLatin: 'Lobus frontalis', color: '#fb7185' },
    { part: 'parietal', nameId: 'Lobus Parietal', nameLatin: 'Lobus parietalis', color: '#c084fc' },
    { part: 'temporal', nameId: 'Lobus Temporal', nameLatin: 'Lobus temporalis', color: '#60a5fa' },
    { part: 'occipital', nameId: 'Lobus Oksipital', nameLatin: 'Lobus occipitalis', color: '#34d399' },
    { part: 'thalamus', nameId: 'Talamus', nameLatin: 'Thalamus', color: '#2dd4bf' },
    { part: 'hypothalamus', nameId: 'Hipotalamus', nameLatin: 'Hypothalamus', color: '#f97316' },
    { part: 'midbrain', nameId: 'Otak Tengah (Mesensefalon)', nameLatin: 'Mesencephalon', color: '#38bdf8' },
    { part: 'pons', nameId: 'Pons Varolii', nameLatin: 'Pons', color: '#ec4899' },
    { part: 'medulla', nameId: 'Medula Oblongata', nameLatin: 'Medulla oblongata', color: '#818cf8' },
    { part: 'cerebellum', nameId: 'Otak Kecil (Serebelum)', nameLatin: 'Cerebellum', color: '#f472b6' },
    { part: 'spinal_cord', nameId: 'Sumsum Tulang Belakang', nameLatin: 'Medulla spinalis', color: '#93c5fd' },
    { part: 'meninges', nameId: 'Selaput Meninges & LCS (CSF)', nameLatin: 'Meninges et Liquor cerebrospinalis', color: '#38bdf8' },
  ],
  cranial_spinal_nerves: [
    { part: 'cranial_12', nameId: '12 Pasang Saraf Kranial (I–XII)', nameLatin: 'Nervi craniales', color: '#67e8f9' },
    { part: 'spinal_31', nameId: '31 Pasang Saraf Spinal', nameLatin: 'Nervi spinales', color: '#818cf8' },
    { part: 'reflex_arc', nameId: 'Neuron Sensorik, Interneuron & Motorik', nameLatin: 'Arcus reflexus', color: '#c084fc' },
  ],
  autonomic_nervous: [
    { part: 'sympathetic', nameId: 'Divisi Simpatis (Torakolumbal)', nameLatin: 'Pars sympathica (Fight or Flight)', color: '#ef4444' },
    { part: 'parasympathetic', nameId: 'Divisi Parasimpatis (Kraniosakral)', nameLatin: 'Pars parasympathica (Rest & Digest)', color: '#10b981' },
    { part: 'both_ans', nameId: 'Keseimbangan Otonom Dual', nameLatin: 'Systema nervosum autonomicum', color: '#38bdf8' },
  ],
  digestive_tract: [
    { part: 'oral_cavity', nameId: 'Rongga Mulut', nameLatin: 'Cavum oris', color: '#f472b6' },
    { part: 'salivary', nameId: 'Kelenjar Saliva', nameLatin: 'Glandulae salivariae', color: '#38bdf8' },
    { part: 'esophagus', nameId: 'Kerongkongan (Esofagus)', nameLatin: 'Esophagus', color: '#fb7185' },
    { part: 'stomach', nameId: 'Lambung (Kardia, Fundus, Korpus, Pilorus)', nameLatin: 'Gaster', color: '#f43f5e' },
    { part: 'small_intestine', nameId: 'Usus Halus (Duodenum, Jejunum, Ileum)', nameLatin: 'Intestinum tenue', color: '#fb923c' },
  ],
  hepatobiliary_pancreas: [
    { part: 'liver', nameId: 'Hati (Hepar)', nameLatin: 'Hepar', color: '#ef4444' },
    { part: 'gallbladder', nameId: 'Kandung Empedu & Duktus Koledokus', nameLatin: 'Vesica fellea et Ductus choledochus', color: '#22c55e' },
    { part: 'pancreas_exocrine', nameId: 'Pankreas Eksokrin & Duktus Wirsung', nameLatin: 'Pancreas et Ductus pancreaticus', color: '#f59e0b' },
  ],
  eye: [
    { part: 'cornea', nameId: 'Kornea', nameLatin: 'Cornea', color: '#38bdf8' },
    { part: 'sclera', nameId: 'Sklera', nameLatin: 'Sclera', color: '#e2e8f0' },
    { part: 'iris', nameId: 'Iris & Pupil', nameLatin: 'Iris et Pupilla', color: '#0284c7' },
    { part: 'lens', nameId: 'Lensa Kristalina', nameLatin: 'Lens', color: '#7dd3fc' },
    { part: 'choroid', nameId: 'Koroid', nameLatin: 'Choroidea', color: '#e11d48' },
    { part: 'retina', nameId: 'Retina & Fovea', nameLatin: 'Retina', color: '#fb7185' },
    { part: 'optic_nerve', nameId: 'Saraf Optik (CN II)', nameLatin: 'Nervus opticus', color: '#818cf8' },
  ],
  ear: [
    { part: 'pinna', nameId: 'Daun Telinga & Liang Telinga', nameLatin: 'Auricula et Meatus acusticus', color: '#fb923c' },
    { part: 'tympanic_membrane', nameId: 'Membran Timpani', nameLatin: 'Membrana tympani', color: '#38bdf8' },
    { part: 'ossicles', nameId: 'Osikula (Maleus, Inkus, Stapes)', nameLatin: 'Ossicula auditus', color: '#e2e8f0' },
    { part: 'middle_ear', nameId: 'Rongga Telinga Tengah & Tuba Eustachius', nameLatin: 'Cavitas tympani et Tuba auditiva', color: '#f472b6' },
    { part: 'inner_ear', nameId: 'Labirin Vestibular & Koklea', nameLatin: 'Labyrinthus internus', color: '#a855f7' },
  ],
  cochlea: [
    { part: 'compartments', nameId: 'Skala Vestibuli, Media & Timpani', nameLatin: 'Scala vestibuli, media et tympani', color: '#38bdf8' },
    { part: 'organ_of_corti', nameId: 'Organ Corti', nameLatin: 'Organum spirale (Corti)', color: '#10b981' },
    { part: 'basilar_membrane', nameId: 'Membran Basilaris', nameLatin: 'Lamina basilaris', color: '#f43f5e' },
    { part: 'tectorial_membrane', nameId: 'Membran Tektorial', nameLatin: 'Membrana tectoria', color: '#a855f7' },
    { part: 'hair_cells', nameId: 'Sel Rambut & Saraf Koklearis', nameLatin: 'Cellulae ciliatae (CN VIII)', color: '#fb923c' },
  ],
  nose: [
    { part: 'nasal_hairs', nameId: 'Vestibulum & Vibrissae', nameLatin: 'Vestibulum nasi', color: '#94a3b8' },
    { part: 'concha', nameId: 'Konka Nasalis Superior, Media, Inferior', nameLatin: 'Conchae nasales', color: '#fb7185' },
    { part: 'olfactory_nerve', nameId: 'Epitel & Reseptor Olfaktori', nameLatin: 'Tunika mucosa olfactoria', color: '#38bdf8' },
    { part: 'olfactory_pathway', nameId: 'Bulbus & Traktus Olfaktorius (CN I)', nameLatin: 'Bulbus olfactorius', color: '#a855f7' },
  ],
  tongue: [
    { part: 'papillae', nameId: 'Papila & Tunas Pengecap', nameLatin: 'Papillae linguales et Gemmae gustatoriae', color: '#fb7185' },
    { part: 'circumvallate', nameId: 'Papila Sirkumvalata (Bentuk V)', nameLatin: 'Papillae vallatae', color: '#a855f7' },
    { part: 'fungiform', nameId: 'Papila Fungiformis', nameLatin: 'Papillae fungiformes', color: '#f43f5e' },
    { part: 'sweet_apex', nameId: 'Apeks Linguae (Ujung Lidah)', nameLatin: 'Apex linguae', color: '#38bdf8' },
  ],
  respiratory: [
    { part: 'trachea', nameId: 'Trakea (Cincin Kartilago C)', nameLatin: 'Trachea', color: '#38bdf8' },
    { part: 'bronchus_right', nameId: 'Bronkus Primer Kanan & Kiri', nameLatin: 'Bronchus principalis', color: '#0ea5e9' },
    { part: 'lung_right_lobes', nameId: 'Paru Kanan (3 Lobus)', nameLatin: 'Pulmo dexter', color: '#fb7185' },
    { part: 'lung_left_fissure', nameId: 'Paru Kiri (2 Lobus & Fisura Oblik)', nameLatin: 'Pulmo sinister', color: '#f43f5e' },
    { part: 'pleural_cavity', nameId: 'Pleura Viseralis, Parietalis & Rongga Pleura', nameLatin: 'Cavitas pleuralis', color: '#a855f7' },
  ],
  airway_upper: [
    { part: 'pharynx', nameId: 'Faring (Nasofaring, Orofaring, Laringofaring)', nameLatin: 'Pharynx', color: '#fb7185' },
    { part: 'epiglottis', nameId: 'Epiglotis', nameLatin: 'Epiglottis', color: '#10b981' },
    { part: 'larynx', nameId: 'Laring & Pita Suara', nameLatin: 'Larynx et Plicae vocales', color: '#38bdf8' },
    { part: 'thyroid_cartilage', nameId: 'Kartilago Tiroid (Jakun)', nameLatin: 'Cartilago thyroidea', color: '#a855f7' },
  ],
  alveoli: [
    { part: 'bronchiole', nameId: 'Bronkiolus Terminalis & Respiratorius', nameLatin: 'Bronchiolus', color: '#38bdf8' },
    { part: 'alveolus', nameId: 'Kantung Alveolus & Membran Respirasi', nameLatin: 'Alveoli pulmonis', color: '#fb7185' },
    { part: 'type2', nameId: 'Sel Alveolar Tipe II (Surfaktan)', nameLatin: 'Pneumocytus typus II', color: '#10b981' },
    { part: 'macrophage', nameId: 'Makrofag Alveolar (Sel Debu)', nameLatin: 'Macrophagocytus alveolaris', color: '#a855f7' },
  ],
  respiratory_muscles: [
    { part: 'diaphragm_in', nameId: 'Diafragma (Otot Inspirasi Utama)', nameLatin: 'Diaphragma', color: '#fb7185' },
    { part: 'intercostals_both', nameId: 'Otot Interkostal Eksternal & Internal', nameLatin: 'Musculi intercostales', color: '#38bdf8' },
  ],
  urinary_tract: [
    { part: 'kidney', nameId: 'Ginjal Kiri & Kanan', nameLatin: 'Ren sinister et dexter', color: '#d97757' },
    { part: 'ureter', nameId: 'Ureter', nameLatin: 'Ureter', color: '#c08497' },
    { part: 'bladder', nameId: 'Vesika Urinaria (Otot Detrusor)', nameLatin: 'Vesica urinaria', color: '#fb923c' },
    { part: 'urethra', nameId: 'Uretra & Sfingter Uretra', nameLatin: 'Urethra', color: '#f43f5e' },
  ],
  kidney_cross: [
    { part: 'cortex', nameId: 'Korteks Renalis & Kapsula Fibrosa', nameLatin: 'Cortex renalis', color: '#d97757' },
    { part: 'medulla', nameId: 'Piramida Medula Renalis', nameLatin: 'Pyramides renales', color: '#be123c' },
    { part: 'papilla', nameId: 'Papila Renalis & Kaliks', nameLatin: 'Papilla renalis et Calices', color: '#fb923c' },
    { part: 'hilum', nameId: 'Hilus & Pelvis Renalis', nameLatin: 'Hilum et Pelvis renalis', color: '#38bdf8' },
  ],
  nephron: [
    { part: 'glomerulus', nameId: 'Glomerulus & Kapsula Bowman (Filtrasi)', nameLatin: 'Corpusculum renale', color: '#ef4444' },
    { part: 'pct', nameId: 'Tubulus Kontortus Proksimal (Reabsorpsi)', nameLatin: 'Tubulus contortus proximalis', color: '#38bdf8' },
    { part: 'loop_of_henle', nameId: 'Lengkung Henle (Ansa Nephroni)', nameLatin: 'Ansa nephroni (Henle)', color: '#a855f7' },
    { part: 'dct', nameId: 'Tubulus Kontortus Distal (Sekresi)', nameLatin: 'Tubulus contortus distalis', color: '#10b981' },
    { part: 'collecting_duct', nameId: 'Duktus Kolektivus', nameLatin: 'Tubulus renalis colligens', color: '#fb923c' },
  ],
  colon: [
    { part: 'cecum', nameId: 'Sekum & Katup Ileosekal', nameLatin: 'Caecum et Valva ileocaecalis', color: '#fb923c' },
    { part: 'appendix', nameId: 'Apendiks Vermiformis', nameLatin: 'Appendix vermiformis', color: '#ef4444' },
    { part: 'ascending', nameId: 'Kolon Asendens', nameLatin: 'Colon ascendens', color: '#f472b6' },
    { part: 'transverse', nameId: 'Kolon Transversum & Haustra', nameLatin: 'Colon transversum', color: '#ec4899' },
    { part: 'descending', nameId: 'Kolon Desendens', nameLatin: 'Colon descendens', color: '#c084fc' },
    { part: 'sigmoid', nameId: 'Kolon Sigmoid', nameLatin: 'Colon sigmoideum', color: '#818cf8' },
    { part: 'rectum', nameId: 'Rektum', nameLatin: 'Rectum', color: '#38bdf8' },
    { part: 'anal_sphincter', nameId: 'Anus & Sfingter Anal', nameLatin: 'Anus et Sphincter ani', color: '#10b981' },
  ],
  endocrine_brain: [
    { part: 'hypothalamus', nameId: 'Hipotalamus', nameLatin: 'Hypothalamus', color: '#f97316' },
    { part: 'anterior_pituitary', nameId: 'Hipofisis Anterior (Adenohipofisis)', nameLatin: 'Adenohypophysis', color: '#ec4899' },
    { part: 'posterior_pituitary', nameId: 'Hipofisis Posterior (Neurohipofisis)', nameLatin: 'Neurohypophysis', color: '#38bdf8' },
    { part: 'pituitary_sella', nameId: 'Hipofisis di Sella Tursika', nameLatin: 'Glandula pituitaria', color: '#a855f7' },
  ],
  thyroid: [
    { part: 'follicle_cells', nameId: 'Sel Folikel Tiroid (T3 & T4)', nameLatin: 'Thyrocytus (Glandula thyroidea)', color: '#fb7185' },
    { part: 'isthmus', nameId: 'Ismus Tiroid & Kelenjar Timus', nameLatin: 'Isthmus glandulae thyroideae', color: '#38bdf8' },
    { part: 'parathyroid', nameId: '4 Kelenjar Paratiroid (PTH)', nameLatin: 'Glandulae parathyroideae', color: '#10b981' },
  ],
  adrenal: [
    { part: 'cortex', nameId: 'Korteks Adrenal (Kortisol & Aldosteron)', nameLatin: 'Cortex glandulae suprarenalis', color: '#fb923c' },
    { part: 'medulla', nameId: 'Medula Adrenal (Epinefrin & Norepinefrin)', nameLatin: 'Medulla glandulae suprarenalis', color: '#ef4444' },
  ],
  pancreas: [
    { part: 'islets', nameId: 'Pulau Langerhans (Sel Alfa, Beta, Delta)', nameLatin: 'Insulae pancreaticae (Insulin & Glukagon)', color: '#10b981' },
  ],
  repro_female: [
    { part: 'ovary', nameId: 'Ovarium (Estrogen & Progesteron)', nameLatin: 'Ovarium', color: '#f472b6' },
    { part: 'fallopian', nameId: 'Tuba Fallopii & Fimbriae', nameLatin: 'Tuba uterina', color: '#c084fc' },
    { part: 'uterus', nameId: 'Uterus (Endometrium & Miometrium)', nameLatin: 'Uterus', color: '#fb7185' },
    { part: 'vagina', nameId: 'Serviks & Vagina', nameLatin: 'Cervix uteri et Vagina', color: '#38bdf8' },
  ],
  repro_male: [
    { part: 'testis', nameId: 'Testis (Tubulus Seminiferus & Sel Leydig)', nameLatin: 'Testis', color: '#38bdf8' },
    { part: 'epididymis', nameId: 'Epididimis & Vas Deferens', nameLatin: 'Epididymis et Ductus deferens', color: '#818cf8' },
    { part: 'prostate', nameId: 'Kelenjar Prostat & Vesikula Seminalis', nameLatin: 'Prostata et Vesicula seminalis', color: '#fb923c' },
  ],
  skin: [
    { part: 'epidermis', nameId: 'Epidermis (Stratum Korneum–Basale)', nameLatin: 'Epidermis', color: '#fb923c' },
    { part: 'dermis', nameId: 'Dermis & Kelenjar Keringat/Sebasea', nameLatin: 'Dermis (Corium)', color: '#f472b6' },
    { part: 'hypodermis', nameId: 'Hipodermis (Subkutis Adiposa)', nameLatin: 'Tela subcutanea', color: '#38bdf8' },
  ],
};

export default function AnfisDiagram2D({
  diagram,
  part,
  interactive = false,
  showLegend = false,
  onSelectPart,
}) {
  const [partSelection, setPartSelection] = useState({ key: '', override: null });
  const selectionKey = `${diagram || ''}::${part || ''}`;
  const selectedPartOverride =
    partSelection.key === selectionKey ? partSelection.override : null;

  const Renderer = DIAGRAM_MAP[diagram];
  if (!Renderer) return null;

  const activePart = selectedPartOverride || part;
  const legendItems = DIAGRAM_SCIENTIFIC_LEGENDS[diagram] || null;

  const handleLegendClick = (targetPart) => {
    if (!interactive) return;
    const next = selectedPartOverride === targetPart ? null : targetPart;
    setPartSelection({ key: selectionKey, override: next });
    onSelectPart?.(next || part);
  };

  return (
    <div className="anfis-2d-diagram-block" style={{ width: '100%' }}>
      <Renderer part={activePart} />

      {showLegend && legendItems && legendItems.length > 0 && (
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
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 6,
              marginBottom: 6,
              fontSize: '.72rem',
              color: '#94a3b8',
            }}
          >
            <span>
              <strong style={{ color: '#e2e8f0' }}>Peta Detail 2D & Nama Ilmiah (Latin)</strong>
            </span>
            {interactive && (
              <span>
                Ketuk bagian untuk sorot <strong style={{ color: Y }}>Kuning #facc15</strong>
              </span>
            )}
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 6,
            }}
          >
            {legendItems.map((item) => {
              const isCurrent = activePart === item.part;
              return (
                <button
                  key={item.part}
                  type="button"
                  onClick={() => handleLegendClick(item.part)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '4px 8px',
                    borderRadius: 8,
                    fontSize: '.72rem',
                    cursor: interactive ? 'pointer' : 'default',
                    background: isCurrent ? 'rgba(250, 204, 21, 0.18)' : 'rgba(30, 41, 59, 0.75)',
                    border: isCurrent ? `1.5px solid ${Y}` : '1px solid rgba(148, 163, 184, 0.2)',
                    color: isCurrent ? '#fef08a' : '#e2e8f0',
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
                      background: isCurrent ? Y : item.color,
                      boxShadow: isCurrent ? `0 0 6px ${Y}` : 'none',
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

