// src/pages/anatomy-lab/AnatomyLabHub.jsx — route: /anatomy-lab
// Halaman menu utama SYNNNW ANATOMY LAB. Lihat registry.js untuk status tiap sistem (available/pending).
import { Link } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import { SYSTEMS, availableSystemCount } from '../../data/anatomy-lab/registry';
import '../../styles/anatomyLab.css';

const MODULES = [
  { to: '/anatomy-lab/sistem', ico: '🧬', name: 'Learn by System', sub: 'Belajar per 9 sistem tubuh' },
  { to: '/anatomy-lab/explorer', ico: '🫀', name: 'Anatomy Explorer (3D)', sub: 'Lihat status viewer 3D' },
  { to: '/anatomy-lab/kamus', ico: '🔎', name: 'Anatomy Dictionary', sub: 'Cari istilah Indonesia/Latin/Inggris' },
  { to: '/anatomy-lab/flashcard', ico: '🗂️', name: 'Flashcard Learning', sub: 'Hafalan dengan kartu bolak-balik' },
  { to: '/anatomy-lab/latihan', ico: '🎯', name: 'Identification Practice', sub: 'Latihan pilihan ganda per struktur' },
  { to: '/anatomy-lab/ujian', ico: '⏱️', name: 'IBD Exam Simulation', sub: '10 soal · 3 sistem · 10 menit' },
  { to: '/anatomy-lab/progress', ico: '📈', name: 'Learning Progress', sub: 'Lihat perkembangan belajarmu' },
];

export default function AnatomyLabHub() {
  const n = availableSystemCount();
  return (
    <QuizShell maxWidth={820}>
      <span className="qz-eyebrow">SYNNNW ANATOMY LAB</span>
      <h1 className="qz-heading">Explore the Human Body. Understand Every Structure.</h1>
      <p className="qz-subtext">
        Belajar anatomi &amp; fisiologi untuk ujian praktikum IBD, berdasarkan modul praktikum asli.
        Saat ini {n} dari {SYSTEMS.length} sistem tubuh sudah punya data terverifikasi — sisanya masih{' '}
        <strong>pending</strong> (lihat status di setiap kartu sistem).
      </p>

      <div className="qz-disclaimer">
        <span className="qz-dc-icon" aria-hidden="true"><i className="fa-solid fa-circle-info" /></span>
        <p>
          Semua materi di sini diambil langsung dari modul praktikum IBD kampus, bukan dikarang dari pengetahuan umum.
          Bagian yang belum sempat diverifikasi ke modul ditandai jelas, tidak disembunyikan.
        </p>
      </div>

      <div className="al-grid">
        {MODULES.map((m) => (
          <Link key={m.to} to={m.to} className="al-tile">
            <span className="al-tile-ico" aria-hidden="true">{m.ico}</span>
            <span className="al-tile-name">{m.name}</span>
            <span className="al-tile-sub">{m.sub}</span>
          </Link>
        ))}
      </div>
    </QuizShell>
  );
}
