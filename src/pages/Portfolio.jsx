import Magnetic from '../components/Magnetic';
import Counter from '../components/Counter';
import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  motion,
  MotionConfig,
  AnimatePresence,
  animate,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
} from 'framer-motion';
import { SHOWCASE_FILM, SHOWCASE_DESIGN, SHOWCASE_COUNT } from '../data/showcase';
import {
  readLastVisitedPage,
  dismissResumeBanner,
  isResumeBannerDismissed,
  formatRelativeVisitedTime,
} from '../lib/lastVisitedPage';
import '../styles/home.css';

/* ─────────────────────────────────────────
   KONSTANTA
───────────────────────────────────────── */
const WA_NUMBER = '6281252790018';
const IG_URL = 'https://www.instagram.com/aldosynnn';
const GAP = 20;

const PORTFOLIO_NAV = [
  { to: '/portfolio', en: 'Overview', id: 'Ringkasan' },
  { to: '/works',     en: 'Works',    id: 'Karya' },
  { to: '/about',     en: 'About',    id: 'Tentang' },
  { to: '/journal',   en: 'Journal',  id: 'Jurnal' },
  { to: '/cv',        en: 'CV',       id: 'CV' },
  { to: '/contact',   en: 'Contact',  id: 'Kontak' },
];

const DOTS = [
  { id: 'sec-home',     label: 'Home' },
  { id: 'sec-work',     label: 'Project' },
  { id: 'sec-services', label: 'Services' },
  { id: 'sec-design',   label: 'Design & Web' },
  { id: 'sec-contact',  label: 'Contact' },
];

const TOOLS = [
  { ab: 'Re', name: 'React' },
  { ab: 'Sb', name: 'Supabase' },
  { ab: 'Dv', name: 'DaVinci Resolve' },
  { ab: 'Pr', name: 'Premiere Pro' },
  { ab: 'Ae', name: 'After Effects' },
  { ab: 'Ps', name: 'Photoshop' },
  { ab: 'Ai', name: 'Illustrator' },
  { ab: 'Af', name: 'Affinity Designer' },
];

const TRUSTED = [
  'Film Festival Cendana', 'Jawa Pos SMA Awards', 'PERBASI Jawa Timur', 'MEDSPIN UNAIR',
  'UNEJ FKEP', 'SMAN 1 Kraksaan', 'GENESIS', 'Parlemen Remaja',
];

const SERVICES = [
  {
    num: '01', titleKey: 'svc1t', fallTitle: 'Portfolio Website', descKey: 'svc1d',
    fallDescEN: 'Creating premium digital identities for creatives, professionals, and executives who need a sophisticated online presence that reflects their unique brand.',
    fallDescID: 'Menciptakan identitas digital premium untuk para kreatif, profesional, dan eksekutif yang membutuhkan kehadiran online canggih yang mencerminkan merek unik mereka.',
    tools: ['React', 'Supabase', 'HTML/CSS/JS'],
    en: ['Custom design, no template', 'Responsive on phone & desktop', 'Smooth, interactive motion', 'Backend & login when needed', 'Ready to deploy'],
    id: ['Desain custom, bukan template', 'Responsif di HP & desktop', 'Animasi halus & interaktif', 'Backend & login kalau perlu', 'Siap deploy'],
  },
  {
    num: '02', titleKey: 'svc2t', fallTitle: 'Wedding Website', descKey: 'svc2d',
    fallDescEN: 'Designing elegant and personal digital invitations — capturing the most precious moments in your life with unforgettable visual beauty.',
    fallDescID: 'Merancang undangan digital yang elegan dan personal — mengabadikan momen paling berharga dalam hidup Anda dengan keindahan visual yang tak terlupakan.',
    tools: ['React', 'Supabase'],
    en: ['Personal, story-driven layout', 'RSVP & guest wishes', 'Music, gallery & countdown', 'Share by link or WhatsApp'],
    id: ['Layout personal, bercerita', 'RSVP & ucapan tamu', 'Musik, galeri & countdown', 'Dibagikan lewat link / WhatsApp'],
  },
  {
    num: '03', titleKey: 'svc3t', fallTitle: 'Video Editing & Motion', descKey: 'svc3d',
    fallDescEN: 'Transforming raw footage into a powerful visual narrative — from short films, vlogs, to promotional content with professional motion graphic touches.',
    fallDescID: 'Mengolah footage mentah menjadi narasi visual yang kuat — dari film pendek, vlog, hingga konten promosi dengan sentuhan motion graphic profesional.',
    tools: ['DaVinci Resolve', 'Premiere Pro', 'After Effects', 'CapCut'],
    en: ['Rhythm, pacing & color', 'Motion graphics & titles', 'Short films, vlogs, promo', 'Orientation & event videos'],
    id: ['Ritme, tempo & warna', 'Motion graphic & judul', 'Film pendek, vlog, promosi', 'Video ospek & event'],
  },
  {
    num: '04', titleKey: 'svc4t', fallTitle: 'Illustration & Poster Design', descKey: 'svc4d',
    fallDescEN: 'Turning your ideas into visual works that speak — educational posters, thumbnails, and creative graphics for digital and print platforms.',
    fallDescID: 'Mewujudkan ide Anda menjadi karya visual yang berbicara — poster edukatif, thumbnail, dan grafis kreatif untuk platform digital maupun cetak.',
    tools: ['Illustrator', 'Photoshop', 'Affinity Designer', 'Canva'],
    en: ['Posters for school & competitions', 'YouTube thumbnails', 'Logos, lanyards & jerseys', 'Raw files + documentation for contests'],
    id: ['Poster tugas akhir & lomba', 'Thumbnail YouTube', 'Logo, lanyard & jersey', 'File mentah + dokumentasi buat syarat lomba'],
  },
  {
    num: '05', titleKey: 'svc5t', fallTitle: 'Videographer & Photographer', descKey: 'svc5d',
    fallDescEN: 'Capturing every important moment with artistic precision — from professional portrait photography to high-quality cinematic video production.',
    fallDescID: 'Mengabadikan setiap momen penting dengan presisi artistik — dari foto portrait profesional hingga produksi video sinematik berkualitas tinggi.',
    tools: ['Sony', 'Canon', 'Lumix', 'DJI'],
    en: ['Portrait sessions', 'Cinematic video production', 'Event coverage & live stream', 'Camera operator, any gimbal'],
    id: ['Sesi foto portrait', 'Produksi video sinematik', 'Liputan event & live stream', 'Operator kamera, gimbal apa pun'],
  },
];

/* Penghargaan asli dari data karya */
const AWARDS = [...SHOWCASE_FILM, ...SHOWCASE_DESIGN]
  .filter(w => w.award)
  .map(w => {
    const [head, ...rest] = w.award.split(' — ');
    return { ...w, head, sub: rest.join(' — ') };
  })
  .sort((a, b) => (b.head.includes('Juara 1') ? 1 : 0) - (a.head.includes('Juara 1') ? 1 : 0));

const PORTFOLIO_SUBNAV_CSS = `
  .pf-subnav {
    max-width: 1240px;
    margin: 0 auto;
    padding: 10px var(--gutter, 24px) 0;
  }
  .pf-subnav-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
    padding: 8px 12px;
    border: 1px solid var(--border);
    border-radius: var(--r-m, 14px);
    background: color-mix(in srgb, var(--bg2, var(--bg)) 78%, transparent);
  }
  .pf-subnav-label {
    font-family: var(--font-mono);
    font-size: .68rem;
    font-weight: 700;
    letter-spacing: .1em;
    text-transform: uppercase;
    color: var(--accent-text);
  }
  .pf-subnav-links {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }
  .pf-subnav-link {
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    min-height: 34px;
    padding: 0 12px;
    border-radius: 999px;
    border: 1px solid var(--border);
    font-family: var(--font-mono);
    font-size: .7rem;
    font-weight: 600;
    letter-spacing: .06em;
    text-transform: uppercase;
    text-decoration: none;
    white-space: nowrap;
    color: var(--text-dim);
    transition: background-color var(--dur-fast) ease, color var(--dur-fast) ease, border-color var(--dur-fast) ease;
  }
  .pf-subnav-link:hover {
    color: var(--text);
    border-color: var(--border2);
  }
  .pf-subnav-link.is-active {
    background: var(--accent);
    color: var(--on-accent);
    border-color: var(--accent);
  }
  @media (max-width: 680px) {
    .pf-subnav-bar {
      flex-direction: column;
      align-items: stretch;
      gap: 6px;
      padding: 8px 10px;
    }
    .pf-subnav-links {
      flex-wrap: nowrap;
      overflow-x: auto;
      scrollbar-width: none;
      -webkit-overflow-scrolling: touch;
      padding-bottom: 2px;
    }
    .pf-subnav-links::-webkit-scrollbar {
      display: none;
    }
  }
`;

/* ─────────────────────────────────────────
   IKON KECIL (inline, tanpa dependensi font)
───────────────────────────────────────── */
const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M3.5 10.5l7-7M4.5 3.5h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Chevron = ({ dir = 1 }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ transform: dir < 0 ? 'scaleX(-1)' : 'none' }}>
    <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Check = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M2.5 7.4l2.7 2.7 6-6.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ─────────────────────────────────────────
   REVEAL
───────────────────────────────────────── */
function Reveal({ children, className = '', delay = 0, y = 18 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────────────────
   CAROUSEL — drag, tombol, snap, keyboard
───────────────────────────────────────── */
function Carousel({ items, isID, onOpen, label }) {
  const viewRef = useRef(null);
  const trackRef = useRef(null);
  const dragged = useRef(false);
  const x = useMotionValue(0);
  const [limit, setLimit] = useState(0);
  const [pos, setPos] = useState({ start: true, end: true });
  const progress = useTransform(x, v => (limit ? Math.min(1, Math.max(0, -v / limit)) : 0));

  useEffect(() => {
    const measure = () => {
      const v = viewRef.current;
      const t = trackRef.current;
      if (!v || !t) return;
      const l = Math.max(0, t.scrollWidth - v.clientWidth);
      setLimit(l);
      if (x.get() < -l) x.set(-l);
      const cur = x.get();
      const start = cur >= -2;
      const end = l === 0 || cur <= -l + 2;
      setPos(prev => (prev.start === start && prev.end === end ? prev : { start, end }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(viewRef.current);
    ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [items, x]);

  useMotionValueEvent(x, 'change', v => {
    const start = v >= -2;
    const end = limit === 0 || v <= -limit + 2;
    setPos(prev => (prev.start === start && prev.end === end ? prev : { start, end }));
  });

  const cardW = () => {
    const c = trackRef.current?.firstElementChild;
    return (c ? c.getBoundingClientRect().width : 320) + GAP;
  };
  const snapTo = target => {
    const clamped = Math.max(-limit, Math.min(0, target));
    animate(x, clamped, { type: 'spring', stiffness: 240, damping: 34 });
  };
  const step = dir => snapTo(Math.round((x.get() - dir * cardW()) / cardW()) * cardW());

  return (
    <div className="hm-car">
      <div className="hm-car-ctrl">
        <button className="hm-round" onClick={() => step(-1)} disabled={pos.start} aria-label={isID ? 'Sebelumnya' : 'Previous'}>
          <Chevron dir={-1} />
        </button>
        <button className="hm-round" onClick={() => step(1)} disabled={pos.end} aria-label={isID ? 'Berikutnya' : 'Next'}>
          <Chevron />
        </button>
      </div>

      <div
        ref={viewRef}
        className="hm-car-view"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        onKeyDown={e => {
          if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
          if (e.key === 'ArrowLeft')  { e.preventDefault(); step(-1); }
        }}
      >
        <motion.div
          ref={trackRef}
          className="hm-car-track"
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -limit, right: 0 }}
          dragElastic={0.08}
          dragMomentum={false}
          onDragStart={() => { dragged.current = true; }}
          onDragEnd={(_, info) => {
            const w = cardW();
            const projected = x.get() + info.velocity.x * 0.22;
            snapTo(Math.round(projected / w) * w);
            setTimeout(() => { dragged.current = false; }, 60);
          }}
        >
          {items.map(w => (
            <a
              key={w.id}
              href={w.route}
              draggable={false}
              className="hm-card"
              onClick={e => {
                e.preventDefault();
                if (!dragged.current) onOpen(w.route);
              }}
            >
              <div className="hm-card-img">
                <img src={w.thumb} alt={isID ? w.titleID : w.titleEN} loading="lazy" draggable={false} />
                {w.award && <span className="hm-badge">{w.award.split(' — ')[0]}</span>}
                <span className="hm-card-go"><Arrow /></span>
              </div>
              <div className="hm-card-meta">
                <span className="hm-card-cat">{w.cat} · {w.year}</span>
                <h3 className="hm-card-title">{isID ? w.titleID : w.titleEN}</h3>
              </div>
            </a>
          ))}
        </motion.div>
      </div>

      <div className="hm-progress" aria-hidden="true">
        <motion.span style={{ scaleX: progress }} />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   SLIDER PENGHARGAAN
───────────────────────────────────────── */
function AwardSlider({ isID, onOpen }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const go = d => { setDir(d); setI(v => (v + d + AWARDS.length) % AWARDS.length); };
  const a = AWARDS[i];
  if (!a) return null;

  return (
    <div className="hm-award">
      <button className="hm-round hm-award-prev" onClick={() => go(-1)} aria-label={isID ? 'Sebelumnya' : 'Previous'}>
        <Chevron dir={-1} />
      </button>
      <button className="hm-round hm-award-next" onClick={() => go(1)} aria-label={isID ? 'Berikutnya' : 'Next'}>
        <Chevron />
      </button>

      <AnimatePresence mode="wait" custom={dir} initial={false}>
        <motion.div
          key={a.id}
          className="hm-award-slide"
          custom={dir}
          variants={{
            enter:  d => ({ x: d * 70, opacity: 0 }),
            center: { x: 0, opacity: 1 },
            exit:   d => ({ x: d * -70, opacity: 0 }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.25}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) go(1);
            else if (info.offset.x > 60) go(-1);
          }}
        >
          <p className="hm-award-head">{a.head}</p>
          <p className="hm-award-sub">{a.sub}</p>
          <p className="hm-award-desc">{isID ? a.descID : a.descEN}</p>
          <button className="hm-award-who" onClick={() => onOpen(a.route)}>
            <img src={a.thumb} alt="" draggable={false} />
            <span>
              <strong>{isID ? a.titleID : a.titleEN}</strong>
              <em>{a.cat} · {a.year}</em>
            </span>
            <Arrow />
          </button>
        </motion.div>
      </AnimatePresence>

      <div className="hm-award-dots">
        {AWARDS.map((w, n) => (
          <button
            key={w.id}
            className={n === i ? 'on' : ''}
            onClick={() => { setDir(n > i ? 1 : -1); setI(n); }}
            aria-label={`${n + 1} / ${AWARDS.length}`}
          />
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   PORTFOLIO — isi lengkap portofolio & karya SynnnW Studio
───────────────────────────────────────── */
export default function Portfolio({ t = {}, user = null }) {
  const navigate = useNavigate();
  const location = useLocation();
  const isID = t?.lang === 'id';
  const L = (en, id) => (isID ? id : en);
  const tr = (key, fallback) => (t && t[key] ? t[key] : fallback);
  const go = path => navigate(path);
  const wa = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    L('Hi Aldo, I would like to ask about a project.', 'Halo Aldo, aku mau tanya soal project.')
  )}`;

  const [activeDot, setActiveDot] = useState('sec-home');
  const [heroPhoto, setHeroPhoto] = useState('/assets/aistudio/WhatsApp_Image_2026-11-17_at_00.12.21_62f43a4e.jpeg');
  const [lastPage, setLastPage] = useState(() => readLastVisitedPage());
  const [resumeDismissed, setResumeDismissed] = useState(() => isResumeBannerDismissed());
  const isSignedIn = Boolean(user && !user.isAnonymous);
  const showResumeCard = !resumeDismissed && Boolean(lastPage || isSignedIn);

  useEffect(() => {
    const syncMemory = () => {
      setLastPage(readLastVisitedPage());
      setResumeDismissed(isResumeBannerDismissed());
    };
    window.addEventListener('focus', syncMemory);
    window.addEventListener('storage', syncMemory);
    return () => {
      window.removeEventListener('focus', syncMemory);
      window.removeEventListener('storage', syncMemory);
    };
  }, []);

  const handleDismissResume = () => {
    dismissResumeBanner();
    setResumeDismissed(true);
  };

  /* Foto profil bisa diganti admin (Supabase settings/hero) */
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [{ db }, { doc, getDoc }] = await Promise.all([
          import('@/supabaseClient'),
          import('@/lib/firestoreCompat'),
        ]);
        const snap = await getDoc(doc(db, 'settings', 'hero'));
        if (alive && snap.exists() && snap.data()?.photoUrl) setHeroPhoto(snap.data().photoUrl);
      } catch {
        /* pakai foto default */
      }
    })();
    return () => { alive = false; };
  }, []);

  /* Dot navigasi */
  useEffect(() => {
    const obs = DOTS.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const o = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveDot(id); },
        { threshold: 0.3 }
      );
      o.observe(el);
      return o;
    });
    return () => obs.forEach(o => o && o.disconnect());
  }, []);

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <MotionConfig reducedMotion="user">
      <style>{PORTFOLIO_SUBNAV_CSS}</style>
      <div className="hm">
        {/* ═══════════ NAVIGASI INTERNAL PORTOFOLIO ═══════════ */}
        <nav className="pf-subnav" aria-label={L('Portfolio navigation', 'Navigasi Portofolio')}>
          <div className="pf-subnav-bar">
            <span className="pf-subnav-label">
              {L('Portfolio · SynnnW Studio', 'Portofolio · SynnnW Studio')}
            </span>
            <div className="pf-subnav-links">
              {PORTFOLIO_NAV.map(item => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`pf-subnav-link${location.pathname === item.to ? ' is-active' : ''}`}
                >
                  {isID ? item.id : item.en}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <nav className="hm-dots" aria-label="Section navigation">
          {DOTS.map(({ id, label }) => (
            <button
              key={id}
              className={activeDot === id ? 'on' : ''}
              title={label}
              onClick={() => scrollTo(id)}
              aria-label={`Go to ${label}`}
            />
          ))}
        </nav>

        {/* ═══════════ 00 · INGATAN HALAMAN TERAKHIR ═══════════ */}
        {showResumeCard && (
          <section className="hm-resume" aria-label={L('Continue where you left off', 'Lanjutkan halaman terakhir')}>
            <div className="hm-resume-card">
              <div className="hm-resume-copy">
                <div className="hm-resume-head">
                  <div className="hm-resume-meta">
                    <span className="hm-resume-badge">
                      <i aria-hidden="true" />
                      {lastPage
                        ? (isID ? lastPage.badgeID : lastPage.badgeEN)
                        : L('SIGNED IN', 'SUDAH LOGIN')}
                    </span>
                    {lastPage?.updatedAt && (
                      <span className="hm-resume-time">
                        {formatRelativeVisitedTime(lastPage.updatedAt, isID)}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    className="hm-resume-close hm-resume-close--sm"
                    onClick={handleDismissResume}
                    aria-label={L('Close reminder card', 'Tutup kartu pengingat')}
                    title={L('Dismiss', 'Tutup')}
                  >
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>

                <h2 className="hm-resume-title">
                  {lastPage
                    ? L(
                        'Want to return to the page you last opened?',
                        'Mau kembali ke halaman yang terakhir dibuka?'
                      )
                    : L(
                        'Already signed in — jump straight to Quiziz?',
                        'Sudah login — mau langsung lanjut ke Quiziz?'
                      )}
                </h2>

                <p className="hm-resume-sub">
                  {lastPage ? (
                    <>
                      {L('Last opened on this device: ', 'Terakhir dibuka di perangkat ini: ')}
                      <strong>{isID ? lastPage.labelID : lastPage.labelEN}</strong>
                    </>
                  ) : (
                    L(
                      'Open Quiziz, study notes, or your account Dashboard in one tap.',
                      'Langsung buka Quiziz, materi belajar, atau Dashboard akun kamu dalam satu klik.'
                    )
                  )}
                </p>
              </div>

              <div className="hm-resume-actions">
                {lastPage ? (
                  <>
                    <button
                      type="button"
                      className="hm-btn hm-btn--solid"
                      onClick={() => go(lastPage.path)}
                    >
                      {L('Open Again', 'Buka Kembali')} <Arrow />
                    </button>
                    {lastPage.area !== 'quiziz' ? (
                      <button
                        type="button"
                        className="hm-btn hm-btn--ghost"
                        onClick={() => go('/quiziz')}
                      >
                        {L('Open Quiziz', 'Buka Quiziz')}
                      </button>
                    ) : isSignedIn ? (
                      <button
                        type="button"
                        className="hm-btn hm-btn--ghost"
                        onClick={() => go('/Dashboard')}
                      >
                        {L('Dashboard', 'Dashboard')}
                      </button>
                    ) : null}
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      className="hm-btn hm-btn--solid"
                      onClick={() => go('/quiziz')}
                    >
                      {L('Open Quiziz', 'Buka Quiziz')} <Arrow />
                    </button>
                    <button
                      type="button"
                      className="hm-btn hm-btn--ghost"
                      onClick={() => go('/Dashboard')}
                    >
                      {L('Dashboard', 'Dashboard')}
                    </button>
                  </>
                )}

                <button
                  type="button"
                  className="hm-resume-close hm-resume-close--lg"
                  onClick={handleDismissResume}
                  aria-label={L('Close reminder card', 'Tutup kartu pengingat')}
                  title={L('Dismiss', 'Tutup')}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* ═══════════ 01 · HERO ═══════════ */}
        <section id="sec-home" className="hm-hero">
          <div className="hm-hero-card crop">
            <span className="crop-b" aria-hidden="true" />
            <img className="hm-hero-bg" src="/assets/img/hero-event.webp" alt="" />
            <div className="hm-hero-grain" aria-hidden="true" />

            <div className="hm-hero-left">
              <span className="hm-eyebrow"><i /> SynnnW Studio</span>
              <h1 className="hm-h1">
                {isID ? (
                  <>
                    <span className="hm-line"><span>Web, video &amp; desain,</span></span>{' '}
                    <span className="hm-line"><span>dikerjain seolah</span></span>{' '}
                    <span className="hm-line"><span><em className="hm-swipe">punya sendiri.</em></span></span>
                  </>
                ) : (
                  <>
                    <span className="hm-line"><span>Web, video &amp; design,</span></span>{' '}
                    <span className="hm-line"><span>built like it’s</span></span>{' '}
                    <span className="hm-line"><span><em className="hm-swipe">our own.</em></span></span>
                  </>
                )}
              </h1>
              <span className="hm-hero-tags folio">WEB / VIDEO / {L('ILLUSTRATION', 'ILUSTRASI')} / {L('PHOTO', 'FOTO')} — {L('EAST JAVA', 'JAWA TIMUR')}, ID</span>
              <p className="hm-hero-p">
                {L(
                  'A creative studio from East Java, run by Aldo Leo Saputra. Websites, short films, posters and event coverage — from first brief to final file.',
                  'Studio kreatif dari Jawa Timur, dijalankan Aldo Leo Saputra. Website, film pendek, poster, sampai liputan event — dari brief pertama sampai file final.'
                )}
              </p>
              <div className="hm-hero-btns">
                <Magnetic><button className="hm-btn hm-btn--solid" onClick={() => go('/jasa-editing')}>
                  {L('Start a Project', 'Mulai Proyek')} <Arrow />
                </button></Magnetic>
                <button className="hm-btn hm-btn--ghost" onClick={() => scrollTo('sec-work')}>
                  {L('See the work', 'Lihat karya')}
                </button>
              </div>
              <span className="hm-hero-loc">Indonesia · {L('East Java', 'Jawa Timur')}</span>
            </div>

            <div className="hm-hero-right">
              <span className="hm-eyebrow hm-eyebrow--plain">
                {L('Need a partner for your project?', 'Butuh partner buat project-mu?')}
              </span>
              <p>
                {L(
                  'Tell us what you’re building — we’ll talk scope, timeline and price together.',
                  'Ceritakan ide yang lagi kamu bangun — kita bahas scope, waktu, dan harga bareng.'
                )}
              </p>
              <div className="hm-hero-stats">
                <div><b><Counter to={SHOWCASE_COUNT} /></b><span>{L('works in portfolio', 'karya di portofolio')}</span></div>
                <div><b><Counter to={4} /></b><span>{L('years active', 'tahun aktif')}</span></div>
              </div>
              <a className="hm-btn hm-btn--ghost" href={wa} target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-whatsapp" /> {L('Chat on WhatsApp', 'Chat via WhatsApp')}
              </a>
            </div>
          </div>
        </section>

        {/* ═══════════ 02 · TOOLS + INTRO ═══════════ */}
        <section className="hm-intro hm-wrap">
          <Reveal className="hm-tools">
            <p className="hm-kicker">{L('Tools we work with:', 'Tools yang dipakai:')}</p>
            <div className="hm-tools-grid">
              {TOOLS.map(tool => (
                <div key={tool.name} className="hm-tool" title={tool.name}>
                  <b>{tool.ab}</b>
                  <span>{tool.name}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="hm-about" delay={0.1}>
            <div className="hm-about-photo">
              <img src={heroPhoto} alt="Aldo Leo Saputra" draggable={false} />
              <div className="hm-about-barrier" onContextMenu={e => e.preventDefault()} />
            </div>
            <div className="hm-about-copy">
              <h2 className="hm-h2">
                {L('One studio, ', 'Satu studio, ')}
                <span className="hm-dim">{L('four crafts.', 'empat keahlian.')}</span>
              </h2>
              <p>
                {L(
                  'A multidisciplinary digital creator based in East Java. Not a generalist — a specialist in multiple crafts. Web, video, illustration, photography, all handled with the same level of obsession.',
                  'Kreator digital dari Jawa Timur yang nggak cuma bisa satu hal. Web, video, desain, foto — semua dikerjain serius, bukan setengah-setengah.'
                )}
              </p>
              <button className="hm-btn hm-btn--ghost" onClick={() => go('/about')}>
                {L('About me', 'Tentang saya')} <Arrow />
              </button>
            </div>
          </Reveal>
        </section>

        {/* ═══════════ 03 · PROJECT SHOWCASE ═══════════ */}
        <section id="sec-work" className="hm-sec hm-wrap">
          <Reveal className="hm-head">
            <div>
              <p className="hm-kicker">01 / {L('Film & Video', 'Film & Video')}</p>
              <h2 className="hm-h2">
                <span className="hm-dim">{L('Our ', '')}</span>
                {L('Project Showcase', 'Showcase Proyek')}
              </h2>
            </div>
            <p className="hm-head-note">
              {L('Short films, documentaries and event coverage. Drag, swipe or use the arrows.',
                 'Film pendek, dokumenter, dan liputan event. Geser, swipe, atau pakai tombol panah.')}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <Carousel items={SHOWCASE_FILM} isID={isID} onOpen={go} label={L('Project showcase', 'Showcase proyek')} />
          </Reveal>

          <Reveal className="hm-btn-row">
            <button className="hm-btn hm-btn--solid" onClick={() => go('/works')}>
              {L('View all works', 'Lihat semua karya')} <Arrow />
            </button>
            <a className="hm-btn hm-btn--ghost" href={wa} target="_blank" rel="noopener noreferrer">
              {L('Ask for a quote', 'Tanya harga')}
            </a>
          </Reveal>
        </section>

        {/* ═══════════ 04 · TRUSTED ═══════════ */}
        <section className="hm-trusted" aria-label={L('Worked on and featured at', 'Pernah dikerjakan dan tampil di')}>
          <p className="hm-kicker hm-center">
            {L('Worked on & featured at', 'Pernah dikerjakan & tampil di')}
          </p>
          <div className="hm-marquee">
            <div className="hm-marquee-track">
              {[...TRUSTED, ...TRUSTED].map((name, n) => (
                <span key={n} aria-hidden={n >= TRUSTED.length}>{name}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ 05 · SERVICES ═══════════ */}
        <section id="sec-services" className="hm-sec hm-wrap">
          <Reveal className="hm-head hm-head--center">
            <p className="hm-kicker">02 / {L('Capabilities', 'Layanan')}</p>
            <h2 className="hm-h2">
              {L('We provide the ', 'Layanan yang ')}
              <span className="hm-dim">{L('best services.', 'kami berikan.')}</span>
            </h2>
          </Reveal>

          <div className="hm-svc">
            {SERVICES.map((s, n) => (
              <Reveal key={s.num} className="hm-svc-row" delay={n * 0.04}>
                <div className="hm-svc-main">
                  <span className="hm-svc-num">{s.num}</span>
                  <h3>{tr(s.titleKey, s.fallTitle)}</h3>
                  <p>{isID ? tr(s.descKey + '_id', s.fallDescID) : tr(s.descKey, s.fallDescEN)}</p>
                  <div className="hm-chips">
                    {s.tools.map(x => <span key={x}>{x}</span>)}
                  </div>
                </div>
                <ul className="hm-svc-list">
                  {(isID ? s.id : s.en).map(item => (
                    <li key={item}><Check />{item}</li>
                  ))}
                </ul>
                <div className="hm-svc-cta">
                  <p>{L('Have a project in mind? Let’s talk!', 'Punya project? Yuk ngobrol!')}</p>
                  <button className="hm-btn hm-btn--ghost" onClick={() => go('/jasa-editing')}>
                    {L('Editing service info', 'Info Jasa Editing')}
                  </button>
                  <a className="hm-btn hm-btn--ghost" href={wa} target="_blank" rel="noopener noreferrer">
                    {L('Request a quote', 'Minta penawaran')}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ═══════════ 06 · DESIGN & WEB SHOWCASE ═══════════ */}
        <section id="sec-design" className="hm-sec hm-wrap">
          <Reveal className="hm-head">
            <div>
              <p className="hm-kicker">03 / {L('Design & Web', 'Desain & Web')}</p>
              <h2 className="hm-h2">
                {L('Design & Web', 'Showcase Desain')}
                <span className="hm-dim"> {L('Showcase', '& Web')}</span>
              </h2>
            </div>
            <p className="hm-head-note">
              {L('Posters, lanyards and websites — drag to explore.',
                 'Poster, lanyard, dan website — geser buat lihat semuanya.')}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <Carousel items={SHOWCASE_DESIGN} isID={isID} onOpen={go} label={L('Design and web showcase', 'Showcase desain dan web')} />
          </Reveal>

          <Reveal className="hm-btn-row">
            <button className="hm-btn hm-btn--solid" onClick={() => go('/works')}>
              {L('View all works', 'Lihat semua karya')} <Arrow />
            </button>
            <button className="hm-btn hm-btn--ghost" onClick={() => go('/jasa-editing')}>
              {L('Editing service', 'Jasa Editing')}
            </button>
          </Reveal>
        </section>

        {/* ═══════════ 07 · PENGHARGAAN ═══════════ */}
        <section className="hm-sec hm-wrap">
          <Reveal className="hm-head hm-head--center">
            <p className="hm-kicker">04 / {L('Recognition', 'Penghargaan')}</p>
            <h2 className="hm-h2">
              {L('What the work ', 'Yang sudah ')}
              <span className="hm-dim">{L('has earned.', 'diraih.')}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <AwardSlider isID={isID} onOpen={go} />
          </Reveal>
        </section>

        {/* ═══════════ 08 · CONTACT ═══════════ */}
        <section id="sec-contact" className="hm-sec hm-wrap hm-contact">
          <Reveal className="hm-head hm-head--center">
            <p className="hm-kicker">05 / {L('Contact', 'Kontak')}</p>
            <h2 className="hm-h2">
              {L('Write us your ', 'Ceritakan ')}
              <span className="hm-dim">{L('project details.', 'project-mu.')}</span>
            </h2>
            <p className="hm-head-note">
              {L('Pick whichever channel is easiest for you.', 'Pilih jalur yang paling nyaman buat kamu.')}
            </p>
          </Reveal>

          <div className="hm-contact-grid">
            <Reveal delay={0}>
              <a className="hm-contact-card" href={wa} target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-whatsapp" />
                <span>WhatsApp</span>
                <b>+62 812-5279-0018</b>
                <Arrow />
              </a>
            </Reveal>
            <Reveal delay={0.05}>
              <a className="hm-contact-card" href={IG_URL} target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-instagram" />
                <span>Instagram</span>
                <b>@aldosynnn</b>
                <Arrow />
              </a>
            </Reveal>
            <Reveal delay={0.1}>
              <a className="hm-contact-card" href="/contact" onClick={e => { e.preventDefault(); go('/contact'); }}>
                <i className="fa-regular fa-pen-to-square" />
                <span>{L('Project brief form', 'Form brief project')}</span>
                <b>{L('Fill in the details', 'Isi detailnya')}</b>
                <Arrow />
              </a>
            </Reveal>
            <Reveal delay={0.15}>
              <a className="hm-contact-card" href="/cv" onClick={e => { e.preventDefault(); go('/cv'); }}>
                <i className="fa-solid fa-file-lines" />
                <span>{L('Curriculum Vitae', 'Curriculum Vitae')}</span>
                <b>{L('View CV & background', 'Lihat CV & pengalaman')}</b>
                <Arrow />
              </a>
            </Reveal>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
