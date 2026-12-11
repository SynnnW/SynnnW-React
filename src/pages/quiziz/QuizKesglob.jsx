// src/pages/quiziz/QuizKesglob.jsx — route: /quiziz/kesglob
// Hub lengkap Kesehatan Global (KesGlob) UAS, Per-TM (TM 1–7 & TM 9–15), dan Arsip UTS:
//   1. UAS TM 9–15 (150 Soal Bahan Belajar Studi Kasus + 50 Soal Simulasi Ujian 50 Menit C4–C5)
//   2. Latsol Per TM (14 TM × 30 Soal = 420 Soal) — tiap TM ranking terpisah + link baca materi visual SVG
//   3. Arsip UTS KesGlob (100 Soal Belajar + 50 Soal Simulasi)
// Semua paket berjalan di QuizEngine dengan sistem pengulangan 2× untuk soal salah, acak opsi A–E, & Print Studio.
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { doc, onSnapshot } from '@/lib/firestoreCompat';
import QuizShell from '../../components/quiz/QuizShell';
import QuizEngine from '../../components/quiz/QuizEngine';
import PrintStudioModal from '../../components/quiz/PrintStudioModal';
import CourseWorkspace from '../../components/quiz/CourseWorkspace';
import CollapsibleDesc from '../../components/quiz/CollapsibleDesc';
import QuickRecallPanel from '../../components/quiz/QuickRecallPanel';
import { UasCountdownToggleBtn, useUasCountdownVisible } from '../../components/quiz/useUasCountdownVisible';
import { AiDisclaimer } from '../../components/quiz/AiDisclaimer';
import { quizDb } from '../../components/quiz/useQuizAuth';
import { chapters as KESGLOB_CHAPTERS } from '../../data/quiziz/kesglob/manifest';
import {
  soalPerTM,
  questionsUAS150,
  questionsUAS50,
} from '../../data/quiziz/kesglob/kesglobBank620';
import { KESGLOB_QUICK_RECALL, kesglobUas35Hard } from '../../data/quiziz/kesglob/recallAndUas35';
import { questions as all100Raw } from '../../data/100soal';
import { questions as all50Raw } from '../../data/50soal';
import {
  UAS_SCHEDULE_DOC,
  UAS_SCHEDULE_LS_KEY,
  UAS_SESSION_CHANGE_EVENT,
  UAS_SESSION_OPTIONS,
  UAS_SUBJECTS,
  formatExamDate,
  getCountdownParts,
  getSavedUasSession,
  getSubjectExamIso,
  getSubjectSessionTime,
  saveUasSession,
} from '../../data/quiziz/uasSchedule';
import { PATHS, babPath } from '../../data/quiziz/routes';
import '../../styles/quizGlass.css';
import '../../styles/quizUas.css';

const KESGLOB_TM_META = Object.fromEntries(
  KESGLOB_CHAPTERS.map((c) => [
    c.tm,
    {
      materiTag: `${c.tmLabel} · ${c.title}`,
      materiSub: c.scope === 'uas' ? 'Cakupan UAS (TM 9–15)' : 'Cakupan UTS (TM 1–7)',
    },
  ])
);

const normalizeQ = (q, idx) => {
  const tmNum = typeof q.tm === 'number' ? q.tm : Number(String(q.tm || '').replace(/\D+/g, '')) || null;
  const mapped = tmNum ? KESGLOB_TM_META[tmNum] : null;
  return {
    ...q,
    id: q.id ?? idx + 1,
    text: q.text ?? q.question,
    correct: q.correct ?? q.correctIndex,
    materiTag: q.materiTag || mapped?.materiTag || '',
    materiSub: q.materiSub || q.topic || mapped?.materiSub || '',
  };
};

const KESGLOB_UTS_100 = all100Raw
  .filter((q) => q.id >= 1 && q.id <= 100)
  .map((q, i) => normalizeQ({ ...q, id: i + 1 }, i));
const KESGLOB_UTS_50 = all50Raw
  .filter((q) => q.id >= 1 && q.id <= 50)
  .map((q, i) => normalizeQ({ ...q, id: i + 1 }, i));

const pad2 = (n) => String(Math.max(0, n)).padStart(2, '0');
const KESGLOB_SUBJ = UAS_SUBJECTS.find((s) => s.slug === 'kesglob');

export default function QuizKesglob() {
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') || 'uas'; // 'uas' | 'pertm' | 'uts'
  const [scopeFilter, setScopeFilter] = useState('all'); // 'all' | 'uas' | 'uts'
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [choiceModal, setChoiceModal] = useState(null);

  const [session, setSession] = useState(getSavedUasSession);
  const [showCountdown, toggleCountdown] = useUasCountdownVisible();
  const handleSelectSession = (id) => setSession(saveUasSession(id));
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onSync = (ev) => setSession(ev?.detail?.session === '2' ? '2' : getSavedUasSession());
    window.addEventListener(UAS_SESSION_CHANGE_EVENT, onSync);
    return () => window.removeEventListener(UAS_SESSION_CHANGE_EVENT, onSync);
  }, []);
  const activeSessionMeta = UAS_SESSION_OPTIONS.find((o) => o.id === session) || UAS_SESSION_OPTIONS[0];

  const [nowMs, setNowMs] = useState(() => Date.now());
  const [overrides, setOverrides] = useState(() => {
    try { return JSON.parse(localStorage.getItem(UAS_SCHEDULE_LS_KEY) || '{}'); }
    catch { return {}; }
  });

  useEffect(() => {
    const unsub = onSnapshot(
      doc(quizDb, UAS_SCHEDULE_DOC.collection, UAS_SCHEDULE_DOC.docId),
      (snap) => {
        if (snap.exists() && snap.data()?.dates) {
          setOverrides(snap.data().dates);
        }
      },
      () => {}
    );
    return unsub;
  }, []);

  const examDateIso = useMemo(
    () => getSubjectExamIso(KESGLOB_SUBJ, session, overrides),
    [session, overrides]
  );
  const examTimeLabel = getSubjectSessionTime(KESGLOB_SUBJ, session);
  const countdown = useMemo(() => getCountdownParts(examDateIso, nowMs), [examDateIso, nowMs]);

  useEffect(() => {
    if (activeQuiz || (countdown.state !== 'upcoming' && countdown.state !== 'ongoing')) return undefined;
    const id = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(id);
  }, [activeQuiz, countdown.state]);

  const setTab = (nextTab) => {
    setParams(nextTab === 'uas' ? {} : { tab: nextTab }, { replace: true });
  };

  const filteredChapters = useMemo(() => {
    if (scopeFilter === 'uas') return KESGLOB_CHAPTERS.filter((c) => c.scope === 'uas');
    if (scopeFilter === 'uts') return KESGLOB_CHAPTERS.filter((c) => c.scope === 'uts');
    return KESGLOB_CHAPTERS;
  }, [scopeFilter]);

  /* ── Launchers ke QuizEngine ── */
  const startKesglobUas = (initialType = 'uas150', initialTab = 'mulai') => {
    setActiveQuiz({
      key: 'kesglob_uas',
      title: 'Kesehatan Global UAS · TM 9–15',
      abbr: 'KesGlob · UAS',
      desc: 'Bank soal studi kasus C3–C5 UAS Kesehatan Global (TM 9–15: 150 Soal Bahan Belajar + 50 Soal Simulasi 50 Menit) dengan pengulangan 2× untuk soal salah.',
      storagePrefix: 'qz_kesglob_uas',
      initialType,
      initialTab,
      types: [
        {
          key: 'uas150',
          icon: '📖',
          label: 'Bahan Belajar UAS KesGlob (150 Soal · TM 9–15)',
          soalCount: questionsUAS150.length,
          desc: '150 soal studi kasus mendalam TM 9–15 yang mengaitkan skenario lapangan dengan istilah ilmiah & metode intervensi Kesehatan Global.',
          typeClass: 'qz-type-learn',
          badgeBg: 'color-mix(in srgb, var(--accent) 12%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--accent) 40%, transparent)',
          badgeColor: 'var(--accent-text)',
          badgeLabel: 'BELAJAR · 150 SOAL (TM 9–15)',
        },
        {
          key: 'uas35',
          icon: '⚡',
          label: '35 Soal UAS Sulit Ringkas (TM 9–15)',
          soalCount: kesglobUas35Hard.length,
          hardModeMinutes: 40,
          desc: '35 soal HOTS C4–C5 (5 soal × 7 TM UAS), opsi A–E seimbang & label bagian materi TM jelas di tiap soal.',
          typeClass: 'qz-type-practice',
          badgeBg: 'color-mix(in srgb, var(--warn) 14%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--warn) 44%, transparent)',
          badgeColor: 'var(--warn)',
          badgeLabel: 'HOTS RINGKAS · 35 SOAL',
        },
        {
          key: 'uas50',
          icon: '⏱️',
          label: 'Simulasi Latihan UAS KesGlob (50 Soal · 50 Menit)',
          soalCount: questionsUAS50.length,
          hardModeMinutes: 50,
          desc: '50 soal studi kasus integratif tingkat sulit (C4–C5) dari TM 9–15 dalam waktu 50 menit (Timed Mode) atau Unlimited.',
          typeClass: 'qz-type-practice',
          badgeBg: 'color-mix(in srgb, var(--warn) 12%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--warn) 40%, transparent)',
          badgeColor: 'var(--warn)',
          badgeLabel: 'SIMULASI · 50 SOAL / 50 MENIT',
        },
      ],
      getQuestions: (_, type) => (
        type === 'uas35'
          ? kesglobUas35Hard.map(normalizeQ)
          : type === 'uas150'
            ? questionsUAS150.map(normalizeQ)
            : questionsUAS50.map(normalizeQ)
      ),
    });
  };

  const startTmQuiz = (chapter, initialTab = 'mulai') => {
    const qs = (soalPerTM[chapter.id] || []).map(normalizeQ);
    setActiveQuiz({
      key: `kesglob_${chapter.id}`,
      title: `KesGlob · ${chapter.tmLabel} — ${chapter.title}`,
      abbr: `KesGlob · ${chapter.tmLabel}`,
      desc: `${qs.length} soal studi kasus C3–C5 ${chapter.tmLabel} dengan pengulangan 2× untuk soal salah & pemetaan istilah ilmiah.`,
      storagePrefix: `qz_kesglob_${chapter.id}`,
      materiUrl: babPath('kesglob', 'materi', chapter.materiId),
      initialType: 'tm30',
      initialTab,
      types: [
        {
          key: 'tm30',
          icon: '📝',
          label: `Latsol ${chapter.tmLabel} (${chapter.scope.toUpperCase()})`,
          soalCount: qs.length,
          desc: `${qs.length} soal studi kasus ${chapter.title}. Soal salah diulang 2× di tengah & akhir sesi.`,
          typeClass: 'qz-type-learn',
          badgeBg: 'color-mix(in srgb, var(--accent) 12%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--accent) 40%, transparent)',
          badgeColor: 'var(--accent-text)',
          badgeLabel: `${chapter.tmLabel} · ${qs.length} SOAL`,
        },
      ],
      getQuestions: () => qs,
    });
  };

  const startKesglobUts = (initialType = 'uts100', initialTab = 'mulai') => {
    setActiveQuiz({
      key: 'uts_kesglob',
      title: 'Arsip UTS Kesehatan Global · TM 1–7',
      abbr: 'KesGlob · UTS',
      desc: 'Bank soal Arsip UTS Kesehatan Global (100 Soal Bahan Belajar + 50 Soal Simulasi UTS).',
      storagePrefix: 'qz_uts_kesglob',
      initialType,
      initialTab,
      types: [
        {
          key: 'uts100',
          icon: '📖',
          label: 'Bahan Belajar UTS KesGlob (100 Soal)',
          soalCount: KESGLOB_UTS_100.length,
          desc: '100 soal komprehensif TM 1–7 mencakup konsep dasar, indikator GHO/DALY, SDOH, penyakit menular/PTM, AMR/IPC, daur hidup, dan PHC/UHC.',
          typeClass: 'qz-type-learn',
          badgeBg: 'color-mix(in srgb, var(--accent) 12%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--accent) 40%, transparent)',
          badgeColor: 'var(--accent-text)',
          badgeLabel: 'UTS · 100 SOAL',
        },
        {
          key: 'uts50',
          icon: '⏱️',
          label: 'Simulasi UTS KesGlob (50 Soal)',
          soalCount: KESGLOB_UTS_50.length,
          desc: '50 soal simulasi ujian UTS Kesehatan Global berstandar HOTS.',
          typeClass: 'qz-type-practice',
          badgeBg: 'color-mix(in srgb, var(--warn) 12%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--warn) 40%, transparent)',
          badgeColor: 'var(--warn)',
          badgeLabel: 'UTS · 50 SOAL',
        },
      ],
      getQuestions: (_, type) => (type === 'uts100' ? KESGLOB_UTS_100 : KESGLOB_UTS_50),
    });
  };

  /* ── Prompt Online vs Offline Print ── */
  const promptKesglobUas = (type, directPrint = false) => {
    const is150 = type === 'uas150';
    const is35 = type === 'uas35';
    const qs = (is35 ? kesglobUas35Hard : is150 ? questionsUAS150 : questionsUAS50).map(normalizeQ);
    setChoiceModal({
      key: `kesglob_${type}_${directPrint ? 'p' : 'c'}`,
      showChoiceFirst: !directPrint,
      title: is35
        ? '35 Soal UAS Sulit Ringkas Kesehatan Global (HOTS · 5 Soal × 7 TM)'
        : is150
          ? 'Bahan Belajar UAS Kesehatan Global (150 Soal · TM 9–15)'
          : 'Simulasi Latihan UAS Kesehatan Global (50 Soal · 50 Menit · TM 9–15)',
      subtitle: 'Kesehatan Global · Studi Kasus & Pemetaan Istilah Ilmiah TM 9–15',
      questions: qs,
      onStartOnline: () => startKesglobUas(type, 'mulai'),
    });
  };

  const promptTmQuiz = (chapter, directPrint = false) => {
    const qs = (soalPerTM[chapter.id] || []).map(normalizeQ);
    setChoiceModal({
      key: `kesglob_${chapter.id}_${directPrint ? 'p' : 'c'}`,
      showChoiceFirst: !directPrint,
      title: `KesGlob · ${chapter.tmLabel} — ${chapter.title}`,
      subtitle: `Latsol Per TM (${chapter.scope.toUpperCase()}) · ${qs.length} Soal Studi Kasus`,
      questions: qs,
      onStartOnline: () => startTmQuiz(chapter, 'mulai'),
    });
  };

  const promptKesglobUts = (type, directPrint = false) => {
    const is100 = type === 'uts100';
    const qs = is100 ? KESGLOB_UTS_100 : KESGLOB_UTS_50;
    setChoiceModal({
      key: `kesglob_${type}_${directPrint ? 'p' : 'c'}`,
      showChoiceFirst: !directPrint,
      title: is100 ? 'Bahan Belajar UTS Kesehatan Global (100 Soal)' : 'Simulasi UTS Kesehatan Global (50 Soal)',
      subtitle: 'Kesehatan Global · Arsip UTS TM 1–7',
      questions: qs,
      onStartOnline: () => startKesglobUts(type, 'mulai'),
    });
  };

  if (activeQuiz) {
    return (
      <QuizEngine
        key={`${activeQuiz.key}_${activeQuiz.initialType}_${activeQuiz.initialTab || 'mulai'}`}
        subjects={[{
          key: activeQuiz.key,
          icon: '🌍',
          name: activeQuiz.title,
          abbr: activeQuiz.abbr,
          available: true,
          color: 'var(--accent-text)',
          gradient: 'var(--accent)',
          desc: activeQuiz.desc,
          materiLabel: 'Baca Materi KesGlob',
          materiUrl: activeQuiz.materiUrl || '/quiziz/kesglob/materi',
        }]}
        quizTypes={activeQuiz.types}
        storagePrefix={activeQuiz.storagePrefix}
        questionGetter={activeQuiz.getQuestions}
        initialSubject={activeQuiz.key}
        initialType={activeQuiz.initialType}
        initialTab={activeQuiz.initialTab || 'mulai'}
        onExit={() => setActiveQuiz(null)}
      />
    );
  }

  return (
    <QuizShell maxWidth={1120}>
      <CourseWorkspace slug="kesglob" active="latsol">
        <div className="uas-page">
          <AiDisclaimer />

          {/* ── Hero KesGlob UAS & Per-TM + Live Countdown ── */}
          <section className={`uas-hero-grid${showCountdown ? '' : ' uas-hero-grid--single'}`}>
            <div className="uas-hero-card">
              <div>
                <span className="uas-hero-kicker">
                  <i className="fa-solid fa-earth-asia" aria-hidden="true" /> Kesehatan Global · Bank Soal Lengkap (770 Soal)
                </span>
                <h1 className="uas-hero-title">Kesehatan Global (TM 1–15 &amp; UAS)</h1>
                <CollapsibleDesc label="Lihat rincian bank soal" closeLabel="Tutup rincian">
                  <p className="uas-hero-lead" style={{ margin: 0 }}>
                    Bank soal studi kasus C3–C5 berbasis RTM, PPT dosen TM 1–15, dan analisis silang lintas konsep:{' '}
                    <strong>150 soal Bahan Belajar UAS (TM 9–15)</strong>,{' '}
                    <strong>50 soal Simulasi UAS (50 Menit · C4–C5 ekstra menantang)</strong>,{' '}
                    <strong>420 soal Per-TM (14 TM × 30 soal: TM 1–7 &amp; TM 9–15)</strong>, serta{' '}
                    <strong>150 soal Arsip UTS</strong>. Pembahasan ditulis santai, to-the-point, dan unik di tiap nomor.
                  </p>
                </CollapsibleDesc>
              </div>
              <div className="uas-hero-actions">
                <button
                  type="button"
                  className="qz-btn qz-btn-primary"
                  onClick={() => promptKesglobUas('uas35', false)}
                >
                  <i className="fa-solid fa-bolt" aria-hidden="true" /> Mulai 35 Soal UAS Sulit →
                </button>
                <button
                  type="button"
                  className="qz-row-link"
                  onClick={() => setTab('ringkas')}
                >
                  <i className="fa-solid fa-highlighter" aria-hidden="true" /> Bacaan Mengingat (TM 9–15)
                </button>
                <Link to="/quiziz/kesglob/materi" className="qz-row-link">
                  <i className="fa-solid fa-diagram-project" aria-hidden="true" /> Materi PPT Dosen (14 TM)
                </Link>
                <UasCountdownToggleBtn show={showCountdown} onToggle={toggleCountdown} />
                <Link to={PATHS.uas} className="qz-row-link">← Pusat UAS</Link>
              </div>
            </div>

            {showCountdown && (
            <div className="uas-hero-card uas-hero-card--accent" aria-live="polite">
              <div>
                <span className="uas-hero-kicker">
                  <i className="fa-solid fa-clock" aria-hidden="true" /> Countdown UAS KesGlob · {activeSessionMeta.label} ({activeSessionMeta.classes})
                </span>
                <div className="uas-next-subject">Jadwal Ujian Kesehatan Global</div>
                <div className="uas-next-date">
                  {KESGLOB_SUBJ?.dayLabel} · {examTimeLabel || formatExamDate(examDateIso)}
                </div>
              </div>
              {countdown.state === 'upcoming' ? (
                <div className="uas-cd-grid">
                  <div className="uas-cd-cell">
                    <span className="uas-cd-num">{countdown.days}</span>
                    <span className="uas-cd-lbl">Hari</span>
                  </div>
                  <div className="uas-cd-cell">
                    <span className="uas-cd-num">{pad2(countdown.hours)}</span>
                    <span className="uas-cd-lbl">Jam</span>
                  </div>
                  <div className="uas-cd-cell">
                    <span className="uas-cd-num">{pad2(countdown.minutes)}</span>
                    <span className="uas-cd-lbl">Menit</span>
                  </div>
                  <div className="uas-cd-cell">
                    <span className="uas-cd-num">{pad2(countdown.seconds)}</span>
                    <span className="uas-cd-lbl">Detik</span>
                  </div>
                </div>
              ) : (
                <div className="uas-next-subject">
                  {countdown.state === 'ongoing' ? 'Ujian Sedang Berlangsung' : 'Jadwal telah lewat'}
                </div>
              )}
              <div className="uas-hero-actions">
                {UAS_SESSION_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className="bn-btn"
                    aria-pressed={session === opt.id}
                    style={{
                      color: 'var(--on-accent)',
                      borderColor: session === opt.id
                        ? 'var(--on-accent)'
                        : 'color-mix(in srgb, var(--on-accent) 35%, transparent)',
                      background: session === opt.id
                        ? 'color-mix(in srgb, var(--on-accent) 18%, transparent)'
                        : 'transparent',
                    }}
                    onClick={() => handleSelectSession(opt.id)}
                  >
                    {opt.label} ({opt.classes})
                  </button>
                ))}
              </div>
            </div>
            )}
          </section>

          {/* ── Tabs Mode KesGlob ── */}
          <div className="uas-tabs" role="tablist" aria-label="Pilih paket soal Kesehatan Global">
            <button
              type="button"
              role="tab"
              className="uas-tab-btn"
              aria-selected={tab === 'uas'}
              onClick={() => setTab('uas')}
            >
              <i className="fa-solid fa-graduation-cap" aria-hidden="true" /> Paket UAS (35 Ringkas · 150 · 50)
            </button>
            <button
              type="button"
              role="tab"
              className="uas-tab-btn"
              aria-selected={tab === 'ringkas'}
              onClick={() => setTab('ringkas')}
            >
              <i className="fa-solid fa-highlighter" aria-hidden="true" /> Bacaan Mengingat (TM 9–15)
            </button>
            <button
              type="button"
              role="tab"
              className="uas-tab-btn"
              aria-selected={tab === 'pertm'}
              onClick={() => setTab('pertm')}
            >
              <i className="fa-solid fa-layer-group" aria-hidden="true" /> Latsol Per TM (14 TM)
            </button>
            <button
              type="button"
              role="tab"
              className="uas-tab-btn"
              aria-selected={tab === 'uts'}
              onClick={() => setTab('uts')}
            >
              <i className="fa-solid fa-box-archive" aria-hidden="true" /> Arsip UTS TM 1–7
            </button>
          </div>

          {/* ── TAB RINGKAS: BACAAN MENGINGAT SEBELUM UJIAN (7 MATERI TM 9–15) ── */}
          {tab === 'ringkas' && (
            <QuickRecallPanel
              data={KESGLOB_QUICK_RECALL}
              onStartUas35={() => promptKesglobUas('uas35', false)}
              onPrintUas35={() => promptKesglobUas('uas35', true)}
              uas35Label="Mulai 35 Soal UAS Sulit KesGlob"
            />
          )}

          {/* ── TAB 1: UAS TM 9–15 (35 RINGKAS HOTS + 150 BELAJAR + 50 SIMULASI) ── */}
          {tab === 'uas' && (
            <section className="uas-pack-grid" aria-label="Paket UAS Kesehatan Global TM 9 sampai 15">
              <article className="uas-pack-card uas-pack-card--featured">
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                    <span className="uas-pill uas-pill--urgent">BARU · RINGKAS &amp; SULIT HOTS · 7 MATERI</span>
                    <span className="uas-pill uas-pill--accent">TM 9–15</span>
                  </div>
                  <h3>35 Soal UAS Sulit KesGlob (5 Soal × 7 TM)</h3>
                  <CollapsibleDesc label="Lihat keunggulan paket 35 soal" closeLabel="Tutup deskripsi">
                    <p style={{ margin: 0 }}>
                      Ringkas biar tidak kebanyakan: <strong>35 soal HOTS C4–C5</strong> (5 soal tiap materi TM 9–15). Setiap soal menampilkan <strong>label bagian materi TM</strong> di atas soal supaya langsung terpetakan topiknya, dan semua opsi A–E dibuat <strong>setara panjangnya</strong> (tidak panjang sebelah).
                    </p>
                  </CollapsibleDesc>
                </div>
                <div className="uas-pack-meta">
                  <span><i className="fa-solid fa-bolt" aria-hidden="true" /> 35 Soal / 40 Menit</span>
                  <span><i className="fa-solid fa-tag" aria-hidden="true" /> Label TM per Soal</span>
                  <span><i className="fa-solid fa-scale-balanced" aria-hidden="true" /> Opsi A–E Seimbang</span>
                  <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2×</span>
                </div>
                <div className="uas-pack-actions">
                  <button type="button" className="qz-btn qz-btn-primary" onClick={() => promptKesglobUas('uas35', false)}>
                    Mulai 35 Soal UAS Sulit →
                  </button>
                  <button type="button" className="qz-row-link" onClick={() => setTab('ringkas')}>
                    <i className="fa-solid fa-highlighter" aria-hidden="true" /> Bacaan Mengingat
                  </button>
                  <button type="button" className="qz-row-link" onClick={() => promptKesglobUas('uas35', true)} title="Print / simpan PDF 35 soal UAS sulit KesGlob">
                    <i className="fa-solid fa-print" aria-hidden="true" /> Print
                  </button>
                  <button type="button" className="qz-row-link" onClick={() => startKesglobUas('uas35', 'ranking')}>
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                </div>
              </article>

              <article className="uas-pack-card">
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                    <span className="uas-pill uas-pill--urgent">BAHAN BELAJAR UTAMA · TM 9–15</span>
                    <span className="uas-pill uas-pill--accent">Studi Kasus + Istilah Ilmiah</span>
                  </div>
                  <h3>Bahan Belajar UAS Kesehatan Global (150 Soal · TM 9–15)</h3>
                  <CollapsibleDesc label="Lihat cakupan TM 9–15" closeLabel="Tutup deskripsi">
                    <p style={{ margin: 0 }}>
                      150 soal studi kasus lengkap buat belajar &amp; ngulang materi pasca-UTS (<strong>TM 9–15</strong>) sesuai RTM:
                      Ketenagaan Kesehatan Global &amp; Migrasi, Keperawatan Migran-Bencana-Krisis, Perubahan Iklim &amp; Kesehatan,
                      AMR-AMS-IPC-Keselamatan Pasien-One Health, Keperawatan Transkultural-HAM-Etika-Advokasi,
                      Intervensi Komunitas (Theory of Change &amp; Evaluasi CDC), sampai Proyek Intervensi &amp; Policy Brief.
                    </p>
                  </CollapsibleDesc>
                </div>
                <div className="uas-pack-meta">
                  <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 150 Soal Studi Kasus</span>
                  <span><i className="fa-solid fa-tags" aria-hidden="true" /> Pemetaan Konsep &amp; Istilah</span>
                  <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2× Soal Salah</span>
                  <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Terpisah</span>
                </div>
                <div className="uas-pack-actions">
                  <button type="button" className="qz-btn qz-btn-primary" onClick={() => promptKesglobUas('uas150', false)}>
                    Mulai Belajar UAS (150 Soal) →
                  </button>
                  <button type="button" className="qz-row-link" onClick={() => promptKesglobUas('uas150', true)} title="Print / simpan PDF 150 soal + kunci jawaban">
                    <i className="fa-solid fa-print" aria-hidden="true" /> Print 150 Soal
                  </button>
                  <button type="button" className="qz-row-link" onClick={() => startKesglobUas('uas150', 'ranking')}>
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                </div>
              </article>

              <article className="uas-pack-card">
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                    <span className="uas-pill uas-pill--ok">SIMULASI UJIAN · 50 MENIT</span>
                    <span className="uas-pill">Difficulty C4–C5</span>
                  </div>
                  <h3>Simulasi Latihan UAS Kesehatan Global (50 Soal · 50 Menit)</h3>
                  <CollapsibleDesc label="Lihat deskripsi simulasi" closeLabel="Tutup deskripsi">
                    <p style={{ margin: 0 }}>
                      50 soal kasus dilema C4–C5 super ketat yang meracik integrasi data, determinan, sistem, isu prioritas, etika, dan intervensi keperawatan dari{' '}
                      <strong>TM 9–15</strong> (termasuk topik luar kisi-kisi) dalam <strong>50 menit</strong> dengan pengecoh realistis.
                    </p>
                  </CollapsibleDesc>
                </div>
                <div className="uas-pack-meta">
                  <span><i className="fa-solid fa-stopwatch" aria-hidden="true" /> 50 Soal / 50 Menit</span>
                  <span><i className="fa-solid fa-brain" aria-hidden="true" /> C4–C5 Integratif</span>
                  <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2× Soal Salah</span>
                  <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Khusus Simulasi 50</span>
                </div>
                <div className="uas-pack-actions">
                  <button type="button" className="qz-btn qz-btn-primary" onClick={() => promptKesglobUas('uas50', false)}>
                    Mulai Simulasi 50 Soal (50 Menit) →
                  </button>
                  <button type="button" className="qz-row-link" onClick={() => promptKesglobUas('uas50', true)} title="Print / simpan PDF 50 soal simulasi UAS">
                    <i className="fa-solid fa-print" aria-hidden="true" /> Print 50 Soal
                  </button>
                  <button type="button" className="qz-row-link" onClick={() => startKesglobUas('uas50', 'ranking')}>
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                </div>
              </article>
            </section>
          )}

          {/* ── TAB 2: LATSOL PER TM (14 TM × 30 SOAL = 420 SOAL) ── */}
          {tab === 'pertm' && (
            <section aria-label="Latsol Kesehatan Global per TM">
              <div className="uas-sec-head" style={{ marginBottom: 14 }}>
                <div>
                  <h2 className="uas-sec-title">Latsol Per TM — Kesehatan Global (14 TM × 30 Soal = 420 Soal)</h2>
                  <p className="uas-sec-sub">
                    Catatan RPS: TM 8 adalah UTS. Tersedia lengkap TM 1–7 (UTS) dan TM 9–15 (UAS), masing-masing 30 soal studi kasus + pembahasan konsep.
                  </p>
                </div>
                <div className="qz-filters" role="group" aria-label="Filter cakupan TM Kesehatan Global">
                  {[
                    { id: 'all', label: 'Semua (14 TM)' },
                    { id: 'uas', label: 'UAS (TM 9–15)' },
                    { id: 'uts', label: 'UTS (TM 1–7)' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      className="qz-fchip"
                      aria-pressed={scopeFilter === f.id}
                      onClick={() => setScopeFilter(f.id)}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="uas-bab-grid">
                {filteredChapters.map((ch) => (
                  <article
                    key={ch.id}
                    className={`uas-bab-card${ch.scope === 'uas' ? ' uas-bab-card--uas' : ''}`}
                  >
                    <div>
                      <div className="uas-bab-head">
                        <span className="uas-bab-num">{ch.tmLabel}</span>
                        <span className={`uas-pill${ch.scope === 'uas' ? ' uas-pill--accent' : ''}`}>
                          {ch.scope === 'uas' ? 'Cakupan UAS (TM 9–15)' : 'Cakupan UTS (TM 1–7)'}
                        </span>
                      </div>
                      <h3 className="uas-bab-title" style={{ marginTop: 8 }}>{ch.title}</h3>
                    </div>

                    <div className="uas-bab-actions">
                      <button
                        type="button"
                        className="qz-btn qz-btn-primary"
                        onClick={() => promptTmQuiz(ch, false)}
                      >
                        Mulai Latsol ({ch.soalCount} Soal) →
                      </button>
                      <button
                        type="button"
                        className="qz-row-link"
                        onClick={() => promptTmQuiz(ch, true)}
                        title={`Print / simpan PDF soal ${ch.tmLabel}`}
                      >
                        <i className="fa-solid fa-print" aria-hidden="true" /> Print
                      </button>
                      <button
                        type="button"
                        className="qz-row-link"
                        onClick={() => startTmQuiz(ch, 'ranking')}
                        title={`Lihat ranking khusus ${ch.tmLabel}`}
                      >
                        <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                      </button>
                      <Link to={babPath('kesglob', 'materi', ch.materiId)} className="qz-row-link">
                        <i className="fa-solid fa-book-open" aria-hidden="true" /> Materi SVG
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* ── TAB 3: ARSIP UTS KESGLOB (100 BELAJAR + 50 SIMULASI) ── */}
          {tab === 'uts' && (
            <section className="uas-pack-grid" aria-label="Arsip soal UTS Kesehatan Global TM 1 sampai 7">
              <article className="uas-pack-card">
                <div>
                  <span className="uas-pill">Arsip UTS · TM 1–7</span>
                  <h3>Bahan Belajar UTS Kesehatan Global (100 Soal)</h3>
                  <CollapsibleDesc label="Lihat deskripsi paket" closeLabel="Tutup deskripsi">
                    <p style={{ margin: 0 }}>
                      100 soal komprehensif mencakup definisi global health, beban penyakit (DALY/YLL/YLD), UHC, SDGs, epidemiologi, dan determinan sosial.
                    </p>
                  </CollapsibleDesc>
                </div>
                <div className="uas-pack-meta">
                  <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 100 Soal</span>
                  <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2× Aktif</span>
                  <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Terpisah</span>
                </div>
                <div className="uas-pack-actions">
                  <button type="button" className="qz-btn qz-btn-primary" onClick={() => promptKesglobUts('uts100', false)}>
                    Mulai Belajar UTS (100 Soal) →
                  </button>
                  <button type="button" className="qz-row-link" onClick={() => promptKesglobUts('uts100', true)}>
                    <i className="fa-solid fa-print" aria-hidden="true" /> Print
                  </button>
                  <button type="button" className="qz-row-link" onClick={() => startKesglobUts('uts100', 'ranking')}>
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                </div>
              </article>

              <article className="uas-pack-card">
                <div>
                  <span className="uas-pill">Arsip UTS · Simulasi</span>
                  <h3>Simulasi UTS Kesehatan Global (50 Soal)</h3>
                  <CollapsibleDesc label="Lihat deskripsi paket" closeLabel="Tutup deskripsi">
                    <p style={{ margin: 0 }}>
                      50 soal simulasi ujian UTS Kesehatan Global TM 1–7 lengkap dengan pembahasan.
                    </p>
                  </CollapsibleDesc>
                </div>
                <div className="uas-pack-meta">
                  <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 50 Soal</span>
                  <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2× Aktif</span>
                  <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Terpisah</span>
                </div>
                <div className="uas-pack-actions">
                  <button type="button" className="qz-btn qz-btn-primary" onClick={() => promptKesglobUts('uts50', false)}>
                    Mulai Simulasi UTS (50 Soal) →
                  </button>
                  <button type="button" className="qz-row-link" onClick={() => promptKesglobUts('uts50', true)}>
                    <i className="fa-solid fa-print" aria-hidden="true" /> Print
                  </button>
                  <button type="button" className="qz-row-link" onClick={() => startKesglobUts('uts50', 'ranking')}>
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                </div>
              </article>
            </section>
          )}
        </div>
      </CourseWorkspace>

      {choiceModal && (
        <PrintStudioModal
          key={choiceModal.key}
          open
          onClose={() => setChoiceModal(null)}
          mode="quiz"
          showChoiceFirst={choiceModal.showChoiceFirst}
          onStartOnline={choiceModal.onStartOnline}
          title={choiceModal.title}
          subtitle={choiceModal.subtitle}
          questions={choiceModal.questions}
        />
      )}
    </QuizShell>
  );
}
