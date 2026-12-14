import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { auth } from '@/supabaseClient';
import { onAuthStateChanged } from '@/lib/authCompat';
import { getUnifiedUserIdentity } from '@/lib/quizProfile';
import { SharedActiveBg } from '@/components/MotionPrimitives';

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
  .nv-pill { display: flex; align-items: center; gap: 6px; min-width: 0; }
  .nv-item { position: relative; }
  .nv-link {
    position: relative;
    display: inline-flex; align-items: center; min-height: 40px; padding: 0 14px; border-radius: var(--r-s);
    font-family: var(--font-body); font-size: .84rem; font-weight: 600; letter-spacing: -.01em;
    color: var(--text-dim); white-space: nowrap; text-decoration: none;
    transition: color var(--dur-fast) ease;
  }
  .nv-link:hover { color: var(--text); }
  .nv-link.nv-active { color: var(--on-accent); font-weight: 700; }
  .nv-active-bg {
    position: absolute; inset: 0; border-radius: inherit;
    background: var(--accent); z-index: 0;
  }
  .nv-roll { position: relative; z-index: 1; }

  /* ── Tombol bahasa & aksi kanan ── */
  .nv-lang-btn {
    min-width: 44px; height: 40px; display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
    background: transparent; border: 1px solid var(--border2); color: var(--text); border-radius: var(--r-s);
    font-family: var(--font-mono); font-size: .72rem; font-weight: 600; letter-spacing: .06em; padding: 0 12px; flex-shrink: 0;
    transition: background-color var(--dur-fast) ease, color var(--dur-fast) ease, border-color var(--dur-fast) ease;
  }
  .nv-lang-btn:hover { background: var(--accent); color: var(--on-accent); border-color: var(--accent); }
  .nv-lang-btn:active { transform: translateY(1px); }

  .nv-right { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }

  /* ── CTA / Akun Terpadu ── */
  .nv-cta {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 40px; padding: 0 15px;
    background: var(--accent); color: var(--on-accent); border: 0; border-radius: var(--r-notch); cursor: pointer; white-space: nowrap;
    font-family: var(--font-body); font-size: .8rem; font-weight: 700; letter-spacing: -.01em;
    transition: transform var(--dur-fast) ease, opacity var(--dur-fast) ease;
  }
  .nv-cta:hover { opacity: .92; }
  .nv-cta:active { transform: translateY(1px); }
  .nv-cta i { font-size: .72rem; }
  .nv-cta--account {
    background: transparent;
    color: var(--text);
    border: 1px solid var(--border2);
    border-radius: 999px;
    padding: 0 12px 0 6px;
    font-size: .8rem;
  }
  .nv-cta--account:hover {
    border-color: var(--accent-text);
    opacity: 1;
  }
  .nv-avatar {
    width: 26px; height: 26px; border-radius: 999px; object-fit: cover;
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
      height: var(--nav-h, 82px);
      flex-direction: column;
      align-items: stretch;
      justify-content: flex-start;
      gap: 0;
      padding: 0;
      background: var(--nav-bg);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
    }
    .nv-bar {
      height: 44px;
      padding: 0 var(--gutter);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-shrink: 0;
      min-width: 0;
    }
    .nv-pill { display: none; }
    .nv-logo-text { font-size: 1.2rem; }
    .nv-logo-st { font-size: .5rem; margin-top: 2px; }
    .nv-right { gap: 6px; }
    .nv-lang-btn { height: 34px; min-width: 38px; padding: 0 9px; font-size: .66rem; }
    .nv-cta { min-height: 34px; padding: 0 11px; font-size: .74rem; gap: 6px; }
    .nv-cta--account { padding: 0 10px 0 5px; font-size: .74rem; }

    .nv-slidebar {
      height: 38px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 0 var(--gutter);
      border-top: 1px solid var(--border);
    }

    .nv-slide-link {
      position: relative;
      flex: 0 1 auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      min-height: 34px;
      padding: 0 16px;
      border-radius: var(--r-s);
      border: 1px solid var(--border2);
      background: transparent;
      font-family: var(--font-body);
      font-size: .76rem;
      font-weight: 600;
      color: var(--text-dim);
      text-decoration: none;
      white-space: nowrap;
      transition: color var(--dur-fast) ease, border-color var(--dur-fast) ease;
    }
    .nv-slide-link:active { transform: scale(0.98); }
    .nv-slide-link.nv-active {
      color: var(--on-accent);
      border-color: var(--accent);
      font-weight: 700;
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

  /* ── Reset status navbar saat berpindah halaman ── */
  useEffect(() => {
    const el = document.querySelector('.nv-root');
    if (el) {
      el.classList.remove('nv-hidden');
      el.classList.toggle('nv-scrolled', window.scrollY > 24);
    }
  }, [location.pathname, location.search]);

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
            {NAV_LINKS.map(link => {
              const active = isActive(link.to);
              return (
                <div key={link.key} className="nv-item" role="none">
                  <Link
                    to={link.to}
                    title={link.title}
                    className={`nv-link${active ? ' nv-active' : ''}`}
                    role="menuitem"
                    aria-current={active ? 'page' : undefined}
                  >
                    {active && <SharedActiveBg layoutId="nv-active-desk" className="nv-active-bg" />}
                    <span className="nv-roll">{link.label}</span>
                  </Link>
                </div>
              );
            })}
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
                {active && <SharedActiveBg layoutId="nv-active-mob" className="nv-active-bg" />}
                <span className="nv-roll">{link.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
