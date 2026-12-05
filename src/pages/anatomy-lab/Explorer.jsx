// src/pages/anatomy-lab/Explorer.jsx — route: /anatomy-lab/explorer
// Anatomy Structured (Beta) — Viewer 3D interaktif Open Anatomy 3D terhubung ke 9 sistem modul praktikum IBD.
import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import { getAllStructures, SYSTEMS } from '../../data/anatomy-lab/registry';
import { CATALOG_BY_KEY, LAYER_LABELS } from '../../lib/anatomy3d/catalog';
import { OPEN_ANATOMY_ATTRIBUTION } from '../../lib/anatomy3d/loadAnatomyModel';
import '../../styles/anatomyLab.css';

const AnatomyViewer3D = lazy(() => import('./AnatomyViewer3D'));

export default function Explorer() {
  const [params, setParams] = useSearchParams();
  const initialKey = params.get('key');
  const initialSystem = params.get('system') || 'all';

  const allStructures = useMemo(() => getAllStructures(), []);
  const mappedStructures = useMemo(() => allStructures.filter((s) => !!s.meshKey), [allStructures]);

  // Peta meshKey -> daftar struktur modul IBD yang merujuk ke mesh tersebut
  const structuresByMeshKey = useMemo(() => {
    const map = new Map();
    mappedStructures.forEach((s) => {
      if (!map.has(s.meshKey)) map.set(s.meshKey, []);
      map.get(s.meshKey).push(s);
    });
    return map;
  }, [mappedStructures]);

  const [sex, setSex] = useState('male');
  const selectedKey = initialKey && CATALOG_BY_KEY[initialKey] ? initialKey : null;
  const [isolateSelected, setIsolateSelected] = useState(false);
  const [focusTrigger, setFocusTrigger] = useState(() => (selectedKey ? 1 : 0));
  const [systemFilter, setSystemFilter] = useState(initialSystem);
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = 'Explorer 3D · Anatomy Structured (Beta)';
  }, []);

  const selectKey = useCallback((key, { focus = false } = {}) => {
    if (!key) setIsolateSelected(false);
    if (key && focus) setFocusTrigger((n) => n + 1);
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      if (key) next.set('key', key);
      else next.delete('key');
      return next;
    }, { replace: true });
  }, [setParams]);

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

  // Daftar struktur IBD yang punya meshKey untuk quick-jump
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

  const selectedCatalog = selectedKey ? CATALOG_BY_KEY[selectedKey] || null : null;
  const selectedIbdList = selectedKey ? structuresByMeshKey.get(selectedKey) || [] : [];

  return (
    <QuizShell maxWidth={1180}>
      <div className="al-head-row">
        <Link to="/anatomy-lab" className="al-back-link">
          <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Anatomy Structured (Beta)
        </Link>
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
      </div>

      <span className="qz-eyebrow">ANATOMY STRUCTURED · EXPLORER 3D</span>
      <h1 className="qz-heading">
        Anatomy Explorer 3D <span className="al-beta-tag">Beta</span>
      </h1>
      <p className="qz-subtext">
        Model 3D interaktif dari <strong>Open Anatomy 3D</strong> ({mappedStructures.length} struktur modul IBD terhubung langsung ke mesh 3D).
        Ketuk organ/tulang pada model atau pilih dari daftar di samping untuk fokus otomatis.
      </p>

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
                      {LAYER_LABELS[selectedCatalog.system] || selectedCatalog.system}
                    </span>
                    <h2 className="al-inspector-title">
                      {selectedIbdList.length > 0 ? selectedIbdList[0].nameId : selectedCatalog.label}
                    </h2>
                    <p className="al-tile-sub" style={{ margin: '2px 0 0' }}>
                      Mesh 3D: <code>{selectedCatalog.key}</code> ({selectedCatalog.label})
                    </p>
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
                    <button
                      type="button"
                      className="al-3d-mini-btn"
                      onClick={() => selectKey(null)}
                      aria-label="Tutup detail struktur"
                    >
                      ✕
                    </button>
                  </div>
                </div>

                {selectedIbdList.length > 0 ? (
                  <div style={{ marginTop: 12 }}>
                    {selectedIbdList.length > 1 && (
                      <p className="al-tile-sub" style={{ marginBottom: 8 }}>
                        {selectedIbdList.length} entri modul IBD merujuk ke mesh 3D ini:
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
                            {st.source.file}{st.source.page ? `, hal. ${st.source.page}` : ''}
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
                    Struktur <strong>{selectedCatalog.label}</strong> ({selectedCatalog.category}) ada di model Open Anatomy 3D,
                    namun tidak termasuk daftar struktur terverifikasi pada 9 modul praktikum IBD.
                  </div>
                )}
              </>
            ) : (
              <div>
                <h2 className="al-inspector-title">Belum ada struktur dipilih</h2>
                <p className="al-tile-sub" style={{ marginTop: 6 }}>
                  Ketuk langsung bagian tubuh pada model 3D di sebelah kiri, atau pilih salah satu struktur modul IBD dari daftar di bawah untuk zoom otomatis.
                </p>
              </div>
            )}
          </div>

          {/* Quick Jump Daftar Struktur IBD yang Punya Mesh 3D */}
          <div className="al-inspector-card">
            <div className="al-inspector-head" style={{ marginBottom: 8 }}>
              <h3 className="al-inspector-title" style={{ fontSize: '.94rem' }}>
                Struktur IBD di 3D ({quickList.length})
              </h3>
              <select
                value={systemFilter}
                onChange={(e) => setSystemFilter(e.target.value)}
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
                <option value="all">Semua sistem</option>
                {SYSTEMS.map((s) => (
                  <option key={s.slug} value={s.slug}>{s.name}</option>
                ))}
              </select>
            </div>
            <input
              type="search"
              className="al-picker-search"
              placeholder="Cari jantung, otak, ginjal, tulang…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Cari struktur anatomi 3D"
            />
            <div className="al-picker-list">
              {quickList.length === 0 ? (
                <p className="al-tile-sub" style={{ margin: '8px 0 0' }}>Tidak ada struktur 3D yang cocok.</p>
              ) : (
                quickList.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`al-picker-item${selectedKey === s.meshKey ? ' is-selected' : ''}`}
                    onClick={() => selectKey(s.meshKey, { focus: true })}
                  >
                    <span>{s.nameId}</span>
                    <small>{s.systemName.split('/')[0].trim()}</small>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Kredit lisensi wajib CC BY 4.0 */}
      <div className="al-credit-box">
        <strong>Kredit Aset 3D (CC BY 4.0):</strong> {OPEN_ANATOMY_ATTRIBUTION}
      </div>
    </QuizShell>
  );
}
