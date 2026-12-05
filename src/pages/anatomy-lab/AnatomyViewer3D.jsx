// src/pages/anatomy-lab/AnatomyViewer3D.jsx
// Viewer 3D murni Three.js + @react-three/fiber 9 (tanpa drei) untuk Open Anatomy 3D.
// Catatan teknis GLB Open Anatomy 3D:
//   - Semua 128–133 mesh di GLB tidak membawa material sendiri (materials: []), sehingga setiap mesh diberi
//     MeshStandardMaterial dari warna katalog (openAnatomyCatalog.json).
//   - Layer `skin` dibuat semi-transparan & non-blocking raycast saat layer dalam aktif, supaya pengguna
//     langsung bisa klik organ/tulang di dalamnya tanpa terhalang permukaan kulit.
//   - 12 titik sendi (`system: 'joints'`) bukan mesh, melainkan koordinat anchor/anchorFemale di katalog.
import { Component, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  CATALOG_BY_KEY,
  CATALOG_SYSTEMS,
  LAYER_LABELS,
  OPEN_ANATOMY_CATALOG,
} from '../../lib/anatomy3d/catalog';
import { canUseWebGL, clearAnatomyModelCache, loadAnatomyModel } from '../../lib/anatomy3d/loadAnatomyModel';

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
  if (sys === 'skeleton') return { color, roughness: 0.56, metalness: 0.05 };
  if (sys === 'muscles') return { color, roughness: 0.62, metalness: 0.04 };
  if (sys === 'vessels') return { color, roughness: 0.36, metalness: 0.09 };
  if (sys === 'nerves') return { color, roughness: 0.44, metalness: 0.06 };
  return { color, roughness: 0.42, metalness: 0.06 };
}

function CameraRig({ focusGoal, onFocusDone }) {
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
    controls.minDistance = 0.28;
    controls.maxDistance = 4.2;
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

  // Siapkan kloning scene + material katalog setiap kali gltf/sex berganti (murni, tanpa mutasi ref saat render)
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

  // Dispose material kloning saat unmount / ganti model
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

  // Sinkronkan visibilitas layer, highlight hover/selected, dan mode isolasi/X-ray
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

      // Pastikan struktur yang dipilih selalu tampil walau layernya sedang dimatikan
      obj.visible = isSelected || !!layers[sys];

      // Jangan biarkan kulit menghalangi klik organ/tulang ketika layer dalam juga aktif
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

  // Hitung bounding box struktur terpilih supaya kamera bisa fokus halus ketika focusTrigger berubah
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
      if (dist > 7) return; // Abaikan jika pengguna sedang menggeser orbit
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

      {/* 12 hotspot sendi (tidak ada mesh di GLB — koordinat diambil dari openAnatomyCatalog.json) */}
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
  sex = 'male',
  selectedKey = null,
  onSelectKey,
  labelResolver,
  isolateSelected = false,
  onToggleIsolate,
  focusTrigger = 0,
}) {
  const [layers, setLayers] = useState(DEFAULT_LAYERS);
  const [modelState, setModelState] = useState({ sex: null, nonce: -1, gltf: null, error: null });
  const [hoveredKey, setHoveredKey] = useState(null);
  const [focusGoal, setFocusGoal] = useState(null);
  const [reloadNonce, setReloadNonce] = useState(0);
  const goalSeqRef = useRef(0);
  const webglReady = useMemo(() => canUseWebGL(), []);

  // Muat model saat sex atau reloadNonce berubah (state diupdate hanya dari callback async)
  useEffect(() => {
    if (!webglReady) return undefined;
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
  }, [sex, reloadNonce, webglReady]);

  const loading = webglReady && (modelState.sex !== sex || modelState.nonce !== reloadNonce);
  const gltf = !loading ? modelState.gltf : null;
  const error = !loading ? modelState.error : null;

  const handleBoundsResolved = useCallback((_key, center, radius) => {
    const dist = Math.min(Math.max(radius * 2.75, 0.55), 2.1);
    const zOffset = center.z < -0.05 ? -dist : dist;
    goalSeqRef.current += 1;
    setFocusGoal({
      pos: [center.x, center.y + 0.04, center.z + zOffset],
      target: [center.x, center.y, center.z],
      seq: goalSeqRef.current,
    });
  }, []);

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
    clearAnatomyModelCache(sex);
    setReloadNonce((n) => n + 1);
  };

  const hoveredLabel = hoveredKey
    ? (labelResolver?.(hoveredKey) || CATALOG_BY_KEY[hoveredKey]?.label || hoveredKey)
    : null;

  if (!webglReady) {
    return (
      <div className="al-3d-fallback">
        <p><strong>WebGL tidak aktif di browser ini.</strong></p>
        <p className="al-tile-sub" style={{ marginTop: 6 }}>
          Perangkat atau browser tidak mendukung rendering WebGL 3D. Kamu tetap bisa belajar semua 9 sistem lewat daftar struktur di samping atau menu Learn by System.
        </p>
      </div>
    );
  }

  return (
    <div className="al-3d-wrap">
      {/* Layer toggles */}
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

      {/* Canvas 3D */}
      <div
        className="al-3d-canvas"
        style={{ cursor: hoveredKey ? 'pointer' : 'grab' }}
      >
        <CanvasErrorBoundary onReset={handleRetry}>
          <Canvas
            dpr={[1, 2]}
            camera={{ fov: 40, near: 0.05, far: 25, position: [0, 1.02, 2.35] }}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
            onPointerMissed={() => onSelectKey?.(null)}
          >
            <color attach="background" args={['#0d1117']} />
            <CameraRig focusGoal={focusGoal} />
            {gltf && (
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
            )}
          </Canvas>
        </CanvasErrorBoundary>

        {hoveredLabel && (
          <div className="al-3d-hover-label" role="status">
            {hoveredLabel}
          </div>
        )}

        {loading && (
          <div className="al-3d-loading" role="status">
            <div className="al-3d-spinner" aria-hidden="true" />
            <span>Memuat model 3D ({sex === 'female' ? 'Wanita' : 'Pria'})…</span>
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

      {/* Kontrol kamera cepat (ramah HP & desktop) */}
      <div className="al-3d-controls-bar">
        <div className="al-3d-presets" role="group" aria-label="Sudut pandang kamera 3D">
          {Object.entries(CAMERA_PRESETS).map(([k, p]) => (
            <button key={k} type="button" className="al-3d-mini-btn" onClick={() => applyPreset(k)}>
              {p.label}
            </button>
          ))}
        </div>
        {onToggleIsolate && (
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

      <p className="al-3d-hint">
        <i className="fa-solid fa-hand-pointer" aria-hidden="true" /> Geser untuk putar · Cubit/scroll untuk zoom · Ketuk organ atau tulang untuk melihat detail modul IBD.
      </p>
    </div>
  );
}
