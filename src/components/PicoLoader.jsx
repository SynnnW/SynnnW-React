import { useEffect, useState } from 'react';
import MascotSprite from './mascot/MascotSprite';
import './mascot/mascot.css';

const PICO_LOADER_CSS = `
@keyframes pico-loader-jump {
  0%, 100% {
    transform: translate3d(0, 0, 0) scale(1.04, 0.94);
  }
  25% {
    transform: translate3d(0, -34px, 0) scale(0.95, 1.07) rotate(-4deg);
  }
  50% {
    transform: translate3d(0, -44px, 0) scale(0.97, 1.05) rotate(4deg);
  }
  75% {
    transform: translate3d(0, -18px, 0) scale(0.98, 1.02) rotate(-2deg);
  }
}

@keyframes pico-loader-run-wild {
  0% {
    transform: translate3d(0, 0, 0) scale(1, 1) rotate(0deg);
  }
  18% {
    transform: translate3d(-150px, -18px, 0) scaleX(-1) rotate(-10deg);
  }
  38% {
    transform: translate3d(160px, -26px, 0) scaleX(1) rotate(12deg);
  }
  58% {
    transform: translate3d(-175px, -12px, 0) scaleX(-1) rotate(-12deg);
  }
  78% {
    transform: translate3d(190px, -30px, 0) scaleX(1) rotate(14deg);
  }
  100% {
    transform: translate3d(340px, -45px, 0) scale(1.18) rotate(18deg);
    opacity: 0;
  }
}

@keyframes pico-dust-puff {
  0% {
    transform: scale(0.4);
    opacity: 0.85;
  }
  100% {
    transform: scale(1.75) translateY(-10px);
    opacity: 0;
  }
}

@keyframes pico-speedline {
  0% {
    transform: translateX(-40px) scaleX(0.4);
    opacity: 0;
  }
  40% {
    opacity: 0.9;
  }
  100% {
    transform: translateX(60px) scaleX(1.25);
    opacity: 0;
  }
}

.pico-loader-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background:
    radial-gradient(circle at 50% 38%, color-mix(in srgb, var(--accent, #a3e635) 14%, transparent), transparent 60%),
    var(--bg, #0a0d08);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  user-select: none;
  transition: opacity 0.24s ease, transform 0.24s ease;
}

.pico-loader-overlay.is-opening {
  opacity: 0;
  transform: scale(1.03);
  pointer-events: none;
}

.pico-loader-card {
  width: min(430px, 94vw);
  border-radius: 10px;
  border: 1px solid color-mix(in srgb, var(--accent, #a3e635) 35%, var(--border, rgba(255,255,255,0.14)));
  background: color-mix(in srgb, var(--nm-bg, #121710) 94%, #000 6%);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.45);
  padding: 1.5rem 1.4rem 1.35rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.pico-loader-stage {
  position: relative;
  width: 100%;
  height: 158px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  margin-bottom: 0.45rem;
  overflow: visible;
}

.pico-loader-actor {
  width: 118px;
  height: 138px;
  position: relative;
  z-index: 2;
  will-change: transform;
}

.pico-loader-actor.is-jumping {
  animation: pico-loader-jump 0.56s cubic-bezier(0.34, 1.56, 0.64, 1) infinite;
}

.pico-loader-actor.is-running {
  animation: pico-loader-run-wild 0.54s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.pico-loader-actor .mc {
  width: 100%;
  height: 100%;
  display: block;
}

.pico-loader-dust-row {
  position: absolute;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 260px;
  height: 28px;
  pointer-events: none;
  z-index: 1;
}

.pico-dust-circle {
  position: absolute;
  bottom: 2px;
  width: 18px;
  height: 18px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent, #a3e635) 55%, #ffffff);
  animation: pico-dust-puff 0.38s ease-out infinite;
}

.pico-speedline-bar {
  position: absolute;
  height: 3px;
  border-radius: 999px;
  background: var(--accent, #a3e635);
  animation: pico-speedline 0.25s linear infinite;
}

.pico-loader-pct {
  font-family: var(--font-mono, monospace);
  font-size: clamp(2rem, 6vw, 2.65rem);
  font-weight: 900;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  color: var(--accent-text, var(--accent, #a3e635));
  letter-spacing: -0.03em;
  margin-bottom: 0.35rem;
}

.pico-loader-status {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--text, #f3f4f6);
  margin: 0 0 0.25rem;
}

.pico-loader-sub {
  font-size: 11.5px;
  color: var(--text-dim, #9ca3af);
  margin: 0 0 0.85rem;
}

.pico-loader-track {
  width: 100%;
  height: 9px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--text, #fff) 10%, transparent);
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--accent, #a3e635) 28%, transparent);
}

.pico-loader-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--accent, #a3e635), #38bdf8);
  transition: width 0.08s linear;
}
`;

function ensurePicoLoaderStyles() {
  if (typeof document !== 'undefined' && !document.getElementById('pico-loader-styles')) {
    const style = document.createElement('style');
    style.id = 'pico-loader-styles';
    style.textContent = PICO_LOADER_CSS;
    document.head.appendChild(style);
  }
}

const JUMP_MESSAGES = [
  'Pico lagi lompat-lompat nyiapin halaman kamu...',
  'Merapikan modul PPT dosen & bank soal...',
  'Menyiapkan ilustrasi visual & ruang belajar...',
  'Sedikit lagi selesai, siap-siap Pico lari!',
];

/**
 * Komponen sinyal di dalam <Suspense fallback={<PicoSuspenseFallback onChange={...} />}>
 * Memberi tahu overlay utama ketika ada halaman lazy-load yang sedang dimuat,
 * sekaligus menampilkan Pico 0-100% langsung di tengah layar agar tidak pernah blank.
 */
export function PicoSuspenseFallback({ onActiveChange }) {
  useEffect(() => {
    onActiveChange?.(true);
    return () => onActiveChange?.(false);
  }, [onActiveChange]);

  return <PicoStageCard pct={68} phase="jumping" subtitle="Memuat modul halaman..." />;
}

/**
 * Kartu panggung Pico (bisa dipakai fullscreen maupun inline saat memuat bab materi).
 */
export function PicoStageCard({ pct = 0, phase = 'jumping', subtitle = '' }) {
  ensurePicoLoaderStyles();
  const clamped = Math.max(0, Math.min(100, Math.round(pct)));
  const isRunning = phase === 'running' || clamped >= 100;
  const msgIdx = Math.min(JUMP_MESSAGES.length - 1, Math.floor((clamped / 100) * JUMP_MESSAGES.length));
  const statusText = isRunning
    ? '100% Selesai! Pico lari buka halaman!'
    : JUMP_MESSAGES[msgIdx];

  return (
    <div className="pico-loader-card" role="status" aria-live="polite" aria-label={`Memuat ${clamped}%`}>
      <div className="pico-loader-stage">
        {/* Efek debu & garis kecepatan saat Pico lompat / lari kemana-mana */}
        <div className="pico-loader-dust-row" aria-hidden="true">
          <span className="pico-dust-circle" style={{ left: isRunning ? '18%' : '42%', animationDelay: '0s' }} />
          <span className="pico-dust-circle" style={{ left: isRunning ? '50%' : '54%', animationDelay: '0.12s' }} />
          {isRunning && (
            <>
              <span className="pico-dust-circle" style={{ left: '78%', animationDelay: '0.06s' }} />
              <span className="pico-speedline-bar" style={{ top: -48, left: '12%', width: 56 }} />
              <span className="pico-speedline-bar" style={{ top: -72, left: '52%', width: 72, animationDelay: '0.08s' }} />
              <span className="pico-speedline-bar" style={{ top: -30, left: '34%', width: 64, animationDelay: '0.14s' }} />
            </>
          )}
        </div>

        <div className={`pico-loader-actor ${isRunning ? 'is-running' : 'is-jumping'}`}>
          <MascotSprite mood={isRunning ? 'fire' : clamped > 55 ? 'celebrate' : 'happy'} />
        </div>
      </div>

      <div className="pico-loader-pct">{clamped}%</div>
      <p className="pico-loader-status">{statusText}</p>
      <p className="pico-loader-sub">
        {subtitle || (isRunning ? 'Wuzzz! Halaman siap dibuka...' : 'Anti-blank loader · Tunggu sebentar ya')}
      </p>

      <div
        className="pico-loader-track"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="pico-loader-fill" style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}

/**
 * Loader inline untuk di dalam halaman (mis. saat berganti bab di MateriMatkul.jsx)
 */
export function PicoInlineLoader({ label = 'Memuat materi bab...' }) {
  ensurePicoLoaderStyles();
  const [pct, setPct] = useState(12);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPct((prev) => (prev < 94 ? prev + Math.max(2, Math.round((96 - prev) * 0.18)) : prev));
    }, 65);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '1.5rem 0' }}>
      <PicoStageCard pct={pct} phase="jumping" subtitle={label} />
    </div>
  );
}

/**
 * Overlay Fullscreen 0-100%:
 * - Aktif saat pertama kali buka web (booting) ATAU saat route Suspense sedang loading (`suspenseActive`).
 * - Dari 0% sampai 99%: Pico lompat-lompat di tengah layar.
 * - Begitu 100%: Pico lari kemana-mana (kiri-kanan-zig-zag) selama ~480ms, lalu layar terbuka mulus!
 */
export default function PicoLoaderOverlay({ suspenseActive = false }) {
  ensurePicoLoaderStyles();
  const [visible, setVisible] = useState(true);
  const [pct, setPct] = useState(0);
  const [phase, setPhase] = useState('jumping'); // 'jumping' | 'running' | 'opening'

  // Jika Suspense kembali aktif saat pindah ke halaman berat, munculkan kembali loader Pico
  useEffect(() => {
    if (suspenseActive && !visible) {
      setVisible(true);
      setPct(8);
      setPhase('jumping');
    }
  }, [suspenseActive, visible]);

  // Naikkan angka 0 -> 100% secara responsif
  useEffect(() => {
    if (!visible || phase !== 'jumping') return undefined;

    const timer = window.setInterval(() => {
      setPct((prev) => {
        if (suspenseActive) {
          // Saat bundle masih diunduh, naik sampai 92% sambil lompat-lompat
          if (prev >= 92) return 92;
          return Math.min(92, prev + Math.max(2, Math.ceil((94 - prev) * 0.16)));
        }
        // Saat bundle sudah siap, gas penuh ke 100%!
        const step = prev < 60 ? 11 : prev < 88 ? 9 : 6;
        const next = Math.min(100, prev + step);
        return next;
      });
    }, 36);

    return () => window.clearInterval(timer);
  }, [visible, phase, suspenseActive]);

  // Begitu mencapai 100% dan Suspense sudah selesai, Pico lari kemana-mana lalu buka webnya!
  useEffect(() => {
    if (!visible || phase !== 'jumping') return undefined;
    if (pct >= 100 && !suspenseActive) {
      setPhase('running');
    }
    return undefined;
  }, [pct, suspenseActive, visible, phase]);

  useEffect(() => {
    if (!visible || phase !== 'running') return undefined;
    const runTimer = window.setTimeout(() => {
      setPhase('opening');
    }, 460);
    return () => window.clearTimeout(runTimer);
  }, [visible, phase]);

  useEffect(() => {
    if (!visible || phase !== 'opening') return undefined;
    const closeTimer = window.setTimeout(() => {
      setVisible(false);
    }, 210);
    return () => window.clearTimeout(closeTimer);
  }, [visible, phase]);

  if (!visible) return null;

  return (
    <div className={`pico-loader-overlay${phase === 'opening' ? ' is-opening' : ''}`}>
      <PicoStageCard pct={pct} phase={phase === 'jumping' ? 'jumping' : 'running'} />
    </div>
  );
}
