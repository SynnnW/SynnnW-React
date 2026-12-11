// src/pages/quiziz/QuizRiwayat.jsx — route: /quiziz/riwayat
// Halaman khusus Riwayat Pengerjaan Latsol & Refleksi Soal Salah lintas semua mata kuliah.
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import QuizHistoryPanel from '../../components/quiz/QuizHistoryPanel';
import useQuizAuth from '../../components/quiz/useQuizAuth';
import { PATHS } from '../../data/quiziz/routes';
import '../../styles/quizUas.css';

export default function QuizRiwayat() {
  const user = useQuizAuth();

  useEffect(() => {
    document.title = 'Riwayat & Refleksi Latsol · SynnnW Quiziz';
  }, []);

  return (
    <QuizShell maxWidth={1040}>
      <div className="uas-page">
        <section className="uas-hero-card">
          <div className="uas-sec-head">
            <div>
              <span className="uas-hero-kicker">
                <i className="fa-solid fa-clock-rotate-left" aria-hidden="true" /> Quiziz · Riwayat &amp; Evaluasi Diri
              </span>
              <h1 className="uas-hero-title">Riwayat Latsol &amp; Refleksi Soal Salah</h1>
              <p className="uas-hero-lead" style={{ margin: 0 }}>
                Semua latihan soal dan simulasi UAS yang selesai dikerjakan tercatat otomatis di sini. Klik salah satu sesi untuk melihat daftar soal yang keliru, jawabanmu vs kunci benar, pembahasan, lalu tandai soal yang sudah kamu pahami.
              </p>
            </div>
            <div className="uas-hero-actions">
              <Link to={PATHS.uas} className="qz-btn qz-btn-primary">
                <i className="fa-solid fa-graduation-cap" aria-hidden="true" /> Pusat UAS
              </Link>
              <Link to={PATHS.profil} className="qz-row-link">
                <i className="fa-solid fa-id-card" aria-hidden="true" /> Profil
              </Link>
              <Link to={PATHS.beranda} className="qz-row-link">
                ← Beranda
              </Link>
            </div>
          </div>
        </section>

        <QuizHistoryPanel
          user={user}
          heading="Semua Riwayat Pengerjaan"
          subtitle="Filter berdasarkan mata kuliah, topik yang sering salah, atau cari kata kunci soal untuk fokus belajar ulang."
        />
      </div>
    </QuizShell>
  );
}
