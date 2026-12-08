// src/lib/anatomy3d/organContextBundles.js
// Pemetaan ilmiah untuk:
//   1. Bundel konteks 3D per sub-organ (agar katup jantung, ruang jantung, lapisan mata, atau inti otak
//      tampil di dalam anatomi utuhnya yang transparan X-ray dengan bagian target menyala kuning #facc15).
//   2. Palet warna ilmiah non-kuning untuk struktur yang TIDAK dipilih (agar kuning #facc15 100% eksklusif
//      untuk struktur yang sedang ditanyakan / dipilih, tanpa blunder warna acak).
//   3. Segmentasi sub-bagian berwarna & bernama ilmiah Latin untuk model sel (cell_animal, cell_plant,
//      cell_neuron, cell_muscle, cell_wbc, cell_dna), histologi gigi 9 jaringan (physio_histology_tooth),
//      serta organ terpisah high-detail (organ_heart_isolated, organ_kidney_isolated).
//   4. Pemetaan setiap struktur pada 11 sistem Anatomy Lab ke diagram detail 2D SVG (diagram + part).

export const HIGHLIGHT_YELLOW = '#facc15';
export const HIGHLIGHT_YELLOW_EMISSIVE = '#ca8a04';

// ── 1. Bundel Konteks 3D (Anatomical Context Assemblies) ──
const HEART_CONTEXT_MESHES = [
  'heart_atrium_r',
  'heart_atrium_l',
  'heart_ventricle_r',
  'heart_ventricle_l',
  'aorta',
  'pulmonary_vessels',
  'vena_cava_superior',
  'vena_cava_inferior',
  'coronary_arteries',
  'valve_tricuspid',
  'valve_mitral',
  'valve_pulmonary',
  'valve_aortic',
];

const EYE_CONTEXT_MESHES = [
  'eye_sclera_l',
  'eye_choroid_l',
  'eye_retina_l',
  'eye_ciliary_body_l',
  'eye_iris_l',
  'eye_lens_l',
  'eye_cornea_l',
  'optic_nerve_l',
];

const BRAIN_CONTEXT_MESHES = [
  'frontal_lobe',
  'parietal_lobe',
  'temporal_lobe',
  'occipital_lobe',
  'cerebellum',
  'pons',
  'medulla_oblongata',
  'midbrain',
  'thalamus',
  'hypothalamus',
  'pituitary',
  'cranial_nerves',
];

const RESPIRATORY_CONTEXT_MESHES = [
  'nasal_concha',
  'pharynx',
  'larynx',
  'trachea',
  'bronchi',
  'lung_r',
  'lung_l',
  'diaphragm',
];

const URINARY_CONTEXT_MESHES = [
  'kidney_r',
  'kidney_l',
  'adrenal_r',
  'adrenal_l',
  'ureter_r',
  'ureter_l',
  'bladder',
  'urethra',
];

const DIGESTIVE_CONTEXT_MESHES = [
  'esophagus',
  'stomach',
  'liver',
  'gallbladder',
  'pancreas',
  'small_intestine',
  'colon',
  'appendix',
  'rectum',
  'anal_sphincter',
];

const FEMALE_REPRO_CONTEXT_MESHES = [
  'uterus',
  'fallopian_tubes',
  'ovary_l',
  'ovary_r',
  'vagina',
];

const MALE_REPRO_CONTEXT_MESHES = [
  'bladder',
  'prostate',
  'testis',
  'urethra',
];

const HEAD_NECK_SKELETAL_CONTEXT = [
  'skull',
  'mandible',
  'spine_cervical',
];

const SPINE_SKELETAL_CONTEXT = [
  'spine_cervical',
  'spine_thoracic',
  'spine_lumbar',
  'intervertebral_discs',
  'pelvis',
];

const THORAX_SKELETAL_CONTEXT = [
  'sternum',
  'ribs_l',
  'ribs_r',
  'spine_thoracic',
  'clavicle_l',
  'clavicle_r',
];

const UPPER_LIMB_SKELETAL_CONTEXT = [
  'clavicle_l',
  'scapula_l',
  'humerus_l',
  'forearm_l',
  'hand_l',
];

const LOWER_LIMB_SKELETAL_CONTEXT = [
  'pelvis',
  'femur_l',
  'patella_l',
  'lower_leg_l',
  'foot_l',
];

const CONTEXT_GROUP_BY_KEY = {};
for (const k of [...HEART_CONTEXT_MESHES, 'heart']) {
  CONTEXT_GROUP_BY_KEY[k] = HEART_CONTEXT_MESHES;
}
for (const k of [...EYE_CONTEXT_MESHES, 'eye_l', 'eye_r']) {
  CONTEXT_GROUP_BY_KEY[k] = EYE_CONTEXT_MESHES;
}
for (const k of [...BRAIN_CONTEXT_MESHES, 'brain', 'brainstem']) {
  CONTEXT_GROUP_BY_KEY[k] = BRAIN_CONTEXT_MESHES;
}
for (const k of RESPIRATORY_CONTEXT_MESHES) {
  CONTEXT_GROUP_BY_KEY[k] = RESPIRATORY_CONTEXT_MESHES;
}
for (const k of URINARY_CONTEXT_MESHES) {
  CONTEXT_GROUP_BY_KEY[k] = URINARY_CONTEXT_MESHES;
}
for (const k of DIGESTIVE_CONTEXT_MESHES) {
  CONTEXT_GROUP_BY_KEY[k] = DIGESTIVE_CONTEXT_MESHES;
}
for (const k of FEMALE_REPRO_CONTEXT_MESHES) {
  CONTEXT_GROUP_BY_KEY[k] = FEMALE_REPRO_CONTEXT_MESHES;
}
for (const k of MALE_REPRO_CONTEXT_MESHES) {
  if (!CONTEXT_GROUP_BY_KEY[k]) {
    CONTEXT_GROUP_BY_KEY[k] = MALE_REPRO_CONTEXT_MESHES;
  }
}
for (const k of ['skull', 'mandible']) {
  CONTEXT_GROUP_BY_KEY[k] = HEAD_NECK_SKELETAL_CONTEXT;
}
for (const k of ['spine_cervical', 'spine_thoracic', 'spine_lumbar', 'intervertebral_discs']) {
  CONTEXT_GROUP_BY_KEY[k] = SPINE_SKELETAL_CONTEXT;
}
for (const k of ['sternum', 'ribs_l', 'ribs_r']) {
  CONTEXT_GROUP_BY_KEY[k] = THORAX_SKELETAL_CONTEXT;
}
for (const k of UPPER_LIMB_SKELETAL_CONTEXT) {
  CONTEXT_GROUP_BY_KEY[k] = UPPER_LIMB_SKELETAL_CONTEXT;
}
for (const k of LOWER_LIMB_SKELETAL_CONTEXT) {
  CONTEXT_GROUP_BY_KEY[k] = LOWER_LIMB_SKELETAL_CONTEXT;
}

/**
 * Mengembalikan daftar meshKey 3D yang harus dimuat bersama `primaryKey` agar sub-struktur
 * (seperti katup jantung, ruang jantung, bagian mata, lobus/inti otak) tampil utuh di dalam konteks organnya.
 * Juga membuang mesh cangkang luar `heart` bila ada sub-struktur ruang/katup jantung agar katup di dalam tidak tertutup.
 */
export function resolveOrganContextKeys(inputKeys, selectedKey = null) {
  const rawList = Array.isArray(inputKeys) ? inputKeys.filter(Boolean) : (inputKeys ? [inputKeys] : []);
  const focusKey = selectedKey || rawList[0] || null;

  let merged = [...rawList];
  if (rawList.length <= 1 && focusKey && CONTEXT_GROUP_BY_KEY[focusKey]) {
    merged = [...CONTEXT_GROUP_BY_KEY[focusKey]];
    if (!merged.includes(focusKey) && focusKey !== 'heart' && focusKey !== 'eye_l' && focusKey !== 'brain') {
      merged.unshift(focusKey);
    }
  }

  // Jika daftar memuat ruang/katup jantung spesifik DAN cangkang luar `heart`,
  // hapus `heart` (kecuali `heart` adalah satu-satunya mesh) supaya katup di dalam jantung tidak tertutup cangkang!
  const hasSpecificHeartParts = merged.some(
    (k) => k.startsWith('valve_') || k.startsWith('heart_atrium_') || k.startsWith('heart_ventricle_')
  );
  if (hasSpecificHeartParts && merged.includes('heart') && merged.length > 1) {
    merged = merged.filter((k) => k !== 'heart');
  }

  return [...new Set(merged)];
}

/**
 * Bila pengguna memilih `heart` (jantung umum), struktur mana saja yang termasuk sorotan utama?
 */
export function isMeshSelectedForTarget(meshKey, parentKey, selectedKey) {
  if (!selectedKey) return false;
  if (meshKey === selectedKey || parentKey === selectedKey) return true;
  // Jika targetnya adalah 'heart' tetapi yang dimuat adalah bundel 4 ruang jantung:
  if (
    selectedKey === 'heart' &&
    (meshKey === 'heart_atrium_r' ||
      meshKey === 'heart_atrium_l' ||
      meshKey === 'heart_ventricle_r' ||
      meshKey === 'heart_ventricle_l')
  ) {
    return true;
  }
  if (selectedKey === 'eye_l' && meshKey.startsWith('eye_')) return true;
  if (
    selectedKey === 'brain' &&
    (meshKey === 'frontal_lobe' ||
      meshKey === 'parietal_lobe' ||
      meshKey === 'temporal_lobe' ||
      meshKey === 'occipital_lobe')
  ) {
    return true;
  }
  return false;
}

// ── 2. Palet Warna Ilmiah Non-Kuning (Bebas Blunder Kuning pada Struktur Tidak Dipilih) ──
const SCIENTIFIC_BASE_COLORS = {
  // Kardiovaskular: ruang kanan biru-vena, ruang kiri merah-arteri, katup putih-mutiara (bukan kuning/biru/pink acak!)
  heart: '#b83b48',
  heart_atrium_r: '#3b6ea5',
  heart_ventricle_r: '#2f5d8c',
  heart_atrium_l: '#c83e4d',
  heart_ventricle_l: '#a62639',
  valve_tricuspid: '#e2e8f0',
  valve_mitral: '#cbd5e1',
  valve_pulmonary: '#94a3b8',
  valve_aortic: '#f1f5f9',
  aorta: '#dc2626',
  coronary_arteries: '#ef4444',
  pulmonary_vessels: '#7c3aed',
  vena_cava_superior: '#2563eb',
  vena_cava_inferior: '#1d4ed8',

  // Indera (Mata): bebas kuning saat tidak dipilih
  eye_sclera_l: '#e2e8f0',
  eye_cornea_l: '#7dd3fc',
  eye_iris_l: '#0284c7',
  eye_lens_l: '#bae6fd',
  eye_ciliary_body_l: '#e11d48',
  eye_choroid_l: '#881337',
  eye_retina_l: '#fb7185',
  optic_nerve_l: '#818cf8',

  // Saraf Pusat & Tepi: bebas kuning saat tidak dipilih
  brain: '#d8969e',
  frontal_lobe: '#e07a7a',
  parietal_lobe: '#a78bfa',
  temporal_lobe: '#60a5fa',
  occipital_lobe: '#34d399',
  cerebellum: '#f472b6',
  brainstem: '#c084fc',
  midbrain: '#38bdf8',
  pons: '#fb7185',
  medulla_oblongata: '#818cf8',
  thalamus: '#2dd4bf',
  hypothalamus: '#f43f5e',
  pituitary: '#ec4899',
  cranial_nerves: '#67e8f9',
  spinal_cord: '#93c5fd',

  // Endokrin & Urinaria: bebas kuning saat tidak dipilih
  adrenal_l: '#fb923c',
  adrenal_r: '#fb923c',
  kidney_l: '#9f3a38',
  kidney_r: '#9f3a38',
  ureter_l: '#c08497',
  ureter_r: '#c08497',
  bladder: '#d97757',
  urethra: '#b56576',
};

export function getScientificBaseColor(meshKey, fallbackColor = '#94a3b8') {
  if (meshKey && SCIENTIFIC_BASE_COLORS[meshKey]) {
    return SCIENTIFIC_BASE_COLORS[meshKey];
  }
  const c = String(fallbackColor || '#94a3b8').toLowerCase();
  // Cegah warna dasar kuning/amber (#facc15, #fde047, #eab308, #f59e0b, #fef08a) pada mesh yang TIDAK dipilih
  if (
    c === '#facc15' ||
    c === '#fde047' ||
    c === '#eab308' ||
    c === '#f59e0b' ||
    c === '#fef08a' ||
    c === '#f2c14e' ||
    c === '#f2d27a'
  ) {
    return '#60a5fa';
  }
  return fallbackColor || '#94a3b8';
}

// ── 3. Sub-Bagian Berwarna & Nama Ilmiah untuk Model Sel, Histologi Gigi, & Organ High-Detail ──
export const MODEL_SUBPARTS_REGISTRY = {
  cell_animal: {
    title: 'Bagian Organel Sel Hewan Eukariotik (Cellula Animalis)',
    mode: 'spatial',
    parts: [
      {
        subKey: 'cell_animal__nucleus',
        nameId: 'Nukleus & Nukleolus (Inti Sel)',
        nameLatin: 'Nucleus et Nucleolus',
        color: '#8b5cf6',
        markerPos: [0.0, 0.14, 0.0],
        role: 'Pusat kendali genetik (kromatin DNA) & sintesis subunit ribosom (rRNA).',
      },
      {
        subKey: 'cell_animal__er',
        nameId: 'Retikulum Endoplasma (Kasar & Halus)',
        nameLatin: 'Reticulum Endoplasmicum (Granulosum & Agranulosum)',
        color: '#06b6d4',
        markerPos: [-0.14, 0.08, 0.11],
        role: 'RE Kasar (beribosom) mensintesis protein membran/sekresi; RE Halus mensintesis lipid & detoksifikasi.',
      },
      {
        subKey: 'cell_animal__golgi',
        nameId: 'Aparatus Golgi (Badan Golgi)',
        nameLatin: 'Complexus Golgiensis',
        color: '#10b981',
        markerPos: [0.16, 0.06, 0.14],
        role: 'Memodifikasi, menyortir, dan mengemas protein dari RE ke dalam vesikel sekresi atau lisosom.',
      },
      {
        subKey: 'cell_animal__mitochondria',
        nameId: 'Mitokondria (Pembangkit ATP)',
        nameLatin: 'Mitochondrion (Cristae & Matrix)',
        color: '#ef4444',
        markerPos: [-0.22, 0.05, -0.14],
        role: 'Tempat respirasi seluler aerobik (siklus Krebs & fosforilasi oksidatif) penghasil utama ATP.',
      },
      {
        subKey: 'cell_animal__lysosome',
        nameId: 'Lisosom & Sentrosom',
        nameLatin: 'Lysosoma et Centrosoma (Centriolum)',
        color: '#ec4899',
        markerPos: [0.21, 0.07, -0.12],
        role: 'Lisosom mencerna makromolekul/organel rusak (autofagi); sentrosom mengatur benang spindel mitosis.',
      },
      {
        subKey: 'cell_animal__membrane',
        nameId: 'Membran Plasma & Sitoplasma',
        nameLatin: 'Membrana Plasmatica et Cytoplasma',
        color: '#3b82f6',
        markerPos: [0.0, -0.14, 0.34],
        role: 'Fosfolipid bilayer selektif permeabel pembatas sel dan sitosol tempat reaksi metabolisme.',
      },
    ],
    classify(nx, ny, nz) {
      const rXZ = Math.hypot(nx, nz);
      const r3 = Math.hypot(nx, ny * 0.9, nz);
      if (r3 < 0.32 || (rXZ < 0.28 && ny > -0.15)) return 'cell_animal__nucleus';
      if (rXZ >= 0.76 || ny < -0.38) return 'cell_animal__membrane';
      if (rXZ < 0.50 && nx < 0.08) return 'cell_animal__er';
      if (nx >= 0.08 && nz >= 0.0) return 'cell_animal__golgi';
      if (nx < 0) return 'cell_animal__mitochondria';
      return 'cell_animal__lysosome';
    },
  },

  cell_plant: {
    title: 'Bagian Organel Sel Tumbuhan Eukariotik (Cellula Plantae)',
    mode: 'spatial',
    parts: [
      {
        subKey: 'cell_plant__vacuole',
        nameId: 'Vakuola Sentral & Tonoplas',
        nameLatin: 'Vacuola Centralis et Tonoplastus',
        color: '#38bdf8',
        markerPos: [-0.08, 0.06, 0.05],
        role: 'Menyimpan air, ion, dan menjaga tekanan turgor sel tumbuhan.',
      },
      {
        subKey: 'cell_plant__nucleus',
        nameId: 'Nukleus & Retikulum Endoplasma',
        nameLatin: 'Nucleus et Reticulum Endoplasmicum',
        color: '#a855f7',
        markerPos: [0.18, 0.07, -0.14],
        role: 'Menyimpan genom DNA dan mengarahkan sintesis protein sel.',
      },
      {
        subKey: 'cell_plant__chloroplast',
        nameId: 'Kloroplas (Tilakoid & Grana)',
        nameLatin: 'Chloroplastus (Thylacoideum)',
        color: '#22c55e',
        markerPos: [-0.22, 0.06, -0.22],
        role: 'Plastida berklorofil tempat fotosintesis (mengubah energi cahaya menjadi glukosa).',
      },
      {
        subKey: 'cell_plant__mitochondria',
        nameId: 'Mitokondria & Aparatus Golgi (Diktiosom)',
        nameLatin: 'Mitochondrion et Dictyosoma',
        color: '#f97316',
        markerPos: [0.20, 0.06, 0.20],
        role: 'Respirasi seluler penghasil ATP serta modifikasi polisakarida dinding sel.',
      },
      {
        subKey: 'cell_plant__wall',
        nameId: 'Dinding Sel Selulosa & Plasmodesmata',
        nameLatin: 'Paries Cellularis et Plasmodesmata',
        color: '#15803d',
        markerPos: [0.0, 0.02, 0.44],
        role: 'Lapisan selulosa kaku pelindung luar membran plasma yang memberi bentuk tetap pada sel.',
      },
    ],
    classify(nx, ny, nz) {
      const edge = Math.max(Math.abs(nx), Math.abs(nz));
      if (edge > 0.78 || ny < -0.45) return 'cell_plant__wall';
      if (nx > 0.05 && nz < 0.0 && Math.hypot(nx - 0.25, nz + 0.22) < 0.36) return 'cell_plant__nucleus';
      if (Math.hypot(nx + 0.12, nz - 0.08) < 0.42) return 'cell_plant__vacuole';
      if (nx < 0) return 'cell_plant__chloroplast';
      return 'cell_plant__mitochondria';
    },
  },

  cell_neuron: {
    title: 'Bagian Struktur Neuron Multipolair (Cellula Nervosa)',
    mode: 'spatial',
    parts: [
      {
        subKey: 'cell_neuron__dendrites',
        nameId: 'Percabangan Dendrit',
        nameLatin: 'Dendritae (Processus Receptivi)',
        color: '#38bdf8',
        markerPos: [0.0, 0.14, -0.38],
        role: 'Menerima sinyal sinaptik dari neuron lain dan menghantarkan potensial berjenjang ke badan sel.',
      },
      {
        subKey: 'cell_neuron__soma',
        nameId: 'Badan Sel (Soma / Perikarion) & Inti',
        nameLatin: 'Corpus Neuronis (Perikaryon) et Nucleus',
        color: '#a855f7',
        markerPos: [0.0, 0.10, -0.20],
        role: 'Pusat metabolik neuron yang mengandung nukleus dan badan Nissl (RE kasar).',
      },
      {
        subKey: 'cell_neuron__hillock',
        nameId: 'Akson Hillock & Akson (Neurit)',
        nameLatin: ' Colliculus Axonis et Axon',
        color: '#f43f5e',
        markerPos: [0.0, 0.06, -0.04],
        role: 'Zona pemicu potensial aksi dan sumbu penghantar impuls listrik menjauhi soma.',
      },
      {
        subKey: 'cell_neuron__myelin',
        nameId: 'Selubung Mielin & Sel Schwann',
        nameLatin: 'Myelinum et Cellula Schwann (Neurilemma)',
        color: '#10b981',
        markerPos: [0.0, 0.07, 0.14],
        role: 'Isolator lipid berlapis yang mempercepat hantaran impuls saraf.',
      },
      {
        subKey: 'cell_neuron__ranvier',
        nameId: 'Nodus Ranvier (Celah Akson)',
        nameLatin: 'Nodus Ranvieri',
        color: '#fb923c',
        markerPos: [0.0, 0.06, 0.26],
        role: 'Celah tak bermielin kaya kanal Na⁺ berpintu voltase untuk konduksi saltatorik (meloncat).',
      },
      {
        subKey: 'cell_neuron__terminal',
        nameId: 'Terminal Akson (Bouton Sinaptik)',
        nameLatin: 'Terminalia Axonis (Synapsis)',
        color: '#ec4899',
        markerPos: [0.0, 0.08, 0.42],
        role: 'Melepaskan neurotransmiter ke celah sinaps saat depolarisasi mencapai ujung akson.',
      },
    ],
    classify(nx, ny, nz) {
      // Neuron memanjang sepanjang sumbu utama Z
      if (nz < -0.45) return 'cell_neuron__dendrites';
      if (nz < -0.12) return 'cell_neuron__soma';
      if (nz < 0.04) return 'cell_neuron__hillock';
      if (nz > 0.58) return 'cell_neuron__terminal';
      // Di sepanjang batang akson (0.04 .. 0.58), pisahkan segmen mielin dan celah nodus Ranvier
      const wave = Math.sin(nz * 22);
      if (Math.abs(wave) < 0.28) return 'cell_neuron__ranvier';
      return 'cell_neuron__myelin';
    },
  },

  cell_muscle: {
    title: 'Bagian Struktur Sel Otot / Miosit (Myocytus & Sarcomerus)',
    mode: 'spatial',
    parts: [
      {
        subKey: 'cell_muscle__sarcolemma',
        nameId: 'Sarkolema & Tubulus T',
        nameLatin: 'Sarcolemma et Tubulus Transversus',
        color: '#ec4899',
        markerPos: [-0.32, 0.10, 0.0],
        role: 'Membran plasma sel otot yang menghantarkan potensial aksi masuk ke kedalaman serat melalui tubulus T.',
      },
      {
        subKey: 'cell_muscle__sr',
        nameId: 'Retikulum Sarkoplasma (Gudang Ca²⁺)',
        nameLatin: 'Reticulum Sarcoplasmicum',
        color: '#38bdf8',
        markerPos: [-0.10, 0.09, 0.08],
        role: 'Jaringan membran intraseluler yang menyimpan dan melepaskan ion Ca²⁺ untuk memicu kontraksi.',
      },
      {
        subKey: 'cell_muscle__myofibril',
        nameId: 'Miofibril: Filamen Aktin & Miosin (Sarkomer)',
        nameLatin: 'Myofibrilla: Actin et Myosin (Sarcomerus)',
        color: '#ef4444',
        markerPos: [0.14, 0.06, 0.0],
        role: 'Unit kontraktil berpola lurik (Garis Z, Pita A, Pita I) yang melakukan pergeseran filamen (sliding filament).',
      },
      {
        subKey: 'cell_muscle__mitochondria',
        nameId: 'Mitokondria Sarkosom & Nukleus Perifer',
        nameLatin: 'Sarcosoma (Mitochondrion) et Nucleus',
        color: '#8b5cf6',
        markerPos: [0.34, 0.07, -0.06],
        role: 'Menyediakan pasokan ATP kontinu untuk siklus jembatan silang miosin dan pompa Ca²⁺-ATPase.',
      },
    ],
    classify(nx, ny, nz) {
      const rYZ = Math.hypot(ny, nz);
      if (nx < -0.35 || rYZ > 0.74) return 'cell_muscle__sarcolemma';
      if (nx < 0.0) return 'cell_muscle__sr';
      if (nx < 0.42) return 'cell_muscle__myofibril';
      return 'cell_muscle__mitochondria';
    },
  },

  cell_wbc: {
    title: 'Bagian Struktur Sel Darah Putih / Leukosit (Leukocytus)',
    mode: 'spatial',
    parts: [
      {
        subKey: 'cell_wbc__nucleus',
        nameId: 'Nukleus Berlobus (Polimorfonuklear / Mononuklear)',
        nameLatin: 'Nucleus Lobatus Leukocyti',
        color: '#8b5cf6',
        markerPos: [0.0, 0.04, 0.0],
        role: 'Inti sel kromatin padat yang fleksibel saat leukosit menembus dinding kapiler (diapedesis).',
      },
      {
        subKey: 'cell_wbc__granules',
        nameId: 'Granula Azurofilik & Lisosom Bakterisidal',
        nameLatin: 'Granula Azurophilica et Lysosoma',
        color: '#ec4899',
        markerPos: [0.04, 0.16, 0.16],
        role: 'Mengandung enzim hidrolitik, mieloperoksidase, dan defensin penghancur patogen di dalam fagosom.',
      },
      {
        subKey: 'cell_wbc__organelles',
        nameId: 'Aparatus Golgi, RE & Mitokondria Imun',
        nameLatin: 'Complexus Golgiensis et Mitochondria',
        color: '#10b981',
        markerPos: [0.04, -0.14, -0.16],
        role: 'Mensintesis sitokin, antibodi/mediator inflamasi, serta menyuplai energi kemotaksis.',
      },
      {
        subKey: 'cell_wbc__pseudopodia',
        nameId: 'Membran Plasma, Reseptor Imun & Pseudopodia',
        nameLatin: 'Membrana Plasmatica et Pseudopodia',
        color: '#38bdf8',
        markerPos: [0.04, 0.28, -0.24],
        role: 'Memiliki reseptor pengenal antigen/komplemen dan menjulurkan pseudopodia untuk fagositosis.',
      },
    ],
    classify(_nx, ny, nz) {
      const r = Math.hypot(ny, nz);
      if (r < 0.36) return 'cell_wbc__nucleus';
      if (r > 0.74) return 'cell_wbc__pseudopodia';
      if (ny >= 0) return 'cell_wbc__granules';
      return 'cell_wbc__organelles';
    },
  },

  cell_dna: {
    title: 'Bagian Struktur Molekul Heliks Ganda DNA (Helix Duplex)',
    mode: 'spatial',
    parts: [
      {
        subKey: 'cell_dna__backbone',
        nameId: 'Tulang Punggung Gula Deoksiribosa-Fosfat (5\'→3\')',
        nameLatin: 'Catena Glucosum-Phosphoricum Antiparallela',
        color: '#38bdf8',
        markerPos: [0.16, 0.24, 0.0],
        role: 'Kerangka luar dua untai polinukleotida antiparalel yang dihubungkan ikatan fosfodiester.',
      },
      {
        subKey: 'cell_dna__at',
        nameId: 'Pasangan Basa Adenin (A) = Timin (T)',
        nameLatin: 'Par Basium Adenina — Thymina (2 Ikatan Hidrogen)',
        color: '#ef4444',
        markerPos: [0.0, 0.08, 0.06],
        role: 'Pasangan purin-pirimidin komplementer yang dihubungkan oleh 2 ikatan hidrogen.',
      },
      {
        subKey: 'cell_dna__gc',
        nameId: 'Pasangan Basa Guanin (G) ≡ Sitosin (C)',
        nameLatin: 'Par Basium Guanina — Cytosina (3 Ikatan Hidrogen)',
        color: '#10b981',
        markerPos: [0.0, -0.14, -0.06],
        role: 'Pasangan purin-pirimidin komplementer yang lebih stabil dengan 3 ikatan hidrogen.',
      },
      {
        subKey: 'cell_dna__grooves',
        nameId: 'Alur Mayor & Alur Minor Heliks',
        nameLatin: 'Sulcus Major et Sulcus Minor',
        color: '#a855f7',
        markerPos: [-0.15, -0.28, 0.0],
        role: 'Situs pengikatan faktor transkripsi, RNA polimerase, dan protein histon.',
      },
    ],
    classify(nx, ny, nz) {
      const rXZ = Math.hypot(nx, nz);
      if (rXZ > 0.56) {
        return ny > -0.25 ? 'cell_dna__backbone' : 'cell_dna__grooves';
      }
      const rungBand = Math.floor((ny + 1) * 5) % 2;
      return rungBand === 0 ? 'cell_dna__at' : 'cell_dna__gc';
    },
  },

  organ_heart_isolated: {
    title: 'Bagian Anatomi Jantung High-Detail (Cor — Human-Organ3D)',
    mode: 'spatial',
    parts: [
      {
        subKey: 'organ_heart_isolated__aorta',
        nameId: 'Aorta Ascendens & Arkus Aorta',
        nameLatin: 'Aorta ascendens et Arcus aortae',
        color: '#ef4444',
        markerPos: [-0.04, 0.36, 0.02],
        role: 'Arteri utama terbesar yang menyalurkan darah kaya O₂ dari ventrikel kiri ke sirkulasi sistemik.',
      },
      {
        subKey: 'organ_heart_isolated__SVC',
        nameId: 'Vena Kava Superior & Atrium Kanan',
        nameLatin: 'Vena cava superior et Atrium dextrum',
        color: '#3b82f6',
        markerPos: [-0.18, 0.16, 0.06],
        role: 'Menerima darah deoksigenasi (saturasi ~75%) dari tubuh bagian atas dan bawah menuju jantung kanan.',
      },
      {
        subKey: 'organ_heart_isolated__pulmonary',
        nameId: 'Trunkus Pulmonalis & Atrium Kiri',
        nameLatin: 'Truncus pulmonalis et Atrium sinistrum',
        color: '#8b5cf6',
        markerPos: [0.16, 0.18, 0.05],
        role: 'Trunkus pulmonalis membawa darah ke paru; atrium kiri menerima darah kaya O₂ dari 4 vena pulmonalis.',
      },
      {
        subKey: 'organ_heart_isolated__valves',
        nameId: 'Bidang Katup Jantung (Trikuspid, Mitral, Pulmonal, Aorta)',
        nameLatin: ' Anulus Fibrosus et Valvae Cordis',
        color: '#10b981',
        markerPos: [0.0, 0.04, 0.12],
        role: 'Cincin katup AV (trikuspid & mitral) dan semilunar (pulmonal & aorta) penjaga aliran darah satu arah.',
      },
      {
        subKey: 'organ_heart_isolated__rv',
        nameId: 'Ventrikel Kanan (Dinding Anterior)',
        nameLatin: 'Ventriculus dexter',
        color: '#0284c7',
        markerPos: [-0.12, -0.14, 0.12],
        role: 'Memompa darah rendah O₂ melewati katup semilunar pulmonal menuju sirkulasi paru.',
      },
      {
        subKey: 'organ_heart_isolated__lv',
        nameId: 'Ventrikel Kiri & Apeks Jantung (Miokardium Tebal)',
        nameLatin: 'Ventriculus sinister et Apex cordis',
        color: '#be123c',
        markerPos: [0.14, -0.22, 0.08],
        role: 'Ruang berdinding miokardium paling tebal (~120 mmHg) yang memompa darah kaya O₂ ke aorta.',
      },
    ],
    classify(nx, ny, nz) {
      if (ny > 0.34) return 'organ_heart_isolated__aorta';
      if (ny > 0.08) {
        return nx < 0 ? 'organ_heart_isolated__SVC' : 'organ_heart_isolated__pulmonary';
      }
      if (ny > -0.06 && nz > -0.1) return 'organ_heart_isolated__valves';
      return nx < 0.02 ? 'organ_heart_isolated__rv' : 'organ_heart_isolated__lv';
    },
  },

  organ_kidney_isolated: {
    title: 'Bagian Anatomi Ginjal Potongan Melintang (Ren — 12 Sub-Mesh)',
    mode: 'submesh',
    meshNameMap: {
      Object_10: 'organ_kidney_isolated__cortex',
      Object_11: 'organ_kidney_isolated__cortex',
      Object_12: 'organ_kidney_isolated__cortex',
      Object_13: 'organ_kidney_isolated__cortex',
      Object_0: 'organ_kidney_isolated__medulla',
      Object_3: 'organ_kidney_isolated__medulla',
      Object_4: 'organ_kidney_isolated__medulla',
      Object_5: 'organ_kidney_isolated__medulla',
      Object_6: 'organ_kidney_isolated__medulla',
      Object_1: 'organ_kidney_isolated__pelvis',
      Object_7: 'organ_kidney_isolated__pelvis',
      Object_9: 'organ_kidney_isolated__pelvis',
      Object_8: 'organ_kidney_isolated__artery',
      Object_2: 'organ_kidney_isolated__vein',
    },
    parts: [
      {
        subKey: 'organ_kidney_isolated__cortex',
        nameId: 'Korteks Renalis & Kapsula Fibrosa',
        nameLatin: 'Cortex renalis et Capsula fibrosa',
        color: '#d97757',
        role: 'Lapisan luar ginjal tempat korpuskulum renalis (glomerulus & kapsula Bowman) serta tubulus kontortus.',
      },
      {
        subKey: 'organ_kidney_isolated__medulla',
        nameId: 'Piramida Medula Renalis & Papila',
        nameLatin: 'Pyramides renales (Medulla renalis)',
        color: '#be123c',
        role: 'Struktur kerucut medula berisi lengkung Henle dan duktus kolektivus pemekat urin.',
      },
      {
        subKey: 'organ_kidney_isolated__pelvis',
        nameId: 'Kaliks Mayor/Minor, Pelvis Renalis & Ureter',
        nameLatin: 'Calices renales, Pelvis renalis et Ureter',
        color: '#fb923c',
        role: 'Corong penampung urin dari papila renalis untuk dialirkan secara peristaltik menuju vesika urinaria.',
      },
      {
        subKey: 'organ_kidney_isolated__artery',
        nameId: 'Arteri Renalis (Hilus Renalis)',
        nameLatin: 'Arteria renalis',
        color: '#ef4444',
        role: 'Membawa ~20-25% curah jantung menuju arteriol aferen glomerulus untuk filtrasi plasma.',
      },
      {
        subKey: 'organ_kidney_isolated__vein',
        nameId: 'Vena Renalis',
        nameLatin: 'Vena renalis',
        color: '#3b82f6',
        role: 'Mengalirkan darah yang telah disaring dan direabsorpsi kembali menuju vena kava inferior.',
      },
    ],
  },

  physio_histology_tooth: {
    title: 'Bagian Histologi 9 Lapisan Jaringan Gigi & Periodonsium (Oralis)',
    mode: 'submesh',
    meshNameMap: {
      enamel: 'physio_histology_tooth__enamel',
      dentin: 'physio_histology_tooth__dentin',
      pulp: 'physio_histology_tooth__pulp',
      gingiva: 'physio_histology_tooth__gingiva',
      'gingiva.002': 'physio_histology_tooth__gingiva',
      cementum: 'physio_histology_tooth__cementum',
      pdl: 'physio_histology_tooth__pdl',
      'lamina-dura': 'physio_histology_tooth__lamina_dura',
      bone: 'physio_histology_tooth__bone',
      'bone.001': 'physio_histology_tooth__bone',
      neurovascular: 'physio_histology_tooth__neurovascular',
    },
    parts: [
      {
        subKey: 'physio_histology_tooth__enamel',
        nameId: 'Email Gigi (Enamel Mahkota)',
        nameLatin: 'Enamelum (Substantia adamantina)',
        color: '#f8fafc',
        role: 'Jaringan paling keras di tubuh manusia (96% hidroksiapatit) pelindung mahkota gigi.',
      },
      {
        subKey: 'physio_histology_tooth__dentin',
        nameId: 'Dentin (Tubulus Dentinalis)',
        nameLatin: 'Dentinum (Substantia eburnea)',
        color: '#f59e0b',
        role: 'Jaringan keras elastis di bawah email/sementum yang memiliki mikro-tubulus dari odontoblas.',
      },
      {
        subKey: 'physio_histology_tooth__pulp',
        nameId: 'Ruang & Jaringan Pulpa',
        nameLatin: 'Cavitas et Pulpa dentis',
        color: '#ef4444',
        role: 'Jaringan ikat longgar di pusat gigi berisi odontoblas, pembuluh darah, dan serabut saraf sensorik.',
      },
      {
        subKey: 'physio_histology_tooth__gingiva',
        nameId: 'Gingiva (Mukosa Gusi)',
        nameLatin: 'Gingiva (Tunica mucosa)',
        color: '#f472b6',
        role: 'Jaringan mukosa epitel skuamosa berlapis yang melindungi leher gigi dan tulang alveolar.',
      },
      {
        subKey: 'physio_histology_tooth__cementum',
        nameId: 'Sementum Akar Gigi',
        nameLatin: 'Cementum',
        color: '#a3e635',
        role: 'Lapisan termineralisasi tipis penutup akar gigi tempat melekatnya serat Sharpey ligamen periodontal.',
      },
      {
        subKey: 'physio_histology_tooth__pdl',
        nameId: 'Ligamen Periodontal (PDL)',
        nameLatin: 'Periodontium (Ligamentum periodontale)',
        color: '#38bdf8',
        role: 'Jaringan ikat kolagen peredam kejut kunyah yang menggantung akar gigi pada soket alveolar.',
      },
      {
        subKey: 'physio_histology_tooth__lamina_dura',
        nameId: 'Lamina Dura (Dinding Soket)',
        nameLatin: 'Lamina dura ossis alveolaris',
        color: '#c084fc',
        role: 'Lapisan tulang kompak padat yang melapisi alveolus (soket gigi).',
      },
      {
        subKey: 'physio_histology_tooth__bone',
        nameId: 'Tulang Alveolar Trabekular',
        nameLatin: 'Processus alveolaris (Os alveolare)',
        color: '#d6b88c',
        role: 'Tulang penyangga rahang tempat tertanamnya akar gigi.',
      },
      {
        subKey: 'physio_histology_tooth__neurovascular',
        nameId: 'Pleksus Neurovaskular Apikal',
        nameLatin: 'Vasa et Nervi dentales',
        color: '#2dd4bf',
        role: 'Arteri, vena, dan serabut saraf trigeminus yang keluar-masuk melalui foramen apikal akar.',
      },
    ],
  },
};

export function getSubpartsConfig(meshKey) {
  return (meshKey && MODEL_SUBPARTS_REGISTRY[meshKey]) || null;
}

export function findSubpartMeta(subKey) {
  if (!subKey) return null;
  for (const cfg of Object.values(MODEL_SUBPARTS_REGISTRY)) {
    const found = cfg.parts.find((p) => p.subKey === subKey);
    if (found) return found;
  }
  return null;
}

// ── 4. Pemetaan Komprehensif Semua Struktur 11 Sistem Anatomy Lab ke Diagram 2D SVG ──
export const STRUCTURE_TO_2D_MAP = {
  // 1) KARDIOVASKULAR
  'kv-lapisan-jantung': { diagram: 'heart_chambers_valves', part: 'myocardium', label: 'Lapisan Dinding Jantung (Epicardium, Myocardium, Endocardium)' },
  'kv-atrium-kanan': { diagram: 'heart_chambers_valves', part: 'ra', label: 'Atrium Kanan (Atrium dextrum)' },
  'kv-atrium-kiri': { diagram: 'heart_chambers_valves', part: 'la', label: 'Atrium Kiri (Atrium sinistrum)' },
  'kv-ventrikel-kanan': { diagram: 'heart_chambers_valves', part: 'rv', label: 'Ventrikel Kanan (Ventriculus dexter)' },
  'kv-ventrikel-kiri': { diagram: 'heart_chambers_valves', part: 'lv', label: 'Ventrikel Kiri (Ventriculus sinister)' },
  'kv-katup-trikuspid': { diagram: 'heart_chambers_valves', part: 'valve_tricuspid', label: 'Katup Trikuspid (Valva tricuspidalis)' },
  'kv-katup-bikuspid': { diagram: 'heart_chambers_valves', part: 'valve_mitral', label: 'Katup Bikuspid / Mitral (Valva mitralis)' },
  'kv-katup-semilunar-pulmonal': { diagram: 'heart_chambers_valves', part: 'valve_pulmonary', label: 'Katup Semilunar Pulmonal (Valva semilunaris pulmonalis)' },
  'kv-katup-semilunar-aorta': { diagram: 'heart_chambers_valves', part: 'valve_aortic', label: 'Katup Semilunar Aorta (Valva semilunaris aortae)' },
  'kv-nodus-sa': { diagram: 'heart_conduction', part: 'sa_node', label: 'Nodus Sinoatrial / SA Node (Nodus sinuatrialis)' },
  'kv-nodus-av': { diagram: 'heart_conduction', part: 'av_node', label: 'Nodus Atrioventrikular / AV Node (Nodus atrioventricularis)' },
  'kv-berkas-his': { diagram: 'heart_conduction', part: 'bundle_his', label: 'Berkas His / Berkas AV (Fasciculus atrioventricularis)' },
  'kv-serat-purkinje': { diagram: 'heart_conduction', part: 'purkinje', label: 'Serat Purkinje (Myofibrae Purkinje)' },
  'kv-siklus-jantung': { diagram: 'heart_conduction', part: 'cardiac_cycle', label: 'Siklus Jantung (Sistol & Diastol — Cyclus cardiacus)' },
  'kv-sirkulasi-pulmonal': { diagram: 'blood_circulation', part: 'pulmonary_circuit', label: 'Sirkulasi Pulmonal / Peredaran Darah Kecil (Circulatio pulmonalis)' },
  'kv-sirkulasi-sistemik': { diagram: 'blood_circulation', part: 'systemic_circuit', label: 'Sirkulasi Sistemik / Peredaran Darah Besar (Circulatio systemica)' },
  'kv-aorta': { diagram: 'heart_chambers_valves', part: 'aorta', label: 'Aorta & Arkus Aorta (Aorta)' },
  'kv-vena-kava': { diagram: 'heart_chambers_valves', part: 'vena_cava', label: 'Vena Kava Superior & Inferior (Vena cava)' },
  'kv-arteri-pulmonalis': { diagram: 'heart_chambers_valves', part: 'pulmonary_artery', label: 'Arteri Pulmonalis (Arteria pulmonalis)' },
  'kv-vena-pulmonalis': { diagram: 'heart_chambers_valves', part: 'pulmonary_vein', label: 'Vena Pulmonalis (Venae pulmonales)' },
  'kv-arteri-koroner': { diagram: 'heart_chambers_valves', part: 'coronary', label: 'Pembuluh Darah Koroner (Arteria coronaria)' },
  'kv-arteri': { diagram: 'blood_vessels', part: 'artery', label: 'Arteri: Tunika Intima, Media Tebal & Adventisia (Arteria)' },
  'kv-vena': { diagram: 'blood_vessels', part: 'vein', label: 'Vena & Katup Satu Arah (Vena et Valvula venosa)' },
  'kv-kapiler': { diagram: 'blood_vessels', part: 'capillary', label: 'Kapiler Endotel Selapis & Pertukaran Gas/Zat (Vas capillare)' },

  // 2) BIOLOGI SEL & MOLEKULER
  'bio-cell-animal': { diagram: 'cell_animal', part: 'nucleus', label: 'Sel Hewan Eukariotik (Cellula Animalis Eukaryotica)' },
  'bio-cell-plant': { diagram: 'cell_plant', part: 'vacuole', label: 'Sel Tumbuhan Eukariotik (Cellula Plantae)' },
  'bio-cell-neuron': { diagram: 'cell_neuron', part: 'soma', label: 'Sel Saraf / Neuron Multipolair (Neuron)' },
  'bio-cell-muscle': { diagram: 'cell_muscle', part: 'myofibril', label: 'Sel Otot / Miosit & Sarkomer (Myocytus)' },
  'bio-cell-wbc': { diagram: 'cell_wbc', part: 'neutrophil', label: 'Sel Darah Putih / Leukosit (Leukocytus)' },
  'bio-cell-dna': { diagram: 'cell_dna', part: 'base_pairs', label: 'Heliks Ganda DNA (Acidum Deoxyribonucleicum)' },

  // 3) FISIOLOGI DINAMIS & HISTOLOGI
  'physio-cardio-flow': { diagram: 'blood_circulation', part: 'both_circuits', label: 'Aliran Hemodinamik Jantung & Pembuluh Besar' },
  'physio-respiratory-flow': { diagram: 'respiratory', part: 'trachea', label: 'Ventilasi & Pertukaran Gas Saluran Napas' },
  'physio-neural-pathway': { diagram: 'brain_cns', part: 'brainstem', label: 'Konduksi Impuls SSP, Batang Otak & Medula Spinalis' },
  'physio-digestive-tract': { diagram: 'digestive_tract', part: 'stomach', label: 'Motilitas Peristaltik & Sekresi Saluran Cerna' },
  'physio-renal-filtration': { diagram: 'nephron', part: 'pathway', label: 'Filtrasi Glomerulus & Ekskresi Traktus Urinarius' },
  'physio-histology-tooth': { diagram: 'histology_tooth', part: 'enamel', label: 'Histologi 9 Lapisan Jaringan Gigi & Periodonsium' },

  // 4) SKELETAL / RANGKA (23 Struktur Lengkap)
  'skeletal-fungsi-rangka': { diagram: 'skeleton_axial_appendicular', part: 'axial', label: 'Fungsi & Pembagian Sistem Rangka (206 Tulang)' },
  'skeletal-struktur-tulang': { diagram: 'bone_histology', part: 'osteocytes', label: 'Matriks Kolagen-Hidroksiapatit & Sel Pembentuk Tulang' },
  'skeletal-sel-tulang': { diagram: 'bone_histology', part: 'osteocytes', label: 'Tiga Sel Tulang: Osteoblas, Osteosit & Osteoklas' },
  'skeletal-klasifikasi-jaringan': { diagram: 'bone_histology', part: 'osteon', label: 'Klasifikasi Jaringan: Kartilago (Hialin, Fibrosa, Elastik) vs Osteon' },
  'skeletal-tulang-kompak': { diagram: 'bone_histology', part: 'compact_bone', label: 'Tulang Kompak & Sistem Havers (Os compactum)' },
  'skeletal-tulang-spongiosa': { diagram: 'bone_histology', part: 'spongy_bone', label: 'Tulang Spongiosa, Trabekula & Sumsum Merah (Os spongiosum)' },
  'skeletal-klasifikasi-bentuk': { diagram: 'skeleton_axial_appendicular', part: 'femur', label: 'Klasifikasi 5 Bentuk Tulang (Ossa longa, brevia, plana, irregular, pneumatica)' },
  'skeletal-rangka-aksial': { diagram: 'skeleton_axial_appendicular', part: 'axial', label: 'Rangka Aksial (80 Tulang: Cranium, Vertebrae, Sternum, Costae)' },
  'skeletal-tengkorak': { diagram: 'skeleton_axial_appendicular', part: 'skull', label: 'Tulang Tengkorak: Neurokranium (8) & Viserokranium (14)' },
  'skeletal-mandibula': { diagram: 'skeleton_axial_appendicular', part: 'mandible', label: 'Tulang Rahang Bawah (Mandibula & Sendi TMJ)' },
  'skeletal-ruas-tulang-belakang': { diagram: 'skeleton_axial_appendicular', part: 'vertebrae', label: 'Kolumna Vertebralis (33 Ruas Tulang Belakang)' },
  'skeletal-vertebra-servikal': { diagram: 'skeleton_axial_appendicular', part: 'cervical', label: 'Vertebra Servikalis (7 Ruas Leher: C1 Atlas, C2 Axis – C7)' },
  'skeletal-vertebra-torakal': { diagram: 'skeleton_axial_appendicular', part: 'thoracic', label: 'Vertebra Torakalis (12 Ruas Punggung: T1–T12)' },
  'skeletal-vertebra-lumbal-sakral': { diagram: 'skeleton_axial_appendicular', part: 'lumbar', label: 'Vertebra Lumbalis (L1–L5), Os Sacrum & Os Coccygis' },
  'skeletal-intervertebral-disc': { diagram: 'joints_synovial', part: 'amphiarthrosis', label: 'Diskus Intervertebralis (Nucleus Pulposus & Annulus Fibrosus)' },
  'skeletal-sternum': { diagram: 'skeleton_axial_appendicular', part: 'sternum', label: 'Tulang Dada (Sternum: Manubrium, Corpus, Processus Xiphoideus)' },
  'skeletal-costae': { diagram: 'skeleton_axial_appendicular', part: 'ribcage', label: '12 Pasang Tulang Rusuk (Costae Verae, Spuriae, Fluctuantes)' },
  'skeletal-dada-rusuk': { diagram: 'skeleton_axial_appendicular', part: 'ribcage', label: 'Sternum & 12 Pasang Tulang Rusuk (Costae)' },
  'skeletal-rangka-apendikular': { diagram: 'skeleton_axial_appendicular', part: 'appendicular', label: 'Rangka Apendikular (126 Tulang Anggota Gerak Atas & Bawah)' },
  'skeletal-bahu': { diagram: 'skeleton_axial_appendicular', part: 'shoulder_girdle', label: 'Gelang Bahu: Scapula (Belikat) & Sendi Glenohumeral' },
  'skeletal-clavicula': { diagram: 'skeleton_axial_appendicular', part: 'clavicle', label: 'Tulang Selangka (Clavicula)' },
  'skeletal-humerus': { diagram: 'skeleton_axial_appendicular', part: 'humerus', label: 'Tulang Lengan Atas (Os Humerus)' },
  'skeletal-radius-ulna': { diagram: 'skeleton_axial_appendicular', part: 'forearm', label: 'Tulang Lengan Bawah: Radius (Pengumpil) & Ulna (Hasta)' },
  'skeletal-manus': { diagram: 'skeleton_axial_appendicular', part: 'hand', label: 'Tulang Tangan: 8 Karpal, 5 Metakarpal & 14 Falang (Ossa Manus)' },
  'skeletal-pelvis': { diagram: 'skeleton_axial_appendicular', part: 'pelvis', label: 'Gelang Panggul / Pelvis (Os Coxae: Ilium, Ischium, Pubis)' },
  'skeletal-femur': { diagram: 'skeleton_axial_appendicular', part: 'femur', label: 'Tulang Paha (Os Femur)' },
  'skeletal-patella': { diagram: 'skeleton_axial_appendicular', part: 'patella', label: 'Tulang Tempurung Lutut (Patella)' },
  'skeletal-tibia-fibula': { diagram: 'skeleton_axial_appendicular', part: 'lower_leg', label: 'Tulang Tungkai Bawah: Tibia (Kering) & Fibula (Betis)' },
  'skeletal-pedis': { diagram: 'skeleton_axial_appendicular', part: 'foot', label: 'Tulang Kaki: 7 Tarsal, 5 Metatarsal & 14 Falang (Ossa Pedis)' },
  'skeletal-sendi-jenis': { diagram: 'joints_synovial', part: 'synarthrosis', label: '3 Jenis Hubungan Antartulang: Sinartrosis, Amfiartrosis, Diartrosis' },
  'skeletal-sendi-sinartrosis': { diagram: 'joints_synovial', part: 'synarthrosis', label: 'Sendi Mati / Sinartrosis (Sutura Cranii)' },
  'skeletal-sendi-amfiartrosis': { diagram: 'joints_synovial', part: 'amphiarthrosis', label: 'Sendi Kaku / Amfiartrosis (Simfisis & Diskus Intervertebralis)' },
  'skeletal-sendi-diartosis': { diagram: 'joints_synovial', part: 'diarthrosis', label: '6 Sub-jenis Sendi Diartrosis / Sinovial (Articulatio synovialis)' },
  'skeletal-sendi-diartrosis': { diagram: 'joints_synovial', part: 'diarthrosis', label: 'Sendi Gerak / Diartrosis (Sendi Sinovial)' },

  // 5) SARAF PUSAT
  'sp-cerebrum': { diagram: 'brain_cns', part: 'cerebrum', label: 'Otak Besar (Cerebrum & Cortex Cerebri)' },
  'sp-lobus-frontal': { diagram: 'brain_cns', part: 'frontal', label: 'Lobus Frontal (Lobus frontalis)' },
  'sp-lobus-parietal': { diagram: 'brain_cns', part: 'parietal', label: 'Lobus Parietal (Lobus parietalis)' },
  'sp-lobus-temporal': { diagram: 'brain_cns', part: 'temporal', label: 'Lobus Temporal (Lobus temporalis)' },
  'sp-lobus-oksipital': { diagram: 'brain_cns', part: 'occipital', label: 'Lobus Oksipital (Lobus occipitalis)' },
  'sp-cerebellum': { diagram: 'brain_cns', part: 'cerebellum', label: 'Otak Kecil (Cerebellum)' },
  'sp-hipotalamus': { diagram: 'brain_cns', part: 'hypothalamus', label: 'Hipotalamus (Hypothalamus)' },
  'sp-thalamus': { diagram: 'brain_cns', part: 'thalamus', label: 'Talamus (Thalamus)' },
  'sp-medulla-oblongata': { diagram: 'brain_cns', part: 'medulla', label: 'Medula Oblongata (Medulla oblongata)' },
  'sp-pons': { diagram: 'brain_cns', part: 'pons', label: 'Pons Varolii (Pons)' },
  'sp-mesensefalon': { diagram: 'brain_cns', part: 'midbrain', label: 'Otak Tengah (Mesencephalon)' },
  'sp-batang-otak': { diagram: 'brain_cns', part: 'brainstem', label: 'Batang Otak (Truncus encephali)' },
  'sp-meningen': { diagram: 'brain_cns', part: 'meninges', label: 'Selaput Otak Meninges (Duramater, Arachnoid, Piamater)' },
  'sp-cairan-serebrospinal': { diagram: 'brain_cns', part: 'csf', label: 'Cairan Serebrospinal (Liquor Cerebrospinalis)' },
  'sp-medulla-spinalis': { diagram: 'brain_cns', part: 'spinal_cord', label: 'Sumsum Tulang Belakang (Medulla spinalis)' },

  // 6) SARAF TEPI
  'st-neuron': { diagram: 'cell_neuron', part: 'soma', label: 'Neuron (Cellula nervosa)' },
  'st-dendrit': { diagram: 'cell_neuron', part: 'dendrites', label: 'Dendrit (Dendron)' },
  'st-akson': { diagram: 'cell_neuron', part: 'axon', label: 'Akson / Neurit (Axon)' },
  'st-selubung-mielin': { diagram: 'cell_neuron', part: 'myelin', label: 'Selubung Mielin (Myelin sheath)' },
  'st-sel-schwann': { diagram: 'cell_neuron', part: 'schwann', label: 'Sel Schwann (Cellula Schwann)' },
  'st-neurilemma': { diagram: 'cell_neuron', part: 'neurilemma', label: 'Neurilemma (Selaput Luar Mielin)' },
  'st-nodus-ranvier': { diagram: 'cell_neuron', part: 'ranvier', label: 'Nodus Ranvier (Nodus Ranvieri)' },
  'st-jenis-sel-saraf': { diagram: 'cranial_spinal_nerves', part: 'reflex_arc', label: 'Neuron Sensorik (Aferen), Intermediet & Motorik (Eferen)' },
  'st-saraf-kranial': { diagram: 'cranial_spinal_nerves', part: 'cranial_12', label: '12 Pasang Saraf Kranial (Nervi craniales I–XII)' },
  'st-saraf-spinal': { diagram: 'cranial_spinal_nerves', part: 'spinal_31', label: '31 Pasang Saraf Spinal (Nervi spinales)' },
  'st-sso': { diagram: 'autonomic_nervous', part: 'both_ans', label: 'Sistem Saraf Otonom (Systema nervosum autonomicum)' },
  'st-divisi-simpatis': { diagram: 'autonomic_nervous', part: 'sympathetic', label: 'Divisi Simpatis / Torakolumbal (Pars sympathica)' },
  'st-divisi-parasimpatis': { diagram: 'autonomic_nervous', part: 'parasympathetic', label: 'Divisi Parasimpatis / Kraniosakral (Pars parasympathica)' },

  // 7) RESPIRASI
  'resp-cavum-nasalis': { diagram: 'nose', part: 'concha', label: 'Rongga Hidung & Konka Nasalis (Cavum nasalis)' },
  'resp-faring': { diagram: 'airway_upper', part: 'pharynx', label: 'Faring: Nasofaring, Orofaring, Laringofaring (Pharynx)' },
  'resp-laring': { diagram: 'airway_upper', part: 'larynx', label: 'Laring, Epiglotis & Pita Suara (Larynx)' },
  'resp-trakea': { diagram: 'respiratory', part: 'trachea', label: 'Batang Tenggorokan / Trakea (Trachea)' },
  'resp-bronkus': { diagram: 'respiratory', part: 'bronchus_right', label: 'Bronkus Primer & Percabangan Bronkial (Bronchus)' },
  'resp-paru': { diagram: 'alveoli', part: 'alveolus', label: 'Paru-paru, Bronkiolus & Alveolus (Pulmo & Alveoli)' },
  'resp-internal': { diagram: 'cell_animal', part: 'mitochondria', label: 'Respirasi Internal / Seluler di Mitokondria (ATP)' },
  'resp-eksternal': { diagram: 'alveoli', part: 'alveolus', label: 'Respirasi Eksternal: Ventilasi, Difusi Alveolus-Kapiler & Transpor' },
  'resp-inspirasi': { diagram: 'respiratory_muscles', part: 'diaphragm_in', label: 'Mekanisme Inspirasi & Kontraksi Diafragma' },
  'resp-ekspirasi': { diagram: 'respiratory_muscles', part: 'intercostals_both', label: 'Mekanisme Ekspirasi & Relaksasi Elastis Toraks' },

  // 8) PENCERNAAN
  'penc-mulut': { diagram: 'digestive_tract', part: 'oral_cavity', label: 'Rongga Mulut (Cavum oris)' },
  'penc-lidah': { diagram: 'tongue', part: 'papillae', label: 'Lidah & Papila Pengecap (Lingua)' },
  'penc-gigi': { diagram: 'histology_tooth', part: 'enamel', label: 'Gigi & Struktur Jaringan Gigi (Dens)' },
  'penc-kelenjar-saliva': { diagram: 'digestive_tract', part: 'salivary', label: 'Kelenjar Saliva: Parotis, Submandibularis, Sublingualis (Glandula salivaria)' },
  'penc-faring': { diagram: 'airway_upper', part: 'pharynx', label: 'Faring / Tekak (Pharynx)' },
  'penc-esofagus': { diagram: 'digestive_tract', part: 'esophagus', label: 'Kerongkongan / Esofagus (Esophagus)' },
  'penc-lambung': { diagram: 'digestive_tract', part: 'stomach', label: 'Lambung: Kardia, Fundus, Korpus, Pilorus (Gaster)' },
  'penc-usus-halus': { diagram: 'digestive_tract', part: 'small_intestine', label: 'Usus Halus: Duodenum, Jejunum, Ileum (Intestinum tenue)' },
  'penc-usus-besar': { diagram: 'colon', part: 'transverse', label: 'Usus Besar: Sekum, Kolon & Haustra (Intestinum crassum)' },
  'penc-rektum': { diagram: 'colon', part: 'rectum', label: 'Rektum (Rectum)' },
  'penc-anus': { diagram: 'colon', part: 'anal_sphincter', label: 'Anus & Sfingter Anal Internal-Eksternal (Anus)' },
  'penc-hati': { diagram: 'hepatobiliary_pancreas', part: 'liver', label: 'Hati / Hepar (Hepar)' },
  'penc-kandung-empedu': { diagram: 'hepatobiliary_pancreas', part: 'gallbladder', label: 'Kandung Empedu & Saluran Empedu (Vesica fellea)' },
  'penc-pankreas': { diagram: 'hepatobiliary_pancreas', part: 'pancreas_exocrine', label: 'Pankreas Eksokrin & Duktus Pankreatikus (Pancreas)' },

  // 9) PERKEMIHAN / URINARIA
  'perk-ginjal': { diagram: 'urinary_tract', part: 'kidney', label: 'Ginjal (Ren)' },
  'perk-kapsula-renalis': { diagram: 'kidney_cross', part: 'cortex', label: 'Kapsula Renalis, Korteks & Piramida Medula Ginjal' },
  'perk-nefron': { diagram: 'nephron', part: 'all', label: 'Unit Fungsional Nefron (Nephronum)' },
  'perk-glomerulus': { diagram: 'nephron', part: 'glomerulus', label: 'Glomerulus & Kapsula Bowman (Corpusculum renale)' },
  'perk-filtrasi': { diagram: 'nephron', part: 'glomerulus', label: 'Tahap 1: Filtrasi Glomerulus' },
  'perk-reabsorpsi': { diagram: 'nephron', part: 'pct', label: 'Tahap 2: Reabsorpsi Tubulus Proksimal & Ansa Henle' },
  'perk-sekresi': { diagram: 'nephron', part: 'dct', label: 'Tahap 3: Sekresi Tubulus Distal & Duktus Kolektivus' },
  'perk-ureter': { diagram: 'urinary_tract', part: 'ureter', label: 'Ureter Kanan & Kiri (Ureter)' },
  'perk-vesika-urinaria': { diagram: 'urinary_tract', part: 'bladder', label: 'Vesika Urinaria & Otot Detrusor (Vesica urinaria)' },
  'perk-uretra': { diagram: 'urinary_tract', part: 'urethra', label: 'Uretra (Urethra)' },

  // 10) INDERA
  'ind-kornea': { diagram: 'eye', part: 'cornea', label: 'Kornea (Cornea)' },
  'ind-sklera': { diagram: 'eye', part: 'sclera', label: 'Sklera (Sclera)' },
  'ind-iris': { diagram: 'eye', part: 'iris', label: 'Iris (Iris)' },
  'ind-pupil': { diagram: 'eye', part: 'iris', label: 'Pupil (Pupilla)' },
  'ind-lensa': { diagram: 'eye', part: 'lens', label: 'Lensa Kristalina (Lens)' },
  'ind-badan-siliaris': { diagram: 'eye', part: 'iris', label: 'Badan Siliaris & Zonula (Corpus ciliare)' },
  'ind-koroid': { diagram: 'eye', part: 'choroid', label: 'Koroid (Choroidea)' },
  'ind-retina': { diagram: 'eye', part: 'retina', label: 'Retina (Retina)' },
  'ind-fovea': { diagram: 'eye', part: 'retina', label: 'Fovea Sentralis Makula Lutea (Fovea centralis)' },
  'ind-papila-optik': { diagram: 'eye', part: 'optic_nerve', label: 'Papila Optik / Bintik Buta (Discus opticus)' },
  'ind-nervus-optikus': { diagram: 'eye', part: 'optic_nerve', label: 'Saraf Optik (Nervus opticus / CN II)' },
  'ind-cavum-nasi': { diagram: 'nose', part: 'concha', label: 'Rongga Hidung (Cavum nasi)' },
  'ind-septum-nasi': { diagram: 'nose', part: 'nasal_hairs', label: 'Septum Nasi & Vestibulum (Septum nasi)' },
  'ind-konka-nasalis': { diagram: 'nose', part: 'concha', label: 'Konka Nasalis Superior, Media, Inferior (Concha nasalis)' },
  'ind-mukosa-olfaktori': { diagram: 'nose', part: 'olfactory_nerve', label: 'Mukosa & Reseptor Olfaktori (Mucosa olfactoria)' },
  'ind-bulbus-olfaktorius': { diagram: 'nose', part: 'olfactory_pathway', label: 'Bulbus Olfaktorius (Bulbus olfactorius / CN I)' },
  'ind-aurikula': { diagram: 'ear', part: 'pinna', label: 'Daun Telinga (Auricula / Pinna)' },
  'ind-meatus-akustikus': { diagram: 'ear', part: 'pinna', label: 'Meatus Akustikus Eksternus (Liang Telinga Luar)' },
  'ind-membran-timpani': { diagram: 'ear', part: 'tympanic_membrane', label: 'Membran Timpani / Gendang Telinga (Membrana tympani)' },
  'ind-tuba-eustachius': { diagram: 'ear', part: 'middle_ear', label: 'Tuba Auditiva Eustachius (Tuba auditiva)' },
  'ind-maleus': { diagram: 'ear', part: 'ossicles', label: 'Maleus / Tulang Martil (Malleus)' },
  'ind-inkus': { diagram: 'ear', part: 'ossicles', label: 'Inkus / Tulang Landasan (Incus)' },
  'ind-stapes': { diagram: 'ear', part: 'ossicles', label: 'Stapes / Tulang Sanggurdi (Stapes)' },
  'ind-vestibula': { diagram: 'ear', part: 'inner_ear', label: 'Vestibula Labirin Tulang (Vestibulum)' },
  'ind-kanalis-semisirkularis': { diagram: 'ear', part: 'inner_ear', label: 'Kanalis Semisirkularis & Ampula (Canales semicirculares)' },
  'ind-koklea': { diagram: 'cochlea', part: 'compartments', label: 'Koklea / Rumah Siput: Skala Vestibuli, Media, Timpani (Cochlea)' },
  'ind-organ-corti': { diagram: 'cochlea', part: 'organ_of_corti', label: 'Organ Corti & Sel Rambut (Organum spirale)' },
  'ind-nervus-vestibulokoklearis': { diagram: 'cochlea', part: 'hair_cells', label: 'Saraf Vestibulokoklearis (Nervus vestibulocochlearis / CN VIII)' },
  'ind-apex-linguae': { diagram: 'tongue', part: 'sweet_apex', label: 'Ujung Depan Lidah (Apex linguae)' },
  'ind-pinggir-lidah': { diagram: 'tongue', part: 'fungiform', label: 'Tepi Samping Lidah (Margo linguae)' },
  'ind-radix-linguae': { diagram: 'tongue', part: 'circumvallate', label: 'Pangkal Lidah (Radix linguae)' },
  'ind-papila-filiformis': { diagram: 'tongue', part: 'papillae', label: 'Papila Filiformis (Papillae filiformes)' },
  'ind-papila-fungiformis': { diagram: 'tongue', part: 'fungiform', label: 'Papila Fungiformis (Papillae fungiformes)' },
  'ind-papila-sirkumvalata': { diagram: 'tongue', part: 'circumvallate', label: 'Papila Sirkumvalata Bentuk V (Papillae vallatae)' },
  'ind-taste-buds': { diagram: 'tongue', part: 'papillae', label: 'Tunas Pengecap (Gemma gustatoria)' },

  // 11) ENDOKRIN
  'end-hipofisis': { diagram: 'endocrine_brain', part: 'pituitary_sella', label: 'Kelenjar Hipofisis di Sella Tursika (Glandula pituitaria)' },
  'end-hipofisis-anterior': { diagram: 'endocrine_brain', part: 'anterior_pituitary', label: 'Hipofisis Anterior / Adenohipofisis (Adenohypophysis)' },
  'end-hipofisis-posterior': { diagram: 'endocrine_brain', part: 'posterior_pituitary', label: 'Hipofisis Posterior / Neurohipofisis (Neurohypophysis)' },
  'end-tiroid': { diagram: 'thyroid', part: 'follicle_cells', label: 'Kelenjar Tiroid & Folikel Koloid (Glandula thyroidea)' },
  'end-paratiroid': { diagram: 'thyroid', part: 'parathyroid', label: '4 Kelenjar Paratiroid (Glandula parathyroidea)' },
  'end-timus': { diagram: 'thyroid', part: 'isthmus', label: 'Kelenjar Timus Mediastinum (Thymus)' },
  'end-adrenal': { diagram: 'adrenal', part: 'adrenal', label: 'Kelenjar Adrenal: Korteks & Medula (Glandula suprarenalis)' },
  'end-pankreas': { diagram: 'pancreas', part: 'islets', label: 'Pulau Langerhans Pankreas: Sel Alfa, Beta, Delta (Insulae pancreaticae)' },
  'end-ovarium': { diagram: 'repro_female', part: 'ovary', label: 'Ovarium: Sekresi Estrogen & Progesteron (Ovarium)' },
  'end-testis': { diagram: 'repro_male', part: 'testis', label: 'Testis: Sel Leydig Penghasil Testosteron (Testis)' },
  'end-hipotalamus': { diagram: 'endocrine_brain', part: 'hypothalamus', label: 'Hipotalamus & Sistem Portal Hipofisis (Hypothalamus)' },
};

// Fallback berdasarkan meshKey 3D ketika dipanggil dari Explorer 3D untuk mesh katalog
export const MESH_KEY_TO_2D_MAP = {
  heart: { diagram: 'heart_chambers_valves', part: 'myocardium', label: 'Jantung (Cor)' },
  organ_heart_isolated: { diagram: 'heart_chambers_valves', part: 'myocardium', label: 'Jantung High-Detail (Cor)' },
  heart_atrium_r: { diagram: 'heart_chambers_valves', part: 'ra', label: 'Atrium Kanan (Atrium dextrum)' },
  heart_atrium_l: { diagram: 'heart_chambers_valves', part: 'la', label: 'Atrium Kiri (Atrium sinistrum)' },
  heart_ventricle_r: { diagram: 'heart_chambers_valves', part: 'rv', label: 'Ventrikel Kanan (Ventriculus dexter)' },
  heart_ventricle_l: { diagram: 'heart_chambers_valves', part: 'lv', label: 'Ventrikel Kiri (Ventriculus sinister)' },
  valve_tricuspid: { diagram: 'heart_chambers_valves', part: 'valve_tricuspid', label: 'Katup Trikuspid (Valva tricuspidalis)' },
  valve_mitral: { diagram: 'heart_chambers_valves', part: 'valve_mitral', label: 'Katup Mitral / Bikuspid (Valva mitralis)' },
  valve_pulmonary: { diagram: 'heart_chambers_valves', part: 'valve_pulmonary', label: 'Katup Semilunar Pulmonal (Valva semilunaris pulmonalis)' },
  valve_aortic: { diagram: 'heart_chambers_valves', part: 'valve_aortic', label: 'Katup Semilunar Aorta (Valva semilunaris aortae)' },
  aorta: { diagram: 'heart_chambers_valves', part: 'aorta', label: 'Aorta (Aorta)' },
  vena_cava_superior: { diagram: 'heart_chambers_valves', part: 'vena_cava', label: 'Vena Kava Superior (Vena cava superior)' },
  vena_cava_inferior: { diagram: 'heart_chambers_valves', part: 'vena_cava', label: 'Vena Kava Inferior (Vena cava inferior)' },
  pulmonary_vessels: { diagram: 'heart_chambers_valves', part: 'pulmonary_artery', label: 'Pembuluh Pulmonalis (Vasa pulmonalia)' },
  coronary_arteries: { diagram: 'heart_chambers_valves', part: 'coronary', label: 'Arteri Koronaria (Arteriae coronariae)' },

  cell_animal: { diagram: 'cell_animal', part: 'nucleus', label: 'Sel Hewan Eukariotik (Cellula Animalis)' },
  cell_plant: { diagram: 'cell_plant', part: 'vacuole', label: 'Sel Tumbuhan Eukariotik (Cellula Plantae)' },
  cell_neuron: { diagram: 'cell_neuron', part: 'soma', label: 'Sel Saraf / Neuron (Cellula Nervosa)' },
  cell_muscle: { diagram: 'cell_muscle', part: 'myofibril', label: 'Sel Otot / Miosit (Myocytus)' },
  cell_wbc: { diagram: 'cell_wbc', part: 'neutrophil', label: 'Leukosit / Sel Darah Putih (Leukocytus)' },
  cell_dna: { diagram: 'cell_dna', part: 'base_pairs', label: 'Heliks Ganda DNA (Helix Duplex)' },

  physio_histology_tooth: { diagram: 'histology_tooth', part: 'enamel', label: 'Histologi 9 Jaringan Gigi (Dentis et Periodontii)' },
  physio_cardio_flow: { diagram: 'blood_circulation', part: 'both_circuits', label: 'Alur Sirkulasi Kardiovaskular' },
  physio_respiratory_flow: { diagram: 'respiratory', part: 'trachea', label: 'Alur Ventilasi Respirasi' },
  physio_neural_pathway: { diagram: 'brain_cns', part: 'brainstem', label: 'Jalur Konduksi Saraf Pusat' },
  physio_digestive_tract: { diagram: 'digestive_tract', part: 'stomach', label: 'Alur Saluran Pencernaan' },
  physio_renal_filtration: { diagram: 'urinary_tract', part: 'kidney', label: 'Alur Filtrasi & Ekskresi Urinaria' },

  organ_kidney_isolated: { diagram: 'kidney_cross', part: 'cortex', label: 'Ginjal Potongan Melintang (Ren)' },
  kidney_l: { diagram: 'urinary_tract', part: 'kidney', label: 'Ginjal Kiri (Ren sinister)' },
  kidney_r: { diagram: 'urinary_tract', part: 'kidney_right_lower', label: 'Ginjal Kanan (Ren dexter)' },
  ureter_l: { diagram: 'urinary_tract', part: 'ureter', label: 'Ureter Kiri (Ureter)' },
  ureter_r: { diagram: 'urinary_tract', part: 'ureter', label: 'Ureter Kanan (Ureter)' },
  bladder: { diagram: 'urinary_tract', part: 'bladder', label: 'Vesika Urinaria (Vesica urinaria)' },
  urethra: { diagram: 'urinary_tract', part: 'urethra', label: 'Uretra (Urethra)' },

  eye_l: { diagram: 'eye', part: 'cornea', label: 'Bola Mata (Bulbus oculi)' },
  eye_r: { diagram: 'eye', part: 'cornea', label: 'Bola Mata (Bulbus oculi)' },
  eye_cornea_l: { diagram: 'eye', part: 'cornea', label: 'Kornea (Cornea)' },
  eye_sclera_l: { diagram: 'eye', part: 'sclera', label: 'Sklera (Sclera)' },
  eye_iris_l: { diagram: 'eye', part: 'iris', label: 'Iris & Pupil (Iris)' },
  eye_lens_l: { diagram: 'eye', part: 'lens', label: 'Lensa Mata (Lens)' },
  eye_ciliary_body_l: { diagram: 'eye', part: 'iris', label: 'Badan Siliaris (Corpus ciliare)' },
  eye_choroid_l: { diagram: 'eye', part: 'choroid', label: 'Koroid (Choroidea)' },
  eye_retina_l: { diagram: 'eye', part: 'retina', label: 'Retina (Retina)' },
  optic_nerve_l: { diagram: 'eye', part: 'optic_nerve', label: 'Saraf Optik (Nervus opticus)' },

  nasal_concha: { diagram: 'nose', part: 'concha', label: 'Konka Nasalis (Concha nasalis)' },
  pharynx: { diagram: 'airway_upper', part: 'pharynx', label: 'Faring (Pharynx)' },
  larynx: { diagram: 'airway_upper', part: 'larynx', label: 'Laring (Larynx)' },
  trachea: { diagram: 'respiratory', part: 'trachea', label: 'Trakea (Trachea)' },
  bronchi: { diagram: 'respiratory', part: 'bronchus_right', label: 'Bronkus (Bronchus)' },
  lung_r: { diagram: 'respiratory', part: 'lung_right_lobes', label: 'Paru Kanan 3 Lobus (Pulmo dexter)' },
  lung_l: { diagram: 'respiratory', part: 'lung_left_fissure', label: 'Paru Kiri 2 Lobus (Pulmo sinister)' },
  diaphragm: { diagram: 'respiratory_muscles', part: 'diaphragm_in', label: 'Diafragma (Diaphragma)' },

  brain: { diagram: 'brain_cns', part: 'cerebrum', label: 'Otak Besar (Cerebrum)' },
  frontal_lobe: { diagram: 'brain_cns', part: 'frontal', label: 'Lobus Frontal (Lobus frontalis)' },
  parietal_lobe: { diagram: 'brain_cns', part: 'parietal', label: 'Lobus Parietal (Lobus parietalis)' },
  temporal_lobe: { diagram: 'brain_cns', part: 'temporal', label: 'Lobus Temporal (Lobus temporalis)' },
  occipital_lobe: { diagram: 'brain_cns', part: 'occipital', label: 'Lobus Oksipital (Lobus occipitalis)' },
  cerebellum: { diagram: 'brain_cns', part: 'cerebellum', label: 'Otak Kecil (Cerebellum)' },
  brainstem: { diagram: 'brain_cns', part: 'brainstem', label: 'Batang Otak (Truncus encephali)' },
  midbrain: { diagram: 'brain_cns', part: 'midbrain', label: 'Otak Tengah (Mesencephalon)' },
  pons: { diagram: 'brain_cns', part: 'pons', label: 'Pons (Pons)' },
  medulla_oblongata: { diagram: 'brain_cns', part: 'medulla', label: 'Medula Oblongata (Medulla oblongata)' },
  thalamus: { diagram: 'brain_cns', part: 'thalamus', label: 'Talamus (Thalamus)' },
  hypothalamus: { diagram: 'endocrine_brain', part: 'hypothalamus', label: 'Hipotalamus (Hypothalamus)' },
  pituitary: { diagram: 'endocrine_brain', part: 'pituitary_sella', label: 'Kelenjar Hipofisis (Glandula pituitaria)' },
  cranial_nerves: { diagram: 'cranial_spinal_nerves', part: 'cranial_12', label: '12 Saraf Kranial (Nervi craniales)' },
  spinal_cord: { diagram: 'brain_cns', part: 'spinal_cord', label: 'Medula Spinalis (Medulla spinalis)' },

  tongue: { diagram: 'tongue', part: 'papillae', label: 'Lidah (Lingua)' },
  teeth: { diagram: 'histology_tooth', part: 'enamel', label: 'Gigi (Dentes)' },
  salivary_glands: { diagram: 'digestive_tract', part: 'salivary', label: 'Kelenjar Saliva (Glandulae salivariae)' },
  esophagus: { diagram: 'digestive_tract', part: 'esophagus', label: 'Esofagus (Esophagus)' },
  stomach: { diagram: 'digestive_tract', part: 'stomach', label: 'Lambung (Gaster)' },
  small_intestine: { diagram: 'digestive_tract', part: 'small_intestine', label: 'Usus Halus (Intestinum tenue)' },
  colon: { diagram: 'colon', part: 'transverse', label: 'Usus Besar / Kolon (Colon)' },
  appendix: { diagram: 'colon', part: 'appendix', label: 'Apendiks Vermiformis (Appendix vermiformis)' },
  rectum: { diagram: 'colon', part: 'rectum', label: 'Rektum (Rectum)' },
  anal_sphincter: { diagram: 'colon', part: 'anal_sphincter', label: 'Sfingter Anal (Sphincter ani)' },
  liver: { diagram: 'hepatobiliary_pancreas', part: 'liver', label: 'Hati (Hepar)' },
  gallbladder: { diagram: 'hepatobiliary_pancreas', part: 'gallbladder', label: 'Kandung Empedu (Vesica fellea)' },
  pancreas: { diagram: 'pancreas', part: 'islets', label: 'Pankreas (Pancreas)' },

  adrenal_l: { diagram: 'adrenal', part: 'adrenal', label: 'Kelenjar Adrenal Kiri (Glandula suprarenalis)' },
  adrenal_r: { diagram: 'adrenal', part: 'adrenal', label: 'Kelenjar Adrenal Kanan (Glandula suprarenalis)' },
  thymus: { diagram: 'thyroid', part: 'isthmus', label: 'Kelenjar Timus (Thymus)' },
  uterus: { diagram: 'repro_female', part: 'uterus', label: 'Uterus / Rahim (Uterus)' },
  fallopian_tubes: { diagram: 'repro_female', part: 'fallopian', label: 'Tuba Fallopii (Tuba uterina)' },
  ovary_l: { diagram: 'repro_female', part: 'ovary', label: 'Ovarium Kiri (Ovarium)' },
  ovary_r: { diagram: 'repro_female', part: 'ovary', label: 'Ovarium Kanan (Ovarium)' },
  vagina: { diagram: 'repro_female', part: 'vagina', label: 'Vagina (Vagina)' },
  prostate: { diagram: 'repro_male', part: 'prostate', label: 'Kelenjar Prostat (Prostata)' },
  testis: { diagram: 'repro_male', part: 'testis', label: 'Testis (Testis)' },
  skin: { diagram: 'skin', part: 'epidermis', label: 'Kulit: Epidermis, Dermis, Hipodermis (Cutis)' },

  // Skeletal 3D MeshKeys -> 2D Diagram Parts
  skull: { diagram: 'skeleton_axial_appendicular', part: 'skull', label: 'Tengkorak (Cranium)' },
  mandible: { diagram: 'skeleton_axial_appendicular', part: 'mandible', label: 'Tulang Rahang Bawah (Mandibula)' },
  vertebral_column: { diagram: 'skeleton_axial_appendicular', part: 'vertebrae', label: 'Kolumna Vertebralis (33 Ruas)' },
  spine_cervical: { diagram: 'skeleton_axial_appendicular', part: 'cervical', label: 'Vertebra Servikalis (C1–C7)' },
  spine_thoracic: { diagram: 'skeleton_axial_appendicular', part: 'thoracic', label: 'Vertebra Torakalis (T1–T12)' },
  spine_lumbar: { diagram: 'skeleton_axial_appendicular', part: 'lumbar', label: 'Vertebra Lumbalis (L1–L5) & Sakrum' },
  intervertebral_discs: { diagram: 'joints_synovial', part: 'amphiarthrosis', label: 'Diskus Intervertebralis (Nucleus Pulposus & Annulus Fibrosus)' },
  sternum: { diagram: 'skeleton_axial_appendicular', part: 'sternum', label: 'Tulang Dada (Sternum)' },
  ribs_l: { diagram: 'skeleton_axial_appendicular', part: 'ribcage', label: '12 Pasang Tulang Rusuk (Costae)' },
  ribs_r: { diagram: 'skeleton_axial_appendicular', part: 'ribcage', label: '12 Pasang Tulang Rusuk (Costae)' },
  clavicle_l: { diagram: 'skeleton_axial_appendicular', part: 'clavicle', label: 'Tulang Selangka (Clavicula)' },
  clavicle_r: { diagram: 'skeleton_axial_appendicular', part: 'clavicle', label: 'Tulang Selangka (Clavicula)' },
  scapula_l: { diagram: 'skeleton_axial_appendicular', part: 'shoulder_girdle', label: 'Tulang Belikat (Scapula)' },
  scapula_r: { diagram: 'skeleton_axial_appendicular', part: 'shoulder_girdle', label: 'Tulang Belikat (Scapula)' },
  humerus_l: { diagram: 'skeleton_axial_appendicular', part: 'humerus', label: 'Tulang Lengan Atas (Humerus)' },
  humerus_r: { diagram: 'skeleton_axial_appendicular', part: 'humerus', label: 'Tulang Lengan Atas (Humerus)' },
  forearm_l: { diagram: 'skeleton_axial_appendicular', part: 'forearm', label: 'Tulang Lengan Bawah (Radius & Ulna)' },
  forearm_r: { diagram: 'skeleton_axial_appendicular', part: 'forearm', label: 'Tulang Lengan Bawah (Radius & Ulna)' },
  hand_l: { diagram: 'skeleton_axial_appendicular', part: 'hand', label: 'Tulang Tangan: Karpal, Metakarpal, Falang (Ossa Manus)' },
  hand_r: { diagram: 'skeleton_axial_appendicular', part: 'hand', label: 'Tulang Tangan: Karpal, Metakarpal, Falang (Ossa Manus)' },
  pelvis: { diagram: 'skeleton_axial_appendicular', part: 'pelvis', label: 'Gelang Panggul / Pelvis (Os Coxae)' },
  femur_l: { diagram: 'skeleton_axial_appendicular', part: 'femur', label: 'Tulang Paha (Femur)' },
  femur_r: { diagram: 'skeleton_axial_appendicular', part: 'femur', label: 'Tulang Paha (Femur)' },
  patella_l: { diagram: 'skeleton_axial_appendicular', part: 'patella', label: 'Tulang Tempurung Lutut (Patella)' },
  patella_r: { diagram: 'skeleton_axial_appendicular', part: 'patella', label: 'Tulang Tempurung Lutut (Patella)' },
  lower_leg_l: { diagram: 'skeleton_axial_appendicular', part: 'lower_leg', label: 'Tulang Tungkai Bawah (Tibia & Fibula)' },
  lower_leg_r: { diagram: 'skeleton_axial_appendicular', part: 'lower_leg', label: 'Tulang Tungkai Bawah (Tibia & Fibula)' },
  foot_l: { diagram: 'skeleton_axial_appendicular', part: 'foot', label: 'Tulang Kaki: Tarsal, Metatarsal, Falang (Ossa Pedis)' },
  foot_r: { diagram: 'skeleton_axial_appendicular', part: 'foot', label: 'Tulang Kaki: Tarsal, Metatarsal, Falang (Ossa Pedis)' },
};

/**
 * Resolusi diagram 2D SVG untuk struktur modul IBD atau meshKey 3D apa pun.
 */
export function resolveStructure2DDiagram(structureOrKey) {
  if (!structureOrKey) return null;
  if (typeof structureOrKey === 'string') {
    if (STRUCTURE_TO_2D_MAP[structureOrKey]) return STRUCTURE_TO_2D_MAP[structureOrKey];
    if (MESH_KEY_TO_2D_MAP[structureOrKey]) return MESH_KEY_TO_2D_MAP[structureOrKey];
    if (structureOrKey.includes('__')) {
      const parent = structureOrKey.split('__')[0];
      if (MESH_KEY_TO_2D_MAP[parent]) return MESH_KEY_TO_2D_MAP[parent];
    }
    return null;
  }

  const st = structureOrKey;
  if (st.id && STRUCTURE_TO_2D_MAP[st.id]) {
    return STRUCTURE_TO_2D_MAP[st.id];
  }
  if (st.meshKey && MESH_KEY_TO_2D_MAP[st.meshKey]) {
    return MESH_KEY_TO_2D_MAP[st.meshKey];
  }
  if (st.systemSlug === 'skeletal') {
    return { diagram: 'skeleton_axial_appendicular', part: 'axial', label: st.nameId || 'Sistem Rangka' };
  }
  if (st.systemSlug === 'kardiovaskular') {
    return { diagram: 'heart_chambers_valves', part: 'myocardium', label: st.nameId || 'Sistem Kardiovaskular' };
  }
  if (st.systemSlug === 'saraf-pusat') {
    return { diagram: 'brain_cns', part: 'cerebrum', label: st.nameId || 'Sistem Saraf Pusat' };
  }
  if (st.systemSlug === 'saraf-tepi') {
    return { diagram: 'cranial_spinal_nerves', part: 'cranial_12', label: st.nameId || 'Sistem Saraf Tepi' };
  }
  return null;
}
