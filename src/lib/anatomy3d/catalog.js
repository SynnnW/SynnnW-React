// src/lib/anatomy3d/catalog.js
// Katalog asli dari open-anatomy-3d (packages/open-anatomy-3d/catalog.json), 147 struktur,
// diperkaya dengan manifest aset per-organ (public/anatomy-lab/organs/{system}/{meshKey}.glb)
// dari human-atlas (CC BY 4.0), Oralis (fisiologi-dinamis), 3dcell/learningcell (biologi-sel),
// dan human-organ3d (organ-terpisah).
import catalogRaw from '../../data/anatomy-lab/openAnatomyCatalog.json';
import organManifest from '../../data/anatomy-lab/organAssetsManifest.json';

const manifestOrgans = organManifest?.organs || {};
const baseKeys = new Set(catalogRaw.map((c) => c.key));

const enrichedBase = catalogRaw.map((entry) => {
  const m = manifestOrgans[entry.key];
  if (!m) return { ...entry, assetPath: null, sizeBytes: 0 };
  return {
    ...entry,
    assetPath: m.assetPath,
    sizeBytes: m.sizeBytes || 0,
    systemFolder: m.systemFolder,
    sourceRepo: m.sourceRepo,
    preserveMaterials: Boolean(m.preserveMaterials),
  };
});

const extraEntries = Object.values(manifestOrgans)
  .filter((m) => !baseKeys.has(m.key))
  .map((m) => ({
    key: m.key,
    label: m.label,
    system: m.system || 'organs',
    systemFolder: m.systemFolder,
    category: m.category || 'Organ',
    color: m.color || '#cbd5e1',
    sex: m.sex || 'both',
    assetPath: m.assetPath,
    sizeBytes: m.sizeBytes || 0,
    preserveMaterials: Boolean(m.preserveMaterials),
    sourceRepo: m.sourceRepo,
    isExtendedAsset: true,
  }));

export const OPEN_ANATOMY_CATALOG = [...enrichedBase, ...extraEntries];

export const CATALOG_BY_KEY = Object.fromEntries(OPEN_ANATOMY_CATALOG.map((c) => [c.key, c]));

export const CATALOG_SYSTEMS = [...new Set( catalogRaw.map((c) => c.system) )];

export function catalogEntry(key) {
  return CATALOG_BY_KEY[key] || null;
}

export function formatBytes(bytes = 0) {
  if (!bytes || bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(2)} MB`;
}

/**
 * Menghitung estimasi ukuran unduhan untuk daftar meshKey (mis. untuk bar "Download All Assets"
 * pada mode gabungan beberapa organ atau latsol sistem penuh).
 */
export function estimateDownloadSize(meshKeys = []) {
  const uniqueKeys = [...new Set((meshKeys || []).filter(Boolean))];
  const items = [];
  const missingKeys = [];
  let totalBytes = 0;

  for (const key of uniqueKeys) {
    const entry = CATALOG_BY_KEY[key];
    if (entry && entry.assetPath) {
      const sizeBytes = entry.sizeBytes || 0;
      totalBytes += sizeBytes;
      items.push({
        key: entry.key,
        label: entry.label,
        assetPath: entry.assetPath,
        sizeBytes,
        formattedSize: formatBytes(sizeBytes),
      });
    } else {
      missingKeys.push(key);
    }
  }

  return {
    count: items.length,
    totalBytes,
    formattedSize: formatBytes(totalBytes),
    items,
    missingKeys,
  };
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

