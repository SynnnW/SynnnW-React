// src/pages/anatomy-lab/SystemPage.jsx — route: /anatomy-lab/sistem/:slug
import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import { getSystem } from '../../data/anatomy-lab/registry';
import '../../styles/anatomyLab.css';

function StructureCard({ s }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="al-structure">
      <button type="button" onClick={() => setOpen((o) => !o)} style={{ all: 'unset', cursor: 'pointer', display: 'block', width: '100%' }}>
        <h3>{s.nameId} <span className="al-latin">· {s.nameLatin}</span></h3>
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
          <div className="al-source">
            Sumber: {s.source.file}{s.source.page ? `, hal. ${s.source.page}` : ''}{s.source.section ? ` — ${s.source.section}` : ''} · status: {s.verificationStatus}
          </div>
        </>
      )}
    </div>
  );
}

export default function SystemPage() {
  const { slug } = useParams();
  const sys = getSystem(slug);
  if (!sys) return <Navigate to="/anatomy-lab/sistem" replace />;

  return (
    <QuizShell maxWidth={820}>
      <Link to="/anatomy-lab/sistem" className="al-tile-sub">&larr; Semua sistem</Link>
      <h1 className="qz-heading" style={{ marginTop: 8 }}>{sys.icon} {sys.name}</h1>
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
          <p className="qz-subtext">{sys.data.intro}</p>
          {sys.data.structures.map((s) => <StructureCard key={s.id} s={s} />)}
        </>
      )}
    </QuizShell>
  );
}
