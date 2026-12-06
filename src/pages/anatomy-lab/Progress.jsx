// src/pages/anatomy-lab/Progress.jsx — route: /anatomy-lab/progress
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import useQuizAuth from '../../components/quiz/useQuizAuth';
import { loadProgress } from '../../data/anatomy-lab/helpers';
import { getAllStructures, SYSTEMS } from '../../data/anatomy-lab/registry';
import { syncAnatomyProgressFromCloud } from '../../lib/learningProgressSync';
import '../../styles/anatomyLab.css';

export default function Progress() {
  const user = useQuizAuth();
  const [prog, setProg] = useState(() => loadProgress());
  const all = useMemo(() => getAllStructures(), []);
  const entries = Object.entries(prog).filter(([k]) => k !== '__examHistory');
  const mastered = entries.filter(([, v]) => v.streak >= 2).length;
  const needReview = entries.filter(([, v]) => v.streak === 0 && v.seen > 0).length;
  const history = prog.__examHistory || [];

  useEffect(() => {
    document.title = 'Learning Progress · Anatomy Structured (Beta)';
  }, []);

  useEffect(() => {
    let alive = true;
    syncAnatomyProgressFromCloud(user).then((next) => {
      if (alive && next) setProg(next);
    });
    return () => { alive = false; };
  }, [user]);

  const bySystem = SYSTEMS.filter((s) => s.status === 'available').map((s) => {
    const ids = s.data.structures.map((x) => x.id);
    const seen = ids.filter((id) => prog[id]?.seen > 0).length;
    return { slug: s.slug, name: s.name, seen, total: ids.length };
  });

  return (
    <QuizShell maxWidth={760}>
      <div className="al-head-row">
        <Link to="/anatomy-lab" className="al-back-link">
          <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Anatomy Structured (Beta)
        </Link>
      </div>

      <span className="qz-eyebrow">ANATOMY STRUCTURED (BETA) · PROGRESS</span>
      <h1 className="qz-heading">Perkembangan Belajarmu</h1>

      <div className="al-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))' }}>
        <div className="al-structure"><h3>{entries.length}</h3><p className="al-tile-sub">struktur dipelajari / {all.length} total</p></div>
        <div className="al-structure"><h3>{mastered}</h3><p className="al-tile-sub">sudah dikuasai (streak ≥ 2)</p></div>
        <div className="al-structure"><h3>{needReview}</h3><p className="al-tile-sub">perlu diulang</p></div>
        <div className="al-structure"><h3>{history.length}</h3><p className="al-tile-sub">riwayat simulasi ujian</p></div>
      </div>

      <h2 style={{ marginTop: 24 }}>Per Sistem</h2>
      {bySystem.map((s) => (
        <div key={s.slug} className="al-structure" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <span>{s.name}: <strong>{s.seen}/{s.total}</strong> struktur disentuh</span>
          <Link to={`/anatomy-lab/sistem/${s.slug}`} className="al-tile-sub">Buka &rarr;</Link>
        </div>
      ))}

      {history.length > 0 && (
        <>
          <h2 style={{ marginTop: 24 }}>Riwayat Simulasi Ujian</h2>
          {history.map((h, idx) => (
            <div key={idx} className="al-structure">
              <p style={{ margin: 0 }}>
                Nilai <strong>{h.score}</strong> ({h.correct}/{h.total}) · {h.systems.join(', ')} · {new Date(h.at).toLocaleString('id-ID')}
              </p>
            </div>
          ))}
        </>
      )}
    </QuizShell>
  );
}
