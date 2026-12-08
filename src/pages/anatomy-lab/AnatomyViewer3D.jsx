// src/pages/anatomy-lab/AnatomyViewer3D.jsx
// Viewer 3D murni Three.js + @react-three/fiber 9 (tanpa drei) untuk Open Anatomy 3D & Split Organ Assets.
// Mendukung dua arsitektur pemuatan:
//   1. viewMode="organ" (Cepat & Hemat Kuota): memuat HANYA 1 atau beberapa file organ spesifik
//      dari public/anatomy-lab/organs/{system}/{meshKey}.glb lewat loadOrganModel.js.
//      Otomatis menyertakan bundel konteks anatomis (misal katup jantung di dalam 4 ruang jantung X-ray)
//      dan melakukan segmentasi organel berwarna + nama ilmiah Latin pada model sel & histologi.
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
import {
  findSubpartMeta,
  getScientificBaseColor,
  getSubpartsConfig,
  HIGHLIGHT_YELLOW,
  HIGHLIGHT_YELLOW_EMISSIVE,
  isMeshSelectedForTarget,
  resolveOrganContextKeys,
} from '../../lib/anatomy3d/organContextBundles';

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

function getMeshMaterialParams(entry, meshKeyOverride = null) {
  const key = meshKeyOverride || entry?.key || null;
  const color = getScientificBaseColor(key, entry?.color || '#cbd5e1');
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

/**
 * Memecah mesh tunggal (misal cell_animal.glb, cell_neuron.glb, organ_heart_isolated.glb)
 * menjadi beberapa THREE.Mesh per sub-bagian organel/wilayah berdasarkan fungsi classify(nx, ny, nz)
 * dengan mempartisi triangle index buffer (geometry.index). Sangat cepat (<2 ms) dan hemat memori.
 */
function partitionMeshBySpatialConfig(sourceMesh, parentKey, subConfig) {
  const geom = sourceMesh.geometry;
  const posAttr = geom?.attributes?.position;
  if (!geom || !posAttr || !subConfig?.parts?.length || typeof subConfig.classify !== 'function') {
    return null;
  }

  geom.computeBoundingBox();
  const bbox = geom.boundingBox;
  if (!bbox || bbox.isEmpty()) return null;

  const center = bbox.getCenter(new THREE.Vector3());
  const size = bbox.getSize(new THREE.Vector3());
  const halfX = Math.max(size.x * 0.5, 1e-5);
  const halfY = Math.max(size.y * 0.5, 1e-5);
  const halfZ = Math.max(size.z * 0.5, 1e-5);

  const buckets = new Map();
  for (const part of subConfig.parts) {
    buckets.set(part.subKey, []);
  }
  const fallbackSubKey = subConfig.parts[0].subKey;

  const indexAttr = geom.index;
  const triCount = indexAttr ? Math.floor(indexAttr.count / 3) : Math.floor(posAttr.count / 3);

  for (let t = 0; t < triCount; t += 1) {
    const i0 = indexAttr ? indexAttr.getX(t * 3) : t * 3;
    const i1 = indexAttr ? indexAttr.getX(t * 3 + 1) : t * 3 + 1;
    const i2 = indexAttr ? indexAttr.getX(t * 3 + 2) : t * 3 + 2;

    const cx = (posAttr.getX(i0) + posAttr.getX(i1) + posAttr.getX(i2)) / 3;
    const cy = (posAttr.getY(i0) + posAttr.getY(i1) + posAttr.getY(i2)) / 3;
    const cz = (posAttr.getZ(i0) + posAttr.getZ(i1) + posAttr.getZ(i2)) / 3;

    const nx = (cx - center.x) / halfX;
    const ny = (cy - center.y) / halfY;
    const nz = (cz - center.z) / halfZ;

    const chosen = subConfig.classify(nx, ny, nz);
    const list = buckets.get(chosen) || buckets.get(fallbackSubKey);
    list.push(i0, i1, i2);
  }

  const baseMat = Array.isArray(sourceMesh.material) ? sourceMesh.material[0] : sourceMesh.material;
  const baseMap = baseMat?.map || null;
  const indexArrayCtor = posAttr.count > 65535 ? Uint32Array : Uint16Array;

  const container = new THREE.Group();
  container.name = `${sourceMesh.name || parentKey}_segmented`;
  container.position.copy(sourceMesh.position);
  container.quaternion.copy(sourceMesh.quaternion);
  container.scale.copy(sourceMesh.scale);

  const createdMeshes = [];
  for (const part of subConfig.parts) {
    const indices = buckets.get(part.subKey);
    if (!indices || indices.length === 0) continue;

    const subGeom = new THREE.BufferGeometry();
    subGeom.setAttribute('position', posAttr);
    if (geom.attributes.normal) subGeom.setAttribute('normal', geom.attributes.normal);
    if (geom.attributes.uv) subGeom.setAttribute('uv', geom.attributes.uv);
    subGeom.setIndex(new THREE.BufferAttribute(new indexArrayCtor(indices), 1));
    subGeom.computeBoundingSphere();

    const subMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(part.color),
      map: baseMap || null,
      roughness: 0.36,
      metalness: 0.08,
      emissive: new THREE.Color(part.color),
      emissiveIntensity: 0.12,
      side: THREE.DoubleSide,
    });

    const subMesh = new THREE.Mesh(subGeom, subMat);
    subMesh.name = part.subKey;
    subMesh.userData.anatomyKey = part.subKey;
    subMesh.userData.parentOrganKey = parentKey;
    subMesh.userData.subpartMeta = part;
    subMesh.userData.baseColor = part.color;
    subMesh.userData.isSegmentedSubpart = true;
    container.add(subMesh);
    createdMeshes.push(subMesh);
  }

  return { container, createdMeshes };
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
 * Menormalisasi posisi & skala ke tengah panggung serta menerapkan:
 *   - Sorotan kuning terang (#facc15) murni pada struktur/sub-bagian yang sedang dipilih.
 *   - Efek X-Ray transparan (opacity 0.24) pada struktur konteks sekitar agar bagian dalam
 *     (seperti katup trikuspid/mitral di dalam jantung atau retina di dalam mata) terlihat sangat jelas.
 *   - Segmentasi sub-bagian berwarna ilmiah + pin interaktif pada sel, DNA, dan histologi gigi.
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
  highlightColor = HIGHLIGHT_YELLOW,
}) {
  const downPosRef = useRef(null);

  const prepared = useMemo(() => {
    if (!loadedItems || loadedItems.length === 0) return null;
    const group = new THREE.Group();
    const meshMap = new Map();
    const pulseList = [];
    const pinMarkers = [];

    const registerMeshKey = (key, meshObj) => {
      if (!key) return;
      if (!meshMap.has(key)) meshMap.set(key, []);
      meshMap.get(key).push(meshObj);
    };

    for (const item of loadedItems) {
      if (!item?.scene) continue;
      const cloned = item.scene.clone(true);
      const itemEntry = item.entry || CATALOG_BY_KEY[item.meshKey] || null;
      const preserveMat = Boolean(itemEntry?.preserveMaterials);
      const isDynamicPhysio = item.meshKey?.startsWith('physio_');
      const subConfig = getSubpartsConfig(item.meshKey);

      if (subConfig && subConfig.mode === 'spatial') {
        const meshesToSegment = [];
        cloned.traverse((obj) => {
          if (obj.isMesh) meshesToSegment.push(obj);
        });

        for (const origMesh of meshesToSegment) {
          const parentNode = origMesh.parent || cloned;
          const partitioned = partitionMeshBySpatialConfig(origMesh, item.meshKey, subConfig);
          if (partitioned && partitioned.createdMeshes.length > 0) {
            parentNode.remove(origMesh);
            parentNode.add(partitioned.container);
            for (const subM of partitioned.createdMeshes) {
              registerMeshKey(subM.userData.anatomyKey, subM);
              registerMeshKey(item.meshKey, subM);
            }
          }
        }

        for (const part of subConfig.parts) {
          if (Array.isArray(part.markerPos) && part.markerPos.length === 3) {
            pinMarkers.push({
              subKey: part.subKey,
              parentKey: item.meshKey,
              color: part.color,
              localOffset: part.markerPos,
            });
          }
        }
      } else if (subConfig && subConfig.mode === 'submesh') {
        cloned.traverse((obj) => {
          if (!obj.isMesh) return;
          const rawName = obj.name || '';
          const mappedSubKey =
            subConfig.meshNameMap?.[rawName] ||
            subConfig.meshNameMap?.[rawName.toLowerCase()] ||
            subConfig.parts[0]?.subKey ||
            item.meshKey;
          const partMeta =
            subConfig.parts.find((p) => p.subKey === mappedSubKey) || subConfig.parts[0];
          const baseColor = partMeta?.color || '#38bdf8';

          obj.material = new THREE.MeshStandardMaterial({
            color: new THREE.Color(baseColor),
            roughness: 0.36,
            metalness: 0.06,
            emissive: new THREE.Color(baseColor),
            emissiveIntensity: 0.08,
            vertexColors: false,
            side: THREE.DoubleSide,
          });

          obj.userData.anatomyKey = mappedSubKey;
          obj.userData.parentOrganKey = item.meshKey;
          obj.userData.subpartMeta = partMeta;
          obj.userData.baseColor = baseColor;
          obj.userData.isSegmentedSubpart = true;

          registerMeshKey(mappedSubKey, obj);
          registerMeshKey(item.meshKey, obj);
        });
      } else {
        cloned.traverse((obj) => {
          if (!obj.isMesh) return;
          const rawName = obj.name || item.meshKey;
          const resolvedKey = CATALOG_BY_KEY[rawName] ? rawName : item.meshKey;
          const meshEntry = CATALOG_BY_KEY[resolvedKey] || itemEntry;
          const scientificColor = getScientificBaseColor(resolvedKey, meshEntry?.color || '#38bdf8');

          if (preserveMat && obj.material) {
            obj.material = Array.isArray(obj.material)
              ? obj.material.map((m) => m.clone())
              : obj.material.clone();
          } else {
            const params = getMeshMaterialParams(meshEntry, resolvedKey);
            obj.material = new THREE.MeshStandardMaterial({
              ...params,
              color: new THREE.Color(scientificColor),
              emissive: new THREE.Color('#000000'),
              emissiveIntensity: 0,
              side: THREE.DoubleSide,
            });
          }

          obj.userData.anatomyKey = resolvedKey;
          obj.userData.parentOrganKey = item.meshKey;
          obj.userData.preserveMaterials = preserveMat;
          obj.userData.isDynamicPhysio = isDynamicPhysio;
          obj.userData.baseColor = scientificColor;

          registerMeshKey(resolvedKey, obj);
          if (resolvedKey !== item.meshKey) {
            registerMeshKey(item.meshKey, obj);
          }

          if (isDynamicPhysio && !Array.isArray(obj.material) && obj.material?.emissive) {
            pulseList.push(obj);
          }
        });
      }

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

    const worldPins = pinMarkers.map((pin) => ({
      ...pin,
      position: [
        pin.localOffset[0],
        0.92 + pin.localOffset[1],
        pin.localOffset[2],
      ],
    }));

    return { rootGroup: group, meshMap, pulseList, worldPins };
  }, [loadedItems]);

  // Dispose cloned geometries/materials on unmount or change
  useEffect(() => {
    const rootGroup = prepared?.rootGroup;
    if (!rootGroup) return undefined;
    return () => {
      rootGroup.traverse((obj) => {
        if (obj.isMesh) {
          if (obj.userData?.isSegmentedSubpart && obj.geometry) {
            obj.geometry.dispose();
          }
          if (obj.material) {
            if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
            else obj.material.dispose();
          }
        }
      });
    };
  }, [prepared]);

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

  // Update highlight kuning (#facc15) & X-ray konteks transparan saat hover / selected
  useEffect(() => {
    if (!prepared) return;
    const multiCount = loadedItems?.length || 1;
    const isSubpartSelection = Boolean(selectedKey && selectedKey.includes('__'));

    let anyMeshMatchesSelection = false;
    if (selectedKey) {
      prepared.rootGroup.traverse((obj) => {
        if (!obj.isMesh) return;
        const key = obj.userData.anatomyKey;
        const parentKey = obj.userData.parentOrganKey;
        if (isSubpartSelection) {
          if (key === selectedKey) anyMeshMatchesSelection = true;
        } else if (isMeshSelectedForTarget(key, parentKey, selectedKey)) {
          anyMeshMatchesSelection = true;
        }
      });
    }

    const totalDistinctKeys = prepared.meshMap.size;
    const shouldIsolateContext =
      anyMeshMatchesSelection && (multiCount > 1 || isSubpartSelection || totalDistinctKeys > 1);

    prepared.rootGroup.traverse((obj) => {
      if (!obj.isMesh || !obj.material || Array.isArray(obj.material)) return;
      const key = obj.userData.anatomyKey;
      const parentKey = obj.userData.parentOrganKey;

      let isSelected = false;
      if (selectedKey) {
        if (isSubpartSelection) {
          isSelected = key === selectedKey;
        } else if (multiCount > 1 || highlightSingle) {
          isSelected = isMeshSelectedForTarget(key, parentKey, selectedKey);
        }
      }

      const isHovered = key === hoveredKey || (!hoveredKey?.includes('__') && parentKey === hoveredKey);
      const mat = obj.material;
      const baseColor = obj.userData.baseColor || '#38bdf8';
      const prevTransparent = mat.transparent;
      const prevDepthWrite = mat.depthWrite;

      if (isSelected) {
        if (mat.color) mat.color.set(highlightColor || HIGHLIGHT_YELLOW);
        if (mat.emissive) {
          mat.emissive.set(HIGHLIGHT_YELLOW_EMISSIVE);
          mat.emissiveIntensity = 0.56;
        }
        mat.transparent = false;
        mat.opacity = 1.0;
        mat.depthWrite = true;
        obj.renderOrder = 10;
      } else if (isHovered) {
        if (mat.color) mat.color.set(baseColor);
        if (mat.emissive) {
          mat.emissive.set('#38bdf8');
          mat.emissiveIntensity = 0.35;
        }
        mat.transparent = shouldIsolateContext;
        mat.opacity = shouldIsolateContext ? 0.52 : 1.0;
        mat.depthWrite = !shouldIsolateContext;
        obj.renderOrder = 5;
      } else {
        if (mat.color) mat.color.set(baseColor);
        if (mat.emissive && !obj.userData.isDynamicPhysio) {
          if (obj.userData.isSegmentedSubpart && !shouldIsolateContext) {
            mat.emissive.set(baseColor);
            mat.emissiveIntensity = 0.1;
          } else {
            mat.emissive.set('#000000');
            mat.emissiveIntensity = 0;
          }
        }
        if (shouldIsolateContext) {
          mat.transparent = true;
          mat.opacity = obj.userData.isSegmentedSubpart ? 0.28 : 0.22;
          mat.depthWrite = false;
          obj.renderOrder = 1;
        } else {
          mat.transparent = false;
          mat.opacity = 1.0;
          mat.depthWrite = true;
          obj.renderOrder = 2;
        }
      }
      if (mat.transparent !== prevTransparent || mat.depthWrite !== prevDepthWrite) {
        mat.needsUpdate = true;
      }
    });
  }, [prepared, selectedKey, hoveredKey, loadedItems, highlightSingle, highlightColor]);

  // Arahkan kamera otomatis ke organ atau struktur terpilih
  useEffect(() => {
    if (!prepared) return;
    const targetMeshes = (selectedKey && prepared.meshMap.get(selectedKey)) || null;
    const box = new THREE.Box3();
    if (
      targetMeshes &&
      targetMeshes.length > 0 &&
      ((loadedItems?.length || 0) > 1 || Boolean(selectedKey?.includes('__')))
    ) {
      targetMeshes.forEach((m) => box.expandByObject(m));
    } else {
      box.setFromObject(prepared.rootGroup);
    }
    if (box.isEmpty()) return;
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const radius = Math.max(size.x, size.y, size.z, 0.24);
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
      <ambientLight intensity={0.78} />
      <hemisphereLight args={['#e0f2fe', '#1e293b', 0.82]} />
      <directionalLight position={[2.2, 2.8, 2.6]} intensity={1.35} />
      <directionalLight position={[-2.2, 1.4, -2.0]} intensity={0.68} />
      <directionalLight position={[0, -1.2, 1.8]} intensity={0.38} />

      {prepared?.rootGroup && (
        <primitive
          object={prepared.rootGroup}
          onPointerDown={handlePointerDown}
          onClick={handleMeshClick}
          onPointerOver={handleMeshOver}
          onPointerOut={handleMeshOut}
        />
      )}

      {prepared?.worldPins?.length > 0 && (
        <group name="anatomy-subpart-pins">
          {prepared.worldPins.map((pin) => {
            const isSelected = selectedKey === pin.subKey;
            const isHovered = hoveredKey === pin.subKey;
            return (
              <mesh
                key={pin.subKey}
                position={pin.position}
                renderOrder={15}
                onPointerDown={handlePointerDown}
                onClick={(e) => {
                  e.stopPropagation();
                  const start = downPosRef.current;
                  if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 7) return;
                  onSelectKey?.(pin.subKey);
                }}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  onHoverKey?.(pin.subKey);
                }}
                onPointerOut={() => onHoverKey?.(null)}
              >
                <sphereGeometry args={[isSelected ? 0.042 : isHovered ? 0.036 : 0.028, 20, 20]} />
                <meshStandardMaterial
                  color={isSelected ? HIGHLIGHT_YELLOW : pin.color}
                  emissive={isSelected ? HIGHLIGHT_YELLOW_EMISSIVE : isHovered ? '#38bdf8' : pin.color}
                  emissiveIntensity={isSelected ? 0.85 : isHovered ? 0.55 : 0.35}
                  roughness={0.25}
                />
              </mesh>
            );
          })}
        </group>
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
      const params = getMeshMaterialParams(entry, key);
      const mat = new THREE.MeshStandardMaterial({
        ...params,
        emissive: new THREE.Color('#000000'),
        emissiveIntensity: 0,
      });
      obj.material = mat;
      obj.userData.anatomyKey = key;
      obj.userData.anatomySystem = entry?.system || 'organs';
      obj.userData.baseColor = params.color;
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
      const prevTransparent = mat.transparent;
      const prevDepthWrite = mat.depthWrite;

      if (isSelected) {
        mat.color.set(HIGHLIGHT_YELLOW);
        mat.emissive.set(HIGHLIGHT_YELLOW_EMISSIVE);
        mat.emissiveIntensity = 0.58;
        mat.transparent = false;
        mat.opacity = 1;
        mat.depthWrite = true;
      } else if (isHovered) {
        mat.color.set(obj.userData.baseColor || '#cbd5e1');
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
        mat.color.set(obj.userData.baseColor || '#cbd5e1');
        mat.emissive.set('#000000');
        mat.emissiveIntensity = 0;
        if (isolating && sys !== 'skin') {
          mat.transparent = true;
          mat.opacity = 0.15;
          mat.depthWrite = false;
        } else {
          mat.transparent = obj.userData.baseTransparent;
          mat.opacity = obj.userData.baseOpacity;
          mat.depthWrite = obj.userData.baseDepthWrite;
        }
      }
      if (mat.transparent !== prevTransparent || mat.depthWrite !== prevDepthWrite) {
        mat.needsUpdate = true;
      }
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
                  color={isSelected ? HIGHLIGHT_YELLOW : joint.color || '#ff9a3c'}
                  emissive={isSelected ? HIGHLIGHT_YELLOW_EMISSIVE : isHovered ? '#38bdf8' : '#7c2d12'}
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
  highlightColor = HIGHLIGHT_YELLOW,
  autoContext = true, // otomatis muat bundel konteks organ (mis. katup di dalam 4 ruang jantung)
  hideScientificLegend = false,
}) {
  const [layers, setLayers] = useState(DEFAULT_LAYERS);
  const [modelState, setModelState] = useState({ sex: null, nonce: -1, gltf: null, error: null });
  const [organState, setOrganState] = useState({ sig: '', items: [], loading: false, error: null });
  const [hoveredKey, setHoveredKey] = useState(null);
  const [subpartSelection, setSubpartSelection] = useState({ parentSelectedKey: null, subKey: null });
  const [focusGoal, setFocusGoal] = useState(null);
  const [reloadNonce, setReloadNonce] = useState(0);
  const goalSeqRef = useRef(0);
  const webglReady = useMemo(() => canUseWebGL(), []);

  const localSubpartKey =
    subpartSelection.parentSelectedKey === selectedKey ? subpartSelection.subKey : null;
  const effectiveSelectedKey = localSubpartKey || selectedKey;

  // Daftar meshKey aktif ketika viewMode === 'organ' (dengan auto-context anatomis)
  const effectiveOrganKeys = useMemo(() => {
    if (viewMode !== 'organ') return [];
    const baseSelected = selectedKey && selectedKey.includes('__')
      ? selectedKey.split('__')[0]
      : selectedKey;
    const raw = Array.isArray(organKeys) && organKeys.length > 0
      ? organKeys
      : (baseSelected ? [baseSelected] : ['heart']);
    const expanded = autoContext ? resolveOrganContextKeys(raw, baseSelected) : raw;
    return [...new Set(expanded.filter((k) => k && CATALOG_BY_KEY[k]?.assetPath))];
  }, [viewMode, organKeys, selectedKey, autoContext]);

  const activeSubpartsConfig = (() => {
    if (viewMode !== 'organ') return null;
    for (const k of effectiveOrganKeys) {
      const cfg = getSubpartsConfig(k);
      if (cfg) return { meshKey: k, ...cfg };
    }
    return null;
  })();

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

  const clearLocalSubpart = useCallback(() => {
    setSubpartSelection({ parentSelectedKey: selectedKey, subKey: null });
  }, [selectedKey]);

  const handleInternalSelectKey = useCallback((key) => {
    if (key && key.includes('__')) {
      setSubpartSelection((prev) => ({
        parentSelectedKey: selectedKey,
        subKey: prev.parentSelectedKey === selectedKey && prev.subKey === key ? null : key,
      }));
      return;
    }
    setSubpartSelection({ parentSelectedKey: selectedKey, subKey: null });
    onSelectKey?.(key);
  }, [onSelectKey, selectedKey]);

  const handleHoverKey = useCallback((nextKey) => {
    setHoveredKey((prev) => (prev === nextKey ? prev : nextKey));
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
    if (isOrganMode) {
      effectiveOrganKeys.forEach((k) => clearOrganModelCache(k));
    } else {
      clearAnatomyModelCache(sex);
    }
    setReloadNonce((n) => n + 1);
  };

  const hoveredSubpart = useMemo(() => findSubpartMeta(hoveredKey), [hoveredKey]);
  const selectedSubpart = useMemo(() => findSubpartMeta(effectiveSelectedKey), [effectiveSelectedKey]);

  const hoveredLabel = useMemo(() => {
    if (!hoveredKey) return null;
    if (hoveredSubpart) {
      return `${hoveredSubpart.nameId} (${hoveredSubpart.nameLatin})`;
    }
    return labelResolver?.(hoveredKey) || CATALOG_BY_KEY[hoveredKey]?.label || hoveredKey;
  }, [hoveredKey, hoveredSubpart, labelResolver]);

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
            <i className="fa-solid fa-bolt" aria-hidden="true" style={{ color: HIGHLIGHT_YELLOW, marginRight: 5 }} />
            Mode Aset Terpisah · <strong>{activeOrganSizeInfo.count} file GLB</strong> ({activeOrganSizeInfo.formattedSize})
            {effectiveOrganKeys.length > 1 && effectiveSelectedKey && (
              <span style={{ marginLeft: 8, color: HIGHLIGHT_YELLOW, fontWeight: 700 }}>
                · Sorotan Kuning Aktif (X-Ray Konteks)
              </span>
            )}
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
            dpr={[1, 1.5]}
            camera={{ fov: 40, near: 0.04, far: 25, position: [0, 1.02, 2.35] }}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
            onPointerMissed={() => {
              if (localSubpartKey) {
                clearLocalSubpart();
              } else if (!isOrganMode) {
                onSelectKey?.(null);
              }
            }}
          >
            <color attach="background" args={['#0d1117']} />
            <CameraRig focusGoal={focusGoal} autoRotate={autoRotate} />
            {isOrganMode ? (
              loadedOrgans.length > 0 && (
                <OrganBundleScene
                  loadedItems={loadedOrgans}
                  selectedKey={effectiveSelectedKey}
                  hoveredKey={hoveredKey}
                  focusTrigger={focusTrigger}
                  highlightSingle={highlightSingle}
                  highlightColor={highlightColor}
                  onHoverKey={handleHoverKey}
                  onSelectKey={handleInternalSelectKey}
                  onBoundsResolved={handleBoundsResolved}
                />
              )
            ) : (
              gltf && (
                <AnatomyScene
                  gltf={gltf}
                  sex={sex}
                  layers={layers}
                  selectedKey={effectiveSelectedKey}
                  hoveredKey={hoveredKey}
                  isolateSelected={isolateSelected}
                  focusTrigger={focusTrigger}
                  onHoverKey={handleHoverKey}
                  onSelectKey={handleInternalSelectKey}
                  onBoundsResolved={handleBoundsResolved}
                />
              )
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
        {localSubpartKey && (
          <button
            type="button"
            className="al-3d-mini-btn is-active"
            onClick={clearLocalSubpart}
            title="Tampilkan kembali seluruh organel dengan warna ilmiah masing-masing"
          >
            <i className="fa-solid fa-layer-group" aria-hidden="true" /> Tampilkan Semua Warna
          </button>
        )}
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

      {/* Legenda Interaktif Warna Ilmiah & Nama Latin untuk Sel / Histologi / Organ High-Detail */}
      {isOrganMode && !hideScientificLegend && activeSubpartsConfig && (
        <div
          className="al-3d-subparts-panel"
          style={{
            marginTop: 8,
            padding: '10px 12px',
            borderRadius: 12,
            background: 'rgba(15, 23, 42, 0.85)',
            border: '1px solid rgba(148, 163, 184, 0.22)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 6,
              marginBottom: 8,
            }}
          >
            <span style={{ fontSize: '.76rem', fontWeight: 700, color: '#e2e8f0' }}>
              <i className="fa-solid fa-palette" aria-hidden="true" style={{ color: HIGHLIGHT_YELLOW, marginRight: 6 }} />
              {activeSubpartsConfig.title}
            </span>
            <span style={{ fontSize: '.7rem', color: '#94a3b8' }}>
              Klik bagian/pin 3D untuk sorot <strong style={{ color: HIGHLIGHT_YELLOW }}>Kuning #facc15</strong>
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: 6,
            }}
          >
            {activeSubpartsConfig.parts.map((part) => {
              const isPartActive = effectiveSelectedKey === part.subKey;
              return (
                <button
                  key={part.subKey}
                  type="button"
                  onClick={() => handleInternalSelectKey(part.subKey)}
                  onMouseEnter={() => setHoveredKey(part.subKey)}
                  onMouseLeave={() => setHoveredKey(null)}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 8,
                    padding: '7px 9px',
                    borderRadius: 9,
                    textAlign: 'left',
                    cursor: 'pointer',
                    background: isPartActive ? 'rgba(250, 204, 21, 0.16)' : 'rgba(30, 41, 59, 0.72)',
                    border: isPartActive
                      ? `1.5px solid ${HIGHLIGHT_YELLOW}`
                      : '1px solid rgba(148, 163, 184, 0.18)',
                    color: '#f8fafc',
                    transition: 'background 0.15s ease, border-color 0.15s ease',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      marginTop: 3,
                      flexShrink: 0,
                      background: isPartActive ? HIGHLIGHT_YELLOW : part.color,
                      boxShadow: isPartActive ? `0 0 8px ${HIGHLIGHT_YELLOW}` : 'none',
                    }}
                  />
                  <span style={{ display: 'block', lineHeight: 1.28 }}>
                    <strong style={{ display: 'block', fontSize: '.75rem', color: isPartActive ? HIGHLIGHT_YELLOW : '#f1f5f9' }}>
                      {part.nameId}
                    </strong>
                    <em style={{ display: 'block', fontSize: '.69rem', color: '#94a3b8' }}>
                      {part.nameLatin}
                    </em>
                  </span>
                </button>
              );
            })}
          </div>

          {selectedSubpart && (
            <div
              style={{
                marginTop: 8,
                padding: '7px 10px',
                borderRadius: 8,
                background: 'rgba(250, 204, 21, 0.1)',
                borderLeft: `3px solid ${HIGHLIGHT_YELLOW}`,
                fontSize: '.74rem',
                color: '#fef08a',
              }}
            >
              <strong>{selectedSubpart.nameId}</strong> (<em>{selectedSubpart.nameLatin}</em>): {selectedSubpart.role}
            </div>
          )}
        </div>
      )}

      {!compact && (
        <p className="al-3d-hint">
          <i className="fa-solid fa-hand-pointer" aria-hidden="true" /> Geser untuk putar · Cubit/scroll untuk zoom · Ketuk struktur untuk sorot kuning (#facc15) & detail nama ilmiah.
        </p>
      )}
    </div>
  );
}
