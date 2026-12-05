// src/components/app/PWAInstallButton.jsx
// Tombol Install Aplikasi Android/iOS di dalam SynnnW Studio App.
// Otomatis tersembunyi bila sudah berjalan dalam mode standalone (terpasang di HP).
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { usePWAInstall } from './usePWAInstall';

export default function PWAInstallButton({ variant = 'sidebar', className = '' }) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [guideOpen, setGuideOpen] = useState(false);

  if (isInstalled) return null;

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setGuideOpen(true);
    }
  };

  const label = isInstallable
    ? 'Install Aplikasi Android'
    : isIOS
      ? 'Pasang di iPhone / iPad'
      : 'Cara Install ke HP';

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`sw-install-btn sw-install-btn--${variant} ${className}`.trim()}
      >
        <i className="fa-solid fa-mobile-screen-button" aria-hidden="true" />
        <span>{label}</span>
      </button>

      {guideOpen && typeof document !== 'undefined' && createPortal(
        <div
          className="sw-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Cara memasang SynnnW Studio App"
          onClick={() => setGuideOpen(false)}
        >
          <div className="sw-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="sw-modal-head">
              <strong>Pasang SynnnW Studio di HP</strong>
              <button
                type="button"
                className="sw-icon-btn"
                onClick={() => setGuideOpen(false)}
                aria-label="Tutup panduan install"
              >
                <i className="fa-solid fa-xmark" aria-hidden="true" />
              </button>
            </div>
            {isIOS ? (
              <ol className="sw-install-steps">
                <li>Ketuk tombol <strong>Bagikan (Share)</strong> di bilah bawah Safari.</li>
                <li>Gulir lalu pilih <strong>Tambahkan ke Layar Utama (Add to Home Screen)</strong>.</li>
                <li>Ketuk <strong>Tambah</strong> — ikon Pico SynnnW langsung muncul di layar utama!</li>
              </ol>
            ) : (
              <ol className="sw-install-steps">
                <li>Buka halaman ini di <strong>Google Chrome</strong> Android.</li>
                <li>Ketuk menu <strong>⋮ (titik tiga)</strong> di pojok kanan atas browser.</li>
                <li>Pilih <strong>Tambahkan ke layar utama</strong> atau <strong>Instal aplikasi</strong>.</li>
              </ol>
            )}
            <button
              type="button"
              className="sw-primary-btn"
              onClick={() => setGuideOpen(false)}
            >
              Oke, Mengerti
            </button>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
