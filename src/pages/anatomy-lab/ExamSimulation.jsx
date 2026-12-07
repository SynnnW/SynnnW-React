// src/pages/anatomy-lab/ExamSimulation.jsx — route: /anatomy-lab/ujian
// Simulasi ujian praktikum Anatomy Structured (Beta): 10 soal acak dari 3 sistem tubuh, waktu 10 menit.
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import useQuizAuth from '../../components/quiz/useQuizAuth';
import { recordDailyActivity } from '../../lib/dailyStreak';
import { buildExam, recordExamResult } from '../../data/anatomy-lab/helpers';
import AnfisDiagram2D from '../../components/quiz/AnfisDiagrams2D';
import { resolveStructure2DDiagram } from '../../lib/anatomy3d/organContextBundles';
import '../../styles/anatomyLab.css';

const DURATION = 10 * 60;

function fmt(s) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export default function ExamSimulation() {
  const user = useQuizAuth();
  const [exam, setExam] = useState(null);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(DURATION);
  const [finished, setFinished] = useState(false);
  const timerRef = useRef(null);
  const recordedRef = useRef(false);

  useEffect(() => {
    document.title = 'Simulasi Ujian · Anatomy Structured (Beta)';
  }, []);

  const start = () => {
    const e = buildExam();
    setExam(e);
    setAnswers({});
    setFlagged({});
    setI(0);
    setLeft(DURATION);
    setFinished(false);
    recordedRef.current = false;
    recordDailyActivity(user, 'anatomy-ujian');
  };

  useEffect(() => {
    if (!exam || finished) return undefined;
    timerRef.current = setInterval(() => {
      setLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          setFinished(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [exam, finished]);

  const total = exam ? exam.questions.length : 0;
  const correct = exam ? exam.questions.filter((q, idx) => answers[idx] === q.correctId).length : 0;
  const score = total ? Math.round((correct / total) * 100) : 0;

  useEffect(() => {
    if (exam && finished && !recordedRef.current) {
      recordedRef.current = true;
      recordExamResult({ score, correct, total, systems: exam.systems });
      recordDailyActivity(user, 'anatomy');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished, exam]);

  if (!exam) {
    return (
      <QuizShell maxWidth={760}>
        <div className="al-head-row">
          <Link to="/anatomy-lab" className="al-back-link">
            <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Anatomy Structured (Beta)
          </Link>
        </div>
        <span className="qz-eyebrow">ANATOMY STRUCTURED (BETA) · SIMULASI UJIAN</span>
        <h1 className="qz-heading">Simulasi Ujian Praktikum</h1>
        <p className="qz-subtext">Format: 10 soal acak dari 3 sistem tubuh, waktu 10 menit, tanpa perlu login. Cocok untuk latihan persiapan praktikum IBD.</p>
        <button type="button" className="al-btn al-btn-primary" onClick={start}>Mulai Simulasi</button>
      </QuizShell>
    );
  }

  if (finished) {
    return (
      <QuizShell maxWidth={760}>
        <div className="al-head-row">
          <Link to="/anatomy-lab" className="al-back-link">
            <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Anatomy Structured (Beta)
          </Link>
        </div>
        <span className="qz-eyebrow">ANATOMY STRUCTURED (BETA) · HASIL</span>
        <h1 className="qz-heading">Hasil Simulasi Ujian</h1>
        <p className="qz-subtext">Nilai: <strong>{score}</strong> ({correct}/{total} benar) · Sistem: {exam.systems.join(', ')}</p>
        {exam.limited && (
          <div className="al-verify-note">
            Ujian ini belum mencakup 3 sistem penuh karena baru {exam.systems.length} sistem yang datanya tersedia.
          </div>
        )}
        <h2 style={{ marginTop: 20 }}>Pembahasan</h2>
        {exam.questions.map((q, idx) => {
          const correctOpt = q.options.find((o) => o.id === q.correctId);
          const given = q.options.find((o) => o.id === answers[idx]);
          const ok = answers[idx] === q.correctId;
          const diag = resolveStructure2DDiagram(correctOpt || q.structure);
          return (
            <div key={`${q.structure.id}-${idx}`} className="al-structure">
              <p className="al-tile-sub">Soal {idx + 1} · {q.structure.systemName}</p>
              <p>{q.structure.function || q.structure.description}</p>
              <p style={{ fontSize: '.86rem' }}>
                Jawabanmu: <strong>{given ? given.nameId : '(kosong)'}</strong> {ok ? '✅' : '❌'}
                {!ok && <> — Benar: <strong>{correctOpt.nameId}</strong> ({correctOpt.nameLatin})</>}
              </p>
              {diag && (
                <div
                  style={{
                    marginTop: 8,
                    marginBottom: 8,
                    padding: '8px 10px',
                    borderRadius: 10,
                    background: 'rgba(15, 23, 42, 0.72)',
                    border: '1px solid rgba(250, 204, 21, 0.25)',
                  }}
                >
                  <AnfisDiagram2D
                    diagram={diag.diagram}
                    part={diag.part}
                    interactive={true}
                    showLegend={true}
                  />
                </div>
              )}
              {correctOpt?.meshKey && (
                <Link
                  to={`/anatomy-lab/explorer?key=${encodeURIComponent(correctOpt.meshKey)}&system=${encodeURIComponent(correctOpt.systemSlug)}`}
                  className="al-btn al-btn-sm"
                  style={{ marginTop: 6 }}
                >
                  <i className="fa-solid fa-cube" aria-hidden="true" /> Lihat di 3D
                </Link>
              )}
            </div>
          );
        })}
        <div className="al-actions">
          <button type="button" className="al-btn al-btn-primary" onClick={start}>Ulangi Simulasi</button>
          <Link to="/anatomy-lab" className="al-btn">Kembali ke Menu</Link>
        </div>
      </QuizShell>
    );
  }

  const q = exam.questions[i];
  const answeredCount = Object.keys(answers).length;

  return (
    <QuizShell maxWidth={760}>
      <div className="al-progress-row">
        <span>Soal {i + 1} / {exam.questions.length} · Terjawab {answeredCount}/{exam.questions.length}</span>
        <span className="al-timer">{fmt(left)}</span>
      </div>

      {/* Navigator nomor soal & penanda Flag */}
      <div className="al-exam-nav" role="navigation" aria-label="Navigasi nomor soal">
        {exam.questions.map((_, idx) => {
          const cls = [
            'al-exam-dot',
            idx === i ? 'is-current' : '',
            answers[idx] ? 'is-answered' : '',
            flagged[idx] ? 'is-flagged' : '',
          ].filter(Boolean).join(' ');
          return (
            <button key={idx} type="button" className={cls} onClick={() => setI(idx)}>
              {idx + 1}{flagged[idx] ? ' ⚑' : ''}
            </button>
          );
        })}
      </div>

      <div className="al-structure">
        <p className="al-tile-sub">{q.structure.systemName}</p>
        <h3>{q.structure.function ? 'Fungsi/struktur mana ini?' : 'Struktur mana ini?'}</h3>
        <p>{q.structure.function || q.structure.description}</p>
      </div>

      {q.options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          className="al-opt"
          data-state={answers[i] === opt.id ? 'selected' : undefined}
          onClick={() => setAnswers((a) => ({ ...a, [i]: opt.id }))}
        >
          {opt.nameId} <em style={{ opacity: .7 }}>({opt.nameLatin})</em>
        </button>
      ))}

      <div className="al-actions">
        <button type="button" className="al-btn" onClick={() => setFlagged((f) => ({ ...f, [i]: !f[i] }))}>
          {flagged[i] ? '⚑ Batal Tandai' : '⚑ Tandai Review'}
        </button>
        <button type="button" className="al-btn" disabled={i === 0} onClick={() => setI((n) => n - 1)}>
          Sebelumnya
        </button>
        {i < exam.questions.length - 1 ? (
          <button type="button" className="al-btn al-btn-primary" onClick={() => setI((n) => n + 1)}>
            Selanjutnya
          </button>
        ) : (
          <button type="button" className="al-btn al-btn-primary" onClick={() => setFinished(true)}>
            Selesai &amp; Nilai
          </button>
        )}
      </div>
    </QuizShell>
  );
}
