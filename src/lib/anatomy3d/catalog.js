// src/lib/anatomy3d/catalog.js
// Katalog asli dari open-anatomy-3d (packages/open-anatomy-3d/catalog.json), 147 struktur.
// JANGAN edit nilai di openAnatomyCatalog.json secara manual — itu salinan verbatim dari sumber,
// supaya meshKey yang dipetakan di data anatomi lain selalu bisa diverifikasi balik ke sini.
import catalogRaw from '../../data/anatomy-lab/openAnatomyCatalog.json';

export const OPEN_ANATOMY_CATALOG = catalogRaw;

export const CATALOG_BY_KEY = Object.fromEntries(catalogRaw.map((c) => [c.key, c]));

export const CATALOG_SYSTEMS = [...new Set(catalogRaw.map((c) => c.system))];

export function catalogEntry(key) {
  return CATALOG_BY_KEY[key] || null;
}

/** Label layer yang ditampilkan ke pengguna (Bahasa Indonesia), dipetakan dari system asli katalog. */
export const LAYER_LABELS = {
  skin: 'Kulit',
  skeleton: 'Rangka',
  muscles: 'Otot',
  organs: 'Organ',
  vessels: 'Pembuluh Darah',
  nerves: 'Saraf',
  joints: 'Sendi',
};
