// src/components/quiz/QuizShell.jsx
// SATU chrome untuk area Quiziz (nama file dipertahankan supaya halaman pemakainya tidak perlu diubah):
//   variant="full"  (default)  top bar + navigasi Beranda · Materi · Latsol · UAS + cari (⌘K); di mobile tab bar bawah menggantikan hamburger.
//   variant="focus"            header ramping (logo + tema) tanpa navigasi dan tanpa cari: login, kuesioner, dan nanti engine/reader.
// Command palette dimuat malas (lazy) saat pertama dibuka; pemicunya: Ctrl/⌘+K, "/", tombol cari, atau event dari halaman.
// Isi halaman dibungkus error boundary: kegagalan satu halaman tidak menjatuhkan chrome-nya.
// Landmark <main> sudah ada di App.jsx (#main), jadi wadah konten di sini sengaja <div>, bukan <main> bersarang.
// QuizEngine dan reader materi masih punya header sendiri; keduanya pindah ke shell ini (variant focus) di Fase 3-4.
import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ErrorState from './ErrorState';
import useQuizAuth, { ADMIN_EMAIL } from './useQuizAuth';
import { SEARCH_EVENT, shortcutLabel } from './paletteBus';
import { NAV_ITEMS, PATHS, activeNav } from '../../data/quiziz/routes';
import { buildLoginUrl } from '@/lib/authRedirect';
import { readQuizProfile, QUIZ_PROFILE_EVENT } from '@/lib/quizProfile';
import { STREAK_EVENT, readDailyStreak } from '@/lib/dailyStreak';
import { extractBorderProgress, resolveEquippedAvatarBorder } from '@/lib/avatarBorders';
import AvatarWithBorder from './AvatarWithBorder';
import { StreakNavPill } from './DailyStreakWidget';
import { useAppMode } from '../app/AppModeContext';
import { useQuizSession } from './quizOnboarding';
import BeginnerTutorialModal from './BeginnerTutorialModal';
import { openBeginnerTutorial } from './tutorialBus';
import { isGoogleQuizUser } from '@/lib/quizAuth';
import {
  clearAdminKickNotice,
  readAdminKickNotice,
  subscribeUserAdminEnforcement,
  syncUserPresenceToFirestore,
} from '@/lib/userActivityTracker';
import { QuizTabIcon } from '@/components/Ico';
import { SharedActiveBg } from '../MotionPrimitives';
import '../../styles/quizGlass.css';
import '../../styles/quizShell.css';

const CommandPalette = lazy(() => import('./CommandPalette'));

const isTyping = (el) => !!el && (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName));

function BrandMark() {
  return (
    <span className="qz-top-badge" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path
          d="M5 13.5h3.4l2.1-5.5 3.1 8 2-4.5H19"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function TopBar({ variant, active, onSearch, pathname, search }) {
  const user = useQuizAuth();
  const [, setProfileTick] = useState(0);
  const currentRoute = `${pathname}${search}`;
  const [menuRoute, setMenuRoute] = useState(null);
  const menuOpen = menuRoute === currentRoute;
  const menuRef = useRef(null);

  useEffect(() => {
    const onUpdate = () => setProfileTick((n) => n + 1);
    window.addEventListener(QUIZ_PROFILE_EVENT, onUpdate);
    window.addEventListener(STREAK_EVENT, onUpdate);
    return () => {
      window.removeEventListener(QUIZ_PROFILE_EVENT, onUpdate);
      window.removeEventListener(STREAK_EVENT, onUpdate);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onDocDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuRoute(null);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuRoute(null);
    };
    document.addEventListener('mousedown', onDocDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const isSignedIn = isGoogleQuizUser(user);
  const isAdmin = isSignedIn && user.email === ADMIN_EMAIL;
  const loginHref = buildLoginUrl({ next: `${pathname}${search}`, from: 'quiziz' });
  const profile = isSignedIn ? readQuizProfile(user) : null;
  const streak = isSignedIn ? readDailyStreak(user) : null;
  const borderProgress = streak ? extractBorderProgress(streak) : { maxStreak: 0, reachedDec18: false };
  const equippedBorder = isSignedIn
    ? resolveEquippedAvatarBorder(profile?.avatarBorder, {
        maxStreak: borderProgress.maxStreak,
        reachedDec18: borderProgress.reachedDec18,
        isAdmin,
      })
    : 'none';
  const firstName = isSignedIn
    ? (profile?.displayName || user.displayName || user.email || 'Profil').split(/\s|@/)[0].slice(0, 12)
    : '';
  const isProfilActive = pathname === PATHS.profil;
  const isRiwayatActive = pathname === PATHS.riwayat;
  const isStandalone =
    typeof window !== 'undefined' &&
    (window.matchMedia?.('(display-mode: standalone)').matches || window.navigator?.standalone === true);

  return (
    <header className="qz-top">
      <div className="qz-top-inner">
        <Link to={PATHS.beranda} className="qz-top-logo" aria-label="Quiziz, ke beranda">
          <BrandMark />
          <span className="qz-top-wordmark">
            <span className="qz-top-brand-prefix">SynnnW</span>
            <span className="qz-top-slash" aria-hidden="true">/</span>
            <span className="qz-top-subbrand">Quiziz</span>
          </span>
        </Link>

        {variant === 'full' && (
          <nav className="qz-top-nav" aria-label="Navigasi Quiziz">
            {NAV_ITEMS.map((n) => {
              const isActive = active === n.id;
              return (
                <Link key={n.id} to={n.to} className="qz-top-link" aria-current={isActive ? 'page' : undefined}>
                  {isActive && (
                    <SharedActiveBg
                      layoutId="qz-top-active"
                      className="mp-shared-bg qz-top-active-bg"
                    />
                  )}
                  <span>{n.label}</span>
                </Link>
              );
            })}
          </nav>
        )}

        <div className="qz-top-actions">
          {variant === 'full' && (
            <button
              type="button"
              className="qz-top-search"
              onClick={onSearch}
              aria-label="Cari di Quiziz"
              aria-keyshortcuts="Control+K Meta+K"
            >
              <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
              <span className="qz-top-search-text">Cari materi atau soal…</span>
              <kbd className="qz-top-kbd" aria-hidden="true">{shortcutLabel()}</kbd>
            </button>
          )}

          {variant === 'full' && <StreakNavPill user={user} />}

          <div className="qz-top-menu-wrap" ref={menuRef}>
            {isSignedIn ? (
              <button
                type="button"
                data-tour="auth"
                className={`qz-top-userbtn${isProfilActive || menuOpen ? ' is-active' : ''}`}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                aria-label="Menu akun dan pintasan Quiziz"
                onClick={() => setMenuRoute((r) => (r === currentRoute ? null : currentRoute))}
              >
                <span className="qz-top-profile-av">
                  <AvatarWithBorder
                    photoURL={user.photoURL}
                    name={profile?.displayName || firstName}
                    borderId={equippedBorder}
                    size="xs"
                  />
                </span>
                <span className="qz-top-profile-name">{firstName}</span>
                <i
                  className={`fa-solid fa-chevron-down qz-top-caret${menuOpen ? ' is-open' : ''}`}
                  aria-hidden="true"
                />
              </button>
            ) : (
              <div className="qz-top-guest-group">
                <Link
                  to={loginHref}
                  data-tour="auth"
                  className="qz-top-login"
                  aria-label="Masuk ke akun SynnnW"
                  title="Masuk dengan akun utama SynnnW"
                >
                  <span>Masuk</span>
                </Link>
                <button
                  type="button"
                  className={`qz-top-iconbtn${menuOpen ? ' is-active' : ''}`}
                  aria-expanded={menuOpen}
                  aria-haspopup="menu"
                  aria-label="Menu lainnya"
                  title="Pintasan & Pengaturan"
                  onClick={() => setMenuRoute((r) => (r === currentRoute ? null : currentRoute))}
                >
                  <i className="fa-solid fa-ellipsis" aria-hidden="true" />
                </button>
              </div>
            )}

            {menuOpen && (
              <div className="qz-top-menu" role="menu" aria-label="Menu akun dan pintasan">
                {isSignedIn && (
                  <div className="qz-top-menu-head">
                    <strong>{profile?.displayName || firstName}</strong>
                    <span>{user.email}</span>
                  </div>
                )}

                {isSignedIn && (
                  <Link
                    to={PATHS.profil}
                    role="menuitem"
                    className={`qz-top-menuitem${isProfilActive ? ' is-current' : ''}`}
                    onClick={() => setMenuRoute(null)}
                  >
                    <i className="fa-regular fa-user" aria-hidden="true" />
                    <span>Profil &amp; Border Avatar</span>
                  </Link>
                )}

                {variant === 'full' && (
                  <Link
                    to={PATHS.riwayat}
                    role="menuitem"
                    className={`qz-top-menuitem${isRiwayatActive ? ' is-current' : ''}`}
                    onClick={() => setMenuRoute(null)}
                  >
                    <i className="fa-solid fa-clock-rotate-left" aria-hidden="true" />
                    <span>Riwayat &amp; Refleksi Latsol</span>
                  </Link>
                )}

                {variant === 'full' && (
                  <button
                    type="button"
                    role="menuitem"
                    className="qz-top-menuitem"
                    onClick={() => {
                      setMenuRoute(null);
                      openBeginnerTutorial(0);
                    }}
                  >
                    <i className="fa-regular fa-circle-question" aria-hidden="true" />
                    <span>Tutorial &amp; Cara Pakai</span>
                  </button>
                )}

                {isAdmin && (
                  <Link
                    to="/admin-dashboard"
                    role="menuitem"
                    className="qz-top-menuitem"
                    onClick={() => setMenuRoute(null)}
                  >
                    <i className="fa-solid fa-shield-halved" aria-hidden="true" />
                    <span>Panel Admin</span>
                  </Link>
                )}

                <div className="qz-top-menu-sep" role="separator" />

                <Link
                  to={isStandalone ? '/app' : '/'}
                  role="menuitem"
                  className="qz-top-menuitem"
                  onClick={() => setMenuRoute(null)}
                >
                  <i className={isStandalone ? 'fa-solid fa-table-cells-large' : 'fa-solid fa-arrow-up-right-from-square'} aria-hidden="true" />
                  <span>{isStandalone ? 'Kembali ke SynnnW App' : 'Ke Website Utama'}</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

function TabBar({ active }) {
  return (
    <nav className="qz-tabbar" aria-label="Navigasi bawah Quiziz">
      {NAV_ITEMS.map((n) => {
        const isActive = active === n.id;
        return (
          <Link key={n.id} to={n.to} className="qz-tab" aria-current={isActive ? 'page' : undefined}>
            <span className="qz-tab-ico">
              {isActive && (
                <SharedActiveBg
                  layoutId="qz-tab-active"
                  className="mp-shared-bg qz-tab-active-bg"
                />
              )}
              <span style={{ position: 'relative', zIndex: 1, display: 'inline-flex' }}>
                <QuizTabIcon id={n.id} size={19} />
              </span>
            </span>
            <span>{n.shortLabel || n.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

class PageBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { console.error('[Quiziz] halaman gagal dirender', error, info?.componentStack); }
  render() {
    if (this.state.error) return <ErrorState onRetry={() => this.setState({ error: null })} />;
    return this.props.children;
  }
}

export default function QuizShell({ children, maxWidth = 1180, variant = 'full' }) {
  const { pathname, search } = useLocation();
  const { inAppShell } = useAppMode();
  const { user: sessionUser } = useQuizSession();
  const [searchOpen, setSearchOpen] = useState(false);
  const [kickNotice, setKickNotice] = useState(() => readAdminKickNotice());
  const full = variant === 'full';
  const active = full ? activeNav(pathname, search) : null;

  // Sinkronkan kehadiran user ke `users/{uid}` dan pantau perintah Kick/Ban dari Admin
  useEffect(() => {
    if (!isGoogleQuizUser(sessionUser)) return undefined;
    syncUserPresenceToFirestore(sessionUser, pathname);
    const unsub = subscribeUserAdminEnforcement(sessionUser, (notice) => {
      setKickNotice(notice);
    });
    return () => unsub();
  }, [sessionUser, pathname]);

  useEffect(() => {
    if (!full) return undefined;
    const open = () => setSearchOpen(true);
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        setSearchOpen((o) => !o);
      } else if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !isTyping(e.target)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener(SEARCH_EVENT, open);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener(SEARCH_EVENT, open);
      window.removeEventListener('keydown', onKey);
    };
  }, [full]);

  return (
    <div className="qz-app" data-area="quiziz" data-variant={variant}>
      {!inAppShell && <div className="qz-ambient" aria-hidden="true" />}
      {!inAppShell && (
        <TopBar
          variant={variant}
          active={active}
          onSearch={() => setSearchOpen(true)}
          pathname={pathname}
          search={search}
        />
      )}
      <div className="qz-shell-main">
        <div className="qz-shell-inner" style={{ maxWidth }}>
          {kickNotice && (
            <div
              role="alert"
              style={{
                marginBottom: 14,
                padding: '12px 16px',
                borderRadius: 12,
                background: 'rgba(239, 68, 68, 0.14)',
                border: '1px solid rgba(239, 68, 68, 0.45)',
                color: '#fecaca',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                flexWrap: 'wrap',
              }}
            >
              <div style={{ fontSize: '.84rem', lineHeight: 1.45 }}>
                <strong style={{ color: '#f87171', display: 'block' }}>
                  <i className="fa-solid fa-ban" aria-hidden="true" style={{ marginRight: 6 }} />
                  {kickNotice.mode === 'banned' ? 'Akses Akun Diblokir oleh Admin' : 'Sesi Dikeluarkan oleh Admin'}
                </strong>
                <span>{kickNotice.reason}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  clearAdminKickNotice();
                  setKickNotice(null);
                }}
                style={{
                  background: 'rgba(239, 68, 68, 0.22)',
                  border: '1px solid rgba(239, 68, 68, 0.45)',
                  color: '#fff',
                  borderRadius: 8,
                  padding: '6px 12px',
                  fontSize: '.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Mengerti
              </button>
            </div>
          )}
          <PageBoundary>{children}</PageBoundary>
        </div>
      </div>
      {full && !inAppShell && <TabBar active={active} />}
      {full && searchOpen && (
        <Suspense fallback={null}>
          <CommandPalette onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
      {!inAppShell && (
        <BeginnerTutorialModal autoOpen={false} />
      )}
    </div>
  );
}
