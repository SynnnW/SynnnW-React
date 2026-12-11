// src/components/quiz/QuickRecallPanel.jsx
// Komponen "Bacaan Mengingat Sebelum Ujian" (Quick Recall) untuk FTK & Kesehatan Global.
// Menampilkan penjelasan sederhana 1 kalimat per tokoh/materi, poin wajib ingat (bisa buka-tutup agar tidak pusing),
// tabel pembeda cepat antarmateri, dan tombol langsung ke paket 35 Soal UAS Sulit (HOTS).
import { useState } from 'react';
import { RECALL_PARAGRAPHS_BY_ID } from '../../data/quiziz/recallParagraphs';

const RECALL_CSS = `
.qr-wrap {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
}

.qr-top-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1rem;
  padding-bottom: 0.9rem;
  border-bottom: 1px solid var(--border);
}

.qr-kicker {
  font-size: 12px;
  font-weight: 700;
  color: var(--accent-text, var(--accent));
  letter-spacing: 0.02em;
  margin-bottom: 0.3rem;
}

.qr-title {
  font-family: var(--font-display), Georgia, serif;
  font-size: clamp(1.25rem, 2.6vw, 1.65rem);
  font-weight: 800;
  margin: 0 0 0.35rem;
  color: var(--text);
  line-height: 1.25;
  text-wrap: balance;
}

.qr-sub {
  margin: 0;
  font-size: 13.5px;
  color: var(--text-dim, var(--text-faint));
  line-height: 1.55;
  max-width: 66ch;
}

.qr-top-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem;
}

.qr-filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  align-items: center;
}

.qr-filter-btn {
  appearance: none;
  background: color-mix(in srgb, var(--nm-bg) 92%, var(--text) 4%);
  border: 1px solid var(--border);
  border-radius: 5px;
  padding: 0.42rem 0.78rem;
  font: 600 12.5px var(--font-body, inherit);
  color: var(--text-dim);
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.16s ease, color 0.16s ease, border-color 0.16s ease;
}

.qr-filter-btn:hover {
  color: var(--text);
  border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
}

.qr-filter-btn[aria-pressed='true'] {
  background: var(--accent);
  color: var(--on-accent, #0a0d08);
  border-color: var(--accent);
  font-weight: 700;
}

.qr-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  gap: 0.9rem;
  align-items: start;
}

.qr-card {
  background: var(--nm-bg);
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 1.1rem 1.15rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  transition: border-color 0.18s ease;
}

.qr-card:hover {
  border-color: color-mix(in srgb, var(--accent) 42%, var(--border));
}

.qr-card-head {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
}

.qr-portrait {
  width: 54px;
  height: 64px;
  border-radius: 5px;
  overflow: hidden;
  flex-shrink: 0;
  border: 1px solid var(--border);
  background: color-mix(in srgb, var(--nm-bg) 85%, #000 15%);
}

.qr-portrait img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  display: block;
}

.qr-meta-line {
  font-size: 12px;
  font-weight: 700;
  color: var(--accent-text, var(--accent));
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
  margin-bottom: 0.25rem;
}

.qr-meta-sep {
  opacity: 0.45;
}

.qr-meta-theory {
  color: var(--text-dim);
  font-weight: 600;
}

.qr-card-title {
  margin: 0;
  font-family: var(--font-display), Georgia, serif;
  font-size: 1.06rem;
  font-weight: 800;
  color: var(--text);
  line-height: 1.3;
}

.qr-oneliner {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.58;
  color: var(--text);
  padding: 0.65rem 0.8rem;
  border-radius: 5px;
  background: color-mix(in srgb, var(--accent) 7%, var(--nm-bg));
  border: 1px solid color-mix(in srgb, var(--accent) 22%, var(--border));
}

.qr-story {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.72rem 0.85rem;
  border-radius: 5px;
  background: color-mix(in srgb, var(--text) 3%, var(--nm-bg));
  border: 1px solid var(--border);
}

.qr-story-label {
  font-size: 11.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--accent-text, var(--accent));
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.qr-story p {
  margin: 0;
  font-size: 13.2px;
  line-height: 1.66;
  color: var(--text);
}

.qr-toggle-btn {
  appearance: none;
  align-self: flex-start;
  background: transparent;
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 0.4rem 0.72rem;
  font: 700 12px var(--font-body, inherit);
  color: var(--text-dim);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: color 0.16s ease, border-color 0.16s ease;
}

.qr-toggle-btn:hover {
  color: var(--accent-text, var(--accent));
  border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
}

.qr-detail {
  padding-top: 0.75rem;
  border-top: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.qr-points {
  margin: 0;
  padding-left: 1.15rem;
  display: flex;
  flex-direction: column;
  gap: 0.48rem;
  font-size: 13px;
  line-height: 1.58;
  color: var(--text-dim);
}

.qr-points li strong {
  color: var(--text);
}

.qr-trap {
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--text);
  padding: 0.6rem 0.78rem;
  border-radius: 5px;
  background: color-mix(in srgb, var(--warn, #f59e0b) 10%, var(--nm-bg));
  border: 1px solid color-mix(in srgb, var(--warn, #f59e0b) 32%, var(--border));
}

.qr-table-box {
  background: var(--nm-bg);
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 1.1rem 1.15rem;
}

.qr-table-title {
  margin: 0 0 0.25rem;
  font-family: var(--font-display), Georgia, serif;
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--text);
}

.qr-table-sub {
  margin: 0 0 0.85rem;
  font-size: 12.5px;
  color: var(--text-dim);
}

.qr-table-scroll {
  width: 100%;
  overflow-x: auto;
}

.qr-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  min-width: 560px;
}

.qr-table th,
.qr-table td {
  text-align: left;
  padding: 0.62rem 0.75rem;
  border-bottom: 1px solid var(--border);
  vertical-align: top;
  line-height: 1.48;
}

.qr-table th {
  font-weight: 800;
  font-size: 12px;
  color: var(--accent-text, var(--accent));
  background: color-mix(in srgb, var(--text) 4%, var(--nm-bg));
}

.qr-table td {
  color: var(--text-dim);
}

.qr-table td:nth-child(2) {
  color: var(--text);
  font-weight: 700;
  white-space: nowrap;
}
`;

function ensureRecallStyles() {
  if (typeof document !== 'undefined' && !document.getElementById('qr-recall-styles')) {
    const el = document.createElement('style');
    el.id = 'qr-recall-styles';
    el.textContent = RECALL_CSS;
    document.head.appendChild(el);
  }
}

function renderBoldLead(point) {
  const idx = point.indexOf(':');
  if (idx > 2 && idx < 56) {
    return (
      <>
        <strong>{point.slice(0, idx + 1)}</strong>
        {point.slice(idx + 1)}
      </>
    );
  }
  return point;
}

export default function QuickRecallPanel({
  data,
  onStartUas35,
  onPrintUas35,
  uas35Label = 'Mulai 35 Soal UAS Sulit (HOTS)',
  printLabel = 'Print 35 Soal',
}) {
  ensureRecallStyles();
  const items = data?.items || [];
  const [activeFilter, setActiveFilter] = useState('all');
  const [openIds, setOpenIds] = useState({});

  const visibleItems = activeFilter === 'all'
    ? items
    : items.filter((item) => item.id === activeFilter);

  const allExpanded = visibleItems.length > 0 && visibleItems.every((it) => openIds[it.id]);

  const toggleItem = (id) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds({});
    } else {
      const next = {};
      visibleItems.forEach((it) => { next[it.id] = true; });
      setOpenIds(next);
    }
  };

  return (
    <section className="qr-wrap" aria-label={`Bacaan mengingat sebelum ujian ${data?.subject || ''}`}>
      <div className="qr-top-bar">
        <div>
          <div className="qr-kicker">
            Bacaan Mengingat Sebelum Ujian · {items.length} Materi Inti UAS
          </div>
          <h2 className="qr-title">{data?.subject}</h2>
          <p className="qr-sub">{data?.subtitle}</p>
        </div>

        <div className="qr-top-actions">
          <button type="button" className="qz-row-link" onClick={toggleAll}>
            <i className={`fa-solid ${allExpanded ? 'fa-compress' : 'fa-expand'}`} aria-hidden="true" />{' '}
            {allExpanded ? 'Tutup Semua Detail' : 'Buka Semua Detail'}
          </button>
          {onPrintUas35 && (
            <button type="button" className="qz-row-link" onClick={onPrintUas35}>
              <i className="fa-solid fa-print" aria-hidden="true" /> {printLabel}
            </button>
          )}
          {onStartUas35 && (
            <button type="button" className="qz-btn qz-btn-primary" style={{ width: 'auto', minHeight: 42, padding: '8px 16px' }} onClick={onStartUas35}>
              {uas35Label} →
            </button>
          )}
        </div>
      </div>

      {/* Filter Cepat Per Materi / Tokoh */}
      <div className="qr-filter-bar" role="group" aria-label="Pilih materi bacaan pengingat">
        <button
          type="button"
          className="qr-filter-btn"
          aria-pressed={activeFilter === 'all'}
          onClick={() => setActiveFilter('all')}
        >
          Semua ({items.length} Materi)
        </button>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="qr-filter-btn"
            aria-pressed={activeFilter === item.id}
            onClick={() => {
              setActiveFilter(item.id);
              setOpenIds((prev) => ({ ...prev, [item.id]: true }));
            }}
          >
            {item.code.split('·')[0].trim()} · {item.title.split(' ').slice(0, 2).join(' ')}
          </button>
        ))}
      </div>

      {/* Kartu Ringkasan Sederhana Per Tokoh / Materi */}
      <div className="qr-grid">
        {visibleItems.map((item) => {
          const isOpen = !!openIds[item.id];
          const paragraphs = Array.isArray(item.paragraphs) && item.paragraphs.length > 0
            ? item.paragraphs
            : (RECALL_PARAGRAPHS_BY_ID[item.id] || []);
          return (
            <article key={item.id} className="qr-card">
              <div className="qr-card-head">
                {item.portrait && (
                  <div className="qr-portrait">
                    <img src={item.portrait} alt={`Potret ${item.title}`} loading="lazy" />
                  </div>
                )}
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div className="qr-meta-line">
                    <span>{item.code}</span>
                    <span className="qr-meta-sep" aria-hidden="true">·</span>
                    <span className="qr-meta-theory">{item.theory}</span>
                  </div>
                  <h3 className="qr-card-title">{item.title}</h3>
                </div>
              </div>

              <p className="qr-oneliner">
                <strong>Inti cepat:</strong> {item.oneLiner}
              </p>

              {paragraphs.length > 0 && (
                <div className="qr-story">
                  <span className="qr-story-label">
                    <i className="fa-solid fa-book-open-reader" aria-hidden="true" />
                    Penjelasan Mengingat (Biar Benar-Benar Paham)
                  </span>
                  {paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>
              )}

              <button
                type="button"
                className="qr-toggle-btn"
                aria-expanded={isOpen}
                onClick={() => toggleItem(item.id)}
              >
                <i className={`fa-solid ${isOpen ? 'fa-chevron-up' : 'fa-chevron-down'}`} aria-hidden="true" />
                {isOpen ? 'Tutup Poin Kunci & Jebakan' : 'Lihat Poin Kunci & Jebakan Ujian'}
              </button>

              {isOpen && (
                <div className="qr-detail">
                  <ul className="qr-points">
                    {item.keyPoints.map((pt, idx) => (
                      <li key={idx}>{renderBoldLead(pt)}</li>
                    ))}
                  </ul>
                  {item.examTrap && (
                    <div className="qr-trap">
                      <strong>Jebakan Ujian:</strong> {item.examTrap}
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Tabel Pembeda Cepat (Biar Gak Ketukar Pas Ujian) */}
      {Array.isArray(data?.cheatTableRows) && data.cheatTableRows.length > 0 && (
        <div className="qr-table-box">
          <h3 className="qr-table-title">Tabel Pembeda Cepat — Biar Gak Ketukar Pas Ujian</h3>
          <p className="qr-table-sub">
            Cocokkan kata kunci yang muncul di kasus soal dengan materi/tokohnya dalam 3 detik.
          </p>
          <div className="qr-table-scroll">
            <table className="qr-table">
              <thead>
                <tr>
                  {(data.cheatTableHead || []).map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.cheatTableRows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
