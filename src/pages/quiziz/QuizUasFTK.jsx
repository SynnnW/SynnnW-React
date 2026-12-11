// src/pages/quiziz/QuizUasFTK.jsx — route: /quizizuas/ftk
// Halaman khusus FTK UAS sesuai kisi-kisi (TM 6–14 / BAB 6–14):
//   1. UAS Kisi-Kisi (150 Soal Belajar + 50 Soal Simulasi UAS)
//   2. Latsol Per TM / Per BAB (BAB 1–14 × 30 soal) — bisa langsung dicoba + link baca materi
//   3. Arsip UTS FTK (BAB 1–6: 100 Soal Latihan + 50 Prediksi Sulit)
// Semua paket berjalan di QuizEngine dengan sistem pengulangan 2× untuk soal salah (tengah & akhir).
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { doc, onSnapshot } from '@/lib/firestoreCompat';
import QuizShell from '../../components/quiz/QuizShell';
import QuizEngine from '../../components/quiz/QuizEngine';
import PrintStudioModal from '../../components/quiz/PrintStudioModal';
import CollapsibleDesc from '../../components/quiz/CollapsibleDesc';
import QuickRecallPanel from '../../components/quiz/QuickRecallPanel';
import { UasCountdownToggleBtn, useUasCountdownVisible } from '../../components/quiz/useUasCountdownVisible';
import { quizDb } from '../../components/quiz/useQuizAuth';
import { chapters as FTK_CHAPTERS } from '../../data/quiziz/ftk/manifest';
import {
  chapterQuestionsByChapter,
  uasPracticeQuestions,
  uasStudyQuestions,
} from '../../data/quiziz/ftk/bankSoal';
import { FTK_QUICK_RECALL, ftkUas35Hard } from '../../data/quiziz/ftk/recallAndUas35';
import { ftkUas50Hard } from '../../data/quiziz/ftk/uas50Hard';
import { questions as allUts100 } from '../../data/100soal';
import { questions as allUts50 } from '../../data/50soal';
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
import '../../styles/quizUas.css';

const FTK_CHAPTER_META = Object.fromEntries(
  FTK_CHAPTERS.map((c) => [
    c.chapterKey,
    {
      materiTag: `${c.chapterKey} (TM ${c.tm}) · ${c.theorist || c.title}`,
      materiSub: c.theoryLabel || c.title,
    },
  ])
);

const normalizeQ = (q, idx) => {
  const mapped = q.chapter ? FTK_CHAPTER_META[q.chapter] : null;
  return {
    ...q,
    id: q.id ?? idx + 1,
    correct: q.correct ?? q.correctIndex,
    materiTag: q.materiTag || mapped?.materiTag || '',
    materiSub: q.materiSub || mapped?.materiSub || '',
  };
};

const pad2 = (n) => String(Math.max(0, n)).padStart(2, '0');
const FTK_SUBJ = UAS_SUBJECTS.find((s) => s.slug === 'ftk');

export default function QuizUasFTK() {
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') || 'uas'; // 'uas' | 'pertm' | 'uts'
  const [scopeFilter, setScopeFilter] = useState('all'); // 'all' | 'uas' | 'uts'
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [choiceModal, setChoiceModal] = useState(null);
  // activeQuiz = { key, title, abbr, desc, storagePrefix, types, getQuestions, initialType }

  // Sesi 1 (Kelas A & B) / Sesi 2 (Kelas C & D)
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

  // Live countdown khusus FTK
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

  const ftkDateIso = useMemo(
    () => getSubjectExamIso(FTK_SUBJ, session, overrides),
    [session, overrides]
  );
  const ftkTimeLabel = getSubjectSessionTime(FTK_SUBJ, session);
  const countdown = useMemo(() => getCountdownParts(ftkDateIso, nowMs), [ftkDateIso, nowMs]);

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
    if (scopeFilter === 'uas') return FTK_CHAPTERS.filter((c) => c.scope === 'uas');
    if (scopeFilter === 'uts') return FTK_CHAPTERS.filter((c) => c.scope === 'uts');
    return FTK_CHAPTERS;
  }, [scopeFilter]);

  /* ── Launchers ke QuizEngine ── */
  const startFtkUas = (initialType = 'uas50hard', initialTab = 'mulai') => {
    setActiveQuiz({
      key: 'ftk_uas_kisi',
      title: 'FTK UAS · Kisi-Kisi TM 9–15 (BAB 8–14 · TM 8 = UTS)',
      abbr: 'FTK · UAS',
      desc: 'Bank soal UAS terpadu Buku + PPT dosen BAB 8–14 (TM 9–15) lengkap dengan tokoh, sumber teoritis, aplikasi klinis/agronursing, dan pengulangan 2× untuk soal salah.',
      storagePrefix: 'qz_ftk_uas_kisi',
      initialType,
      initialTab,
      types: [
        {
          key: 'uas50hard',
          icon: '🔥',
          label: '50 Soal UAS Sulit Baru (HOTS · Opsi Seimbang)',
          soalCount: ftkUas50Hard.length,
          hardModeMinutes: 55,
          desc: '50 soal HOTS C4–C5 baru cakupan 7 materi UAS (BAB 8–14): panjang opsi A–E seimbang, seluruh pengecoh klinis-akademik setara (tanpa pola positif vs negatif), dan label tokoh jelas.',
          typeClass: 'qz-type-practice',
          badgeBg: 'color-mix(in srgb, var(--warn) 14%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--warn) 44%, transparent)',
          badgeColor: 'var(--warn)',
          badgeLabel: 'HOTS BARU · 50 SOAL',
        },
        {
          key: 'uas150',
          icon: '📖',
          label: 'Bahan Belajar UAS (BAB 8–14)',
          soalCount: uasStudyQuestions.length,
          desc: '150 soal studi kasus & konsep terpadu Buku + PPT (BAB 8–14 / TM 9–15: Orem, Roy, Neuman, Kolcaba, Pender, Peplau, Konsep Sistem). Pembahasan variatif buat diulang-ulang.',
          typeClass: 'qz-type-learn',
          badgeBg: 'color-mix(in srgb, var(--accent) 12%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--accent) 40%, transparent)',
          badgeColor: 'var(--accent-text)',
          badgeLabel: 'BELAJAR · 150 SOAL',
        },
        {
          key: 'uas50',
          icon: '🎯',
          label: 'Simulasi UAS Sulit — Paket 2 (BAB 8–14)',
          soalCount: uasPracticeQuestions.length,
          hardModeMinutes: 50,
          desc: '50 soal mode ujian sulit C4–C5 paket kedua cakupan BAB 8–14 (TM 9–15): diferensial lintas teori & skenario klinis/agronursing jebakan.',
          typeClass: 'qz-type-practice',
          badgeBg: 'color-mix(in srgb, var(--warn) 12%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--warn) 40%, transparent)',
          badgeColor: 'var(--warn)',
          badgeLabel: 'SIMULASI 2 · 50 SOAL',
        },
        {
          key: 'uas35',
          icon: '⚡',
          label: '35 Soal UAS Ringkas (Paket Sebelumnya)',
          soalCount: ftkUas35Hard.length,
          hardModeMinutes: 40,
          desc: 'Paket 35 soal HOTS ringkas sebelumnya (5 soal × 7 materi BAB 8–14) sebagai latihan tambahan opsional.',
          typeClass: 'qz-type-practice',
          badgeBg: 'color-mix(in srgb, var(--text) 8%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--text) 24%, transparent)',
          badgeColor: 'var(--text-dim)',
          badgeLabel: 'OPSIONAL · 35 SOAL',
        },
      ],
      getQuestions: (_, type) => (
        type === 'uas50hard'
          ? ftkUas50Hard.map(normalizeQ)
          : type === 'uas35'
            ? ftkUas35Hard.map(normalizeQ)
            : type === 'uas50'
              ? uasPracticeQuestions.map(normalizeQ)
              : uasStudyQuestions.map(normalizeQ)
      ),
    });
  };

  const startChapterQuiz = (chapter, initialTab = 'mulai') => {
    const qs = (chapterQuestionsByChapter[chapter.chapterKey] || []).map(normalizeQ);
    setActiveQuiz({
      key: `ftk_${chapter.id}`,
      title: `FTK · ${chapter.chapterKey} (TM ${chapter.tm}) — ${chapter.title}`,
      abbr: `FTK · ${chapter.chapterKey}`,
      desc: `${qs.length} soal latihan per TM/BAB dengan pengulangan 2× (tengah & menjelang selesai).`,
      storagePrefix: `qz_ftk_${chapter.id}`,
      initialType: 'bab30',
      initialTab,
      types: [
        {
          key: 'bab30',
          icon: '📝',
          label: `Latsol ${chapter.chapterKey} (TM ${chapter.tm})`,
          soalCount: qs.length,
          desc: `${qs.length} soal studi kasus & konsep ${chapter.title}. Soal salah diulang 2× di tengah & akhir.`,
          typeClass: 'qz-type-learn',
          badgeBg: 'color-mix(in srgb, var(--accent) 12%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--accent) 40%, transparent)',
          badgeColor: 'var(--accent-text)',
          badgeLabel: `${chapter.chapterKey} · ${qs.length} SOAL`,
        },
      ],
      getQuestions: () => qs,
    });
  };

  const startFtkUts = (initialType = 'uts100', initialTab = 'mulai') => {
    const ftk100 = allUts100.filter((q) => q.id >= 101 && q.id <= 200).map((q, i) => normalizeQ({ ...q, id: i + 1 }, i));
    const ftk50 = allUts50.filter((q) => q.id >= 51 && q.id <= 100).map((q, i) => normalizeQ({ ...q, id: i + 1 }, i));
    setActiveQuiz({
      key: 'uts_ftk',
      title: 'Arsip UTS FTK · BAB 1–6',
      abbr: 'FTK · UTS',
      desc: 'Bank soal UTS FTK BAB 1–6 (100 Latihan + 50 Prediksi Sulit).',
      storagePrefix: 'qz_uts_ftk',
      initialType,
      initialTab,
      types: [
        {
          key: 'uts100',
          icon: '📖',
          label: 'Latihan UTS BAB 1–6',
          soalCount: ftk100.length,
          desc: '100 soal latihan materi UTS BAB 1–6 lengkap dengan pembahasan.',
          typeClass: 'qz-type-learn',
          badgeBg: 'color-mix(in srgb, var(--accent) 12%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--accent) 40%, transparent)',
          badgeColor: 'var(--accent-text)',
          badgeLabel: 'UTS · 100 SOAL',
        },
        {
          key: 'uts50',
          icon: '🔥',
          label: 'Prediksi Sulit UTS',
          soalCount: ftk50.length,
          desc: '50 soal prediksi tingkat sulit UTS BAB 1–6.',
          typeClass: 'qz-type-practice',
          badgeBg: 'color-mix(in srgb, var(--warn) 12%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--warn) 40%, transparent)',
          badgeColor: 'var(--warn)',
          badgeLabel: 'UTS · 50 SOAL',
        },
      ],
      getQuestions: (_, type) => (type === 'uts100' ? ftk100 : ftk50),
    });
  };

  /* ── Prompt Online vs Offline Print ── */
  const promptFtkUas = (type, directPrint = false) => {
    const is50Hard = type === 'uas50hard';
    const is150 = type === 'uas150';
    const is35 = type === 'uas35';
    const qs = (
      is50Hard
        ? ftkUas50Hard
        : is35
          ? ftkUas35Hard
          : is150
            ? uasStudyQuestions
            : uasPracticeQuestions
    ).map(normalizeQ);
    const titleLabel = is50Hard
      ? '50 Soal UAS Sulit Baru FTK (HOTS C4–C5 · Opsi Seimbang · BAB 8–14)'
      : is35
        ? '35 Soal UAS Ringkas FTK (Paket Sebelumnya · BAB 8–14)'
        : is150
          ? 'Bahan Belajar UAS FTK (150 Soal · BAB 8–14 / TM 9–15)'
          : 'Simulasi UAS Sulit FTK — Paket 2 (50 Soal HOTS · BAB 8–14 / TM 9–15)';
    setChoiceModal({
      key: `ftk_${type}_${directPrint ? 'p' : 'c'}`,
      showChoiceFirst: !directPrint,
      title: titleLabel,
      subtitle: 'Falsafah & Teori Keperawatan · Kisi-Kisi UAS TM 9–15 (BAB 8–14 · TM 8 = UTS)',
      questions: qs,
      onStartOnline: () => startFtkUas(type, 'mulai'),
    });
  };

  const promptChapterQuiz = (chapter, directPrint = false) => {
    const qs = (chapterQuestionsByChapter[chapter.chapterKey] || []).map(normalizeQ);
    setChoiceModal({
      key: `ftk_${chapter.id}_${directPrint ? 'p' : 'c'}`,
      showChoiceFirst: !directPrint,
      title: `FTK · ${chapter.chapterKey} (TM ${chapter.tm}) — ${chapter.title}`,
      subtitle: `Latsol Per TM / BAB · ${qs.length} Soal`,
      questions: qs,
      onStartOnline: () => startChapterQuiz(chapter, 'mulai'),
    });
  };

  const promptFtkUts = (type, directPrint = false) => {
    const is100 = type === 'uts100';
    const qs = is100
      ? allUts100.filter((q) => q.id >= 101 && q.id <= 200).map((q, i) => normalizeQ({ ...q, id: i + 1 }, i))
      : allUts50.filter((q) => q.id >= 51 && q.id <= 100).map((q, i) => normalizeQ({ ...q, id: i + 1 }, i));
    setChoiceModal({
      key: `ftk_${type}_${directPrint ? 'p' : 'c'}`,
      showChoiceFirst: !directPrint,
      title: is100 ? 'Latihan Soal UTS FTK (100 Soal)' : 'Prediksi Sulit UTS FTK (50 Soal)',
      subtitle: 'Falsafah & Teori Keperawatan · Arsip UTS BAB 1–6',
      questions: qs,
      onStartOnline: () => startFtkUts(type, 'mulai'),
    });
  };

  /* ── Jika sedang membuka salah satu paket quiz, render QuizEngine penuh ── */
  if (activeQuiz) {
    return (
      <QuizEngine
        key={`${activeQuiz.key}_${activeQuiz.initialType}_${activeQuiz.initialTab || 'mulai'}`}
        subjects={[{
          key: activeQuiz.key,
          icon: '🩺',
          name: activeQuiz.title,
          abbr: activeQuiz.abbr,
          available: true,
          color: 'var(--accent-text)',
          gradient: 'var(--accent)',
          desc: activeQuiz.desc,
          materiLabel: 'Baca Buku Materi FTK',
          materiUrl: '/quiziz/ftk/materi',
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
      <div className="uas-page">
        {/* ── Hero FTK UAS Kisi-Kisi ── */}
        <section className={`uas-hero-grid${showCountdown ? '' : ' uas-hero-grid--single'}`}>
          <div className="uas-hero-card">
            <div>
              <span className="uas-hero-kicker">
                <i className="fa-solid fa-stethoscope" aria-hidden="true" /> Falsafah &amp; Teori Keperawatan · UAS
              </span>
              <h1 className="uas-hero-title">FTK Sesuai Kisi-Kisi (BAB 8–14 · TM 9–15)</h1>
              <CollapsibleDesc label="Lihat rincian bank soal" closeLabel="Tutup rincian">
                <p className="uas-hero-lead" style={{ margin: 0 }}>
                  Bank soal lengkap <strong>810 soal</strong> gabungan Buku Teori Keperawatan + PPT Dosen + Potret Tokoh:
                  <strong> 50 soal UAS Sulit Baru (HOTS · Opsi Seimbang)</strong> + <strong>150 soal Bahan Belajar UAS</strong> + <strong>50 soal Simulasi Paket 2</strong> + <strong>35 soal Ringkas Opsional</strong> (cakupan <strong>TM 9–15 / BAB 8–14</strong>, karena <strong>TM 8 adalah UTS</strong>) serta
                  <strong> 525 soal Latsol Per-BAB</strong> (45 soal/bab untuk BAB 8–14 dan 30 soal/bab untuk BAB 1–7). Salah dijawab langsung diulang <strong>2×</strong> biar makin nempel.
                </p>
              </CollapsibleDesc>
            </div>
            <div className="uas-hero-actions">
              <button
                type="button"
                className="qz-btn qz-btn-primary"
                onClick={() => promptFtkUas('uas50hard', false)}
              >
                <i className="fa-solid fa-fire" aria-hidden="true" /> Mulai 50 Soal UAS Sulit →
              </button>
              <button
                type="button"
                className="qz-row-link"
                onClick={() => setTab('ringkas')}
              >
                <i className="fa-solid fa-highlighter" aria-hidden="true" /> Bacaan Mengingat (7 Tokoh)
              </button>
              <Link to="/quiziz/ftk/materi" className="qz-row-link">
                <i className="fa-solid fa-book-open" aria-hidden="true" /> Buku FTK (14 BAB)
              </Link>
              <UasCountdownToggleBtn show={showCountdown} onToggle={toggleCountdown} />
              <Link to={PATHS.uas} className="qz-row-link">← Pusat UAS</Link>
            </div>
          </div>

          {showCountdown && (
          <div className="uas-hero-card uas-hero-card--accent" aria-live="polite">
            <div>
              <span className="uas-hero-kicker">
                <i className="fa-solid fa-clock" aria-hidden="true" /> Countdown UAS FTK · {activeSessionMeta.label} ({activeSessionMeta.classes})
              </span>
              <div className="uas-next-subject">Jadwal Ujian FTK</div>
              <div className="uas-next-date">
                {FTK_SUBJ?.dayLabel} · {ftkTimeLabel || formatExamDate(ftkDateIso)}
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

        {/* ── Tabs Mode FTK ── */}
        <div className="uas-tabs" role="tablist" aria-label="Pilih paket soal FTK">
          <button
            type="button"
            role="tab"
            className="uas-tab-btn"
            aria-selected={tab === 'uas'}
            onClick={() => setTab('uas')}
          >
            <i className="fa-solid fa-graduation-cap" aria-hidden="true" /> Paket UAS (50 Sulit Baru · 150 · 50 · 35)
          </button>
          <button
            type="button"
            role="tab"
            className="uas-tab-btn"
            aria-selected={tab === 'ringkas'}
            onClick={() => setTab('ringkas')}
          >
            <i className="fa-solid fa-highlighter" aria-hidden="true" /> Bacaan Mengingat (7 Tokoh/Materi)
          </button>
          <button
            type="button"
            role="tab"
            className="uas-tab-btn"
            aria-selected={tab === 'pertm'}
            onClick={() => setTab('pertm')}
          >
            <i className="fa-solid fa-layer-group" aria-hidden="true" /> Latsol Per TM / BAB (14 BAB)
          </button>
          <button
            type="button"
            role="tab"
            className="uas-tab-btn"
            aria-selected={tab === 'uts'}
            onClick={() => setTab('uts')}
          >
            <i className="fa-solid fa-box-archive" aria-hidden="true" /> Arsip UTS BAB 1–7
          </button>
        </div>

        {/* ── TAB RINGKAS: BACAAN MENGINGAT SEBELUM UJIAN (7 TOKOH / MATERI UAS) ── */}
        {tab === 'ringkas' && (
          <QuickRecallPanel
            data={FTK_QUICK_RECALL}
            onStartUas35={() => promptFtkUas('uas50hard', false)}
            onPrintUas35={() => promptFtkUas('uas50hard', true)}
            uas35Label="Mulai 50 Soal UAS Sulit FTK"
            printLabel="Print 50 Soal"
          />
        )}

        {/* ── TAB 1: UAS KISI-KISI (BAB 8–14 / TM 9–15) + GALERI POTRET TOKOH ── */}
        {tab === 'uas' && (
          <>
            <section className="uas-pack-grid" aria-label="Paket UAS FTK sesuai kisi-kisi BAB 8 sampai 14">
              <article className="uas-pack-card uas-pack-card--featured">
                <div>
                  <span className="uas-pill uas-pill--urgent">BARU · BENAR-BENAR SULIT HOTS · OPSI SEIMBANG</span>
                  <h3>50 Soal UAS Sulit FTK (7 Materi BAB 8–14)</h3>
                  <CollapsibleDesc label="Lihat keunggulan paket 50 soal baru" closeLabel="Tutup deskripsi">
                    <p style={{ margin: 0 }}>
                      Paket utama terbaru: <strong>50 soal HOTS C4–C5 benar-benar sulit</strong> mencakup seluruh 7 materi UAS (Orem, Roy, Neuman, Kolcaba, Pender, Peplau, dan Konsep Sistem). Seluruh opsi A–E dibuat <strong>proporsional panjangnya</strong> dan <strong>setara secara klinis-akademik</strong> (tidak ada pola 1 opsi positif vs 4 negatif yang gampang ditebak), lengkap dengan label tokoh/bab di setiap soal dan terhubung langsung ke Bacaan Mengingat.
                    </p>
                  </CollapsibleDesc>
                </div>
                <div className="uas-pack-meta">
                  <span><i className="fa-solid fa-fire" aria-hidden="true" /> 50 Soal HOTS / 55 Menit</span>
                  <span><i className="fa-solid fa-tag" aria-hidden="true" /> Label Tokoh per Soal</span>
                  <span><i className="fa-solid fa-scale-balanced" aria-hidden="true" /> Opsi A–E Proporsional</span>
                  <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2×</span>
                </div>
                <div className="uas-pack-actions">
                  <button type="button" className="qz-btn qz-btn-primary" onClick={() => promptFtkUas('uas50hard', false)}>
                    Mulai 50 Soal UAS Sulit →
                  </button>
                  <button type="button" className="qz-row-link" onClick={() => setTab('ringkas')}>
                    <i className="fa-solid fa-highlighter" aria-hidden="true" /> Bacaan Mengingat
                  </button>
                  <button type="button" className="qz-row-link" onClick={() => promptFtkUas('uas50hard', true)} title="Print / simpan PDF 50 soal UAS sulit baru FTK">
                    <i className="fa-solid fa-print" aria-hidden="true" /> Print
                  </button>
                  <button type="button" className="qz-row-link" onClick={() => startFtkUas('uas50hard', 'ranking')}>
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                </div>
              </article>

              <article className="uas-pack-card">
                <div>
                  <span className="uas-pill uas-pill--accent">Sesuai Kisi-Kisi · TM 9–15 (BAB 8–14)</span>
                  <h3>Bahan Belajar UAS FTK (150 Soal)</h3>
                  <CollapsibleDesc label="Lihat cakupan BAB 8–14" closeLabel="Tutup deskripsi">
                    <p style={{ margin: 0 }}>
                      Cakupan <strong>BAB 8–14 (TM 9–15)</strong> gabungan buku ajar &amp; PPT dosen: <strong>Orem (TM 9)</strong>, <strong>Roy (TM 10)</strong>, <strong>Neuman (TM 11)</strong>, <strong>Kolcaba (TM 12)</strong>, <strong>Pender (TM 13)</strong>, <strong>Peplau (TM 14)</strong>, dan <strong>Konsep Sistem (TM 15)</strong>. Cocok buat latihan berulang-ulang dengan pembahasan santai &amp; beda-beda per soal.
                    </p>
                  </CollapsibleDesc>
                </div>
                <div className="uas-pack-meta">
                  <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 150 Soal (BAB 8–14)</span>
                  <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2× (Tengah &amp; Akhir)</span>
                  <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Terpisah</span>
                </div>
                <div className="uas-pack-actions">
                  <button type="button" className="qz-btn qz-btn-primary" onClick={() => promptFtkUas('uas150', false)}>
                    Mulai Bahan Belajar (150 Soal) →
                  </button>
                  <button type="button" className="qz-row-link" onClick={() => promptFtkUas('uas150', true)} title="Print / simpan PDF 150 soal UAS FTK">
                    <i className="fa-solid fa-print" aria-hidden="true" /> Print
                  </button>
                  <button type="button" className="qz-row-link" onClick={() => startFtkUas('uas150', 'ranking')}>
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                </div>
              </article>

              <article className="uas-pack-card">
                <div>
                  <span className="uas-pill uas-pill--urgent">Mode Ujian Sulit Paket 2 · TM 9–15 (BAB 8–14)</span>
                  <h3>Simulasi UAS Sulit FTK — Paket 2 (50 Soal)</h3>
                  <CollapsibleDesc label="Lihat deskripsi simulasi" closeLabel="Tutup deskripsi">
                    <p style={{ margin: 0 }}>
                      50 soal tingkat tinggi (<strong>C4–C5</strong>) paket latihan kedua gabungan kasus klinis, agronursing, analisis lintas-teori (Orem vs Roy vs Neuman vs Kolcaba vs Pender vs Peplau), dan pendekatan sistem. Dirancang buat menguji ketelitian analisis sebelum hari-H.
                    </p>
                  </CollapsibleDesc>
                </div>
                <div className="uas-pack-meta">
                  <span><i className="fa-solid fa-fire" aria-hidden="true" /> 50 Soal Sulit / 50 Menit</span>
                  <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2× (Tengah &amp; Akhir)</span>
                  <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Terpisah</span>
                </div>
                <div className="uas-pack-actions">
                  <button type="button" className="qz-btn qz-btn-primary" onClick={() => promptFtkUas('uas50', false)}>
                    Mulai Simulasi Paket 2 (50 Soal) →
                  </button>
                  <button type="button" className="qz-row-link" onClick={() => promptFtkUas('uas50', true)} title="Print / simpan PDF 50 soal UAS FTK Paket 2">
                    <i className="fa-solid fa-print" aria-hidden="true" /> Print
                  </button>
                  <button type="button" className="qz-row-link" onClick={() => startFtkUas('uas50', 'ranking')}>
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                </div>
              </article>

              <article className="uas-pack-card">
                <div>
                  <span className="uas-pill">Paket Sebelumnya · Opsional Ringkas</span>
                  <h3>35 Soal UAS Ringkas FTK (5 Soal × 7 Materi)</h3>
                  <CollapsibleDesc label="Lihat deskripsi paket 35 soal" closeLabel="Tutup deskripsi">
                    <p style={{ margin: 0 }}>
                      Paket ringkas <strong>35 soal HOTS C4–C5</strong> sebelumnya (5 soal tiap materi BAB 8–14) yang kini diundur sebagai latihan tambahan opsional setelah paket utama 50 soal sulit baru.
                    </p>
                  </CollapsibleDesc>
                </div>
                <div className="uas-pack-meta">
                  <span><i className="fa-solid fa-bolt" aria-hidden="true" /> 35 Soal / 40 Menit</span>
                  <span><i className="fa-solid fa-tag" aria-hidden="true" /> Label Tokoh per Soal</span>
                  <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Terpisah</span>
                </div>
                <div className="uas-pack-actions">
                  <button type="button" className="qz-btn qz-btn-primary" onClick={() => promptFtkUas('uas35', false)}>
                    Mulai 35 Soal Ringkas →
                  </button>
                  <button type="button" className="qz-row-link" onClick={() => promptFtkUas('uas35', true)} title="Print / simpan PDF 35 soal UAS ringkas FTK">
                    <i className="fa-solid fa-print" aria-hidden="true" /> Print
                  </button>
                  <button type="button" className="qz-row-link" onClick={() => startFtkUas('uas35', 'ranking')}>
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                </div>
              </article>
            </section>

            {/* ── Galeri 8 Tokoh Pakar Keperawatan (Potret Asli PDF + Pasangan BAB) ── */}
            <section className="uas-tokoh-section" aria-label="Galeri tokoh keperawatan dan pasangan bab FTK">
              <div className="uas-sec-head">
                <div>
                  <h2 className="uas-sec-title">Tokoh Pakar Keperawatan &amp; Pasangan BAB (PPT Dosen + Buku FTK)</h2>
                  <p className="uas-sec-sub">
                    8 potret tokoh asli dari slide dosen disandingkan langsung dengan BAB pembahasannya (<strong>BAB 6–7 UTS</strong> &amp; <strong>BAB 8–13 Kisi-Kisi UAS</strong>). Klik latsol atau materi untuk mendalami tokohnya.
                  </p>
                </div>
              </div>

              <div className="uas-tokoh-grid">
                {FTK_CHAPTERS.filter((ch) => ch.portrait).map((ch) => (
                  <article
                    key={ch.id}
                    className={`uas-tokoh-card${ch.scope === 'uas' ? ' uas-tokoh-card--uas' : ''}`}
                  >
                    <div>
                      <div className="uas-bab-head" style={{ marginBottom: 8 }}>
                        <span className="uas-bab-num">{ch.chapterKey} · TM {ch.tm}</span>
                        <span className={`uas-pill${ch.scope === 'uas' ? ' uas-pill--accent' : ''}`}>
                          {ch.scope === 'uas' ? 'UAS' : 'UTS'}
                        </span>
                      </div>
                      <div className="uas-tokoh-top">
                        <div className="uas-tokoh-portrait">
                          <img src={ch.portrait} alt={`Potret ${ch.theorist}`} loading="lazy" />
                        </div>
                        <div className="uas-tokoh-info">
                          <h3 className="uas-tokoh-name">{ch.theorist}</h3>
                          <span className="uas-tokoh-era">{ch.era}</span>
                          <p className="uas-tokoh-theory">{ch.theoryLabel}</p>
                        </div>
                      </div>
                    </div>

                    <div className="uas-tokoh-actions">
                      <button
                        type="button"
                        className="qz-btn qz-btn-primary"
                        onClick={() => promptChapterQuiz(ch, false)}
                      >
                        Latsol ({ch.soalCount} Soal) →
                      </button>
                      <Link to={babPath('ftk', 'materi', ch.materiId)} className="qz-row-link">
                        Materi &amp; PPT
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        {/* ── TAB 2: LATSOL PER TM / PER BAB (BAB 1–14) ── */}
        {tab === 'pertm' && (
          <section aria-label="Latsol FTK per TM dan BAB">
            <div className="uas-sec-head" style={{ marginBottom: 14 }}>
              <div>
                <h2 className="uas-sec-title">Latsol Per TM / Per BAB (BAB 8–14: 45 Soal/BAB · BAB 1–7: 30 Soal/BAB)</h2>
                <p className="uas-sec-sub">
                  <strong>TM 1–7 = BAB 1–7 (UTS)</strong> · <strong>TM 8 = Minggu UTS (Tidak ada materi baru)</strong> · <strong>TM 9–15 = BAB 8–14 (UAS · 45 soal/bab gabungan buku, PPT dosen, &amp; tokoh)</strong>.
                </p>
              </div>
              <div className="qz-filters" role="group" aria-label="Filter cakupan BAB">
                {[
                  { id: 'all', label: 'Semua (14 BAB · 525 Soal)' },
                  { id: 'uas', label: 'Kisi-Kisi UAS · BAB 8–14 (TM 9–15 · 315 Soal)' },
                  { id: 'uts', label: 'Materi UTS · BAB 1–7 (TM 1–7 · 210 Soal)' },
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
                      <span className="uas-bab-num">{ch.chapterKey} · TM {ch.tm}</span>
                      <span className={`uas-pill${ch.scope === 'uas' ? ' uas-pill--accent' : ''}`}>
                        {ch.scope === 'uas' ? 'Kisi-Kisi UAS' : 'Cakupan UTS'}
                      </span>
                    </div>
                    {ch.portrait ? (
                      <div className="uas-bab-row">
                        <div className="uas-bab-portrait">
                          <img src={ch.portrait} alt={`Potret ${ch.theorist || ch.title}`} loading="lazy" />
                        </div>
                        <div className="uas-bab-copy">
                          <h3 className="uas-bab-title">{ch.title}</h3>
                          {ch.theoryLabel && <p className="uas-bab-sub">{ch.theoryLabel}</p>}
                        </div>
                      </div>
                    ) : (
                      <h3 className="uas-bab-title" style={{ marginTop: 8 }}>{ch.title}</h3>
                    )}
                  </div>

                  <div className="uas-bab-actions">
                    <button
                      type="button"
                      className="qz-btn qz-btn-primary"
                      onClick={() => promptChapterQuiz(ch, false)}
                    >
                      Coba Latsol ({ch.soalCount} Soal) →
                    </button>
                    <button
                      type="button"
                      className="qz-row-link"
                      onClick={() => promptChapterQuiz(ch, true)}
                      title={`Print / simpan PDF soal ${ch.chapterKey}`}
                    >
                      <i className="fa-solid fa-print" aria-hidden="true" /> Print
                    </button>
                    <button
                      type="button"
                      className="qz-row-link"
                      onClick={() => startChapterQuiz(ch, 'ranking')}
                      title={`Lihat ranking khusus ${ch.chapterKey}`}
                    >
                      <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                    </button>
                    <Link to={babPath('ftk', 'materi', ch.materiId)} className="qz-row-link">
                      Materi
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ── TAB 3: ARSIP UTS FTK (BAB 1–6) ── */}
        {tab === 'uts' && (
          <section className="uas-pack-grid" aria-label="Arsip soal UTS FTK BAB 1 sampai 6">
            <article className="uas-pack-card">
              <div>
                <span className="uas-pill">Arsip UTS · BAB 1–6</span>
                <h3>Latihan Soal UTS FTK (100 Soal)</h3>
                <CollapsibleDesc label="Lihat deskripsi paket" closeLabel="Tutup deskripsi">
                  <p style={{ margin: 0 }}>
                    100 soal latihan UTS dari naskah FTK BAB 1–6 (Falsafah, Paradigma, Holisme &amp; Humanisme, Konsep Teori, hingga Nightingale).
                  </p>
                </CollapsibleDesc>
              </div>
              <div className="uas-pack-meta">
                <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 100 Soal</span>
                <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2× Aktif</span>
                <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Terpisah</span>
              </div>
              <div className="uas-pack-actions">
                <button type="button" className="qz-btn qz-btn-primary" onClick={() => promptFtkUts('uts100', false)}>
                  Mulai UTS FTK (100 Soal) →
                </button>
                <button type="button" className="qz-row-link" onClick={() => promptFtkUts('uts100', true)} title="Print / simpan PDF 100 soal UTS FTK">
                  <i className="fa-solid fa-print" aria-hidden="true" /> Print
                </button>
                <button type="button" className="qz-row-link" onClick={() => startFtkUts('uts100', 'ranking')}>
                  <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                </button>
              </div>
            </article>

            <article className="uas-pack-card">
              <div>
                <span className="uas-pill">Arsip UTS · Prediksi Sulit</span>
                <h3>Prediksi Sulit UTS FTK (50 Soal)</h3>
                <CollapsibleDesc label="Lihat deskripsi paket" closeLabel="Tutup deskripsi">
                  <p style={{ margin: 0 }}>
                    50 soal studi kasus tingkat sulit cakupan UTS BAB 1–6 lengkap dengan kunci jawaban dan pembahasan konseptual.
                  </p>
                </CollapsibleDesc>
              </div>
              <div className="uas-pack-meta">
                <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 50 Soal</span>
                <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2× Aktif</span>
                <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Terpisah</span>
              </div>
              <div className="uas-pack-actions">
                <button type="button" className="qz-btn qz-btn-primary" onClick={() => promptFtkUts('uts50', false)}>
                  Mulai Prediksi Sulit (50 Soal) →
                </button>
                <button type="button" className="qz-row-link" onClick={() => promptFtkUts('uts50', true)} title="Print / simpan PDF 50 soal UTS FTK">
                  <i className="fa-solid fa-print" aria-hidden="true" /> Print
                </button>
                <button type="button" className="qz-row-link" onClick={() => startFtkUts('uts50', 'ranking')}>
                  <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                </button>
              </div>
            </article>
          </section>
        )}

        <p className="qz-aibar">
          <i className="fa-solid fa-circle-info" aria-hidden="true" />
          <span>
            <b>Catatan Pemetaan TM &amp; Buku FTK:</b> <strong>BAB 1–7 = TM 1–7</strong> (Materi UTS), <strong>TM 8 = Minggu Ujian UTS</strong> (tidak ada pembagian materi baru), sehingga <strong>BAB 8–14 dipetakan ke TM 9–15</strong> (mulai BAB 8 / TM 9 Teori Dorothea E. Orem hingga BAB 14 / TM 15 Konsep &amp; Pendekatan Sistem).
          </span>
        </p>
      </div>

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
