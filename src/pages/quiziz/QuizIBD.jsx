// src/pages/quiziz/QuizIBD.jsx — route: /quiziz/ibd
// Grid TM IBD + akses langsung ke Bank Soal UTS IBD (200 HOTS + 50 Simulasi 2026) dan Materi UAS.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import TMPicker from '../../components/quiz/TMPicker';
import QuizShell from '../../components/quiz/QuizShell';
import CourseWorkspace from '../../components/quiz/CourseWorkspace';
import { AiDisclaimer } from '../../components/quiz/AiDisclaimer';
import { availableTM } from '../../data/quiziz/ibd/manifest';
import { PATHS } from '../../data/quiziz/routes';
import '../../styles/quizUas.css';

export default function QuizIBD() {
  const [tm, setTm] = useState(null);

  return (
    <QuizShell maxWidth={960}>
      <CourseWorkspace slug="ibd" active="latsol">
        <div className="uas-page">
          <AiDisclaimer />
          <div className="uas-home-banner">
            <div className="uas-home-banner-copy">
              <span className="uas-home-kicker">
                <i className="fa-solid fa-dna" aria-hidden="true" /> Bank Soal UTS IBD Tersedia
              </span>
              <h2>250 Soal UTS IBD Siap Dikerjakan</h2>
              <p>
                Tersedia 200 soal HOTS Bahan Belajar dan 50 soal Simulasi UTS IBD 2026 lengkap dengan pengulangan 2× untuk soal salah.
              </p>
            </div>
            <div className="uas-home-actions">
              <Link to={`${PATHS.uasUts}?matkul=ibd`} className="qz-btn qz-btn-primary">
                Mulai Latsol UTS IBD →
              </Link>
              <Link to="/quiziz/ibd/materi" className="qz-row-link">
                Materi UAS IBD (7 Sistem)
              </Link>
              <Link to="/anatomy-lab" className="qz-row-link">
                Anatomy Structured (Beta) 3D
              </Link>
            </div>
          </div>
          <TMPicker subjectName="Ilmu Biomedik Dasar" subjectSlug="ibd" availableTM={availableTM} onSelectTM={setTm} />
          {tm !== null && (
            <p style={{ textAlign: 'center', color: 'var(--qzg-text-dim)', fontSize: 13, marginTop: 16 }}>
              TM {tm} belum ada kontennya. Gunakan Bank Soal UTS IBD di atas atau Materi UAS.
            </p>
          )}
        </div>
      </CourseWorkspace>
    </QuizShell>
  );
}
