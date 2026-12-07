// src/pages/anatomy-lab/AnatomyViewer3D.jsx
// Viewer 3D murni Three.js + @react-three/fiber 9 (tanpa drei) untuk Open Anatomy 3D & Split Organ Assets.
// Mendukung dua arsitektur pemuatan:
//   1. viewMode="organ" (Cepat & Hemat Kuota): memuat HANYA 1 atau beberapa file organ spesifik
//      dari public/anatomy-lab/organs/{system}/{meshKey}.glb lewat loadOrganModel.js.
//   2. viewMode="full-body" (Seluruh Tubuh): memuat file gabungan anatomy-male.glb / anatomy-female.glb
//      lewat loadAnatomyModel.js.
import { Component, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  CATALOG_BY_KEY,
  CATALOG_SYSTEMS,
  formatBytes,
  LAYER_LABELS,
  OPEN_ANATOMY_CATALOG,
} from '../../lib/anatomy3d/catalog';
import { canUseWebGL, clearAnatomyModelCache, loadAnatomyModel } from '../../lib/anatomy3d/loadAnatomyModel';
import {
  clearOrganModelCache,
  loadOrganModel,
  loadOrganModels,
} from '../../lib/anatomy3d/loadOrganModel';

const DEFAULT_CAMERA_POS = new THREE.Vector3(0, 1.02, 2.35);
const DEFAULT_TARGET = new THREE.Vector3(0, 0.92, 0);

const CAMERA_PRESETS = {
  front: { pos: [0, 1.02, 2.35], target: [0, 0.92, 0], label: 'Depan' },
  back: { pos: [0, 1.02, -2.35], target: [0, 0.92, 0], label: 'Belakang' },
  left: { pos: [2.35, 1.02, 0], target: [0, 0.92, 0], label: 'Samping' },
  upper: { pos: [0, 1.38, 1.05], target: [0, 1.28, 0], label: 'Toraks & Kepala' },
};

const JOINT_ENTRIES = OPEN_ANATOMY_CATALOG.filter((c) => c.system === 'joints');

class CanvasErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error) { console.error('[AnatomyViewer3D] WebGL error:', error); }
  render() {
    if (this.state.error) {
      return (
        <div className="al-3d-fallback">
          <p><strong>Viewer 3D mengalami gangguan WebGL.</strong></p>
          <p className="al-tile-sub" style={{ marginTop: 6 }}>
            {this.state.error?.message || 'Konteks grafis tidak tersedia di perangkat ini.'}
          </p>
          <button
            type="button"
            className="al-btn al-btn-primary"
            style={{ marginTop: 12 }}
            onClick={() => { this.setState({ error: null }); this.props.onReset?.(); }}
          >
            Muat Ulang Viewer
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function getMeshMaterialParams(entry) {
  const color = entry?.color || '#cbd5e1';
  const sys = entry?.system || 'organs';
  if (sys === 'skin') {
    return {
      color,
      roughness: 0.78,
      metalness: 0.02,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      side: THREE.DoubleSide,
    };
  }
  if (sys === 'skeleton') return { color, roughness: 0.52, metalness: 0.06 };
  if (sys === 'muscles') return { color, roughness: 0.62, metalness: 0.04 };
  if (sys === 'vessels') return { color, roughness: 0.34, metalness: 0.1 };
  if (sys === 'nerves') return { color, roughness: 0.42, metalness: 0.06 };
  return { color, roughness: 0.4, metalness: 0.07 };
}

function CameraRig({ focusGoal, onFocusDone, autoRotate = false }) {
  const { camera, gl } = useThree();
  const controlsRef = useRef(null);
  const animatingRef = useRef(false);
  const goalPosRef = useRef(DEFAULT_CAMERA_POS.clone());
  const goalTargetRef = useRef(DEFAULT_TARGET.clone());

  useEffect(() => {
    const controls = new OrbitControls(camera, gl.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.rotateSpeed = 0.78;
    controls.zoomSpeed = 0.9;
    controls.panSpeed = 0.75;
    controls.minDistance = 0.18;
    controls.maxDistance = 5.0;
    controls.autoRotateSpeed = 1.1;
    controls.target.copy(DEFAULT_TARGET);
    controls.update();

    const stopAnim = () => { animatingRef.current = false; };
    controls.addEventListener('start', stopAnim);
    controlsRef.current = controls;

    return () => {
      controls.removeEventListener('start', stopAnim);
      controls.dispose();
      controlsRef.current = null;
    };
  }, [camera, gl]);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    if (!focusGoal) return;
    goalPosRef.current.set(...focusGoal.pos);
    goalTargetRef.current.set(...focusGoal.target);
    animatingRef.current = true;
  }, [focusGoal]);

  useFrame(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (animatingRef.current) {
      camera.position.lerp(goalPosRef.current, 0.14);
      controls.target.lerp(goalTargetRef.current, 0.14);
      if (
        camera.position.distanceTo(goalPosRef.current) < 0.01
        && controls.target.distanceTo(goalTargetRef.current) < 0.01
      ) {
        camera.position.copy(goalPosRef.current);
        controls.target.copy(goalTargetRef.current);
        animatingRef.current = false;
        onFocusDone?.();
      }
    }
    controls.update();
  });

  return null;
}

/**
 * Scene khusus untuk mode per-organ / multi-organ terpisah (loadOrganModel.js).
 * Menormalisasi posisi & skala ke tengah panggung bila hanya 1 organ/sel yang dimuat,
 * atau mempertahankan koordinat anatomis bila memuat bundel sistem penuh.
 */
function OrganBundleScene({
  loadedItems,
  selectedKey,
  hoveredKey,
  onHoverKey,
  onSelectKey,
  onBoundsResolved,
  focusTrigger,
  highlightSingle = false,
  highlightColor = '#f59e0b',
}) {
  const downPosRef = useRef(null);

  const prepared = useMemo(() => {
    if (!loadedItems || loadedItems.length === 0) return null;
    const group = new THREE.Group();
    const meshMap = new Map();
    const pulseList = [];

    for (const item of loadedItems) {
      if (!item?.scene) continue;
      const cloned = item.scene.clone(true);
      const itemEntry = item.entry || CATALOG_BY_KEY[item.meshKey] || null;
      const preserveMat = Boolean(itemEntry?.preserveMaterials);
      const isDynamicPhysio = item.meshKey?.startsWith('physio_');

      cloned.traverse((obj) => {
        if (!obj.isMesh) return;
        const rawName = obj.name || item.meshKey;
        const resolvedKey = CATALOG_BY_KEY[rawName] ? rawName : item.meshKey;
        const meshEntry = CATALOG_BY_KEY[resolvedKey] || itemEntry;

        if (preserveMat && obj.material) {
          obj.material = Array.isArray(obj.material)
            ? obj.material.map((m) => m.clone())
            : obj.material.clone();
        } else {
          const params = getMeshMaterialParams(meshEntry);
          obj.material = new THREE.MeshStandardMaterial({
            ...params,
            emissive: new THREE.Color('#000000'),
            emissiveIntensity: 0,
            side: THREE.DoubleSide,
          });
        }

        obj.userData.anatomyKey = resolvedKey;
        obj.userData.parentOrganKey = item.meshKey;
        obj.userData.preserveMaterials = preserveMat;
        obj.userData.isDynamicPhysio = isDynamicPhysio;
        obj.userData.baseColor = meshEntry?.color || '#38bdf8';

        if (!meshMap.has(resolvedKey)) meshMap.set(resolvedKey, []);
        meshMap.get(resolvedKey).push(obj);
        if (resolvedKey !== item.meshKey) {
          if (!meshMap.has(item.meshKey)) meshMap.set(item.meshKey, []);
          meshMap.get(item.meshKey).push(obj);
        }

        if (isDynamicPhysio && !Array.isArray(obj.material) && obj.material?.emissive) {
          pulseList.push(obj);
        }
      });

      group.add(cloned);
    }

    // Normalisasi skala & pusatkan di [0, 0.92, 0] agar organ kecil (mis. lensa mata/katup jantung)
    // maupun model sel/DNA tampil proporsional dan tajam di tengah kanvas.
    const box = new THREE.Box3().setFromObject(group);
    if (!box.isEmpty()) {
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z, 0.001);
      const targetScale = 1.15 / maxDim;
      group.scale.setScalar(targetScale);
      group.position.set(
        -center.x * targetScale,
        0.92 - center.y * targetScale,
        -center.z * targetScale
      );
      group.updateMatrixWorld(true);
    }

    return { rootGroup: group, meshMap, pulseList };
  }, [loadedItems]);

  // Efek denyut/aliran fisiologis dinamis untuk sistem "fisiologi-dinamis"
  useFrame(({ clock }) => {
    const list = prepared?.pulseList;
    if (!list || list.length === 0) return;
    const t = clock.getElapsedTime();
    list.forEach((mesh, idx) => {
      const mat = mesh.material;
      if (!mat || !mat.emissive) return;
      const key = mesh.userData.anatomyKey;
      if (key === selectedKey || key === hoveredKey) return;
      const wave = 0.5 + 0.5 * Math.sin(t * 2.6 - idx * 0.65);
      mat.emissive.set(mesh.userData.baseColor || '#38bdf8');
      mat.emissiveIntensity = 0.08 + wave * 0.24;
    });
  });

  // Update highlight saat hover / selected pada mode multi-organ (atau single-organ bila highlightSingle=true)
  useEffect(() => {
    if (!prepared) return;
    const multiCount = loadedItems?.length || 1;
    prepared.rootGroup.traverse((obj) => {
      if (!obj.isMesh || !obj.material || Array.isArray(obj.material)) return;
      const key = obj.userData.anatomyKey;
      const parentKey = obj.userData.parentOrganKey;
      const isSelected = (multiCount > 1 || highlightSingle) && (key === selectedKey || parentKey === selectedKey);
      const isHovered = key === hoveredKey || parentKey === hoveredKey;
      const mat = obj.material;
      if (!mat.emissive) return;

      if (isSelected) {
        mat.emissive.set(highlightColor);
        mat.emissiveIntensity = highlightSingle ? 0.62 : 0.52;
      } else if (isHovered) {
        mat.emissive.set('#38bdf8');
        mat.emissiveIntensity = 0.32;
      } else if (!obj.userData.isDynamicPhysio) {
        mat.emissive.set('#000000');
        mat.emissiveIntensity = 0;
      }
      mat.needsUpdate = true;
    });
  }, [prepared, selectedKey, hoveredKey, loadedItems, highlightSingle, highlightColor]);

  // Arahkan kamera otomatis ke organ atau struktur terpilih
  useEffect(() => {
    if (!prepared) return;
    const targetMeshes = (selectedKey && prepared.meshMap.get(selectedKey)) || null;
    const box = new THREE.Box3();
    if (targetMeshes && targetMeshes.length > 0 && (loadedItems?.length || 0) > 1) {
      targetMeshes.forEach((m) => box.expandByObject(m));
    } else {
      box.setFromObject(prepared.rootGroup);
    }
    if (box.isEmpty()) return;
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const radius = Math.max(size.x, size.y, size.z, 0.22);
    onBoundsResolved?.(selectedKey || 'bundle', center, radius);
  }, [prepared, selectedKey, focusTrigger, loadedItems, onBoundsResolved]);

  const handlePointerDown = useCallback((e) => {
    downPosRef.current = { x: e.clientX, y: e.clientY };
  }, []);

  const handleMeshClick = useCallback((e) => {
    e.stopPropagation();
    const start = downPosRef.current;
    if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 7) return;
    const key = e.object?.userData?.anatomyKey;
    if (key) onSelectKey?.(key);
  }, [onSelectKey]);

  const handleMeshOver = useCallback((e) => {
    e.stopPropagation();
    const key = e.object?.userData?.anatomyKey;
    if (key) onHoverKey?.(key);
  }, [onHoverKey]);

  const handleMeshOut = useCallback(() => {
    onHoverKey?.(null);
  }, [onHoverKey]);

  return (
    <>
      <ambientLight intensity={0.76} />
      <hemisphereLight args={['#e0f2fe', '#1e293b', 0.8]} />
      <directionalLight position={[2.2, 2.8, 2.6]} intensity={1.35} />
      <directionalLight position={[-2.2, 1.4, -2.0]} intensity={0.65} />
      <directionalLight position={[0, -1.2, 1.8]} intensity={0.35} />

      {prepared?.rootGroup && (
        <primitive
          object={prepared.rootGroup}
          onPointerDown={handlePointerDown}
          onClick={handleMeshClick}
          onPointerOver={handleMeshOver}
          onPointerOut={handleMeshOut}
        />
      )}
    </>
  );
}

function AnatomyScene({
  gltf,
  sex,
  layers,
  selectedKey,
  hoveredKey,
  isolateSelected,
  focusTrigger,
  onHoverKey,
  onSelectKey,
  onBoundsResolved,
}) {
  const downPosRef = useRef(null);

  const prepared = useMemo(() => {
    if (!gltf?.scene) return null;
    const cloned = gltf.scene.clone(true);
    const meshMap = new Map();
    const originalRaycast = new WeakMap();

    cloned.traverse((obj) => {
      if (!obj.isMesh) return;
      const key = obj.name;
      const entry = CATALOG_BY_KEY[key] || null;
      const params = getMeshMaterialParams(entry);
      const mat = new THREE.MeshStandardMaterial({
        ...params,
        emissive: new THREE.Color('#000000'),
        emissiveIntensity: 0,
      });
      obj.material = mat;
      obj.userData.anatomyKey = key;
      obj.userData.anatomySystem = entry?.system || 'organs';
      obj.userData.baseOpacity = params.opacity ?? 1;
      obj.userData.baseTransparent = !!params.transparent;
      obj.userData.baseDepthWrite = params.depthWrite ?? true;
      originalRaycast.set(obj, obj.raycast);

      if (!meshMap.has(key)) meshMap.set(key, []);
      meshMap.get(key).push(obj);
    });

    return { rootScene: cloned, meshMap, originalRaycast };
  }, [gltf]);

  useEffect(() => {
    const rootScene = prepared?.rootScene;
    if (!rootScene) return undefined;
    return () => {
      rootScene.traverse((obj) => {
        if (obj.isMesh && obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
    };
  }, [prepared]);

  useEffect(() => {
    if (!prepared) return;
    const { rootScene, originalRaycast } = prepared;
    const hasInnerLayers = layers.skeleton || layers.muscles || layers.organs || layers.vessels || layers.nerves;
    const isolating = isolateSelected && !!selectedKey;

    rootScene.traverse((obj) => {
      if (!obj.isMesh) return;
      const key = obj.userData.anatomyKey;
      const sys = obj.userData.anatomySystem;
      const isSelected = key === selectedKey;
      const isHovered = key === hoveredKey;

      obj.visible = isSelected || !!layers[sys];

      const origRaycast = originalRaycast.get(obj);
      if (sys === 'skin' && hasInnerLayers && !isSelected) {
        obj.raycast = () => {};
      } else if (origRaycast) {
        obj.raycast = origRaycast;
      }

      const mat = obj.material;
      if (!mat) return;

      if (isSelected) {
        mat.emissive.set('#f59e0b');
        mat.emissiveIntensity = 0.55;
        mat.transparent = false;
        mat.opacity = 1;
        mat.depthWrite = true;
      } else if (isHovered) {
        mat.emissive.set('#38bdf8');
        mat.emissiveIntensity = 0.3;
        if (isolating) {
          mat.transparent = true;
          mat.opacity = 0.25;
          mat.depthWrite = false;
        } else {
          mat.transparent = obj.userData.baseTransparent;
          mat.opacity = obj.userData.baseOpacity;
          mat.depthWrite = obj.userData.baseDepthWrite;
        }
      } else {
        mat.emissive.set('#000000');
        mat.emissiveIntensity = 0;
        if (isolating && sys !== 'skin') {
          mat.transparent = true;
          mat.opacity = 0.13;
          mat.depthWrite = false;
        } else {
          mat.transparent = obj.userData.baseTransparent;
          mat.opacity = obj.userData.baseOpacity;
          mat.depthWrite = obj.userData.baseDepthWrite;
        }
      }
      mat.needsUpdate = true;
    });
  }, [prepared, layers, selectedKey, hoveredKey, isolateSelected]);

  useEffect(() => {
    if (!selectedKey || !prepared || focusTrigger <= 0) return;
    const entry = CATALOG_BY_KEY[selectedKey];
    if (entry?.system === 'joints') {
      const anchor = sex === 'female' ? (entry.anchorFemale || entry.anchor) : entry.anchor;
      if (anchor) {
        onBoundsResolved?.(selectedKey, new THREE.Vector3(...anchor), 0.22);
      }
      return;
    }
    const meshes = prepared.meshMap.get(selectedKey);
    if (!meshes || meshes.length === 0) return;
    const box = new THREE.Box3();
    meshes.forEach((m) => box.expandByObject(m));
    if (box.isEmpty()) return;
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const radius = Math.max(size.x, size.y, size.z, 0.14);
    onBoundsResolved?.(selectedKey, center, radius);
  }, [selectedKey, prepared, sex, focusTrigger, onBoundsResolved]);

  const handlePointerDown = useCallback((e) => {
    downPosRef.current = { x: e.clientX, y: e.clientY };
  }, []);

  const handleMeshClick = useCallback((e) => {
    e.stopPropagation();
    const start = downPosRef.current;
    if (start) {
      const dist = Math.hypot(e.clientX - start.x, e.clientY - start.y);
      if (dist > 7) return;
    }
    const key = e.object?.userData?.anatomyKey;
    if (key) onSelectKey?.(key);
  }, [onSelectKey]);

  const handleMeshOver = useCallback((e) => {
    e.stopPropagation();
    const key = e.object?.userData?.anatomyKey;
    if (key) onHoverKey?.(key);
  }, [onHoverKey]);

  const handleMeshOut = useCallback(() => {
    onHoverKey?.(null);
  }, [onHoverKey]);

  return (
    <>
      <ambientLight intensity={0.68} />
      <hemisphereLight args={['#e0f2fe', '#1e293b', 0.72]} />
      <directionalLight position={[2.2, 2.8, 2.6]} intensity={1.25} />
      <directionalLight position={[-2.2, 1.4, -2.0]} intensity={0.58} />
      <directionalLight position={[0, -1.2, 1.8]} intensity={0.28} />

      {prepared?.rootScene && (
        <primitive
          object={prepared.rootScene}
          onPointerDown={handlePointerDown}
          onClick={handleMeshClick}
          onPointerOver={handleMeshOver}
          onPointerOut={handleMeshOut}
        />
      )}

      {(layers.joints || (selectedKey && CATALOG_BY_KEY[selectedKey]?.system === 'joints')) && (
        <group name="anatomy-joints-hotspots">
          {JOINT_ENTRIES.map((joint) => {
            const pos = sex === 'female' ? (joint.anchorFemale || joint.anchor) : joint.anchor;
            if (!pos) return null;
            const isSelected = selectedKey === joint.key;
            const isHovered = hoveredKey === joint.key;
            if (!layers.joints && !isSelected) return null;
            return (
              <mesh
                key={joint.key}
                position={pos}
                onPointerDown={handlePointerDown}
                onClick={(e) => {
                  e.stopPropagation();
                  const start = downPosRef.current;
                  if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 7) return;
                  onSelectKey?.(joint.key);
                }}
                onPointerOver={(e) => { e.stopPropagation(); onHoverKey?.(joint.key); }}
                onPointerOut={() => onHoverKey?.(null)}
              >
                <sphereGeometry args={[isSelected ? 0.03 : isHovered ? 0.026 : 0.02, 16, 16]} />
                <meshStandardMaterial
                  color={isSelected ? '#fbbf24' : joint.color || '#ff9a3c'}
                  emissive={isSelected ? '#f59e0b' : isHovered ? '#38bdf8' : '#7c2d12'}
                  emissiveIntensity={isSelected ? 0.75 : isHovered ? 0.45 : 0.25}
                  roughness={0.35}
                />
              </mesh>
            );
          })}
        </group>
      )}
    </>
  );
}

const DEFAULT_LAYERS = {
  skin: false,
  skeleton: true,
  muscles: false,
  organs: true,
  vessels: true,
  nerves: true,
  joints: true,
};

export default function AnatomyViewer3D({
  viewMode = 'organ', // 'organ' (per-bagian via loadOrganModel.js) | 'full-body' (gabungan via loadAnatomyModel.js)
  organKeys = null,   // daftar meshKey untuk dimuat pada viewMode='organ'
  sex = 'male',
  selectedKey = null,
  onSelectKey,
  labelResolver,
  isolateSelected = false,
  onToggleIsolate,
  focusTrigger = 0,
  autoRotate = false,
  hideLayerBar = false,
  compact = false,
  onOrganLoadProgress,
  highlightSingle = false,
  highlightColor = '#f59e0b',
}) {
  const [layers, setLayers] = useState(DEFAULT_LAYERS);
  const [modelState, setModelState] = useState({ sex: null, nonce: -1, gltf: null, error: null });
  const [organState, setOrganState] = useState({ sig: '', items: [], loading: false, error: null });
  const [hoveredKey, setHoveredKey] = useState(null);
  const [focusGoal, setFocusGoal] = useState(null);
  const [reloadNonce, setReloadNonce] = useState(0);
  const goalSeqRef = useRef(0);
  const webglReady = useMemo(() => canUseWebGL(), []);

  // Daftar meshKey aktif ketika viewMode === 'organ'
  const effectiveOrganKeys = useMemo(() => {
    if (viewMode !== 'organ') return [];
    const raw = Array.isArray(organKeys) && organKeys.length > 0
      ? organKeys
      : (selectedKey ? [selectedKey] : ['heart']);
    return [...new Set(raw.filter((k) => k && CATALOG_BY_KEY[k]?.assetPath))];
  }, [viewMode, organKeys, selectedKey]);

  const organSig = useMemo(
    () => `${effectiveOrganKeys.join(',')}::${reloadNonce}`,
    [effectiveOrganKeys, reloadNonce]
  );

  // 1) Muat model organ spesifik lewat loadOrganModel.js saat viewMode === 'organ'
  useEffect(() => {
    if (!webglReady || viewMode !== 'organ' || effectiveOrganKeys.length === 0) return undefined;

    let alive = true;
    const promise = effectiveOrganKeys.length === 1
      ? loadOrganModel(effectiveOrganKeys[0]).then((res) => [res])
      : loadOrganModels(effectiveOrganKeys, { onProgress: onOrganLoadProgress });

    promise
      .then((items) => {
        if (!alive) return;
        setOrganState({ sig: organSig, items, error: null });
      })
      .catch((err) => {
        if (!alive) return;
        setOrganState({
          sig: organSig,
          items: [],
          error: err?.message || 'Gagal memuat file organ 3D.',
        });
      });

    return () => { alive = false; };
  }, [webglReady, viewMode, organSig, effectiveOrganKeys, onOrganLoadProgress]);

  // 2) Muat model seluruh tubuh lewat loadAnatomyModel.js saat viewMode === 'full-body'
  useEffect(() => {
    if (!webglReady || viewMode !== 'full-body') return undefined;
    let alive = true;
    loadAnatomyModel(sex)
      .then((loaded) => {
        if (!alive) return;
        setModelState({ sex, nonce: reloadNonce, gltf: loaded, error: null });
      })
      .catch((err) => {
        if (!alive) return;
        setModelState({
          sex,
          nonce: reloadNonce,
          gltf: null,
          error: err?.message || 'Gagal memuat model 3D.',
        });
      });
    return () => { alive = false; };
  }, [sex, reloadNonce, webglReady, viewMode]);

  const isOrganMode = viewMode === 'organ';
  const loading = webglReady && (
    isOrganMode
      ? (effectiveOrganKeys.length > 0 && organState.sig !== organSig)
      : (modelState.sex !== sex || modelState.nonce !== reloadNonce)
  );
  const gltf = !isOrganMode && !loading ? modelState.gltf : null;
  const loadedOrgans = isOrganMode && !loading ? organState.items : [];
  const error = !loading ? (isOrganMode ? organState.error : modelState.error) : null;

  const handleBoundsResolved = useCallback((_key, center, radius) => {
    const dist = Math.min(Math.max(radius * 2.15, 0.55), 2.35);
    const zOffset = center.z < -0.05 && !isOrganMode ? -dist : dist;
    goalSeqRef.current += 1;
    setFocusGoal({
      pos: [center.x, center.y + 0.06, center.z + zOffset],
      target: [center.x, center.y, center.z],
      seq: goalSeqRef.current,
    });
  }, [isOrganMode]);

  const toggleLayer = (sys) => {
    setLayers((prev) => ({ ...prev, [sys]: !prev[sys] }));
  };

  const applyPreset = (presetKey) => {
    const p = CAMERA_PRESETS[presetKey];
    if (!p) return;
    goalSeqRef.current += 1;
    setFocusGoal({ pos: p.pos, target: p.target, seq: goalSeqRef.current });
  };

  const handleRetry = () => {
    if (isOrganMode) {
      effectiveOrganKeys.forEach((k) => clearOrganModelCache(k));
    } else {
      clearAnatomyModelCache(sex);
    }
    setReloadNonce((n) => n + 1);
  };

  const hoveredLabel = hoveredKey
    ? (labelResolver?.(hoveredKey) || CATALOG_BY_KEY[hoveredKey]?.label || hoveredKey)
    : null;

  const activeOrganSizeInfo = useMemo(() => {
    if (!isOrganMode || effectiveOrganKeys.length === 0) return null;
    const totalBytes = effectiveOrganKeys.reduce(
      (acc, k) => acc + (CATALOG_BY_KEY[k]?.sizeBytes || 0),
      0
    );
    return {
      count: effectiveOrganKeys.length,
      formattedSize: formatBytes(totalBytes),
      singlePath: effectiveOrganKeys.length === 1 ? CATALOG_BY_KEY[effectiveOrganKeys[0]]?.assetPath : null,
    };
  }, [isOrganMode, effectiveOrganKeys]);

  if (!webglReady) {
    return (
      <div className="al-3d-fallback">
        <p><strong>WebGL tidak aktif di browser ini.</strong></p>
        <p className="al-tile-sub" style={{ marginTop: 6 }}>
          Perangkat atau browser tidak mendukung rendering WebGL 3D. Kamu tetap bisa belajar semua sistem lewat daftar struktur di samping atau menu Learn by System.
        </p>
      </div>
    );
  }

  return (
    <div className="al-3d-wrap">
      {/* Layer toggles (hanya pada mode seluruh tubuh) */}
      {!isOrganMode && !hideLayerBar && (
        <div className="al-3d-layers" role="group" aria-label="Filter lapisan anatomi 3D">
          {CATALOG_SYSTEMS.map((sys) => {
            const active = !!layers[sys];
            return (
              <button
                key={sys}
                type="button"
                className={`al-3d-layer-chip${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => toggleLayer(sys)}
              >
                <span className="al-3d-dot" data-sys={sys} aria-hidden="true" />
                {LAYER_LABELS[sys] || sys}
              </button>
            );
          })}
        </div>
      )}

      {/* Info badge ringan saat mode per-organ */}
      {isOrganMode && activeOrganSizeInfo && !compact && (
        <div className="al-3d-layers" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="al-tile-sub" style={{ fontSize: '.76rem' }}>
            <i className="fa-solid fa-bolt" aria-hidden="true" style={{ color: '#f59e0b', marginRight: 5 }} />
            Mode Aset Terpisah · <strong>{activeOrganSizeInfo.count} file GLB</strong> ({activeOrganSizeInfo.formattedSize})
          </span>
          {activeOrganSizeInfo.singlePath && (
            <code style={{ fontSize: '.72rem', opacity: 0.78 }}>{activeOrganSizeInfo.singlePath}</code>
          )}
        </div>
      )}

      {/* Canvas 3D */}
      <div
        className="al-3d-canvas"
        style={{
          cursor: hoveredKey ? 'pointer' : 'grab',
          ...(compact ? { minHeight: 300, height: 320 } : {}),
        }}
      >
        <CanvasErrorBoundary onReset={handleRetry}>
          <Canvas
            dpr={[1, 2]}
            camera={{ fov: 40, near: 0.04, far: 25, position: [0, 1.02, 2.35] }}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
            onPointerMissed={() => {
              if (!isOrganMode) onSelectKey?.(null);
            }}
          >
            <color attach="background" args={['#0d1117']} />
            <CameraRig focusGoal={focusGoal} autoRotate={autoRotate} />
            {isOrganMode ? (
              loadedOrgans.length > 0 && (
                <OrganBundleScene
                  loadedItems={loadedOrgans}
                  selectedKey={selectedKey}
                  hoveredKey={hoveredKey}
                  focusTrigger={focusTrigger}
                  highlightSingle={highlightSingle}
                  highlightColor={highlightColor}
                  onHoverKey={setHoveredKey}
                  onSelectKey={onSelectKey}
                  onBoundsResolved={handleBoundsResolved}
                />
              )
            ) : (
              gltf && (
                <AnatomyScene
                  gltf={gltf}
                  sex={sex}
                  layers={layers}
                  selectedKey={selectedKey}
                  hoveredKey={hoveredKey}
                  isolateSelected={isolateSelected}
                  focusTrigger={focusTrigger}
                  onHoverKey={setHoveredKey}
                  onSelectKey={onSelectKey}
                  onBoundsResolved={handleBoundsResolved}
                />
              )
            )}
          </Canvas>
        </CanvasErrorBoundary>

        {hoveredLabel && !compact && (
          <div className="al-3d-hover-label" role="status">
            {hoveredLabel}
          </div>
        )}

        {loading && (
          <div className="al-3d-loading" role="status">
            <div className="al-3d-spinner" aria-hidden="true" />
            <span>
              {isOrganMode
                ? `Memuat file organ 3D (${activeOrganSizeInfo?.formattedSize || ''})…`
                : `Memuat model seluruh tubuh (${sex === 'female' ? 'Wanita' : 'Pria'})…`}
            </span>
          </div>
        )}

        {error && !loading && (
          <div className="al-3d-loading al-3d-loading--err" role="alert">
            <p style={{ margin: '0 0 10px' }}>{error}</p>
            <button type="button" className="al-btn al-btn-primary" onClick={handleRetry}>
              Coba Muat Ulang
            </button>
          </div>
        )}
      </div>

      {/* Kontrol kamera cepat */}
      <div className="al-3d-controls-bar">
        <div className="al-3d-presets" role="group" aria-label="Sudut pandang kamera 3D">
          {Object.entries(CAMERA_PRESETS).map(([k, p]) => (
            <button key={k} type="button" className="al-3d-mini-btn" onClick={() => applyPreset(k)}>
              {p.label}
            </button>
          ))}
        </div>
        {!isOrganMode && onToggleIsolate && (
          <button
            type="button"
            className={`al-3d-mini-btn${isolateSelected ? ' is-active' : ''}`}
            disabled={!selectedKey}
            onClick={onToggleIsolate}
            title="Buat organ lain transparan agar struktur terpilih terlihat jelas"
          >
            <i className="fa-solid fa-eye" aria-hidden="true" /> {isolateSelected ? 'Isolasi Aktif' : 'Isolasi / X-Ray'}
          </button>
        )}
      </div>

      {!compact && (
        <p className="al-3d-hint">
          <i className="fa-solid fa-hand-pointer" aria-hidden="true" /> Geser untuk putar · Cubit/scroll untuk zoom · Ketuk struktur untuk melihat detail modul IBD.
        </p>
      )}
    </div>
  );
}
