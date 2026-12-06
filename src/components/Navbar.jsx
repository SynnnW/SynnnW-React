import { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { auth } from '@/supabaseClient';
import { onAuthStateChanged } from '@/lib/authCompat';

/* ─────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────── */
const ADMIN_EMAIL = 'aldokraksaan@gmail.com';
const IG_URL = 'https://www.instagram.com/aldosynnn?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==';

const NAV_LINKS = [
  { to: '/',           label: 'Home',    key: 'home',    dropdownKey: 'home'  },
  { to: '/works',      label: 'Work',    key: 'work',    dropdownKey: null    },
  { to: '/about',      label: 'About',   key: 'about',   dropdownKey: 'about' },
  { to: '/journal',    label: 'Journal', key: 'journal', dropdownKey: null    },
  { to: '/price-list', label: 'Price',   key: 'price',   dropdownKey: null    },
  { to: '/quiziz',     label: 'Quiziz',  key: 'quiziz',  dropdownKey: null    },
  { to: '/26menfess',  label: 'Menfess', key: 'menfess', dropdownKey: null    },
];

const MOBILE_SLIDE_LINKS = [
  ...NAV_LINKS,
  { to: '/terms', label: 'Terms', key: 'terms', dropdownKey: null },
];

const DROPDOWN_ITEMS = {
  home: [
    { label: 'Terms & Conditions', to: '/terms', external: false },
  ],
  about: [
    {
      label: 'Instagram',
      to: IG_URL,
      icon: 'fa-brands fa-instagram',
      external: true,
    },
  ],
};

/* ─────────────────────────────────────────
   NAV STYLES — injected once via <style>
   Desktop: hairline top bar, flex-centered folio links
   Tablet/Mobile (<= 1024px): clean 2-tier top bar + horizontal slide bar
───────────────────────────────────────── */
const NAV_CSS = `
  /* ═══ Navbar editorial — hairline, mono folio, penanda lime ═══ */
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

  /* ── Top row wrapper (transparent on desktop via display:contents) ── */
  .nv-bar {
    display: contents;
  }

  /* ── Logo ── */
  .nv-logo { position: relative; display: inline-flex; align-items: baseline; gap: 6px; cursor: pointer; flex-shrink: 0; user-select: none; }
  .nv-logo-text { font-family: var(--font-display); font-size: 1.45rem; font-weight: 600; font-style: italic; letter-spacing: -0.02em; color: var(--text); transition: color var(--dur-fast) ease; }
  .nv-logo:hover .nv-logo-text { color: var(--accent-text); }
  .nv-logo-st { font-family: var(--font-mono); font-size: .56rem; letter-spacing: .12em; padding: 1px 5px; background: var(--accent); color: var(--on-accent); border-radius: 2px; align-self: flex-start; margin-top: 3px; pointer-events: none; }

  /* ── Menu tengah (desktop): flex flow agar tidak pernah tabrakan ── */
  .nv-pill { display: flex; align-items: center; gap: 4px; counter-reset: nvn; min-width: 0; }
  .nv-item { position: relative; counter-increment: nvn; }
  .nv-link {
    display: flex; align-items: baseline; gap: 6px; padding: 8px 12px; border-radius: var(--r-s);
    font-family: var(--font-mono); font-size: .72rem; font-weight: 500; letter-spacing: .08em; text-transform: uppercase;
    color: var(--text-dim); white-space: nowrap; text-decoration: none;
    transition: color var(--dur-fast) ease, background-color var(--dur-fast) ease;
  }
  .nv-link::before { content: counter(nvn, decimal-leading-zero); font-size: .56rem; color: var(--text-faint); transition: color var(--dur-fast) ease; }
  .nv-link:hover { color: var(--text); }
  .nv-link:hover::before { color: var(--accent-text); }
  .nv-link.nv-active { background: var(--accent); color: var(--on-accent); }
  .nv-link.nv-active::before { color: var(--on-accent); opacity: .7; }

  /* ── Dropdown (desktop hover) ── */
  .nv-dropdown {
    position: absolute; top: calc(100% + 10px); left: 50%; transform: translateX(-50%); min-width: 220px; padding: 6px;
    background: var(--bg2); border: 1px solid var(--border2); border-radius: var(--r-notch);
    box-shadow: 0 18px 40px -18px var(--shadow); z-index: var(--z-float);
    animation: nv-drop var(--dur-base) var(--ease-out) forwards;
  }
  @keyframes nv-drop { from { opacity: 0; transform: translateX(-50%) translateY(-6px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }
  .nv-dropdown-item { display: flex; align-items: center; gap: 10px; padding: 11px 14px; border-radius: var(--r-s); font-family: var(--font-mono); font-size: .72rem; letter-spacing: .06em; text-transform: uppercase; color: var(--text-dim); white-space: nowrap; transition: color var(--dur-fast) ease, background-color var(--dur-fast) ease; }
  .nv-dropdown-item:hover { color: var(--text); background: var(--glass2); }
  .nv-dropdown-item i { font-size: .8rem; color: var(--accent-text); }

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

  /* ── CTA ── */
  .nv-cta {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 38px; padding: 0 16px;
    background: var(--accent); color: var(--on-accent); border: 0; border-radius: var(--r-notch); cursor: pointer; white-space: nowrap;
    font-family: var(--font-mono); font-size: .72rem; font-weight: 600; letter-spacing: .08em; text-transform: uppercase;
    transition: transform var(--dur-fast) ease, box-shadow var(--dur-fast) ease;
  }
  .nv-cta:hover { transform: translateY(-2px); box-shadow: 0 10px 20px -12px var(--shadow); }
  .nv-cta:active { transform: translateY(0); }
  .nv-cta i { font-size: .7rem; }

  /* ── Mobile / Tablet Horizontal Slide Bar ── */
  .nv-slidebar {
    display: none;
  }

  @media (max-width: 1200px) {
    .nv-link::before { display: none; }
    .nv-link { padding: 8px 10px; }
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
    .nv-cta { min-height: 34px; padding: 0 12px; font-size: .64rem; gap: 5px; }

    .nv-slidebar {
      height: 44px;
      display: flex;
      align-items: center;
      gap: 7px;
      padding: 0 28px 0 var(--gutter);
      border-top: 1px solid var(--border);
      overflow-x: auto;
      overflow-y: hidden;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      scroll-snap-type: x proximity;
      counter-reset: nvs;
      -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 92%, transparent 100%);
      mask-image: linear-gradient(90deg, #000 0%, #000 92%, transparent 100%);
    }
    .nv-slidebar::-webkit-scrollbar { display: none; }

    .nv-slide-link {
      flex: 0 0 auto;
      scroll-snap-align: center;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 30px;
      padding: 0 12px;
      border-radius: 99px;
      border: 1px solid var(--border);
      background: var(--glass);
      font-family: var(--font-mono);
      font-size: .66rem;
      font-weight: 600;
      letter-spacing: .06em;
      text-transform: uppercase;
      color: var(--text-dim);
      text-decoration: none;
      white-space: nowrap;
      counter-increment: nvs;
      transition: background-color var(--dur-fast) ease, color var(--dur-fast) ease, border-color var(--dur-fast) ease;
    }
    .nv-slide-link:active { transform: scale(0.97); }
    .nv-slide-link.nv-active {
      background: var(--accent);
      color: var(--on-accent);
      border-color: var(--accent);
    }
    .nv-slide-link--ig i { font-size: .74rem; color: var(--accent-text); }
  }

  @media (max-width: 400px) {
    .nv-cta-arrow { display: none; }
    .nv-cta { padding: 0 10px; }
    .nv-logo-text { font-size: 1.15rem; }
  }

  @media (prefers-reduced-motion: reduce) {
    .nv-root, .nv-dropdown { animation: none !important; transition: none !important; }
  }
`;

export default function Navbar({ lang, toggleLang }) {
  const [user, setUser] = useState(null);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const dropdownTimer = useRef(null);
  const slidebarRef = useRef(null);
  const activeSlideRef = useRef(null);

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

  /* ── Center active link in mobile slide bar on route change ── */
  useEffect(() => {
    const bar = slidebarRef.current;
    const el = activeSlideRef.current;
    if (bar && el && bar.offsetParent !== null) {
      const target = el.offsetLeft - (bar.clientWidth - el.offsetWidth) / 2;
      bar.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
    }
  }, [location.pathname]);

  /* ── Helpers ── */
  const isActive = useCallback((path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  }, [location.pathname]);

  /* ── CTA label & destination (auth-aware, abaikan sesi anonim 26Menfess) ── */
  const isSignedIn = Boolean(user && !user.isAnonymous);
  const ctaLabel = !isSignedIn
    ? (lang === 'id' ? 'Masuk' : 'Sign In')
    : user.email === ADMIN_EMAIL
      ? 'Admin'
      : 'Dashboard';

  const ctaPath = !isSignedIn
    ? '/login'
    : user.email === ADMIN_EMAIL
      ? '/admin-dashboard'
      : '/Dashboard';

  /* ── Dropdown handlers (with small grace delay so cursor can travel) ── */
  const openDropdown = (key) => {
    clearTimeout(dropdownTimer.current);
    setActiveDropdown(key);
  };
  const closeDropdown = () => {
    dropdownTimer.current = setTimeout(() => setActiveDropdown(null), 120);
  };
  const stayOpen = () => clearTimeout(dropdownTimer.current);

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

          {/* ── Center nav links (desktop > 1024px) ── */}
          <div className="nv-pill" role="menubar">
            {NAV_LINKS.map(link => (
              <div
                key={link.key}
                className="nv-item"
                role="none"
                onMouseEnter={() => link.dropdownKey ? openDropdown(link.dropdownKey) : setActiveDropdown(null)}
                onMouseLeave={closeDropdown}
              >
                <Link
                  to={link.to}
                  className={`nv-link${isActive(link.to) ? ' nv-active' : ''}`}
                  role="menuitem"
                  aria-haspopup={!!link.dropdownKey}
                  aria-expanded={activeDropdown === link.dropdownKey}
                >
                  <span className="nv-roll">{link.label}</span>
                </Link>

                {link.dropdownKey && activeDropdown === link.dropdownKey && (
                  <div
                    className="nv-dropdown"
                    role="menu"
                    onMouseEnter={stayOpen}
                    onMouseLeave={closeDropdown}
                  >
                    {DROPDOWN_ITEMS[link.dropdownKey].map(item =>
                      item.external ? (
                        <a
                          key={item.label}
                          href={item.to}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="nv-dropdown-item"
                          role="menuitem"
                        >
                          <i className="fa-brands fa-instagram" />
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          key={item.label}
                          to={item.to}
                          className="nv-dropdown-item"
                          role="menuitem"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {item.label}
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* ── Right actions (Lang + CTA) ── */}
          <div className="nv-right">
            <button
              className="nv-lang-btn"
              onClick={toggleLang}
              aria-label={lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
            >
              {lang === 'id' ? 'EN' : 'ID'}
            </button>

            <button
              className="nv-cta"
              onClick={() => navigate(ctaPath)}
              aria-label={ctaLabel}
            >
              <span>{ctaLabel}</span>
              <i className="fa-solid fa-arrow-up-right nv-cta-arrow" />
            </button>
          </div>
        </div>

        {/* ── Horizontal slide bar (mobile & tablet <= 1024px) ── */}
        <div ref={slidebarRef} className="nv-slidebar" aria-label="Menu navigasi geser">
          {MOBILE_SLIDE_LINKS.map(link => {
            const active = isActive(link.to);
            return (
              <Link
                key={link.key}
                ref={active ? activeSlideRef : null}
                to={link.to}
                className={`nv-slide-link${active ? ' nv-active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={IG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nv-slide-link nv-slide-link--ig"
          >
            <i className="fa-brands fa-instagram" aria-hidden="true" />
            <span>IG</span>
          </a>
        </div>
      </nav>
    </>
  );
}
