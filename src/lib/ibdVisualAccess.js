// src/lib/ibdVisualAccess.js
// Utilitas murni untuk sistem visual IBD (Mode 3D Interaktif vs Tanpa 3D / Langsung Loss,
// 2D SVG diagram, dan gambar nyata dari modul/PPT di /public/assets/ibd/).

import { CATALOG_BY_KEY } from './anatomy3d/catalog';

export const IBD_VISUAL_MODES = {
  FAST: 'fast',    // Tanpa 3D — masuk instan dengan skema 2D highlight kuning & gambar modul PDF
  THREE_D: '3d',   // Pakai 3D — preload semua organ GLB unik lalu viewer 3D interaktif + fallback 2D/gambar
};

/**
 * Mengumpulkan semua `meshKey` unik yang valid di CATALOG_BY_KEY dari daftar soal IBD
 * untuk di-preload sekali di awal pada Mode 3D.
 */
export function collectUniqueIbdMeshKeys(questions = []) {
  const seen = new Set();
  for (const q of questions) {
    const v = q?.visual;
    if (!v) continue;
    if (Array.isArray(v.meshes)) {
      for (const k of v.meshes) {
        if (k && CATALOG_BY_KEY[k]?.assetPath) seen.add(k);
      }
    }
    if (v.selectedMesh && CATALOG_BY_KEY[v.selectedMesh]?.assetPath) {
      seen.add(v.selectedMesh);
    }
  }
  return [...seen];
}

/**
 * Menghitung ringkasan cakupan visual untuk tampilan pilih mode quiz IBD.
 */
export function summarizeIbdVisuals(questions = []) {
  let total = 0;
  let withDiagram = 0;
  let with3D = 0;
  let withImage = 0;
  let withAnyVisual = 0;

  for (const q of questions) {
    total += 1;
    const hasImg = Boolean(q?.image);
    const hasDiag = Boolean(q?.visual?.diagram);
    const hasMesh = Array.isArray(q?.visual?.meshes) && q.visual.meshes.some((k) => Boolean(CATALOG_BY_KEY[k]?.assetPath));
    if (hasImg) withImage += 1;
    if (hasDiag) withDiagram += 1;
    if (hasMesh) with3D += 1;
    if (hasImg || hasDiag || hasMesh) withAnyVisual += 1;
  }

  return {
    total,
    withDiagram,
    with3D,
    withImage,
    withAnyVisual,
    conceptualOnly: total - withAnyVisual,
  };
}
