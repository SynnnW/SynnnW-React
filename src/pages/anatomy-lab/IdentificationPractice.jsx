// src/pages/anatomy-lab/IdentificationPractice.jsx — route: /anatomy-lab/latihan
// UI Latsol & Tebak Organ 3D:
//   1. Mode "Latsol Per-Organ / Tebak Organ 3D": pilih 1 organ atau kerjakan soal tebak organ ->
//      fetch HANYA file organ itu lewat loadOrganModel.js -> render 3D cepat.
//   2. Mode "Latsol Sistem Penuh": munculkan bar "Download All Assets" dengan estimateDownloadSize(meshKeys[])
//      untuk mengunduh seluruh aset organ sistem tersebut sekaligus sebelum latihan gabungan.
import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import useQuizAuth from '../../components/quiz/useQuizAuth';
import { recordDailyActivity } from '../../lib/dailyStreak';
import { getAllStructures, SYSTEMS } from '../../data/anatomy-lab/registry';
import { buildMultipleChoice, markStructure } from '../../data/anatomy-lab/helpers';
import {
  CATALOG_BY_KEY,
  estimateDownloadSize,
  formatBytes,
} from '../../lib/anatomy3d/catalog';
import { loadOrganModel, loadOrganModels } from '../../lib/anatomy3d/loadOrganModel';
import AnfisDiagram2D from '../../components/quiz/AnfisDiagrams2D';
import {
  HIGHLIGHT_YELLOW,
  resolveStructure2DDiagram,
} from '../../lib/anatomy3d/organContextBundles';
import '../../styles/anatomyLab.css';

const AnatomyViewer3D = lazy(() => import('./AnatomyViewer3D'));

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Daftar organ terpisah (termasuk high-detail human-organ3d) untuk fitur "Tebak Organ 3D"
const TEBAK_ORGAN_HIGHLIGHTS = [
  { meshKey: 'organ_heart_isolated', label: 'Jantung (High-Detail Human-Organ3D)', matchId: 'kv-lapisan-jantung' },
  { meshKey: 'organ_kidney_isolated', label: 'Ginjal (High-Detail Human-Organ3D)', matchId: 'perk-ginjal' },
  { meshKey: 'lung_l', label: 'Paru-paru (Pulmo)', matchId: 'resp-paru' },
  { meshKey: 'liver', label: 'Hati (Hepar)', matchId: 'penc-hati' },
  { meshKey: 'stomach', label: 'Lambung (Gaster)', matchId: 'penc-lambung' },
  { meshKey: 'brain', label: 'Otak Besar (Cerebrum)', matchId: 'sp-cerebrum' },
  { meshKey: 'cell_neuron', label: 'Sel Saraf (Neuron 3D)', matchId: 'st-neuron' },
  { meshKey: 'cell_animal', label: 'Sel Hewan Eukariotik 3D', matchId: 'bio-cell-animal' },
];

export default function IdentificationPractice() {
  const user = useQuizAuth();
  const pool = useMemo(() => getAllStructures(), []);
  const poolWith3D = useMemo(
    () => pool.filter((s) => s.meshKey && CATALOG_BY_KEY[s.meshKey]?.assetPath),
    [pool]
  );

  // Mode latsol: 'per-organ' (fetch 1 organ saja via loadOrganModel.js) | 'full-system' (bar download-all-assets)
  const [latsolMode, setLatsolMode] = useState('per-organ');
  const [systemFilter, setSystemFilter] = useState('all');
  const [manualOrganId, setManualOrganId] = useState('');
  const [singleOrganMeta, setSingleOrganMeta] = useState({ key: null, status: 'idle', sizeBytes: 0 });

  // State untuk bar "Download All Assets" pada mode "Latsol Sistem Penuh"
  const [fullSysSlug, setFullSysSlug] = useState('kardiovaskular');
  const [bundleDownloadedSlug, setBundleDownloadedSlug] = useState(null);
  const [bundleDownloading, setBundleDownloading] = useState(false);
  const [bundleProgress, setBundleProgress] = useState(null);

  const activePool = useMemo(() => {
    if (latsolMode === 'full-system') {
      return poolWith3D.filter((s) => s.systemSlug === fullSysSlug);
    }
    const base = poolWith3D.length > 0 ? poolWith3D : pool;
    return systemFilter === 'all' ? base : base.filter((s) => s.systemSlug === systemFilter);
  }, [latsolMode, fullSysSlug, poolWith3D, pool, systemFilter]);

  const [order, setOrder] = useState(() => shuffle(poolWith3D.length ? poolWith3D : pool));
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState({ right: 0, wrong: 0 });

  useEffect(() => {
    document.title = 'Latsol & Tebak Organ 3D · Anatomy Structured (Beta)';
  }, []);

  const handleSystemChange = (nextSys) => {
    setSystemFilter(nextSys);
    setManualOrganId('');
    const base = poolWith3D.length > 0 ? poolWith3D : pool;
    const nextPool = nextSys === 'all' ? base : base.filter((s) => s.systemSlug === nextSys);
    setOrder(shuffle(nextPool));
    setI(0);
    setPicked(null);
  };

  const handleSwitchLatsolMode = (nextMode) => {
    setLatsolMode(nextMode);
    setManualOrganId('');
    setPicked(null);
    setI(0);
    if (nextMode === 'full-system') {
      const sysPool = poolWith3D.filter((s) => s.systemSlug === fullSysSlug);
      setOrder(shuffle(sysPool.length ? sysPool : poolWith3D));
    } else {
      const base = poolWith3D.length > 0 ? poolWith3D : pool;
      const nextPool = systemFilter === 'all' ? base : base.filter((s) => s.systemSlug === systemFilter);
      setOrder(shuffle(nextPool));
    }
  };

  const handleFullSystemChange = (nextSlug) => {
    setFullSysSlug(nextSlug);
    setPicked(null);
    setI(0);
    const sysPool = poolWith3D.filter((s) => s.systemSlug === nextSlug);
    setOrder(shuffle(sysPool.length ? sysPool : poolWith3D));
  };

  // Struktur soal saat ini (bisa dipilih manual lewat dropdown "Pilih 1 Organ" atau dari urutan acak)
  const structure = useMemo(() => {
    if (manualOrganId) {
      const found = pool.find((s) => s.id === manualOrganId);
      if (found) return found;
    }
    return order.length ? order[i % order.length] : null;
  }, [manualOrganId, pool, order, i]);

  const q = useMemo(() => (structure ? buildMultipleChoice(structure, pool) : null), [structure, pool]);

  // Saat mode "per-organ", pilih 1 organ -> fetch HANYA file organ itu lewat loadOrganModel.js
  const activeSingleMeshKey = useMemo(() => {
    if (!structure?.meshKey) return null;
    if (structure.id === 'kv-lapisan-jantung' && CATALOG_BY_KEY.organ_heart_isolated) {
      return 'organ_heart_isolated';
    }
    if (structure.id === 'perk-ginjal' && CATALOG_BY_KEY.organ_kidney_isolated) {
      return 'organ_kidney_isolated';
    }
    return structure.meshKey;
  }, [structure]);

  useEffect(() => {
    if (latsolMode !== 'per-organ' || !activeSingleMeshKey) return undefined;
    let alive = true;
    const entry = CATALOG_BY_KEY[activeSingleMeshKey];
    loadOrganModel(activeSingleMeshKey)
      .then((res) => {
        if (!alive) return;
        setSingleOrganMeta({
          key: activeSingleMeshKey,
          status: 'ready',
          sizeBytes: res.sizeBytes || entry?.sizeBytes || 0,
          assetPath: res.url,
        });
      })
      .catch(() => {
        if (!alive) return;
        setSingleOrganMeta({
          key: activeSingleMeshKey,
          status: 'error',
          sizeBytes: entry?.sizeBytes || 0,
          assetPath: entry?.assetPath || null,
        });
      });
    return () => { alive = false; };
  }, [latsolMode, activeSingleMeshKey]);

  const activeSingleMetaDisplay = useMemo(() => {
    if (!activeSingleMeshKey) return null;
    const entry = CATALOG_BY_KEY[activeSingleMeshKey];
    const isMatched = singleOrganMeta.key === activeSingleMeshKey;
    return {
      key: activeSingleMeshKey,
      status: isMatched ? singleOrganMeta.status : 'loading',
      sizeBytes: (isMatched && singleOrganMeta.sizeBytes) || entry?.sizeBytes || 0,
      assetPath: (isMatched && singleOrganMeta.assetPath) || entry?.assetPath || null,
    };
  }, [activeSingleMeshKey, singleOrganMeta]);

  // Estimasi ukuran unduhan untuk bar "Download All Assets" pada mode "Latsol Sistem Penuh"
  const fullSystemMeshKeys = useMemo(() => {
    const keys = poolWith3D
      .filter((s) => s.systemSlug === fullSysSlug)
      .map((s) => s.meshKey)
      .filter(Boolean);
    return [...new Set(keys)];
  }, [poolWith3D, fullSysSlug]);

  const fullSystemEstimate = useMemo(
    () => estimateDownloadSize(fullSystemMeshKeys),
    [fullSystemMeshKeys]
  );

  const handleDownloadFullSystemAssets = async () => {
    if (bundleDownloading || fullSystemMeshKeys.length === 0) return;
    setBundleDownloading(true);
    try {
      await loadOrganModels(fullSystemMeshKeys, {
        onProgress: (prog) => setBundleProgress(prog),
      });
      setBundleDownloadedSlug(fullSysSlug);
    } finally {
      setBundleDownloading(false);
    }
  };

  if (pool.length === 0 || !q) {
    return (
      <QuizShell maxWidth={860}>
        <h1 className="qz-heading">Identification Practice</h1>
        <p className="qz-subtext">Belum ada struktur dengan data terverifikasi.</p>
      </QuizShell>
    );
  }

  const choose = (opt) => {
    if (picked) return;
    const correct = opt.id === q.correctId;
    setPicked(opt.id);
    markStructure(structure.id, correct);
    recordDailyActivity(user, 'anatomy-latsol');
    setScore((s) => ({ right: s.right + (correct ? 1 : 0), wrong: s.wrong + (correct ? 0 : 1) }));
  };

  const next = () => {
    setManualOrganId('');
    setPicked(null);
    setI((n) => n + 1);
  };

  const restart = () => {
    setManualOrganId('');
    setOrder(shuffle(activePool.length ? activePool : pool));
    setI(0);
    setPicked(null);
    setScore({ right: 0, wrong: 0 });
  };

  const correctOpt = q.options.find((o) => o.id === q.correctId);
  const pickedOpt = q.options.find((o) => o.id === picked);

  return (
    <QuizShell maxWidth={920}>
      <div className="al-head-row" style={{ flexWrap: 'wrap', gap: 10 }}>
        <Link to="/anatomy-lab" className="al-back-link">
          <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Anatomy Structured (Beta)
        </Link>
        <Link to="/anatomy-lab/explorer" className="al-back-link">
          <i className="fa-solid fa-cube" aria-hidden="true" /> Explorer 3D
        </Link>
      </div>

      <span className="qz-eyebrow">ANATOMY STRUCTURED (BETA) · LATSOL 3D</span>
      <h1 className="qz-heading">Identification Practice & Tebak Organ 3D</h1>

      {/* Pilihan Mode Latsol: Per-Organ (Render Cepat) vs Sistem Penuh (Bar Download All Assets) */}
      <div
        className="al-3d-sex-toggle"
        role="group"
        aria-label="Pilih mode latsol 3D"
        style={{ marginBottom: 14, display: 'inline-flex', flexWrap: 'wrap', gap: 8 }}
      >
        <button
          type="button"
          className={`al-btn al-btn-sm${latsolMode === 'per-organ' ? ' al-btn-primary' : ''}`}
          aria-pressed={latsolMode === 'per-organ'}
          onClick={() => handleSwitchLatsolMode('per-organ')}
        >
          <i className="fa-solid fa-bolt" aria-hidden="true" /> Mode Tebak 1 Organ (Fetch Per-Bagian Cepat)
        </button>
        <button
          type="button"
          className={`al-btn al-btn-sm${latsolMode === 'full-system' ? ' al-btn-primary' : ''}`}
          aria-pressed={latsolMode === 'full-system'}
          onClick={() => handleSwitchLatsolMode('full-system')}
        >
          <i className="fa-solid fa-boxes-stacked" aria-hidden="true" /> Mode Latsol Sistem Penuh (Download All Assets)
        </button>
      </div>

      <div className="al-progress-row">
        <span>Soal {(i % Math.max(1, order.length)) + 1} / {order.length}</span>
        <span>✅ {score.right} · ❌ {score.wrong}</span>
      </div>

      {/* Kontrol Mode 1: Pilih 1 Organ Spesifik -> Fetch HANYA file organ itu lewat loadOrganModel.js */}
      {latsolMode === 'per-organ' && (
        <div className="al-inspector-card" style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ flex: '1 1 240px' }}>
              <label
                htmlFor="filter-sys-per-organ"
                style={{ display: 'block', fontSize: '.74rem', color: 'var(--qzg-text-faint)', marginBottom: 4 }}
              >
                Filter Sistem
              </label>
              <select
                id="filter-sys-per-organ"
                value={systemFilter}
                onChange={(e) => handleSystemChange(e.target.value)}
                style={{
                  width: '100%',
                  padding: 8,
                  borderRadius: 'var(--qzg-r-sm)',
                  background: 'var(--qzg-glass-1)',
                  color: 'var(--qzg-text)',
                  border: '1px solid var(--qzg-border-1)',
                }}
              >
                <option value="all">Semua sistem ({poolWith3D.length} organ 3D)</option>
                {SYSTEMS.filter((s) => s.status === 'available').map((s) => (
                  <option key={s.slug} value={s.slug}>{s.name}</option>
                ))}
              </select>
            </div>

            <div style={{ flex: '1 1 280px' }}>
              <label
                htmlFor="pick-single-organ"
                style={{ display: 'block', fontSize: '.74rem', color: 'var(--qzg-text-faint)', marginBottom: 4 }}
              >
                Pilih 1 Organ Spesifik (Fetch Hanya Organ Ini)
              </label>
              <select
                id="pick-single-organ"
                value={manualOrganId}
                onChange={(e) => {
                  setManualOrganId(e.target.value);
                  setPicked(null);
                }}
                style={{
                  width: '100%',
                  padding: 8,
                  borderRadius: 'var(--qzg-r-sm)',
                  background: 'var(--qzg-glass-1)',
                  color: 'var(--qzg-text)',
                  border: '1px solid var(--qzg-border-1)',
                }}
              >
                <option value="">🎲 Mode Acak Soal Tebak Organ</option>
                {activePool.map((st) => {
                  const cat = CATALOG_BY_KEY[st.meshKey];
                  return (
                    <option key={st.id} value={st.id}>
                      {st.nameId} ({cat ? formatBytes(cat.sizeBytes) : st.meshKey})
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          {/* Quick chips untuk model Tebak Organ High-Detail (human-organ3d & 3dcell) */}
          <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
            <span className="al-tile-sub" style={{ fontSize: '.74rem', marginRight: 4 }}>
              Tebak Organ Cepat:
            </span>
            {TEBAK_ORGAN_HIGHLIGHTS.map((item) => (
              <button
                key={item.meshKey}
                type="button"
                className={`al-3d-mini-btn${structure?.id === item.matchId ? ' is-active' : ''}`}
                onClick={() => {
                  setManualOrganId(item.matchId);
                  setPicked(null);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          {activeSingleMetaDisplay && (
            <p className="al-tile-sub" style={{ margin: '8px 0 0', fontSize: '.76rem' }}>
              <i className="fa-solid fa-file-shield" aria-hidden="true" style={{ marginRight: 5 }} />
              Memuat via <code>loadOrganModel(&apos;{activeSingleMetaDisplay.key}&apos;)</code> ·{' '}
              <code>{activeSingleMetaDisplay.assetPath}</code> ({formatBytes(activeSingleMetaDisplay.sizeBytes)}) ·{' '}
              <strong>{activeSingleMetaDisplay.status === 'ready' ? 'Ter-cache & Siap' : 'Mengunduh…'}</strong>
            </p>
          )}
        </div>
      )}

      {/* Kontrol Mode 2: Mode Latsol Sistem Penuh -> Bar "Download All Assets" dengan estimateDownloadSize */}
      {latsolMode === 'full-system' && (
        <div className="al-inspector-card" style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ flex: '1 1 260px' }}>
              <span className="al-badge al-badge-3d" style={{ marginLeft: 0, marginBottom: 6 }}>
                BAR DOWNLOAD ALL ASSETS · SISTEM PENUH
              </span>
              <label
                htmlFor="select-full-system"
                style={{ display: 'block', fontSize: '.75rem', color: 'var(--qzg-text-faint)', marginBottom: 4 }}
              >
                Pilih Sistem untuk Diunduh Penuh:
              </label>
              <select
                id="select-full-system"
                value={fullSysSlug}
                onChange={(e) => handleFullSystemChange(e.target.value)}
                style={{
                  width: '100%',
                  padding: 8,
                  borderRadius: 'var(--qzg-r-sm)',
                  background: 'var(--qzg-glass-1)',
                  color: 'var(--qzg-text)',
                  border: '1px solid var(--qzg-border-1)',
                }}
              >
                {SYSTEMS.filter((s) => s.status === 'available').map((s) => (
                  <option key={s.slug} value={s.slug}>{s.name}</option>
                ))}
              </select>
            </div>

            <div style={{ flex: '1 1 320px' }}>
              <p className="al-tile-sub" style={{ margin: '0 0 6px' }}>
                Estimasi ukuran aset sistem ini (<code>estimateDownloadSize</code>):{' '}
                <strong>{fullSystemEstimate.count} file organ GLB</strong> · Total{' '}
                <strong>{fullSystemEstimate.formattedSize}</strong>
              </p>
              {bundleProgress && (
                <div style={{ marginBottom: 8 }}>
                  <div
                    style={{
                      height: 7,
                      borderRadius: 999,
                      background: 'rgba(148, 163, 184, 0.2)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${bundleProgress.percent}%`,
                        height: '100%',
                        background: 'var(--qzg-accent, #f59e0b)',
                        transition: 'width 180ms ease',
                      }}
                    />
                  </div>
                  <small className="al-tile-sub" style={{ fontSize: '.74rem' }}>
                    {bundleProgress.loadedCount}/{bundleProgress.totalCount} file ({bundleProgress.formattedLoaded} / {bundleProgress.formattedTotal})
                  </small>
                </div>
              )}
              <button
                type="button"
                className="al-btn al-btn-primary"
                onClick={handleDownloadFullSystemAssets}
                disabled={bundleDownloading || bundleDownloadedSlug === fullSysSlug}
              >
                <i className="fa-solid fa-cloud-arrow-down" aria-hidden="true" />{' '}
                {bundleDownloadedSlug === fullSysSlug
                  ? `Semua Aset Sistem Siap (${fullSystemEstimate.formattedSize})`
                  : bundleDownloading
                    ? 'Mengunduh Semua Aset…'
                    : `Download All Assets (${fullSystemEstimate.formattedSize})`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Stage 3D + Kartu Pertanyaan */}
      <div className="al-explorer-grid" style={{ marginBottom: 14 }}>
        <Suspense
          fallback={
            <div className="al-3d-canvas" style={{ minHeight: 300 }}>
              <div className="al-3d-loading">
                <div className="al-3d-spinner" aria-hidden="true" />
                <span>Menyiapkan model organ 3D…</span>
              </div>
            </div>
          }
        >
          <AnatomyViewer3D
            viewMode="organ"
            organKeys={
              latsolMode === 'full-system' && bundleDownloadedSlug === fullSysSlug
                ? fullSystemMeshKeys
                : (activeSingleMeshKey ? [activeSingleMeshKey] : ['heart'])
            }
            selectedKey={activeSingleMeshKey}
            autoRotate={latsolMode === 'per-organ'}
            compact
          />
        </Suspense>

        <div>
          <div className="al-structure" style={{ marginBottom: 12 }}>
            <p style={{ fontSize: '.78rem', color: 'var(--qzg-text-faint)', textTransform: 'uppercase', margin: '0 0 4px' }}>
              {structure.systemName}
            </p>
            <h3>Tebak Organ 3D: Struktur mana yang ditampilkan & {structure.function ? 'punya fungsi ini' : 'sesuai deskripsi ini'}?</h3>
            <p style={{ fontSize: '.9rem', marginBottom: 0 }}>{structure.function || structure.description}</p>
          </div>

          {q.options.map((opt) => {
            let state;
            if (picked) {
              if (opt.id === q.correctId) state = 'correct';
              else if (opt.id === picked) state = 'wrong';
            }
            return (
              <button
                key={opt.id}
                type="button"
                className="al-opt"
                data-state={state}
                onClick={() => choose(opt)}
                disabled={!!picked}
              >
                {opt.nameId} <em style={{ opacity: 0.7 }}>({opt.nameLatin})</em>
              </button>
            );
          })}
        </div>
      </div>

      {picked && (
        <div className="al-verify-note" style={{ marginTop: 10 }}>
          {pickedOpt?.id === q.correctId ? (
            <>Benar! <strong>{correctOpt.nameId}</strong> ({correctOpt.nameLatin}) — {correctOpt.function || correctOpt.description}</>
          ) : (
            <>
              Jawabanmu <strong>{pickedOpt?.nameId}</strong> masih di sistem yang sama, jadi arahnya sudah dekat.
              Yang benar adalah <strong>{correctOpt.nameId}</strong> ({correctOpt.nameLatin}): {correctOpt.function || correctOpt.description}
            </>
          )}

          {(() => {
            const diag = resolveStructure2DDiagram(correctOpt || structure);
            if (!diag) return null;
            return (
              <div
                style={{
                  marginTop: 10,
                  padding: '10px 12px',
                  borderRadius: 10,
                  background: 'rgba(15, 23, 42, 0.72)',
                  border: `1px solid ${HIGHLIGHT_YELLOW}`,
                }}
              >
                <div style={{ fontSize: '.76rem', fontWeight: 700, color: HIGHLIGHT_YELLOW, marginBottom: 6 }}>
                  <i className="fa-solid fa-vector-square" aria-hidden="true" style={{ marginRight: 6 }} />
                  Skema 2D &amp; Nama Ilmiah: {diag.label}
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

          {correctOpt?.meshKey && (
            <div style={{ marginTop: 8 }}>
              <Link
                to={`/anatomy-lab/explorer?key=${encodeURIComponent(correctOpt.meshKey)}&system=${encodeURIComponent(correctOpt.systemSlug)}`}
                className="al-btn al-btn-sm al-btn-primary"
              >
                <i className="fa-solid fa-cube" aria-hidden="true" /> Buka {correctOpt.nameId} di Explorer 3D
              </Link>
            </div>
          )}
        </div>
      )}

      <div className="al-actions">
        {picked ? (
          <button type="button" className="al-btn al-btn-primary" onClick={next}>Soal Berikutnya</button>
        ) : (
          <span className="al-tile-sub">Putar model 3D di kiri, lalu pilih salah satu jawaban di kanan</span>
        )}
        <button type="button" className="al-btn" onClick={restart}>Acak Ulang</button>
      </div>
    </QuizShell>
  );
}
