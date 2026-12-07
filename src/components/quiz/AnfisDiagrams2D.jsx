// src/components/quiz/AnfisDiagrams2D.jsx
// Ilustrasi SVG anatomi & histologi beresolusi vektor untuk soal ANFIS (Mode Cepat Tanpa 3D & pendamping 3D).
// Bagian/struktur yang ditanyakan disorot warna kuning terang (#facc15) dengan penunjuk visual tanpa membocorkan kunci sebelum diperiksa.

const Y = '#facc15'; // bright yellow highlight fill
const Y_SOFT = 'rgba(250, 204, 21, 0.34)';
const Y_STROKE = '#ca8a04';
const BASE_FILL = 'rgba(148, 163, 184, 0.18)';
const BASE_FILL_ALT = 'rgba(148, 163, 184, 0.28)';
const BASE_STROKE = '#64748b';
const TEXT_MUTED = '#94a3b8';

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
};

export default function AnfisDiagram2D({ diagram, part }) {
  const Renderer = DIAGRAM_MAP[diagram];
  if (!Renderer) return null;
  return <Renderer part={part} />;
}
