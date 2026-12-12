import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { auth } from '@/supabaseClient';
import { onAuthStateChanged } from '@/lib/authCompat';
import { getUnifiedUserIdentity } from '@/lib/quizProfile';

/* ─────────────────────────────────────────
   CONSTANTS — Navbar global disederhanakan:
   Hanya 2 tombol navigasi utama: Home (/) & Dashboard (/app)
───────────────────────────────────────── */
const ADMIN_EMAIL = 'aldokraksaan@gmail.com';

const NAV_LINKS = [
  { to: '/',    label: 'Home',      key: 'home',      title: 'Beranda utama SynnnW Studio' },
  { to: '/app', label: 'Dashboard', key: 'dashboard', title: 'Portal Utama SynnnW Studio' },
];

const NAV_CSS = `
  /* ═══ Navbar editorial — disederhanakan: Logo + Home & Dashboard + Aksi Akun ═══ */
  .nv-root {
    position: fixed; top: 0; left: 0; right: 0; z-index: var(--z-nav);
    height: var(--nav-h, 64px);
    display: flex; align-items: center; justify-content: space-between; gap: 16px;
    padding: 0 var(--gutter);
    background: color-mix(in srgb, var(--bg) 92%, transparent);
    border-bottom: 1px solid var(--border);
    transition: transform var(--dur-route) var(--ease-out), background-color .3s ease, border-color .3s ease;
  }
  .nv-root.nv-scrolled { background: var(--nav-bg); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }

  @media (min-width: 1025px) {
    .nv-root.nv-hidden { transform: translateY(-110%); }
  }

  .nv-bar {
    display: contents;
  }

  /* ── Logo ── */
  .nv-logo { position: relative; display: inline-flex; align-items: baseline; gap: 6px; cursor: pointer; flex-shrink: 0; user-select: none; }
  .nv-logo-text { font-family: var(--font-display); font-size: 1.45rem; font-weight: 600; font-style: italic; letter-spacing: -0.02em; color: var(--text); transition: color var(--dur-fast) ease; }
  .nv-logo:hover .nv-logo-text { color: var(--accent-text); }
  .nv-logo-st { font-family: var(--font-mono); font-size: .56rem; letter-spacing: .12em; padding: 1px 5px; background: var(--accent); color: var(--on-accent); border-radius: 2px; align-self: flex-start; margin-top: 3px; pointer-events: none; }

  /* ── 2 Menu Utama (desktop) ── */
  .nv-pill { display: flex; align-items: center; gap: 6px; counter-reset: nvn; min-width: 0; }
  .nv-item { position: relative; counter-increment: nvn; }
  .nv-link {
    display: flex; align-items: baseline; gap: 6px; padding: 8px 14px; border-radius: var(--r-s);
    font-family: var(--font-mono); font-size: .74rem; font-weight: 600; letter-spacing: .08em; text-transform: uppercase;
    color: var(--text-dim); white-space: nowrap; text-decoration: none;
    transition: color var(--dur-fast) ease, background-color var(--dur-fast) ease;
  }
  .nv-link::before { content: counter(nvn, decimal-leading-zero); font-size: .56rem; color: var(--text-faint); transition: color var(--dur-fast) ease; }
  .nv-link:hover { color: var(--text); }
  .nv-link:hover::before { color: var(--accent-text); }
  .nv-link.nv-active { background: var(--accent); color: var(--on-accent); }
  .nv-link.nv-active::before { color: var(--on-accent); opacity: .75; }

  /* ── Tombol bahasa & aksi kanan ── */
  .nv-lang-btn {
    min-width: 40px; height: 38px; display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
    background: transparent; border: 1px solid var(--border2); color: var(--text); border-radius: 99px;
    font-family: var(--font-mono); font-size: .7rem; font-weight: 600; letter-spacing: .08em; padding: 0 12px; flex-shrink: 0;
    transition: background-color var(--dur-fast) ease, color var(--dur-fast) ease, border-color var(--dur-fast) ease;
  }
  .nv-lang-btn:hover { background: var(--accent); color: var(--on-accent); border-color: var(--accent); }
  .nv-lang-btn:active { transform: translateY(1px); }

  .nv-right { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }

  /* ── CTA / Akun Terpadu ── */
  .nv-cta {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 38px; padding: 0 14px;
    background: var(--accent); color: var(--on-accent); border: 0; border-radius: var(--r-notch); cursor: pointer; white-space: nowrap;
    font-family: var(--font-mono); font-size: .72rem; font-weight: 600; letter-spacing: .08em; text-transform: uppercase;
    transition: transform var(--dur-fast) ease, box-shadow var(--dur-fast) ease;
  }
  .nv-cta:hover { transform: translateY(-2px); box-shadow: 0 10px 20px -12px var(--shadow); }
  .nv-cta:active { transform: translateY(0); }
  .nv-cta i { font-size: .7rem; }
  .nv-cta--account {
    background: transparent;
    color: var(--text);
    border: 1px solid var(--border2);
    border-radius: 999px;
    padding: 0 12px 0 6px;
    text-transform: none;
    letter-spacing: 0;
    font-family: var(--font-body);
    font-size: .78rem;
  }
  .nv-cta--account:hover {
    border-color: var(--accent-text);
  }
  .nv-avatar {
    width: 24px; height: 24px; border-radius: 999px; object-fit: cover;
    display: inline-grid; place-items: center;
    background: var(--accent); color: var(--on-accent);
    font-size: .7rem; font-weight: 700; flex-shrink: 0;
  }

  /* ── Mobile / Tablet 2-button bar (<= 1024px) ── */
  .nv-slidebar {
    display: none;
  }

  @media (max-width: 1024px) {
    .nv-root {
      height: var(--nav-h, 92px);
      flex-direction: column;
      align-items: stretch;
      justify-content: flex-start;
      gap: 0;
      padding: 0;
      background: var(--nav-bg);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    }
    .nv-bar {
      height: 48px;
      padding: 0 var(--gutter);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-shrink: 0;
      min-width: 0;
    }
    .nv-pill { display: none; }
    .nv-logo-text { font-size: 1.22rem; }
    .nv-logo-st { font-size: .5rem; margin-top: 2px; }
    .nv-right { gap: 6px; }
    .nv-lang-btn { height: 34px; min-width: 36px; padding: 0 10px; font-size: .64rem; }
    .nv-cta { min-height: 34px; padding: 0 12px; font-size: .66rem; gap: 6px; }
    .nv-cta--account { padding: 0 10px 0 5px; font-size: .72rem; }

    .nv-slidebar {
      height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 0 var(--gutter);
      border-top: 1px solid var(--border);
    }

    .nv-slide-link {
      flex: 0 1 auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      height: 30px;
      padding: 0 16px;
      border-radius: 99px;
      border: 1px solid var(--border);
      background: var(--glass);
      font-family: var(--font-mono);
      font-size: .68rem;
      font-weight: 600;
      letter-spacing: .06em;
      text-transform: uppercase;
      color: var(--text-dim);
      text-decoration: none;
      white-space: nowrap;
      transition: background-color var(--dur-fast) ease, color var(--dur-fast) ease, border-color var(--dur-fast) ease;
    }
    .nv-slide-link:active { transform: scale(0.97); }
    .nv-slide-link.nv-active {
      background: var(--accent);
      color: var(--on-accent);
      border-color: var(--accent);
    }
  }

  @media (max-width: 400px) {
    .nv-cta-arrow { display: none; }
    .nv-cta { padding: 0 10px; }
    .nv-logo-text { font-size: 1.15rem; }
  }

  @media (prefers-reduced-motion: reduce) {
    .nv-root { transition: none !important; }
  }
`;

export default function Navbar({ lang, toggleLang }) {
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  /* ── Auth listener ── */
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, u => setUser(u));
    return () => unsub();
  }, []);

  /* ── Navbar: sembunyi saat scroll turun di desktop, tampil solid saat scroll ── */
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const el = document.querySelector('.nv-root');
      if (!el) return;
      const y = window.scrollY;
      el.classList.toggle('nv-scrolled', y > 24);
      if (window.innerWidth > 1024) {
        el.classList.toggle('nv-hidden', y > last && y > 160);
      } else {
        el.classList.remove('nv-hidden');
      }
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = useCallback((path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  }, [location.pathname]);

  /* ── Identitas 1 akun SynnnW (abaikan sesi anonim 26Menfess) ── */
  const isSignedIn = Boolean(user && !user.isAnonymous);
  const isAdmin = isSignedIn && user.email === ADMIN_EMAIL;
  const identity = isSignedIn ? getUnifiedUserIdentity(user) : null;
  const fullName = identity?.displayName || identity?.name || '';
  const shortName = fullName ? fullName.split(' ')[0] : 'Akun';

  const ctaPath = !isSignedIn
    ? '/login'
    : isAdmin
      ? '/admin-dashboard'
      : '/quiziz/profil';

  const ctaLabel = !isSignedIn
    ? (lang === 'id' ? 'Masuk' : 'Sign In')
    : isAdmin
      ? 'Admin'
      : shortName;

  return (
    <>
      <style>{NAV_CSS}</style>

      <nav className="nv-root" role="navigation" aria-label="Main navigation">
        <div className="nv-bar">
          {/* ── Logo (left) ── */}
          <div
            className="nv-logo"
            onClick={() => navigate('/')}
            role="link"
            tabIndex={0}
            aria-label="SynnnW Studio — Home"
            onKeyDown={e => e.key === 'Enter' && navigate('/')}
          >
            <span className="nv-logo-text">SynnnW</span>
            <span className="nv-logo-st" aria-hidden="true">ST</span>
          </div>

          {/* ── 2 Menu Utama (desktop > 1024px): Home & Dashboard (/app) ── */}
          <div className="nv-pill" role="menubar">
            {NAV_LINKS.map(link => (
              <div key={link.key} className="nv-item" role="none">
                <Link
                  to={link.to}
                  title={link.title}
                  className={`nv-link${isActive(link.to) ? ' nv-active' : ''}`}
                  role="menuitem"
                  aria-current={isActive(link.to) ? 'page' : undefined}
                >
                  <span className="nv-roll">{link.label}</span>
                </Link>
              </div>
            ))}
          </div>

          {/* ── Right actions (Lang + Akun Terpadu) ── */}
          <div className="nv-right">
            <button
              className="nv-lang-btn"
              onClick={toggleLang}
              aria-label={lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
            >
              {lang === 'id' ? 'EN' : 'ID'}
            </button>

            <button
              className={`nv-cta${isSignedIn && !isAdmin ? ' nv-cta--account' : ''}`}
              onClick={() => navigate(ctaPath)}
              aria-label={isSignedIn ? `Profil akun ${ctaLabel}` : ctaLabel}
            >
              {isSignedIn && !isAdmin && (
                identity?.photoURL ? (
                  <img className="nv-avatar" src={identity.photoURL} alt="" referrerPolicy="no-referrer" />
                ) : (
                  <span className="nv-avatar" aria-hidden="true">
                    {(fullName || 'S').slice(0, 1).toUpperCase()}
                  </span>
                )
              )}
              <span>{ctaLabel}</span>
              {(!isSignedIn || isAdmin) && (
                <i className="fa-solid fa-arrow-right nv-cta-arrow" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* ── Bar 2 tombol (mobile & tablet <= 1024px) ── */}
        <div className="nv-slidebar" aria-label="Menu navigasi utama">
          {NAV_LINKS.map(link => {
            const active = isActive(link.to);
            return (
              <Link
                key={link.key}
                to={link.to}
                title={link.title}
                className={`nv-slide-link${active ? ' nv-active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
