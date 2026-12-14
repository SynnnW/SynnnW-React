// MfShell: TopBar + BottomNav (login) + Footer + ScrollManager. Navigasi internal pakai <Link>.
import { useEffect, useRef, useState, useContext } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate, useNavigationType, useSearchParams } from 'react-router-dom';
import { MfAuthContext } from '@/lib/menfess/useMfAuth';
import { supabase } from '@/supabaseClient';
import { Icon, Logo, Button, IconButton } from './index';
import { ConfirmDialog } from './Sheet';
import { useMfToast } from './Toast';
import { getSeenStatuses } from '../utils';
import { cacheGet } from '@/lib/menfess/cache';
import { buildLoginUrl } from '@/lib/authRedirect';
import { useAppMode } from '@/components/app/AppModeContext';
import { getUnifiedUserIdentity } from '@/lib/quizProfile';
import { AnimatePresence, motion } from 'framer-motion';
import { SharedActiveBg } from '@/components/MotionPrimitives';
import { EASE_OUT, DUR } from '@/lib/motion';

export const IG = 'https://www.instagram.com/secretmenfess.26/';

/** Tombol Kembali: history internal bila ada, kalau tidak ke induk logis. */
export function useGoBack(fallback = '/26menfess') {
  const nav = useNavigate();
  const loc = useLocation();
  return () => {
    const from = loc.state?.from;
    if (from && typeof from === 'string' && from.startsWith('/26menfess')) { nav(from); return; }
    if (loc.key !== 'default') nav(-1); else nav(fallback);
  };
}

export function PageHeader({ title, fallback = '/26menfess', children }) {
  const back = useGoBack(fallback);
  return (
    <div className="mf-pageheader">
      <IconButton icon="back" label="Kembali" onClick={back} variant="secondary" />
      <h1 className="mf-grow">{title}</h1>
      {children}
    </div>
  );
}

/** Scroll ke atas saat ganti route/tab; restore posisi hanya saat Back/Forward (POP). */
function ScrollManager() {
  const loc = useLocation();
  const navType = useNavigationType();
  const saved = useRef(new Map());
  const prev = useRef(null);
  useEffect(() => {
    if (prev.current) saved.current.set(prev.current, window.scrollY);
    const k = loc.pathname + loc.search;
    const y = navType === 'POP' ? saved.current.get(k) : 0;
    const target = Number.isFinite(y) ? y : 0;
    window.scrollTo({ top: target, left: 0, behavior: 'instant' });
    if (target === 0 && window.__lenis && typeof window.__lenis.scrollTo === 'function') {
      try {
        window.__lenis.scrollTo(0, { immediate: true });
      } catch {
        // abaikan bila lenis tidak aktif
      }
    }
    prev.current = k;
  }, [loc.pathname, loc.search, loc.key, navType]);
  return null;
}

function UserMenu({ onLogout, base }) {
  const { user, isAdmin, isAnon } = useContext(MfAuthContext);
  const { inAppShell } = useAppMode();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const loc = useLocation();
  useEffect(() => { setOpen(false); }, [loc.pathname, loc.search]);
  useEffect(() => {
    if (!open) return undefined;
    const d = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const k = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', d); document.addEventListener('keydown', k);
    return () => { document.removeEventListener('mousedown', d); document.removeEventListener('keydown', k); };
  }, [open]);
  const identity = isAnon ? null : getUnifiedUserIdentity(user);
  const initial = isAnon ? 'A' : (identity?.initial || (user?.email?.[0] || 'U').toUpperCase());
  const avatarPhoto = isAnon ? '' : identity?.photoURL;
  return (
    <div className="mf-menu-wrap" ref={ref}>
      <button type="button" className="mf-avatar" aria-label="Menu akun" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        {avatarPhoto ? (
          <img src={avatarPhoto} alt={identity?.displayName || 'Profil'} referrerPolicy="no-referrer" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
        ) : initial}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            key="mf-user-menu"
            className="mf-menu"
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: DUR.fast, ease: EASE_OUT }}
            style={{ transformOrigin: 'top right' }}
          >
            {!isAnon && identity?.displayName && (
              <div style={{ padding: '6px 12px 8px', fontSize: '.78rem', fontWeight: 700, opacity: 0.78, borderBottom: '1px solid rgba(0,0,0,.08)' }}>
                {identity.displayName}
              </div>
            )}
            <Link to={`${base}/app?tab=riwayat`} role="menuitem"><Icon name="history" /> Riwayatku</Link>
            <Link to={`${base}/app?tab=akun`} role="menuitem"><Icon name="user" /> Akun &amp; pengaturan</Link>
            {isAdmin && <Link to={`${base}/admin`} role="menuitem"><Icon name="shield" /> Panel admin</Link>}
            {!inAppShell && (
              <>
                <hr />
                <a href="/" role="menuitem"><Icon name="external" /> Situs SynnnW</a>
              </>
            )}
            <hr />
            <button type="button" role="menuitem" onClick={onLogout}><Icon name="logout" /> Keluar</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Dialog keluar: peringatan keras untuk akun anonim. Dipakai TopBar, Akun, Admin. */
export function LogoutDialog({ open, onClose }) {
  const { isAnon } = useContext(MfAuthContext);
  const toast = useMfToast();
  const [busy, setBusy] = useState(false);
  const [linking, setLinking] = useState(false);
  const nav = useNavigate();

  async function doLogout() {
    setBusy(true);
    try { await supabase.auth.signOut(); onClose(); nav('/26menfess', { replace: true }); }
    catch { toast.show('Gagal keluar. Coba lagi.', 'error'); }
    setBusy(false);
  }
  async function linkGoogle() {
    setLinking(true);
    try {
      const { error } = await supabase.auth.linkIdentity({ provider: 'google', options: { redirectTo: `${window.location.origin}/26menfess/app?tab=akun` } });
      if (error) throw error;
    } catch (e) { toast.show(e.message?.includes('manual') ? 'Fitur hubungkan Google belum diaktifkan admin.' : 'Gagal menghubungkan Google.', 'error'); setLinking(false); }
  }
  return (
    <ConfirmDialog open={open} title="Keluar dari 26Menfess?" danger confirmLabel={isAnon ? 'Tetap keluar' : 'Keluar'} cancelLabel="Batal"
      loading={busy} onConfirm={doLogout} onCancel={onClose}
      extra={isAnon && <Button variant="primary" icon="lock" loading={linking} onClick={linkGoogle} block>Hubungkan Google dulu</Button>}>
      {isAnon
        ? <div className="mf-callout bad"><Icon name="alert" /><div>Kamu masuk <b>anonim</b>. Kalau keluar, riwayat menfess ini <b>tidak bisa dibuka lagi</b>.</div></div>
        : <p>Kamu bisa masuk lagi kapan saja dengan akun Google yang sama.</p>}
    </ConfirmDialog>
  );
}

function TopBar({ onLogout, base }) {
  const { user, ready } = useContext(MfAuthContext);
  const loc = useLocation();
  const onApp = loc.pathname.startsWith(`${base}/app`);
  return (
    <header className="mf-topbar">
      <div className="mf-topbar-inner">
        <Logo to={base} />
        <nav className="mf-nav-links" aria-label="Navigasi utama">
          {[
            { to: base, label: 'Beranda', end: true },
            { to: `${base}/feed`, label: 'Feed', end: false },
            { to: `${base}/aturan`, label: 'Aturan', end: false },
          ].map((navItem) => (
            <NavLink key={navItem.to} end={navItem.end} to={navItem.to} className="mf-nav-link">
              {({ isActive }) => (
                <>
                  {isActive && (
                    <SharedActiveBg
                      layoutId="mf-nav-active"
                      className="mp-shared-bg"
                      style={{ borderRadius: 'var(--mf-r-pill)', background: 'var(--mf-soft)' }}
                    />
                  )}
                  <span>{navItem.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="mf-grow" />
        {ready && !user && (
          <Button to={buildLoginUrl({ next: `${base}/app?tab=kirim`, from: 'menfess' })} size="sm">Masuk</Button>
        )}
        {ready && user && !onApp && <Button to={`${base}/app?tab=kirim`} size="sm" icon="send"><span className="mf-hide-xs">Tulis menfess</span></Button>}
        {ready && user && <UserMenu onLogout={onLogout} base={base} />}
      </div>
    </header>
  );
}

function BottomNav({ base }) {
  const [params] = useSearchParams();
  const tab = params.get('tab') || 'kirim';
  const loc = useLocation();
  const [unseen, setUnseen] = useState(0);
  useEffect(() => {
    const h = cacheGet('history') || [];
    const seen = getSeenStatuses();
    setUnseen(h.filter(p => seen[p.id] && seen[p.id] !== p.status).length);
  }, [loc.pathname, loc.search]);
  const items = [
    { to: `${base}/app?tab=kirim`, icon: 'send', label: 'Kirim', on: loc.pathname === `${base}/app` && tab === 'kirim' },
    { to: `${base}/app?tab=riwayat`, icon: 'history', label: 'Riwayat', on: loc.pathname === `${base}/app` && tab === 'riwayat', badge: unseen },
    { to: `${base}/feed`, icon: 'feed', label: 'Feed', on: loc.pathname === `${base}/feed` },
    { to: `${base}/app?tab=akun`, icon: 'user', label: 'Akun', on: loc.pathname === `${base}/app` && tab === 'akun' },
  ];
  return (
    <nav className="mf-bottomnav" aria-label="Navigasi bawah">
      {items.map(i => (
        <Link key={i.label} to={i.to} replace={i.on} aria-current={i.on ? 'page' : undefined}>
          <span className="mf-bn-ic">
            {i.on && (
              <SharedActiveBg
                layoutId="mf-bn-active"
                className="mp-shared-bg"
                style={{ borderRadius: 14, background: 'var(--mf-soft)' }}
              />
            )}
            <Icon name={i.icon} size={22} />
            {i.badge > 0 && <span className="mf-count mf-bn-badge">{i.badge}</span>}
          </span>
          {i.label}
        </Link>
      ))}
    </nav>
  );
}

export function Footer({ padBottom, base = '/26menfess' }) {
  const { inAppShell } = useAppMode();
  return (
    <footer className={`mf-footer${padBottom ? ' pad-bn' : ''}`}>
      <div className="mf-footer-inner">
        <span>Dibuat oleh <a href="/">SynnnW</a></span>
        <span className="mf-row-wrap">
          <a href={IG} target="_blank" rel="noopener noreferrer">@secretmenfess.26</a>
          <Link to={`${base}/aturan`}>Aturan</Link>
          <Link to={`${base}/feed`}>Feed</Link>
          {!inAppShell && <a href="/">← Situs SynnnW</a>}
        </span>
      </div>
    </footer>
  );
}

export default function MfShell() {
  const { user, ready } = useContext(MfAuthContext);
  const { inAppShell } = useAppMode();
  const base = inAppShell ? '/app/menfess' : '/26menfess';
  const loc = useLocation();
  const [logout, setLogout] = useState(false);
  const showBottom = ready && !!user && (loc.pathname.startsWith(`${base}/app`) || loc.pathname === `${base}/feed`);
  const isAdminRoute = loc.pathname.startsWith(`${base}/admin`);
  return (
    <div className="mf mf-shell">
      <a className="mf-sr" href="#mf-main">Lewati ke konten</a>
      <ScrollManager />
      <TopBar onLogout={() => setLogout(true)} base={base} />
      {showBottom && inAppShell && <BottomNav base={base} />}
      <div id="mf-main" tabIndex={-1} className={`mf-main${showBottom && !inAppShell ? ' has-bottom-nav' : ''}`} style={isAdminRoute ? { maxWidth: 1240 } : undefined}>
        <Outlet context={{ openLogout: () => setLogout(true) }} />
      </div>
      <Footer padBottom={showBottom && !inAppShell} base={base} />
      {showBottom && !inAppShell && <BottomNav base={base} />}
      <LogoutDialog open={logout} onClose={() => setLogout(false)} />
    </div>
  );
}
