// src/pages/anatomy-lab/SystemPage.jsx — route: /anatomy-lab/sistem/:slug
import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import useQuizAuth from '../../components/quiz/useQuizAuth';
import { recordDailyActivity } from '../../lib/dailyStreak';
import { getSystem } from '../../data/anatomy-lab/registry';
import '../../styles/anatomyLab.css';

function StructureCard({ s, systemSlug, user }) {
  const [open, setOpen] = useState(false);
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
                <i className="fa-solid fa-cube" aria-hidden="true" /> Lihat di 3D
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
            Ketuk kartu struktur untuk membuka rincian lokasi, fungsi, sumber halaman, serta tombol <strong>Lihat di 3D</strong> (untuk struktur berlabel 3D).
          </p>
          {sys.data.structures.map((s) => <StructureCard key={s.id} s={s} systemSlug={sys.slug} user={user} />)}
        </>
      )}
    </QuizShell>
  );
}
