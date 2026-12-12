import { Link } from 'react-router-dom';
import '@/styles/quizGlass.css';
import '@/styles/quizShell.css';
import '@/styles/quizHome.css';

const SOON_CSS = `
  .sw-soon-page {
    min-height: calc(100dvh - var(--nav-h, 64px));
    background: var(--nm-bg, var(--bg));
    padding: clamp(36px, 6vw, 72px) clamp(16px, 3vw, 28px) clamp(56px, 7vw, 88px);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .sw-soon-inner {
    width: 100%;
    max-width: 720px;
  }
  .sw-soon-card {
    gap: 18px !important;
  }
  .sw-soon-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
  }
  .sw-soon-pill {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 6px 12px;
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: .72rem;
    font-weight: 700;
    letter-spacing: .06em;
    text-transform: uppercase;
    color: var(--accent-text);
    background: color-mix(in srgb, var(--accent) 14%, transparent);
    border: 1px solid color-mix(in srgb, var(--accent-text) 35%, transparent);
  }
  .sw-soon-note {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 14px;
    border-radius: var(--r-s);
    border: 1px dashed var(--nm-edge);
    box-shadow: var(--nm-inset-sm);
    font-size: .84rem;
    color: var(--qzg-text-dim);
  }
  .sw-soon-note i {
    color: var(--accent-text);
    flex-shrink: 0;
  }
`;

export default function JasaEditingComingSoon({ lang = 'id' }) {
  const isID = lang !== 'en';

  return (
    <div className="sw-soon-page" data-area="quiziz">
      <style>{SOON_CSS}</style>
      <div className="sw-soon-inner">
        <section className="qz-beranda-hero sw-soon-card" aria-label="Jasa Editing Segera Hadir">
          <div className="sw-soon-top">
            <span className="qz-nav-card-ico" aria-hidden="true">
              <i className="fa-solid fa-wand-magic-sparkles" />
            </span>
            <span className="sw-soon-pill">
              <i className="fa-regular fa-calendar" aria-hidden="true" />
              {isID ? 'Aktif Akhir Desember' : 'Opening Late December'}
            </span>
          </div>

          <span className="qz-beranda-kicker">
            SynnnW Studio · {isID ? 'Jasa Editing' : 'Editing Services'}
          </span>

          <h1 className="qz-beranda-title">
            {isID ? 'Jasa Editing · Segera Hadir' : 'Editing Services · Coming Soon'}
          </h1>

          <div className="qz-beranda-copy">
            <p>
              {isID
                ? 'Layanan Jasa Editing SynnnW — mulai dari editing video, desain poster, sampai website custom — lagi kami rapikan alur order dan katalognya biar makin nyaman dipakai. Rencananya bakal aktif lagi sekitar akhir Desember nanti, jadi ditunggu ya!'
                : 'SynnnW Editing Services — covering video editing, poster design, and custom websites — is being refreshed so ordering feels smoother. We plan to reopen around late December, so stay tuned!'}
            </p>
          </div>

          <div className="sw-soon-note">
            <i className="fa-solid fa-circle-info" aria-hidden="true" />
            <span>
              {isID
                ? 'Sambil nunggu buka, kamu tetap bisa lihat contoh karya kami di halaman Portofolio.'
                : 'While we prepare the relaunch, feel free to browse our previous works in the Portfolio.'}
            </span>
          </div>

          <div className="qz-beranda-actions">
            <Link to="/" className="qz-btn qz-btn-primary">
              <i className="fa-solid fa-house" aria-hidden="true" />
              {isID ? 'Kembali ke Beranda' : 'Back to Home'}
            </Link>
            <Link to="/portfolio" className="qz-btn qz-btn-glass">
              <i className="fa-solid fa-images" aria-hidden="true" />
              {isID ? 'Lihat Portofolio' : 'Browse Portfolio'}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
