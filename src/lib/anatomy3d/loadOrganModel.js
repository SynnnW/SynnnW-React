// src/lib/anatomy3d/loadOrganModel.js
// Loader GLB per-bagian/organ spesifik dengan cache in-memory per-meshKey.
// Menggunakan pola validasi magic-byte fetchValidGlbBuffer yang sama dengan loadAnatomyModel.js
// supaya kegagalan jaringan atau fallback SPA index.html tertangkap dengan pesan yang jelas.

import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { CATALOG_BY_KEY, estimateDownloadSize, formatBytes } from './catalog.js';

const organCache = new Map();

const GLB_MAGIC = 0x46546c67; // 'glTF' dalam little-endian

async function fetchValidGlbBuffer(url) {
  const res = await fetch(url, { cache: 'force-cache' });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} saat memuat ${url}`);
  }
  const contentType = (res.headers.get('content-type') || '').toLowerCase();
  if (contentType.includes('text/html')) {
    throw new Error(`File model 3D tidak ditemukan di server (${url} mengembalikan HTML, bukan .glb)`);
  }
  const buffer = await res.arrayBuffer();
  if (buffer.byteLength < 20) {
    throw new Error(`File model 3D kosong atau rusak (${url}, ${buffer.byteLength} byte)`);
  }
  const magic = new DataView(buffer, 0, 4).getUint32(0, true);
  if (magic !== GLB_MAGIC) {
    throw new Error(`File di ${url} bukan binary glTF (.glb) yang valid`);
  }
  return buffer;
}

function parseGlbBuffer(buffer, url) {
  return new Promise((resolve, reject) => {
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    loader.parse(
      buffer,
      url.slice(0, url.lastIndexOf('/') + 1),
      (gltf) => resolve(gltf),
      (err) => reject(err instanceof Error ? err : new Error(String(err?.message || err)))
    );
  });
}

/**
 * Memuat 1 file model organ spesifik berdasarkan `meshKey` (atau `assetPath` langsung).
 * Hasil di-cache per-meshKey supaya pindah kembali ke organ yang sama langsung instan.
 */
export function loadOrganModel(meshKey, options = {}) {
  const entry = CATALOG_BY_KEY[meshKey];
  const url = options.assetPath || entry?.assetPath;

  if (!url) {
    return Promise.reject(
      new Error(`Mesh "${meshKey}" belum memiliki file assetPath 3D terpisah di katalog.`)
    );
  }

  if (organCache.has(meshKey)) {
    return organCache.get(meshKey);
  }

  const promise = (async () => {
    try {
      const buffer = await fetchValidGlbBuffer(url);
      const gltf = await parseGlbBuffer(buffer, url);
      return {
        meshKey,
        url,
        scene: gltf.scene,
        animations: gltf.animations || [],
        entry: entry || null,
        sizeBytes: buffer.byteLength,
      };
    } catch (err) {
      organCache.delete(meshKey);
      throw err;
    }
  })();

  organCache.set(meshKey, promise);
  return promise;
}

/**
 * Memuat beberapa file organ sekaligus (mis. mode sistem penuh atau gabungan beberapa organ),
 * sambil melaporkan progres unduhan ke callback `onProgress({ loadedCount, totalCount, loadedBytes, totalBytes, currentKey })`.
 */
export async function loadOrganModels(meshKeys = [], { onProgress } = {}) {
  const uniqueKeys = [...new Set((meshKeys || []).filter((k) => k && CATALOG_BY_KEY[k]?.assetPath))];
  const estimate = estimateDownloadSize(uniqueKeys);
  const totalCount = uniqueKeys.length;
  const totalBytes = estimate.totalBytes;

  let loadedCount = 0;
  let loadedBytes = 0;
  const results = [];

  if (onProgress) {
    onProgress({
      loadedCount: 0,
      totalCount,
      loadedBytes: 0,
      totalBytes,
      formattedLoaded: formatBytes(0),
      formattedTotal: formatBytes(totalBytes),
      percent: totalCount === 0 ? 100 : 0,
      currentKey: null,
    });
  }

  for (const key of uniqueKeys) {
    const itemResult = await loadOrganModel(key);
    loadedCount += 1;
    const itemEstBytes = CATALOG_BY_KEY[key]?.sizeBytes || itemResult.sizeBytes || 0;
    loadedBytes += itemEstBytes;
    results.push(itemResult);

    if (onProgress) {
      const percent = totalBytes > 0
        ? Math.min(100, Math.round((loadedBytes / totalBytes) * 100))
        : Math.round((loadedCount / Math.max(1, totalCount)) * 100);
      onProgress({
        loadedCount,
        totalCount,
        loadedBytes,
        totalBytes,
        formattedLoaded: formatBytes(loadedBytes),
        formattedTotal: formatBytes(totalBytes),
        percent,
        currentKey: key,
      });
    }
  }

  return results;
}

export function isOrganCached(meshKey) {
  return organCache.has(meshKey);
}

export function clearOrganModelCache(meshKey) {
  if (meshKey) {
    organCache.delete(meshKey);
  } else {
    organCache.clear();
  }
}

export { estimateDownloadSize, formatBytes };
