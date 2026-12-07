// src/lib/anfisAccess.js
// Utilitas murni untuk kuis khusus prodi lain (ANFIS 200 HOTS):
//   - Validasi kode akses (200408) & penyimpanan unlock lokal
//   - Konstanta mode (3D interaktif vs Tanpa 3D / Langsung Loss)
//   - Ekstraksi aset GLB unik untuk preloading Mode 3D

export const ANFIS_ACCESS_CODE = '200408';
export const ANFIS_UNLOCK_KEY = 'qz_anfis_unlocked_v1';

export const ANFIS_MODES = {
  FAST: 'fast', // Tanpa 3D — langsung masuk, diagram 2D highlight kuning
  THREE_D: '3d', // Pakai 3D — preload model organ di awal, lalu viewer 3D + highlight kuning
};

/** Validasi kode akses (mengabaikan spasi di awal/akhir). */
export function isValidAnfisCode(input) {
  return String(input ?? '').trim() === ANFIS_ACCESS_CODE;
}

/** Cek apakah kode akses sudah pernah dibuka pada browser ini. */
export function readAnfisUnlocked(storage) {
  try {
    const s = storage || (typeof window !== 'undefined' ? window.localStorage : null);
    if (!s) return false;
    return s.getItem(ANFIS_UNLOCK_KEY) === '1';
  } catch {
    return false;
  }
}

/** Simpan status terbukanya akses khusus. */
export function writeAnfisUnlocked(unlocked = true, storage) {
  try {
    const s = storage || (typeof window !== 'undefined' ? window.localStorage : null);
    if (!s) return false;
    if (unlocked) s.setItem(ANFIS_UNLOCK_KEY, '1');
    else s.removeItem(ANFIS_UNLOCK_KEY);
    return true;
  } catch {
    return false;
  }
}

/**
 * Mengumpulkan semua `meshKey` unik yang memiliki dukungan model 3D dari daftar soal ANFIS
 * untuk dimuat sekali di awal pada Mode 3D.
 */
export function collectUniqueAnfisMeshKeys(questions = []) {
  const seen = new Set();
  for (const q of questions) {
    const v = q?.visual;
    if (!v) continue;
    if (Array.isArray(v.meshes)) {
      for (const k of v.meshes) {
        if (k) seen.add(k);
      }
    }
    if (v.selectedMesh) seen.add(v.selectedMesh);
  }
  return [...seen];
}

/**
 * Menghitung ringkasan cakupan visual untuk statistik halaman pilih mode.
 */
export function summarizeAnfisVisuals(questions = []) {
  let total = 0;
  let withDiagram = 0;
  let with3D = 0;
  for (const q of questions) {
    total += 1;
    if (q?.visual) {
      withDiagram += 1;
      if (Array.isArray(q.visual.meshes) && q.visual.meshes.length > 0) {
        with3D += 1;
      }
    }
  }
  return {
    total,
    withDiagram,
    with3D,
    conceptualOnly: total - withDiagram,
  };
}
