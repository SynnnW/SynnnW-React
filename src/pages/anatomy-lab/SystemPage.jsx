// src/pages/anatomy-lab/SystemPage.jsx — route: /anatomy-lab/sistem/:slug
import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import AnfisDiagram2D from '../../components/quiz/AnfisDiagrams2D';
import useQuizAuth from '../../components/quiz/useQuizAuth';
import { recordDailyActivity } from '../../lib/dailyStreak';
import { LEARNING_ORDER, getSystem } from '../../data/anatomy-lab/registry';
import {
  getSubpartsConfig,
  HIGHLIGHT_YELLOW,
  resolveStructure2DDiagram,
} from '../../lib/anatomy3d/organContextBundles';
import '../../styles/anatomyLab.css';

function inferStructureStage(st, index, total) {
  if (st.stage) return st.stage;
  if (st.learningLevel === 'beginner') return 'Tahap 1 · Struktur Dasar & Utama';
  if (st.learningLevel === 'advanced') return 'Tahap 3 · Pendalaman & Fisiologi Klinis';
  if (total > 12) {
    const bucket = Math.floor((index / total) * 3) + 1;
    if (bucket === 1) return 'Tahap 1 · Struktur Utama';
    if (bucket === 2) return 'Tahap 2 · Sub-Struktur & Percabangan';
    return 'Tahap 3 · Detail Fungsional & Fisiologi';
  }
  return 'Tahap 2 · Struktur & Mekanisme';
}

function StructureCard({ s, index, systemSlug, user, forceExpandState }) {
  const [manualState, setManualState] = useState({ token: 0, open: index === 0 });
  const open =
    forceExpandState.token > manualState.token
      ? forceExpandState.open
      : manualState.open;

  const diagram2D = resolveStructure2DDiagram({ ...s, systemSlug });
  const subparts3D = s.meshKey ? getSubpartsConfig(s.meshKey) : null;

  return (
    <div className={`al-structure${open ? ' is-open' : ''}`}>
      <button
        type="button"
        className="al-structure-trigger"
        onClick={() => {
          const nextOpen = !open;
          setManualState({ token: forceExpandState.token + 1, open: nextOpen });
          if (nextOpen) recordDailyActivity(user, 'anatomy-materi');
        }}
        aria-expanded={open}
      >
        <div className="al-structure-head-main">
          <span className="al-structure-num">#{index + 1}</span>
          <div style={{ minWidth: 0, flex: 1 }}>
            <h3>
              <span>{s.nameId}</span>
              {s.nameLatin && s.nameLatin !== '—' && (
                <span className="al-latin">· {s.nameLatin}</span>
              )}
            </h3>
            {s.nameEnglish && s.nameEnglish !== '—' && (
              <span className="al-tile-sub" style={{ display: 'block', marginTop: 2 }}>
                EN: {s.nameEnglish}
                {s.location ? ` · Lokasi: ${s.location}` : ''}
              </span>
            )}
          </div>
        </div>
        <div className="al-structure-badges">
          {s.meshKey && <span className="al-badge al-badge-3d">3D</span>}
          {diagram2D && (
            <span
              className="al-badge"
              style={{
                background: 'rgba(250, 204, 21, 0.16)',
                color: HIGHLIGHT_YELLOW,
                border: `1px solid ${HIGHLIGHT_YELLOW}`,
              }}
            >
              2D Detail
            </span>
          )}
          <span className="al-structure-chevron" aria-hidden="true">
            <i className={`fa-solid fa-chevron-${open ? 'up' : 'down'}`} />
          </span>
        </div>
      </button>

      {open && (
        <div className="al-structure-body">
          <dl>
            {s.location && (
              <>
                <dt>Lokasi Anatomis</dt>
                <dd>{s.location}</dd>
              </>
            )}
            <dt>Rincian Struktur</dt>
            <dd>{s.description}</dd>
            {s.function && (
              <>
                <dt>Fungsi Utama</dt>
                <dd>{s.function}</dd>
              </>
            )}
          </dl>

          {/* Diagram Skema 2D Vektor Interaktif dengan Sorotan Kuning & Nama Ilmiah */}
          {diagram2D && (
            <div className="al-structure-2d-card">
              <div className="al-structure-2d-head">
                <span style={{ fontSize: '.78rem', fontWeight: 700, color: HIGHLIGHT_YELLOW }}>
                  <i className="fa-solid fa-vector-square" aria-hidden="true" style={{ marginRight: 6 }} />
                  Skema 2D Detail: {diagram2D.label || s.nameId}
                </span>
                <span style={{ fontSize: '.71rem', color: '#94a3b8' }}>
                  Sorotan Kuning (#facc15) = Bagian Aktif
                </span>
              </div>
              <AnfisDiagram2D
                diagram={diagram2D.diagram}
                part={diagram2D.part}
                interactive={true}
                showLegend={true}
              />
            </div>
          )}

          {/* Rincian Sub-Bagian & Organel Berwarna Ilmiah */}
          {subparts3D && (
            <div className="al-subparts-box">
              <div style={{ fontSize: '.76rem', fontWeight: 700, color: '#e2e8f0', marginBottom: 8 }}>
                <i className="fa-solid fa-palette" aria-hidden="true" style={{ color: HIGHLIGHT_YELLOW, marginRight: 6 }} />
                {subparts3D.title}
              </div>
              <div className="al-subparts-grid">
                {subparts3D.parts.map((p) => (
                  <div key={p.subKey} className="al-subpart-item">
                    <span
                      aria-hidden="true"
                      style={{
                        width: 11,
                        height: 11,
                        borderRadius: '50%',
                        marginTop: 3,
                        flexShrink: 0,
                        background: p.color,
                      }}
                    />
                    <div style={{ fontSize: '.73rem', lineHeight: 1.32, minWidth: 0 }}>
                      <strong style={{ color: '#f8fafc', display: 'block' }}>{p.nameId}</strong>
                      <em style={{ color: '#94a3b8', fontSize: '.68rem', display: 'block' }}>{p.nameLatin}</em>
                      <span style={{ color: '#cbd5e1', fontSize: '.69rem' }}>{p.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {s.note && (
            <div className="al-verify-note">
              <strong>Catatan verifikasi:</strong> {s.note}
            </div>
          )}
          {s.clinicalNote && (
            <div className="al-verify-note">
              <strong>Catatan klinis &amp; lisensi:</strong> {s.clinicalNote}
            </div>
          )}
          <div className="al-structure-foot">
            <span className="al-source">
              Sumber: {s.source?.file || s.source?.repo || 'Sumber Terverifikasi'}
              {s.source?.page
                ? `, ${typeof s.source.page === 'number' ? `hal. ${s.source.page}` : s.source.page}`
                : ''}
              {s.source?.section ? ` — ${s.source.section}` : ''} · {s.verificationStatus}
            </span>
            {s.meshKey && (
              <Link
                to={`/anatomy-lab/explorer?key=${encodeURIComponent(s.meshKey)}&system=${encodeURIComponent(systemSlug)}`}
                className="al-btn al-btn-sm al-btn-primary"
              >
                <i className="fa-solid fa-cube" aria-hidden="true" /> Lihat di 3D (Sorot Kuning)
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function SystemPage() {
  const { slug } = useParams();
  const user = useQuizAuth();
  const sys = getSystem(slug);

  const [stageState, setStageState] = useState({ slug: '', stage: 'all' });
  const [searchQuery, setSearchQuery] = useState('');
  const [expandState, setExpandState] = useState({ slug: '', token: 0, open: false });

  const selectedStage = stageState.slug === slug ? stageState.stage : 'all';
  const forceExpandState =
    expandState.slug === slug ? expandState : { slug, token: 0, open: false };

  useEffect(() => {
    if (sys) document.title = `${sys.name} · Anatomy Structured (Beta)`;
  }, [sys]);

  const enrichedStructures = useMemo(() => {
    const raw = sys?.data?.structures || [];
    return raw.map((st, idx) => ({
      ...st,
      _index: idx,
      _stage: inferStructureStage(st, idx, raw.length),
    }));
  }, [sys]);

  const stageNames = useMemo(() => {
    const seen = new Set();
    const list = [];
    for (const st of enrichedStructures) {
      if (!seen.has(st._stage)) {
        seen.add(st._stage);
        list.push(st._stage);
      }
    }
    return list;
  }, [enrichedStructures]);

  const filteredStructures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrichedStructures.filter((st) => {
      if (selectedStage !== 'all' && st._stage !== selectedStage) return false;
      if (!q) return true;
      return (
        st.nameId?.toLowerCase().includes(q) ||
        st.nameLatin?.toLowerCase().includes(q) ||
        st.nameEnglish?.toLowerCase().includes(q) ||
        st.description?.toLowerCase().includes(q) ||
        st.function?.toLowerCase().includes(q) ||
        st.location?.toLowerCase().includes(q)
      );
    });
  }, [enrichedStructures, selectedStage, searchQuery]);

  const groupedByStage = useMemo(() => {
    const map = new Map();
    for (const st of filteredStructures) {
      if (!map.has(st._stage)) map.set(st._stage, []);
      map.get(st._stage).push(st);
    }
    return Array.from(map.entries());
  }, [filteredStructures]);

  if (!sys) return <Navigate to="/anatomy-lab/sistem" replace />;

  const orderIdx = LEARNING_ORDER.indexOf(sys.slug);
  const prevSystem = orderIdx > 0 ? getSystem(LEARNING_ORDER[orderIdx - 1]) : null;
  const nextSystem =
    orderIdx >= 0 && orderIdx < LEARNING_ORDER.length - 1
      ? getSystem(LEARNING_ORDER[orderIdx + 1])
      : null;

  const count3d = enrichedStructures.filter((s) => !!s.meshKey).length;

  return (
    <QuizShell maxWidth={860}>
      <div className="al-head-row">
        <Link to="/anatomy-lab/sistem" className="al-back-link">
          <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Alur 11 Sistem
        </Link>
        <Link to={`/anatomy-lab/explorer?system=${encodeURIComponent(sys.slug)}`} className="al-back-link">
          <i className="fa-solid fa-cube" aria-hidden="true" /> Buka Sistem Ini di Explorer 3D
        </Link>
        {sys.readerBabId && (
          <Link to={`/quiziz/ibd/praktikum/${sys.readerBabId}`} className="al-back-link">
            <i className="fa-solid fa-book-open" aria-hidden="true" /> Modul Narasi Lengkap
          </Link>
        )}
      </div>

      <span className="qz-eyebrow">
        {sys.trackBadge || 'ANATOMY STRUCTURED'} · MODUL #{sys.stepOrder || orderIdx + 1} DARI {LEARNING_ORDER.length}
      </span>
      <h1 className="qz-heading" style={{ marginTop: 6 }}>
        {sys.icon} {sys.name}
      </h1>

      {sys.status !== 'available' ? (
        <div className="qz-disclaimer">
          <span className="qz-dc-icon" aria-hidden="true">
            <i className="fa-solid fa-triangle-exclamation" />
          </span>
          <p>
            Data sistem ini belum diekstrak &amp; diverifikasi dari modul ({sys.sourceFiles.join(', ')}).
          </p>
        </div>
      ) : (
        <>
          <p className="qz-subtext">{sys.data.intro || sys.data.sourceSummary?.coverage}</p>

          {/* Ringkasan & Kontrol Cepat (Cari, Filter Sub-Bab, Buka Semua / Tutup Semua) */}
          <div className="al-system-toolbar">
            <div className="al-system-toolbar-top">
              <div className="al-search-box" style={{ flex: 1, minWidth: 200 }}>
                <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Cari dari ${enrichedStructures.length} rincian ${sys.name} (nama, Latin, fungsi)...`}
                  aria-label="Cari struktur dalam sistem ini"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="al-search-clear"
                    onClick={() => setSearchQuery('')}
                    aria-label="Bersihkan pencarian"
                  >
                    ✕
                  </button>
                )}
              </div>
              <div className="al-toolbar-actions">
                <button
                  type="button"
                  className="al-btn al-btn-sm"
                  onClick={() =>
                    setExpandState((prev) => {
                      const curToken = prev.slug === slug ? prev.token : 0;
                      const curOpen = prev.slug === slug ? prev.open : false;
                      return { slug, token: curToken + 1, open: !curOpen };
                    })
                  }
                >
                  <i
                    className={`fa-solid fa-${forceExpandState.open ? 'compress' : 'expand'}`}
                    aria-hidden="true"
                  />{' '}
                  {forceExpandState.open ? 'Tutup Semua Rincian' : 'Buka Semua Rincian 2D & 3D'}
                </button>
              </div>
            </div>

            {stageNames.length > 1 && (
              <div className="al-chip-row" style={{ marginTop: 10, marginBottom: 0 }}>
                <button
                  type="button"
                  className={`al-chip${selectedStage === 'all' ? ' is-active' : ''}`}
                  onClick={() => setStageState({ slug, stage: 'all' })}
                >
                  Semua Sub-Bab ({enrichedStructures.length})
                </button>
                {stageNames.map((stName) => {
                  const count = enrichedStructures.filter((x) => x._stage === stName).length;
                  return (
                    <button
                      key={stName}
                      type="button"
                      className={`al-chip${selectedStage === stName ? ' is-active' : ''}`}
                      onClick={() => setStageState({ slug, stage: stName })}
                    >
                      {stName} ({count})
                    </button>
                  );
                })}
              </div>
            )}

            <div className="al-toolbar-meta">
              <span>
                Menampilkan <strong>{filteredStructures.length}</strong> dari{' '}
                <strong>{enrichedStructures.length}</strong> struktur · <strong>{count3d} model 3D</strong> ·{' '}
                <strong>100% diagram 2D</strong>
              </span>
              <span>Kartu #1 otomatis terbuka agar kamu bisa langsung belajar</span>
            </div>
          </div>

          {groupedByStage.length === 0 ? (
            <div className="al-empty">
              Tidak ada struktur yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            groupedByStage.map(([stageTitle, items]) => (
              <section key={stageTitle} className="al-stage-group">
                <div className="al-stage-group-head">
                  <h2 className="al-stage-group-title">{stageTitle}</h2>
                  <span className="al-stage-group-count">{items.length} rincian</span>
                </div>
                {items.map((s) => (
                  <StructureCard
                    key={s.id}
                    s={s}
                    index={s._index}
                    systemSlug={sys.slug}
                    user={user}
                    forceExpandState={forceExpandState}
                  />
                ))}
              </section>
            ))
          )}

          {/* Navigasi Urutan Belajar Antar-Sistem */}
          <nav className="al-next-prev-nav" aria-label="Navigasi urutan modul">
            {prevSystem ? (
              <Link to={`/anatomy-lab/sistem/${prevSystem.slug}`} className="al-nav-card">
                <span className="al-nav-card-dir">&larr; Modul Sebelumnya (#{prevSystem.stepOrder})</span>
                <strong>
                  {prevSystem.icon} {prevSystem.name}
                </strong>
              </Link>
            ) : (
              <div />
            )}
            {nextSystem && (
              <Link
                to={`/anatomy-lab/sistem/${nextSystem.slug}`}
                className="al-nav-card al-nav-card--next"
              >
                <span className="al-nav-card-dir">Modul Selanjutnya (#{nextSystem.stepOrder}) &rarr;</span>
                <strong>
                  {nextSystem.icon} {nextSystem.name}
                </strong>
              </Link>
            )}
          </nav>
        </>
      )}
    </QuizShell>
  );
}
