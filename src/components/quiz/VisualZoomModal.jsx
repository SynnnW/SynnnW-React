// src/components/quiz/VisualZoomModal.jsx
// Modal perbesar layar penuh untuk diagram SVG dan gambar soal agar mudah dibaca di laptop/desktop.
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

const ZOOM_STEPS = [100, 125, 150, 180, 220];

function VisualZoomDialog({ onClose, title, subtitle, children }) {
  const [zoom, setZoom] = useState(100);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === '+' || e.key === '=') {
        setZoom((z) => {
          const idx = ZOOM_STEPS.indexOf(z);
          return idx >= 0 && idx < ZOOM_STEPS.length - 1 ? ZOOM_STEPS[idx + 1] : z;
        });
      } else if (e.key === '-') {
        setZoom((z) => {
          const idx = ZOOM_STEPS.indexOf(z);
          return idx > 0 ? ZOOM_STEPS[idx - 1] : z;
        });
      } else if (e.key === '0') {
        setZoom(100);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const zoomIdx = ZOOM_STEPS.indexOf(zoom);
  const canZoomOut = zoomIdx > 0;
  const canZoomIn = zoomIdx >= 0 && zoomIdx < ZOOM_STEPS.length - 1;

  return createPortal(
    <div
      className="anfis-vis-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Pratinjau diagram diperbesar'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="anfis-vis-modal-box">
        <div className="anfis-vis-modal-bar">
          <div className="anfis-vis-modal-meta">
            <strong className="anfis-vis-modal-title">{title || 'Pratinjau Diagram'}</strong>
            {subtitle && <span className="anfis-vis-modal-sub">{subtitle}</span>}
          </div>
          <div className="anfis-vis-modal-controls">
            <button
              type="button"
              className="anfis-vis-modal-btn"
              onClick={() => canZoomOut && setZoom(ZOOM_STEPS[zoomIdx - 1])}
              disabled={!canZoomOut}
              aria-label="Perkecil tampilan diagram"
              title="Perkecil (-)"
            >
              <i className="fa-solid fa-magnifying-glass-minus" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="anfis-vis-modal-btn anfis-vis-modal-pct"
              onClick={() => setZoom(100)}
              title="Reset ukuran ke 100% (0)"
              aria-label={`Ukuran tampilan ${zoom}%, klik untuk reset`}
            >
              {zoom}%
            </button>
            <button
              type="button"
              className="anfis-vis-modal-btn"
              onClick={() => canZoomIn && setZoom(ZOOM_STEPS[zoomIdx + 1])}
              disabled={!canZoomIn}
              aria-label="Perbesar tampilan diagram"
              title="Perbesar (+)"
            >
              <i className="fa-solid fa-magnifying-glass-plus" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="anfis-vis-modal-btn anfis-vis-modal-close"
              onClick={onClose}
              aria-label="Tutup pratinjau"
              title="Tutup (Esc)"
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" /> Tutup
            </button>
          </div>
        </div>
        <div className="anfis-vis-modal-stage">
          <div
            className="anfis-vis-modal-canvas"
            style={{ width: `${zoom}%`, minWidth: '100%' }}
          >
            {children}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function VisualZoomModal({ open, ...props }) {
  if (!open || typeof document === 'undefined') return null;
  return <VisualZoomDialog {...props} />;
}
