// src/pages/anatomy-lab/Explorer.jsx — route: /anatomy-lab/explorer
// Anatomy Structured (Beta) — Viewer 3D interaktif dengan mode Per-Organ (loadOrganModel.js),
// Mode Gabungan Sistem (bar Download All Assets + estimateDownloadSize), dan Mode Seluruh Tubuh (loadAnatomyModel.js).
import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import { getAllStructures, SYSTEMS } from '../../data/anatomy-lab/registry';
import {
  CATALOG_BY_KEY,
  estimateDownloadSize,
  formatBytes,
  LAYER_LABELS,
} from '../../lib/anatomy3d/catalog';
import { OPEN_ANATOMY_ATTRIBUTION } from '../../lib/anatomy3d/loadAnatomyModel';
import { loadOrganModels } from '../../lib/anatomy3d/loadOrganModel';
import AnfisDiagram2D from '../../components/quiz/AnfisDiagrams2D';
import {
  HIGHLIGHT_YELLOW,
  resolveStructure2DDiagram,
} from '../../lib/anatomy3d/organContextBundles';
import '../../styles/anatomyLab.css';

const AnatomyViewer3D = lazy(() => import('./AnatomyViewer3D'));

const QUICK_SHOWCASE_ITEMS = [
  { key: 'cell_animal', system: 'biologi-sel', label: '🧬 Sel Hewan' },
  { key: 'cell_plant', system: 'biologi-sel', label: '🌿 Sel Tumbuhan' },
  { key: 'cell_neuron', system: 'biologi-sel', label: '⚡ Neuron 3D' },
  { key: 'cell_muscle', system: 'biologi-sel', label: '💪 Sel Otot' },
  { key: 'cell_wbc', system: 'biologi-sel', label: '🛡️ Leukosit' },
  { key: 'cell_dna', system: 'biologi-sel', label: '🧬 Heliks DNA' },
  { key: 'physio_histology_tooth', system: 'fisiologi-dinamis', label: '🦷 Histologi 9 Jaringan' },
  { key: 'physio_cardio_flow', system: 'fisiologi-dinamis', label: '❤️ Alur Kardiovaskular' },
  { key: 'organ_heart_isolated', system: 'kardiovaskular', label: '🫀 Jantung High-Detail' },
  { key: 'organ_kidney_isolated', system: 'perkemihan', label: '🫘 Ginjal High-Detail' },
];

export default function Explorer() {
  const [params, setParams] = useSearchParams();
  const initialKey = params.get('key');
  const initialSystem = params.get('system') || 'all';
  const initialMode = params.get('mode') || 'single-organ'; // 'single-organ' | 'system-bundle' | 'full-body'

  const allStructures = useMemo(() => getAllStructures(), []);
  const mappedStructures = useMemo(
    () => allStructures.filter((s) => !!s.meshKey && !!CATALOG_BY_KEY[s.meshKey]?.assetPath),
    [allStructures]
  );

  const structuresByMeshKey = useMemo(() => {
    const map = new Map();
    mappedStructures.forEach((s) => {
      if (!map.has(s.meshKey)) map.set(s.meshKey, []);
      map.get(s.meshKey).push(s);
    });
    return map;
  }, [mappedStructures]);

  const [sex, setSex] = useState('male');
  const [explorerMode, setExplorerMode] = useState(initialMode);
  const [systemFilter, setSystemFilter] = useState(initialSystem);
  const [isolateSelected, setIsolateSelected] = useState(false);

  const fallbackKeyForSystem = useCallback((sysSlug) => {
    if (sysSlug && sysSlug !== 'all') {
      const firstMatch = mappedStructures.find((s) => s.systemSlug === sysSlug);
      if (firstMatch?.meshKey) return firstMatch.meshKey;
    }
    return 'heart';
  }, [mappedStructures]);

  const selectedKey = useMemo(() => {
    if (initialKey && CATALOG_BY_KEY[initialKey]) return initialKey;
    if (explorerMode === 'full-body') return null;
    return fallbackKeyForSystem(systemFilter);
  }, [initialKey, explorerMode, systemFilter, fallbackKeyForSystem]);

  const [focusTrigger, setFocusTrigger] = useState(() => (selectedKey ? 1 : 0));
  const [query, setQuery] = useState('');

  // State unduhan massal untuk mode "Gabungan Sistem"
  const [bundleReadySys, setBundleReadySys] = useState(null);
  const [bundleProgress, setBundleProgress] = useState(null);
  const [bundleDownloading, setBundleDownloading] = useState(false);

  useEffect(() => {
    document.title = 'Explorer 3D · Anatomy Structured (Beta)';
  }, []);

  const selectKey = useCallback((key, { focus = false, system } = {}) => {
    if (!key) setIsolateSelected(false);
    if (key && focus) setFocusTrigger((n) => n + 1);
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      if (key) next.set('key', key);
      else next.delete('key');
      if (system) next.set('system', system);
      return next;
    }, { replace: true });
  }, [setParams]);

  const handleSystemChange = useCallback((nextSys) => {
    setSystemFilter(nextSys);
    const isNonBodySys = nextSys === 'biologi-sel' || nextSys === 'fisiologi-dinamis';
    if (isNonBodySys && explorerMode === 'full-body') {
      setExplorerMode('single-organ');
    }
    if (nextSys !== 'all') {
      const firstInSys = mappedStructures.find((s) => s.systemSlug === nextSys);
      if (firstInSys?.meshKey) {
        const currentBelongs = selectedKey
          && (structuresByMeshKey.get(selectedKey) || []).some((st) => st.systemSlug === nextSys);
        if (!currentBelongs) {
          selectKey(firstInSys.meshKey, { focus: true, system: nextSys });
          return;
        }
      }
    }
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      if (nextSys === 'all') next.delete('system');
      else next.set('system', nextSys);
      return next;
    }, { replace: true });
  }, [explorerMode, mappedStructures, selectedKey, structuresByMeshKey, selectKey, setParams]);

  const handleQuickPick = useCallback((item) => {
    if (explorerMode === 'full-body') {
      setExplorerMode('single-organ');
    }
    setSystemFilter(item.system);
    selectKey(item.key, { focus: true, system: item.system });
  }, [explorerMode, selectKey]);

  const labelResolver = useCallback((meshKey) => {
    const matched = structuresByMeshKey.get(meshKey);
    if (matched?.length) {
      const primary = matched[0];
      return matched.length > 1
        ? `${primary.nameId} (+${matched.length - 1} struktur IBD)`
        : `${primary.nameId} (${primary.nameLatin})`;
    }
    const cat = CATALOG_BY_KEY[meshKey];
    return cat ? `${cat.label} · ${LAYER_LABELS[cat.system] || cat.system}` : meshKey;
  }, [structuresByMeshKey]);

  const quickList = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mappedStructures.filter((s) => {
      if (systemFilter !== 'all' && s.systemSlug !== systemFilter) return false;
      if (!q) return true;
      return (
        s.nameId.toLowerCase().includes(q)
        || (s.nameLatin || '').toLowerCase().includes(q)
        || (s.nameEnglish || '').toLowerCase().includes(q)
        || s.systemName.toLowerCase().includes(q)
      );
    });
  }, [mappedStructures, systemFilter, query]);

  // Daftar meshKey unik pada sistem yang sedang dipilih (untuk mode "Gabungan Sistem")
  const activeBundleSystemSlug = systemFilter === 'all' ? 'kardiovaskular' : systemFilter;
  const bundleMeshKeys = useMemo(() => {
    const list = mappedStructures
      .filter((s) => s.systemSlug === activeBundleSystemSlug && s.meshKey && CATALOG_BY_KEY[s.meshKey]?.assetPath)
      .map((s) => s.meshKey);
    return [...new Set(list)];
  }, [mappedStructures, activeBundleSystemSlug]);

  const bundleEstimate = useMemo(() => estimateDownloadSize(bundleMeshKeys), [bundleMeshKeys]);

  const handleDownloadSystemBundle = async () => {
    if (bundleDownloading || bundleMeshKeys.length === 0) return;
    setBundleDownloading(true);
    try {
      await loadOrganModels(bundleMeshKeys, {
        onProgress: (prog) => setBundleProgress(prog),
      });
      setBundleReadySys(activeBundleSystemSlug);
    } finally {
      setBundleDownloading(false);
    }
  };

  const selectedCatalog = selectedKey ? CATALOG_BY_KEY[selectedKey] || null : null;
  const selectedIbdList = selectedKey ? structuresByMeshKey.get(selectedKey) || [] : [];

  const viewerModeProp = explorerMode === 'full-body' ? 'full-body' : 'organ';
  const viewerOrganKeys = useMemo(() => {
    if (explorerMode === 'single-organ') {
      return selectedKey ? [selectedKey] : ['heart'];
    }
    if (explorerMode === 'system-bundle') {
      return bundleReadySys === activeBundleSystemSlug ? bundleMeshKeys : (selectedKey ? [selectedKey] : [bundleMeshKeys[0] || 'heart']);
    }
    return null;
  }, [explorerMode, selectedKey, bundleReadySys, activeBundleSystemSlug, bundleMeshKeys]);

  return (
    <QuizShell maxWidth={1180}>
      <div className="al-head-row" style={{ flexWrap: 'wrap', gap: 10 }}>
        <Link to="/anatomy-lab" className="al-back-link">
          <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Anatomy Structured (Beta)
        </Link>

        {/* Mode Arsitektur Aset 3D */}
        <div className="al-3d-sex-toggle" role="group" aria-label="Pilih mode pemuatan 3D">
          <button
            type="button"
            className={`al-btn al-btn-sm${explorerMode === 'single-organ' ? ' al-btn-primary' : ''}`}
            aria-pressed={explorerMode === 'single-organ'}
            onClick={() => setExplorerMode('single-organ')}
          >
            <i className="fa-solid fa-bolt" aria-hidden="true" /> Mode Per-Organ / Sel (Cepat)
          </button>
          <button
            type="button"
            className={`al-btn al-btn-sm${explorerMode === 'system-bundle' ? ' al-btn-primary' : ''}`}
            aria-pressed={explorerMode === 'system-bundle'}
            onClick={() => setExplorerMode('system-bundle')}
          >
            <i className="fa-solid fa-layer-group" aria-hidden="true" /> Mode Gabungan Sistem
          </button>
          <button
            type="button"
            className={`al-btn al-btn-sm${explorerMode === 'full-body' ? ' al-btn-primary' : ''}`}
            aria-pressed={explorerMode === 'full-body'}
            onClick={() => setExplorerMode('full-body')}
          >
            <i className="fa-solid fa-person" aria-hidden="true" /> Lihat Seluruh Tubuh
          </button>
        </div>

        {explorerMode === 'full-body' && (
          <div className="al-3d-sex-toggle" role="group" aria-label="Pilih model tubuh 3D">
            <button
              type="button"
              className={`al-btn al-btn-sm${sex === 'male' ? ' al-btn-primary' : ''}`}
              aria-pressed={sex === 'male'}
              onClick={() => setSex('male')}
            >
              <i className="fa-solid fa-mars" aria-hidden="true" /> Model Pria
            </button>
            <button
              type="button"
              className={`al-btn al-btn-sm${sex === 'female' ? ' al-btn-primary' : ''}`}
              aria-pressed={sex === 'female'}
              onClick={() => setSex('female')}
            >
              <i className="fa-solid fa-venus" aria-hidden="true" /> Model Wanita
            </button>
          </div>
        )}
      </div>

      <span className="qz-eyebrow">ANATOMY STRUCTURED · EXPLORER 3D</span>
      <h1 className="qz-heading">
        Anatomy Explorer 3D <span className="al-beta-tag">Beta</span>
      </h1>
      <p className="qz-subtext">
        Model 3D interaktif ({mappedStructures.length} struktur terhubung ke file GLB per-bagian di <code>/anatomy-lab/organs/</code>).
        Model <strong>Biologi Sel, DNA, Histologi, &amp; Organ High-Detail</strong> dimuat di <strong>Mode Per-Organ / Sel</strong> (bukan di mode Seluruh Tubuh).
      </p>

      {/* Pintasan 1-klik untuk Biologi Sel, DNA, Fisiologi Dinamis, & Organ Terpisah */}
      <div className="al-inspector-card" style={{ marginBottom: 14, padding: '12px 14px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
          <span className="al-tile-sub" style={{ fontSize: '.76rem', fontWeight: 700, marginRight: 4 }}>
            Model Sel, DNA &amp; Organ Khusus:
          </span>
          {QUICK_SHOWCASE_ITEMS.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`al-3d-mini-btn${selectedKey === item.key && explorerMode !== 'full-body' ? ' is-active' : ''}`}
              onClick={() => handleQuickPick(item)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bar Download All Assets (muncul pada Mode Gabungan Sistem) */}
      {explorerMode === 'system-bundle' && (
        <div
          className="al-inspector-card"
          style={{
            marginBottom: 14,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div>
            <span className="al-badge al-badge-3d" style={{ marginLeft: 0, marginBottom: 4 }}>
              DOWNLOAD ALL ASSETS · MODE GABUNGAN
            </span>
            <h3 className="al-inspector-title" style={{ margin: '2px 0' }}>
              Sistem: {SYSTEMS.find((s) => s.slug === activeBundleSystemSlug)?.name || activeBundleSystemSlug}
            </h3>
            <p className="al-tile-sub" style={{ margin: 0 }}>
              Estimasi unduhan: <strong>{bundleEstimate.count} file organ GLB</strong> · Total <strong>{bundleEstimate.formattedSize}</strong>
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {bundleProgress && (
              <span className="al-tile-sub" style={{ fontSize: '.78rem' }}>
                {bundleProgress.loadedCount}/{bundleProgress.totalCount} ({bundleProgress.formattedLoaded} / {bundleProgress.formattedTotal}) · {bundleProgress.percent}%
              </span>
            )}
            <button
              type="button"
              className="al-btn al-btn-primary"
              onClick={handleDownloadSystemBundle}
              disabled={bundleDownloading || bundleReadySys === activeBundleSystemSlug}
            >
              <i className="fa-solid fa-download" aria-hidden="true" />{' '}
              {bundleReadySys === activeBundleSystemSlug
                ? `Semua Aset Terunduh (${bundleEstimate.formattedSize})`
                : bundleDownloading
                  ? 'Mengunduh Aset Sistem…'
                  : `Download All Assets (${bundleEstimate.formattedSize})`}
            </button>
          </div>
        </div>
      )}

      <div className="al-explorer-grid">
        {/* Kolom Kiri: Viewer 3D */}
        <Suspense
          fallback={
            <div className="al-3d-canvas">
              <div className="al-3d-loading">
                <div className="al-3d-spinner" aria-hidden="true" />
                <span>Menyiapkan viewer 3D…</span>
              </div>
            </div>
          }
        >
          <AnatomyViewer3D
            viewMode={viewerModeProp}
            organKeys={viewerOrganKeys}
            sex={sex}
            selectedKey={selectedKey}
            onSelectKey={(k) => selectKey(k, { focus: false })}
            labelResolver={labelResolver}
            isolateSelected={isolateSelected}
            onToggleIsolate={() => setIsolateSelected((v) => !v)}
            focusTrigger={focusTrigger}
          />
        </Suspense>

        {/* Kolom Kanan: Detail Struktur & Quick Picker */}
        <div className="al-inspector">
          <div className="al-inspector-card">
            {selectedCatalog ? (
              <>
                <div className="al-inspector-head">
                  <div>
                    <span className="al-badge al-badge-3d" style={{ marginLeft: 0, marginBottom: 6 }}>
                      {LAYER_LABELS[selectedCatalog.system] || selectedCatalog.category || selectedCatalog.system}
                    </span>
                    <h2 className="al-inspector-title">
                      {selectedIbdList.length > 0 ? selectedIbdList[0].nameId : selectedCatalog.label}
                    </h2>
                    <p className="al-tile-sub" style={{ margin: '2px 0 0' }}>
                      Mesh 3D: <code>{selectedCatalog.key}</code>
                      {selectedCatalog.sizeBytes ? ` · ${formatBytes(selectedCatalog.sizeBytes)}` : ''}
                    </p>
                    {selectedCatalog.assetPath && (
                      <p className="al-tile-sub" style={{ margin: '2px 0 0', fontSize: '.72rem' }}>
                        File: <code>{selectedCatalog.assetPath}</code>
                      </p>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                    <button
                      type="button"
                      className="al-3d-mini-btn"
                      onClick={() => setFocusTrigger((n) => n + 1)}
                      title="Arahkan kamera ke struktur ini"
                    >
                      <i className="fa-solid fa-crosshairs" aria-hidden="true" /> Fokus
                    </button>
                    {explorerMode === 'full-body' && (
                      <button
                        type="button"
                        className="al-3d-mini-btn"
                        onClick={() => selectKey(null)}
                        aria-label="Tutup detail struktur"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>

                {(() => {
                  const diag = resolveStructure2DDiagram(selectedIbdList[0] || selectedKey);
                  if (!diag) return null;
                  return (
                    <div
                      style={{
                        marginTop: 12,
                        padding: '10px 12px',
                        borderRadius: 12,
                        background: 'rgba(15, 23, 42, 0.72)',
                        border: '1px solid rgba(250, 204, 21, 0.28)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: 6,
                          marginBottom: 6,
                        }}
                      >
                        <span style={{ fontSize: '.76rem', fontWeight: 700, color: HIGHLIGHT_YELLOW }}>
                          <i className="fa-solid fa-vector-square" aria-hidden="true" style={{ marginRight: 6 }} />
                          Skema Detail 2D: {diag.label}
                        </span>
                      </div>
                      <AnfisDiagram2D
                        diagram={diag.diagram}
                        part={diag.part}
                        interactive={true}
                        showLegend={true}
                      />
                    </div>
                  );
                })()}

                {selectedIbdList.length > 0 ? (
                  <div style={{ marginTop: 12 }}>
                    {selectedIbdList.length > 1 && (
                      <p className="al-tile-sub" style={{ marginBottom: 8 }}>
                        {selectedIbdList.length} entri modul merujuk ke mesh 3D ini:
                      </p>
                    )}
                    {selectedIbdList.map((st) => (
                      <div key={st.id} className="al-structure" style={{ marginBottom: 10 }}>
                        <h3>
                          {st.nameId} <span className="al-latin">· {st.nameLatin}</span>
                        </h3>
                        <p className="al-tile-sub" style={{ margin: '0 0 6px' }}>{st.systemName}</p>
                        <dl>
                          {st.location && <><dt>Lokasi</dt><dd>{st.location}</dd></>}
                          <dt>Deskripsi</dt><dd>{st.description}</dd>
                          {st.function && <><dt>Fungsi</dt><dd>{st.function}</dd></>}
                        </dl>
                        {st.note && (
                          <div className="al-verify-note">
                            <strong>Catatan modul:</strong> {st.note}
                          </div>
                        )}
                        <div className="al-structure-foot">
                          <span className="al-source">
                            {st.source?.file || st.source?.repo || 'Sumber Terverifikasi'}
                            {st.source?.page ? `, hal. ${st.source.page}` : ''}
                          </span>
                          <Link to={`/anatomy-lab/sistem/${st.systemSlug}`} className="al-tile-sub">
                            Lihat sistem &rarr;
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="al-verify-note" style={{ marginTop: 12 }}>
                    Struktur <strong>{selectedCatalog.label}</strong> ({selectedCatalog.category}) tersedia sebagai model 3D terpisah
                    ({selectedCatalog.sourceRepo || 'Open Anatomy 3D'}).
                  </div>
                )}
              </>
            ) : (
              <div>
                <h2 className="al-inspector-title">Belum ada struktur dipilih</h2>
                <p className="al-tile-sub" style={{ marginTop: 6 }}>
                  Pilih salah satu struktur dari daftar di bawah untuk memuat file GLB organ spesifik secara cepat.
                </p>
              </div>
            )}
          </div>

          {/* Quick Jump Daftar Struktur yang Punya Mesh 3D */}
          <div className="al-inspector-card">
            <div className="al-inspector-head" style={{ marginBottom: 8 }}>
              <h3 className="al-inspector-title" style={{ fontSize: '.94rem' }}>
                Struktur 3D Per-Bagian ({quickList.length})
              </h3>
              <select
                value={systemFilter}
                onChange={(e) => handleSystemChange(e.target.value)}
                aria-label="Filter sistem tubuh"
                style={{
                  padding: '4px 8px',
                  borderRadius: 'var(--qzg-r-sm)',
                  background: 'var(--qzg-glass-2)',
                  color: 'var(--qzg-text)',
                  border: '1px solid var(--qzg-border-1)',
                  fontSize: '.76rem',
                }}
              >
                <option value="all">Semua sistem ({SYSTEMS.length} sistem)</option>
                {SYSTEMS.map((s) => (
                  <option key={s.slug} value={s.slug}>{s.icon} {s.name}</option>
                ))}
              </select>
            </div>
            <input
              type="search"
              className="al-picker-search"
              placeholder="Cari jantung, katup, lobus otak, neuron, sel, DNA…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Cari struktur anatomi 3D"
            />
            <div className="al-picker-list">
              {quickList.length === 0 ? (
                <p className="al-tile-sub" style={{ margin: '8px 0 0' }}>Tidak ada struktur 3D yang cocok.</p>
              ) : (
                quickList.map((s) => {
                  const cat = CATALOG_BY_KEY[s.meshKey];
                  return (
                    <button
                      key={s.id}
                      type="button"
                      className={`al-picker-item${selectedKey === s.meshKey ? ' is-selected' : ''}`}
                      onClick={() => selectKey(s.meshKey, { focus: true })}
                    >
                      <span>{s.nameId}</span>
                      <small>
                        {s.systemName.split('/')[0].trim()}
                        {cat?.sizeBytes ? ` · ${formatBytes(cat.sizeBytes)}` : ''}
                      </small>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="al-credit-box">
        <strong>Kredit Aset 3D (CC BY 4.0 & MIT):</strong> {OPEN_ANATOMY_ATTRIBUTION} · Diperkaya dengan ekstrak per-organ dari BodyParts3D/human-atlas (CC BY 4.0), Oralis (MIT), 3DCell (MIT), dan Human-Organ3D (MIT).
      </div>
    </QuizShell>
  );
}
