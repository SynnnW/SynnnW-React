// src/pages/quiziz/QuizKesglob.jsx — route: /quiziz/kesglob
// Grid TM Kesehatan Global + akses langsung ke Bank Soal UTS Kesehatan Global (100 Belajar + 50 Simulasi).
import { useState } from 'react';
import { Link } from 'react-router-dom';
import TMPicker from '../../components/quiz/TMPicker';
import QuizShell from '../../components/quiz/QuizShell';
import CourseWorkspace from '../../components/quiz/CourseWorkspace';
import { AiDisclaimer } from './QuizBahasaInggris';
import { availableTM } from '../../data/quiziz/kesglob/manifest';
import { PATHS } from '../../data/quiziz/routes';
import '../../styles/quizUas.css';

export default function QuizKesglob() {
  const [tm, setTm] = useState(null);

  return (
    <QuizShell maxWidth={960}>
      <CourseWorkspace slug="kesglob" active="latsol">
        <div className="uas-page">
          <AiDisclaimer />
          <div className="uas-home-banner">
            <div className="uas-home-banner-copy">
              <span className="uas-home-kicker">
                <i className="fa-solid fa-earth-asia" aria-hidden="true" /> Bank Soal UTS Kesehatan Global Tersedia
              </span>
              <h2>150 Soal UTS Kesehatan Global Siap Dikerjakan</h2>
              <p>
                Tersedia 100 soal Bahan Belajar dan 50 soal Simulasi UTS lengkap dengan pembahasan &amp; pengulangan 2× untuk soal salah.
              </p>
            </div>
            <div className="uas-home-actions">
              <Link to={`${PATHS.uasUts}?matkul=kesglob`} className="qz-btn qz-btn-primary">
                Mulai Latsol UTS KesGlob →
              </Link>
              <Link to="/quiziz/kesglob/materi" className="qz-row-link">
                Baca Materi KesGlob
              </Link>
            </div>
          </div>
          <TMPicker subjectName="Kesehatan Global" subjectSlug="kesglob" availableTM={availableTM} onSelectTM={setTm} />
          {tm !== null && (
            <p style={{ textAlign: 'center', color: 'var(--qzg-text-dim)', fontSize: 13, marginTop: 16 }}>
              TM {tm} belum ada kontennya. Gunakan Bank Soal UTS Kesehatan Global di atas.
            </p>
          )}
        </div>
      </CourseWorkspace>
    </QuizShell>
  );
}
