import { lazy, Suspense, useEffect, useState } from 'react';
import QuizOnboardingGate from './components/quiz/QuizOnboardingGate';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useTheme, useLang } from './hooks/useApp';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import PageTransition from './components/PageTransition';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import FloatingUtils from './components/FloatingUtils';

import { auth, db, supabase } from '@/supabaseClient';
import { onAuthStateChanged } from '@/lib/authCompat';
import { doc, getDoc } from '@/lib/firestoreCompat';
import { buildLoginUrl } from '@/lib/authRedirect';
import { PicoAIProvider } from './components/quiz/PicoAIContext';
import PicoAIDock from './components/quiz/PicoAIDock';

/* ── Lazy load — halaman yang sudah ada & dipertahankan ── */
const Home          = lazy(() => import('./pages/Home'));
const Journal       = lazy(() => import('./pages/Journal'));
const JournalKarya1 = lazy(() => import('./pages/JournalKarya1'));
const Contact       = lazy(() => import('./pages/Contact'));
const Terms         = lazy(() => import('./pages/Terms'));
const PriceList     = lazy(() => import('./pages/PriceList'));
const CheckoutQRIS  = lazy(() => import('./pages/CheckoutQRIS'));
const AuthLogin     = lazy(() => import('./pages/AuthLogin'));
const PreviewLogo   = lazy(() => import('./pages/PreviewLogo'));

/* ── Lazy load — renamed imports ── */
const Works           = lazy(() => import('./pages/Works'));
const WorkDetail1     = lazy(() => import('./pages/WorkDetail1'));
const WorkDetail2     = lazy(() => import('./pages/WorkDetail2'));
const WorkDetail3     = lazy(() => import('./pages/WorkDetail3'));
const WorkDetail4     = lazy(() => import('./pages/WorkDetail4'));
const About           = lazy(() => import('./pages/About'));
const CV              = lazy(() => import('./pages/CV'));
const ClientDashboard = lazy(() => import('./pages/ClientDashboard'));
const AdminDashboard  = lazy(() => import('./pages/AdminDashboard'));
const CompleteProfile = lazy(() => import('./pages/CompleteProfile'));

/* ── Lazy load — WorkDetail5–28 ── */
const WorkDetail5  = lazy(() => import('./pages/WorkDetail5'));
const WorkDetail6  = lazy(() => import('./pages/WorkDetail6'));
const WorkDetail7  = lazy(() => import('./pages/WorkDetail7'));
const WorkDetail8  = lazy(() => import('./pages/WorkDetail8'));
const WorkDetail9  = lazy(() => import('./pages/WorkDetail9'));
const WorkDetail10 = lazy(() => import('./pages/WorkDetail10'));
const WorkDetail11 = lazy(() => import('./pages/WorkDetail11'));
const WorkDetail12 = lazy(() => import('./pages/WorkDetail12'));
const WorkDetail13 = lazy(() => import('./pages/WorkDetail13'));
const WorkDetail14 = lazy(() => import('./pages/WorkDetail14'));
const WorkDetail15 = lazy(() => import('./pages/WorkDetail15'));
const WorkDetail16 = lazy(() => import('./pages/WorkDetail16'));
const WorkDetail17 = lazy(() => import('./pages/WorkDetail17'));
const WorkDetail18 = lazy(() => import('./pages/WorkDetail18'));
const WorkDetail19 = lazy(() => import('./pages/WorkDetail19'));
const WorkDetail20 = lazy(() => import('./pages/WorkDetail20'));
const WorkDetail21 = lazy(() => import('./pages/WorkDetail21'));
const WorkDetail22 = lazy(() => import('./pages/WorkDetail22'));
const WorkDetail23 = lazy(() => import('./pages/WorkDetail23'));
const WorkDetail24 = lazy(() => import('./pages/WorkDetail24'));
const WorkDetail25 = lazy(() => import('./pages/WorkDetail25'));
const WorkDetail26 = lazy(() => import('./pages/WorkDetail26'));
const WorkDetail27 = lazy(() => import('./pages/WorkDetail27'));
const WorkDetail28 = lazy(() => import('./pages/WorkDetail28'));

/* ── 404 & Pengeluaran ── */
const NotFound    = lazy(() => import('./pages/NotFound'));

/* ── Makrab 2026 & 26Menfess ── */
const Makrab            = lazy(() => import('./pages/Makrab'));
const MenfessApp        = lazy(() => import('./pages/menfess/MenfessApp'));

/* ── SynnnW Studio Android PWA App (/app/*) ── */
const SynnnwAppShell     = lazy(() => import('./components/app/SynnnwAppShell'));
const SynnnwAppDashboard = lazy(() => import('./pages/app/SynnnwAppDashboard'));

/* ── Quiz pages — fullscreen, tidak ada di navbar ──
 *  Untuk menambah quiz baru:
 *  1. Buat file di src/pages/ (contoh: FarmakologiQuiz.jsx)
 *  2. Import lazy di bawah ini
 *  3. Tambah path ke QUIZ_PATHS
 *  4. Tambah <Route> di bagian QUIZ PAGES
 * ─────────────────────────────────────────────────── */
const Quiziz              = lazy(() => import('./pages/quiziz/Quiziz'));
const QuizizUAS            = lazy(() => import('./pages/quiziz/QuizizUAS'));
const QuizUasFTK           = lazy(() => import('./pages/quiziz/QuizUasFTK'));
const QuizUasKomdas        = lazy(() => import('./pages/quiziz/QuizUasKomdas'));
const QuizUTS              = lazy(() => import('./pages/quiziz/QuizUTS'));
const QuizBahasaInggris    = lazy(() => import('./pages/quiziz/QuizBahasaInggris'));
const MateriBahasaInggris  = lazy(() => import('./pages/quiziz/MateriBahasaInggris'));
const QuizFTK               = lazy(() => import('./pages/quiziz/QuizFTK'));
const QuizPAI                = lazy(() => import('./pages/quiziz/QuizPAI'));
const QuizKDK                = lazy(() => import('./pages/quiziz/QuizKDK'));
const QuizPancasila          = lazy(() => import('./pages/quiziz/QuizPancasila'));
const QuizKesglob            = lazy(() => import('./pages/quiziz/QuizKesglob'));
const QuizIBD                = lazy(() => import('./pages/quiziz/QuizIBD'));
const QuizKomdas             = lazy(() => import('./pages/quiziz/QuizKomdas'));
const OsceHub                = lazy(() => import('./pages/quiziz/osce/OsceHub'));
const OsceSolo                = lazy(() => import('./pages/quiziz/osce/OsceSolo'));
const OsceRoom                = lazy(() => import('./pages/quiziz/osce/OsceRoom'));
const QuizMasuk              = lazy(() => import('./pages/quiziz/QuizMasuk'));
const QuizKuesioner          = lazy(() => import('./pages/quiziz/QuizKuesioner'));
const QuizProfil             = lazy(() => import('./pages/quiziz/QuizProfil'));
const MateriMatkul           = lazy(() => import('./pages/quiziz/MateriMatkul'));
// const FarmakologiQuiz = lazy(() => import('./pages/FarmakologiQuiz')); // ← contoh tambah baru

const MascotMount = lazy(() => import('./components/MascotMount'));

/* ── Anatomy Lab (IBD) — fullscreen seperti halaman quiz, tapi bukan bagian registry Quiziz ── */
const AnatomyLabHub          = lazy(() => import('./pages/anatomy-lab/AnatomyLabHub'));
const AnatomyLabSystemList   = lazy(() => import('./pages/anatomy-lab/SystemList'));
const AnatomyLabSystemPage   = lazy(() => import('./pages/anatomy-lab/SystemPage'));
const AnatomyLabExplorer     = lazy(() => import('./pages/anatomy-lab/Explorer'));
const AnatomyLabDictionary   = lazy(() => import('./pages/anatomy-lab/Dictionary'));
const AnatomyLabFlashcards   = lazy(() => import('./pages/anatomy-lab/Flashcards'));
const AnatomyLabPractice     = lazy(() => import('./pages/anatomy-lab/IdentificationPractice'));
const AnatomyLabExam         = lazy(() => import('./pages/anatomy-lab/ExamSimulation'));
const AnatomyLabProgress     = lazy(() => import('./pages/anatomy-lab/Progress'));

/** Semua path quiz: dipakai untuk isFullscreen & hide FloatingUtils */
const QUIZ_PATHS = [
  '/quiziz',
  '/quizizuas',
  '/quiziz/bahasainggris',
  '/quiziz/bahasainggris/materi',
  '/quiziz/ftk',
  '/quiziz/pai',
  '/quiziz/kdk',
  '/quiziz/pancasila',
  '/quiziz/kesglob',
  '/quiziz/ibd',
  '/quiziz/komdas',
  // '/quiz-farmakologi', // ← tambahkan di sini juga
];
/** Semua halaman Quiziz (termasuk masuk, kuesioner, materi, praktikum, OSCE) tampil fullscreen */
const isQuizPath = (p) => p === '/quiziz' || p.startsWith('/quiziz/') || p.startsWith('/quizizuas') || QUIZ_PATHS.includes(p);

/* ══════════════════════════════════════════════════════
   ROOT APP — auth state di level tertinggi
══════════════════════════════════════════════════════ */
export default function App() {
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoadingAuth(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <>
      <CustomCursor />
      <Preloader />
      {loadingAuth && <LoadingScreen />}
      <BrowserRouter>
        <Layout user={user} loadingAuth={loadingAuth} />
      </BrowserRouter>
    </>
  );
}

/* ══════════════════════════════════════════════════════
   SCROLL TO TOP — reset scroll setiap pindah halaman
══════════════════════════════════════════════════════ */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

/* ══════════════════════════════════════════════════════
   LAYOUT — theme, lang, navbar, footer, routes
══════════════════════════════════════════════════════ */
function Layout({ user, loadingAuth }) {
  const { theme, toggleTheme } = useTheme();
  const { lang, t, toggleLang } = useLang();
  const location = useLocation();
  const { pathname } = location;

  const ADMIN_EMAIL = 'aldokraksaan@gmail.com';

  /* ── Cek kelengkapan profil user (phone di Firestore) ── */
  const [userProfileComplete, setUserProfileComplete] = useState(true);

  useEffect(() => {
    if (!user || user.isAnonymous) return undefined;
    let alive = true;
    getDoc(doc(db, 'users', user.uid)).then(async snap => {
      if (!alive) return;
      if (snap.exists() && snap.data()?.phone) { setUserProfileComplete(true); return; }
      // Anggota Makrab (login Google dll.) tidak dipaksa mengisi profil klien
      let member = false;
      try {
        const { data } = await supabase.from('makrab_members').select('id').limit(1);
        member = !!(data && data.length);
      } catch { /* abaikan: dianggap bukan anggota */ }
      if (alive) setUserProfileComplete(member);
    }).catch(() => {
      if (alive) setUserProfileComplete(true);
    });
    // CompleteProfile memberi tahu App setelah profil tersimpan, supaya tidak mental balik ke /complete-profile
    const onDone = () => setUserProfileComplete(true);
    window.addEventListener('synw:profile-complete', onDone);
    return () => { alive = false; window.removeEventListener('synw:profile-complete', onDone); };
  }, [user]);

  /* ── Halaman fullscreen: tidak pakai Navbar & Footer ── */
  const isAppMode = pathname === '/app' || pathname.startsWith('/app/');
  const isMenfess = pathname.startsWith('/26menfess');
  const isAnatomyLab = pathname.startsWith('/anatomy-lab');

  const isFullscreen = isAppMode || isMenfess || [
    '/Dashboard',
    '/admin-dashboard',
    '/login',
    '/complete-profile',
    '/makrab',
  ].includes(pathname) || isQuizPath(pathname) || isAnatomyLab;

  /* ── Halaman app/quiz/menfess: sembunyikan FloatingUtils & Mascot ── */
  const isQuizPage = isAppMode || isMenfess || isQuizPath(pathname) || pathname === '/makrab' || isAnatomyLab;

  return (
    <PicoAIProvider user={user}>
      <a className="skip-link" href="#main">{lang === 'en' ? 'Skip to content' : 'Lewati ke konten'}</a>
      <ScrollToTop />

      {/* FloatingUtils disembunyikan di semua halaman app & quiz */}
      {!isQuizPage && <FloatingUtils />}
      <Suspense fallback={null}><MascotMount pathname={pathname} lang={lang} /></Suspense>

      {!isFullscreen && (
        <Navbar
          t={t}
          lang={lang}
          toggleLang={toggleLang}
          theme={theme}
          toggleTheme={toggleTheme}
          user={user}
        />
      )}

      <main id="main" tabIndex={-1} style={{ paddingTop: isFullscreen ? '0' : '64px', outline: 'none' }}>
        <AnimatePresence mode="wait">
          <PageTransition key={isAppMode ? '/app' : isMenfess ? '/26menfess' : location.pathname}>
            <Suspense fallback={<PageLoader />}>
              <Routes location={location}>

                {/* ── PUBLIC PAGES ── */}
                <Route path="/"               element={<Home t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/about"          element={<About t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/cv"             element={<CV />} />
                <Route path="/price-list"     element={<PriceList t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/terms"          element={<Terms t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/contact"        element={<Contact t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/journal"        element={<Journal t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/journal/karya1" element={<JournalKarya1 t={t} lang={lang} toggleLang={toggleLang} />} />

                {/* ── PENGELUARAN PRIBADI ── */}
                <Route path="/pengeluaran" element={<Navigate to="/admin-dashboard?tab=pengeluaran" replace />} />

                {/* ── UTILITY ── */}
                <Route path="/preview-logo" element={<PreviewLogo t={t} lang={lang} toggleLang={toggleLang} />} />

                {/* ── WORKS GALLERY ── */}
                <Route path="/works" element={<Works t={t} lang={lang} toggleLang={toggleLang} />} />

                {/* ── WORK DETAILS ── */}
                <Route path="/works/birthday-gift"              element={<WorkDetail1  t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/wedding-invite"             element={<WorkDetail2  t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/video-collection"           element={<WorkDetail3  t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/livestream-perbasi"         element={<WorkDetail4  t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/sarka-2023"                 element={<WorkDetail5  t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/pramu-rasa-2023"            element={<WorkDetail6  t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/ruang-kepala-2024"          element={<WorkDetail7  t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/rantai-2024"                element={<WorkDetail8  t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/luka-menjadi-lukisan-2024"  element={<WorkDetail9  t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/jalan-tengah-2024"          element={<WorkDetail10 t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/sma-awards-sinematografi-2024"  element={<WorkDetail11 t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/teaser-alterio-mpls-2024"       element={<WorkDetail12 t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/guru-kita-yang-jahat-2025"      element={<WorkDetail13 t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/suara-sumbang-angin-utara-2025" element={<WorkDetail14 t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/video-profil-uswatun-2025"      element={<WorkDetail15 t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/video-profil-iwan-2025"         element={<WorkDetail16 t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/senam-indonesia-hebat-2025"     element={<WorkDetail17 t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/duta-pelajar-putri-2024"        element={<WorkDetail18 t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/parlemen-remaja-faza-2025"      element={<WorkDetail19 t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/video-kreatif-antikorupsi-2025" element={<WorkDetail20 t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/editing-praktikum-biologi-2026" element={<WorkDetail21 t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/mindova-poster-2026"            element={<WorkDetail22 t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/poster-fomo-2026"               element={<WorkDetail23 t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/poster-waktu-untuk-diri-2026"   element={<WorkDetail24 t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/lanyard-kelas-2026"             element={<WorkDetail25 t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/lanyard-genesis-2026"           element={<WorkDetail26 t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/lanyard-ekstrakurikuler-2026"   element={<WorkDetail27 t={t} lang={lang} toggleLang={toggleLang} />} />
                <Route path="/works/leo-notch-windows"              element={<WorkDetail28 t={t} lang={lang} toggleLang={toggleLang} />} />

                {/* ── LEGACY REDIRECTS ── */}
                <Route path="/porto"        element={<Navigate to="/works" replace />} />
                <Route path="/tentang"      element={<Navigate to="/about" replace />} />
                <Route path="/porto/karya1" element={<Navigate to="/works/birthday-gift" replace />} />
                <Route path="/porto/karya2" element={<Navigate to="/works/wedding-invite" replace />} />
                <Route path="/porto/karya3" element={<Navigate to="/works/video-collection" replace />} />
                <Route path="/porto/karya4" element={<Navigate to="/works/livestream-perbasi" replace />} />

                {/* ── AUTH & PROTECTED ── */}
                <Route path="/login" element={<AuthLogin />} />

                <Route
                  path="/complete-profile"
                  element={
                    loadingAuth ? <PageLoader /> :
                    user && !user.isAnonymous
                      ? <CompleteProfile />
                      : <Navigate to={buildLoginUrl({ next: location.pathname + location.search })} replace />
                  }
                />

                <Route
                  path="/checkout"
                  element={
                    loadingAuth ? <PageLoader /> :
                    user && !user.isAnonymous
                      ? <CheckoutQRIS />
                      : <Navigate to={buildLoginUrl({ next: location.pathname + location.search })} replace />
                  }
                />

                {/* ── CLIENT DASHBOARD ── */}
                <Route
                  path="/Dashboard"
                  element={
                    loadingAuth ? <PageLoader /> :
                    user && !user.isAnonymous
                      ? (!userProfileComplete
                          ? <Navigate to="/complete-profile" replace />
                          : <ClientDashboard />)
                      : <Navigate to={buildLoginUrl({ next: location.pathname + location.search })} replace />
                  }
                />

                {/* ── ADMIN DASHBOARD ── */}
                <Route
                  path="/admin-dashboard"
                  element={
                    loadingAuth ? <PageLoader /> :
                    user && !user.isAnonymous && user.email === ADMIN_EMAIL
                      ? <AdminDashboard />
                      : <Navigate to={buildLoginUrl({ next: location.pathname + location.search, from: 'admin' })} replace />
                  }
                />

                {/* ══════════════════════════════════════════
                    QUIZ PAGES — fullscreen, tidak di navbar
                    Untuk tambah quiz baru: ikuti pola di sini
                ══════════════════════════════════════════ */}
                {/* Gate: halaman masuk & kuesioner di luar guard; semua halaman Quiziz lain di dalamnya */}
                <Route path="/quiziz/masuk"                element={<QuizMasuk />} />
                <Route path="/quiziz/kuesioner"            element={<QuizKuesioner />} />
                <Route element={<QuizOnboardingGate />}>
                  <Route path="/quiziz"                      element={<Quiziz />} />
                  <Route path="/quiziz/profil"               element={<QuizProfil />} />
                  <Route path="/quizizuas"                    element={<QuizizUAS />} />
                  <Route path="/quizizuas/ftk"                element={<QuizUasFTK />} />
                  <Route path="/quizizuas/komdas"             element={<QuizUasKomdas />} />
                  <Route path="/quizizuas/uts"                element={<QuizUTS />} />
                  <Route path="/quizizuas/osce"               element={<OsceHub />} />
                  <Route path="/quizizuas/osce/solo/:caseId"  element={<OsceSolo />} />
                  <Route path="/quizizuas/osce/room/:code"    element={<OsceRoom />} />
                  <Route path="/quiziz/bahasainggris"         element={<QuizBahasaInggris />} />
                  <Route path="/quiziz/bahasainggris/materi/:babId?"  element={<MateriBahasaInggris />} />
                  <Route path="/quiziz/ftk"                   element={<QuizFTK />} />
                  <Route path="/quiziz/pai"                   element={<QuizPAI />} />
                  <Route path="/quiziz/kdk"                   element={<QuizKDK />} />
                  <Route path="/quiziz/pancasila"             element={<QuizPancasila />} />
                  <Route path="/quiziz/kesglob"                element={<QuizKesglob />} />
                  <Route path="/quiziz/ibd"                    element={<QuizIBD />} />
                  <Route path="/quiziz/komdas"                 element={<QuizKomdas />} />
                  <Route path="/quiziz/materi"             element={<Navigate to="/quiziz?view=materi" replace />} />
                  <Route path="/quiziz/komdas/materi/:babId?"      element={<MateriMatkul slug="komdas" />} />
                  <Route path="/quiziz/ibd/materi/:babId?"         element={<MateriMatkul slug="ibd" />} />
                  <Route path="/quiziz/kesglob/materi/:babId?"     element={<MateriMatkul slug="kesglob" />} />
                  <Route path="/quiziz/kdk/materi/:babId?"         element={<MateriMatkul slug="kdk" />} />
                  <Route path="/quiziz/ftk/materi/:babId?"         element={<MateriMatkul slug="ftk" />} />
                  <Route path="/quiziz/komdas/praktikum/:babId?"   element={<MateriMatkul slug="komdas" mode="praktikum" />} />
                  <Route path="/quiziz/ibd/praktikum/:babId?"      element={<MateriMatkul slug="ibd" mode="praktikum" />} />
                </Route>
                {/* <Route path="/quiz-farmakologi" element={<FarmakologiQuiz />} /> */}

                {/* ── ANATOMY LAB (IBD) — bebas login, bukan bagian registry Quiziz ── */}
                <Route path="/anatomy-lab"              element={<AnatomyLabHub />} />
                <Route path="/anatomy-lab/sistem"       element={<AnatomyLabSystemList />} />
                <Route path="/anatomy-lab/sistem/:slug" element={<AnatomyLabSystemPage />} />
                <Route path="/anatomy-lab/explorer"     element={<AnatomyLabExplorer />} />
                <Route path="/anatomy-lab/kamus"        element={<AnatomyLabDictionary />} />
                <Route path="/anatomy-lab/flashcard"    element={<AnatomyLabFlashcards />} />
                <Route path="/anatomy-lab/latihan"      element={<AnatomyLabPractice />} />
                <Route path="/anatomy-lab/ujian"        element={<AnatomyLabExam />} />
                <Route path="/anatomy-lab/progress"     element={<AnatomyLabProgress />} />

                {/* ── SYNNNW STUDIO ANDROID APP (/app/*) — Dashboard, Quiziz, Menfess & Anatomy 3D dalam 1 shell ── */}
                <Route path="/app" element={<SynnnwAppShell user={user} />}>
                  <Route index element={<SynnnwAppDashboard user={user} />} />
                  <Route path="quiziz" element={<Quiziz />} />
                  <Route path="quiziz/uas" element={<QuizizUAS />} />
                  <Route path="anatomy" element={<AnatomyLabHub />} />
                  <Route path="menfess/*" element={<MenfessApp />} />
                  <Route path="*" element={<Navigate to="/app" replace />} />
                </Route>

                {/* ── 26MENFESS — menfess anonim FKEP 2026 ── */}
                <Route path="/26menfess/*" element={<MenfessApp />} />

                {/* ── MAKRAB 2026 — privat; akses dicek di dalam halaman (RLS) ── */}
                <Route path="/makrab" element={<Makrab />} />

                {/* ── 404 — selalu paling bawah ── */}
                <Route path="*" element={<NotFound lang={lang} />} />

              </Routes>
            </Suspense>
          </PageTransition>
        </AnimatePresence>
      </main>

      {!isFullscreen && <Footer t={t} lang={lang} />}
      <PicoAIDock />
    </PicoAIProvider>
  );
}

/* ══════════════════════════════════════════════════════
   PAGE LOADER — fallback saat lazy load
══════════════════════════════════════════════════════ */
function PageLoader() {
  return (
    <div className="pgl" role="status" aria-live="polite">
      <div className="pgl-bar" aria-hidden="true" />
      <span className="pgl-cap">Memuat…</span>
    </div>
  );
}
