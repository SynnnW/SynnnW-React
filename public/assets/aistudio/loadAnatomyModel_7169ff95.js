// src/lib/anatomy3d/loadAnatomyModel.js
// Memuat model Open Anatomy 3D (MIT + CC BY 4.0, lihat ATTRIBUTION) dari /public/anatomy-lab/models/.
// Model dikompresi EXT_meshopt_compression, jadi GLTFLoader WAJIB diberi MeshoptDecoder — tanpa ini loader
// akan gagal/diam-diam error. Pola fetch+cache meniru src/lib/mascotModel.js yang sudah ada di project.
export const ANATOMY_MODEL_URLS = {
  male: '/anatomy-lab/models/anatomy-male.glb',
  female: '/anatomy-lab/models/anatomy-female.glb',
};

const cache = {};

export function loadAnatomyModel(sex = 'male') {
  const url = ANATOMY_MODEL_URLS[sex] || ANATOMY_MODEL_URLS.male;
  if (cache[url]) return cache[url];
  cache[url] = (async () => {
    const res = await fetch(url, { cache: 'force-cache' });
    if (!res.ok) throw new Error(`Gagal memuat model anatomi (${res.status})`);
    const buf = await res.arrayBuffer();
    const head = new Uint8Array(buf, 0, 4);
    const isGlb = head[0] === 0x67 && head[1] === 0x6c && head[2] === 0x54 && head[3] === 0x46; // "glTF"
    if (!isGlb) throw new Error('File model bukan GLB yang valid');

    const [{ GLTFLoader }, { MeshoptDecoder }] = await Promise.all([
      import('three/examples/jsm/loaders/GLTFLoader.js'),
      import('three/examples/jsm/libs/meshopt_decoder.module.js'),
    ]);
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    return new Promise((resolve, reject) => {
      loader.parse(buf, '', (gltf) => resolve(gltf), (err) => reject(err));
    });
  })();
  return cache[url];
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
