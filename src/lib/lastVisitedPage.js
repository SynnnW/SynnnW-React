import { safeInternalPath } from './authRedirect';

const STORAGE_KEY = 'synw:last-page:v1';
const DISMISS_KEY = 'synw:resume-dismissed:v1';
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000; // 30 hari

const EXCLUDED_PREFIXES = [
  '/login',
  '/complete-profile',
  '/quiziz/masuk',
  '/26menfess/masuk',
  '/pengeluaran',
  '/preview-logo',
];

const ROUTE_CATALOG = [
  { prefix: '/quizizuas/osce', area: 'quiziz', badgeID: 'QUIZIZ · OSCE', badgeEN: 'QUIZIZ · OSCE', labelID: 'Latihan OSCE', labelEN: 'OSCE Practice' },
  { prefix: '/quizizuas/ftk', area: 'quiziz', badgeID: 'QUIZIZ · UAS', badgeEN: 'QUIZIZ · UAS', labelID: 'UAS Falsafah & Teori Keperawatan', labelEN: 'FTK Final Exam Practice' },
  { prefix: '/quizizuas/komdas', area: 'quiziz', badgeID: 'QUIZIZ · UAS', badgeEN: 'QUIZIZ · UAS', labelID: 'UAS Komunikasi Dasar', labelEN: 'Basic Communication Final Exam' },
  { prefix: '/quizizuas/uts', area: 'quiziz', badgeID: 'QUIZIZ · UTS', badgeEN: 'QUIZIZ · UTS', labelID: 'Arsip Soal UTS', labelEN: 'Midterm Exam Archive' },
  { prefix: '/quizizuas', area: 'quiziz', badgeID: 'QUIZIZ · UAS', badgeEN: 'QUIZIZ · UAS', labelID: 'Quiziz — Pusat UAS & Kisi-Kisi', labelEN: 'Quiziz — Final Exam Hub' },
  { prefix: '/quiziz/bahasainggris/materi', area: 'quiziz', badgeID: 'QUIZIZ · MATERI', badgeEN: 'QUIZIZ · NOTES', labelID: 'Materi Bahasa Inggris', labelEN: 'English Study Notes' },
  { prefix: '/quiziz/bahasainggris', area: 'quiziz', badgeID: 'QUIZIZ', badgeEN: 'QUIZIZ', labelID: 'Quiz Bahasa Inggris', labelEN: 'English Quiz' },
  { prefix: '/quiziz/ftk/materi', area: 'quiziz', badgeID: 'QUIZIZ · MATERI', badgeEN: 'QUIZIZ · NOTES', labelID: 'Materi Falsafah & Teori Keperawatan', labelEN: 'FTK Study Notes' },
  { prefix: '/quiziz/ftk', area: 'quiziz', badgeID: 'QUIZIZ', badgeEN: 'QUIZIZ', labelID: 'Quiz Falsafah & Teori Keperawatan', labelEN: 'FTK Quiz' },
  { prefix: '/quiziz/pai', area: 'quiziz', badgeID: 'QUIZIZ', badgeEN: 'QUIZIZ', labelID: 'Quiz Pendidikan Agama Islam', labelEN: 'Islamic Studies Quiz' },
  { prefix: '/quiziz/kdk/materi', area: 'quiziz', badgeID: 'QUIZIZ · MATERI', badgeEN: 'QUIZIZ · NOTES', labelID: 'Materi Konsep Dasar Keperawatan', labelEN: 'KDK Study Notes' },
  { prefix: '/quiziz/kdk', area: 'quiziz', badgeID: 'QUIZIZ', badgeEN: 'QUIZIZ', labelID: 'Quiz Konsep Dasar Keperawatan', labelEN: 'KDK Quiz' },
  { prefix: '/quiziz/pancasila', area: 'quiziz', badgeID: 'QUIZIZ', badgeEN: 'QUIZIZ', labelID: 'Quiz Pendidikan Pancasila', labelEN: 'Pancasila Quiz' },
  { prefix: '/quiziz/kesglob/materi', area: 'quiziz', badgeID: 'QUIZIZ · MATERI', badgeEN: 'QUIZIZ · NOTES', labelID: 'Materi Kesehatan Global', labelEN: 'Global Health Notes' },
  { prefix: '/quiziz/kesglob', area: 'quiziz', badgeID: 'QUIZIZ', badgeEN: 'QUIZIZ', labelID: 'Quiz Kesehatan Global', labelEN: 'Global Health Quiz' },
  { prefix: '/quiziz/ibd/praktikum', area: 'quiziz', badgeID: 'QUIZIZ · PRAKTIKUM', badgeEN: 'QUIZIZ · LAB', labelID: 'Praktikum Ilmu Biomedik Dasar', labelEN: 'Biomedical Practicum' },
  { prefix: '/quiziz/ibd/materi', area: 'quiziz', badgeID: 'QUIZIZ · MATERI', badgeEN: 'QUIZIZ · NOTES', labelID: 'Materi Ilmu Biomedik Dasar', labelEN: 'Biomedical Study Notes' },
  { prefix: '/quiziz/ibd', area: 'quiziz', badgeID: 'QUIZIZ', badgeEN: 'QUIZIZ', labelID: 'Quiz Ilmu Biomedik Dasar', labelEN: 'Biomedical Quiz' },
  { prefix: '/quiziz/komdas/praktikum', area: 'quiziz', badgeID: 'QUIZIZ · PRAKTIKUM', badgeEN: 'QUIZIZ · LAB', labelID: 'Praktikum Komunikasi Dasar', labelEN: 'Communication Practicum' },
  { prefix: '/quiziz/komdas/materi', area: 'quiziz', badgeID: 'QUIZIZ · MATERI', badgeEN: 'QUIZIZ · NOTES', labelID: 'Materi Komunikasi Dasar', labelEN: 'Communication Notes' },
  { prefix: '/quiziz/komdas', area: 'quiziz', badgeID: 'QUIZIZ', badgeEN: 'QUIZIZ', labelID: 'Quiz Komunikasi Dasar', labelEN: 'Basic Communication Quiz' },
  { prefix: '/quiziz/profil', area: 'quiziz', badgeID: 'QUIZIZ · PROFIL', badgeEN: 'QUIZIZ · PROFILE', labelID: 'Profil & Statistik Quiziz', labelEN: 'Quiziz Profile & Stats' },
  { prefix: '/quiziz/kuesioner', area: 'quiziz', badgeID: 'QUIZIZ', badgeEN: 'QUIZIZ', labelID: 'Kuesioner Quiziz', labelEN: 'Quiziz Onboarding' },
  { prefix: '/quiziz', area: 'quiziz', badgeID: 'QUIZIZ', badgeEN: 'QUIZIZ', labelID: 'Quiziz — Portal Latihan & Materi', labelEN: 'Quiziz — Study & Quiz Hub' },
  { prefix: '/anatomy-lab/explorer', area: 'anatomy', badgeID: 'ANATOMY 3D', badgeEN: 'ANATOMY 3D', labelID: 'Anatomy Lab 3D — Explorer', labelEN: 'Anatomy Lab 3D — Explorer' },
  { prefix: '/anatomy-lab/kamus', area: 'anatomy', badgeID: 'ANATOMY LAB', badgeEN: 'ANATOMY LAB', labelID: 'Anatomy Lab — Kamus Istilah', labelEN: 'Anatomy Lab — Glossary' },
  { prefix: '/anatomy-lab/flashcard', area: 'anatomy', badgeID: 'ANATOMY LAB', badgeEN: 'ANATOMY LAB', labelID: 'Anatomy Lab — Flashcard', labelEN: 'Anatomy Lab — Flashcards' },
  { prefix: '/anatomy-lab/latihan', area: 'anatomy', badgeID: 'ANATOMY LAB', badgeEN: 'ANATOMY LAB', labelID: 'Anatomy Lab — Latihan Identifikasi', labelEN: 'Anatomy Lab — Identification Practice' },
  { prefix: '/anatomy-lab/ujian', area: 'anatomy', badgeID: 'ANATOMY LAB', badgeEN: 'ANATOMY LAB', labelID: 'Anatomy Lab — Simulasi Ujian', labelEN: 'Anatomy Lab — Exam Simulation' },
  { prefix: '/anatomy-lab/progress', area: 'anatomy', badgeID: 'ANATOMY LAB', badgeEN: 'ANATOMY LAB', labelID: 'Anatomy Lab — Progres Belajar', labelEN: 'Anatomy Lab — Progress' },
  { prefix: '/anatomy-lab/sistem', area: 'anatomy', badgeID: 'ANATOMY LAB', badgeEN: 'ANATOMY LAB', labelID: 'Anatomy Lab — Sistem Tubuh', labelEN: 'Anatomy Lab — Body Systems' },
  { prefix: '/anatomy-lab', area: 'anatomy', badgeID: 'ANATOMY 3D', badgeEN: 'ANATOMY 3D', labelID: 'Anatomy Lab 3D (IBD)', labelEN: 'Anatomy Lab 3D (IBD)' },
  { prefix: '/26menfess', area: 'menfess', badgeID: '26MENFESS', badgeEN: '26MENFESS', labelID: '26Menfess — Ruang Cerita FKEP', labelEN: '26Menfess — Anonymous Wall' },
  { prefix: '/app/quiziz/uas', area: 'quiziz', badgeID: 'SYNNNW APP', badgeEN: 'SYNNNW APP', labelID: 'SynnnW App — Pusat UAS', labelEN: 'SynnnW App — Final Exam Hub' },
  { prefix: '/app/quiziz', area: 'quiziz', badgeID: 'SYNNNW APP', badgeEN: 'SYNNNW APP', labelID: 'SynnnW App — Quiziz', labelEN: 'SynnnW App — Quiziz' },
  { prefix: '/app/anatomy', area: 'anatomy', badgeID: 'SYNNNW APP', badgeEN: 'SYNNNW APP', labelID: 'SynnnW App — Anatomy 3D', labelEN: 'SynnnW App — Anatomy 3D' },
  { prefix: '/app/menfess', area: 'menfess', badgeID: 'SYNNNW APP', badgeEN: 'SYNNNW APP', labelID: 'SynnnW App — 26Menfess', labelEN: 'SynnnW App — 26Menfess' },
  { prefix: '/app', area: 'app', badgeID: 'SYNNNW APP', badgeEN: 'SYNNNW APP', labelID: 'SynnnW App — Workspace', labelEN: 'SynnnW App — Workspace' },
  { prefix: '/Dashboard', area: 'dashboard', badgeID: 'AKUN', badgeEN: 'ACCOUNT', labelID: 'Dashboard Akun', labelEN: 'Account Dashboard' },
  { prefix: '/admin-dashboard', area: 'admin', badgeID: 'ADMIN', badgeEN: 'ADMIN', labelID: 'Admin Dashboard', labelEN: 'Admin Dashboard' },
  { prefix: '/checkout', area: 'main', badgeID: 'LAYANAN', badgeEN: 'ORDER', labelID: 'Checkout Layanan', labelEN: 'Service Checkout' },
  { prefix: '/works', area: 'portfolio', badgeID: 'PORTOFOLIO', badgeEN: 'WORKS', labelID: 'Karya & Portofolio', labelEN: 'Works & Portfolio' },
  { prefix: '/price-list', area: 'portfolio', badgeID: 'HARGA', badgeEN: 'PRICING', labelID: 'Daftar Harga Layanan', labelEN: 'Service Price List' },
  { prefix: '/about', area: 'portfolio', badgeID: 'STUDIO', badgeEN: 'STUDIO', labelID: 'Tentang SynnnW Studio', labelEN: 'About SynnnW Studio' },
  { prefix: '/journal', area: 'portfolio', badgeID: 'JURNAL', badgeEN: 'JOURNAL', labelID: 'Jurnal & Catatan', labelEN: 'Journal & Notes' },
  { prefix: '/contact', area: 'portfolio', badgeID: 'KONTAK', badgeEN: 'CONTACT', labelID: 'Form Brief Proyek', labelEN: 'Project Brief Form' },
  { prefix: '/terms', area: 'portfolio', badgeID: 'INFO', badgeEN: 'INFO', labelID: 'Syarat & Kebijakan Privasi', labelEN: 'Terms & Privacy' },
  { prefix: '/cv', area: 'portfolio', badgeID: 'CV', badgeEN: 'CV', labelID: 'CV & Profil Aldo', labelEN: 'CV & Profile' },
];

export function resolvePageMeta(pathname, search = '') {
  if (!pathname || pathname === '/') return null;
  const lower = pathname.toLowerCase();
  if (EXCLUDED_PREFIXES.some((p) => lower === p || lower.startsWith(`${p}/`))) {
    return null;
  }

  const cleanFull = safeInternalPath(`${pathname}${search || ''}`, '');
  if (!cleanFull) return null;

  const entry = ROUTE_CATALOG.find(
    (item) => lower === item.prefix.toLowerCase() || lower.startsWith(`${item.prefix.toLowerCase()}/`)
  );
  if (!entry) return null;

  return {
    path: cleanFull,
    area: entry.area,
    badgeID: entry.badgeID,
    badgeEN: entry.badgeEN,
    labelID: entry.labelID,
    labelEN: entry.labelEN,
  };
}

export function recordVisitedPage(pathname, search = '') {
  if (typeof window === 'undefined') return null;
  const meta = resolvePageMeta(pathname, search);
  if (!meta) return null;

  const payload = {
    ...meta,
    updatedAt: Date.now(),
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    window.sessionStorage.removeItem(DISMISS_KEY);
  } catch {
    /* ignore storage quota/private mode errors */
  }
  return payload;
}

export function recordLoginIntent(nextPath = '', area = '') {
  if (typeof window === 'undefined') return null;
  const cleanNext = safeInternalPath(nextPath, '');
  if (cleanNext && cleanNext !== '/') {
    const [pathname, rawSearch = ''] = cleanNext.split('?');
    return recordVisitedPage(pathname, rawSearch ? `?${rawSearch}` : '');
  }

  const areaFallback = {
    quiziz: '/quiziz',
    menfess: '/26menfess',
    admin: '/admin-dashboard',
  }[String(area || '').toLowerCase()];

  if (areaFallback) {
    return recordVisitedPage(areaFallback, '');
  }
  return null;
}

export function readLastVisitedPage() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.path !== 'string') return null;
    if (parsed.updatedAt && Date.now() - parsed.updatedAt > MAX_AGE_MS) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    const cleanPath = safeInternalPath(parsed.path, '');
    if (!cleanPath || cleanPath === '/') return null;

    const [pathname, rawSearch = ''] = cleanPath.split('?');
    const refreshed = resolvePageMeta(pathname, rawSearch ? `?${rawSearch}` : '');
    if (!refreshed) return null;

    return {
      ...refreshed,
      updatedAt: Number(parsed.updatedAt) || Date.now(),
    };
  } catch {
    return null;
  }
}

export function dismissResumeBanner() {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(DISMISS_KEY, '1');
  } catch {
    /* ignore */
  }
}

export function isResumeBannerDismissed() {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(DISMISS_KEY) === '1';
  } catch {
    return false;
  }
}

export function formatRelativeVisitedTime(updatedAt, isID = true) {
  const ts = Number(updatedAt);
  if (!ts || Number.isNaN(ts)) return isID ? 'Baru saja' : 'Just now';
  const diffMin = Math.max(0, Math.floor((Date.now() - ts) / 60000));
  if (diffMin < 1) return isID ? 'Baru saja' : 'Just now';
  if (diffMin < 60) return isID ? `${diffMin} menit lalu` : `${diffMin}m ago`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return isID ? `${diffHours} jam lalu` : `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return isID ? 'Kemarin' : 'Yesterday';
  return isID ? `${diffDays} hari lalu` : `${diffDays}d ago`;
}
