// src/data/anatomy-lab/registry.js
// Daftar terstruktur 11 modul/sistem tubuh (9 sistem kisi-kisi ujian praktikum IBD + Biologi Sel & Fisiologi Dinamis).
// Urutan kurikulum (`LEARNING_TRACKS` & `LEARNING_ORDER`) disusun secara pedagogis dari level mikroskopis (Sel & Jaringan)
// menuju sistem penopang & kendali (Rangka, Saraf, Indera), kardiorespirasi (Jantung & Paru), hingga metabolisme-ekskresi-hormon.

import { SKELETAL } from './systems/skeletal';
import { SARAF_PUSAT } from './systems/saraf-pusat';
import { SARAF_TEPI } from './systems/saraf-tepi';
import { RESPIRASI } from './systems/respirasi';
import { PENCERNAAN } from './systems/pencernaan';
import { KARDIOVASKULAR } from './systems/kardiovaskular';
import { PERKEMIHAN } from './systems/perkemihan';
import { INDERA } from './systems/indera';
import { ENDOKRIN } from './systems/endokrin';
import { FISIOLOGI_DINAMIS } from './systems/fisiologi-dinamis';
import { BIOLOGI_SEL } from './systems/biologi-sel';
import { CATALOG_BY_KEY } from '../../lib/anatomy3d/catalog';

function attachAssetMeta(systemData) {
  if (!systemData || !Array.isArray(systemData.structures)) return systemData;
  return {
    ...systemData,
    structures: systemData.structures.map((st) => {
      const cat = st.meshKey ? CATALOG_BY_KEY[st.meshKey] : null;
      return {
        ...st,
        location: st.location || st.region || '',
        relatedStructures: st.relatedStructures || st.relations || [],
        learningLevel: st.learningLevel || 'intermediate',
        assetPath: st.assetPath || cat?.assetPath || null,
        sizeBytes: st.sizeBytes || cat?.sizeBytes || 0,
      };
    }),
  };
}

export const LEARNING_TRACKS = [
  {
    id: 'fondasi-sel',
    stepBadge: 'Tahap 1',
    title: 'Fondasi Biologi Sel, Molekuler & Histologi',
    subtitle: 'Mulai dari unit terkecil kehidupan: struktur organel sel eukariotik, heliks DNA, histologi jaringan, dan alur fisiologi.',
    slugs: ['biologi-sel', 'fisiologi-dinamis'],
  },
  {
    id: 'gerak-saraf-indera',
    stepBadge: 'Tahap 2',
    title: 'Sistem Penopang Gerak, Kendali Saraf & Indera',
    subtitle: 'Pelajari 206 tulang pertulangan & persendian, pusat kendali otak-medula spinalis, saraf kranial/otonom, dan panca indera.',
    slugs: ['skeletal', 'saraf-pusat', 'saraf-tepi', 'indera'],
  },
  {
    id: 'kardiorespirasi',
    stepBadge: 'Tahap 3',
    title: 'Sirkulasi Darah & Oksigenasi Kardiorespirasi',
    subtitle: 'Kuasai ruang serta katup jantung, sistem konduksi listrik jantung, peredaran darah, dan pertukaran gas alveolus paru.',
    slugs: ['kardiovaskular', 'respirasi'],
  },
  {
    id: 'metabolisme-ekskresi-endokrin',
    stepBadge: 'Tahap 4',
    title: 'Pencernaan, Filtrasi Ginjal & Regulasi Hormon',
    subtitle: 'Tuntaskan saluran cerna & hepatobilier, filtrasi nefron traktus urinarius, serta aksis kelenjar endokrin penghasil hormon.',
    slugs: ['pencernaan', 'perkemihan', 'endokrin'],
  },
];

export const SYSTEMS = [
  {
    slug: 'biologi-sel',
    stepOrder: 1,
    trackId: 'fondasi-sel',
    trackBadge: 'Tahap 1 · Fondasi Sel',
    name: 'Biologi Sel & Molekuler',
    icon: '🧬',
    hasPhysiology: true,
    status: 'available',
    summary: 'Sel hewan, sel tumbuhan, neuron, miosit sarkomer, leukosit, dan heliks ganda DNA.',
    data: attachAssetMeta(BIOLOGI_SEL),
    sourceFiles: ['3dcell Eukaryotic Cell Models (MIT)', 'LearningCell DNA Model'],
    readerBabId: null,
  },
  {
    slug: 'fisiologi-dinamis',
    stepOrder: 2,
    trackId: 'fondasi-sel',
    trackBadge: 'Tahap 1 · Fondasi Sel',
    name: 'Fisiologi Dinamis & Histologi',
    icon: '⚡',
    hasPhysiology: true,
    status: 'available',
    summary: 'Histologi 9 lapisan gigi & periodonsium serta simulasi alur fisiologi 5 sistem organ.',
    data: attachAssetMeta(FISIOLOGI_DINAMIS),
    sourceFiles: ['Oralis Physiology & Histology 3D (MIT)', 'BodyParts3D (CC BY 4.0)'],
    readerBabId: null,
  },
  {
    slug: 'skeletal',
    stepOrder: 3,
    trackId: 'gerak-saraf-indera',
    trackBadge: 'Tahap 2 · Gerak & Saraf',
    name: 'Skeletal / Pertulangan & Sendi',
    icon: '🦴',
    hasPhysiology: false,
    status: 'available',
    summary: 'Histologi osteon, rangka aksial (tengkorak, 33 vertebra, dada), apendikular atas-bawah, & sendi.',
    data: attachAssetMeta(SKELETAL),
    sourceFiles: ['MODUL DAN LKP PRAKTIKUM SISTEM RANGKA.pdf'],
    readerBabId: 'p-rangka',
  },
  {
    slug: 'saraf-pusat',
    stepOrder: 4,
    trackId: 'gerak-saraf-indera',
    trackBadge: 'Tahap 2 · Gerak & Saraf',
    name: 'Sistem Saraf Pusat (SSP)',
    icon: '🧠',
    hasPhysiology: true,
    status: 'available',
    summary: '4 lobus serebrum, talamus, hipotalamus, batang otak, serebelum, meninges, LCS, & medula spinalis.',
    data: attachAssetMeta(SARAF_PUSAT),
    sourceFiles: ['MODUL & LKP SISTEM SARAF.pdf'],
    readerBabId: 'p-saraf',
  },
  {
    slug: 'saraf-tepi',
    stepOrder: 5,
    trackId: 'gerak-saraf-indera',
    trackBadge: 'Tahap 2 · Gerak & Saraf',
    name: 'Sistem Saraf Tepi & Otonom',
    icon: '🪢',
    hasPhysiology: true,
    status: 'available',
    summary: 'Struktur neuron, 12 pasang saraf kranial (CN I–XII), 31 saraf spinal, simpatis & parasimpatis.',
    data: attachAssetMeta(SARAF_TEPI),
    sourceFiles: ['MODUL & LKP SISTEM SARAF.pdf'],
    readerBabId: 'p-saraf',
  },
  {
    slug: 'indera',
    stepOrder: 6,
    trackId: 'gerak-saraf-indera',
    trackBadge: 'Tahap 2 · Gerak & Saraf',
    name: 'Sistem Penginderaan (Panca Indera)',
    icon: '👁️',
    hasPhysiology: false,
    status: 'available',
    summary: 'Anatomi lapisan bola mata & retina, telinga-osikula-koklea, rongga hidung olfaktori, & papila lidah.',
    data: attachAssetMeta(INDERA),
    sourceFiles: ['Salinan MODUL_DAN_LKP_SISTEM_PEGINDERAAN_revisi.docx'],
    readerBabId: 'p-penginderaan',
  },
  {
    slug: 'kardiovaskular',
    stepOrder: 7,
    trackId: 'kardiorespirasi',
    trackBadge: 'Tahap 3 · Kardiorespirasi',
    name: 'Kardiovaskular / Jantung & Pembuluh',
    icon: '❤️',
    hasPhysiology: true,
    status: 'available',
    summary: '4 ruang & 4 katup jantung, sistem konduksi SA-AV-Purkinje, sirkulasi pulmonal-sistemik, arteri-vena.',
    data: attachAssetMeta(KARDIOVASKULAR),
    sourceFiles: ['MODUL DAN LKP KARDIOVASKULAR.pdf'],
    readerBabId: 'p-kardiovaskular',
  },
  {
    slug: 'respirasi',
    stepOrder: 8,
    trackId: 'kardiorespirasi',
    trackBadge: 'Tahap 3 · Kardiorespirasi',
    name: 'Respirasi / Pernapasan',
    icon: '🫁',
    hasPhysiology: true,
    status: 'available',
    summary: 'Cavum nasalis, faring, laring, trakea, bronkus, paru-alveolus, serta mekanisme inspirasi & ekspirasi.',
    data: attachAssetMeta(RESPIRASI),
    sourceFiles: ['MODUL LKP_Respirasi.docx'],
    readerBabId: 'p-respirasi',
  },
  {
    slug: 'pencernaan',
    stepOrder: 9,
    trackId: 'metabolisme-ekskresi-endokrin',
    trackBadge: 'Tahap 4 · Metabolisme & Hormon',
    name: 'Sistem Pencernaan & Hepatobilier',
    icon: '🍽️',
    hasPhysiology: false,
    status: 'available',
    summary: 'Rongga mulut, kelenjar saliva, esofagus, lambung, usus halus, kolon, hati, kandung empedu & pankreas.',
    data: attachAssetMeta(PENCERNAAN),
    sourceFiles: ['MODUL DAN LEMBAR KERJA PRAKTIKUM PENCERNAAN.pdf'],
    readerBabId: 'p-pencernaan',
  },
  {
    slug: 'perkemihan',
    stepOrder: 10,
    trackId: 'metabolisme-ekskresi-endokrin',
    trackBadge: 'Tahap 4 · Metabolisme & Hormon',
    name: 'Perkemihan / Traktus Urinarius',
    icon: '🫘',
    hasPhysiology: true,
    status: 'available',
    summary: 'Korteks-medula ginjal, nefron & glomerulus, tahapan filtrasi-reabsorpsi-sekresi, ureter, kandung kemih.',
    data: attachAssetMeta(PERKEMIHAN),
    sourceFiles: ['MODUL PERKEMIHAN.pdf'],
    readerBabId: 'p-perkemihan',
  },
  {
    slug: 'endokrin',
    stepOrder: 11,
    trackId: 'metabolisme-ekskresi-endokrin',
    trackBadge: 'Tahap 4 · Metabolisme & Hormon',
    name: 'Sistem Endokrin & Kelenjar Hormon',
    icon: '🧪',
    hasPhysiology: true,
    status: 'available',
    summary: 'Aksis hipotalamus-hipofisis, tiroid & paratiroid, timus, korteks-medula adrenal, pulau Langerhans, gonad.',
    data: attachAssetMeta(ENDOKRIN),
    sourceFiles: ['MODUL DAN LAPORAN KERJA PRAKTIKUM SISTEM ENDOKRINE.pdf'],
    readerBabId: 'p-endokrin',
  },
];

export const getSystem = (slug) => SYSTEMS.find((s) => s.slug === slug) || null;

/** Urutan belajar bertahap 4 Tahap Kurikulum (11 sistem terurut dari Sel -> Gerak/Saraf -> Kardiorespirasi -> Metabolisme/Endokrin). */
export const LEARNING_ORDER = SYSTEMS.map((s) => s.slug);

/** Semua struktur dari sistem yang sudah `available`, digabung jadi satu array untuk Dictionary/Flashcard/Exam. */
export const getAllStructures = () =>
  SYSTEMS.filter((s) => s.status === 'available' && s.data)
    .flatMap((s) => s.data.structures.map((st) => ({ ...st, systemSlug: s.slug, systemName: s.name })));

export const availableSystemCount = () => SYSTEMS.filter((s) => s.status === 'available').length;
