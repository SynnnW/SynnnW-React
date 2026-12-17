// src/pages/quiziz/QuizizUAS.jsx — route: /quizizuas
// Pusat UAS Quiziz: jadwal resmi Desember 2026 & live countdown Sesi 1 (Kelas A & B) / Sesi 2 (Kelas C & D),
// akses langsung ke FTK Kisi-Kisi (BAB 6–14 + Latsol Per-TM 1–14), Bahasa Inggris UAS, Simulasi OSCE Komdas, dan Arsip UTS.
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { doc, onSnapshot, setDoc } from '@/lib/firestoreCompat';
import SubjectComments from '../../components/SubjectComments';
import SaranWebsite from '../../components/SaranWebsite';
import useQuizAuth, { ADMIN_EMAIL, quizDb } from '../../components/quiz/useQuizAuth';
import QuizShell from '../../components/quiz/QuizShell';
import KomdasUasUrgentBanner from '../../components/quiz/KomdasUasUrgentBanner';
import CollapsibleDesc from '../../components/quiz/CollapsibleDesc';
import SemesterPicker from '../../components/quiz/SemesterPicker';
import { QUIZ_PROFILE_EVENT, readSelectedJurusan } from '@/lib/quizProfile';
import { UasCountdownToggleBtn, useUasCountdownVisible } from '../../components/quiz/useUasCountdownVisible';
import Ico from '../../components/Ico';
import {
  UAS_SCHEDULE_DOC,
  UAS_SCHEDULE_LS_KEY,
  UAS_SESSION_CHANGE_EVENT,
  UAS_SESSION_OPTIONS,
  UAS_SUBJECTS,
  formatExamDate,
  getNextExamForSession,
  getSavedUasSession,
  isoToLocalInput,
  localInputToWibIso,
  saveUasSession,
  sortUasSubjectsByExamState,
} from '../../data/quiziz/uasSchedule';
import { PATHS } from '../../data/quiziz/routes';
import {
  DEFAULT_RAPOT_TERM,
  readAllRapotTerms,
  readUasVault,
  removeUasScoreEntry,
  saveUasScoreEntry,
} from '../../lib/uasPrivateVault';
import {
  UAS_RAPOT_SYNC_EVENT,
  deleteUasScoreFromSupabase,
  saveUasScoreToSupabase,
  syncUasRapotFromSupabase,
} from '../../lib/uasRapotCloudSync';
import UasScoreVaultSection from '../../components/quiz/UasScoreVaultSection';
import '../../styles/quizOsce.css';
import '../../styles/quizUas.css';

const pad2 = (n) => String(Math.max(0, n)).padStart(2, '0');

function formatMiniTimer(cd) {
  if (cd.state === 'ongoing') return 'Sedang Berlangsung';
  if (cd.state === 'done') return 'Selesai';
  if (cd.state === 'unset') return 'Menyusul';
  return `${cd.days}h ${pad2(cd.hours)}j ${pad2(cd.minutes)}m ${pad2(cd.seconds)}d`;
}

export default function QuizizUAS() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const user = useQuizAuth();
  const isAdmin = !!(user && !user.isAnonymous && user.email === ADMIN_EMAIL);

  const semParam = params.get('sem');
  const parsedSem = semParam ? Number(semParam) : null;
  const selectedSemester = Number.isInteger(parsedSem) && parsedSem >= 1 && parsedSem <= 7 ? parsedSem : null;

  const [jurusanTick, setJurusanTick] = useState(0);
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onSync = () => setJurusanTick((t) => t + 1);
    window.addEventListener(QUIZ_PROFILE_EVENT, onSync);
    return () => window.removeEventListener(QUIZ_PROFILE_EVENT, onSync);
  }, []);
  const jurusan = useMemo(
    () => {
      void jurusanTick;
      return readSelectedJurusan(user) || 'keperawatan';
    },
    [user, jurusanTick]
  );

  const isGizi = jurusan === 'gizi-klinik';
  const jurusanLabel = isGizi ? 'Gizi Klinik' : 'Ilmu Keperawatan';

  const handleSelectSemester = (sem) => {
    if (sem === null) setParams({}, { replace: false });
    else setParams({ sem: String(sem) }, { replace: false });
  };

  // Sesi pilihan mahasiswa: '1' = Kelas A & B, '2' = Kelas C & D
  const [session, setSession] = useState(getSavedUasSession);
  const [showCountdown, toggleCountdown] = useUasCountdownVisible();
  const handleSelectSession = (id) => {
    setSession(saveUasSession(id));
  };
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onSessionSync = (ev) => {
      const next = ev?.detail?.session || getSavedUasSession();
      setSession(next === '2' ? '2' : '1');
    };
    window.addEventListener(UAS_SESSION_CHANGE_EVENT, onSessionSync);
    return () => window.removeEventListener(UAS_SESSION_CHANGE_EVENT, onSessionSync);
  }, []);
  const activeSessionMeta = UAS_SESSION_OPTIONS.find((o) => o.id === session) || UAS_SESSION_OPTIONS[0];

  // Brankas Nilai UAS & Rapot Multi-Semester 2026–2030 (Lokal + Cloud Supabase) + modal Pamer Kartu SVG
  const [activeTermCode, setActiveTermCode] = useState(DEFAULT_RAPOT_TERM);
  const [allTermsRapot, setAllTermsRapot] = useState(() => readAllRapotTerms());
  const [cloudSyncStatus, setCloudSyncStatus] = useState(() => ({
    state: 'idle',
    mode: 'local',
    lastSyncedAt: null,
  }));
  const [shareModalSlug, setShareModalSlug] = useState(null);

  const scoreVault = useMemo(
    () => allTermsRapot[activeTermCode] || readUasVault(undefined, activeTermCode),
    [allTermsRapot, activeTermCode]
  );

  // Otomatis tarik & sinkronkan Rapot 2026-2030 dari Supabase saat halaman dibuka / user login (anti-hilang walau cache terhapus)
  const handleManualCloudSync = useCallback(async () => {
    if (!user || user.isAnonymous || !user.uid) {
      setAllTermsRapot(readAllRapotTerms());
      setCloudSyncStatus({ state: 'guest', mode: 'local', lastSyncedAt: null });
      return;
    }
    setCloudSyncStatus((prev) => ({ ...prev, state: 'syncing' }));
    const res = await syncUasRapotFromSupabase(user);
    if (res?.allTerms) {
      setAllTermsRapot({ ...res.allTerms });
    }
    setCloudSyncStatus({
      state: res?.ok ? 'synced' : 'local',
      mode: res?.mode || 'cloud',
      lastSyncedAt: new Date().toISOString(),
    });
  }, [user]);

  useEffect(() => {
    let active = true;
    const run = async () => {
      if (!user || user.isAnonymous || !user.uid) {
        if (!active) return;
        setAllTermsRapot(readAllRapotTerms());
        setCloudSyncStatus({ state: 'guest', mode: 'local', lastSyncedAt: null });
        return;
      }
      if (!active) return;
      setCloudSyncStatus((prev) => ({ ...prev, state: 'syncing' }));
      const res = await syncUasRapotFromSupabase(user);
      if (!active) return;
      if (res?.allTerms) {
        setAllTermsRapot({ ...res.allTerms });
      }
      setCloudSyncStatus({
        state: res?.ok ? 'synced' : 'local',
        mode: res?.mode || 'cloud',
        lastSyncedAt: new Date().toISOString(),
      });
    };
    const timer = setTimeout(run, 0);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [user]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onRapotSynced = (ev) => {
      if (ev?.detail?.allTerms) {
        setAllTermsRapot({ ...ev.detail.allTerms });
      } else {
        setAllTermsRapot(readAllRapotTerms());
      }
      setCloudSyncStatus((prev) => ({
        state: user && !user.isAnonymous ? 'synced' : prev.state,
        mode: user && !user.isAnonymous ? 'cloud' : 'local',
        lastSyncedAt: new Date().toISOString(),
      }));
    };
    window.addEventListener(UAS_RAPOT_SYNC_EVENT, onRapotSynced);
    return () => window.removeEventListener(UAS_RAPOT_SYNC_EVENT, onRapotSynced);
  }, [user]);

  const handleSaveUasScore = useCallback((slug, rawScore, rawNote, customTermCode) => {
    const term = customTermCode || activeTermCode;
    const subjObj = UAS_SUBJECTS.find((s) => s.slug === slug);
    const res = saveUasScoreEntry(slug, {
      score: rawScore,
      note: rawNote,
      termCode: term,
      subjectName: subjObj?.name || slug,
    });
    if (res.ok) {
      setAllTermsRapot({ ...res.allTerms });
      if (user && !user.isAnonymous && user.uid) {
        setCloudSyncStatus((prev) => ({ ...prev, state: 'syncing' }));
        saveUasScoreToSupabase(user, {
          termCode: term,
          slug,
          subjectName: subjObj?.name || slug,
          entry: res.entry,
          allTermsMap: res.allTerms,
        }).then((syncRes) => {
          setCloudSyncStatus({
            state: syncRes?.ok ? 'synced' : 'local',
            mode: syncRes?.mode || 'local',
            lastSyncedAt: new Date().toISOString(),
          });
        });
      } else {
        setCloudSyncStatus({
          state: 'guest',
          mode: 'local',
          lastSyncedAt: new Date().toISOString(),
        });
      }
    }
    return res;
  }, [activeTermCode, user]);

  const handleDeleteUasScore = useCallback((slug, customTermCode) => {
    const term = customTermCode || activeTermCode;
    removeUasScoreEntry(slug, undefined, term);
    const nextAll = readAllRapotTerms();
    setAllTermsRapot({ ...nextAll });
    if (user && !user.isAnonymous && user.uid) {
      setCloudSyncStatus((prev) => ({ ...prev, state: 'syncing' }));
      deleteUasScoreFromSupabase(user, {
        termCode: term,
        slug,
        allTermsMap: nextAll,
      }).then((syncRes) => {
        setCloudSyncStatus({
          state: syncRes?.ok ? 'synced' : 'local',
          mode: syncRes?.mode || 'local',
          lastSyncedAt: new Date().toISOString(),
        });
      });
    }
  }, [activeTermCode, user]);

  const [focusedVaultSlug, setFocusedVaultSlug] = useState(null);

  const handleScrollToBottomVault = useCallback((slug = null, targetStudio = false) => {
    const cleanSlug = slug && slug !== 'all' ? slug : null;
    if (cleanSlug) {
      setFocusedVaultSlug(cleanSlug);
    }
    setShareModalSlug(slug || 'all');

    if (typeof document !== 'undefined') {
      requestAnimationFrame(() => {
        const targetId = targetStudio
          ? 'uas-ig-story-studio'
          : cleanSlug
          ? `uas-vault-subj-${cleanSlug}`
          : 'uas-score-vault-section';
        const el =
          document.getElementById(targetId) ||
          document.getElementById('uas-score-vault-section');
        if (el && typeof el.scrollIntoView === 'function') {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        if (cleanSlug && !targetStudio) {
          const inputEl = document.getElementById(`uas-score-input-${cleanSlug}`);
          if (inputEl && typeof inputEl.focus === 'function') {
            setTimeout(() => inputEl.focus({ preventScroll: true }), 350);
          }
        }
      });
    }
  }, []);

  const handleOpenShare = useCallback((slug) => {
    handleScrollToBottomVault(slug, true);
  }, [handleScrollToBottomVault]);

  // Live clock setiap 1 detik untuk semua countdown UAS (berhenti otomatis bila semua jadwal sudah lewat atau modal share terbuka)
  const [nowMs, setNowMs] = useState(() => Date.now());

  // Override jadwal dari localStorage + Supabase (sinkron realtime bila admin mengubah tanggal UAS)
  const [overrides, setOverrides] = useState(() => {
    try { return JSON.parse(localStorage.getItem(UAS_SCHEDULE_LS_KEY) || '{}'); }
    catch { return {}; }
  });
  const [editOpen, setEditOpen] = useState(false);
  const [draftDates, setDraftDates] = useState({});
  const [saveMsg, setSaveMsg] = useState('');

  useEffect(() => {
    const unsub = onSnapshot(
      doc(quizDb, UAS_SCHEDULE_DOC.collection, UAS_SCHEDULE_DOC.docId),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data()?.dates || {};
          setOverrides(data);
          try { localStorage.setItem(UAS_SCHEDULE_LS_KEY, JSON.stringify(data)); } catch { /* ignore */ }
        }
      },
      () => { /* gunakan fallback default/localStorage */ }
    );
    return unsub;
  }, []);

  // Gabungkan data matkul dengan jadwal aktif sesuai sesi terpilih & hitung countdown masing-masing
  const nextExamResult = useMemo(
    () => getNextExamForSession(UAS_SUBJECTS, session, overrides, nowMs),
    [overrides, session, nowMs]
  );
  const subjectsWithSchedule = nextExamResult.allSubjects;
  const orderedSubjects = useMemo(
    () => sortUasSubjectsByExamState(subjectsWithSchedule),
    [subjectsWithSchedule]
  );

  const hasActiveCountdown = useMemo(
    () => subjectsWithSchedule.some((s) => s.countdown.state === 'upcoming' || s.countdown.state === 'ongoing'),
    [subjectsWithSchedule]
  );

  useEffect(() => {
    if (!hasActiveCountdown || shareModalSlug) return undefined;
    const intervalMs = showCountdown ? 1000 : 30000;
    const id = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      setNowMs(Date.now());
    }, intervalMs);
    return () => clearInterval(id);
  }, [showCountdown, hasActiveCountdown, shareModalSlug]);

  // Urutkan agar ujian terdekat yang belum selesai muncul sebagai highlight di Hero
  const nextExam = nextExamResult.entry;

  const openEditor = () => {
    const init = {};
    subjectsWithSchedule.forEach((s) => {
      init[s.slug] = isoToLocalInput(s.dateIso);
    });
    setDraftDates(init);
    setSaveMsg('');
    setEditOpen((o) => !o);
  };

  const handleSaveSchedule = async (e) => {
    e.preventDefault();
    const nextOverrides = { ...overrides };
    const suffix = `_s${session}`;
    Object.entries(draftDates).forEach(([slug, val]) => {
      if (val) nextOverrides[`${slug}${suffix}`] = localInputToWibIso(val);
      else delete nextOverrides[`${slug}${suffix}`];
    });
    setOverrides(nextOverrides);
    try { localStorage.setItem(UAS_SCHEDULE_LS_KEY, JSON.stringify(nextOverrides)); } catch { /* ignore */ }
    setSaveMsg('Menyimpan jadwal...');
    try {
      await setDoc(
        doc(quizDb, UAS_SCHEDULE_DOC.collection, UAS_SCHEDULE_DOC.docId),
        { dates: nextOverrides, updatedAt: new Date().toISOString() },
        { merge: true }
      );
      setSaveMsg(`Jadwal ${activeSessionMeta.label} (${activeSessionMeta.classes}) berhasil disimpan untuk semua pengguna.`);
    } catch {
      setSaveMsg('Jadwal tersimpan di perangkat ini (sync cloud butuh izin admin).');
    }
  };

  return (
    <QuizShell maxWidth={1180}>
      <div className="uas-page">
        <SemesterPicker
          kicker="UAS · Pusat Persiapan"
          title="Pusat Persiapan UAS"
          subtitle={
            isGizi
              ? 'Pilih semester buat buka latihan soal dan persiapan UAS Prodi Gizi Klinik.'
              : 'Pilih semester dulu ya buat masuk ke jadwal countdown UAS, kisi-kisi 6 matkul, dan simulasi OSCE.'
          }
          jurusanLabel={jurusanLabel}
          activeSemesters={[1]}
          semesterMeta={
            isGizi
              ? { 1: { badge: '6 Matkul Gizi Klinik (1.100 Soal)', desc: 'Persiapan UAS Semester 1 Prodi Gizi Klinik: Ilmu Bahan Makanan (100 soal), Ilmu Komunikasi (100 soal), Sosioantropologi (150 soal), IKM (350 soal), Ilmu Gizi (200 soal), & ANFIS (200 soal).' } }
              : { 1: { badge: '6 Matkul + OSCE', desc: 'Jadwal countdown resmi, bank soal sesuai kisi-kisi Komdas/FTK/IBD/KDK/KesGlob/B. Inggris, dan brankas nilai.' } }
          }
          selectedSemester={selectedSemester}
          onSelectSemester={handleSelectSemester}
        >
        {isGizi ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="uas-hero-card">
              <div>
                <span className="uas-hero-kicker">
                  <i className="fa-solid fa-graduation-cap" aria-hidden="true" /> UAS Gizi Klinik · Semester 1 (1.100 Soal)
                </span>
                <h1 className="uas-hero-title">Persiapan UAS Semester 1 Prodi Gizi Klinik</h1>
                <p className="uas-hero-lead">
                  Enam mata kuliah Prodi Gizi Klinik sudah siap: <strong>Ilmu Bahan Makanan</strong> (70 Belajar + 30 Latihan HOTS · 8 PPT),{' '}
                  <strong>Ilmu Komunikasi</strong> (70 Belajar + 30 Latihan HOTS · 6 PPT),{' '}
                  <strong>Sosioantropologi Gizi</strong> (150 soal + 92 Slide PPT),{' '}
                  <strong>IKM</strong> (350 soal + Materi), <strong>Ilmu Gizi</strong> (200 soal), dan <strong>ANFIS</strong> (200 soal 3D/2D).
                </p>
              </div>
              <div className="uas-hero-actions">
                <Link to={PATHS.ilmuBahanMakanan} className="qz-btn qz-btn-primary">
                  <i className="fa-solid fa-flask-vial" aria-hidden="true" /> Ilmu Bahan Makanan (100)
                </Link>
                <Link to={PATHS.ilmuKomunikasi} className="qz-row-link">
                  <i className="fa-solid fa-comments" aria-hidden="true" /> Ilmu Komunikasi (100)
                </Link>
                <Link to={PATHS.sosioantropologi} className="qz-row-link">
                  <i className="fa-solid fa-people-group" aria-hidden="true" /> Sosioantropologi (150)
                </Link>
                <Link to={PATHS.ikm} className="qz-row-link">
                  <i className="fa-solid fa-hospital-user" aria-hidden="true" /> IKM (350)
                </Link>
                <Link to={PATHS.ilmuGizi} className="qz-row-link">
                  <i className="fa-solid fa-apple-whole" aria-hidden="true" /> Ilmu Gizi (200)
                </Link>
                <Link to={PATHS.anfis} className="qz-row-link">
                  <i className="fa-solid fa-heart-pulse" aria-hidden="true" /> ANFIS (200)
                </Link>
                <Link to={PATHS.giziKlinik} className="qz-row-link">
                  <i className="fa-solid fa-key" aria-hidden="true" /> Hub Gizi Klinik
                </Link>
              </div>
            </div>

            <div className="anfis-mode-grid">
              <article className="anfis-mode-card anfis-mode-card--3d">
                <div>
                  <div className="anfis-mode-top">
                    <span className="anfis-mode-ico" aria-hidden="true">
                      <i className="fa-solid fa-flask-vial" />
                    </span>
                    <span className="anfis-mode-tag" style={{ background: '#0f172a', color: '#facc15', border: '1px solid #eab308', fontWeight: 700 }}>
                      BARU · 70 BELAJAR + 30 LATIHAN
                    </span>
                  </div>
                  <h2 className="anfis-mode-title">Ilmu Bahan Makanan (IBM)</h2>
                  <p className="anfis-mode-desc">
                    70 Soal Belajar rinci dari 8 PPT kuliah + 30 Soal Latihan HOTS C4–C5 terpisah (Minyak &amp; Lemak, Telur, Gula-Sirup-Penyegar, Ikan, Daging, Bumbu &amp; Rempah, Karakter Susu, Susu Gizi Klinik) lengkap dengan ringkasan materi.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <Link to={PATHS.ilmuBahanMakanan} className="qz-btn qz-btn-primary" style={{ flex: 1, textDecoration: 'none' }}>
                    Mulai Ilmu Bahan Makanan →
                  </Link>
                  <Link to={`${PATHS.ilmuBahanMakanan}?tab=ppt`} className="qz-row-link">
                    <i className="fa-solid fa-book-open" aria-hidden="true" /> 8 Materi PPT
                  </Link>
                </div>
              </article>

              <article className="anfis-mode-card anfis-mode-card--3d">
                <div>
                  <div className="anfis-mode-top">
                    <span className="anfis-mode-ico" aria-hidden="true">
                      <i className="fa-solid fa-comments" />
                    </span>
                    <span className="anfis-mode-tag" style={{ background: '#0f172a', color: '#facc15', border: '1px solid #eab308', fontWeight: 700 }}>
                      BARU · 70 BELAJAR + 30 LATIHAN
                    </span>
                  </div>
                  <h2 className="anfis-mode-title">Ilmu Komunikasi</h2>
                  <p className="anfis-mode-desc">
                    70 Soal Belajar rinci dari 6 PPT (131 slide) + 30 Soal Latihan HOTS C4–C5 terpisah (Komunikasi Massa, Psikologi Komunikasi, Berpikir Kritis &amp; Problem Solving, Personal Branding, Strategi Belajar, Komunikasi Organisasi) plus penampil PDF slide asli.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <Link to={PATHS.ilmuKomunikasi} className="qz-btn qz-btn-primary" style={{ flex: 1, textDecoration: 'none' }}>
                    Mulai Ilmu Komunikasi →
                  </Link>
                  <Link to={`${PATHS.ilmuKomunikasi}?tab=ppt`} className="qz-row-link">
                    <i className="fa-solid fa-file-pdf" aria-hidden="true" /> 6 Slide PPT
                  </Link>
                </div>
              </article>

              <article className="anfis-mode-card anfis-mode-card--fast">
                <div>
                  <div className="anfis-mode-top">
                    <span className="anfis-mode-ico" aria-hidden="true">
                      <i className="fa-solid fa-people-group" />
                    </span>
                    <span className="anfis-mode-tag">
                      150 SOAL + 92 SLIDE PPT
                    </span>
                  </div>
                  <h2 className="anfis-mode-title">Sosioantropologi Gizi</h2>
                  <p className="anfis-mode-desc">
                    Langsung 100 Soal Belajar + 50 Soal Latihan Sulit HOTS (tanpa Per-TM) dari 5 dek PPT kuliah dengan pengecoh seimbang, analisis opsi A–E, serta galeri lengkap 92 gambar slide PPT.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <Link to={PATHS.sosioantropologi} className="qz-btn qz-btn-secondary" style={{ flex: 1, textDecoration: 'none' }}>
                    Mulai Sosioantropologi →
                  </Link>
                  <Link to={`${PATHS.sosioantropologi}?tab=ppt`} className="qz-row-link">
                    <i className="fa-regular fa-images" aria-hidden="true" /> 92 Slide PPT
                  </Link>
                </div>
              </article>

              <article className="anfis-mode-card anfis-mode-card--fast">
                <div>
                  <div className="anfis-mode-top">
                    <span className="anfis-mode-ico" aria-hidden="true">
                      <i className="fa-solid fa-hospital-user" />
                    </span>
                    <span className="anfis-mode-tag">
                      350 SOAL + MATERI 8 TM
                    </span>
                  </div>
                  <h2 className="anfis-mode-title">Ilmu Kesehatan Masyarakat (IKM)</h2>
                  <p className="anfis-mode-desc">
                    8 TM × 25 Soal Per-TM (200) + 100 Soal Latihan Belajar + 50 Soal Ujian Paling Sulit HOTS C4–C5, dilengkapi 9 diagram SVG PPT, Bacaan Mengingat, 8 Bab Materi Bacaan, dan pembahasan tiap opsi A–E.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <Link to={PATHS.ikm} className="qz-btn qz-btn-secondary" style={{ flex: 1, textDecoration: 'none' }}>
                    Mulai Latihan IKM →
                  </Link>
                  <Link to={PATHS.ikmMateri} className="qz-row-link">
                    <i className="fa-solid fa-book-open" aria-hidden="true" /> Materi 8 TM
                  </Link>
                </div>
              </article>

              <article className="anfis-mode-card anfis-mode-card--fast">
                <div>
                  <div className="anfis-mode-top">
                    <span className="anfis-mode-ico" aria-hidden="true">
                      <i className="fa-solid fa-apple-whole" />
                    </span>
                    <span className="anfis-mode-tag">UAS SEM 1 · 200 SOAL + SVG</span>
                  </div>
                  <h2 className="anfis-mode-title">Ilmu Gizi</h2>
                  <p className="anfis-mode-desc">
                    200 soal UAS Semester 1 lintas 5 topik (Air &amp; Mineral Mikro, TKPI/DKBM/%BDD &amp; DBMP, PGS &amp; Isi Piringku, Label ING PerBPOM, Triple Burden &amp; Defisiensi) dengan 80 ilustrasi SVG vektor.
                  </p>
                </div>
                <Link to={PATHS.ilmuGizi} className="qz-btn qz-btn-secondary" style={{ textDecoration: 'none' }}>
                  Buka Ilmu Gizi (200 Soal) →
                </Link>
              </article>

              <article className="anfis-mode-card anfis-mode-card--fast">
                <div>
                  <div className="anfis-mode-top">
                    <span className="anfis-mode-ico" aria-hidden="true">
                      <i className="fa-solid fa-heart-pulse" />
                    </span>
                    <span className="anfis-mode-tag">UAS SEM 1 · 200 SOAL 3D/2D</span>
                  </div>
                  <h2 className="anfis-mode-title">Anatomi &amp; Fisiologi (ANFIS)</h2>
                  <p className="anfis-mode-desc">
                    200 soal HOTS 7 bagian sistem organ &amp; histologi usus besar dengan pilihan Mode 3D Interaktif maupun Mode Cepat 2D.
                  </p>
                </div>
                <Link to={PATHS.anfis} className="qz-btn qz-btn-secondary" style={{ textDecoration: 'none' }}>
                  Buka ANFIS (200 Soal) →
                </Link>
              </article>
            </div>
          </div>
        ) : (
        <>
        {/* ── Pengumuman Mendesak UAS Komdas ── */}
        <KomdasUasUrgentBanner />

        {/* ── Hero + Countdown Ujian Terdekat ── */}
        <section className={`uas-hero-grid${showCountdown ? '' : ' uas-hero-grid--single'}`} aria-label="Ringkasan UAS">
          <div className="uas-hero-card">
            <div>
              <span className="uas-hero-kicker">
                <i className="fa-solid fa-graduation-cap" aria-hidden="true" /> Quiziz · Pusat UAS &amp; Arsip UTS
              </span>
              <h1 className="uas-hero-title">Persiapan UAS Keperawatan</h1>
              <CollapsibleDesc label="Lihat ringkasan UAS" closeLabel="Tutup ringkasan">
                <p className="uas-hero-lead" style={{ margin: 0 }}>
                  Jadwal resmi UAS Desember 2026 lengkap dengan hitung mundur <strong>Sesi 1 (Kelas A &amp; B)</strong> dan{' '}
                  <strong>Sesi 2 (Kelas C &amp; D)</strong>. <strong>KesGlob (805 soal · TM 1–15)</strong>, <strong>Komdas (850 soal)</strong>, <strong>FTK (810 soal + Potret Tokoh)</strong>, <strong>IBD (1.150 soal + 3D/2D)</strong>, dan <strong>KDK (675 soal sesuai Kisi-Kisi Resmi Dosen · 7 Materi &amp; 41 Butir)</strong> siap dipakai belajar &amp; simulasi. Setelah countdown selesai, catat nilaimu di brankas pribadi &amp; pamerkan ke IG Story!
                </p>
              </CollapsibleDesc>
            </div>
            <div className="uas-hero-actions">
              <Link to="/quiziz/kesglob" className="qz-btn qz-btn-primary">
                <i className="fa-solid fa-earth-asia" aria-hidden="true" /> UAS KesGlob (620 Soal)
              </Link>
              <Link to={PATHS.uasKomdas} className="qz-row-link">
                <i className="fa-solid fa-comments" aria-hidden="true" /> UAS Komdas (850 Soal)
              </Link>
              <Link to={PATHS.uasFtk} className="qz-row-link">
                <i className="fa-solid fa-stethoscope" aria-hidden="true" /> UAS FTK (Kisi-Kisi)
              </Link>
              <Link to={PATHS.riwayat} className="qz-row-link">
                <i className="fa-solid fa-clock-rotate-left" aria-hidden="true" /> Riwayat &amp; Refleksi
              </Link>
              <button
                type="button"
                className="qz-row-link"
                onClick={() => handleScrollToBottomVault('all', true)}
                data-testid="hero-open-uas-share-btn"
              >
                <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" /> Pamer Nilai UAS (IG Story) ↓
              </button>
              <UasCountdownToggleBtn show={showCountdown} onToggle={toggleCountdown} />
              {isAdmin && !showCountdown && (
                <button
                  type="button"
                  className="qz-row-link"
                  onClick={openEditor}
                >
                  <i className="fa-solid fa-calendar-pen" aria-hidden="true" /> {editOpen ? 'Tutup Jadwal' : 'Atur Jadwal'}
                </button>
              )}
            </div>
          </div>

          {showCountdown && (
          <div className="uas-hero-card uas-hero-card--accent" aria-live="polite">
            <div>
              <span className="uas-hero-kicker">
                <i className="fa-solid fa-clock" aria-hidden="true" />{' '}
                {nextExam
                  ? `Ujian Terdekat · ${activeSessionMeta.label} (${activeSessionMeta.classes})`
                  : `Status UAS · ${activeSessionMeta.label} (${activeSessionMeta.classes})`}
              </span>
              {nextExam ? (
                <>
                  <div className="uas-next-subject">
                    <Ico e={nextExam.icon} /> {nextExam.name}
                  </div>
                  <div className="uas-next-date">
                    {nextExam.dateIso
                      ? `${nextExam.dayLabel} · ${nextExam.activeTime || formatExamDate(nextExam.dateIso)}`
                      : formatExamDate(nextExam.dateIso)}
                  </div>
                </>
              ) : (
                <>
                  <div className="uas-next-subject">Semua UAS Terjadwal Selesai</div>
                  <div className="uas-next-date">
                    Semua mata kuliah terjadwal sudah selesai · Catat nilaimu di brankas rapot di bawah!
                  </div>
                </>
              )}
            </div>

            {nextExam ? (
              nextExam.countdown.state === 'upcoming' ? (
                <div className="uas-cd-grid" aria-label="Hitung mundur ujian terdekat">
                  <div className="uas-cd-cell">
                    <span className="uas-cd-num">{nextExam.countdown.days}</span>
                    <span className="uas-cd-lbl">Hari</span>
                  </div>
                  <div className="uas-cd-cell">
                    <span className="uas-cd-num">{pad2(nextExam.countdown.hours)}</span>
                    <span className="uas-cd-lbl">Jam</span>
                  </div>
                  <div className="uas-cd-cell">
                    <span className="uas-cd-num">{pad2(nextExam.countdown.minutes)}</span>
                    <span className="uas-cd-lbl">Menit</span>
                  </div>
                  <div className="uas-cd-cell">
                    <span className="uas-cd-num">{pad2(nextExam.countdown.seconds)}</span>
                    <span className="uas-cd-lbl">Detik</span>
                  </div>
                </div>
              ) : (
                <div className="uas-next-subject">
                  {nextExam.countdown.state === 'ongoing' ? 'Ujian Sedang Berlangsung!' : 'Jadwal Sesi Ini Selesai'}
                </div>
              )
            ) : null}

            <div className="uas-hero-actions">
              {nextExam ? (
                <button
                  type="button"
                  className="bn-btn"
                  style={{ color: 'var(--on-accent)', borderColor: 'color-mix(in srgb, var(--on-accent) 45%, transparent)' }}
                  onClick={() => navigate(nextExam.to)}
                >
                  Buka {nextExam.short} →
                </button>
              ) : (
                <button
                  type="button"
                  className="bn-btn"
                  style={{ color: 'var(--on-accent)', borderColor: 'color-mix(in srgb, var(--on-accent) 45%, transparent)' }}
                  onClick={() => handleScrollToBottomVault('all', false)}
                >
                  Catat Nilai UAS ↓
                </button>
              )}
              {isAdmin && (
                <button
                  type="button"
                  className="bn-btn"
                  style={{ color: 'var(--on-accent)', borderColor: 'color-mix(in srgb, var(--on-accent) 45%, transparent)' }}
                  onClick={openEditor}
                >
                  <i className="fa-solid fa-calendar-pen" aria-hidden="true" /> {editOpen ? 'Tutup Jadwal' : 'Atur Jadwal'}
                </button>
              )}
            </div>
          </div>
          )}
        </section>

        {/* ── Panel Admin: Atur Tanggal & Jam Jadwal UAS Live ── */}
        {isAdmin && editOpen && (
          <form className="uas-admin-sched" onSubmit={handleSaveSchedule}>
            <div className="uas-sec-head">
              <div>
                <h2 className="uas-sec-title">
                  Atur Jadwal UAS · {activeSessionMeta.label} ({activeSessionMeta.classes})
                </h2>
                <p className="uas-sec-sub">
                  Ubah tanggal &amp; jam mulai (WIB) untuk {activeSessionMeta.label}. Pilih tab Sesi di bawah untuk mengedit sesi lainnya.
                </p>
              </div>
              <button type="submit" className="qz-btn qz-btn-primary">Simpan Jadwal</button>
            </div>
            <div className="uas-admin-grid">
              {subjectsWithSchedule.map((s) => (
                <div key={s.slug} className="uas-admin-field">
                  <label htmlFor={`sched-${s.slug}`}>{s.name}</label>
                  <input
                    id={`sched-${s.slug}`}
                    type="datetime-local"
                    value={draftDates[s.slug] || ''}
                    onChange={(e) => setDraftDates((prev) => ({ ...prev, [s.slug]: e.target.value }))}
                  />
                </div>
              ))}
            </div>
            {saveMsg && <p className="uas-sec-sub" style={{ color: 'var(--accent-text)', fontWeight: 600 }}>{saveMsg}</p>}
          </form>
        )}

        {/* ── Daftar 8 Mata Kuliah UAS + Pemilih Sesi & Live Countdown ── */}
        <section aria-labelledby="uas-list-heading">
          <div className="uas-sec-head" style={{ marginBottom: 14 }}>
            <div>
              <h2 id="uas-list-heading" className="uas-sec-title">Jadwal &amp; Mata Kuliah UAS</h2>
              <p className="uas-sec-sub">
                Pilih sesi kelasmu agar seluruh countdown otomatis menyesuaikan jam ujianmu (WIB). Klik tombol <strong>Pamer IG Story / Catat Nilai ↓</strong> di kartu matkul untuk langsung turun ke brankas rapot &amp; studio IG Story di bawah.
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <UasCountdownToggleBtn show={showCountdown} onToggle={toggleCountdown} />
              {showCountdown && (
                <div className="uas-session-switch" role="group" aria-label="Pilih sesi ujian UAS">
                  {UAS_SESSION_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className="uas-session-btn"
                      aria-pressed={session === opt.id}
                      onClick={() => handleSelectSession(opt.id)}
                    >
                      <span>{opt.label}</span>
                      <small>({opt.classes})</small>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="uas-subj-grid">
            {orderedSubjects.map((s) => {
              const isOngoing = s.countdown.state === 'ongoing';
              const isExamDone = s.countdown.state === 'done';
              const isUnset = s.countdown.state === 'unset';
              const urgent = s.countdown.state === 'upcoming' && s.countdown.days <= 3;
              const savedSubjScore = scoreVault[s.slug];

              const statusText = isExamDone
                ? 'Ujian Selesai'
                : isOngoing
                  ? 'Sedang Ujian'
                  : isUnset
                    ? 'Jadwal Menyusul'
                    : s.statusLabel;

              return (
                <article
                  key={s.slug}
                  className={`uas-subj-card ${isExamDone ? 'uas-subj-card--done' : 'uas-subj-card--upcoming'}`}
                >
                  <div className="uas-subj-top">
                    <div className="uas-subj-id">
                      <span className="uas-subj-ico" aria-hidden="true"><Ico e={s.icon} /></span>
                      <div>
                        <h3 className="uas-subj-name">{s.name}</h3>
                        <CollapsibleDesc label="Lihat cakupan materi" closeLabel="Tutup cakupan">
                          <p className="uas-subj-scope" style={{ margin: 0 }}>{s.scope}</p>
                        </CollapsibleDesc>
                      </div>
                    </div>
                    <span className={`uas-pill${isExamDone ? ' uas-pill--done' : s.statusReady ? ' uas-pill--accent' : ''}`}>
                      {statusText}
                    </span>
                  </div>

                  {/* Jadwal + Countdown Realtime (tampil hanya saat toggle aktif) */}
                  {showCountdown && (
                    <>
                      <div className="uas-sched-bar">
                        <span className="uas-sched-date">
                          <i className="fa-solid fa-calendar-day" aria-hidden="true" />
                          {s.dateIso ? formatExamDate(s.dateIso) : s.dayLabel}
                        </span>
                        <span
                          className={`uas-sched-timer${urgent ? ' uas-sched-timer--urgent' : (isExamDone || isUnset) ? ' uas-sched-timer--done' : ''}`}
                        >
                          {formatMiniTimer(s.countdown)}
                        </span>
                      </div>

                      {/* Info Sesi 1 (Kelas A & B) dan Sesi 2 (Kelas C & D) tanpa nomor absen */}
                      {s.sesi1Time && s.sesi2Time && (
                        <div className="uas-session-strip" aria-label={`Jam sesi ${s.name}`}>
                          <div className={`uas-session-chip${session === '1' ? ' is-active' : ''}`}>
                            <strong>Sesi 1 · Kelas A &amp; B</strong>
                            <span>{s.sesi1Time}</span>
                          </div>
                          <div className={`uas-session-chip${session === '2' ? ' is-active' : ''}`}>
                            <strong>Sesi 2 · Kelas C &amp; D</strong>
                            <span>{s.sesi2Time}</span>
                          </div>
                        </div>
                      )}
                    </>
                  )}

                  {/* Aksi cepat per matkul + Tombol Turun ke Brankas Nilai & Pamer IG Story di Bawah */}
                  <div className="uas-subj-foot">
                    <div className="uas-subj-links">
                      <Link to={s.to} className="qz-btn qz-btn-primary">
                        {s.ctaLabel} →
                      </Link>
                      {s.materiTo && s.materiTo !== s.to && (
                        <Link to={s.materiTo} className="qz-row-link">
                          Materi
                        </Link>
                      )}
                      {s.utsTo && s.utsTo !== s.to && (
                        <Link to={s.utsTo} className="qz-row-link">
                          Arsip UTS
                        </Link>
                      )}
                      {s.extraTo && (
                        <Link to={s.extraTo} className="qz-row-link">
                          {s.extraLabel || 'Anatomy Structured (Beta)'}
                        </Link>
                      )}
                      <button
                        type="button"
                        className="uv-btn-share"
                        onClick={() => handleScrollToBottomVault(s.slug, false)}
                        data-testid={`card-jump-pamer-btn-${s.slug}`}
                      >
                        <i className="fa-brands fa-instagram" aria-hidden="true" />
                        <span>
                          {savedSubjScore
                            ? `Nilai: ${savedSubjScore.score} (${savedSubjScore.letter}) · Pamer IG ↓`
                            : 'Catat Nilai & Pamer IG ↓'}
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ── Kartu Fitur Pendukung: OSCE Komunikasi & Arsip Bank Soal UTS ── */}
        <section className="uas-feature-grid" aria-label="Fitur latihan tambahan">
          <button type="button" className="bn-card qz-link-card osce-entry-card" onClick={() => navigate(PATHS.osce)}>
            <span style={{ fontSize: '1.5rem' }}><i className="fa-solid fa-comments" aria-hidden="true" /></span>
            <span>
              <b style={{ fontWeight: 600 }}>Simulasi OSCE Komunikasi <span className="qz-chip osce-entry-badge">Aktif</span></b>
              <small>Latihan praktikum Komdas, solo atau berdua (multiplayer)</small>
            </span>
            <span className="qz-go">→</span>
          </button>

          <button type="button" className="bn-card qz-link-card" onClick={() => navigate('/anatomy-lab')}>
            <span style={{ fontSize: '1.5rem' }}><i className="fa-solid fa-cube" aria-hidden="true" /></span>
            <span>
              <b style={{ fontWeight: 600 }}>Anatomy Structured <span className="qz-chip osce-entry-badge">Beta · 3D</span></b>
              <small>Model 3D tubuh manusia (Open Anatomy 3D), 9 sistem praktikum IBD, kamus &amp; simulasi ujian</small>
            </span>
            <span className="qz-go">→</span>
          </button>

          <button type="button" className="bn-card qz-link-card" onClick={() => navigate(PATHS.uasUts)}>
            <span style={{ fontSize: '1.5rem' }}><i className="fa-solid fa-box-archive" aria-hidden="true" /></span>
            <span>
              <b style={{ fontWeight: 600 }}>Arsip Bank Soal UTS <span className="qz-chip osce-entry-badge">750 Soal</span></b>
              <small>Komdas (150+50) · IBD (200+50) · KesGlob (100+50) · FTK BAB 1–6 (100+50)</small>
            </span>
            <span className="qz-go">→</span>
          </button>

          <button type="button" className="bn-card qz-link-card" onClick={() => navigate('/quiziz/bahasainggris?pack=combos')}>
            <span style={{ fontSize: '1.5rem' }}><i className="fa-solid fa-language" aria-hidden="true" /></span>
            <span>
              <b style={{ fontWeight: 600 }}>Latihan Bahasa Inggris &amp; Combo SVG <span className="qz-chip osce-entry-badge">Non-UAS · Pengayaan</span></b>
              <small>Latihan mandiri format dosen (Combos 60 + Reading/AACN/RTM 50 + Non-FKEP) — bukan komponen/jadwal UAS</small>
            </span>
            <span className="qz-go">→</span>
          </button>
        </section>

        {/* ── Brankas Nilai UAS & Rapot 2026–2030 (Cloud Supabase + Lokal) + Studio Pamer IG Story di Bawah ── */}
        <UasScoreVaultSection
          subjects={subjectsWithSchedule}
          vault={scoreVault}
          activeTermCode={activeTermCode}
          onSelectTermCode={setActiveTermCode}
          allTermsRapot={allTermsRapot}
          cloudSyncStatus={cloudSyncStatus}
          user={user}
          onManualCloudSync={handleManualCloudSync}
          onSaveScore={handleSaveUasScore}
          onDeleteScore={handleDeleteUasScore}
          onOpenShareModal={handleOpenShare}
          focusedSlug={focusedVaultSlug}
          selectedStudioSlug={shareModalSlug === 'all' ? null : shareModalSlug}
          defaultName={user?.displayName || ''}
        />

        {/* ── Disclaimer AI ── */}
        <p className="qz-aibar">
          <i className="fa-solid fa-robot" aria-hidden="true" />
          <span>
            <b>Disclaimer AI:</b> seluruh bank soal UAS, per-TM/BAB, dan arsip UTS disusun berbasis buku &amp; PPT kuliah dengan bantuan AI.
            Soal yang dijawab salah otomatis diulang <strong>2×</strong> (di pertengahan &amp; menjelang akhir) agar materi lebih mudah diingat.
          </span>
        </p>

        <div className="qz-section"><SubjectComments subjectKey="quizizUas" user={user} /></div>
        <div className="qz-section"><SaranWebsite user={user} /></div>
        </>
        )}
        </SemesterPicker>
      </div>
    </QuizShell>
  );
}
