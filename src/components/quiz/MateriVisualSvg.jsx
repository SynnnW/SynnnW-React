// src/components/quiz/MateriVisualSvg.jsx
// Sistem Visual Materi Terpadu (Hero Card Awal Materi, Grid Bab Seragam, & Ilustrasi SVG Animasi Interaktif)
// Dipakai oleh SEMUA mata kuliah di MateriMatkul.jsx (Komdas, IBD, KesGlob, FTK, KDK) DAN MateriBahasaInggris.jsx
// agar tampilan materi di seluruh Quiziz 100% konsisten, hidup, dan kaya ilustrasi SVG beranimasi.

import { useMemo, useState } from 'react';
import Ico from '../Ico';

const SVG_ANIM_CSS = `
@keyframes msvg-dash {
  to { stroke-dashoffset: -48; }
}
@keyframes msvg-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-5px); }
}
@keyframes msvg-pulse {
  0%, 100% { opacity: 0.45; transform: scale(1); }
  50% { opacity: 0.95; transform: scale(1.06); }
}
@keyframes msvg-spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.msvg-dash-line {
  stroke-dasharray: 6 6;
  animation: msvg-dash 2.6s linear infinite;
}
.msvg-float {
  animation: msvg-float 3.8s ease-in-out infinite;
}
.msvg-pulse {
  transform-origin: center;
  animation: msvg-pulse 2.8s ease-in-out infinite;
}
.msvg-spin {
  transform-origin: center;
  animation: msvg-spin-slow 24s linear infinite;
}

/* ─── Hero Card Awal Materi Seragam ─── */
.mat-hero-card {
  position: relative;
  overflow: hidden;
  border-radius: 6px;
  border: 1px solid color-mix(in srgb, var(--accent) 32%, var(--border));
  background:
    radial-gradient(circle at 88% 18%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 55%),
    linear-gradient(145deg, color-mix(in srgb, var(--nm-bg) 94%, var(--accent)), var(--nm-bg));
  padding: 1.5rem;
  margin-bottom: 1.35rem;
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.22);
}
.mat-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(240px, 0.85fr);
  gap: 1.25rem;
  align-items: center;
}
@media (max-width: 720px) {
  .mat-hero-grid {
    grid-template-columns: 1fr;
  }
}
.mat-hero-kicker {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 4px 10px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--accent) 16%, transparent);
  color: var(--accent-text, var(--accent));
  border: 1px solid color-mix(in srgb, var(--accent) 32%, transparent);
  margin-bottom: 0.65rem;
}
.mat-hero-title {
  font-family: var(--font-display), Georgia, serif;
  font-size: clamp(1.45rem, 3.2vw, 2rem);
  font-weight: 800;
  margin: 0 0 0.45rem;
  color: var(--text);
  line-height: 1.2;
}
.mat-hero-sub {
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--text-dim, var(--text-faint));
  margin: 0 0 1rem;
}
.mat-prog-box {
  background: color-mix(in srgb, var(--nm-bg) 86%, var(--text) 4%);
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 0.75rem 0.95rem;
  margin-bottom: 1rem;
}
.mat-prog-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  font-weight: 700;
  margin-bottom: 6px;
}
.mat-prog-track {
  height: 7px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--text) 10%, transparent);
  overflow: hidden;
}
.mat-prog-fill {
  height: 100%;
  border-radius: 4px;
  background: var(--accent);
  transition: width 0.35s ease;
}
.mat-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}
.mat-btn-primary {
  background: var(--accent);
  color: var(--on-accent, #0a0d08);
  border: 1px solid color-mix(in srgb, var(--accent) 60%, transparent);
  border-radius: 4px;
  padding: 0.62rem 1.05rem;
  font-size: 13px;
  font-weight: 800;
  font-family: inherit;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  transition: transform 0.18s ease, opacity 0.18s ease;
}
.mat-btn-primary:hover {
  transform: translateY(-1px);
  opacity: 0.94;
}
.mat-btn-secondary {
  background: color-mix(in srgb, var(--nm-bg) 90%, var(--text));
  color: var(--text);
  border: 1px solid var(--border2, var(--border));
  border-radius: 4px;
  padding: 0.62rem 0.95rem;
  font-size: 12.5px;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  transition: transform 0.18s ease, border-color 0.18s ease;
}
.mat-btn-secondary:hover {
  transform: translateY(-1px);
  border-color: var(--accent);
}
.mat-hero-art {
  background: color-mix(in srgb, var(--nm-bg) 82%, #000 18%);
  border: 1px solid color-mix(in srgb, var(--accent) 26%, var(--border));
  border-radius: 6px;
  padding: 0.75rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.mat-hero-art svg {
  width: 100%;
  max-width: 280px;
  height: auto;
  display: block;
}
.mat-hero-art-cap {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-dim, var(--text-faint));
  margin-top: 6px;
  text-align: center;
}

/* ─── Grid Bab Materi Seragam (Semua Matkul + Bahasa Inggris) ─── */
.mat-cat-section {
  margin-bottom: 1.65rem;
}
.mat-cat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 0.75rem;
  padding-bottom: 0.45rem;
  border-bottom: 1px solid var(--border);
}
.mat-cat-title {
  font-family: var(--font-display), Georgia, serif;
  font-size: 1.08rem;
  font-weight: 800;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text);
}
.mat-cat-count {
  font-size: 11.5px;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--accent) 14%, transparent);
  color: var(--accent-text, var(--accent));
  border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
}
.mat-bab-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(255px, 1fr));
  gap: 0.85rem;
}
.mat-bab-card {
  position: relative;
  text-align: left;
  background: var(--nm-bg);
  border: 1px solid var(--border);
  border-top: 3px solid var(--mat-card-accent, var(--accent));
  border-radius: 5px;
  padding: 1rem 1.05rem;
  cursor: pointer;
  font-family: inherit;
  color: var(--text);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.7rem;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.16);
}
.mat-bab-card:hover:not(:disabled) {
  transform: translateY(-3px);
  border-color: var(--mat-card-accent, var(--accent));
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.26);
}
.mat-bab-card:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}
.mat-bab-card.is-done {
  background: linear-gradient(160deg, color-mix(in srgb, var(--ok) 7%, var(--nm-bg)), var(--nm-bg));
}
.mat-bab-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
.mat-bab-badge {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 2px 8px;
  border-radius: 3px;
  background: color-mix(in srgb, var(--mat-card-accent, var(--accent)) 14%, transparent);
  color: var(--mat-card-accent, var(--accent-text, var(--accent)));
  border: 1px solid color-mix(in srgb, var(--mat-card-accent, var(--accent)) 30%, transparent);
}
.mat-bab-status {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-dim, var(--text-faint));
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.mat-bab-status.done {
  color: var(--ok);
}
.mat-bab-label {
  font-size: 14px;
  font-weight: 700;
  line-height: 1.42;
  color: var(--text);
}
.mat-bab-body-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: 10px;
}
.mat-bab-tokoh {
  width: 50px;
  height: 58px;
  flex-shrink: 0;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--mat-card-accent, var(--accent)) 35%, var(--border));
  background: color-mix(in srgb, var(--nm-bg) 86%, #000 14%);
}
.mat-bab-tokoh img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  display: block;
}
.mat-bab-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--text-dim, var(--text-faint));
  padding-top: 0.45rem;
  border-top: 1px dashed color-mix(in srgb, var(--border) 80%, transparent);
}
.mat-bab-card:hover:not(:disabled) .mat-bab-foot {
  color: var(--accent-text, var(--accent));
}

/* ─── Ilustrasi SVG Interaktif di Dalam Bab ─── */
.mat-visual-wrap {
  margin: 0.75rem 0 1.35rem;
  border: 1px solid color-mix(in srgb, var(--accent) 30%, var(--border));
  border-radius: 6px;
  background:
    radial-gradient(circle at 92% 10%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 60%),
    color-mix(in srgb, var(--nm-bg) 92%, #000 8%);
  padding: 1.1rem 1.15rem;
}
.mat-visual-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 0.85rem;
}
.mat-visual-kicker {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--accent-text, var(--accent));
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.mat-visual-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.mat-visual-tab {
  background: color-mix(in srgb, var(--nm-bg) 90%, var(--text));
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 4px 10px;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--text-dim);
  cursor: pointer;
  font-family: inherit;
}
.mat-visual-tab.active {
  background: var(--accent);
  color: var(--on-accent, #0a0d08);
  border-color: var(--accent);
}
.mat-visual-canvas {
  width: 100%;
  overflow-x: auto;
  background: color-mix(in srgb, var(--nm-bg) 78%, #000 22%);
  border: 1px solid var(--border);
  border-radius: 5px;
  padding: 0.75rem;
  margin-bottom: 0.8rem;
}
.mat-visual-steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 0.55rem;
}
.mat-visual-step-btn {
  text-align: left;
  background: color-mix(in srgb, var(--nm-bg) 92%, var(--text) 4%);
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 0.55rem 0.75rem;
  cursor: pointer;
  font-family: inherit;
  color: var(--text);
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 12.5px;
  line-height: 1.45;
  transition: all 0.18s ease;
}
.mat-visual-step-btn.active {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 14%, var(--nm-bg));
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
}
.mat-visual-step-num {
  width: 20px;
  height: 20px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--accent) 22%, transparent);
  color: var(--accent-text, var(--accent));
  font-size: 11px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 1px;
}
`;

export function useMateriVisualStyles() {
  if (typeof document !== 'undefined' && !document.getElementById('mat-visual-svg-styles')) {
    const el = document.createElement('style');
    el.id = 'mat-visual-svg-styles';
    el.textContent = SVG_ANIM_CSS;
    document.head.appendChild(el);
  }
}

/* ──────────────────────────────────────────────────────────
   ILUSTRASI SVG HERO BERANIMASI PER MATA KULIAH
────────────────────────────────────────────────────────── */
export function SubjectHeroSvg({ slug }) {
  useMateriVisualStyles();
  const s = String(slug || '').toLowerCase();

  if (s === 'kesglob') {
    return (
      <svg viewBox="0 0 280 180" fill="none" role="img" aria-label="Ilustrasi Jaringan Kesehatan Global & One Health">
        <defs>
          <radialGradient id="kgGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#a3e635" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#a3e635" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="140" cy="90" r="76" fill="url(#kgGlow)" className="msvg-pulse" />
        {/* Orbit One Health */}
        <ellipse cx="140" cy="90" rx="68" ry="30" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="5 5" className="msvg-dash-line" />
        <ellipse cx="140" cy="90" rx="30" ry="68" stroke="#a3e635" strokeWidth="1.5" strokeDasharray="5 5" className="msvg-dash-line" />
        {/* Globe Grid */}
        <circle cx="140" cy="90" r="44" stroke="#e2e8f0" strokeOpacity="0.65" strokeWidth="1.8" fill="rgba(15,23,42,0.55)" />
        <ellipse cx="140" cy="90" rx="22" ry="44" stroke="#94a3b8" strokeOpacity="0.5" strokeWidth="1.2" />
        <line x1="96" y1="90" x2="184" y2="90" stroke="#94a3b8" strokeOpacity="0.5" strokeWidth="1.2" />
        <line x1="103" y1="70" x2="177" y2="70" stroke="#94a3b8" strokeOpacity="0.35" strokeWidth="1" />
        <line x1="103" y1="110" x2="177" y2="110" stroke="#94a3b8" strokeOpacity="0.35" strokeWidth="1" />
        {/* Simpul One Health: Manusia, Hewan, Lingkungan, Sistem PHC/UHC */}
        <g className="msvg-float">
          <circle cx="72" cy="90" r="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="72" y="94" textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="800">UHC</text>
          <circle cx="208" cy="90" r="14" fill="#0f172a" stroke="#facc15" strokeWidth="2" />
          <text x="208" y="94" textAnchor="middle" fill="#facc15" fontSize="9" fontWeight="800">AMR</text>
          <circle cx="140" cy="22" r="14" fill="#0f172a" stroke="#a3e635" strokeWidth="2" />
          <text x="140" y="26" textAnchor="middle" fill="#a3e635" fontSize="9" fontWeight="800">SDGs</text>
          <circle cx="140" cy="158" r="14" fill="#0f172a" stroke="#f472b6" strokeWidth="2" />
          <text x="140" y="162" textAnchor="middle" fill="#f472b6" fontSize="9" fontWeight="800">PHC</text>
        </g>
        {/* Palang Keperawatan Global di tengah */}
        <rect x="135" y="79" width="10" height="22" rx="2" fill="#a3e635" />
        <rect x="129" y="85" width="22" height="10" rx="2" fill="#a3e635" />
      </svg>
    );
  }

  if (s === 'komdas') {
    return (
      <svg viewBox="0 0 280 180" fill="none" role="img" aria-label="Ilustrasi Komunikasi Terapeutik & SBAR">
        <rect x="18" y="24" width="244" height="132" rx="12" fill="rgba(15,23,42,0.5)" stroke="#38bdf8" strokeOpacity="0.4" />
        <path d="M55 110 C95 60, 185 60, 225 110" stroke="#a3e635" strokeWidth="2" className="msvg-dash-line" />
        <path d="M55 75 C95 125, 185 125, 225 75" stroke="#38bdf8" strokeWidth="2" className="msvg-dash-line" />
        {/* Node Perawat & Klien */}
        <g className="msvg-float">
          <circle cx="55" cy="92" r="22" fill="#0f172a" stroke="#a3e635" strokeWidth="2.2" />
          <text x="55" y="90" textAnchor="middle" fill="#a3e635" fontSize="8.5" fontWeight="800">PERAWAT</text>
          <text x="55" y="101" textAnchor="middle" fill="#cbd5e1" fontSize="7">Terapeutik</text>

          <circle cx="225" cy="92" r="22" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.2" />
          <text x="225" y="90" textAnchor="middle" fill="#38bdf8" fontSize="8.5" fontWeight="800">KLIEN</text>
          <text x="225" y="101" textAnchor="middle" fill="#cbd5e1" fontSize="7">Keluarga</text>
        </g>
        {/* 4 Kotak SBAR di tengah */}
        {[
          { l: 'S', x: 102, c: '#a3e635' },
          { l: 'B', x: 123, c: '#38bdf8' },
          { l: 'A', x: 144, c: '#facc15' },
          { l: 'R', x: 165, c: '#f472b6' },
        ].map((b) => (
          <g key={b.l} className="msvg-pulse">
            <rect x={b.x} y="80" width="17" height="24" rx="4" fill="#0f172a" stroke={b.c} strokeWidth="1.6" />
            <text x={b.x + 8.5} y="95" textAnchor="middle" fill={b.c} fontSize="10" fontWeight="800">{b.l}</text>
          </g>
        ))}
        <text x="140" y="142" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="700">
          Verbal · Nonverbal · Empati · SBAR · Agronursing
        </text>
      </svg>
    );
  }

  if (s === 'ibd') {
    return (
      <svg viewBox="0 0 280 180" fill="none" role="img" aria-label="Ilustrasi Biomedik, EKG Jantung & Struktur Sel">
        <circle cx="140" cy="90" r="64" stroke="#f43f5e" strokeOpacity="0.28" strokeWidth="1.5" className="msvg-pulse" />
        {/* Gelombang EKG */}
        <path
          d="M20 92 L78 92 L90 74 L102 114 L116 40 L130 132 L144 78 L156 92 L260 92"
          stroke="#f43f5e"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 92 L78 92 L90 74 L102 114 L116 40 L130 132 L144 78 L156 92 L260 92"
          stroke="#facc15"
          strokeWidth="1.6"
          className="msvg-dash-line"
        />
        <g className="msvg-float">
          <rect x="28" y="24" width="66" height="24" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="61" y="39" textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="800">12 SISTEM</text>
          <rect x="186" y="24" width="66" height="24" rx="4" fill="#0f172a" stroke="#a3e635" strokeWidth="1.5" />
          <text x="219" y="39" textAnchor="middle" fill="#a3e635" fontSize="9" fontWeight="800">ANATOMI 3D</text>
          <rect x="98" y="138" width="84" height="24" rx="4" fill="#0f172a" stroke="#facc15" strokeWidth="1.5" />
          <text x="140" y="153" textAnchor="middle" fill="#facc15" fontSize="9" fontWeight="800">SEL &amp; FISIOLOGI</text>
        </g>
      </svg>
    );
  }

  if (s === 'bahasainggris') {
    return (
      <svg viewBox="0 0 280 180" fill="none" role="img" aria-label="Ilustrasi Medical English Grammar, Vocabulary & Reading">
        <path d="M64 95 L140 46 L216 95 L140 144 Z" stroke="#38bdf8" strokeWidth="1.6" className="msvg-dash-line" />
        <g className="msvg-float">
          <rect x="96" y="22" width="88" height="32" rx="6" fill="#0f172a" stroke="#6366f1" strokeWidth="2" />
          <text x="140" y="37" textAnchor="middle" fill="#818cf8" fontSize="9.5" fontWeight="800">GRAMMAR</text>
          <text x="140" y="48" textAnchor="middle" fill="#cbd5e1" fontSize="7.5">16 Tenses · Passive</text>

          <rect x="20" y="76" width="86" height="32" rx="6" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
          <text x="63" y="91" textAnchor="middle" fill="#34d399" fontSize="9.5" fontWeight="800">VOCABULARY</text>
          <text x="63" y="102" textAnchor="middle" fill="#cbd5e1" fontSize="7.5">Medical Context</text>

          <rect x="174" y="76" width="86" height="32" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
          <text x="217" y="91" textAnchor="middle" fill="#fbbf24" fontSize="9.5" fontWeight="800">READING</text>
          <text x="217" y="102" textAnchor="middle" fill="#cbd5e1" fontSize="7.5">Main Idea · Inference</text>

          <rect x="92" y="128" width="96" height="30" rx="6" fill="#0f172a" stroke="#a3e635" strokeWidth="2" />
          <text x="140" y="147" textAnchor="middle" fill="#a3e635" fontSize="9.5" fontWeight="800">NURSING ENGLISH</text>
        </g>
      </svg>
    );
  }

  // FTK & KDK default nursing metaparadigm / caring pillar diagram
  return (
    <svg viewBox="0 0 280 180" fill="none" role="img" aria-label="Ilustrasi Pilar Metaparadigma & Caring Keperawatan">
      <circle cx="140" cy="90" r="56" stroke="#a3e635" strokeWidth="1.6" className="msvg-dash-line" />
      <circle cx="140" cy="90" r="24" fill="#0f172a" stroke="#a3e635" strokeWidth="2.2" className="msvg-pulse" />
      <text x="140" y="93" textAnchor="middle" fill="#a3e635" fontSize="9.5" fontWeight="800">CARING</text>
      <g className="msvg-float">
        <rect x="104" y="14" width="72" height="24" rx="5" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
        <text x="140" y="29" textAnchor="middle" fill="#38bdf8" fontSize="8.5" fontWeight="800">MANUSIA</text>
        <rect x="104" y="142" width="72" height="24" rx="5" fill="#0f172a" stroke="#facc15" strokeWidth="1.8" />
        <text x="140" y="157" textAnchor="middle" fill="#facc15" fontSize="8.5" fontWeight="800">KESEHATAN</text>
        <rect x="16" y="78" width="72" height="24" rx="5" fill="#0f172a" stroke="#f472b6" strokeWidth="1.8" />
        <text x="52" y="93" textAnchor="middle" fill="#f472b6" fontSize="8.5" fontWeight="800">LINGKUNGAN</text>
        <rect x="192" y="78" width="72" height="24" rx="5" fill="#0f172a" stroke="#a3e635" strokeWidth="1.8" />
        <text x="228" y="93" textAnchor="middle" fill="#a3e635" fontSize="8.5" fontWeight="800">KEPERAWATAN</text>
      </g>
    </svg>
  );
}

/* ──────────────────────────────────────────────────────────
   HERO CARD AWAL MATERI SERAGAM (SEMUA MATKUL + BAHASA INGGRIS)
────────────────────────────────────────────────────────── */
export function MateriLandingHero({
  slug,
  title,
  subtitle,
  note,
  totalBabs = 0,
  doneBabs = 0,
  onStartFirst,
  firstLabel = 'Mulai Bab Pertama',
  onOpenLatsol,
  latsolLabel = 'Latihan Soal',
  onOpenPrint,
  extraActions,
}) {
  useMateriVisualStyles();
  const pct = totalBabs > 0 ? Math.round((doneBabs / totalBabs) * 100) : 0;

  return (
    <section className="mat-hero-card" aria-label={`Ringkasan ${title}`}>
      <div className="mat-hero-grid">
        <div>
          <span className="mat-hero-kicker">
            <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
            Modul Belajar Visual Interaktif · SVG Animasi
          </span>
          <h1 className="mat-hero-title">{title}</h1>
          <p className="mat-hero-sub">{subtitle}</p>

          <div className="mat-prog-box">
            <div className="mat-prog-head">
              <span>Progres Belajar Kamu</span>
              <span style={{ color: 'var(--accent-text, var(--accent))' }}>
                {doneBabs}/{totalBabs} Bab Selesai ({pct}%)
              </span>
            </div>
            <div className="mat-prog-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
              <div className="mat-prog-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>

          <div className="mat-hero-actions">
            {onStartFirst && (
              <button type="button" className="mat-btn-primary" onClick={onStartFirst}>
                <i className="fa-solid fa-play" aria-hidden="true" /> {firstLabel} →
              </button>
            )}
            {onOpenLatsol && (
              <button type="button" className="mat-btn-secondary" onClick={onOpenLatsol}>
                <i className="fa-solid fa-bolt" aria-hidden="true" /> {latsolLabel}
              </button>
            )}
            {onOpenPrint && (
              <button type="button" className="mat-btn-secondary" onClick={onOpenPrint}>
                <i className="fa-solid fa-print" aria-hidden="true" /> Print / Simpan PDF ({totalBabs} Bab)
              </button>
            )}
            {extraActions}
          </div>
        </div>

        <div className="mat-hero-art">
          <SubjectHeroSvg slug={slug} />
          <div className="mat-hero-art-cap">
            Peta Konsep Visual &amp; Studi Kasus Interaktif
          </div>
        </div>
      </div>

      {note && (
        <div className="bim-banner" style={{ marginTop: '1rem', marginBottom: 0 }}>
          <strong>Catatan Akademik:</strong> {note}
        </div>
      )}
    </section>
  );
}

/* ──────────────────────────────────────────────────────────
   GRID BAB MATERI SERAGAM (SEMUA MATKUL + BAHASA INGGRIS)
────────────────────────────────────────────────────────── */
export function MateriChapterGrid({ groups = [], progress = {}, onSelectBab }) {
  useMateriVisualStyles();

  return (
    <div>
      {groups.map((g, gIdx) => {
        const liveBabs = (g.babs || []).filter((b) => !b.segera);
        const doneInCat = liveBabs.filter((b) => progress[b.id]).length;
        const accentColor = g.color || (gIdx === 0 ? 'var(--accent)' : gIdx === 1 ? '#38bdf8' : '#f59e0b');

        return (
          <section key={g.category} className="mat-cat-section" aria-label={g.category}>
            <div className="mat-cat-header">
              <h2 className="mat-cat-title">
                {g.icon ? <Ico e={g.icon} /> : <i className="fa-solid fa-layer-group" aria-hidden="true" style={{ color: accentColor }} />}
                <span>{g.category}</span>
              </h2>
              <span className="mat-cat-count">
                {doneInCat}/{liveBabs.length} Selesai
              </span>
            </div>

            <div className="mat-bab-grid">
              {(g.babs || []).map((b, idx) => {
                const isDone = !!progress[b.id];
                const badgeText = b.segera ? 'Segera' : (b.badge || b.tm || `Bab ${idx + 1}`);
                return (
                  <button
                    key={b.id}
                    type="button"
                    className={`mat-bab-card${isDone ? ' is-done' : ''}`}
                    style={{ '--mat-card-accent': accentColor }}
                    disabled={!!b.segera}
                    onClick={() => onSelectBab(b.id)}
                  >
                    <div>
                      <div className="mat-bab-top">
                        <span className="mat-bab-badge">{badgeText}</span>
                        <span className={`mat-bab-status${isDone ? ' done' : ''}`}>
                          {isDone ? (
                            <>
                              <i className="fa-solid fa-circle-check" aria-hidden="true" /> Selesai
                            </>
                          ) : b.segera ? (
                            'Segera'
                          ) : (
                            <>
                              <i className="fa-regular fa-circle" aria-hidden="true" /> Belum dibaca
                            </>
                          )}
                        </span>
                      </div>
                      {b.portrait ? (
                        <div className="mat-bab-body-row">
                          <div className="mat-bab-tokoh">
                            <img src={b.portrait} alt={b.label} loading="lazy" />
                          </div>
                          <div className="mat-bab-label">{b.label}</div>
                        </div>
                      ) : (
                        <div className="mat-bab-label" style={{ marginTop: 10 }}>
                          {b.label}
                        </div>
                      )}
                    </div>

                    <div className="mat-bab-foot">
                      <span>
                        <i className="fa-solid fa-diagram-project" aria-hidden="true" /> Ilustrasi SVG &amp; Materi
                      </span>
                      <span>Buka Bab →</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   DIAGRAM SVG ANIMASI INTERAKTIF UNTUK VISUALS DI DALAM BAB
────────────────────────────────────────────────────────── */
const NODE_COLORS = ['#a3e635', '#38bdf8', '#facc15', '#f472b6', '#34d399', '#fb923c'];

export function VisualSchemaBlock({ visuals = [], title = '' }) {
  useMateriVisualStyles();
  const validVisuals = useMemo(
    () => (Array.isArray(visuals) ? visuals.filter((v) => v && (Array.isArray(v.steps) || Array.isArray(v.items))) : []),
    [visuals]
  );
  const [tabIdx, setTabIdx] = useState(0);
  const [activeNode, setActiveNode] = useState(0);

  if (!validVisuals.length) return null;
  const activeVisual = validVisuals[Math.min(tabIdx, validVisuals.length - 1)];
  const nodes = activeVisual.steps || activeVisual.items || [];
  const isFlow = Array.isArray(activeVisual.steps);
  const currentIdx = Math.min(activeNode, Math.max(0, nodes.length - 1));

  const truncate = (str, len = 24) => {
    const s = String(str || '');
    return s.length > len ? `${s.slice(0, len - 1)}…` : s;
  };

  return (
    <div className="mat-visual-wrap" role="region" aria-label={`Skema Visual ${activeVisual.title || title}`}>
      <div className="mat-visual-head">
        <span className="mat-visual-kicker">
          <i className="fa-solid fa-bezier-curve" aria-hidden="true" />
          Skema Visual SVG Interaktif · {activeVisual.title}
        </span>

        {validVisuals.length > 1 && (
          <div className="mat-visual-tabs" role="tablist">
            {validVisuals.map((v, idx) => (
              <button
                key={v.title || idx}
                type="button"
                role="tab"
                aria-selected={idx === tabIdx}
                className={`mat-visual-tab${idx === tabIdx ? ' active' : ''}`}
                onClick={() => {
                  setTabIdx(idx);
                  setActiveNode(0);
                }}
              >
                {v.title}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mat-visual-canvas">
        {isFlow ? (
          /* SVG Alur Langkah Berurutan (Steps Flow Diagram) */
          <svg
            viewBox={`0 0 ${Math.max(560, nodes.length * 145)} 136`}
            fill="none"
            style={{ width: '100%', minWidth: Math.min(540, nodes.length * 130), height: 'auto', display: 'block' }}
          >
            {nodes.map((stepText, idx) => {
              const x = 16 + idx * 140;
              const y = 26;
              const w = 116;
              const h = 76;
              const color = NODE_COLORS[idx % NODE_COLORS.length];
              const isSelected = idx === currentIdx;
              return (
                <g
                  key={idx}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setActiveNode(idx)}
                >
                  {idx < nodes.length - 1 && (
                    <>
                      <line
                        x1={x + w}
                        y1={y + h / 2}
                        x2={x + 140}
                        y2={y + h / 2}
                        stroke={color}
                        strokeWidth="2.2"
                        className="msvg-dash-line"
                      />
                      <polygon
                        points={`${x + 138},${y + h / 2} ${x + 131},${y + h / 2 - 4} ${x + 131},${y + h / 2 + 4}`}
                        fill={color}
                      />
                    </>
                  )}
                  <rect
                    x={x}
                    y={y}
                    width={w}
                    height={h}
                    rx="8"
                    fill={isSelected ? 'rgba(163, 230, 53, 0.14)' : 'rgba(15, 23, 42, 0.85)'}
                    stroke={color}
                    strokeWidth={isSelected ? '2.6' : '1.5'}
                  />
                  <circle cx={x + 16} cy={y + 18} r="10" fill={color} />
                  <text x={x + 16} y={y + 22} textAnchor="middle" fill="#0a0d08" fontSize="10" fontWeight="900">
                    {idx + 1}
                  </text>
                  <text x={x + 32} y={y + 21} fill={color} fontSize="9.5" fontWeight="800">
                    TAHAP {idx + 1}
                  </text>
                  <text x={x + 10} y={y + 44} fill="#f8fafc" fontSize="9.5" fontWeight="700">
                    {truncate(stepText, 18)}
                  </text>
                  {stepText.length > 18 && (
                    <text x={x + 10} y={y + 58} fill="#94a3b8" fontSize="8.5">
                      {truncate(stepText.slice(17), 20)}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        ) : (
          /* SVG Peta Pilar / Hub-and-Spoke (Concept Pillars Diagram) */
          <svg viewBox="0 0 600 175" fill="none" style={{ width: '100%', height: 'auto', display: 'block' }}>
            {/* Hub Pusat */}
            <ellipse cx="300" cy="88" rx="92" ry="34" fill="#0f172a" stroke="#a3e635" strokeWidth="2.2" className="msvg-pulse" />
            <text x="300" y="85" textAnchor="middle" fill="#a3e635" fontSize="10.5" fontWeight="800">
              {truncate(activeVisual.title, 22).toUpperCase()}
            </text>
            <text x="300" y="99" textAnchor="middle" fill="#94a3b8" fontSize="8.5">
              {nodes.length} Pilar Konsep Kunci
            </text>

            {nodes.slice(0, 6).map((itemText, idx) => {
              const total = Math.min(nodes.length, 6);
              const leftSide = idx < Math.ceil(total / 2);
              const rowIdx = leftSide ? idx : idx - Math.ceil(total / 2);
              const x = leftSide ? 16 : 424;
              const y = 16 + rowIdx * 52;
              const color = NODE_COLORS[idx % NODE_COLORS.length];
              const isSelected = idx === currentIdx;
              const lineStartX = leftSide ? x + 160 : x;
              const lineEndX = leftSide ? 208 : 392;

              return (
                <g key={idx} style={{ cursor: 'pointer' }} onClick={() => setActiveNode(idx)}>
                  <line
                    x1={lineStartX}
                    y1={y + 20}
                    x2={lineEndX}
                    y2="88"
                    stroke={color}
                    strokeWidth="1.8"
                    className="msvg-dash-line"
                  />
                  <rect
                    x={x}
                    y={y}
                    width="160"
                    height="40"
                    rx="7"
                    fill={isSelected ? 'rgba(56, 189, 248, 0.16)' : 'rgba(15, 23, 42, 0.88)'}
                    stroke={color}
                    strokeWidth={isSelected ? '2.4' : '1.5'}
                  />
                  <circle cx={x + 16} cy={y + 20} r="9" fill={color} />
                  <text x={x + 16} y={y + 23.5} textAnchor="middle" fill="#0a0d08" fontSize="9.5" fontWeight="900">
                    {idx + 1}
                  </text>
                  <text x={x + 31} y={y + 23.5} fill="#f8fafc" fontSize="9.5" fontWeight="700">
                    {truncate(itemText, 21)}
                  </text>
                </g>
              );
            })}
          </svg>
        )}
      </div>

      {/* Kartu Langkah / Elemen yang bisa diklik untuk highlight detail */}
      <div className="mat-visual-steps">
        {nodes.map((nodeText, idx) => (
          <button
            key={idx}
            type="button"
            className={`mat-visual-step-btn${idx === currentIdx ? ' active' : ''}`}
            onClick={() => setActiveNode(idx)}
          >
            <span className="mat-visual-step-num">{idx + 1}</span>
            <span>{nodeText}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   BANNER VISUAL OTOMATIS DI ATAS SETIAP BAB (UNTUK MATKUL YANG
   BELUM PUNYA BLOK `svg-visual` EKSPLISIT, TERMASUK BAHASA INGGRIS)
────────────────────────────────────────────────────────── */
export function AutoChapterVisualBanner({ title, blocks = [], fallbackSteps = [] }) {
  const autoVisuals = useMemo(() => {
    const hasExplicitSvgBlock = Array.isArray(blocks) && blocks.some((b) => b.t === 'svg-visual');
    if (hasExplicitSvgBlock) return [];
    const headings = (blocks || [])
      .filter((b) => b.t === 'h' && b.x)
      .map((b) => String(b.x).replace(/\*\*|`/g, '').trim())
      .filter(Boolean)
      .slice(0, 6);
    const steps = headings.length >= 2 ? headings : fallbackSteps;
    if (!steps || steps.length < 2) return [];
    return [
      {
        title: `Alur Konsep: ${title}`,
        steps,
      },
    ];
  }, [blocks, fallbackSteps, title]);

  if (!autoVisuals.length) return null;
  return <VisualSchemaBlock visuals={autoVisuals} title={title} />;
}
