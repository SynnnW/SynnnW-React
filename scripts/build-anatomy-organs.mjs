// scripts/build-anatomy-organs.mjs
// Memecah model gabungan Open Anatomy 3D (anatomy-male.glb & anatomy-female.glb) per-meshKey,
// mengekstrak struktur spesifik dari human-atlas (assets-mentah-raw/anatomi-lengkap/atlas.json + body-*.bin),
// serta mengoptimasi model dari biologi-sel (3dcell & learningcell), fisiologi (Oralis histology + sistem dinamis),
// dan organ-terpisah (human-organ3d) ke public/anatomy-lab/organs/{system}/{meshKey}.glb.
// Menghasilkan manifest ukuran byte & assetPath di src/data/anatomy-lab/organAssetsManifest.json.

import fs from 'node:fs';
import path from 'node:path';
import { NodeIO, Document } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune, dedup, cloneDocument, meshopt, simplify, weld } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import draco3d from 'draco3dgltf';

await MeshoptDecoder.ready;
await MeshoptEncoder.ready;
await MeshoptSimplifier.ready;

const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({
    'meshopt.decoder': MeshoptDecoder,
    'meshopt.encoder': MeshoptEncoder,
    'draco3d.decoder': await draco3d.createDecoderModule(),
    'draco3d.encoder': await draco3d.createEncoderModule(),
  });

const ROOT = process.cwd();
const CATALOG_PATH = path.join(ROOT, 'src/data/anatomy-lab/openAnatomyCatalog.json');
const MALE_GLB = path.join(ROOT, 'public/anatomy-lab/models/anatomy-male.glb');
const FEMALE_GLB = path.join(ROOT, 'public/anatomy-lab/models/anatomy-female.glb');
const OUT_BASE = path.join(ROOT, 'public/anatomy-lab/organs');
const MANIFEST_OUT = path.join(ROOT, 'src/data/anatomy-lab/organAssetsManifest.json');

const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
const catalogByKey = Object.fromEntries(catalog.map((c) => [c.key, c]));

// Pemetaan meshKey katalog -> folder sistem {system} di public/anatomy-lab/organs/{system}/{meshKey}.glb
function resolveSystemFolder(entry) {
  if (!entry) return 'organs';
  const cat = (entry.category || '').toLowerCase();
  const sys = entry.system || 'organs';
  if (sys === 'skeleton') return 'skeletal';
  if (sys === 'nerves' || cat.includes('neuro')) return 'saraf-pusat';
  if (cat.includes('cardio') || sys === 'vessels') return 'kardiovaskular';
  if (cat.includes('respir')) return 'respirasi';
  if (cat.includes('digest') || cat.includes('oral')) return 'pencernaan';
  if (cat.includes('renal') || cat.includes('urin')) return 'perkemihan';
  if (cat.includes('eye') || cat.includes('sensory')) return 'indera';
  if (cat.includes('endocr') || cat.includes('immun')) return 'endokrin';
  return sys;
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

/**
 * Ekstrak 1 atau beberapa mesh bernama `targetNames` dari Document sumber,
 * buang node/mesh lain, jalankan prune() + dedup() + meshopt(), dan tulis ke outFile.
 */
async function extractMeshesFromDoc(sourceDoc, targetNames, outFile) {
  const nameSet = new Set(targetNames);
  const doc = await cloneDocument(sourceDoc);
  const root = doc.getRoot();

  // Hapus mesh/node yang tidak termasuk targetNames
  for (const node of root.listNodes()) {
    const mesh = node.getMesh();
    const nodeName = node.getName();
    const meshName = mesh ? mesh.getName() : '';
    if (mesh && !nameSet.has(nodeName) && !nameSet.has(meshName)) {
      node.setMesh(null);
    }
  }

  // Buang node kosong yang tidak punya child dan tidak punya mesh
  let changed = true;
  while (changed) {
    changed = false;
    for (const node of root.listNodes()) {
      if (!node.getMesh() && node.listChildren().length === 0) {
        node.dispose();
        changed = true;
      }
    }
  }

  for (const ext of root.listExtensionsUsed()) {
    if (ext.extensionName === 'KHR_draco_mesh_compression') {
      ext.dispose();
    }
  }

  await doc.transform(
    prune(),
    dedup(),
    meshopt({ encoder: MeshoptEncoder, level: 'medium' }),
  );

  ensureDir(path.dirname(outFile));
  await io.write(outFile, doc);
  const stat = fs.statSync(outFile);
  return stat.size;
}

/**
 * Bangun file GLB langsung dari bagian-bagian human-atlas (assets-mentah-raw/anatomi-lengkap/atlas.json + body-*.bin)
 */
async function buildGlbFromHumanAtlas(atlas, chunkBuffers, partIds, meshKey, outFile) {
  const doc = new Document();
  const buffer = doc.createBuffer('buffer');
  const scene = doc.createScene(meshKey);

  const selectedParts = atlas.parts.filter((p) => partIds.includes(p.id));
  if (selectedParts.length === 0) {
    throw new Error(`Tidak ada part di atlas.json untuk ${meshKey}: ${partIds.join(', ')}`);
  }

  // Gabungkan semua part terpilih ke dalam 1 node/mesh dengan nama = meshKey supaya kompatibel dengan AnatomyViewer3D
  let totalVerts = 0;
  let totalIndices = 0;
  for (const p of selectedParts) {
    totalVerts += p.vertexCount;
    totalIndices += p.indexCount;
  }

  const mergedPos = new Float32Array(totalVerts * 3);
  const mergedNorm = new Float32Array(totalVerts * 3);
  const mergedIdx = new Uint32Array(totalIndices);

  let vOffset = 0;
  let iOffset = 0;

  for (const p of selectedParts) {
    const b = chunkBuffers[p.chunk];
    const pos = new Float32Array(b.buffer, b.byteOffset + p.positions, p.vertexCount * 3);
    const norm16 = new Int16Array(b.buffer, b.byteOffset + p.normals, p.vertexCount * 3);
    const idx = new Uint32Array(b.buffer, b.byteOffset + p.indices, p.indexCount);

    mergedPos.set(pos, vOffset * 3);
    for (let k = 0; k < norm16.length; k++) {
      mergedNorm[vOffset * 3 + k] = Math.max(-1, Math.min(1, norm16[k] / 32767));
    }
    for (let k = 0; k < idx.length; k++) {
      mergedIdx[iOffset + k] = idx[k] + vOffset;
    }

    vOffset += p.vertexCount;
    iOffset += p.indexCount;
  }

  const posAcc = doc.createAccessor(`${meshKey}_positions`)
    .setType('VEC3')
    .setArray(mergedPos)
    .setBuffer(buffer);
  const normAcc = doc.createAccessor(`${meshKey}_normals`)
    .setType('VEC3')
    .setArray(mergedNorm)
    .setBuffer(buffer);
  const idxAcc = doc.createAccessor(`${meshKey}_indices`)
    .setType('SCALAR')
    .setArray(mergedIdx)
    .setBuffer(buffer);

  const prim = doc.createPrimitive()
    .setAttribute('POSITION', posAcc)
    .setAttribute('NORMAL', normAcc)
    .setIndices(idxAcc);

  const mesh = doc.createMesh(meshKey).addPrimitive(prim);
  const node = doc.createNode(meshKey).setMesh(mesh);
  scene.addChild(node);

  await doc.transform(
    prune(),
    dedup(),
    meshopt({ encoder: MeshoptEncoder, level: 'medium' }),
  );
  ensureDir(path.dirname(outFile));
  await io.write(outFile, doc);
  return fs.statSync(outFile).size;
}

/**
 * Baca file GLB mentah (termasuk yang memakai Draco compression), bersihkan, prune + dedup + simplify + meshopt,
 * dan simpan sebagai GLB terkompresi Meshopt yang ringan dan cepat di-parse browser.
 */
async function processRawGlb(srcFile, outFile) {
  const srcSize = fs.statSync(srcFile).size;
  const doc = await io.read(srcFile);
  const root = doc.getRoot();
  for (const ext of root.listExtensionsUsed()) {
    if (ext.extensionName === 'KHR_draco_mesh_compression') {
      ext.dispose();
    }
  }
  const transforms = [prune(), dedup()];
  if (srcSize > 800 * 1024) {
    transforms.push(
      weld(),
      simplify({ simplifier: MeshoptSimplifier, ratio: 0.22, error: 0.008 }),
    );
  }
  transforms.push(meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
  await doc.transform(...transforms);
  ensureDir(path.dirname(outFile));
  await io.write(outFile, doc);
  return fs.statSync(outFile).size;
}

async function main() {
  console.log('1. Membaca anatomy-male.glb dan anatomy-female.glb...');
  const maleDoc = await io.read(MALE_GLB);
  const femaleDoc = await io.read(FEMALE_GLB);

  const maleMeshNames = new Set();
  for (const node of maleDoc.getRoot().listNodes()) {
    if (node.getMesh()) {
      maleMeshNames.add(node.getName() || node.getMesh().getName());
    }
  }
  const femaleMeshNames = new Set();
  for (const node of femaleDoc.getRoot().listNodes()) {
    if (node.getMesh()) {
      femaleMeshNames.add(node.getName() || node.getMesh().getName());
    }
  }

  const manifest = {
    generatedAt: new Date().toISOString(),
    organs: {},
  };

  let splitCount = 0;

  // A. Split semua mesh dari openAnatomyCatalog.json (kecuali joints yang berupa titik koordinat)
  for (const entry of catalog) {
    if (entry.system === 'joints') continue;
    const key = entry.key;
    const sysFolder = resolveSystemFolder(entry);
    const relPath = `/anatomy-lab/organs/${sysFolder}/${key}.glb`;
    const outFile = path.join(ROOT, 'public', relPath);

    let sourceDoc = null;
    if (maleMeshNames.has(key)) {
      sourceDoc = maleDoc;
    } else if (femaleMeshNames.has(key)) {
      sourceDoc = femaleDoc;
    }

    if (!sourceDoc) {
      console.warn(`Mesh ${key} tidak ditemukan di male/female GLB`);
      continue;
    }

    const sizeBytes = await extractMeshesFromDoc(sourceDoc, [key], outFile);
    manifest.organs[key] = {
      key,
      label: entry.label,
      system: entry.system,
      systemFolder: sysFolder,
      category: entry.category,
      color: entry.color,
      sex: entry.sex || 'both',
      assetPath: relPath,
      sizeBytes,
      sourceRepo: 'open-anatomy-3d (BodyParts3D CC BY 4.0)',
    };
    splitCount++;
  }
  console.log(`Berhasil memecah ${splitCount} file organ dari Open Anatomy 3D.`);

  // B. Ekstrak struktur tambahan dari human-atlas (assets-mentah-raw/anatomi-lengkap/atlas.json + body-*.bin)
  const atlasDir = path.join(ROOT, 'assets-mentah-raw/anatomi-lengkap');
  if (!fs.existsSync(path.join(atlasDir, 'atlas.json'))) {
    console.warn('Folder assets-mentah-raw/ tidak ditemukan (sudah dibersihkan pasca-kompilasi). Skip langkah B-E.');
    fs.writeFileSync(MANIFEST_OUT, JSON.stringify(manifest, null, 2));
    return;
  }
  console.log('2. Membaca human-atlas (assets-mentah-raw/anatomi-lengkap/atlas.json)...');
  const atlas = JSON.parse(fs.readFileSync(path.join(atlasDir, 'atlas.json'), 'utf8'));
  const chunkBuffers = atlas.chunks.map((c) =>
    fs.readFileSync(path.join(atlasDir, c.url.split('/').pop()))
  );

  const HUMAN_ATLAS_EXTRACTS = [
    // Skeletal
    {
      key: 'vertebral_column',
      label: 'Vertebral Column (Ruas Tulang Belakang)',
      system: 'skeleton',
      systemFolder: 'skeletal',
      category: 'Musculoskeletal',
      color: '#efe6d2',
      partIds: [
        'FJ3154', 'FJ3155', 'FJ3156', 'FJ3157', 'FJ3158', 'FJ3159', 'FJ3160', 'FJ3161',
        'FJ3162', 'FJ3163', 'FJ3164', 'FJ3165', 'FJ3166', 'FJ3167', 'FJ3168', 'FJ3169',
        'FJ3170', 'FJ3171', 'FJ3172', 'FJ3173', 'FJ3174', 'FJ3175',
      ],
    },
    {
      key: 'intervertebral_discs',
      label: 'Intervertebral Discs (Cakram Antarruas)',
      system: 'skeleton',
      systemFolder: 'skeletal',
      category: 'Musculoskeletal',
      color: '#cbd5e1',
      partIds: [
        'FJ3202', 'FJ3203', 'FJ3204', 'FJ3205', 'FJ3206', 'FJ3207', 'FJ3208', 'FJ3209',
        'FJ3210', 'FJ3211', 'FJ3212', 'FJ3213', 'FJ3214', 'FJ3215', 'FJ3216', 'FJ3217',
        'FJ3218', 'FJ3219', 'FJ3220', 'FJ3221', 'FJ3222', 'FJ3223', 'FJ3224',
      ],
    },
    // Saraf Pusat
    {
      key: 'frontal_lobe',
      label: 'Frontal Lobe (Lobus Frontal)',
      system: 'organs',
      systemFolder: 'saraf-pusat',
      category: 'Neurological',
      color: '#f4a298',
      partIds: ['FJ1744', 'FJ1745', 'FJ1787', 'FJ1788', 'FJ1833', 'FJ1834'],
    },
    {
      key: 'parietal_lobe',
      label: 'Parietal Lobe (Lobus Parietal)',
      system: 'organs',
      systemFolder: 'saraf-pusat',
      category: 'Neurological',
      color: '#e5989b',
      partIds: ['FJ1835', 'FJ1836'],
    },
    {
      key: 'temporal_lobe',
      label: 'Temporal Lobe (Lobus Temporal)',
      system: 'organs',
      systemFolder: 'saraf-pusat',
      category: 'Neurological',
      color: '#d88c9a',
      partIds: ['FJ1746', 'FJ1747', 'FJ1789', 'FJ1790', 'FJ1837', 'FJ1838', 'FJ1839', 'FJ1840'],
    },
    {
      key: 'occipital_lobe',
      label: 'Occipital Lobe (Lobus Oksipital)',
      system: 'organs',
      systemFolder: 'saraf-pusat',
      category: 'Neurological',
      color: '#c97d8a',
      partIds: ['FJ1791', 'FJ1792'],
    },
    {
      key: 'hypothalamus',
      label: 'Hypothalamus (Hipotalamus)',
      system: 'organs',
      systemFolder: 'saraf-pusat',
      category: 'Neurological',
      color: '#f59e0b',
      partIds: ['FJ1760', 'FJ1808'],
    },
    {
      key: 'thalamus',
      label: 'Thalamus (Talamus)',
      system: 'organs',
      systemFolder: 'saraf-pusat',
      category: 'Neurological',
      color: '#eab308',
      partIds: ['FJ1777', 'FJ1782'],
    },
    {
      key: 'medulla_oblongata',
      label: 'Medulla Oblongata',
      system: 'organs',
      systemFolder: 'saraf-pusat',
      category: 'Neurological',
      color: '#d97706',
      partIds: ['FJ1769', 'FJ1831'],
    },
    {
      key: 'pons',
      label: 'Pons',
      system: 'organs',
      systemFolder: 'saraf-pusat',
      category: 'Neurological',
      color: '#fb923c',
      partIds: ['FJ1775', 'FJ1822'],
    },
    {
      key: 'midbrain',
      label: 'Midbrain (Mesensefalon / Otak Tengah)',
      system: 'organs',
      systemFolder: 'saraf-pusat',
      category: 'Neurological',
      color: '#f97316',
      partIds: ['FJ1770', 'FJ1774', 'FJ1817'],
    },
    // Respirasi & Indera Hidung
    {
      key: 'nasal_concha',
      label: 'Nasal Concha & Cavity (Konka & Rongga Hidung)',
      system: 'organs',
      systemFolder: 'respirasi',
      category: 'Respiratory',
      color: '#fda4af',
      partIds: ['FJ3263', 'FJ3369'],
    },
    // Pencernaan
    {
      key: 'rectum',
      label: 'Rectum (Rektum)',
      system: 'organs',
      systemFolder: 'pencernaan',
      category: 'Digestive',
      color: '#c07a64',
      partIds: ['FJ2571'],
    },
    {
      key: 'anal_sphincter',
      label: 'Anus & External Anal Sphincter',
      system: 'organs',
      systemFolder: 'pencernaan',
      category: 'Digestive',
      color: '#b55d4c',
      partIds: ['FJ1450M', 'FJ2543', 'FJ2548'],
    },
    // Kardiovaskular detail ruang & katup jantung
    {
      key: 'heart_atrium_r',
      label: 'Right Atrium (Atrium Kanan)',
      system: 'organs',
      systemFolder: 'kardiovaskular',
      category: 'Cardiovascular',
      color: '#c0392b',
      partIds: ['FJ2424', 'FJ2439'],
    },
    {
      key: 'heart_atrium_l',
      label: 'Left Atrium (Atrium Kiri)',
      system: 'organs',
      systemFolder: 'kardiovaskular',
      category: 'Cardiovascular',
      color: '#e11d48',
      partIds: ['FJ2425', 'FJ2438'],
    },
    {
      key: 'heart_ventricle_r',
      label: 'Right Ventricle (Ventrikel Kanan)',
      system: 'organs',
      systemFolder: 'kardiovaskular',
      category: 'Cardiovascular',
      color: '#b91c1c',
      partIds: ['FJ2419', 'FJ2423', 'FJ2430'],
    },
    {
      key: 'heart_ventricle_l',
      label: 'Left Ventricle (Ventrikel Kiri)',
      system: 'organs',
      systemFolder: 'kardiovaskular',
      category: 'Cardiovascular',
      color: '#991b1b',
      partIds: ['FJ2418', 'FJ2422', 'FJ2428', 'FJ2429'],
    },
    {
      key: 'valve_tricuspid',
      label: 'Tricuspid Valve (Katup Trikuspid)',
      system: 'organs',
      systemFolder: 'kardiovaskular',
      category: 'Cardiovascular',
      color: '#fde047',
      partIds: ['FJ2421', 'FJ2433', 'FJ2436'],
    },
    {
      key: 'valve_mitral',
      label: 'Mitral / Bicuspid Valve (Katup Bikuspid)',
      system: 'organs',
      systemFolder: 'kardiovaskular',
      category: 'Cardiovascular',
      color: '#facc15',
      partIds: ['FJ2420', 'FJ2432'],
    },
    {
      key: 'valve_pulmonary',
      label: 'Pulmonary Semilunar Valve (Katup Semilunar Pulmonal)',
      system: 'organs',
      systemFolder: 'kardiovaskular',
      category: 'Cardiovascular',
      color: '#38bdf8',
      partIds: ['FJ2417', 'FJ2427', 'FJ2434'],
    },
    {
      key: 'valve_aortic',
      label: 'Aortic Semilunar Valve (Katup Semilunar Aorta)',
      system: 'organs',
      systemFolder: 'kardiovaskular',
      category: 'Cardiovascular',
      color: '#fb7185',
      partIds: ['FJ2426', 'FJ2431', 'FJ2435'],
    },
    // Perkemihan
    {
      key: 'urethra',
      label: 'Urethra (Uretra)',
      system: 'organs',
      systemFolder: 'perkemihan',
      category: 'Renal / Urinary',
      color: '#d9a36a',
      partIds: ['FJ3148'],
    },
    // Indera Mata detail
    {
      key: 'eye_cornea_l',
      label: 'Cornea (Kornea Mata)',
      system: 'organs',
      systemFolder: 'indera',
      category: 'Eye / Sensory',
      color: '#bae6fd',
      partIds: ['FJ1289', 'FJ1340'],
    },
    {
      key: 'eye_sclera_l',
      label: 'Sclera (Sklera Mata)',
      system: 'organs',
      systemFolder: 'indera',
      category: 'Eye / Sensory',
      color: '#f8fafc',
      partIds: ['FJ1317', 'FJ1368'],
    },
    {
      key: 'eye_iris_l',
      label: 'Iris (Iris Mata)',
      system: 'organs',
      systemFolder: 'indera',
      category: 'Eye / Sensory',
      color: '#0284c7',
      partIds: ['FJ1297', 'FJ1348'],
    },
    {
      key: 'eye_lens_l',
      label: 'Crystalline Lens (Lensa Mata)',
      system: 'organs',
      systemFolder: 'indera',
      category: 'Eye / Sensory',
      color: '#e0f2fe',
      partIds: ['FJ1305', 'FJ1356'],
    },
    {
      key: 'eye_ciliary_body_l',
      label: 'Ciliary Body (Badan Siliaris)',
      system: 'organs',
      systemFolder: 'indera',
      category: 'Eye / Sensory',
      color: '#fb7185',
      partIds: ['FJ1287', 'FJ1338'],
    },
    {
      key: 'eye_choroid_l',
      label: 'Choroid (Koroid Mata)',
      system: 'organs',
      systemFolder: 'indera',
      category: 'Eye / Sensory',
      color: '#9f1239',
      partIds: ['FJ1285', 'FJ1286', 'FJ1336', 'FJ1337'],
    },
    {
      key: 'eye_retina_l',
      label: 'Retina (Lapisan Retina Mata)',
      system: 'organs',
      systemFolder: 'indera',
      category: 'Eye / Sensory',
      color: '#f59e0b',
      partIds: ['FJ1316', 'FJ1367'],
    },
    {
      key: 'optic_nerve_l',
      label: 'Optic Nerve N. II (Saraf Optik)',
      system: 'nerves',
      systemFolder: 'indera',
      category: 'Eye / Sensory',
      color: '#fde047',
      partIds: ['FJ1313', 'FJ1364'],
    },
    // Endokrin
    {
      key: 'testis',
      label: 'Testis (Kelenjar Gonad Pria)',
      system: 'organs',
      systemFolder: 'endokrin',
      category: 'Endocrine',
      color: '#d6a08c',
      partIds: ['FJ3138', 'FJ3142'],
    },
  ];

  for (const item of HUMAN_ATLAS_EXTRACTS) {
    const relPath = `/anatomy-lab/organs/${item.systemFolder}/${item.key}.glb`;
    const outFile = path.join(ROOT, 'public', relPath);
    const sizeBytes = await buildGlbFromHumanAtlas(atlas, chunkBuffers, item.partIds, item.key, outFile);
    manifest.organs[item.key] = {
      key: item.key,
      label: item.label,
      system: item.system,
      systemFolder: item.systemFolder,
      category: item.category,
      color: item.color,
      sex: 'both',
      assetPath: relPath,
      sizeBytes,
      sourceRepo: 'ashemag/human-atlas (BodyParts3D CC BY 4.0)',
    };
  }
  console.log(`Berhasil mengekstrak ${HUMAN_ATLAS_EXTRACTS.length} struktur spesifik dari human-atlas.`);

  // C. Proses model Biologi Sel (3dcell MIT + learningcell DNA)
  console.log('3. Memproses model Biologi Sel (3dcell & learningcell)...');
  const CELL_MODELS = [
    {
      key: 'cell_animal',
      label: 'Sel Hewan (Animal Cell 3D)',
      src: 'assets-mentah-raw/biologi-sel/3dcell/animal-cell.glb',
      systemFolder: 'biologi-sel',
      color: '#38bdf8',
      sourceRepo: 'hqman/3dcell (MIT)',
    },
    {
      key: 'cell_plant',
      label: 'Sel Tumbuhan (Plant Cell 3D)',
      src: 'assets-mentah-raw/biologi-sel/3dcell/plant-cell.glb',
      systemFolder: 'biologi-sel',
      color: '#4ade80',
      sourceRepo: 'hqman/3dcell (MIT)',
    },
    {
      key: 'cell_muscle',
      label: 'Sel Otot / Miosit (Muscle Cell 3D)',
      src: 'assets-mentah-raw/biologi-sel/3dcell/muscle-cell.glb',
      systemFolder: 'biologi-sel',
      color: '#f87171',
      sourceRepo: 'hqman/3dcell (MIT)',
    },
    {
      key: 'cell_neuron',
      label: 'Sel Saraf / Neuron 3D',
      src: 'assets-mentah-raw/biologi-sel/3dcell/neuron.glb',
      systemFolder: 'biologi-sel',
      color: '#facc15',
      sourceRepo: 'hqman/3dcell (MIT)',
    },
    {
      key: 'cell_wbc',
      label: 'Sel Darah Putih / Leukosit (White Blood Cell 3D)',
      src: 'assets-mentah-raw/biologi-sel/3dcell/white-blood-cell.glb',
      systemFolder: 'biologi-sel',
      color: '#e2e8f0',
      sourceRepo: 'hqman/3dcell (MIT)',
    },
    {
      key: 'cell_dna',
      label: 'Heliks Ganda DNA (DNA Double Helix 3D)',
      src: 'assets-mentah-raw/biologi-sel/learningcell/dna.glb',
      systemFolder: 'biologi-sel',
      color: '#a78bfa',
      sourceRepo: 'GordenSun/LearningCell (Lisensi belum terverifikasi — internal/edukasi)',
    },
  ];

  for (const cm of CELL_MODELS) {
    const relPath = `/anatomy-lab/organs/${cm.systemFolder}/${cm.key}.glb`;
    const outFile = path.join(ROOT, 'public', relPath);
    const sizeBytes = await processRawGlb(path.join(ROOT, cm.src), outFile);
    manifest.organs[cm.key] = {
      key: cm.key,
      label: cm.label,
      system: 'organs',
      systemFolder: cm.systemFolder,
      category: 'Cell Biology',
      color: cm.color,
      sex: 'both',
      assetPath: relPath,
      sizeBytes,
      preserveMaterials: true,
      sourceRepo: cm.sourceRepo,
    };
  }

  // D. Proses model Fisiologi Dinamis & Histologi (Oralis + multi-organ pathways)
  console.log('4. Memproses model Fisiologi Dinamis & Histologi...');
  const histoRelPath = '/anatomy-lab/organs/fisiologi-dinamis/physio_histology_tooth.glb';
  const histoSize = await processRawGlb(
    path.join(ROOT, 'assets-mentah-raw/fisiologi/histology.glb'),
    path.join(ROOT, 'public', histoRelPath)
  );
  manifest.organs.physio_histology_tooth = {
    key: 'physio_histology_tooth',
    label: 'Histologi Jaringan Gigi & Alveolar (9 Jaringan)',
    system: 'organs',
    systemFolder: 'fisiologi-dinamis',
    category: 'Physiology & Histology',
    color: '#fef08a',
    sex: 'both',
    assetPath: histoRelPath,
    sizeBytes: histoSize,
    preserveMaterials: true,
    sourceRepo: 'kwibuloy/Oralis (MIT / Blender Original)',
  };

  const PHYSIO_BUNDLES = [
    {
      key: 'physio_cardio_flow',
      label: 'Aliran Hemodinamik Jantung & Pembuluh Besar',
      meshes: ['heart', 'aorta', 'vena_cava_superior', 'vena_cava_inferior', 'pulmonary_vessels', 'coronary_arteries'],
      color: '#ef4444',
    },
    {
      key: 'physio_respiratory_flow',
      label: 'Ventilasi & Pertukaran Gas Saluran Napas',
      meshes: ['pharynx', 'larynx', 'trachea', 'bronchi', 'lung_l', 'lung_r', 'diaphragm'],
      color: '#38bdf8',
    },
    {
      key: 'physio_neural_pathway',
      label: 'Konduksi Impuls SSP, Batang Otak & Medula Spinalis',
      meshes: ['brain', 'cerebellum', 'brainstem', 'spinal_cord', 'cranial_nerves'],
      color: '#facc15',
    },
    {
      key: 'physio_digestive_tract',
      label: 'Motilitas Peristaltik & Sekresi Saluran Cerna',
      meshes: ['esophagus', 'stomach', 'liver', 'gallbladder', 'pancreas', 'small_intestine', 'colon'],
      color: '#fb923c',
    },
    {
      key: 'physio_renal_filtration',
      label: 'Filtrasi Glomerulus & Ekskresi Traktus Urinarius',
      meshes: ['kidney_l', 'kidney_r', 'adrenal_l', 'adrenal_r', 'ureter_l', 'ureter_r', 'bladder'],
      color: '#a855f7',
    },
  ];

  for (const pb of PHYSIO_BUNDLES) {
    const relPath = `/anatomy-lab/organs/fisiologi-dinamis/${pb.key}.glb`;
    const outFile = path.join(ROOT, 'public', relPath);
    const sizeBytes = await extractMeshesFromDoc(maleDoc, pb.meshes, outFile);
    manifest.organs[pb.key] = {
      key: pb.key,
      label: pb.label,
      system: 'organs',
      systemFolder: 'fisiologi-dinamis',
      category: 'Dynamic Physiology',
      color: pb.color,
      sex: 'both',
      assetPath: relPath,
      sizeBytes,
      sourceRepo: 'kwibuloy/Oralis & BodyParts3D (CC BY 4.0)',
    };
  }

  // E. Proses model Organ Terpisah high-detail (human-organ3d MIT) untuk mode Tebak Organ
  console.log('5. Memproses model Organ Terpisah (human-organ3d)...');
  const ISOLATED_ORGANS = [
    {
      key: 'organ_heart_isolated',
      label: 'Jantung Terisolasi (High-Detail Tebak Organ)',
      src: 'assets-mentah-raw/organ-terpisah/human-organ3d/heart.glb',
      systemFolder: 'kardiovaskular',
      color: '#dc2626',
    },
    {
      key: 'organ_kidney_isolated',
      label: 'Ginjal Terisolasi (High-Detail Tebak Organ)',
      src: 'assets-mentah-raw/organ-terpisah/human-organ3d/kidney.glb',
      systemFolder: 'perkemihan',
      color: '#991b1b',
    },
  ];

  for (const ioItem of ISOLATED_ORGANS) {
    const relPath = `/anatomy-lab/organs/${ioItem.systemFolder}/${ioItem.key}.glb`;
    const outFile = path.join(ROOT, 'public', relPath);
    const sizeBytes = await processRawGlb(path.join(ROOT, ioItem.src), outFile);
    manifest.organs[ioItem.key] = {
      key: ioItem.key,
      label: ioItem.label,
      system: 'organs',
      systemFolder: ioItem.systemFolder,
      category: 'Isolated Organ',
      color: ioItem.color,
      sex: 'both',
      assetPath: relPath,
      sizeBytes,
      preserveMaterials: true,
      sourceRepo: 'yihalem123/Human-Organ3D (MIT)',
    };
  }

  // Simpan manifest JSON
  fs.writeFileSync(MANIFEST_OUT, JSON.stringify(manifest, null, 2));
  const totalFiles = Object.keys(manifest.organs).length;
  const totalBytes = Object.values(manifest.organs).reduce((acc, o) => acc + o.sizeBytes, 0);
  console.log(`Selesai! Total ${totalFiles} file GLB organ ditulis (${(totalBytes / (1024 * 1024)).toFixed(2)} MB total).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
