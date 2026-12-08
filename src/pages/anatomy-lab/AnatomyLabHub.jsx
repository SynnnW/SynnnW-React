// src/pages/anatomy-lab/AnatomyLabHub.jsx — route: /anatomy-lab
// Halaman menu utama Anatomy Structured (Beta) untuk praktikum IBD berbasis modul + Open Anatomy 3D.
import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import { LEARNING_TRACKS, SYSTEMS, availableSystemCount, getAllStructures } from '../../data/anatomy-lab/registry';
import { OPEN_ANATOMY_ATTRIBUTION } from '../../lib/anatomy3d/loadAnatomyModel';
import { PATHS } from '../../data/quiziz/routes';
import { openBeginnerTutorial } from '../../components/quiz/tutorialBus';
import '../../styles/anatomyLab.css';

const MODULES = [
  {
    to: '/anatomy-lab/sistem',
    ico: '🗺️',
    name: 'Alur Belajar 4 Tahap (11 Sistem)',
    sub: 'Mulai dari Tahap 1 (Sel & DNA), Tahap 2 (Pertulangan, Saraf, Indera), Tahap 3 (Jantung & Paru), hingga Tahap 4 (Pencernaan, Ginjal & Hormon)',
    featured: true,
    badge: 'Kurikulum Baru',
  },
  {
    to: '/anatomy-lab/explorer',
    ico: '🫀',
    name: 'Anatomy Explorer 3D & 2D',
    sub: 'Model 3D interaktif Pria/Wanita · sorotan kuning #facc15 + skema 2D ilmiah Latin',
    badge: '3D + 2D Aktif',
  },
  { to: '/anatomy-lab/kamus', ico: '🔎', name: 'Anatomy Dictionary', sub: 'Cari istilah Indonesia / Latin / Inggris + pratinjau skema 2D & lompat ke 3D' },
  { to: '/anatomy-lab/flashcard', ico: '🗂️', name: 'Flashcard Learning', sub: 'Hafalan cepat kartu bolak-balik lengkap dengan diagram 2D di balik kartu' },
  { to: '/anatomy-lab/latihan', ico: '🎯', name: 'Identification Practice', sub: 'Latihan pilihan ganda fungsi & struktur dengan bantuan visual 2D & 3D' },
  { to: '/anatomy-lab/ujian', ico: '⏱️', name: 'Simulasi Ujian Praktikum', sub: '10 soal · 3 sistem · timer 10 menit + pembahasan skema 2D' },
  { to: '/anatomy-lab/progress', ico: '📈', name: 'Learning Progress', sub: 'Pantau penguasaan & riwayat ujianmu' },
];

const FEATURED_3D_MODELS = [
  { label: '🦴 Pertulangan & Sendi (23 Rincian)', to: '/anatomy-lab/sistem/skeletal' },
  { label: '🧬 Sel Hewan 3D', to: '/anatomy-lab/explorer?key=cell_animal&system=biologi-sel' },
  { label: '🌿 Sel Tumbuhan 3D', to: '/anatomy-lab/explorer?key=cell_plant&system=biologi-sel' },
  { label: '⚡ Neuron 3D', to: '/anatomy-lab/explorer?key=cell_neuron&system=biologi-sel' },
  { label: '💪 Sel Otot', to: '/anatomy-lab/explorer?key=cell_muscle&system=biologi-sel' },
  { label: '🛡️ Leukosit', to: '/anatomy-lab/explorer?key=cell_wbc&system=biologi-sel' },
  { label: '🧬 Heliks DNA', to: '/anatomy-lab/explorer?key=cell_dna&system=biologi-sel' },
  { label: '🦷 Histologi Gigi', to: '/anatomy-lab/explorer?key=physio_histology_tooth&system=fisiologi-dinamis' },
  { label: '🫀 Jantung & Katup', to: '/anatomy-lab/sistem/kardiovaskular' },
  { label: '🫘 Ginjal & Nefron', to: '/anatomy-lab/sistem/perkemihan' },
];

export default function AnatomyLabHub() {
  const n = availableSystemCount();
  const stats = useMemo(() => {
    const all = getAllStructures();
    const with3d = all.filter((s) => !!s.meshKey).length;
    return { total: all.length, with3d };
  }, []);

  useEffect(() => {
    document.title = 'Anatomy Structured (Beta) · IBD';
  }, []);

  return (
    <QuizShell maxWidth={860}>
      <div className="al-head-row">
        <Link to="/quiziz/ibd/materi" className="al-back-link">
          <i className="fa-solid fa-book-open" aria-hidden="true" /> Materi IBD
        </Link>
        <Link to={PATHS.uas} className="al-back-link">
          <i className="fa-solid fa-graduation-cap" aria-hidden="true" /> Pusat UAS
        </Link>
        <button
          type="button"
          className="al-back-link"
          style={{ cursor: 'pointer', fontFamily: 'inherit' }}
          onClick={() => openBeginnerTutorial(0)}
        >
          <i className="fa-solid fa-compass" aria-hidden="true" /> Tutorial Web
        </button>
      </div>

      <span className="qz-eyebrow">ANATOMY STRUCTURED · KURIKULUM 4 TAHAP</span>
      <h1 className="qz-heading">
        Anatomy Structured <span className="al-beta-tag">2D + 3D</span>
      </h1>
      <p className="qz-subtext">
        Ruang belajar anatomi &amp; fisiologi terstruktur untuk praktikum IBD. Seluruh{' '}
        <strong>{n} sistem tubuh ({stats.total} rincian struktur terverifikasi, {stats.with3d} model 3D, dan 100% diagram 2D)</strong>{' '}
        kini disusun dalam <strong>4 Tahap Kurikulum</strong> agar mudah dipelajari dari dasar hingga siap ujian.
      </p>

      {/* Peta Cepat 4 Tahap Pembelajaran */}
      <div className="al-roadmap-strip">
        {LEARNING_TRACKS.map((track) => {
          const trackSystems = track.slugs
            .map((slug) => SYSTEMS.find((s) => s.slug === slug))
            .filter(Boolean);
          return (
            <div key={track.id} className="al-roadmap-card">
              <div className="al-roadmap-head">
                <span className="al-track-badge">{track.stepBadge}</span>
                <strong>{track.title}</strong>
              </div>
              <div className="al-roadmap-links">
                {trackSystems.map((sys) => (
                  <Link
                    key={sys.slug}
                    to={`/anatomy-lab/sistem/${sys.slug}`}
                    className="al-3d-mini-btn"
                    style={{ textDecoration: 'none' }}
                  >
                    <span>{sys.icon}</span> #{sys.stepOrder} {sys.name} ({sys.data?.structures?.length || 0})
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="al-inspector-card" style={{ marginBottom: 14, padding: '14px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
          <strong style={{ fontSize: '.9rem' }}>Pintasan Materi Favorit (Pertulangan Lengkap, Biologi Sel, Jantung &amp; Ginjal)</strong>
          <Link to="/anatomy-lab/sistem" className="al-tile-sub" style={{ fontWeight: 600 }}>
            Lihat Semua 11 Sistem &rarr;
          </Link>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
          {FEATURED_3D_MODELS.map((m) => (
            <Link key={m.to} to={m.to} className="al-3d-mini-btn" style={{ textDecoration: 'none' }}>
              {m.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="al-grid">
        {MODULES.map((m) => (
          <Link key={m.to} to={m.to} className={`al-tile${m.featured ? ' al-tile--featured' : ''}`}>
            <span className="al-tile-ico" aria-hidden="true">{m.ico}</span>
            <span className="al-tile-name">
              <span>{m.name}</span>
              {m.badge && <span className="al-badge al-badge-3d">{m.badge}</span>}
            </span>
            <span className="al-tile-sub">{m.sub}</span>
          </Link>
        ))}
      </div>

      <div className="al-credit-box">
        <strong>Kredit Model 3D (CC BY 4.0 &amp; MIT):</strong> {OPEN_ANATOMY_ATTRIBUTION}
      </div>
    </QuizShell>
  );
}
