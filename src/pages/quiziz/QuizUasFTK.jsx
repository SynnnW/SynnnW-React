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
import { quizDb } from '../../components/quiz/useQuizAuth';
import { chapters as FTK_CHAPTERS } from '../../data/quiziz/ftk/manifest';
import {
  chapterQuestionsByChapter,
  uasPracticeQuestions,
  uasStudyQuestions,
} from '../../data/quiziz/ftk/bankSoal';
import { questions as allUts100 } from '../../data/100soal';
import { questions as allUts50 } from '../../data/50soal';
import {
  UAS_SCHEDULE_DOC,
  UAS_SCHEDULE_LS_KEY,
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

const normalizeQ = (q, idx) => ({
  ...q,
  id: q.id ?? idx + 1,
  correct: q.correct ?? q.correctIndex,
});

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
  const handleSelectSession = (id) => setSession(saveUasSession(id));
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
  const startFtkUas = (initialType = 'uas150', initialTab = 'mulai') => {
    setActiveQuiz({
      key: 'ftk_uas_kisi',
      title: 'FTK UAS · Kisi-Kisi TM 6–14 (BAB 6–14)',
      abbr: 'FTK · UAS',
      desc: 'Bank soal UAS sesuai kisi-kisi BAB 6–14 dengan pengulangan 2× untuk soal salah.',
      storagePrefix: 'qz_ftk_uas_kisi',
      initialType,
      initialTab,
      types: [
        {
          key: 'uas150',
          icon: '📖',
          label: 'Bahan Belajar UAS',
          soalCount: uasStudyQuestions.length,
          desc: '150 soal studi kasus & konseptual-aplikatif mencakup BAB 6–14 (TM 6–14). Pengulangan 2× aktif!',
          typeClass: 'qz-type-learn',
          badgeBg: 'color-mix(in srgb, var(--accent) 12%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--accent) 40%, transparent)',
          badgeColor: 'var(--accent-text)',
          badgeLabel: 'BELAJAR · 150 SOAL',
        },
        {
          key: 'uas50',
          icon: '⏱️',
          label: 'Simulasi UAS Serius',
          soalCount: uasPracticeQuestions.length,
          desc: '50 soal simulasi ujian cakupan BAB 6–14 (TM 6–14). Cocok untuk uji kesiapan sebelum hari-H.',
          typeClass: 'qz-type-practice',
          badgeBg: 'color-mix(in srgb, var(--warn) 12%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--warn) 40%, transparent)',
          badgeColor: 'var(--warn)',
          badgeLabel: 'SIMULASI · 50 SOAL',
        },
      ],
      getQuestions: (_, type) => (
        type === 'uas150'
          ? uasStudyQuestions.map(normalizeQ)
          : uasPracticeQuestions.map(normalizeQ)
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
    const is150 = type === 'uas150';
    const qs = (is150 ? uasStudyQuestions : uasPracticeQuestions).map(normalizeQ);
    setChoiceModal({
      key: `ftk_${type}_${directPrint ? 'p' : 'c'}`,
      showChoiceFirst: !directPrint,
      title: is150 ? 'Bahan Belajar UAS FTK (150 Soal)' : 'Latihan Simulasi UAS FTK (50 Soal)',
      subtitle: 'Falsafah & Teori Keperawatan · Kisi-Kisi UAS TM 6–14 (BAB 6–14)',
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
        <section className="uas-hero-grid">
          <div className="uas-hero-card">
            <div>
              <span className="uas-hero-kicker">
                <i className="fa-solid fa-stethoscope" aria-hidden="true" /> Falsafah &amp; Teori Keperawatan · UAS
              </span>
              <h1 className="uas-hero-title">FTK Sesuai Kisi-Kisi</h1>
              <p className="uas-hero-lead">
                Bank soal resmi <strong>620 soal</strong> berbasis Buku Teori Keperawatan:
                <strong> 200 soal UAS</strong> (cakupan <strong>TM 6–14 / BAB 6–14</strong>) ditambah
                <strong> 14 paket latsol Per-TM/BAB</strong> (30 soal/bab). Setiap jawaban salah diulang <strong>2×</strong> (di tengah &amp; menjelang akhir) biar makin nempel.
              </p>
            </div>
            <div className="uas-hero-actions">
              <Link to={PATHS.uas} className="qz-row-link">← Kembali ke Pusat UAS</Link>
              <Link to="/quiziz/ftk/materi" className="qz-row-link">
                <i className="fa-solid fa-book-open" aria-hidden="true" /> Baca Buku FTK (14 BAB)
              </Link>
            </div>
          </div>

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
            <i className="fa-solid fa-graduation-cap" aria-hidden="true" /> UAS Kisi-Kisi (TM 6–14 · 200 Soal)
          </button>
          <button
            type="button"
            role="tab"
            className="uas-tab-btn"
            aria-selected={tab === 'pertm'}
            onClick={() => setTab('pertm')}
          >
            <i className="fa-solid fa-layer-group" aria-hidden="true" /> Latsol Per TM / BAB (14 BAB · 420 Soal)
          </button>
          <button
            type="button"
            role="tab"
            className="uas-tab-btn"
            aria-selected={tab === 'uts'}
            onClick={() => setTab('uts')}
          >
            <i className="fa-solid fa-box-archive" aria-hidden="true" /> Arsip UTS BAB 1–6 (150 Soal)
          </button>
        </div>

        {/* ── TAB 1: UAS KISI-KISI (BAB 6–14 / TM 6–14) ── */}
        {tab === 'uas' && (
          <section className="uas-pack-grid" aria-label="Paket UAS FTK sesuai kisi-kisi">
            <article className="uas-pack-card">
              <div>
                <span className="uas-pill uas-pill--accent">Sesuai Kisi-Kisi · TM 6–14</span>
                <h3>Bahan Belajar UAS FTK (150 Soal)</h3>
                <p>
                  Cakupan lengkap <strong>BAB 6–14</strong> (Nightingale, Henderson, Orem, Roy, Neuman, Kolcaba, Pender, Peplau, Pendekatan Sistem).
                  Dilengkapi pembahasan konseptual &amp; pengulangan otomatis 2× untuk soal yang salah.
                </p>
              </div>
              <div className="uas-pack-meta">
                <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 150 Soal</span>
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
                <span className="uas-pill uas-pill--ok">Simulasi Ujian · TM 6–14</span>
                <h3>Latihan Simulasi UAS FTK (50 Soal)</h3>
                <p>
                  50 soal pilihan berstandar ujian dari cakupan <strong>BAB 6–14</strong> dengan distribusi kunci seimbang A–E.
                  Cocok untuk mengukur kesiapan dengan Timed Mode (60 menit) maupun santai.
                </p>
              </div>
              <div className="uas-pack-meta">
                <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 50 Soal</span>
                <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2× (Tengah &amp; Akhir)</span>
                <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Terpisah</span>
              </div>
              <div className="uas-pack-actions">
                <button type="button" className="qz-btn qz-btn-primary" onClick={() => promptFtkUas('uas50', false)}>
                  Mulai Simulasi UAS (50 Soal) →
                </button>
                <button type="button" className="qz-row-link" onClick={() => promptFtkUas('uas50', true)} title="Print / simpan PDF 50 soal UAS FTK">
                  <i className="fa-solid fa-print" aria-hidden="true" /> Print
                </button>
                <button type="button" className="qz-row-link" onClick={() => startFtkUas('uas50', 'ranking')}>
                  <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                </button>
              </div>
            </article>
          </section>
        )}

        {/* ── TAB 2: LATSOL PER TM / PER BAB (BAB 1–14) ── */}
        {tab === 'pertm' && (
          <section aria-label="Latsol FTK per TM dan BAB">
            <div className="uas-sec-head" style={{ marginBottom: 14 }}>
              <div>
                <h2 className="uas-sec-title">Latsol Per TM / Per BAB (30 Soal per BAB)</h2>
                <p className="uas-sec-sub">
                  Pilih BAB yang ingin dicoba. Soal salah otomatis diulang di tengah (soal ke-15) dan menjelang selesai!
                </p>
              </div>
              <div className="qz-filters" role="group" aria-label="Filter cakupan BAB">
                {[
                  { id: 'all', label: 'Semua (14 BAB)' },
                  { id: 'uas', label: 'Kisi-Kisi UAS (BAB 6–14)' },
                  { id: 'uts', label: 'Materi UTS (BAB 1–5)' },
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
                    <h3 className="uas-bab-title" style={{ marginTop: 8 }}>{ch.title}</h3>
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
                <p>
                  100 soal latihan UTS dari naskah FTK BAB 1–6 (Falsafah, Paradigma, Holisme &amp; Humanisme, Konsep Teori, hingga Nightingale).
                </p>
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
                <p>
                  50 soal studi kasus tingkat sulit cakupan UTS BAB 1–6 lengkap dengan kunci jawaban dan pembahasan konseptual.
                </p>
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
            <b>Catatan Pemetaan TM:</b> Buku FTK disusun per BAB 1–14. Paket UAS TM 6–14 dipetakan ke <strong>BAB 6–14</strong> (Teori Florence Nightingale hingga Konsep &amp; Pendekatan Sistem). Tetap cocokan dengan silabus terbaru dosen pengampu.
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
