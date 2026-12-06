// src/data/anatomy-lab/registry.js
// Daftar TETAP 9 sistem tubuh sesuai kisi-kisi ujian praktikum IBD (lihat MASTER PROMPT bagian 4).
// `status: 'available'` = datanya sudah diekstrak & diverifikasi dari modul asli (lihat file systems/<slug>.js).
// `status: 'pending'`   = halaman sudah ada tapi datanya BELUM diisi (untuk fitur kamus/flashcard/latihan/ujian) —
// jangan mengarang isinya di sini.
// Urutan `learningOrder` mengikuti bagian 9 MASTER PROMPT (mulai dari yang paling familiar: Skeletal & Saraf Pusat).
//
// CATATAN PENTING: project ini SUDAH punya reader materi praktikum lengkap untuk 11 sistem (termasuk 9 sistem
// kisi-kisi di atas + Otot + Reproduksi) di /quiziz/ibd/praktikum/:babId (lihat src/data/quiziz/ibd/materi/
// manifest-praktikum.js). Itu teks modul versi utuh/naratif. Anatomy Lab di sini TIDAK menggantikannya —
// `readerBabId` di bawah dipakai untuk menautkan ke bacaan lengkapnya. Data terstruktur per-struktur
// (untuk dictionary/flashcard/identification/exam) tetap perlu diekstrak terpisah karena bentuknya beda
// (fakta atomik per struktur, bukan paragraf naratif) — itulah `data: SKELETAL` dkk di bawah.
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

export const SYSTEMS = [
  { slug: 'skeletal', name: 'Skeletal / Rangka', icon: '🦴', hasPhysiology: false, status: 'available', data: attachAssetMeta(SKELETAL),
    sourceFiles: ['MODUL DAN LKP PRAKTIKUM SISTEM RANGKA.pdf'], readerBabId: 'p-rangka' },
  { slug: 'saraf-pusat', name: 'Sistem Saraf Pusat', icon: '🧠', hasPhysiology: true, status: 'available', data: attachAssetMeta(SARAF_PUSAT),
    sourceFiles: ['MODUL & LKP SISTEM SARAF.pdf'], readerBabId: 'p-saraf' },
  { slug: 'respirasi', name: 'Respirasi / Pernapasan', icon: '🫁', hasPhysiology: true, status: 'available', data: attachAssetMeta(RESPIRASI),
    sourceFiles: ['MODUL LKP_Respirasi.docx'], readerBabId: 'p-respirasi' },
  { slug: 'pencernaan', name: 'Pencernaan', icon: '🍽️', hasPhysiology: false, status: 'available', data: attachAssetMeta(PENCERNAAN),
    sourceFiles: ['MODUL DAN LEMBAR KERJA PRAKTIKUM PENCERNAAN.pdf'], readerBabId: 'p-pencernaan' },
  { slug: 'kardiovaskular', name: 'Kardiovaskular / Jantung', icon: '❤️', hasPhysiology: true, status: 'available', data: attachAssetMeta(KARDIOVASKULAR),
    sourceFiles: ['MODUL DAN LKP KARDIOVASKULAR.pdf'], readerBabId: 'p-kardiovaskular' },
  { slug: 'perkemihan', name: 'Perkemihan / Urinaria', icon: '🫘', hasPhysiology: true, status: 'available', data: attachAssetMeta(PERKEMIHAN),
    sourceFiles: ['MODUL PERKEMIHAN.pdf'], readerBabId: 'p-perkemihan' },
  { slug: 'indera', name: 'Sistem Indera', icon: '👁️', hasPhysiology: false, status: 'available', data: attachAssetMeta(INDERA),
    sourceFiles: ['Salinan MODUL_DAN_LKP_SISTEM_PEGINDERAAN_revisi.docx'], readerBabId: 'p-penginderaan' },
  { slug: 'endokrin', name: 'Endokrin', icon: '🧪', hasPhysiology: true, status: 'available', data: attachAssetMeta(ENDOKRIN),
    sourceFiles: ['MODUL DAN LAPORAN KERJA PRAKTIKUM SISTEM ENDOKRINE.pdf'], readerBabId: 'p-endokrin' },
  { slug: 'saraf-tepi', name: 'Sistem Saraf Tepi', icon: '🪢', hasPhysiology: true, status: 'available', data: attachAssetMeta(SARAF_TEPI),
    sourceFiles: ['MODUL & LKP SISTEM SARAF.pdf'], readerBabId: 'p-saraf' },
  { slug: 'fisiologi-dinamis', name: 'Fisiologi Dinamis & Histologi', icon: '⚡', hasPhysiology: true, status: 'available', data: attachAssetMeta(FISIOLOGI_DINAMIS),
    sourceFiles: ['Oralis Physiology & Histology 3D (MIT)', 'BodyParts3D (CC BY 4.0)'], readerBabId: null },
  { slug: 'biologi-sel', name: 'Biologi Sel & Molekuler', icon: '🧬', hasPhysiology: true, status: 'available', data: attachAssetMeta(BIOLOGI_SEL),
    sourceFiles: ['3dcell Eukaryotic Cell Models (MIT)', 'LearningCell DNA Model'], readerBabId: null },
];

export const getSystem = (slug) => SYSTEMS.find((s) => s.slug === slug) || null;

/** Urutan belajar bertahap (bagian 9 MASTER PROMPT + 2 sistem ekspansi 3D); semua sistem tetap bisa diakses manual. */
export const LEARNING_ORDER = [
  'skeletal', 'saraf-pusat', 'respirasi', 'pencernaan', 'kardiovaskular',
  'perkemihan', 'indera', 'endokrin', 'saraf-tepi', 'fisiologi-dinamis', 'biologi-sel',
];

/** Semua struktur dari sistem yang sudah `available`, digabung jadi satu array untuk Dictionary/Flashcard/Exam. */
export const getAllStructures = () =>
  SYSTEMS.filter((s) => s.status === 'available' && s.data)
    .flatMap((s) => s.data.structures.map((st) => ({ ...st, systemSlug: s.slug, systemName: s.name })));

export const availableSystemCount = () => SYSTEMS.filter((s) => s.status === 'available').length;

