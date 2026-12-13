// src/components/app/SynnnwAppShell.jsx
// Shell tunggal SynnnW Studio Android App (/app/*):
//   - Splash screen Pico 3D sekali per sesi buka aplikasi (bisa diputar ulang dari sidebar)
//   - Desktop (>=1024px): Sidebar kiri permanen (Akun/Login, Dashboard, Quiziz, 26Menfess, Anatomy 3D, Install App)
//   - Mobile/Android (<1024px): Top App Bar (54px) + Slide-Over Sidebar Drawer + Bottom Tab Bar (60px)
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { signOut } from '@/lib/authCompat';
import { buildLoginUrl } from '@/lib/authRedirect';
import { readQuizProfile, QUIZ_PROFILE_EVENT } from '@/lib/quizProfile';
import { StreakNavPill } from '../quiz/DailyStreakWidget';
import { AppModeContext } from './AppModeContext';
import { triggerGlobalSplashReplay } from './AppSplashScreen';
import { SharedActiveBg } from '../MotionPrimitives';
import PWAInstallButton from './PWAInstallButton';
import OfflineIndicator from './OfflineIndicator';
import BeginnerTutorialModal from '../quiz/BeginnerTutorialModal';
import { openBeginnerTutorial } from '../quiz/tutorialBus';
import {
  TabIconBeranda,
  TabIconMala,
  TabIconUts,
  TabIconUas,
  TabIconAi,
} from '@/components/Ico';
import '../../styles/synnnwApp.css';

const ADMIN_EMAIL = 'aldokraksaan@gmail.com';

function getPageTitle(pathname, search = '') {
  if (pathname.startsWith('/app/quiziz/uts')) return 'UTS';
  if (pathname.startsWith('/app/quiziz/uas')) return 'UAS';
  if (pathname.startsWith('/app/quiziz/ai')) return 'AI';
  if (pathname.startsWith('/app/quiziz')) {
    const view = new URLSearchParams(search).get('view');
    return view ? 'MALA' : 'Quiziz';
  }
  if (pathname.startsWith('/app/menfess')) return '26Menfess';
  if (pathname.startsWith('/app/anatomy')) return 'Anatomy 3D';
  return 'Beranda';
}

function getActiveBottomTab(pathname, search = '') {
  if (pathname.startsWith('/app/quiziz/uts')) return 'uts';
  if (pathname.startsWith('/app/quiziz/uas')) return 'uas';
  if (pathname.startsWith('/app/quiziz/ai')) return 'ai';
  if (pathname.startsWith('/app/quiziz')) {
    const view = new URLSearchParams(search).get('view');
    return view ? 'mala' : 'beranda';
  }
  return 'beranda';
}

export default function SynnnwAppShell({ user }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { pathname, search } = location;

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [, setProfileTick] = useState(0);

  useEffect(() => {
    document.documentElement.classList.add('sw-app-active');
    return () => document.documentElement.classList.remove('sw-app-active');
  }, []);

  useEffect(() => {
    const onProfile = () => setProfileTick((n) => n + 1);
    window.addEventListener(QUIZ_PROFILE_EVENT, onProfile);
    return () => window.removeEventListener(QUIZ_PROFILE_EVENT, onProfile);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setDrawerOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const replaySplash = useCallback(() => {
    setDrawerOpen(false);
    triggerGlobalSplashReplay();
  }, []);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const isSignedIn = Boolean(user && !user.isAnonymous);
  const isAdmin = isSignedIn && user.email === ADMIN_EMAIL;
  const profile = isSignedIn ? readQuizProfile(user) : null;
  const displayName = isSignedIn
    ? (profile?.displayName || user.displayName || user.email?.split('@')[0] || 'Pengguna')
    : 'Mode Tamu';
  const roleLabel = isAdmin ? 'Admin Studio' : isSignedIn ? 'Client · Mahasiswa' : 'Belum masuk akun';
  const initials = displayName.slice(0, 2).toUpperCase();
  const loginHref = buildLoginUrl({ next: `${pathname}${search}`, from: 'app' });

  const handleLogout = async () => {
    setDrawerOpen(false);
    await signOut();
    navigate('/app', { replace: true });
  };

  const activeBottomTab = getActiveBottomTab(pathname, search);
  const pageTitle = getPageTitle(pathname, search);

  const ctxValue = useMemo(() => ({
    inAppShell: true,
    openDrawer,
    replaySplash,
  }), [openDrawer, replaySplash]);

  const sidebarContent = (
    <div className="sw-sidebar-inner">
      <div className="sw-sidebar-head">
        <Link to="/app" className="sw-brand" onClick={closeDrawer}>
          <span className="sw-brand-mark" aria-hidden="true">
            <i className="fa-solid fa-seedling" />
          </span>
          <span className="sw-brand-text">
            Synnn<span>W</span> Studio
          </span>
        </Link>
        <button
          type="button"
          className="sw-icon-btn sw-drawer-close"
          onClick={closeDrawer}
          aria-label="Tutup menu sidebar"
        >
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>
      </div>

      {/* Kartu Akun / Login Fleksibel */}
      <div className="sw-account-box">
        <div className="sw-account-row">
          <div className="sw-avatar" aria-hidden="true">
            {isSignedIn && user.photoURL ? (
              <img src={user.photoURL} alt={displayName} referrerPolicy="no-referrer" />
            ) : (
              <span>{isSignedIn ? initials : <i className="fa-solid fa-user" />}</span>
            )}
          </div>
          <div className="sw-account-meta">
            <strong className="sw-account-name">{displayName}</strong>
            <span className="sw-account-role">{roleLabel}</span>
          </div>
        </div>
        {isSignedIn ? (
          <div className="sw-account-actions">
            <Link to="/quiziz/profil" className="sw-ghost-btn" onClick={closeDrawer}>
              <i className="fa-solid fa-user-pen" aria-hidden="true" /> Profil
            </Link>
            <button type="button" className="sw-ghost-btn sw-ghost-btn--danger" onClick={handleLogout}>
              <i className="fa-solid fa-right-from-bracket" aria-hidden="true" /> Keluar
            </button>
          </div>
        ) : (
          <Link to={loginHref} className="sw-primary-btn sw-primary-btn--sm" onClick={closeDrawer}>
            <i className="fa-solid fa-right-to-bracket" aria-hidden="true" /> Masuk Akun
          </Link>
        )}
      </div>

      {/* Navigasi Utama Workspace */}
      <nav className="sw-nav" aria-label="Menu utama SynnnW Studio">
        <span className="sw-nav-label">Workspace</span>
        <NavLink
          to="/app"
          end
          className={({ isActive }) => `sw-nav-item${isActive ? ' is-active' : ''}`}
          onClick={closeDrawer}
        >
          <i className="fa-solid fa-grid-2 fa-table-cells-large" aria-hidden="true" />
          <span>{isAdmin ? 'Dashboard Admin' : 'Dashboard'}</span>
        </NavLink>
        <NavLink
          to="/app/quiziz"
          className={({ isActive }) => `sw-nav-item${isActive ? ' is-active' : ''}`}
          onClick={closeDrawer}
        >
          <i className="fa-solid fa-graduation-cap" aria-hidden="true" />
          <span>Quiziz &amp; Materi</span>
        </NavLink>
        <NavLink
          to="/app/menfess"
          className={({ isActive }) => `sw-nav-item${isActive ? ' is-active' : ''}`}
          onClick={closeDrawer}
        >
          <i className="fa-solid fa-paper-plane" aria-hidden="true" />
          <span>26Menfess</span>
        </NavLink>

        <span className="sw-nav-label sw-nav-label--gap">Akses Cepat</span>
        <NavLink
          to="/app/quiziz/uas"
          className={({ isActive }) => `sw-nav-item${isActive ? ' is-active' : ''}`}
          onClick={closeDrawer}
        >
          <i className="fa-solid fa-calendar-check" aria-hidden="true" />
          <span>Pusat UAS</span>
        </NavLink>
        <NavLink
          to="/app/anatomy"
          className={({ isActive }) => `sw-nav-item${isActive ? ' is-active' : ''}`}
          onClick={closeDrawer}
        >
          <i className="fa-solid fa-cube" aria-hidden="true" />
          <span>Anatomy Structured</span>
        </NavLink>
        <button
          type="button"
          className="sw-nav-item"
          onClick={() => {
            closeDrawer();
            openBeginnerTutorial(0);
          }}
        >
          <i className="fa-solid fa-compass" aria-hidden="true" />
          <span>Tutorial Pemula</span>
        </button>
        <button type="button" className="sw-nav-item" onClick={replaySplash}>
          <i className="fa-solid fa-sparkles fa-wand-magic-sparkles" aria-hidden="true" />
          <span>Intro Pico 3D</span>
        </button>
      </nav>

      {/* Footer Sidebar: Install PWA, Tema, dan Link Web */}
      <div className="sw-sidebar-foot">
        <PWAInstallButton variant="sidebar" />
        <div className="sw-sidebar-foot-row">
          <a href="/" className="sw-web-exit" title="Buka halaman portfolio website utama">
            <i className="fa-solid fa-globe" aria-hidden="true" /> Web Utama
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <AppModeContext.Provider value={ctxValue}>
      <div className="sw-app" data-in-app-shell="true">
        {/* Sidebar Permanen Desktop (>= 1024px) */}
        <aside className="sw-sidebar" data-tour="app-sidebar" aria-label="Sidebar SynnnW Studio">
          {sidebarContent}
        </aside>

        {/* Slide-Over Drawer Mobile (< 1024px) */}
        <div
          className={`sw-drawer-backdrop${drawerOpen ? ' is-open' : ''}`}
          onClick={closeDrawer}
          aria-hidden={!drawerOpen}
        />
        <aside
          className={`sw-drawer${drawerOpen ? ' is-open' : ''}`}
          aria-label="Menu geser SynnnW Studio"
          aria-hidden={!drawerOpen}
        >
          {sidebarContent}
        </aside>

        {/* Kolom Kanan: Top App Bar (Mobile) + Main Content + Bottom Bar (Android/Mobile) */}
        <div className="sw-main-col">
          <header className="sw-topbar">
            <button
              type="button"
              className="sw-icon-btn"
              onClick={openDrawer}
              aria-label="Buka menu navigasi"
              aria-expanded={drawerOpen}
            >
              <i className="fa-solid fa-bars" aria-hidden="true" />
            </button>
            <div className="sw-topbar-title">{pageTitle}</div>
            <div className="sw-topbar-right">
              <StreakNavPill user={user} />
            </div>
          </header>

          <div className="sw-viewport">
            <Outlet />
          </div>

          <nav className="sw-bottombar" data-tour="app-bottombar" aria-label="Navigasi bawah SynnnW Studio">
            {[
              { id: 'beranda', to: '/app/quiziz', label: 'Beranda', icon: <TabIconBeranda size={20} /> },
              { id: 'mala', to: '/app/quiziz?view=mala', label: 'MALA', icon: <TabIconMala size={20} /> },
              { id: 'uts', to: '/app/quiziz/uts', label: 'UTS', icon: <TabIconUts size={20} /> },
              { id: 'uas', to: '/app/quiziz/uas', label: 'UAS', icon: <TabIconUas size={20} /> },
              { id: 'ai', to: '/app/quiziz/ai', label: 'AI', icon: <TabIconAi size={22} /> },
            ].map((tab) => {
              const active = activeBottomTab === tab.id;
              return (
                <Link
                  key={tab.id}
                  to={tab.to}
                  className={`sw-btab${active ? ' is-active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                >
                  <span className="sw-btab-ico" style={{ position: 'relative', background: 'transparent' }}>
                    {active && (
                      <SharedActiveBg
                        layoutId="sw-btab-active"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: 999,
                          background: 'var(--accent)',
                          zIndex: 0,
                        }}
                      />
                    )}
                    <span style={{ position: 'relative', zIndex: 1, display: 'inline-flex' }}>{tab.icon}</span>
                  </span>
                  <span>{tab.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <OfflineIndicator />
        <BeginnerTutorialModal autoOpen={!isSignedIn} />
      </div>
    </AppModeContext.Provider>
  );
}
