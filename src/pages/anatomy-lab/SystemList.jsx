// src/pages/anatomy-lab/SystemList.jsx — route: /anatomy-lab/sistem
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import { SYSTEMS } from '../../data/anatomy-lab/registry';
import '../../styles/anatomyLab.css';

export default function SystemList() {
  useEffect(() => {
    document.title = 'Learn by System · Anatomy Structured (Beta)';
  }, []);

  return (
    <QuizShell maxWidth={860}>
      <div className="al-head-row">
        <Link to="/anatomy-lab" className="al-back-link">
          <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Anatomy Structured (Beta)
        </Link>
        <Link to="/anatomy-lab/explorer" className="al-back-link">
          <i className="fa-solid fa-cube" aria-hidden="true" /> Explorer 3D
        </Link>
      </div>

      <span className="qz-eyebrow">ANATOMY STRUCTURED (BETA) · LEARN BY SYSTEM</span>
      <h1 className="qz-heading">{SYSTEMS.length} Sistem Tubuh &amp; Biologi Sel</h1>
      <p className="qz-subtext">
        Mencakup 9 sistem praktikum IBD (Skeletal, Saraf Pusat &amp; Tepi, Respirasi, Pencernaan, Kardiovaskular, Perkemihan, Indera, Endokrin) ditambah <strong>Fisiologi Dinamis &amp; Histologi</strong> serta <strong>Biologi Sel &amp; Molekuler</strong>.
      </p>
      <div className="al-grid">
        {SYSTEMS.map((s) => {
          const total = s.data?.structures?.length || 0;
          const count3d = s.data?.structures?.filter((x) => !!x.meshKey).length || 0;
          return (
            <Link key={s.slug} to={`/anatomy-lab/sistem/${s.slug}`} className="al-tile">
              <span className="al-tile-ico" aria-hidden="true">{s.icon}</span>
              <span className="al-tile-name">
                {s.name}
                <span className={`al-badge al-badge-${s.status}`}>{s.status === 'available' ? 'tersedia' : 'pending'}</span>
              </span>
              <span className="al-tile-sub">
                {s.status === 'available'
                  ? `${total} struktur${count3d > 0 ? ` · ${count3d} di 3D` : ''}`
                  : 'Belum diisi dari modul'}
              </span>
            </Link>
          );
        })}
      </div>
    </QuizShell>
  );
}
