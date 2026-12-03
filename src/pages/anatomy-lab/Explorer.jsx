// src/pages/anatomy-lab/Explorer.jsx — route: /anatomy-lab/explorer
// JUJUR: model 3D (Open Anatomy 3D / Google Model Viewer / Z-Anatomy) BELUM diintegrasikan ke project ini.
// Alasan: bagian 7 & 16 MASTER PROMPT mewajibkan audit lisensi, struktur mesh, dan katalog asli SEBELUM
// memasang viewer — itu kerja terpisah (clone repo model, periksa README/LICENSE/catalog) yang belum dilakukan
// di sesi ini. Daripada membuat "interaksi 3D palsu" (dilarang eksplisit di bagian 15 & 21), halaman ini
// menampilkan status apa adanya + fallback jujur ke daftar struktur per sistem.
import { Link } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import '../../styles/anatomyLab.css';

export default function Explorer() {
  return (
    <QuizShell maxWidth={720}>
      <span className="qz-eyebrow">ANATOMY EXPLORER (3D)</span>
      <h1 className="qz-heading">Viewer 3D — Belum Terintegrasi</h1>
      <div className="qz-disclaimer">
        <span className="qz-dc-icon" aria-hidden="true"><i className="fa-solid fa-cube" /></span>
        <p>
          Model 3D (Open Anatomy 3D, Google Model Viewer, atau Z-Anatomy) belum dipasang di halaman ini.
          Mengintegrasikannya butuh audit lisensi aset dan verifikasi catalog/mesh key dari repo sumber dulu
          (lihat <code>docs/ANATOMY_ASSET_CREDITS.md</code>) — itu belum dikerjakan supaya tidak ada klik/mesh
          yang "pura-pura" interaktif padahal belum diverifikasi ke aslinya.
        </p>
      </div>
      <p className="qz-subtext">
        Stack project sudah siap untuk ini (Three.js, React Three Fiber) begitu aset model siap dipakai.
        Untuk sekarang, jelajahi struktur lewat daftar per sistem:
      </p>
      <Link to="/anatomy-lab/sistem" className="al-btn al-btn-primary" style={{ display: 'inline-block', textDecoration: 'none', marginTop: 10 }}>
        Buka Learn by System
      </Link>
    </QuizShell>
  );
}
