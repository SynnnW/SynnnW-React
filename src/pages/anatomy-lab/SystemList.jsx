// src/pages/anatomy-lab/SystemList.jsx — route: /anatomy-lab/sistem
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import { LEARNING_TRACKS, SYSTEMS } from '../../data/anatomy-lab/registry';
import '../../styles/anatomyLab.css';

export default function SystemList() {
  const [selectedTrack, setSelectedTrack] = useState('all');

  useEffect(() => {
    document.title = 'Alur Belajar 11 Sistem · Anatomy Structured (Beta)';
  }, []);

  const visibleTracks =
    selectedTrack === 'all'
      ? LEARNING_TRACKS
      : LEARNING_TRACKS.filter((t) => t.id === selectedTrack);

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

      <span className="qz-eyebrow">KURIKULUM TERSTRUKTUR · 4 TAHAP PEMBELAJARAN</span>
      <h1 className="qz-heading">Alur Belajar {SYSTEMS.length} Sistem Tubuh &amp; Sel</h1>
      <p className="qz-subtext">
        Urutan materi disusun bertahap dari <strong>Fondasi Sel &amp; Jaringan</strong>, lanjut ke{' '}
        <strong>Pertulangan, Saraf &amp; Indera</strong>, kemudian <strong>Jantung &amp; Paru (Kardiorespirasi)</strong>,
        hingga <strong>Pencernaan, Perkemihan &amp; Endokrin</strong>. Setiap struktur dilengkapi{' '}
        <strong>Skema Detail 2D Interaktif (Sorot Kuning #facc15)</strong> dan <strong>Model 3D</strong>.
      </p>

      {/* Filter Tahap Kurikulum */}
      <div className="al-chip-row" role="tablist" aria-label="Filter tahap kurikulum">
        <button
          type="button"
          className={`al-chip${selectedTrack === 'all' ? ' is-active' : ''}`}
          onClick={() => setSelectedTrack('all')}
        >
          Semua Tahap ({SYSTEMS.length} Sistem)
        </button>
        {LEARNING_TRACKS.map((track) => (
          <button
            key={track.id}
            type="button"
            className={`al-chip${selectedTrack === track.id ? ' is-active' : ''}`}
            onClick={() => setSelectedTrack(track.id)}
          >
            {track.stepBadge} · {track.slugs.length} Sistem
          </button>
        ))}
      </div>

      {visibleTracks.map((track) => {
        const trackSystems = track.slugs
          .map((slug) => SYSTEMS.find((s) => s.slug === slug))
          .filter(Boolean);

        return (
          <section key={track.id} className="al-track-section">
            <div className="al-track-head">
              <div className="al-track-badge">{track.stepBadge}</div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <h2 className="al-track-title">{track.title}</h2>
                <p className="al-track-sub">{track.subtitle}</p>
              </div>
            </div>

            <div className="al-grid">
              {trackSystems.map((s) => {
                const total = s.data?.structures?.length || 0;
                const count3d = s.data?.structures?.filter((x) => !!x.meshKey).length || 0;
                return (
                  <Link key={s.slug} to={`/anatomy-lab/sistem/${s.slug}`} className="al-tile">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <span className="al-tile-ico" aria-hidden="true">{s.icon}</span>
                      <span className="al-step-pill">Modul #{s.stepOrder}</span>
                    </div>
                    <span className="al-tile-name">
                      <span>{s.name}</span>
                      <span className="al-badge al-badge-3d">2D + 3D</span>
                    </span>
                    {s.summary && <span className="al-tile-sub">{s.summary}</span>}
                    <span className="al-tile-meta">
                      <strong>{total} rincian struktur</strong>
                      {count3d > 0 ? ` · ${count3d} model 3D` : ''} · 100% diagram 2D
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </QuizShell>
  );
}
