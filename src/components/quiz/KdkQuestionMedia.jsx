// src/components/quiz/KdkQuestionMedia.jsx
// Menampilkan diagram/infografis PDF asli pada soal KDK yang memiliki `question.image`
// dengan opsi perbesar layar penuh (klik gambar) tanpa keluar halaman.
import { useState } from 'react';

export default function KdkQuestionMedia({ question }) {
  const [zoomed, setZoomed] = useState(false);
  if (!question?.image) return null;

  const caption = question.imageCaption || 'Ilustrasi materi perkuliahan KDK';

  return (
    <>
      <figure
        className="bim-fig"
        style={{
          marginBottom: '0.85rem',
          background: 'var(--nm-bg)',
          border: '1px solid var(--border)',
          borderRadius: '10px',
          padding: '10px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            marginBottom: '6px',
            fontSize: '0.76rem',
            fontWeight: 700,
            color: 'var(--accent-text)',
          }}
        >
          <span>
            <i className="fa-solid fa-diagram-project" aria-hidden="true" /> Gambar Analisis Soal
          </span>
          <button
            type="button"
            onClick={() => setZoomed(true)}
            style={{
              background: 'none',
              border: '1px solid var(--border2)',
              borderRadius: '6px',
              padding: '2px 8px',
              fontSize: '0.72rem',
              fontWeight: 600,
              color: 'var(--text-dim)',
              cursor: 'pointer',
            }}
          >
            <i className="fa-solid fa-magnifying-glass-plus" aria-hidden="true" /> Perbesar
          </button>
        </div>
        <img
          src={question.image}
          alt={caption}
          onClick={() => setZoomed(true)}
          style={{
            width: '100%',
            maxHeight: '340px',
            objectFit: 'contain',
            background: '#ffffff',
            borderRadius: '6px',
            cursor: 'zoom-in',
            display: 'block',
          }}
          loading="lazy"
        />
        <figcaption
          style={{
            fontSize: '0.76rem',
            color: 'var(--text-dim)',
            marginTop: '6px',
            lineHeight: 1.45,
          }}
        >
          {caption}
        </figcaption>
      </figure>

      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau gambar diperbesar"
          onClick={() => setZoomed(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.88)',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            cursor: 'zoom-out',
          }}
        >
          <img
            src={question.image}
            alt={caption}
            style={{
              maxWidth: '96vw',
              maxHeight: '84vh',
              objectFit: 'contain',
              background: '#ffffff',
              borderRadius: '8px',
              padding: '6px',
            }}
          />
          <p style={{ color: '#e2e8f0', fontSize: '0.85rem', marginTop: '10px', textAlign: 'center' }}>
            {caption} (klik di mana saja untuk menutup)
          </p>
        </div>
      )}
    </>
  );
}
