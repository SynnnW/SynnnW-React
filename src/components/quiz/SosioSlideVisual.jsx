// src/components/quiz/SosioSlideVisual.jsx
// Menampilkan gambar slide PPT asli Sosioantropologi Gizi di dalam soal kuis
// dengan kontrol anti-spoiler (slide referensi bisa dibuka kapan saja & otomatis tampil setelah dijawab)
// serta pratinjau perbesar layar penuh (VisualZoomModal).
import { useState } from 'react';
import VisualZoomModal from './VisualZoomModal';
import '../../styles/quizUas.css';

export default function SosioSlideVisual({ question, isRevealed = false, forceVisible = false }) {
  const [manualOpen, setManualOpen] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  const slide = question?.slideImg;
  if (!slide?.src) return null;

  const isStimulus = slide.mode === 'stimulus';
  const showImage = forceVisible || isStimulus || isRevealed || manualOpen;
  const badgeText = `${slide.deckCode} · Slide ${slide.slide}`;

  if (!showImage) {
    return (
      <div
        className="anfis-vis-card"
        style={{
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <div className="anfis-vis-legend" style={{ gap: 8 }}>
          <i className="fa-regular fa-image" aria-hidden="true" style={{ color: 'var(--accent-text)' }} />
          <span className="anfis-vis-status">
            Slide PPT referensi tersedia ({badgeText}) — disembunyikan dulu agar soal tetap menantang
          </span>
        </div>
        <button
          type="button"
          className="anfis-vis-zoom-btn"
          onClick={() => setManualOpen(true)}
          aria-label={`Tampilkan gambar slide PPT ${badgeText}`}
        >
          <i className="fa-regular fa-eye" aria-hidden="true" /> Lihat Slide PPT
        </button>
      </div>
    );
  }

  return (
    <figure className="anfis-vis-card" aria-label={`Slide PPT Sosioantropologi: ${slide.title}`}>
      <div className="anfis-vis-head">
        <div className="anfis-vis-legend">
          <span className="anfis-vis-dot" aria-hidden="true" />
          <span className="anfis-vis-status">
            {isStimulus
              ? `Slide Stimulus PPT · ${slide.title}`
              : isRevealed
                ? `Slide Referensi PPT · ${slide.title}`
                : `Pratinjau Slide PPT · ${slide.deckTitle}`}
          </span>
        </div>
        <div className="anfis-vis-actions">
          {!isStimulus && !isRevealed && !forceVisible && (
            <button
              type="button"
              className="anfis-vis-zoom-btn"
              onClick={() => setManualOpen(false)}
              aria-label="Sembunyikan slide PPT"
            >
              <i className="fa-regular fa-eye-slash" aria-hidden="true" /> Tutup
            </button>
          )}
          <button
            type="button"
            className="anfis-vis-zoom-btn"
            onClick={() => setZoomOpen(true)}
            aria-label="Perbesar gambar slide PPT"
          >
            <i className="fa-solid fa-up-right-and-down-left-from-center" aria-hidden="true" /> Perbesar
          </button>
          <span
            style={{
              fontSize: '.72rem',
              fontFamily: 'var(--font-mono)',
              color: 'var(--accent-text)',
              padding: '2px 8px',
              borderRadius: 6,
              background: 'color-mix(in srgb, var(--accent) 12%, transparent)',
              border: '1px solid color-mix(in srgb, var(--accent) 32%, transparent)',
            }}
          >
            {badgeText}
          </span>
        </div>
      </div>

      <div
        className="anfis-vis-2d-frame anfis-vis-2d-frame--zoomable"
        onClick={() => setZoomOpen(true)}
        title="Klik untuk memperbesar slide PPT"
        style={{ padding: 6 }}
      >
        <img
          src={slide.src}
          alt={`${slide.deckTitle} — Slide ${slide.slide}: ${slide.title}`}
          loading="lazy"
          decoding="async"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            borderRadius: 8,
            objectFit: 'contain',
          }}
        />
      </div>

      <VisualZoomModal
        open={zoomOpen}
        onClose={() => setZoomOpen(false)}
        title={`${badgeText} — ${slide.title}`}
        subtitle={`${slide.deckTitle} · Gunakan tombol + / − untuk zoom hingga 220% · tekan Esc untuk menutup`}
      >
        <img
          src={slide.src}
          alt={`${slide.deckTitle} — Slide ${slide.slide}: ${slide.title}`}
          style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 10 }}
        />
      </VisualZoomModal>
    </figure>
  );
}
