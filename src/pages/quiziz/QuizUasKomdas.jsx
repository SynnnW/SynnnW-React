// src/pages/quiziz/QuizUasKomdas.jsx — route: /quizizuas/komdas
// Halaman khusus Komunikasi Dasar Keperawatan (Komdas) UAS & Per-TM:
//   1. UAS Kisi-Kisi (TM 9–14: 150 Soal Belajar + 50 Soal Latihan/Tryout — 0% duplikat)
//   2. Latsol Per TM (TM 1–7 & TM 9–14: 13 TM × 30 Soal = 390 Soal) — tiap TM ranking terpisah + link baca materi
//   3. Arsip UTS Komdas (TM 1–7: 150 Soal Belajar + 50 Soal Latihan/Tryout)
// Semua paket berjalan di QuizEngine dengan sistem pengulangan 2× untuk soal salah & maskot 2D + Chat AI.
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { doc, onSnapshot } from '@/lib/firestoreCompat';
import QuizShell from '../../components/quiz/QuizShell';
import QuizEngine from '../../components/quiz/QuizEngine';
import PrintStudioModal from '../../components/quiz/PrintStudioModal';
import KomdasUasUrgentBanner from '../../components/quiz/KomdasUasUrgentBanner';
import CollapsibleDesc from '../../components/quiz/CollapsibleDesc';
import QuickRecallPanel from '../../components/quiz/QuickRecallPanel';
import { UasCountdownToggleBtn, useUasCountdownVisible } from '../../components/quiz/useUasCountdownVisible';
import { quizDb } from '../../components/quiz/useQuizAuth';
import { chapters as KOMDAS_CHAPTERS } from '../../data/quiziz/komdas/manifest';
import { soalPerTM } from '../../data/quiziz/komdas/soalPerTm';
import { KOMDAS_QUICK_RECALL, komdasUas35Hard } from '../../data/quiziz/komdas/recallAndUas35';
import { questionsUAS60 } from '../../data/quiziz/komdas/uas60Kisi';
import { questionsUAS150 } from '../../data/quiziz/komdas/uas150';
import { questionsUAS50 } from '../../data/quiziz/komdas/uas50';
import { questionsUTS150 } from '../../data/quiziz/komdas/uts150';
import { questionsUTS50 } from '../../data/quiziz/komdas/uts50';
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

const normalizeQ = (q, idx) => ({
  ...q,
  id: q.id ?? idx + 1,
  text: q.text ?? q.question,
  correct: q.correct ?? q.correctIndex,
  materiTag: q.materiTag || (q.tm ? `TM ${q.tm} · Komdas` : ''),
  materiSub: q.materiSub || q.topic || '',
});

const pad2 = (n) => String(Math.max(0, n)).padStart(2, '0');
const KOMDAS_SUBJ = UAS_SUBJECTS.find((s) => s.slug === 'komdas');

export default function QuizUasKomdas() {
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') || 'uas'; // 'uas' | 'pertm' | 'uts'
  const autoPack = params.get('auto');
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
    () => getSubjectExamIso(KOMDAS_SUBJ, session, overrides),
    [session, overrides]
  );
  const examTimeLabel = getSubjectSessionTime(KOMDAS_SUBJ, session);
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
    if (scopeFilter === 'uas') return KOMDAS_CHAPTERS.filter((c) => c.scope === 'uas');
    if (scopeFilter === 'uts') return KOMDAS_CHAPTERS.filter((c) => c.scope === 'uts');
    return KOMDAS_CHAPTERS;
  }, [scopeFilter]);

  /* ── Launchers ke QuizEngine ── */
  const startKomdasUas = (initialType = 'uas60', initialTab = 'mulai') => {
    setActiveQuiz({
      key: 'komdas_uas',
      title: 'Komdas UAS · Kisi-Kisi TM 9–14',
      abbr: 'Komdas · UAS',
      desc: 'Bank soal HOTS studi kasus UAS Komunikasi Dasar Keperawatan (TM 9–14: 60 Soal Kisi-Kisi Resmi + 150 Belajar + 50 Tryout) dengan pengulangan 2× untuk soal salah.',
      storagePrefix: 'qz_komdas_uas',
      initialType,
      initialTab,
      types: [
        {
          key: 'uas35',
          icon: '🎯',
          label: '35 Soal UAS Sulit Ringkas Komdas (HOTS)',
          soalCount: komdasUas35Hard.length,
          hardModeMinutes: 40,
          desc: '35 soal HOTS pilihan (5 soal × 7 kisi-kisi UAS TM 9–14) dengan panjang opsi A–E sama rata & label Bagian Materi di tiap soal.',
          typeClass: 'qz-type-practice',
          badgeBg: 'color-mix(in srgb, var(--accent) 14%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--accent) 44%, transparent)',
          badgeColor: 'var(--accent-text)',
          badgeLabel: 'HOTS RINGKAS · 35 SOAL',
        },
        {
          key: 'uas60',
          icon: '🔥',
          label: 'Kisi-Kisi Resmi UAS Komdas (60 Soal HOTS)',
          soalCount: questionsUAS60.length,
          desc: '60 soal studi kasus HOTS tambahan yang disusun persis mengikuti 7 poin kisi-kisi resmi dosen (50 soal berbasis kasus · total bobot CPMK 15%).',
          typeClass: 'qz-type-practice',
          badgeBg: 'color-mix(in srgb, var(--warn) 15%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--warn) 45%, transparent)',
          badgeColor: 'var(--warn)',
          badgeLabel: 'KISI-KISI RESMI · 60 SOAL',
        },
        {
          key: 'uas150',
          icon: '📖',
          label: 'Bahan Belajar UAS Komdas',
          soalCount: questionsUAS150.length,
          desc: '150 soal studi kasus HOTS mencakup TM 9–14 (25 soal/TM) lengkap dengan pembahasan & pengulangan 2×.',
          typeClass: 'qz-type-learn',
          badgeBg: 'color-mix(in srgb, var(--accent) 12%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--accent) 40%, transparent)',
          badgeColor: 'var(--accent-text)',
          badgeLabel: 'BELAJAR · 150 SOAL',
        },
        {
          key: 'uas50',
          icon: '⏱️',
          label: 'Latihan / Tryout UAS Komdas',
          soalCount: questionsUAS50.length,
          desc: '50 soal studi kasus HOTS TM 9–14 (100% soal berbeda dari paket Belajar 150). Cocok untuk simulasi ujian!',
          typeClass: 'qz-type-practice',
          badgeBg: 'color-mix(in srgb, var(--warn) 12%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--warn) 40%, transparent)',
          badgeColor: 'var(--warn)',
          badgeLabel: 'TRYOUT · 50 SOAL',
        },
      ],
      getQuestions: (_, type) => {
        if (type === 'uas35') return komdasUas35Hard.map(normalizeQ);
        if (type === 'uas60') return questionsUAS60.map(normalizeQ);
        if (type === 'uas150') return questionsUAS150.map(normalizeQ);
        return questionsUAS50.map(normalizeQ);
      },
    });
  };

  const startTmQuiz = (chapter, initialTab = 'mulai') => {
    const qs = (soalPerTM[chapter.id] || []).map(normalizeQ);
    setActiveQuiz({
      key: `komdas_${chapter.id}`,
      title: `Komdas · ${chapter.tmLabel} — ${chapter.title}`,
      abbr: `Komdas · ${chapter.tmLabel}`,
      desc: `${qs.length} soal HOTS studi kasus ${chapter.tmLabel} dengan pengulangan 2× untuk soal salah.`,
      storagePrefix: `qz_komdas_${chapter.id}`,
      materiUrl: babPath('komdas', 'materi', chapter.materiId),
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

  const startKomdasUts = (initialType = 'uts150', initialTab = 'mulai') => {
    setActiveQuiz({
      key: 'uts_komdas',
      title: 'Arsip UTS Komdas · TM 1–7',
      abbr: 'Komdas · UTS',
      desc: 'Bank soal UTS Komunikasi Dasar Keperawatan TM 1–7 (150 Belajar + 50 Latihan Tryout).',
      storagePrefix: 'qz_uts_komdas',
      initialType,
      initialTab,
      types: [
        {
          key: 'uts150',
          icon: '📖',
          label: 'Bahan Belajar UTS Komdas',
          soalCount: questionsUTS150.length,
          desc: '150 soal studi kasus HOTS TM 1–7 lengkap pembahasan (0% duplikat dengan paket Latihan 50).',
          typeClass: 'qz-type-learn',
          badgeBg: 'color-mix(in srgb, var(--accent) 12%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--accent) 40%, transparent)',
          badgeColor: 'var(--accent-text)',
          badgeLabel: 'UTS · 150 SOAL',
        },
        {
          key: 'uts50',
          icon: '⏱️',
          label: 'Latihan / Tryout UTS Komdas',
          soalCount: questionsUTS50.length,
          desc: '50 soal simulasi UTS TM 1–7 berstandar HOTS untuk uji kesiapan.',
          typeClass: 'qz-type-practice',
          badgeBg: 'color-mix(in srgb, var(--warn) 12%, transparent)',
          badgeBorder: 'color-mix(in srgb, var(--warn) 40%, transparent)',
          badgeColor: 'var(--warn)',
          badgeLabel: 'UTS · 50 SOAL',
        },
      ],
      getQuestions: (_, type) => (
        type === 'uts150'
          ? questionsUTS150.map(normalizeQ)
          : questionsUTS50.map(normalizeQ)
      ),
    });
  };

  /* ── Prompt Online vs Offline Print ── */
  const buildUasChoiceModal = (type, directPrint = false) => {
    const metaByType = {
      uas35: {
        qs: komdasUas35Hard,
        title: '35 Soal UAS Sulit Ringkas Komdas (HOTS · 7 Kisi-Kisi)',
        subtitle: 'Komunikasi Dasar Keperawatan · 5 Soal × 7 Kisi-Kisi UAS (TM 9–14) · Opsi A–E Setara + Label Bagian Materi',
      },
      uas60: {
        qs: questionsUAS60,
        title: 'Paket Kisi-Kisi Resmi UAS Komdas (60 Soal HOTS Tambahan)',
        subtitle: 'Komunikasi Dasar Keperawatan · 7 Topik Kisi-Kisi Resmi TM 9–14 (Proporsi 50 Soal Kasus · Bobot CPMK 15%)',
      },
      uas150: {
        qs: questionsUAS150,
        title: 'Bahan Belajar UAS Komdas (150 Soal)',
        subtitle: 'Komunikasi Dasar Keperawatan · Kisi-Kisi UAS TM 9–14',
      },
      uas50: {
        qs: questionsUAS50,
        title: 'Latihan / Tryout UAS Komdas (50 Soal)',
        subtitle: 'Komunikasi Dasar Keperawatan · Kisi-Kisi UAS TM 9–14',
      },
    };
    const picked = metaByType[type] || metaByType.uas60;
    const qs = picked.qs.map(normalizeQ);
    return {
      key: `komdas_${type}_${directPrint ? 'p' : 'c'}`,
      showChoiceFirst: !directPrint,
      title: picked.title,
      subtitle: picked.subtitle,
      questions: qs,
      onStartOnline: () => startKomdasUas(type, 'mulai'),
    };
  };

  const promptKomdasUas = (type, directPrint = false) => {
    setChoiceModal(buildUasChoiceModal(type, directPrint));
  };

  useEffect(() => {
    if (autoPack === 'uas60' || autoPack === 'uas35') {
      const targetPack = autoPack;
      const id = setTimeout(() => {
        const next = new URLSearchParams(params);
        next.delete('auto');
        setParams(next, { replace: true });
        setChoiceModal(buildUasChoiceModal(targetPack, false));
      }, 0);
      return () => clearTimeout(id);
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPack]);

  const promptTmQuiz = (chapter, directPrint = false) => {
    const qs = (soalPerTM[chapter.id] || []).map(normalizeQ);
    setChoiceModal({
      key: `komdas_${chapter.id}_${directPrint ? 'p' : 'c'}`,
      showChoiceFirst: !directPrint,
      title: `Komdas · ${chapter.tmLabel} — ${chapter.title}`,
      subtitle: `Latsol Per TM (${chapter.scope.toUpperCase()}) · ${qs.length} Soal`,
      questions: qs,
      onStartOnline: () => startTmQuiz(chapter, 'mulai'),
    });
  };

  const promptKomdasUts = (type, directPrint = false) => {
    const is150 = type === 'uts150';
    const qs = (is150 ? questionsUTS150 : questionsUTS50).map(normalizeQ);
    setChoiceModal({
      key: `komdas_${type}_${directPrint ? 'p' : 'c'}`,
      showChoiceFirst: !directPrint,
      title: is150 ? 'Bahan Belajar UTS Komdas (150 Soal)' : 'Latihan / Tryout UTS Komdas (50 Soal)',
      subtitle: 'Komunikasi Dasar Keperawatan · Arsip UTS TM 1–7',
      questions: qs,
      onStartOnline: () => startKomdasUts(type, 'mulai'),
    });
  };

  if (activeQuiz) {
    return (
      <QuizEngine
        key={`${activeQuiz.key}_${activeQuiz.initialType}_${activeQuiz.initialTab || 'mulai'}`}
        subjects={[{
          key: activeQuiz.key,
          icon: '💬',
          name: activeQuiz.title,
          abbr: activeQuiz.abbr,
          available: true,
          color: 'var(--accent-text)',
          gradient: 'var(--accent)',
          desc: activeQuiz.desc,
          materiLabel: 'Baca Materi Komdas',
          materiUrl: activeQuiz.materiUrl || '/quiziz/komdas/materi',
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
        {/* ── Pengumuman Mendesak + 7 Kisi-Kisi Resmi UAS Komdas (50 Soal Kasus · Bobot CPMK 15%) ── */}
        <KomdasUasUrgentBanner
          onStartUas60={() => promptKomdasUas('uas60', false)}
          onPrintUas60={() => promptKomdasUas('uas60', true)}
        />

        {/* ── Hero Komdas UAS + Live Countdown ── */}
        <section className={`uas-hero-grid${showCountdown ? '' : ' uas-hero-grid--single'}`}>
          <div className="uas-hero-card">
            <div>
              <span className="uas-hero-kicker">
                <i className="fa-solid fa-comments" aria-hidden="true" /> Komunikasi Dasar Keperawatan · UAS
              </span>
              <h1 className="uas-hero-title">Komdas Lengkap (885 Soal)</h1>
              <CollapsibleDesc label="Lihat rincian bank soal" closeLabel="Tutup rincian">
                <p className="uas-hero-lead" style={{ margin: 0 }}>
                  Update lengkap berbasis Kisi-Kisi Resmi, RPS &amp; PPT FKEP UNEJ:{' '}
                  <strong>Bacaan Mengingat Sebelum Ujian (7 Kisi-Kisi)</strong>,{' '}
                  <strong>35 Soal UAS Sulit Ringkas (HOTS)</strong>,{' '}
                  <strong>60 soal HOTS Kisi-Kisi Resmi UAS</strong>,{' '}
                  <strong>200 soal UAS TM 9–14 (150 Belajar + 50 Tryout)</strong>,{' '}
                  <strong>390 soal Per-TM (13 TM × 30 soal)</strong>, dan <strong>200 soal Arsip UTS (TM 1–7)</strong>.
                  Tiap paket punya <strong>ranking terpisah</strong>, pengulangan <strong>2×</strong> soal salah, plus opsi A–E diacak otomatis!
                </p>
              </CollapsibleDesc>
            </div>
            <div className="uas-hero-actions">
              <button
                type="button"
                className="qz-btn qz-btn-primary"
                onClick={() => promptKomdasUas('uas35', false)}
              >
                <i className="fa-solid fa-bolt" aria-hidden="true" /> Mulai 35 Soal Sulit →
              </button>
              <button
                type="button"
                className="qz-row-link"
                onClick={() => setTab('ringkas')}
              >
                <i className="fa-solid fa-brain" aria-hidden="true" /> Bacaan Mengingat (7 Materi)
              </button>
              <Link to={PATHS.uas} className="qz-row-link">← Kembali ke Pusat UAS</Link>
              <Link to="/quiziz/komdas/materi" className="qz-row-link">
                <i className="fa-solid fa-book-open" aria-hidden="true" /> Materi Komdas (13 TM)
              </Link>
              <Link to={PATHS.osce} className="qz-row-link">
                <i className="fa-solid fa-user-nurse" aria-hidden="true" /> Simulasi OSCE
              </Link>
              <UasCountdownToggleBtn show={showCountdown} onToggle={toggleCountdown} />
            </div>
          </div>

          {showCountdown && (
          <div className="uas-hero-card uas-hero-card--accent" aria-live="polite">
            <div>
              <span className="uas-hero-kicker">
                <i className="fa-solid fa-clock" aria-hidden="true" /> Countdown UAS Komdas · {activeSessionMeta.label} ({activeSessionMeta.classes})
              </span>
              <div className="uas-next-subject">Jadwal Ujian Komdas</div>
              <div className="uas-next-date">
                {KOMDAS_SUBJ?.dayLabel} · {examTimeLabel || formatExamDate(examDateIso)}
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

        {/* ── Tabs Mode Komdas ── */}
        <div className="uas-tabs" role="tablist" aria-label="Pilih paket soal Komdas">
          <button
            type="button"
            role="tab"
            className="uas-tab-btn"
            aria-selected={tab === 'ringkas'}
            onClick={() => setTab('ringkas')}
          >
            <i className="fa-solid fa-brain" aria-hidden="true" /> Bacaan Mengingat (7 Kisi-Kisi)
          </button>
          <button
            type="button"
            role="tab"
            className="uas-tab-btn"
            aria-selected={tab === 'uas'}
            onClick={() => setTab('uas')}
          >
            <i className="fa-solid fa-graduation-cap" aria-hidden="true" /> UAS TM 9–14 (35 Sulit + 60 + 150 + 50)
          </button>
          <button
            type="button"
            role="tab"
            className="uas-tab-btn"
            aria-selected={tab === 'pertm'}
            onClick={() => setTab('pertm')}
          >
            <i className="fa-solid fa-layer-group" aria-hidden="true" /> Latsol Per TM (13 TM · 390 Soal)
          </button>
          <button
            type="button"
            role="tab"
            className="uas-tab-btn"
            aria-selected={tab === 'uts'}
            onClick={() => setTab('uts')}
          >
            <i className="fa-solid fa-box-archive" aria-hidden="true" /> Arsip UTS TM 1–7 (200 Soal)
          </button>
        </div>

        {/* ── TAB 0: BACAAN MENGINGAT SEBELUM UJIAN (7 KISI-KISI KOMDAS) ── */}
        {tab === 'ringkas' && (
          <QuickRecallPanel
            data={KOMDAS_QUICK_RECALL}
            onStartUas35={() => promptKomdasUas('uas35', false)}
            onPrintUas35={() => promptKomdasUas('uas35', true)}
            uas35Label="Latihan 35 Soal UAS Sulit"
          />
        )}

        {/* ── TAB 1: UAS KISI-KISI (TM 9–14) ── */}
        {tab === 'uas' && (
          <section className="uas-pack-grid" aria-label="Paket UAS Komdas TM 9 sampai 14">
            <article className="uas-pack-card uas-pack-card--featured" style={{ gridColumn: '1 / -1' }}>
              <div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                  <span className="uas-pill uas-pill--accent">RINGKAS &amp; SULIT · 35 SOAL HOTS</span>
                  <span className="uas-pill uas-pill--ok">Panjang Opsi A–E Setara + Label Materi</span>
                </div>
                <h3>35 Soal UAS Sulit Ringkas Komdas (5 Soal × 7 Kisi-Kisi TM 9–14)</h3>
                <CollapsibleDesc label="Lihat cakupan 35 soal sulit" closeLabel="Tutup deskripsi">
                  <p style={{ margin: 0 }}>
                    Paket padat <strong>35 soal HOTS C4–C5</strong> yang pas dikerjakan menjelang ujian: setiap soal menampilkan{' '}
                    <strong>label Bagian Materi</strong> (TM 9 Yankes, TM 10 Agronursing, TM 11 Klien, TM 12 Keluarga, TM 13 Kelompok, TM 14a Antarperawat, TM 14b Nakes/SBAR–TBAK) dan seluruh opsi A–E dibuat sama panjang agar tidak mudah ditebak.
                  </p>
                </CollapsibleDesc>
              </div>
              <div className="uas-pack-meta">
                <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 35 Soal HOTS</span>
                <span><i className="fa-solid fa-scale-balanced" aria-hidden="true" /> Opsi Sama Panjang</span>
                <span><i className="fa-solid fa-tag" aria-hidden="true" /> Label Bagian Materi</span>
                <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Khusus 35</span>
              </div>
              <div className="uas-pack-actions">
                <button type="button" className="qz-btn qz-btn-primary" onClick={() => promptKomdasUas('uas35', false)}>
                  Mulai 35 Soal Sulit Komdas →
                </button>
                <button type="button" className="qz-row-link" onClick={() => setTab('ringkas')}>
                  <i className="fa-solid fa-brain" aria-hidden="true" /> Bacaan Mengingat
                </button>
                <button type="button" className="qz-row-link" onClick={() => promptKomdasUas('uas35', true)}>
                  <i className="fa-solid fa-print" aria-hidden="true" /> Print 35 Soal
                </button>
                <button type="button" className="qz-row-link" onClick={() => startKomdasUas('uas35', 'ranking')}>
                  <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                </button>
              </div>
            </article>

            <article className="uas-pack-card uas-pack-card--featured" style={{ gridColumn: '1 / -1' }}>
              <div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                  <span className="uas-pill uas-pill--urgent">BARU · KISI-KISI RESMI DOSEN</span>
                  <span className="uas-pill uas-pill--accent">7 Topik · Proporsi 50 Soal Kasus (CPMK 15%)</span>
                </div>
                <h3>Paket Kisi-Kisi Resmi UAS Komdas (60 Soal HOTS Tambahan)</h3>
                <CollapsibleDesc label="Lihat 7 topik kisi-kisi" closeLabel="Tutup deskripsi">
                  <p style={{ margin: 0 }}>
                    60 soal studi kasus HOTS terbaru yang dipetakan langsung ke <strong>7 topik kisi-kisi resmi UAS</strong>:
                    (1) Perspektif, Trend &amp; Isu Yankes [10 soal / bobot 8], (2) Lingkup Agronursing [10 soal / bobot 8],
                    (3) Interpersonal Klien [8 soal / bobot 7], (4) Interpersonal Keluarga [8 soal / bobot 7],
                    (5) Interpersonal Kelompok [7 soal / bobot 6], (6) Interpersonal Perawat [8 soal / bobot 7], dan
                    (7) Interpersonal Tenaga Kesehatan Lain [9 soal / bobot 7].
                  </p>
                </CollapsibleDesc>
              </div>
              <div className="uas-pack-meta">
                <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 60 Soal HOTS Kasus</span>
                <span><i className="fa-solid fa-shuffle" aria-hidden="true" /> Opsi A–E Diacak Otomatis</span>
                <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2× (Tengah &amp; Akhir)</span>
                <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Khusus Kisi-Kisi 60</span>
              </div>
              <div className="uas-pack-actions">
                <button type="button" className="qz-btn qz-btn-primary" onClick={() => promptKomdasUas('uas60', false)}>
                  Mulai 60 Soal Kisi-Kisi Resmi →
                </button>
                <button type="button" className="qz-row-link" onClick={() => promptKomdasUas('uas60', true)} title="Print / simpan PDF 60 soal kisi-kisi resmi + kunci jawaban">
                  <i className="fa-solid fa-print" aria-hidden="true" /> Print 60 Soal
                </button>
                <button type="button" className="qz-row-link" onClick={() => startKomdasUas('uas60', 'ranking')}>
                  <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                </button>
              </div>
            </article>

            <article className="uas-pack-card">
              <div>
                <span className="uas-pill uas-pill--accent">Kisi-Kisi UAS · TM 9–14</span>
                <h3>Bahan Belajar UAS Komdas (150 Soal)</h3>
                <CollapsibleDesc label="Lihat cakupan TM 9–14" closeLabel="Tutup deskripsi">
                  <p style={{ margin: 0 }}>
                    150 soal HOTS studi kasus (25 soal/TM) mencakup <strong>TM 9–14</strong>: Tren &amp; Isu Pelayanan Kesehatan,
                    Agronursing, Klien (Peplau), Keluarga (7C &amp; FCC), Kelompok, hingga Perawat–Perawat (SBAR, I-PASS, DESC, CUS).
                  </p>
                </CollapsibleDesc>
              </div>
              <div className="uas-pack-meta">
                <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 150 Soal</span>
                <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2× (Tengah &amp; Akhir)</span>
                <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Terpisah</span>
              </div>
              <div className="uas-pack-actions">
                <button type="button" className="qz-btn qz-btn-primary" onClick={() => promptKomdasUas('uas150', false)}>
                  Mulai Belajar UAS (150 Soal) →
                </button>
                <button type="button" className="qz-row-link" onClick={() => promptKomdasUas('uas150', true)} title="Print / simpan PDF 150 soal + kunci jawaban">
                  <i className="fa-solid fa-print" aria-hidden="true" /> Print
                </button>
                <button type="button" className="qz-row-link" onClick={() => startKomdasUas('uas150', 'ranking')}>
                  <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                </button>
              </div>
            </article>

            <article className="uas-pack-card">
              <div>
                <span className="uas-pill uas-pill--ok">Tryout Ujian · 0% Duplikat</span>
                <h3>Latihan / Tryout UAS Komdas (50 Soal)</h3>
                <CollapsibleDesc label="Lihat deskripsi paket" closeLabel="Tutup deskripsi">
                  <p style={{ margin: 0 }}>
                    50 soal studi kasus HOTS baru (100% berbeda dari paket 150) untuk simulasi ujian UAS <strong>TM 9–14</strong>{' '}
                    dengan kunci jawaban acak merata A–E.
                  </p>
                </CollapsibleDesc>
              </div>
              <div className="uas-pack-meta">
                <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 50 Soal</span>
                <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2× (Tengah &amp; Akhir)</span>
                <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Terpisah</span>
              </div>
              <div className="uas-pack-actions">
                <button type="button" className="qz-btn qz-btn-primary" onClick={() => promptKomdasUas('uas50', false)}>
                  Mulai Tryout UAS (50 Soal) →
                </button>
                <button type="button" className="qz-row-link" onClick={() => promptKomdasUas('uas50', true)} title="Print / simpan PDF 50 soal + kunci jawaban">
                  <i className="fa-solid fa-print" aria-hidden="true" /> Print
                </button>
                <button type="button" className="qz-row-link" onClick={() => startKomdasUas('uas50', 'ranking')}>
                  <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                </button>
              </div>
            </article>
          </section>
        )}

        {/* ── TAB 2: LATSOL PER TM (13 TM × 30 SOAL) ── */}
        {tab === 'pertm' && (
          <section aria-label="Latsol Komdas per TM">
            <div className="uas-sec-head" style={{ marginBottom: 14 }}>
              <div>
                <h2 className="uas-sec-title">Latsol Per TM — Komdas (30 Soal / TM)</h2>
                <p className="uas-sec-sub">
                  Catatan RPS: TM 8 adalah UTS. Tiap TM punya 30 soal HOTS studi kasus + ranking khusus TM itu sendiri.
                </p>
              </div>
              <div className="qz-filters" role="group" aria-label="Filter cakupan TM Komdas">
                {[
                  { id: 'all', label: 'Semua (13 TM)' },
                  { id: 'uas', label: 'UAS (TM 9–14)' },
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
                        {ch.scope === 'uas' ? 'Kisi-Kisi UAS' : 'Cakupan UTS'}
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
                      Coba Latsol ({ch.soalCount} Soal) →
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
                    <Link to={babPath('komdas', 'materi', ch.materiId)} className="qz-row-link">
                      Materi
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ── TAB 3: ARSIP UTS KOMDAS (TM 1–7) ── */}
        {tab === 'uts' && (
          <section className="uas-pack-grid" aria-label="Arsip soal UTS Komdas TM 1 sampai 7">
            <article className="uas-pack-card">
              <div>
                <span className="uas-pill">Arsip UTS · TM 1–7</span>
                <h3>Bahan Belajar UTS Komdas (150 Soal)</h3>
                <CollapsibleDesc label="Lihat cakupan TM 1–7" closeLabel="Tutup deskripsi">
                  <p style={{ margin: 0 }}>
                    150 soal studi kasus HOTS mencakup <strong>TM 1–7</strong> (Konsep Dasar, Verbal/Nonverbal, Terapeutik,
                    Hambatan Klien, Sosial Budaya, Agronursing, &amp; Multidisiplin).
                  </p>
                </CollapsibleDesc>
              </div>
              <div className="uas-pack-meta">
                <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 150 Soal</span>
                <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2× Aktif</span>
                <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Terpisah</span>
              </div>
              <div className="uas-pack-actions">
                <button type="button" className="qz-btn qz-btn-primary" onClick={() => promptKomdasUts('uts150', false)}>
                  Mulai Belajar UTS (150 Soal) →
                </button>
                <button type="button" className="qz-row-link" onClick={() => promptKomdasUts('uts150', true)} title="Print / simpan PDF 150 soal UTS">
                  <i className="fa-solid fa-print" aria-hidden="true" /> Print
                </button>
                <button type="button" className="qz-row-link" onClick={() => startKomdasUts('uts150', 'ranking')}>
                  <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                </button>
              </div>
            </article>

            <article className="uas-pack-card">
              <div>
                <span className="uas-pill">Arsip UTS · Tryout</span>
                <h3>Latihan / Tryout UTS Komdas (50 Soal)</h3>
                <CollapsibleDesc label="Lihat deskripsi paket" closeLabel="Tutup deskripsi">
                  <p style={{ margin: 0 }}>
                    50 soal simulasi UTS <strong>TM 1–7</strong> (0% duplikat dari paket Belajar 150) lengkap dengan kunci acak merata &amp; pembahasan.
                  </p>
                </CollapsibleDesc>
              </div>
              <div className="uas-pack-meta">
                <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 50 Soal</span>
                <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2× Aktif</span>
                <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Terpisah</span>
              </div>
              <div className="uas-pack-actions">
                <button type="button" className="qz-btn qz-btn-primary" onClick={() => promptKomdasUts('uts50', false)}>
                  Mulai Tryout UTS (50 Soal) →
                </button>
                <button type="button" className="qz-row-link" onClick={() => promptKomdasUts('uts50', true)} title="Print / simpan PDF 50 soal UTS">
                  <i className="fa-solid fa-print" aria-hidden="true" /> Print
                </button>
                <button type="button" className="qz-row-link" onClick={() => startKomdasUts('uts50', 'ranking')}>
                  <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                </button>
              </div>
            </article>
          </section>
        )}

        <p className="qz-aibar">
          <i className="fa-solid fa-circle-info" aria-hidden="true" />
          <span>
            <b>Catatan RPS Komdas:</b> TM 8 adalah UTS, sehingga materi &amp; soal Per-TM terdiri dari <strong>TM 1–7 (UTS)</strong> dan{' '}
            <strong>TM 9–14 (UAS)</strong>. Untuk latihan praktikum interaksi perawat-pasien, coba juga <Link to={PATHS.osce}>Simulasi OSCE Komunikasi</Link>.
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
