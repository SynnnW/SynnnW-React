// src/data/quiziz/routes.js
// Peta rute Quiziz: SATU tempat untuk path, item navigasi, filter beranda, dan "item mana yang aktif".
// Sengaja murni (tanpa fitur Vite, tanpa impor data) supaya ringan dimuat shell di semua halaman Quiziz
// dan bisa diimpor skrip Node. URL lama TIDAK boleh berubah; yang baru hanya boleh ditambah.
// Kesesuaian dengan router di App.jsx dicek oleh `npm run check:quiziz`.

/** Urutan matkul tetap (sama dengan daftar di beranda). Matkul baru: tambah di sini dan di registry.js. */
export const SUBJECT_SLUGS = ['bahasainggris', 'ftk', 'kdk', 'kesglob', 'ibd', 'komdas'];

export const PATHS = {
  beranda: '/quiziz',
  mala: '/quiziz?view=mala',                  // pintu gabungan Materi dan Latsol (MALA)
  latsolLama: '/quiziz?view=quiz',            // alias lama (tetap valid): filter Latsol di MALA
  materiHub: '/quiziz/materi',                // alias lama (tetap valid): dialihkan ke filter Materi di MALA
  berandaMateri: '/quiziz?view=materi',
  berandaPraktikum: '/quiziz?view=praktikum',
  uas: '/quizizuas',
  uasFtk: '/quizizuas/ftk',
  uasKomdas: '/quizizuas/komdas',
  uasUts: '/quizizuas/uts',
  masuk: '/quiziz/masuk',
  kuesioner: '/quiziz/kuesioner',
  profil: '/quiziz/profil',
  riwayat: '/quiziz/riwayat',
  osce: '/quizizuas/osce',
  osceSolo: '/quizizuas/osce/solo/:caseId',
  osceRoom: '/quizizuas/osce/room/:code',
  anatomyLab: '/anatomy-lab',
  anfis: '/quiziz/anfis',
  giziKlinik: '/quiziz/gizi-klinik',
  ilmuGizi: '/quiziz/gizi-klinik/ilmu-gizi',
  ikm: '/quiziz/gizi-klinik/ikm',
  ikmMateri: '/quiziz/ikm/materi',
  sosioantropologi: '/quiziz/gizi-klinik/sosioantropologi',
  ilmuKomunikasi: '/quiziz/gizi-klinik/ilmu-komunikasi',
  ilmuBahanMakanan: '/quiziz/gizi-klinik/ilmu-bahan-makanan',
  ai: '/quiziz/ai',
};

export const osceHub = () => PATHS.osce;
export const osceSoloPath = (caseId) => `/quizizuas/osce/solo/${encodeURIComponent(caseId)}`;
export const osceRoomPath = (code) => `/quizizuas/osce/room/${encodeURIComponent(code)}`;

/** Filter katalog di MALA <-> nilai ?view= di URL. `quiz` dipertahankan sebagai nama lama untuk Latsol. */
export const FILTER_VIEW = { semua: 'mala', latsol: 'quiz', materi: 'materi', praktikum: 'praktikum' };
export function filterFromView(view) {
  if (!view || view === 'mala' || view === 'all') return 'semua';
  const hit = Object.entries(FILTER_VIEW).find(([, v]) => v && v === view);
  return hit ? hit[0] : 'semua';
}

export const latsolPath = (slug) => `/quiziz/${slug}`;
export const materiPath = (slug) => `/quiziz/${slug}/materi`;
export const praktikumPath = (slug) => `/quiziz/${slug}/praktikum`;
/** Deep link kanonis ke sebuah bab: /quiziz/:slug/(materi|praktikum)/:babId (+ #anchor subbagian). `?bab=` hanya alias lama. */
export const babPath = (slug, mode, babId) => `/quiziz/${slug}/${mode === 'praktikum' ? 'praktikum' : 'materi'}/${encodeURIComponent(babId)}`;
/** Halaman awal (dashboard) reader sebuah matkul. */
export const readerBase = (slug, mode) => (mode === 'praktikum' ? praktikumPath(slug) : materiPath(slug));

/** Navigasi utama (5 pintu): Beranda, MALA (Materi & Latsol), UTS, UAS, dan AI. */
export const NAV_ITEMS = [
  { id: 'beranda', label: 'Beranda', to: PATHS.beranda, icon: 'fa-house' },
  { id: 'mala', label: 'MALA', shortLabel: 'MALA', to: PATHS.mala, icon: 'fa-book-open' },
  { id: 'uts', label: 'UTS', to: PATHS.uasUts, icon: 'fa-box-archive' },
  { id: 'uas', label: 'UAS', to: PATHS.uas, icon: 'fa-graduation-cap' },
  { id: 'ai', label: 'AI', shortLabel: 'AI', to: PATHS.ai, icon: 'fa-sparkles' },
];

/**
 * Item navigasi yang aktif untuk sebuah lokasi, atau null (mis. login, kuesioner, rute tak dikenal).
 * MALA: filter Materi/Latsol/Praktikum di /quiziz + semua halaman materi, praktikum, latsol, Gizi Klinik, & Anatomy Lab 3D.
 */
export function activeNav(pathname, search = '') {
  const path = String(pathname).replace(/\/+$/, '') || '/';
  if (path === PATHS.anatomyLab || path.startsWith(PATHS.anatomyLab + '/')) return 'mala';
  if (path === PATHS.uasUts || path.startsWith(PATHS.uasUts + '/')) return 'uts';
  if (path === PATHS.uas || path.startsWith(PATHS.uas + '/')) return 'uas';
  if (path === PATHS.beranda) {
    const view = new URLSearchParams(search).get('view');
    return view ? 'mala' : 'beranda';
  }
  const [, root, slug, section] = path.split('/');
  if (root !== 'quiziz') return null;
  if (slug === 'ai' && !section) return 'ai';
  if (slug === 'materi' && !section) return 'mala';
  if (slug === 'anfis' && !section) return 'mala';
  if (slug === 'gizi-klinik') return 'mala';
  if (slug === 'ikm' && section === 'materi') return 'mala';
  if (!SUBJECT_SLUGS.includes(slug)) return null;
  if (!section) return 'mala';
  return section === 'materi' || section === 'praktikum' ? 'mala' : null;
}
