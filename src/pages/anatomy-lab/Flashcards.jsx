// src/pages/anatomy-lab/Flashcards.jsx — route: /anatomy-lab/flashcard
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import useQuizAuth from '../../components/quiz/useQuizAuth';
import { recordDailyActivity } from '../../lib/dailyStreak';
import { SYSTEMS, getAllStructures } from '../../data/anatomy-lab/registry';
import { markStructure } from '../../data/anatomy-lab/helpers';
import AnfisDiagram2D from '../../components/quiz/AnfisDiagrams2D';
import { resolveStructure2DDiagram } from '../../lib/anatomy3d/organContextBundles';
import '../../styles/anatomyLab.css';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Flashcards() {
  const user = useQuizAuth();
  const all = useMemo(() => getAllStructures(), []);
  const [systemFilter, setSystemFilter] = useState('all');
  const [deck, setDeck] = useState(() => shuffle(all));
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState({ know: 0, practice: 0 });

  useEffect(() => {
    document.title = 'Flashcard Learning · Anatomy Structured (Beta)';
  }, []);

  const filtered = systemFilter === 'all' ? deck : deck.filter((c) => c.systemSlug === systemFilter);
  const safeIndex = filtered.length > 0 ? i % filtered.length : 0;
  const card = filtered[safeIndex] || null;

  if (all.length === 0) {
    return (
      <QuizShell maxWidth={720}>
        <h1 className="qz-heading">Flashcard Learning</h1>
        <p className="qz-subtext">Belum ada struktur dengan data terverifikasi. Lihat Learn by System untuk status tiap sistem.</p>
      </QuizShell>
    );
  }

  const next = (knewIt) => {
    if (knewIt !== null && card) {
      markStructure(card.id, knewIt);
      recordDailyActivity(user, 'anatomy-flashcard');
      setDone((d) => ({ know: d.know + (knewIt ? 1 : 0), practice: d.practice + (knewIt ? 0 : 1) }));
    }
    setFlipped(false);
    setI((n) => n + 1);
  };

  const reshuffle = () => {
    setDeck(shuffle(all));
    setI(0);
    setFlipped(false);
    setDone({ know: 0, practice: 0 });
  };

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

      <span className="qz-eyebrow">ANATOMY STRUCTURED (BETA) · FLASHCARD</span>
      <h1 className="qz-heading">Hafalan Struktur Anatomi</h1>
      <div className="al-progress-row">
        <span>Kartu {filtered.length > 0 ? safeIndex + 1 : 0} / {filtered.length}</span>
        <span>✅ {done.know} · 🔁 {done.practice}</span>
      </div>

      <select
        value={systemFilter}
        onChange={(e) => { setSystemFilter(e.target.value); setI(0); setFlipped(false); }}
        aria-label="Filter sistem tubuh"
        style={{
          marginBottom: 12,
          padding: 8,
          borderRadius: 'var(--qzg-r-sm)',
          background: 'var(--qzg-glass-1)',
          color: 'var(--qzg-text)',
          border: '1px solid var(--qzg-border-1)',
        }}
      >
        <option value="all">Semua sistem tersedia</option>
        {SYSTEMS.filter((s) => s.status === 'available').map((s) => (
          <option key={s.slug} value={s.slug}>{s.name}</option>
        ))}
      </select>

      {card && (
        <div
          className="al-card"
          role="button"
          tabIndex={0}
          onClick={() => setFlipped((f) => !f)}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped((f) => !f); } }}
        >
          {!flipped ? (
            <>
              <span className="al-card-q">{card.nameId}</span>
              <span className="al-card-hint">({card.systemName}) — ketuk untuk lihat jawaban</span>
            </>
          ) : (
            <div style={{ textAlign: 'left', width: '100%' }}>
              <p><strong>{card.nameId}</strong> <em>· {card.nameLatin}</em></p>
              {card.location && <p className="al-tile-sub">Letak: {card.location}</p>}
              {card.function ? (
                <p style={{ fontSize: '.86rem', marginTop: 6 }}>Fungsi: {card.function}</p>
              ) : (
                <p style={{ fontSize: '.86rem', marginTop: 6 }}>{card.description}</p>
              )}

              {(() => {
                const diag = resolveStructure2DDiagram(card);
                if (!diag) return null;
                return (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      marginTop: 10,
                      marginBottom: 8,
                      padding: '8px 10px',
                      borderRadius: 10,
                      background: 'rgba(15, 23, 42, 0.72)',
                      border: '1px solid rgba(250, 204, 21, 0.28)',
                    }}
                  >
                    <AnfisDiagram2D
                      diagram={diag.diagram}
                      part={diag.part}
                      interactive={true}
                      showLegend={true}
                    />
                  </div>
                );
              })()}

              <div className="al-structure-foot">
                <span className="al-source">
                  Sumber: {card.source.file}{card.source.page ? `, hal. ${card.source.page}` : ''}
                </span>
                {card.meshKey && (
                  <Link
                    to={`/anatomy-lab/explorer?key=${encodeURIComponent(card.meshKey)}&system=${encodeURIComponent(card.systemSlug)}`}
                    className="al-btn al-btn-sm al-btn-primary"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <i className="fa-solid fa-cube" aria-hidden="true" /> Lihat di 3D
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="al-actions">
        {!flipped ? (
          <button type="button" className="al-btn al-btn-primary" onClick={() => setFlipped(true)}>Lihat Jawaban</button>
        ) : (
          <>
            <button type="button" className="al-btn al-btn-bad" onClick={() => next(false)}>Perlu Diulang</button>
            <button type="button" className="al-btn al-btn-ok" onClick={() => next(true)}>Sudah Paham</button>
          </>
        )}
        <button type="button" className="al-btn" onClick={reshuffle}>Acak Ulang</button>
      </div>
    </QuizShell>
  );
}
