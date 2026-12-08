// src/components/quiz/UasScoreVaultSection.jsx
// Fitur Input Nilai UAS Pasca-Countdown (Brankas Pribadi 100% Lokal + Disclaimer Privasi)
// & Studio Pamer Hasil / YouTube Recap IG Story SVG (9:16 Cloud-Blue Aurora Mesh + 3 Pico 2D Beda Emot & Gerak-Gerak).

import { memo, useEffect, useMemo, useState } from 'react';
import Ico from '../Ico';
import {
  STORY_MESH_THEMES,
  UAS_VAULT_META_LS_KEY,
  buildShareCardSvgString,
  computeUasVaultSummary,
  letterGradeForScore,
} from '../../lib/uasPrivateVault';

const VAULT_CSS = `
.uv-disclaimer {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 0.85rem 1rem;
  border-radius: 5px;
  background: color-mix(in srgb, var(--ok) 9%, var(--nm-bg));
  border: 1px solid color-mix(in srgb, var(--ok) 32%, var(--border));
  font-size: 13px;
  line-height: 1.55;
  color: var(--text);
  margin-bottom: 1rem;
}
.uv-disclaimer i {
  color: var(--ok);
  font-size: 15px;
  margin-top: 2px;
}
.uv-inline-box {
  margin-top: 0.75rem;
  padding: 0.8rem 0.9rem;
  border-radius: 5px;
  background: color-mix(in srgb, var(--nm-bg) 88%, var(--accent) 6%);
  border: 1px dashed color-mix(in srgb, var(--accent) 42%, var(--border));
}
.uv-inline-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 0.5rem;
}
.uv-inline-tag {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent-text, var(--accent));
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.uv-inline-form {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}
.uv-score-input {
  width: 86px;
  padding: 0.45rem 0.6rem;
  border-radius: 4px;
  border: 1px solid var(--border2, var(--border));
  background: var(--nm-bg);
  color: var(--text);
  font-size: 13.5px;
  font-weight: 800;
  font-family: inherit;
}
.uv-note-input {
  flex: 1;
  min-width: 140px;
  padding: 0.45rem 0.65rem;
  border-radius: 4px;
  border: 1px solid var(--border2, var(--border));
  background: var(--nm-bg);
  color: var(--text);
  font-size: 12.5px;
  font-family: inherit;
}
.uv-btn-save {
  background: var(--accent);
  color: var(--on-accent, #0a0d08);
  border: none;
  border-radius: 4px;
  padding: 0.46rem 0.85rem;
  font-size: 12.5px;
  font-weight: 800;
  cursor: pointer;
  font-family: inherit;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.uv-btn-share {
  background: color-mix(in srgb, #38bdf8 16%, var(--nm-bg));
  color: #0284c7;
  border: 1px solid color-mix(in srgb, #38bdf8 45%, transparent);
  border-radius: 4px;
  padding: 0.44rem 0.8rem;
  font-size: 12px;
  font-weight: 800;
  cursor: pointer;
  font-family: inherit;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
[data-theme="dark"] .uv-btn-share {
  color: #38bdf8;
}
.uv-btn-ghost {
  background: color-mix(in srgb, var(--nm-bg) 92%, var(--text));
  color: var(--text-dim);
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 0.42rem 0.7rem;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
}
.uv-inline-note {
  font-size: 11px;
  color: var(--text-dim, var(--text-faint));
  margin-top: 0.45rem;
  line-height: 1.45;
}
.uv-vault-sec {
  margin-top: 1.5rem;
  padding: 1.35rem;
  border-radius: 6px;
  border: 1px solid color-mix(in srgb, var(--accent) 32%, var(--border));
  background:
    radial-gradient(circle at 92% 12%, color-mix(in srgb, var(--accent) 14%, transparent), transparent 55%),
    var(--nm-bg);
}
.uv-stats-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 0.75rem;
  margin-bottom: 1.1rem;
}
.uv-stat-card {
  padding: 0.85rem 1rem;
  border-radius: 5px;
  border: 1px solid var(--border);
  background: color-mix(in srgb, var(--nm-bg) 90%, #000 10%);
}
.uv-stat-lbl {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-dim);
}
.uv-stat-val {
  font-family: var(--font-display), Georgia, serif;
  font-size: 1.45rem;
  font-weight: 800;
  color: var(--accent-text, var(--accent));
  margin-top: 3px;
}
.uv-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1200;
  background: rgba(5, 8, 14, 0.84);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  overflow-y: auto;
}
.uv-modal-box {
  width: 100%;
  max-width: 960px;
  background: var(--nm-bg);
  border: 1px solid color-mix(in srgb, var(--accent) 38%, var(--border));
  border-radius: 10px;
  padding: 1.35rem;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.58);
  max-height: 93dvh;
  overflow-y: auto;
}
.uv-modal-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(300px, 0.85fr);
  gap: 1.35rem;
  align-items: start;
}
@media (max-width: 760px) {
  .uv-modal-grid {
    grid-template-columns: 1fr;
  }
}
.uv-story-phone-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.65rem;
}
.uv-svg-preview {
  width: 100%;
  max-width: 340px;
  margin: 0 auto;
  border-radius: 22px;
  overflow: hidden;
  border: 4px solid rgba(255, 255, 255, 0.85);
  background: #dff1ff;
  box-shadow:
    0 20px 45px rgba(37, 99, 235, 0.25),
    0 4px 12px rgba(15, 23, 42, 0.14);
  position: relative;
  cursor: pointer;
  transition: transform 0.22s ease;
}
.uv-svg-preview:hover {
  transform: translateY(-2px);
}
.uv-svg-preview svg {
  width: 100%;
  height: auto;
  display: block;
}
.uv-theme-swatches {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
  margin-bottom: 0.85rem;
}
.uv-theme-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0.5rem 0.65rem;
  border-radius: 6px;
  border: 1.5px solid var(--border);
  background: color-mix(in srgb, var(--nm-bg) 95%, var(--text));
  color: var(--text);
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  text-align: left;
}
.uv-theme-btn.is-active {
  border-color: #2563eb;
  background: color-mix(in srgb, #3b82f6 12%, var(--nm-bg));
}
.uv-theme-dot {
  width: 20px;
  height: 20px;
  border-radius: 999px;
  flex-shrink: 0;
  border: 1.5px solid #ffffff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.18);
}
.uv-slide-tabs {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 0.85rem;
}
`;

function useVaultStyles() {
  useEffect(() => {
    if (document.getElementById('uv-vault-styles')) return;
    const el = document.createElement('style');
    el.id = 'uv-vault-styles';
    el.textContent = VAULT_CSS;
    document.head.appendChild(el);
  }, []);
}

/** Kotak Input Nilai Pribadi di dalam tiap Kartu Matkul (Otomatis terbuka saat Countdown Selesai) */
export const UasSubjectScoreBox = memo(function UasSubjectScoreBox({
  subject,
  countdownState,
  savedEntry,
  onSaveScore,
  onDeleteScore,
  onOpenShare,
}) {
  useVaultStyles();
  const isCountdownDone = countdownState === 'done' || countdownState === 'unset';
  const [expanded, setExpanded] = useState(() => isCountdownDone || !!savedEntry);
  const [scoreInput, setScoreInput] = useState(() => (savedEntry?.score != null ? String(savedEntry.score) : ''));
  const [noteInput, setNoteInput] = useState(() => savedEntry?.note || '');
  const [errMsg, setErrMsg] = useState('');
  const [flashOk, setFlashOk] = useState(false);

  const previewGrade = useMemo(() => {
    const num = Number(String(scoreInput).replace(',', '.'));
    return Number.isFinite(num) && scoreInput !== '' ? letterGradeForScore(num) : null;
  }, [scoreInput]);

  const handleSave = (e) => {
    e.preventDefault();
    const res = onSaveScore(subject.slug, scoreInput, noteInput);
    if (!res.ok) {
      setErrMsg(res.error);
      setFlashOk(false);
      return;
    }
    setErrMsg('');
    setFlashOk(true);
    setTimeout(() => setFlashOk(false), 2200);
  };

  if (!expanded && !isCountdownDone) {
    return (
      <div style={{ marginTop: '0.6rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          className="uv-btn-ghost"
          onClick={() => setExpanded(true)}
        >
          <i className="fa-solid fa-lock" aria-hidden="true" /> Catat Nilai UAS Pribadi / Pamer Hasil
        </button>
        {savedEntry && (
          <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--accent-text, var(--accent))' }}>
            Tersimpan: {savedEntry.score} ({savedEntry.letter})
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="uv-inline-box" aria-label={`Catatan Nilai Pribadi ${subject.name}`}>
      <div className="uv-inline-head">
        <span className="uv-inline-tag">
          <i className="fa-solid fa-shield-halved" aria-hidden="true" />
          {isCountdownDone
            ? 'Countdown UAS Selesai · Catat Nilai Pribadimu'
            : 'Brankas Nilai UAS Pribadi (Hanya di Perangkatmu)'}
        </span>
        {savedEntry ? (
          <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--ok)' }}>
            <i className="fa-solid fa-circle-check" aria-hidden="true" /> Nilai Kamu: {savedEntry.score} ({savedEntry.letter})
          </span>
        ) : previewGrade ? (
          <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--accent-text)' }}>
            Predikat: {previewGrade.letter} ({previewGrade.label})
          </span>
        ) : null}
      </div>

      <form className="uv-inline-form" onSubmit={handleSave}>
        <input
          type="number"
          min="0"
          max="100"
          step="0.1"
          className="uv-score-input"
          placeholder="Nilai 0-100"
          aria-label={`Nilai UAS ${subject.name}`}
          value={scoreInput}
          onChange={(e) => setScoreInput(e.target.value)}
        />
        <input
          type="text"
          className="uv-note-input"
          placeholder="Catatan / target pribadimu (opsional)..."
          aria-label={`Catatan nilai ${subject.name}`}
          value={noteInput}
          onChange={(e) => setNoteInput(e.target.value)}
        />
        <button type="submit" className="uv-btn-save">
          <i className="fa-solid fa-floppy-disk" aria-hidden="true" />
          {flashOk ? 'Tersimpan!' : 'Simpan'}
        </button>
        {savedEntry && (
          <button
            type="button"
            className="uv-btn-share"
            onClick={() => onOpenShare(subject.slug)}
          >
            <i className="fa-brands fa-instagram" aria-hidden="true" /> Pamer IG Story
          </button>
        )}
        {savedEntry && (
          <button
            type="button"
            className="uv-btn-ghost"
            onClick={() => {
              onDeleteScore(subject.slug);
              setScoreInput('');
              setNoteInput('');
            }}
            title="Hapus nilai dari perangkat ini"
          >
            Hapus
          </button>
        )}
      </form>

      {errMsg && (
        <div style={{ color: 'var(--bad, #f43f5e)', fontSize: 11.5, fontWeight: 700, marginTop: 4 }} role="alert">
          {errMsg}
        </div>
      )}

      <div className="uv-inline-note">
        <i className="fa-solid fa-lock" aria-hidden="true" /> <strong>Disclaimer Privasi:</strong> Nilai ini TIDAK dibagikan ke siapa pun (tidak masuk server/admin) dan otomatis disimpan khusus buat kamu sendiri.
      </div>
    </div>
  );
});

const RECAP_SLIDES = [
  { id: 'single', label: 'Slide 1 · Kartu Nilai & 3 Pico (Desain Cloud Blue)' },
  { id: 'recap', label: 'Slide 2 · YouTube Recap Transkrip Matkul' },
  { id: 'persona', label: 'Slide 3 · YouTube Recap Nursing Persona' },
];

/** Modal Preview & Download SVG Share Card (9:16 IG Story & 1:1 Feed ala YouTube Recap) */
export const UasShareCardModal = memo(function UasShareCardModal({
  open,
  onClose,
  subjects = [],
  vault = {},
  initialSlug = null,
  defaultName = '',
}) {
  useVaultStyles();
  const summary = useMemo(() => computeUasVaultSummary(vault, subjects), [vault, subjects]);

  const [shareMode, setShareMode] = useState('single'); // 'single' | 'recap' | 'persona'
  const [selectedSlug, setSelectedSlug] = useState(() => initialSlug || summary.entries[0]?.slug || subjects[0]?.slug || 'kesglob');
  const [format, setFormat] = useState('story'); // 'story' (9:16) | 'square' (1:1)
  const [themeId, setThemeId] = useState('cloud-blue');
  const [autoPlayRecap, setAutoPlayRecap] = useState(false);

  const [studentName, setStudentName] = useState(() => {
    try {
      const m = JSON.parse(localStorage.getItem(UAS_VAULT_META_LS_KEY) || '{}');
      return m.name || defaultName || 'Mahasiswa FKEP';
    } catch {
      return defaultName || 'Mahasiswa FKEP';
    }
  });
  const [studentClass, setStudentClass] = useState(() => {
    try {
      const m = JSON.parse(localStorage.getItem(UAS_VAULT_META_LS_KEY) || '{}');
      return m.kelas || 'Kelas A · Angkatan 2026';
    } catch {
      return 'Kelas A · Angkatan 2026';
    }
  });
  const [customQuote, setCustomQuote] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  // Auto-play rotasi 3 slide ala YouTube Recap ketika dinyalakan
  useEffect(() => {
    if (!open || !autoPlayRecap) return undefined;
    const order = ['single', 'recap', 'persona'];
    const timer = setInterval(() => {
      setShareMode((prev) => {
        const idx = order.indexOf(prev);
        return order[(idx + 1) % order.length];
      });
    }, 3800);
    return () => clearInterval(timer);
  }, [open, autoPlayRecap]);

  if (!open) return null;

  const activeSubj = subjects.find((s) => s.slug === selectedSlug) || subjects[0];
  const savedEntry = vault[selectedSlug];
  const displayScore = savedEntry?.score ?? 92;
  const displayLetter = savedEntry?.letter ?? letterGradeForScore(displayScore).letter;
  const displayNote = customQuote || savedEntry?.note || 'Alhamdulillah UAS tuntas dengan hasil terbaik!';

  const saveMeta = (nextName, nextClass) => {
    try {
      localStorage.setItem(UAS_VAULT_META_LS_KEY, JSON.stringify({ name: nextName, kelas: nextClass }));
    } catch {
      /* ignore */
    }
  };

  const svgString = buildShareCardSvgString({
    mode: shareMode,
    format,
    themeId,
    studentName,
    studentClass,
    subjectName: activeSubj?.name || 'Kesehatan Global',
    subjectShort: activeSubj?.short || 'KesGlob',
    score: displayScore,
    letter: displayLetter,
    note: displayNote,
    summary,
  });

  const handleNextSlide = () => {
    const order = ['single', 'recap', 'persona'];
    const idx = order.indexOf(shareMode);
    setShareMode(order[(idx + 1) % order.length]);
  };

  const handleDownloadSvg = () => {
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `synnnw-uas-recap-${shareMode}-${selectedSlug}-${format}.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setStatusMsg('File SVG Beranimasi (9:16 IG Story) berhasil diunduh!');
  };

  const renderSvgToPngBlob = () =>
    new Promise((resolve, reject) => {
      const width = 1080;
      const height = format === 'story' ? 1920 : 1080;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      const img = new Image();
      const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);
      img.onload = () => {
        ctx.drawImage(img, 0, 0, width, height);
        URL.revokeObjectURL(url);
        canvas.toBlob((pngBlob) => {
          if (pngBlob) resolve(pngBlob);
          else reject(new Error('Gagal membuat PNG'));
        }, 'image/png');
      };
      img.onerror = (err) => {
        URL.revokeObjectURL(url);
        reject(err);
      };
      img.src = url;
    });

  const handleDownloadPng = async () => {
    try {
      setStatusMsg('Menyiapkan gambar PNG HD (1080×1920)...');
      const pngBlob = await renderSvgToPngBlob();
      const url = URL.createObjectURL(pngBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `synnnw-uas-recap-${shareMode}-${selectedSlug}-${format}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setStatusMsg('Gambar PNG HD (1080×1920) siap di-upload ke IG Story / WhatsApp Status!');
    } catch {
      setStatusMsg('Gagal membuat PNG, gunakan tombol Download Animated SVG.');
    }
  };

  const handleNativeShare = async () => {
    try {
      const pngBlob = await renderSvgToPngBlob();
      const file = new File([pngBlob], `uas-recap-${selectedSlug}.png`, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `YouTube Recap UAS ${activeSubj?.name || 'Keperawatan'}`,
          text: `Hasil UAS di SynnnW Quiziz (${displayScore} · Predikat ${displayLetter})`,
          files: [file],
        });
        setStatusMsg('Berhasil dibagikan!');
        return;
      }
    } catch {
      /* fallback ke download PNG */
    }
    handleDownloadPng();
  };

  return (
    <div
      className="uv-modal-backdrop"
      data-testid="uas-share-card-modal"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Pamer & Share Hasil UAS ke IG Story"
    >
      <div className="uv-modal-box" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: '0.9rem' }}>
          <div>
            <span className="uv-inline-tag">
              <i className="fa-brands fa-instagram" aria-hidden="true" /> Studio YouTube Recap UAS · IG Story 9:16 &amp; Pico 2D Animasi
            </span>
            <h3 style={{ margin: '4px 0 0', fontSize: '1.25rem' }}>
              Kartu Pamer Nilai UAS (Cloud-Blue Aurora &amp; 3 Pico 2D Beda Emot)
            </h3>
          </div>
          <button type="button" className="uv-btn-ghost" onClick={onClose} aria-label="Tutup modal share">
            ✕ Tutup
          </button>
        </div>

        <div className="uv-modal-grid">
          <div>
            {/* Pilih Slide ala YouTube Recap */}
            <label style={{ display: 'block', fontSize: 11.5, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)', marginBottom: 6 }}>
              1. Pilih Slide YouTube Recap (3 Desain Story)
            </label>
            <div className="uv-slide-tabs">
              {RECAP_SLIDES.map((sl) => (
                <button
                  key={sl.id}
                  type="button"
                  className={shareMode === sl.id ? 'uv-btn-save' : 'uv-btn-ghost'}
                  onClick={() => setShareMode(sl.id)}
                  data-testid={`recap-slide-btn-${sl.id}`}
                >
                  {sl.label}
                </button>
              ))}
              <button
                type="button"
                className={autoPlayRecap ? 'uv-btn-share' : 'uv-btn-ghost'}
                onClick={() => setAutoPlayRecap((v) => !v)}
                data-testid="recap-autoplay-btn"
              >
                <i className={`fa-solid ${autoPlayRecap ? 'fa-pause' : 'fa-play'}`} aria-hidden="true" />{' '}
                {autoPlayRecap ? 'Pause Story' : 'Putar Otomatis'}
              </button>
            </div>

            {/* Pilih Tema Mesh Gradient */}
            <label style={{ display: 'block', fontSize: 11.5, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)', marginBottom: 6 }}>
              2. Tema Aurora Mesh &amp; Ukuran Story
            </label>
            <div className="uv-theme-swatches">
              {STORY_MESH_THEMES.map((th) => (
                <button
                  key={th.id}
                  type="button"
                  className={`uv-theme-btn${themeId === th.id ? ' is-active' : ''}`}
                  onClick={() => setThemeId(th.id)}
                  data-testid={`mesh-theme-btn-${th.id}`}
                >
                  <span
                    className="uv-theme-dot"
                    style={{
                      background: `linear-gradient(135deg, ${th.blob1}, ${th.baseMid}, ${th.blob4})`,
                    }}
                  />
                  <span>{th.label}</span>
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '0.85rem' }}>
              <button
                type="button"
                className={format === 'story' ? 'uv-btn-share' : 'uv-btn-ghost'}
                onClick={() => setFormat('story')}
              >
                <i className="fa-solid fa-mobile-screen" aria-hidden="true" /> 9:16 IG Story (1080×1920)
              </button>
              <button
                type="button"
                className={format === 'square' ? 'uv-btn-share' : 'uv-btn-ghost'}
                onClick={() => setFormat('square')}
              >
                <i className="fa-solid fa-square" aria-hidden="true" /> 1:1 Feed / WA (1080×1080)
              </button>
            </div>

            {/* Pilih Mata Kuliah */}
            <div style={{ marginBottom: '0.75rem' }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                Mata Kuliah Utama di Kartu
              </label>
              <select
                value={selectedSlug}
                onChange={(e) => setSelectedSlug(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.55rem 0.7rem',
                  borderRadius: 4,
                  border: '1px solid var(--border2, var(--border))',
                  background: 'var(--nm-bg)',
                  color: 'var(--text)',
                  fontFamily: 'inherit',
                  fontSize: 13.5,
                }}
              >
                {subjects.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name} {vault[s.slug] ? `— Nilai: ${vault[s.slug].score} (${vault[s.slug].letter})` : '(Contoh 92)'}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                  Nama di Kartu
                </label>
                <input
                  type="text"
                  className="uv-note-input"
                  style={{ width: '100%', boxSizing: 'border-box' }}
                  value={studentName}
                  onChange={(e) => {
                    setStudentName(e.target.value);
                    saveMeta(e.target.value, studentClass);
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                  Kelas / Angkatan
                </label>
                <input
                  type="text"
                  className="uv-note-input"
                  style={{ width: '100%', boxSizing: 'border-box' }}
                  value={studentClass}
                  onChange={(e) => {
                    setStudentClass(e.target.value);
                    saveMeta(studentName, e.target.value);
                  }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '0.9rem' }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                Caption / Quote Aesthetic di Kartu
              </label>
              <input
                type="text"
                className="uv-note-input"
                style={{ width: '100%', boxSizing: 'border-box' }}
                placeholder="Contoh: Alhamdulillah lulus UAS KesGlob!"
                value={customQuote}
                onChange={(e) => setCustomQuote(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button type="button" className="uv-btn-save" onClick={handleDownloadPng}>
                <i className="fa-solid fa-download" aria-hidden="true" /> Download PNG HD (IG Story)
              </button>
              <button type="button" className="uv-btn-share" onClick={handleNativeShare}>
                <i className="fa-solid fa-share-nodes" aria-hidden="true" /> Share ke IG / WA
              </button>
              <button type="button" className="uv-btn-ghost" onClick={handleDownloadSvg}>
                <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" /> Download Animated SVG
              </button>
            </div>

            {statusMsg && (
              <p style={{ marginTop: 10, fontSize: 12.5, fontWeight: 700, color: 'var(--accent-text, var(--accent))' }}>
                {statusMsg}
              </p>
            )}

            <div className="uv-disclaimer" style={{ marginTop: '1rem', marginBottom: 0 }}>
              <i className="fa-solid fa-user-shield" aria-hidden="true" />
              <span>
                <strong>100% Privasi &amp; Animasi Hidup:</strong> Ketiga karakter Pico 2D punya ekspresi berbeda (Mata Bintang + Mahkota, Kacamata Cool Smug, dan Ketawa Bahagia di Pojok Bawah) dengan animasi gerak &amp; gradien awan biru yang berdenyut. Nilai kamu hanya tersimpan di perangkatmu sendiri.
              </span>
            </div>
          </div>

          <div className="uv-story-phone-stage">
            <div
              className="uv-svg-preview"
              title="Klik kartu untuk pindah ke slide YouTube Recap berikutnya"
              onClick={handleNextSlide}
              // svgString di-escape XML sepenuhnya di buildShareCardSvgString
              dangerouslySetInnerHTML={{ __html: svgString }}
            />
            <span style={{ fontSize: 11.5, color: 'var(--text-dim)', fontWeight: 600 }}>
              💡 Klik pratinjau kartu di atas untuk ganti slide YouTube Recap (1/3 → 2/3 → 3/3)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
});

/** Bagian Utama Brankas Nilai UAS Pribadi di halaman /quizizuas */
const UasScoreVaultSection = memo(function UasScoreVaultSection({
  subjects = [],
  vault = {},
  onSaveScore,
  onDeleteScore,
  onOpenShare,
  onOpenShareModal,
}) {
  useVaultStyles();
  const handleOpenShare = onOpenShare || onOpenShareModal || (() => {});
  const summary = useMemo(() => computeUasVaultSummary(vault, subjects), [vault, subjects]);

  return (
    <section className="uv-vault-sec" data-testid="uas-score-vault-section" aria-labelledby="uv-vault-heading">
      <div className="uas-sec-head" style={{ marginBottom: 10 }}>
        <div>
          <span className="uv-inline-tag">
            <i className="fa-solid fa-vault" aria-hidden="true" /> Fitur Pasca-Countdown · Brankas Nilai UAS Pribadi &amp; YouTube Recap Story
          </span>
          <h2 id="uv-vault-heading" className="uas-sec-title" style={{ marginTop: 4 }}>
            Tempat Catat Nilai UAS &amp; Pamer Recap IG Story (Pico 2D Animasi)
          </h2>
          <p className="uas-sec-sub">
            Setelah countdown ujian selesai, catat nilai UAS-mu di bawah ini atau langsung di tiap kartu mata kuliah, lalu buka Studio YouTube Recap IG Story 9:16 dengan 3 Pico 2D beranimasi!
          </p>
        </div>

        <button
          type="button"
          className="qz-btn qz-btn-primary"
          onClick={() => handleOpenShare(summary.bestSubject?.slug || subjects[0]?.slug || 'kesglob')}
        >
          <i className="fa-brands fa-instagram" aria-hidden="true" /> Buka Studio Recap IG Story →
        </button>
      </div>

      {/* Disclaimer Privasi Eksplisit */}
      <div className="uv-disclaimer" role="note">
        <i className="fa-solid fa-lock" aria-hidden="true" />
        <div>
          <strong>Disclaimer Privasi 100%:</strong> Nilai UAS yang kamu tulis di sini <strong>TIDAK dibagikan ke siapa pun</strong> (tidak dikirim ke publik, ranking umum, maupun dashboard admin) dan <strong>otomatis disimpan khusus buat kamu doang</strong> di perangkat ini (<code>localStorage</code>).
        </div>
      </div>

      {/* Ringkasan Statistik Pribadi */}
      <div className="uv-stats-row">
        <div className="uv-stat-card">
          <div className="uv-stat-lbl">Matkul Tercatat</div>
          <div className="uv-stat-val">
            {summary.count} / {summary.totalSubjects}
          </div>
        </div>
        <div className="uv-stat-card">
          <div className="uv-stat-lbl">Rata-rata Nilai UAS</div>
          <div className="uv-stat-val">
            {summary.count > 0 ? summary.avgScore : '—'}
          </div>
        </div>
        <div className="uv-stat-card">
          <div className="uv-stat-lbl">Estimasi IPS UAS (4.00)</div>
          <div className="uv-stat-val">
            {summary.count > 0 ? summary.avgGpa.toFixed(2) : '—'}
          </div>
        </div>
        <div className="uv-stat-card">
          <div className="uv-stat-lbl">Nilai Tertinggi Kamu</div>
          <div className="uv-stat-val" style={{ fontSize: '1.15rem' }}>
            {summary.bestSubject
              ? `${summary.bestSubject.short}: ${summary.bestSubject.score} (${summary.bestSubject.letter})`
              : 'Belum diisi'}
          </div>
        </div>
      </div>

      {/* Daftar Input Cepat Semua Matkul */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: '0.75rem' }}>
        {subjects.map((s) => (
          <div
            key={s.slug}
            style={{
              padding: '0.85rem 0.95rem',
              borderRadius: 5,
              border: '1px solid var(--border)',
              background: 'color-mix(in srgb, var(--nm-bg) 94%, #000 6%)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <strong style={{ fontSize: 13.5, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Ico e={s.icon} /> {s.name}
              </strong>
              {vault[s.slug] && (
                <span className="uas-pill uas-pill--accent">
                  {vault[s.slug].score} · {vault[s.slug].letter}
                </span>
              )}
            </div>
            <UasSubjectScoreBox
              subject={s}
              countdownState="done"
              savedEntry={vault[s.slug]}
              onSaveScore={onSaveScore}
              onDeleteScore={onDeleteScore}
              onOpenShare={handleOpenShare}
            />
          </div>
        ))}
      </div>
    </section>
  );
});

export default UasScoreVaultSection;
