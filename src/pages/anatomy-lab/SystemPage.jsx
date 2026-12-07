// src/pages/anatomy-lab/SystemPage.jsx — route: /anatomy-lab/sistem/:slug
import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import AnfisDiagram2D from '../../components/quiz/AnfisDiagrams2D';
import useQuizAuth from '../../components/quiz/useQuizAuth';
import { recordDailyActivity } from '../../lib/dailyStreak';
import { getSystem } from '../../data/anatomy-lab/registry';
import {
  getSubpartsConfig,
  HIGHLIGHT_YELLOW,
  resolveStructure2DDiagram,
} from '../../lib/anatomy3d/organContextBundles';
import '../../styles/anatomyLab.css';

function StructureCard({ s, systemSlug, user }) {
  const [open, setOpen] = useState(false);
  const diagram2D = resolveStructure2DDiagram({ ...s, systemSlug });
  const subparts3D = s.meshKey ? getSubpartsConfig(s.meshKey) : null;

  return (
    <div className="al-structure">
      <button
        type="button"
        onClick={() => {
          const nextOpen = !open;
          setOpen(nextOpen);
          if (nextOpen) recordDailyActivity(user, 'anatomy-materi');
        }}
        aria-expanded={open}
        style={{ all: 'unset', cursor: 'pointer', display: 'block', width: '100%' }}
      >
        <h3>
          <span>{s.nameId}</span>
          <span className="al-latin">· {s.nameLatin}</span>
          {s.meshKey && <span className="al-badge al-badge-3d">3D</span>}
          {diagram2D && (
            <span
              className="al-badge"
              style={{
                background: 'rgba(250, 204, 21, 0.16)',
                color: HIGHLIGHT_YELLOW,
                border: `1px solid ${HIGHLIGHT_YELLOW}`,
                marginLeft: 6,
              }}
            >
              2D Detail
            </span>
          )}
        </h3>
        {s.nameEnglish && s.nameEnglish !== '—' && <span className="al-tile-sub">EN: {s.nameEnglish}</span>}
      </button>
      {open && (
        <>
          <dl>
            {s.location && <><dt>Lokasi</dt><dd>{s.location}</dd></>}
            <dt>Deskripsi</dt><dd>{s.description}</dd>
            {s.function && <><dt>Fungsi</dt><dd>{s.function}</dd></>}
          </dl>

          {/* Diagram Skema 2D Vektor Interaktif dengan Sorotan Kuning & Nama Ilmiah */}
          {diagram2D && (
            <div
              className="al-structure-2d-card"
              style={{
                marginTop: 12,
                marginBottom: 12,
                padding: '12px 14px',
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
                  marginBottom: 8,
                }}
              >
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

          {/* Rincian Sub-Bagian & Organel Berwarna Ilmiah (untuk Sel, DNA, Histologi Gigi, Organ High-Detail) */}
          {subparts3D && (
            <div
              style={{
                marginTop: 10,
                marginBottom: 12,
                padding: '10px 12px',
                borderRadius: 10,
                background: 'rgba(30, 41, 59, 0.65)',
                border: '1px solid rgba(148, 163, 184, 0.22)',
              }}
            >
              <div style={{ fontSize: '.76rem', fontWeight: 700, color: '#e2e8f0', marginBottom: 8 }}>
                <i className="fa-solid fa-palette" aria-hidden="true" style={{ color: HIGHLIGHT_YELLOW, marginRight: 6 }} />
                {subparts3D.title}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 6 }}>
                {subparts3D.parts.map((p) => (
                  <div
                    key={p.subKey}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 8,
                      padding: '6px 8px',
                      borderRadius: 8,
                      background: 'rgba(15, 23, 42, 0.65)',
                      border: '1px solid rgba(148, 163, 184, 0.16)',
                    }}
                  >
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
                    <div style={{ fontSize: '.73rem', lineHeight: 1.32 }}>
                      <strong style={{ color: '#f8fafc', display: 'block' }}>{p.nameId}</strong>
                      <em style={{ color: '#94a3b8', fontSize: '.68rem', display: 'block' }}>{p.nameLatin}</em>
                      <span style={{ color: '#cbd5e1', fontSize: '.69rem' }}>{p.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {s.note && <div className="al-verify-note"><strong>Catatan verifikasi:</strong> {s.note}</div>}
          {s.clinicalNote && <div className="al-verify-note"><strong>Catatan klinis & lisensi:</strong> {s.clinicalNote}</div>}
          <div className="al-structure-foot">
            <span className="al-source">
              Sumber: {s.source?.file || s.source?.repo || 'Sumber Terverifikasi'}{s.source?.page ? `, ${typeof s.source.page === 'number' ? `hal. ${s.source.page}` : s.source.page}` : ''}{s.source?.section ? ` — ${s.source.section}` : ''} · {s.verificationStatus}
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
        </>
      )}
    </div>
  );
}

export default function SystemPage() {
  const { slug } = useParams();
  const user = useQuizAuth();
  const sys = getSystem(slug);

  useEffect(() => {
    if (sys) document.title = `${sys.name} · Anatomy Structured (Beta)`;
  }, [sys]);

  if (!sys) return <Navigate to="/anatomy-lab/sistem" replace />;

  return (
    <QuizShell maxWidth={860}>
      <div className="al-head-row">
        <Link to="/anatomy-lab/sistem" className="al-back-link">
          <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Semua Sistem
        </Link>
        <Link to={`/anatomy-lab/explorer?system=${encodeURIComponent(sys.slug)}`} className="al-back-link">
          <i className="fa-solid fa-cube" aria-hidden="true" /> Explorer 3D
        </Link>
      </div>

      <span className="qz-eyebrow">ANATOMY STRUCTURED (BETA)</span>
      <h1 className="qz-heading" style={{ marginTop: 6 }}>{sys.icon} {sys.name}</h1>
      {sys.readerBabId && (
        <p className="al-tile-sub" style={{ marginBottom: 14 }}>
          Mau baca modul lengkapnya? <Link to={`/quiziz/ibd/praktikum/${sys.readerBabId}`}>Buka di reader materi praktikum IBD &rarr;</Link>
        </p>
      )}

      {sys.status !== 'available' ? (
        <div className="qz-disclaimer">
          <span className="qz-dc-icon" aria-hidden="true"><i className="fa-solid fa-triangle-exclamation" /></span>
          <p>
            Data sistem ini belum diekstrak &amp; diverifikasi dari modul ({sys.sourceFiles.join(', ')}).
            Supaya tidak mengarang materi akademik, halaman ini sengaja dikosongkan dulu sampai modulnya dibaca.
          </p>
        </div>
      ) : (
        <>
          <p className="qz-subtext">{sys.data.intro || sys.data.sourceSummary?.coverage}</p>
          <p className="al-tile-sub" style={{ marginBottom: 12 }}>
            Ketuk kartu struktur untuk membuka rincian lokasi, fungsi, <strong>Skema Detail 2D Interaktif (dengan nama ilmiah Latin & sorotan kuning)</strong>, serta tombol <strong>Lihat di 3D</strong>.
          </p>
          {sys.data.structures.map((s) => <StructureCard key={s.id} s={s} systemSlug={sys.slug} user={user} />)}
        </>
      )}
    </QuizShell>
  );
}
