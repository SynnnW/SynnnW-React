// src/lib/anatomy3d/loadAnatomyModel.js
// Memuat model Open Anatomy 3D (MIT + CC BY 4.0, lihat docs/OPEN_ANATOMY_3D_ATTRIBUTION.md).
// Model dikompresi EXT_meshopt_compression + KHR_mesh_quantization, jadi GLTFLoader WAJIB diberi
// MeshoptDecoder dan menunggu MeshoptDecoder.ready sebelum parse.
// Prioritas: aset lokal di /anatomy-lab/models/, dengan fallback otomatis ke jsDelivr CDN open-anatomy-3d@0.1.0.

export const ANATOMY_MODEL_URLS = {
  male: '/anatomy-lab/models/anatomy-male.glb',
  female: '/anatomy-lab/models/anatomy-female.glb',
};

export const ANATOMY_MODEL_FALLBACK_URLS = {
  male: 'https://cdn.jsdelivr.net/npm/open-anatomy-3d@0.1.0/models/anatomy-male.glb',
  female: 'https://cdn.jsdelivr.net/npm/open-anatomy-3d@0.1.0/models/anatomy-female.glb',
};

export const OPEN_ANATOMY_ATTRIBUTION =
  'Anatomy: BodyParts3D © The Database Center for Life Science (CC BY 4.0); '
  + 'female organs: Human Reference Atlas 3D Reference Organs, HuBMAP (CC BY 4.0); '
  + 'female body: MakeHuman (CC0). Modified by open-anatomy-3d '
  + '(https://github.com/MervinR07/open-anatomy-3d), CC BY 4.0.';

const cache = {};

async function fetchValidGlbBuffer(url) {
  const res = await fetch(url, { cache: 'force-cache' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = await res.arrayBuffer();
  if (buf.byteLength < 12) throw new Error('Ukuran file GLB tidak valid');
  const head = new Uint8Array(buf, 0, 4);
  const isGlb = head[0] === 0x67 && head[1] === 0x6c && head[2] === 0x54 && head[3] === 0x46; // "glTF"
  if (!isGlb) throw new Error('File model bukan GLB yang valid');
  return buf;
}

export function clearAnatomyModelCache(sex) {
  if (sex) {
    delete cache[sex];
  } else {
    Object.keys(cache).forEach((k) => delete cache[k]);
  }
}

export function loadAnatomyModel(sex = 'male') {
  const key = sex === 'female' ? 'female' : 'male';
  if (cache[key]) return cache[key];

  const primaryUrl = ANATOMY_MODEL_URLS[key];
  const fallbackUrl = ANATOMY_MODEL_FALLBACK_URLS[key];

  const promise = (async () => {
    let buf;
    try {
      buf = await fetchValidGlbBuffer(primaryUrl);
    } catch {
      try {
        buf = await fetchValidGlbBuffer(fallbackUrl);
      } catch (err) {
        throw new Error(`Gagal memuat model anatomi 3D (${err?.message || 'jaringan/aset tidak tersedia'})`, { cause: err });
      }
    }

    const [{ GLTFLoader }, { MeshoptDecoder }] = await Promise.all([
      import('three/examples/jsm/loaders/GLTFLoader.js'),
      import('three/examples/jsm/libs/meshopt_decoder.module.js'),
    ]);

    if (MeshoptDecoder?.ready) {
      await MeshoptDecoder.ready;
    }

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);

    return new Promise((resolve, reject) => {
      loader.parse(buf, '', (gltf) => resolve(gltf), (err) => reject(err));
    });
  })().catch((err) => {
    // Hapus cache yang gagal supaya tombol "Coba Lagi" benar-benar bisa memuat ulang
    delete cache[key];
    throw err;
  });

  cache[key] = promise;
  return promise;
}

let webglOk = null;
export function canUseWebGL() {
  if (webglOk !== null) return webglOk;
  try {
    const c = document.createElement('canvas');
    webglOk = !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    webglOk = false;
  }
  return webglOk;
}
