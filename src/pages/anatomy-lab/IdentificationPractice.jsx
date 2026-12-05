// src/pages/anatomy-lab/IdentificationPractice.jsx — route: /anatomy-lab/latihan
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import { getAllStructures, SYSTEMS } from '../../data/anatomy-lab/registry';
import { buildMultipleChoice, markStructure } from '../../data/anatomy-lab/helpers';
import '../../styles/anatomyLab.css';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function IdentificationPractice() {
  const pool = useMemo(() => getAllStructures(), []);
  const [systemFilter, setSystemFilter] = useState('all');
  const filteredPool = useMemo(
    () => (systemFilter === 'all' ? pool : pool.filter((s) => s.systemSlug === systemFilter)),
    [pool, systemFilter]
  );

  const [order, setOrder] = useState(() => shuffle(pool));
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState({ right: 0, wrong: 0 });

  useEffect(() => {
    document.title = 'Identification Practice · Anatomy Structured (Beta)';
  }, []);

  const handleSystemChange = (nextSys) => {
    setSystemFilter(nextSys);
    const nextPool = nextSys === 'all' ? pool : pool.filter((s) => s.systemSlug === nextSys);
    setOrder(shuffle(nextPool));
    setI(0);
    setPicked(null);
  };

  const structure = order.length ? order[i % order.length] : null;
  const q = useMemo(() => (structure ? buildMultipleChoice(structure, pool) : null), [structure, pool]);

  if (pool.length === 0 || !q) {
    return (
      <QuizShell maxWidth={720}>
        <h1 className="qz-heading">Identification Practice</h1>
        <p className="qz-subtext">Belum ada struktur dengan data terverifikasi.</p>
      </QuizShell>
    );
  }

  const choose = (opt) => {
    if (picked) return;
    const correct = opt.id === q.correctId;
    setPicked(opt.id);
    markStructure(structure.id, correct);
    setScore((s) => ({ right: s.right + (correct ? 1 : 0), wrong: s.wrong + (correct ? 0 : 1) }));
  };

  const next = () => { setPicked(null); setI((n) => n + 1); };
  const restart = () => {
    setOrder(shuffle(filteredPool));
    setI(0);
    setPicked(null);
    setScore({ right: 0, wrong: 0 });
  };

  const correctOpt = q.options.find((o) => o.id === q.correctId);
  const pickedOpt = q.options.find((o) => o.id === picked);

  return (
    <QuizShell maxWidth={760}>
      <div className="al-head-row">
        <Link to="/anatomy-lab" className="al-back-link">
          <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Anatomy Structured (Beta)
        </Link>
        <Link to="/anatomy-lab/explorer" className="al-back-link">
          <i className="fa-solid fa-cube" aria-hidden="true" /> Explorer 3D
        </Link>
      </div>

      <span className="qz-eyebrow">ANATOMY STRUCTURED (BETA) · PRACTICE</span>
      <h1 className="qz-heading">Identification Practice</h1>
      <div className="al-progress-row">
        <span>Soal {(i % order.length) + 1} / {order.length}</span>
        <span>✅ {score.right} · ❌ {score.wrong}</span>
      </div>

      <select
        value={systemFilter}
        onChange={(e) => handleSystemChange(e.target.value)}
        aria-label="Filter sistem latihan"
        style={{
          marginBottom: 12,
          padding: 8,
          borderRadius: 'var(--qzg-r-sm)',
          background: 'var(--qzg-glass-1)',
          color: 'var(--qzg-text)',
          border: '1px solid var(--qzg-border-1)',
        }}
      >
        <option value="all">Semua sistem ({pool.length} struktur)</option>
        {SYSTEMS.filter((s) => s.status === 'available').map((s) => (
          <option key={s.slug} value={s.slug}>{s.name}</option>
        ))}
      </select>

      <div className="al-structure">
        <p style={{ fontSize: '.78rem', color: 'var(--qzg-text-faint)', textTransform: 'uppercase', margin: '0 0 4px' }}>
          {structure.systemName}
        </p>
        <h3>Struktur mana yang {structure.function ? 'punya fungsi ini' : 'sesuai deskripsi ini'}?</h3>
        <p style={{ fontSize: '.9rem', marginBottom: 0 }}>{structure.function || structure.description}</p>
      </div>

      {q.options.map((opt) => {
        let state;
        if (picked) {
          if (opt.id === q.correctId) state = 'correct';
          else if (opt.id === picked) state = 'wrong';
        }
        return (
          <button key={opt.id} type="button" className="al-opt" data-state={state} onClick={() => choose(opt)} disabled={!!picked}>
            {opt.nameId} <em style={{ opacity: .7 }}>({opt.nameLatin})</em>
          </button>
        );
      })}

      {picked && (
        <div className="al-verify-note" style={{ marginTop: 10 }}>
          {pickedOpt?.id === q.correctId ? (
            <>Benar! <strong>{correctOpt.nameId}</strong> ({correctOpt.nameLatin}) — {correctOpt.function || correctOpt.description}</>
          ) : (
            <>
              Jawabanmu <strong>{pickedOpt?.nameId}</strong> masih di sistem yang sama, jadi arahnya sudah dekat.
              Yang benar adalah <strong>{correctOpt.nameId}</strong> ({correctOpt.nameLatin}): {correctOpt.function || correctOpt.description}
            </>
          )}
          {correctOpt?.meshKey && (
            <div style={{ marginTop: 8 }}>
              <Link
                to={`/anatomy-lab/explorer?key=${encodeURIComponent(correctOpt.meshKey)}&system=${encodeURIComponent(correctOpt.systemSlug)}`}
                className="al-btn al-btn-sm al-btn-primary"
              >
                <i className="fa-solid fa-cube" aria-hidden="true" /> Lihat {correctOpt.nameId} di 3D
              </Link>
            </div>
          )}
        </div>
      )}

      <div className="al-actions">
        {picked ? (
          <button type="button" className="al-btn al-btn-primary" onClick={next}>Soal Berikutnya</button>
        ) : (
          <span className="al-tile-sub">Pilih salah satu jawaban di atas</span>
        )}
        <button type="button" className="al-btn" onClick={restart}>Acak Ulang</button>
      </div>
    </QuizShell>
  );
}
