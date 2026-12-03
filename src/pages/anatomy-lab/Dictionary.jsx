// src/pages/anatomy-lab/Dictionary.jsx — route: /anatomy-lab/kamus
import { useState } from 'react';
import { Link } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import { searchStructures } from '../../data/anatomy-lab/helpers';
import { availableSystemCount, SYSTEMS } from '../../data/anatomy-lab/registry';
import '../../styles/anatomyLab.css';

export default function Dictionary() {
  const [q, setQ] = useState('');
  const results = searchStructures(q);

  return (
    <QuizShell maxWidth={820}>
      <span className="qz-eyebrow">ANATOMY DICTIONARY</span>
      <h1 className="qz-heading">Cari Istilah Anatomi</h1>
      <p className="qz-subtext">
        Mencari di {availableSystemCount()} dari {SYSTEMS.length} sistem yang sudah tersedia datanya. Ketik nama Indonesia, Latin, atau Inggris.
      </p>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="mis. tulang paha, femur, osteoblas…"
        style={{ width: '100%', padding: '12px 14px', borderRadius: 'var(--qzg-r-md)', border: '1px solid var(--qzg-border-1)', background: 'var(--qzg-glass-1)', color: 'var(--qzg-text)', fontSize: '.95rem', marginTop: 10 }}
      />
      {q.trim().length >= 2 && results.length === 0 && (
        <p className="al-tile-sub" style={{ marginTop: 14 }}>Tidak ketemu — coba istilah lain, atau sistemnya belum punya data (lihat Learn by System).</p>
      )}
      <div style={{ marginTop: 16 }}>
        {results.map((s) => (
          <div key={s.id} className="al-structure">
            <h3>{s.nameId} <span className="al-latin">· {s.nameLatin}</span></h3>
            <p className="al-tile-sub">{s.systemName}{s.location ? ` · ${s.location}` : ''}</p>
            <p style={{ fontSize: '.86rem', color: 'var(--qzg-text-dim)', marginTop: 6 }}>{s.description}</p>
            <Link to={`/anatomy-lab/sistem/${s.systemSlug}`} className="al-tile-sub">Buka di Learn by System &rarr;</Link>
          </div>
        ))}
      </div>
    </QuizShell>
  );
}
