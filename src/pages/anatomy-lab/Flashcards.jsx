// src/pages/anatomy-lab/Flashcards.jsx — route: /anatomy-lab/flashcard
import { useMemo, useState } from 'react';
import QuizShell from '../../components/quiz/QuizShell';
import { SYSTEMS, getAllStructures } from '../../data/anatomy-lab/registry';
import { markStructure } from '../../data/anatomy-lab/helpers';
import '../../styles/anatomyLab.css';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export default function Flashcards() {
  const all = useMemo(() => getAllStructures(), []);
  const [systemFilter, setSystemFilter] = useState('all');
  const [deck, setDeck] = useState(() => shuffle(all));
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState({ know: 0, practice: 0 });

  const filtered = systemFilter === 'all' ? deck : deck.filter((c) => c.systemSlug === systemFilter);
  const card = filtered[i % Math.max(filtered.length, 1)];

  if (all.length === 0) {
    return (
      <QuizShell maxWidth={720}>
        <h1 className="qz-heading">Flashcard Learning</h1>
        <p className="qz-subtext">Belum ada struktur dengan data terverifikasi. Lihat Learn by System untuk status tiap sistem.</p>
      </QuizShell>
    );
  }

  const next = (knewIt) => {
    if (knewIt !== null) {
      markStructure(card.id, knewIt);
      setDone((d) => ({ know: d.know + (knewIt ? 1 : 0), practice: d.practice + (knewIt ? 0 : 1) }));
    }
    setFlipped(false);
    setI((n) => n + 1);
  };

  const reshuffle = () => { setDeck(shuffle(all)); setI(0); setFlipped(false); setDone({ know: 0, practice: 0 }); };

  return (
    <QuizShell maxWidth={720}>
      <span className="qz-eyebrow">FLASHCARD LEARNING</span>
      <h1 className="qz-heading">Hafalan Struktur Anatomi</h1>
      <div className="al-progress-row">
        <span>Kartu {(i % filtered.length) + 1} / {filtered.length}</span>
        <span>✅ {done.know} · 🔁 {done.practice}</span>
      </div>

      <select value={systemFilter} onChange={(e) => { setSystemFilter(e.target.value); setI(0); setFlipped(false); }} style={{ marginBottom: 12, padding: 8, borderRadius: 'var(--qzg-r-sm)', background: 'var(--qzg-glass-1)', color: 'var(--qzg-text)', border: '1px solid var(--qzg-border-1)' }}>
        <option value="all">Semua sistem tersedia</option>
        {SYSTEMS.filter((s) => s.status === 'available').map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
      </select>

      {card && (
        <div className="al-card" onClick={() => setFlipped((f) => !f)}>
          {!flipped ? (
            <>
              <span className="al-card-q">{card.nameId}</span>
              <span className="al-card-hint">({card.systemName}) — klik untuk lihat jawaban</span>
            </>
          ) : (
            <div style={{ textAlign: 'left', width: '100%' }}>
              <p><strong>{card.nameId}</strong> <em>· {card.nameLatin}</em></p>
              {card.location && <p className="al-tile-sub">Letak: {card.location}</p>}
              {card.function && <p style={{ fontSize: '.85rem' }}>Fungsi: {card.function}</p>}
              <p className="al-source">Sumber: {card.source.file}{card.source.page ? `, hal. ${card.source.page}` : ''}</p>
            </div>
          )}
        </div>
      )}

      <div className="al-actions">
        {!flipped ? (
          <button type="button" className="al-btn al-btn-primary" onClick={() => setFlipped(true)}>Show Answer</button>
        ) : (
          <>
            <button type="button" className="al-btn al-btn-bad" onClick={() => next(false)}>Need More Practice</button>
            <button type="button" className="al-btn al-btn-ok" onClick={() => next(true)}>I Know This</button>
          </>
        )}
        <button type="button" className="al-btn" onClick={reshuffle}>Shuffle</button>
      </div>
    </QuizShell>
  );
}
