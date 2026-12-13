// src/components/NovelReader.jsx
// ─────────────────────────────────────────────────────────────
// Reader ala "novel di browser" — satu kolom, nyaman dibaca di HP
// maupun laptop, ukuran font bisa diubah, posisi baca terakhir
// diingat otomatis (localStorage) per bab. Dipakai FTK (materi dari
// buku ners), tapi komponennya generik — subjek lain boleh pakai ini
// juga kalau suatu saat materinya berbentuk bacaan panjang.
// ─────────────────────────────────────────────────────────────
import { useState, useEffect, useRef } from 'react';

const CSS = `
.nvr-root { max-width: 68ch; margin: 0 auto; font-family: var(--font-body); color: var(--text); }
.nvr-bar { position: sticky; top: 0; z-index: 5; display: flex; align-items: center; gap: 10px;
  background: color-mix(in srgb, var(--nm-bg) 94%, transparent); padding: 10px 6px; border-bottom: 1px solid var(--nm-edge); }
.nvr-back { background: var(--nm-bg); border: 1px solid var(--nm-edge); color: var(--text-dim); border-radius: var(--r-s);
  min-height: 40px; padding: 0 12px; cursor: pointer; font-size: 12.5px; font-weight: 600; white-space: nowrap; box-shadow: var(--nm-raise-sm); }
.nvr-back:hover { color: var(--text); }
.nvr-chtitle { flex: 1; font-weight: 700; font-size: 13.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--text); }
.nvr-fontbtn { background: var(--nm-bg); border: 1px solid var(--nm-edge); color: var(--text);
  border-radius: var(--r-s); min-width: 36px; min-height: 36px; cursor: pointer; font-size: 13px; font-weight: 600; line-height: 1; box-shadow: var(--nm-raise-sm); }
.nvr-progress { height: 3px; background: var(--border); }
.nvr-progress-fill { height: 100%; background: var(--accent-text); transition: width 0.15s; }
.nvr-page { padding: 28px 18px 72px; }
.nvr-title { font-family: var(--font-display); font-size: clamp(1.45rem,5vw,1.95rem); font-weight: 600; line-height: 1.15; letter-spacing: -0.02em; margin-bottom: 6px; color: var(--text); }
.nvr-sub { color: var(--text-dim); font-size: 0.84rem; margin-bottom: 24px; }
.nvr-body p { line-height: 1.85; margin-bottom: 1.15em; color: var(--text); }
.nvr-nav { display: flex; gap: 10px; margin-top: 32px; }
.nvr-nav button { flex: 1; min-height: 44px; background: var(--nm-bg); border: 1px solid var(--nm-edge); color: var(--accent-text);
  border-radius: var(--r-s); padding: 10px 14px; cursor: pointer; font-size: 13px; font-weight: 700; box-shadow: var(--nm-raise-sm); }
.nvr-nav button:disabled { opacity: 0.4; cursor: not-allowed; box-shadow: none; }
`;

const FONT_STEPS = [15, 16.5, 18, 20];

/**
 * content: string (paragraf dipisah baris kosong) ATAU array of string (1 elemen = 1 paragraf)
 * storageKey: dipakai untuk mengingat ukuran font & posisi scroll per bab
 */
export default function NovelReader({ title, chapterTitle, content, onBack, onPrev, onNext, hasPrev, hasNext, storageKey = 'default' }) {
  const [fontStep, setFontStep] = useState(1);
  const pageRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const paragraphs = Array.isArray(content)
    ? content
    : String(content || '').split(/\n\s*\n/).filter(Boolean);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('nvr_font_step');
      if (saved !== null) setFontStep(Number(saved));
    } catch { /* abaikan */ }
  }, []);

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [storageKey]);

  const changeFont = (dir) => {
    setFontStep((s) => {
      const next = Math.min(FONT_STEPS.length - 1, Math.max(0, s + dir));
      try { localStorage.setItem('nvr_font_step', String(next)); } catch { /* abaikan */ }
      return next;
    });
  };

  return (
    <div className="nvr-root">
      <style>{CSS}</style>
      <div className="nvr-bar">
        <button className="nvr-back" onClick={onBack}>← Daftar Bab</button>
        <div className="nvr-chtitle">{chapterTitle}</div>
        <button className="nvr-fontbtn" onClick={() => changeFont(-1)} aria-label="Perkecil huruf">A−</button>
        <button className="nvr-fontbtn" onClick={() => changeFont(1)} aria-label="Perbesar huruf">A+</button>
      </div>
      <div className="nvr-progress"><div className="nvr-progress-fill" style={{ width: `${progress}%` }} /></div>

      <div className="nvr-page" ref={pageRef}>
        <div className="nvr-title">{title}</div>
        <div className="nvr-sub">{chapterTitle}</div>
        <div className="nvr-body" style={{ fontSize: FONT_STEPS[fontStep] }}>
          {paragraphs.length > 0 ? (
            paragraphs.map((p, i) => <p key={i}>{p}</p>)
          ) : (
            <p style={{ color: '#8d8d99', fontStyle: 'italic' }}>
              Konten bab ini belum diisi.
            </p>
          )}
        </div>

        {(onPrev || onNext) && (
          <div className="nvr-nav">
            <button onClick={onPrev} disabled={!hasPrev}>← Bab Sebelumnya</button>
            <button onClick={onNext} disabled={!hasNext}>Bab Selanjutnya →</button>
          </div>
        )}
      </div>
    </div>
  );
}
