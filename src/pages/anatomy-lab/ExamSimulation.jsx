// src/pages/anatomy-lab/ExamSimulation.jsx — route: /anatomy-lab/ujian
// Simulasi format ujian praktikum IBD (bagian 13 MASTER PROMPT): 10 soal, 3 sistem tubuh, 10 menit.
// Jujur terhadap data yang ada: kalau sistem `available` < 3, exam.limited = true dan UI bilang apa adanya,
// bukan memaksa 3 sistem palsu.
import { useEffect, useRef, useState } from 'react';
import QuizShell from '../../components/quiz/QuizShell';
import { buildExam, recordExamResult } from '../../data/anatomy-lab/helpers';
import '../../styles/anatomyLab.css';

const DURATION = 10 * 60;

function fmt(s) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export default function ExamSimulation() {
  const [exam, setExam] = useState(null);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(DURATION);
  const [finished, setFinished] = useState(false);
  const timerRef = useRef(null);
  const recordedRef = useRef(false);

  const start = () => {
    const e = buildExam();
    setExam(e);
    setAnswers({});
    setFlagged({});
    setI(0);
    setLeft(DURATION);
    setFinished(false);
    recordedRef.current = false;
  };

  useEffect(() => {
    if (!exam || finished) return undefined;
    timerRef.current = setInterval(() => {
      setLeft((t) => {
        if (t <= 1) { clearInterval(timerRef.current); setFinished(true); return 0; }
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
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished, exam]);

  if (!exam) {
    return (
      <QuizShell maxWidth={720}>
        <span className="qz-eyebrow">IBD EXAM SIMULATION</span>
        <h1 className="qz-heading">Simulasi Ujian Praktikum</h1>
        <p className="qz-subtext">Format: 10 soal dari 3 sistem tubuh, waktu 10 menit, tanpa login.</p>
        <button type="button" className="al-btn al-btn-primary" onClick={start}>Start Exam</button>
      </QuizShell>
    );
  }

  if (finished) {
    return (
      <QuizShell maxWidth={720}>
        <h1 className="qz-heading">Hasil Ujian</h1>
        <p className="qz-subtext">Nilai: <strong>{score}</strong> ({correct}/{total} benar) · Sistem: {exam.systems.join(', ')}</p>
        {exam.limited && <div className="al-verify-note">Ujian ini belum mencakup 3 sistem penuh karena baru {exam.systems.length} sistem yang datanya tersedia.</div>}
        <h2 style={{ marginTop: 20 }}>Pembahasan</h2>
        {exam.questions.map((q, idx) => {
          const correctOpt = q.options.find((o) => o.id === q.correctId);
          const given = q.options.find((o) => o.id === answers[idx]);
          const ok = answers[idx] === q.correctId;
          return (
            <div key={q.structure.id} className="al-structure">
              <p className="al-tile-sub">Soal {idx + 1} · {q.structure.systemName}</p>
              <p>{q.structure.function || q.structure.description}</p>
              <p style={{ fontSize: '.85rem' }}>
                Jawabanmu: <strong>{given ? given.nameId : '(kosong)'}</strong> {ok ? '✅' : '❌'}
                {!ok && <> — Benar: <strong>{correctOpt.nameId}</strong> ({correctOpt.nameLatin})</>}
              </p>
            </div>
          );
        })}
        <div className="al-actions"><button type="button" className="al-btn al-btn-primary" onClick={start}>Ulangi Ujian</button></div>
      </QuizShell>
    );
  }

  const q = exam.questions[i];
  return (
    <QuizShell maxWidth={720}>
      <div className="al-progress-row">
        <span>Soal {i + 1} / {exam.questions.length} {exam.limited && '(pool terbatas)'}</span>
        <span className="al-timer">{fmt(left)}</span>
      </div>
      <div className="al-structure">
        <p className="al-tile-sub">{q.structure.systemName}</p>
        <h3>{q.structure.function ? 'Fungsi/struktur mana ini?' : 'Struktur mana ini?'}</h3>
        <p>{q.structure.function || q.structure.description}</p>
      </div>
      {q.options.map((opt) => (
        <button key={opt.id} type="button" className="al-opt" data-state={answers[i] === opt.id ? 'correct' : undefined} onClick={() => setAnswers((a) => ({ ...a, [i]: opt.id }))}>
          {opt.nameId} <em style={{ opacity: .7 }}>({opt.nameLatin})</em>
        </button>
      ))}
      <div className="al-actions">
        <button type="button" className="al-btn" onClick={() => setFlagged((f) => ({ ...f, [i]: !f[i] }))}>{flagged[i] ? 'Batal Flag' : 'Flag for Review'}</button>
        <button type="button" className="al-btn" disabled={i === 0} onClick={() => setI((n) => n - 1)}>Sebelumnya</button>
        {i < exam.questions.length - 1
          ? <button type="button" className="al-btn al-btn-primary" onClick={() => setI((n) => n + 1)}>Selanjutnya</button>
          : <button type="button" className="al-btn al-btn-primary" onClick={() => setFinished(true)}>Submit Exam</button>}
      </div>
    </QuizShell>
  );
}
