// src/pages/anatomy-lab/SystemList.jsx — route: /anatomy-lab/sistem
import { Link } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import { SYSTEMS } from '../../data/anatomy-lab/registry';
import '../../styles/anatomyLab.css';

export default function SystemList() {
  return (
    <QuizShell maxWidth={820}>
      <span className="qz-eyebrow">LEARN BY SYSTEM</span>
      <h1 className="qz-heading">Sembilan Sistem Tubuh</h1>
      <p className="qz-subtext">Urutan default mengikuti rekomendasi belajar bertahap (Skeletal &amp; Saraf Pusat dulu). Semua sistem tetap bisa dibuka manual.</p>
      <div className="al-grid">
        {SYSTEMS.map((s) => (
          <Link key={s.slug} to={`/anatomy-lab/sistem/${s.slug}`} className="al-tile">
            <span className="al-tile-ico" aria-hidden="true">{s.icon}</span>
            <span className="al-tile-name">
              {s.name}
              <span className={`al-badge al-badge-${s.status}`}>{s.status === 'available' ? 'tersedia' : 'pending'}</span>
            </span>
            <span className="al-tile-sub">{s.status === 'available' ? `${s.data.structures.length} struktur` : 'Belum diisi dari modul'}</span>
          </Link>
        ))}
      </div>
    </QuizShell>
  );
}
