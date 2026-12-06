// src/pages/anatomy-lab/AnatomyLabHub.jsx — route: /anatomy-lab
// Halaman menu utama Anatomy Structured (Beta) untuk praktikum IBD berbasis modul + Open Anatomy 3D.
import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import { SYSTEMS, availableSystemCount, getAllStructures } from '../../data/anatomy-lab/registry';
import { OPEN_ANATOMY_ATTRIBUTION } from '../../lib/anatomy3d/loadAnatomyModel';
import { PATHS } from '../../data/quiziz/routes';
import { openBeginnerTutorial } from '../../components/quiz/tutorialBus';
import '../../styles/anatomyLab.css';

const MODULES = [
  {
    to: '/anatomy-lab/explorer',
    ico: '🫀',
    name: 'Anatomy Explorer 3D',
    sub: 'Model 3D interaktif Pria/Wanita · klik organ & fokus otomatis',
    featured: true,
    badge: '3D Aktif',
  },
  { to: '/anatomy-lab/sistem', ico: '🧬', name: 'Learn by System', sub: 'Belajar terstruktur 11 sistem (9 sistem IBD + Fisiologi Dinamis & Biologi Sel)' },
  { to: '/anatomy-lab/kamus', ico: '🔎', name: 'Anatomy Dictionary', sub: 'Cari istilah Indonesia / Latin / Inggris + lompat ke 3D' },
  { to: '/anatomy-lab/flashcard', ico: '🗂️', name: 'Flashcard Learning', sub: 'Hafalan cepat dengan kartu bolak-balik' },
  { to: '/anatomy-lab/latihan', ico: '🎯', name: 'Identification Practice', sub: 'Latihan pilihan ganda fungsi & struktur' },
  { to: '/anatomy-lab/ujian', ico: '⏱️', name: 'Simulasi Ujian Praktikum', sub: '10 soal · 3 sistem · timer 10 menit' },
  { to: '/anatomy-lab/progress', ico: '📈', name: 'Learning Progress', sub: 'Pantau penguasaan & riwayat ujianmu' },
];

const FEATURED_3D_MODELS = [
  { label: '🧬 Sel Hewan', to: '/anatomy-lab/explorer?key=cell_animal&system=biologi-sel' },
  { label: '🌿 Sel Tumbuhan', to: '/anatomy-lab/explorer?key=cell_plant&system=biologi-sel' },
  { label: '⚡ Neuron 3D', to: '/anatomy-lab/explorer?key=cell_neuron&system=biologi-sel' },
  { label: '💪 Sel Otot', to: '/anatomy-lab/explorer?key=cell_muscle&system=biologi-sel' },
  { label: '🛡️ Leukosit', to: '/anatomy-lab/explorer?key=cell_wbc&system=biologi-sel' },
  { label: '🧬 Heliks DNA', to: '/anatomy-lab/explorer?key=cell_dna&system=biologi-sel' },
  { label: '🦷 Histologi Gigi', to: '/anatomy-lab/explorer?key=physio_histology_tooth&system=fisiologi-dinamis' },
  { label: '❤️ Alur Kardio', to: '/anatomy-lab/explorer?key=physio_cardio_flow&system=fisiologi-dinamis' },
  { label: '🫀 Jantung Detail', to: '/anatomy-lab/explorer?key=organ_heart_isolated&system=kardiovaskular' },
  { label: '🫘 Ginjal Detail', to: '/anatomy-lab/explorer?key=organ_kidney_isolated&system=perkemihan' },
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

      <span className="qz-eyebrow">ANATOMY STRUCTURED · BETA</span>
      <h1 className="qz-heading">
        Anatomy Structured <span className="al-beta-tag">Beta</span>
      </h1>
      <p className="qz-subtext">
        Ruang belajar anatomi &amp; fisiologi terstruktur untuk praktikum IBD, lengkap dengan model 3D interaktif.
        Seluruh <strong>{n} dari {SYSTEMS.length} sistem tubuh</strong> ({stats.total} struktur terverifikasi,{' '}
        <strong>{stats.with3d} struktur terhubung ke mesh 3D</strong>) sudah aktif termasuk <strong>Biologi Sel, DNA, &amp; Fisiologi Dinamis</strong>.
      </p>

      <div className="al-inspector-card" style={{ marginBottom: 14, padding: '14px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
          <strong style={{ fontSize: '.9rem' }}>Akses Langsung Model 3D Biologi Sel, DNA &amp; Histologi</strong>
          <Link to="/anatomy-lab/sistem/biologi-sel" className="al-tile-sub" style={{ fontWeight: 600 }}>
            Buka Modul Biologi Sel &rarr;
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

      <div className="qz-disclaimer">
        <span className="qz-dc-icon" aria-hidden="true"><i className="fa-solid fa-circle-info" /></span>
        <p>
          Semua fakta struktur di sini dirangkum langsung dari modul praktikum IBD kampus (lengkap dengan sumber halaman),
          sedangkan model 3D menggunakan aset open-source <strong>Open Anatomy 3D</strong>, <strong>BodyParts3D</strong>, <strong>3DCell</strong>, dan <strong>Oralis</strong>. Fitur ini masih berstatus{' '}
          <strong>Beta</strong> — kalau ketemu bug atau mesh kurang pas, bisa langsung lapor lewat halaman saran.
        </p>
      </div>

      <div className="al-grid">
        {MODULES.map((m) => (
          <Link key={m.to} to={m.to} className={`al-tile${m.featured ? ' al-tile--featured' : ''}`}>
            <span className="al-tile-ico" aria-hidden="true">{m.ico}</span>
            <span className="al-tile-name">
              {m.name}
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
