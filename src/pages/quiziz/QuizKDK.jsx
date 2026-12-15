// src/pages/quiziz/QuizKDK.jsx — route: /quiziz/kdk
// Hub Lengkap Konsep Dasar Keperawatan (KDK · KKA1101):
//   1. Paket UAS KDK (100 Soal UAS TM 9–15 + 50 Soal Latihan HOTS C4–C5)
//   2. Latihan Per-TM (14 TM Aktif × 30 Soal = 420 Soal: TM 1–7 UTS & TM 9–15 UAS)
// Dilengkapi diagram slide resmi, bedah kasus LKM 1–4, label Bagian Materi di tiap soal, & Print Studio PDF.
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { doc, onSnapshot } from '@/lib/firestoreCompat';
import TMPicker from '../../components/quiz/TMPicker';
import QuizEngine from '../../components/quiz/QuizEngine';
import QuizShell from '../../components/quiz/QuizShell';
import CourseWorkspace from '../../components/quiz/CourseWorkspace';
import CollapsibleDesc from '../../components/quiz/CollapsibleDesc';
import PrintStudioModal from '../../components/quiz/PrintStudioModal';
import KdkQuestionMedia from '../../components/quiz/KdkQuestionMedia';
import QuickRecallPanel from '../../components/quiz/QuickRecallPanel';
import { UasCountdownToggleBtn, useUasCountdownVisible } from '../../components/quiz/useUasCountdownVisible';
import { AiDisclaimer } from '../../components/quiz/AiDisclaimer';
import { quizDb } from '../../components/quiz/useQuizAuth';
import { availableTM, KDK_MILESTONES, KDK_TM_META } from '../../data/quiziz/kdk/manifest';
import { soalPerTm, KDK_PER_TM_TOTAL } from '../../data/quiziz/kdk/soalPerTm';
import { kdkUas100, kdkUas50Hots, kdkKisiTambahan35, KDK_UAS_TOTAL } from '../../data/quiziz/kdk/uasKdkBank';
import { KDK_QUICK_RECALL, kdkUas35Hard } from '../../data/quiziz/kdk/recallAndUas35';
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
import { PATHS, babPath, materiPath } from '../../data/quiziz/routes';
import '../../styles/quizGlass.css';
import '../../styles/quizUas.css';

const normalizeQ = (q, i) => {
  const tmNum = typeof q.tm === 'number' ? q.tm : null;
  const meta = tmNum ? KDK_TM_META[tmNum] : null;
  return {
    ...q,
    id: q.id ?? i + 1,
    text: q.text ?? q.question,
    correct: q.correct ?? q.correctIndex,
    materiTag: q.materiTag || (meta ? `TM ${tmNum} · ${meta.shortTitle || meta.title}` : ''),
    materiSub: q.materiSub || q.topic || (meta?.scope === 'uas' ? 'Kisi-Kisi UAS KDK' : 'Cakupan UTS (TM 1–7)'),
  };
};

const pad2 = (n) => String(Math.max(0, n)).padStart(2, '0');
const KDK_SUBJ = UAS_SUBJECTS.find((s) => s.slug === 'kdk');

const KDK_OFFICIAL_KISI_KISI = [
  {
    no: '01',
    materi: 'Pelayanan Keperawatan dalam Sistem Pelayanan Kesehatan',
    tmLabel: 'TM 4',
    practiceTms: [4],
    lecturers: 'Dr. Ns. Dodi Wijaya · Ns. Anisah Ardiana · Ns. Alfid Tri Afandi · Ns. Ahmad Rifai · Ns. Yulia Kurniawati',
    items: [
      'Peran lulusan Ners dalam pelayanan kesehatan',
      'Sistem klien dalam keperawatan',
      'Tingkatan pelayanan kesehatan',
      'Pelayanan kesehatan primer dan sekunder',
    ],
  },
  {
    no: '02',
    materi: 'Keperawatan sebagai Profesi',
    tmLabel: 'TM 5–6',
    practiceTms: [5, 6],
    lecturers: 'Dr. Ns. Dodi Wijaya · Zainal Abidin · Ns. Anisah Ardiana · Ns. Nurfika Asmaningrum · Ns. Yulia Kurniawati · Rizeki Dwi Fibriansari · Ns. Dicky E. Kurniawan · Ns. Kholid Rosyidi M.N. · Desy Listyaningrum',
    items: [
      'Konsep profesi keperawatan',
      'Profesionalisme keperawatan sebagai profesi',
      'Nilai fundamental keperawatan sebagai profesi',
      'Kompetensi esensial keperawatan sebagai profesi',
      'Sosialisasi profesional keperawatan sebagai profesi',
      'Pembelajaran berkelanjutan keperawatan sebagai profesi',
    ],
  },
  {
    no: '03',
    materi: 'Konsep Moral dan Etika dalam Keperawatan',
    tmLabel: 'TM 9',
    practiceTms: [9],
    lecturers: 'Ns. Kholid Rosyidi M.N. · Yopi Darmawan · Ns. Alfid Tri Afandi · Elok Faradisa · Ns. Yulia Kurniawati',
    items: [
      'Konsep nilai, moral, dan etika',
      'Nilai-nilai esensial keperawatan',
      'Delapan prinsip etik keperawatan',
      'Ethics of Care',
      'Kode etik keperawatan',
      'Tahapan penyelesaian dilema etik',
    ],
  },
  {
    no: '04',
    materi: 'Aspek Legal dan Hukum dalam Keperawatan',
    tmLabel: 'TM 10 & LKM 3',
    practiceTms: [10, 12],
    lecturers: 'Rizeki Dwi Fibriansari · Ns. Dicky E. Kurniawan · Yopi Darmawan · Desy Listyaningrum',
    items: [
      'Legalitas kewenangan perawat (STR dan SIPP)',
      'Pelimpahan wewenang (delegatif dan mandat)',
      'Kewenangan dalam keadaan keterbatasan tertentu',
      'Pertolongan pertama dalam keadaan darurat',
      'Informed consent',
      'Perlindungan hukum dan incident report',
      'Penyelesaian sengketa hukum perdata',
      'Jenis sanksi dalam praktik keperawatan',
    ],
  },
  {
    no: '05',
    materi: 'Advokasi dalam Keperawatan',
    tmLabel: 'TM 11',
    practiceTms: [11],
    lecturers: 'Rizeki Dwi Fibriansari · Ns. Dicky E. Kurniawan · Yopi Darmawan · Ns. Alfid Tri Afandi · Ns. Ahmad Rifai · Ns. Retno Purwandari',
    items: [
      'Konsep dan tujuan advokasi keperawatan',
      'Prinsip etik advokasi',
      'Prinsip advokasi',
      'Strategi advokasi tingkat organisasi',
      'Moral distress dan moral resilience',
      'Komunikasi advokasi',
      'Karakteristik perawat advokat efektif',
    ],
  },
  {
    no: '06',
    materi: 'Konsep Kehilangan dan Berduka (Loss and Grief)',
    tmLabel: 'TM 13–14',
    practiceTms: [13, 14],
    lecturers: 'Zainal Abidin · Ns. Nurul Arifah · Desy Listyaningrum · Ns. Ikha Nurjihan · Elok Faradisa · Ns. Dwi Yoga Setyorini',
    items: [
      'Jenis-jenis kehilangan',
      'Tahapan berduka Kübler-Ross',
      'Bentuk respons berduka',
      'Jenis respons berduka',
      'Faktor yang memengaruhi proses berduka',
      'Diagnosis keperawatan pada kehilangan',
      'Intervensi keperawatan pada pasien berduka',
    ],
  },
  {
    no: '07',
    materi: 'Konsep Interprofessional Education & Collaborative Practice (IPE–IPC)',
    tmLabel: 'TM 15',
    practiceTms: [15],
    lecturers: 'Dr. Ns. Dodi Wijaya · Ns. Anisah Ardiana · Ns. Kholid Rosyidi M.N. · Ns. Nurfika Asmaningrum · Ns. Yulia Kurniawati',
    items: [
      'Definisi IPE dan IPC',
      'Konsep kolaborasi',
      'Domain kompetensi IPEC',
      'Strategi penerapan IPE-C',
      'Peran tenaga kesehatan dalam penerapan IPE-C',
    ],
  },
];

const KDK_KISI_BULLET_TOTAL = KDK_OFFICIAL_KISI_KISI.reduce((acc, g) => acc + g.items.length, 0);

export default function QuizKDK() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') || 'uas'; // 'uas' | 'pertm'
  const [selectedTm, setSelectedTm] = useState(null);
  const [activeUasQuiz, setActiveUasQuiz] = useState(null); // { initialType, initialTab }
  const [printPack, setPrintPack] = useState(null); // { key, title, subtitle, questions }
  const [showKisiDetail, setShowKisiDetail] = useState(false);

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
    () => getSubjectExamIso(KDK_SUBJ, session, overrides),
    [session, overrides]
  );
  const examTimeLabel = getSubjectSessionTime(KDK_SUBJ, session);
  const countdown = useMemo(() => getCountdownParts(examDateIso, nowMs), [examDateIso, nowMs]);

  useEffect(() => {
    if (activeUasQuiz || selectedTm !== null || (countdown.state !== 'upcoming' && countdown.state !== 'ongoing')) return undefined;
    const id = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(id);
  }, [activeUasQuiz, selectedTm, countdown.state]);

  const setTab = (nextTab) => {
    setParams(nextTab === 'uas' ? {} : { tab: nextTab }, { replace: true });
  };

  const tmInfo = useMemo(() => {
    const out = {};
    Object.values(KDK_TM_META).forEach((m) => {
      out[m.tm] = { title: m.title, desc: m.desc };
    });
    return out;
  }, []);

  const uas35HardNormalized = useMemo(() => kdkUas35Hard.map(normalizeQ), []);
  const kisiTambahan35Normalized = useMemo(() => kdkKisiTambahan35.map(normalizeQ), []);
  const uas100Normalized = useMemo(() => kdkUas100.map(normalizeQ), []);
  const uas50HotsNormalized = useMemo(() => kdkUas50Hots.map(normalizeQ), []);

  const activeMeta = selectedTm !== null ? KDK_TM_META[selectedTm] : null;
  const activeTmQuestions = useMemo(() => {
    if (selectedTm === null) return [];
    return (soalPerTm[selectedTm] || []).map(normalizeQ);
  }, [selectedTm]);

  const startKdkUas = (initialType = 'uas100', initialTab = 'mulai') => {
    setActiveUasQuiz({ initialType, initialTab });
  };

  /* ── Mode 1: QuizEngine Paket UAS KDK (100 Soal UAS / 50 Soal Latihan HOTS) ── */
  if (activeUasQuiz) {
    return (
      <div className="qz-app" style={{ width: '100%', maxWidth: 1380, margin: '0 auto', padding: 'clamp(16px, 2vw, 28px) clamp(12px, 2.4vw, 32px)' }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="qz-btn qz-btn-ghost qz-btn-sm"
            onClick={() => setActiveUasQuiz(null)}
          >
            ← Kembali ke Hub UAS &amp; Per-TM KDK
          </button>
          <button
            type="button"
            className="qz-btn qz-btn-glass qz-btn-sm"
            onClick={() => navigate(materiPath('kdk'))}
          >
            <i className="fa-solid fa-book-open" aria-hidden="true" /> Baca Materi KDK
          </button>
          <button
            type="button"
            className="qz-btn qz-btn-glass qz-btn-sm"
            onClick={() =>
              setPrintPack({
                key: 'print_kdk_uas100',
                title: 'UAS Konsep Dasar Keperawatan (100 Soal · Kisi-Kisi 7 Materi)',
                subtitle: 'Cakupan lengkap Kisi-Kisi UAS: Yankes (TM 4), Profesi (TM 5–6), Etika/Moral, Aspek Legal UU 17/2023, Advokasi, LKM 3, Loss & Grief, & IPE-CP.',
                questions: uas100Normalized,
              })
            }
          >
            <i className="fa-solid fa-print" aria-hidden="true" /> Print 100 Soal UAS
          </button>
          <button
            type="button"
            className="qz-btn qz-btn-glass qz-btn-sm"
            onClick={() =>
              setPrintPack({
                key: 'print_kdk_hots50',
                title: 'Latihan HOTS UAS KDK (50 Soal Studi Kasus C4–C5)',
                subtitle: '50 soal penalaran klinis 7 Materi Kisi-Kisi UAS: Yankes, Profesi, Etik-Legal UU 17/2023, Advokasi, Loss & Grief, & IPE-CP (opsi seragam pendek-panjang).',
                questions: uas50HotsNormalized,
              })
            }
          >
            <i className="fa-solid fa-print" aria-hidden="true" /> Print 50 Soal HOTS
          </button>
        </div>

        <AiDisclaimer />

        <QuizEngine
          key={`kdk_uas_${activeUasQuiz.initialType}_${activeUasQuiz.initialTab}`}
          subjects={[{
            key: 'kdk_uas',
            icon: '📋',
            name: 'UAS Konsep Dasar Keperawatan · Kisi-Kisi 7 Materi',
            abbr: 'KDK · UAS',
            available: true,
            color: 'var(--accent-text)',
            gradient: 'var(--accent)',
            desc: 'Bank soal UAS KDK (35 Sulit + 100 UAS + 50 HOTS C4–C5) sesuai Kisi-Kisi Resmi Dosen 7 Materi (TM 4, 5–6, 9–15) dengan opsi A–E panjang rata.',
            materiLabel: 'Baca Materi KDK (TM 1–15 & LKM 1–4)',
            materiUrl: materiPath('kdk'),
            navigateTo: materiPath('kdk'),
          }]}
          quizTypes={[
            {
              key: 'kisi35',
              icon: '✨',
              label: '35 Soal Pelengkap Kisi-Kisi & Slide Resmi KDK',
              soalCount: kisiTambahan35Normalized.length,
              hardModeMinutes: 40,
              desc: '35 soal tambahan khusus menutup celah Kisi-Kisi & PPT resmi: Moral Distress & Resilience, Green & Johnson, IPEC v3 (2023), Call-out/Check-back, 4 Strategi IPE-C, Kewenangan Material/Formal, Kredensialing 3 th, Keterbatasan Tertentu, Darurat 4 Tujuan, Incident Report, Sengketa Perdata Right-Based vs Interest-Based, 4 Jenis Sanksi, 9 Kompetensi Esensial TM 5, & Abbreviated Grief.',
              typeClass: 'qz-type-practice',
              badgeBg: 'color-mix(in srgb, var(--ok) 14%, transparent)',
              badgeBorder: 'color-mix(in srgb, var(--ok) 44%, transparent)',
              badgeColor: 'var(--ok)',
              badgeLabel: 'BARU · 35 SOAL KISI-KISI',
            },
            {
              key: 'uas35',
              icon: '🎯',
              label: '35 Soal UAS Sulit Ringkas KDK (HOTS)',
              soalCount: uas35HardNormalized.length,
              hardModeMinutes: 40,
              desc: '35 soal HOTS C4–C5 terfokus (5 soal × 7 Materi Kisi-Kisi UAS: TM 4, 5–6, 9–15) dengan opsi A–E rata pendek/panjang seimbang.',
              typeClass: 'qz-type-practice',
              badgeBg: 'color-mix(in srgb, var(--accent) 14%, transparent)',
              badgeBorder: 'color-mix(in srgb, var(--accent) 44%, transparent)',
              badgeColor: 'var(--accent-text)',
              badgeLabel: 'HOTS RINGKAS · 35 SOAL',
            },
            {
              key: 'uas100',
              icon: '📖',
              label: 'Paket UAS KDK (100 Soal · Kisi-Kisi 7 Materi)',
              soalCount: uas100Normalized.length,
              hardModeMinutes: 100,
              desc: '100 soal komprehensif sesuai 100% Kisi-Kisi UAS KDK (TM 4 Yankes, TM 5–6 Profesi, TM 9 Etika, TM 10 Legal, TM 11 Advokasi, TM 12 LKM 3, TM 13/14A Loss & Grief, TM 15 IPE-CP) beropsi rata.',
              typeClass: 'qz-type-learn',
              badgeBg: 'color-mix(in srgb, var(--accent) 12%, transparent)',
              badgeBorder: 'color-mix(in srgb, var(--accent) 40%, transparent)',
              badgeColor: 'var(--accent-text)',
              badgeLabel: 'UAS · 100 SOAL',
            },
            {
              key: 'hots50',
              icon: '🔥',
              label: 'Latihan HOTS UAS KDK (50 Soal C4–C5)',
              soalCount: uas50HotsNormalized.length,
              hardModeMinutes: 60,
              desc: '50 soal latihan HOTS vignette klinis 7 Materi Kisi-Kisi UAS dengan opsi A–E seragam (kombinasi pendek-padat & panjang-analitik agar tak bisa ditebak dari panjang jawaban).',
              typeClass: 'qz-type-practice',
              badgeBg: 'color-mix(in srgb, var(--warn) 14%, transparent)',
              badgeBorder: 'color-mix(in srgb, var(--warn) 44%, transparent)',
              badgeColor: 'var(--warn)',
              badgeLabel: 'LATIHAN HOTS · 50 SOAL (C4–C5)',
            },
          ]}
          storagePrefix="qz_kdk_uas"
          questionGetter={(_subjKey, typeKey) => {
            if (typeKey === 'kisi35') return kisiTambahan35Normalized;
            if (typeKey === 'uas35') return uas35HardNormalized;
            if (typeKey === 'hots50') return uas50HotsNormalized;
            return uas100Normalized;
          }}
          leaderboardKeyFor={(_subjKey, typeKey) => {
            if (typeKey === 'kisi35') return 'lb_kdk_uas_kisi35';
            if (typeKey === 'uas35') return 'lb_kdk_uas_h35';
            if (typeKey === 'hots50') return 'lb_kdk_uas_l50';
            return 'lb_kdk_uas_p100';
          }}
          initialSubject="kdk_uas"
          initialType={activeUasQuiz.initialType}
          initialTab={activeUasQuiz.initialTab}
          onExit={() => setActiveUasQuiz(null)}
          allowUnlockedAccess={true}
          renderQuestionMedia={(q) => <KdkQuestionMedia question={q} />}
        />

        {printPack && (
          <PrintStudioModal
            key={printPack.key}
            open
            onClose={() => setPrintPack(null)}
            mode="quiz"
            title={printPack.title}
            subtitle={printPack.subtitle}
            questions={printPack.questions}
          />
        )}
      </div>
    );
  }

  /* ── Mode 2: QuizEngine Latihan Per-TM (30 Soal per TM) ── */
  if (selectedTm !== null && activeMeta) {
    const subjKey = `kdk_tm${String(selectedTm).padStart(2, '0')}`;
    const typeKey = 'tm30';
    return (
      <div className="qz-app" style={{ width: '100%', maxWidth: 1380, margin: '0 auto', padding: 'clamp(16px, 2vw, 28px) clamp(12px, 2.4vw, 32px)' }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
          <button type="button" className="qz-btn qz-btn-ghost qz-btn-sm" onClick={() => setSelectedTm(null)}>
            ← Kembali ke daftar TM KDK
          </button>
          <button
            type="button"
            className="qz-btn qz-btn-glass qz-btn-sm"
            onClick={() => navigate(babPath('kdk', 'materi', activeMeta.babId))}
          >
            <i className="fa-solid fa-book-open" aria-hidden="true" /> Baca Materi TM {selectedTm}
          </button>
          <button
            type="button"
            className="qz-btn qz-btn-glass qz-btn-sm"
            onClick={() =>
              setPrintPack({
                key: `print_kdk_tm_${selectedTm}`,
                title: `KDK · TM ${selectedTm} — ${activeMeta.title}`,
                subtitle: activeMeta.desc,
                questions: activeTmQuestions,
              })
            }
          >
            <i className="fa-solid fa-print" aria-hidden="true" /> Print PDF ({activeTmQuestions.length} Soal)
          </button>
        </div>

        <AiDisclaimer />

        <QuizEngine
          key={subjKey}
          subjects={[{
            key: subjKey,
            icon: '📋',
            name: `KDK · TM ${selectedTm} — ${activeMeta.shortTitle || activeMeta.title.replace(/\s*\([^)]*\)$/, '')}`,
            abbr: `KDK · TM ${selectedTm}`,
            available: true,
            color: 'var(--accent-text)',
            gradient: 'var(--accent)',
            desc: activeMeta.desc,
            materiLabel: `Baca Materi TM ${selectedTm}`,
            materiUrl: babPath('kdk', 'materi', activeMeta.babId),
            navigateTo: babPath('kdk', 'materi', activeMeta.babId),
          }]}
          quizTypes={[{
            key: typeKey,
            icon: '📝',
            label: `Latihan Soal TM ${selectedTm} (${activeTmQuestions.length} Soal)`,
            soalCount: activeTmQuestions.length,
            hardModeMinutes: 35,
            desc: `${activeTmQuestions.length} soal studi kasus & visual materi TM ${selectedTm} (${activeMeta.scope.toUpperCase()}).`,
            typeClass: activeMeta.scope === 'uas' ? 'qz-type-practice' : 'qz-type-learn',
            badgeBg: 'color-mix(in srgb, var(--accent) 12%, transparent)',
            badgeBorder: 'color-mix(in srgb, var(--accent) 38%, transparent)',
            badgeColor: 'var(--accent-text)',
            badgeLabel: `TM ${selectedTm} · ${activeTmQuestions.length} SOAL`,
          }]}
          storagePrefix={`qz_${subjKey}`}
          questionGetter={() => activeTmQuestions}
          initialSubject={subjKey}
          initialType={typeKey}
          onExit={() => setSelectedTm(null)}
          allowUnlockedAccess={true}
          renderQuestionMedia={(q) => <KdkQuestionMedia question={q} />}
        />

        {printPack && (
          <PrintStudioModal
            key={printPack.key}
            open
            onClose={() => setPrintPack(null)}
            mode="quiz"
            title={printPack.title}
            subtitle={printPack.subtitle}
            questions={printPack.questions}
          />
        )}
      </div>
    );
  }

  return (
    <QuizShell maxWidth={1260}>
      <CourseWorkspace slug="kdk" active="latsol">
        <AiDisclaimer />

        {/* ── Hero Banner UAS KDK + Kisi-Kisi Resmi Dosen + Live Countdown ── */}
        <section className="uas-hero-card" aria-labelledby="kdk-uas-heading" style={{ marginBottom: 16 }}>
          <div className="kdk-hero-top">
            <span className="uas-hero-kicker">
              <i className="fa-solid fa-clipboard-check" aria-hidden="true" />
              KKA1101 · FKEP UNEJ · {KDK_UAS_TOTAL + KDK_PER_TM_TOTAL + uas35HardNormalized.length} Soal Terintegrasi
            </span>
            <div className="kdk-hero-top-actions">
              <UasCountdownToggleBtn show={showCountdown} onToggle={toggleCountdown} />
              <Link to={PATHS.uas} className="qz-row-link">
                ← Jadwal UAS
              </Link>
            </div>
          </div>

          <div>
            <h1 id="kdk-uas-heading" className="uas-hero-title" style={{ fontSize: 'clamp(1.28rem, 2.7vw, 1.72rem)' }}>
              Konsep Dasar Keperawatan — Bank Soal Sesuai Kisi-Kisi Resmi Dosen
            </h1>
            <p className="uas-hero-lead" style={{ marginTop: 8, maxWidth: '72ch' }}>
              Seluruh bank soal (35 Pelengkap Kisi, 35 Sulit, 100 UAS, 50 HOTS, &amp; 14 TM) disusun langsung dari <strong>Kisi-Kisi Resmi UAS KDK</strong>, slide PPT TM 4–15, LKM 1–4, serta Kontrak Kuliah <strong>Ns. Yulia Kurniawati, S.Kep., M.Kep. &amp; Tim Pengampu KDK</strong> — bukan soal karangan acak.
            </p>
          </div>

          {/* ── Panel Kisi-Kisi Resmi Dosen (Ringkas by Default, Expandable ke 7 Materi / 41 Butir) ── */}
          <div className="kdk-kisi-panel">
            <div className="kdk-kisi-head">
              <div className="kdk-kisi-meta">
                <span className="kdk-kisi-label">
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Terverifikasi 100% Kisi-Kisi Resmi Dosen Pengampu
                </span>
                <p className="kdk-kisi-summary">
                  <strong>7 Materi Inti</strong> · <strong>{KDK_KISI_BULLET_TOTAL} Butir Kisi-Kisi UAS</strong> · Koordinator: Ns. Yulia Kurniawati, S.Kep., M.Kep. &amp; Tim Dosen FKEP UNEJ · Rujukan UU No. 17/2023 &amp; PP No. 28/2024
                </p>
              </div>
              <button
                type="button"
                className={`qz-btn qz-btn-sm ${showKisiDetail ? 'qz-btn-primary' : 'qz-btn-glass'}`}
                aria-expanded={showKisiDetail}
                aria-controls="kdk-kisi-resmi-grid"
                onClick={() => setShowKisiDetail((v) => !v)}
              >
                <i className={`fa-solid ${showKisiDetail ? 'fa-chevron-up' : 'fa-list-check'}`} aria-hidden="true" />
                {showKisiDetail ? 'Sembunyikan Kisi-Kisi' : `Lihat ${KDK_KISI_BULLET_TOTAL} Butir Kisi-Kisi Dosen`}
              </button>
            </div>

            {showKisiDetail && (
              <div id="kdk-kisi-resmi-grid" className="kdk-kisi-body">
                <div className="kdk-kisi-grid">
                  {KDK_OFFICIAL_KISI_KISI.map((group) => (
                    <article key={group.no} className="kdk-kisi-card">
                      <div className="kdk-kisi-card-top">
                        <div>
                          <span className="kdk-kisi-num">MATERI {group.no} · {group.tmLabel}</span>
                          <h3 className="kdk-kisi-title">{group.materi}</h3>
                        </div>
                        <span className="kdk-kisi-count">{group.items.length} butir</span>
                      </div>
                      <p className="kdk-kisi-lecturers">
                        <strong>Pengampu:</strong> {group.lecturers}
                      </p>
                      <ul className="kdk-kisi-bullets">
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      <div className="kdk-kisi-card-foot">
                        {group.practiceTms.map((tmNum) => (
                          <button
                            key={tmNum}
                            type="button"
                            className="kdk-kisi-jump"
                            onClick={() => setSelectedTm(tmNum)}
                          >
                            Latihan TM {tmNum} →
                          </button>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
                <p className="kdk-kisi-ref">
                  <strong>Pustaka Resmi Kontrak Kuliah (KKA1101):</strong> Kurniawan, D. E., dkk. (2025) <em>Buku Ajar: Konsep Dasar Keperawatan</em> · Berman, Snyder &amp; Frandsen (2022) <em>Kozier &amp; Erb&apos;s Fundamentals of Nursing (11th ed.)</em> · Potter &amp; Perry (2021) <em>Fundamentals of Nursing (10th ed.)</em> · UU RI No. 17/2023 tentang Kesehatan · PP RI No. 28/2024.
                </p>
              </div>
            )}
          </div>

          {KDK_SUBJ && showCountdown && (
            <div className="kdk-cd-wrap" role="timer" aria-live="polite">
              <div className="kdk-cd-head">
                <div>
                  <span className="uas-hero-kicker">
                    <i className="fa-regular fa-clock" aria-hidden="true" /> Countdown UAS KDK · {activeSessionMeta.label} ({activeSessionMeta.classes})
                  </span>
                  <div className="uas-next-subject" style={{ fontSize: '1rem' }}>
                    {formatExamDate(examDateIso)}
                    {examTimeLabel ? ` · ${examTimeLabel}` : ''}
                  </div>
                </div>

                <div className="uas-session-switch" role="group" aria-label="Pilih sesi kelas UAS KDK">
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
              </div>

              {countdown.state === 'upcoming' && (
                <div className="uas-cd-grid" aria-label="Hitung mundur menuju UAS KDK">
                  <div className="uas-cd-cell kdk-cd-cell">
                    <span className="uas-cd-num">{pad2(countdown.days)}</span>
                    <span className="uas-cd-lbl">Hari</span>
                  </div>
                  <div className="uas-cd-cell kdk-cd-cell">
                    <span className="uas-cd-num">{pad2(countdown.hours)}</span>
                    <span className="uas-cd-lbl">Jam</span>
                  </div>
                  <div className="uas-cd-cell kdk-cd-cell">
                    <span className="uas-cd-num">{pad2(countdown.minutes)}</span>
                    <span className="uas-cd-lbl">Menit</span>
                  </div>
                  <div className="uas-cd-cell kdk-cd-cell">
                    <span className="uas-cd-num">{pad2(countdown.seconds)}</span>
                    <span className="uas-cd-lbl">Detik</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab Switcher: Bacaan Mengingat vs Paket UAS vs Per-TM */}
          <div className="uas-hero-actions">
            <button
              type="button"
              className={`qz-btn ${tab === 'ringkas' ? 'qz-btn-primary' : 'qz-btn-glass'}`}
              onClick={() => setTab('ringkas')}
            >
              <i className="fa-solid fa-brain" aria-hidden="true" /> Bacaan Mengingat (7 Materi)
            </button>
            <button
              type="button"
              className={`qz-btn ${tab === 'uas' ? 'qz-btn-primary' : 'qz-btn-glass'}`}
              onClick={() => setTab('uas')}
            >
              <i className="fa-solid fa-graduation-cap" aria-hidden="true" /> Paket UAS (35 Kisi + 35 Sulit + 100 + 50 HOTS)
            </button>
            <button
              type="button"
              className={`qz-btn ${tab === 'pertm' ? 'qz-btn-primary' : 'qz-btn-glass'}`}
              onClick={() => setTab('pertm')}
            >
              <i className="fa-solid fa-layer-group" aria-hidden="true" /> Per-TM (14 TM · {KDK_PER_TM_TOTAL} Soal)
            </button>
            <Link to={materiPath('kdk')} className="qz-btn qz-btn-glass">
              <i className="fa-solid fa-book-open" aria-hidden="true" /> Baca Materi &amp; LKM 1–4
            </Link>
            <a
              href="/materi-kdk-uas-lengkap.md"
              download="Materi-KDK-UAS-Lengkap.md"
              className="qz-btn qz-btn-glass"
            >
              <i className="fa-solid fa-file-arrow-down" aria-hidden="true" /> Download Materi (.md)
            </a>
          </div>
        </section>

        {/* ── TAB 0: Bacaan Mengingat Sebelum Ujian (7 Materi Kisi-Kisi UAS KDK) ── */}
        {tab === 'ringkas' && (
          <div style={{ marginBottom: 20 }}>
            <QuickRecallPanel
              data={KDK_QUICK_RECALL}
              onStartUas35={() => startKdkUas('uas35', 'mulai')}
              onPrintUas35={() =>
                setPrintPack({
                  key: 'print_kdk_uas35_recall',
                  title: '35 Soal UAS Sulit Ringkas KDK (HOTS · Kisi-Kisi 7 Materi)',
                  subtitle: '5 Soal × 7 Materi Kisi-Kisi UAS KDK (TM 4, 5–6, 9–15) dengan opsi A–E panjang rata.',
                  questions: uas35HardNormalized,
                })
              }
              uas35Label="Latihan 35 Soal UAS Sulit"
            />
          </div>
        )}

        {/* ── TAB 1: Paket UAS KDK (35 Sulit + 100 Soal UAS + 50 Soal Latihan HOTS) ── */}
        {tab === 'uas' && (
          <section aria-labelledby="kdk-pack-heading" style={{ marginBottom: 20 }}>
            <div className="uas-sec-head" style={{ marginBottom: 12 }}>
              <div>
                <h3 id="kdk-pack-heading" className="uas-sec-title">
                  Paket UAS Konsep Dasar Keperawatan (Kisi-Kisi 7 Materi · TM 4, 5–6, 9–15)
                </h3>
                <CollapsibleDesc label="Lihat cakupan 35 Sulit, 100 Soal UAS & 50 Soal HOTS" closeLabel="Tutup cakupan">
                  <p className="uas-sec-sub" style={{ margin: 0 }}>
                    Mengikuti Kisi-Kisi UAS: TM 4 (Pelayanan dalam Sistem Yankes), TM 5–6 (Keperawatan sebagai Profesi &amp; Kompetensi Esensial), TM 9 (Moral, Etika, Ethics of Care, &amp; Kode Etik), TM 10 (Aspek Legal UU 17/2023), TM 11 (Advokasi), TM 12 (LKM 3 Dilema Etis-Legal), TM 13 &amp; 14 Bag. A (Loss &amp; Grief Kübler-Ross + NANDA–NOC–NIC), dan TM 15 (IPE–IPC).
                  </p>
                </CollapsibleDesc>
              </div>
            </div>

            <div className="uas-subj-grid">
              {/* Kartu Baru: 35 Soal Pelengkap Kisi-Kisi & Slide PDF Resmi KDK */}
              <article className="uas-subj-card uas-subj-card--featured" style={{ gridColumn: '1 / -1' }}>
                <div className="uas-subj-top">
                  <div className="uas-subj-id">
                    <span className="uas-subj-ico" aria-hidden="true">✨</span>
                    <div>
                      <h4 className="uas-subj-name">35 Soal Pelengkap Kisi-Kisi &amp; Slide PDF Resmi KDK</h4>
                      <CollapsibleDesc label="Lihat daftar topik baru yang ditambahkan" closeLabel="Tutup daftar topik">
                        <p className="uas-subj-scope" style={{ margin: 0 }}>
                          Menutup seluruh butir Kisi-Kisi &amp; PPT resmi yang sebelumnya belum masuk: Moral Distress &amp; Moral Resilience, Komunikasi &amp; Prinsip Advokasi, Green &amp; Johnson (4 Pilar Kolaborasi), IPEC v3 (2023), Call-out &amp; Check-back, 4 Strategi IPE-C &amp; Bedside Rounds, Kewenangan Material/Formal, Kredensialing 3 th (Mitra Bestari/SPKK), Keadaan Keterbatasan Tertentu, Darurat 4 Tujuan &amp; Wajib Rujuk, 7 Legal Protections &amp; Incident Report, Sengketa Perdata (Right-Based vs Interest-Based), 4 Jenis Sanksi, 9 Kompetensi Esensial TM 5, serta Abbreviated Grief &amp; 8 Faktor Berduka.
                        </p>
                      </CollapsibleDesc>
                    </div>
                  </div>
                  <span className="uas-pill uas-pill--accent">BARU · 35 SOAL</span>
                </div>

                <div className="uas-subj-foot" style={{ marginTop: 12 }}>
                  <div className="uas-subj-links">
                    <button
                      type="button"
                      className="qz-btn qz-btn-primary"
                      onClick={() => startKdkUas('kisi35', 'mulai')}
                    >
                      Mulai 35 Soal Pelengkap Kisi-Kisi →
                    </button>
                    <button
                      type="button"
                      className="qz-btn qz-btn-glass qz-btn-sm"
                      onClick={() => startKdkUas('kisi35', 'ranking')}
                    >
                      <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                    </button>
                    <button
                      type="button"
                      className="qz-btn qz-btn-glass qz-btn-sm"
                      onClick={() =>
                        setPrintPack({
                          key: 'print_kdk_kisi35_card',
                          title: '35 Soal Pelengkap Kisi-Kisi & Slide Resmi KDK',
                          subtitle: '35 soal baru penutup seluruh celah Kisi-Kisi UAS & PPT resmi (TM 4, 5, 9, 10, 11, 13, 15).',
                          questions: kisiTambahan35Normalized,
                        })
                      }
                    >
                      <i className="fa-solid fa-print" aria-hidden="true" /> Print PDF
                    </button>
                  </div>
                </div>
              </article>

              {/* Kartu 0: 35 Soal UAS Sulit Ringkas KDK */}
              <article className="uas-subj-card uas-subj-card--featured" style={{ gridColumn: '1 / -1' }}>
                <div className="uas-subj-top">
                  <div className="uas-subj-id">
                    <span className="uas-subj-ico" aria-hidden="true">🎯</span>
                    <div>
                      <h4 className="uas-subj-name">35 Soal UAS Sulit Ringkas KDK (5 Soal × 7 Materi Kisi-Kisi)</h4>
                      <CollapsibleDesc label="Lihat deskripsi paket 35 soal sulit" closeLabel="Tutup deskripsi">
                        <p className="uas-subj-scope" style={{ margin: 0 }}>
                          35 soal HOTS C4–C5 terfokus (5 soal per materi kisi-kisi UAS: TM 4, 5–6, 9, 10, 11, 13, 15) dengan opsi A–E panjang rata (campuran opsi pendek &amp; panjang seimbang) agar tidak bisa ditebak dari panjang jawaban.
                        </p>
                      </CollapsibleDesc>
                    </div>
                  </div>
                  <span className="uas-pill uas-pill--accent">35 SOAL SULIT</span>
                </div>

                <div className="uas-subj-foot" style={{ marginTop: 12 }}>
                  <div className="uas-subj-links">
                    <button
                      type="button"
                      className="qz-btn qz-btn-primary"
                      onClick={() => startKdkUas('uas35', 'mulai')}
                    >
                      Mulai 35 Soal Sulit KDK →
                    </button>
                    <button
                      type="button"
                      className="qz-btn qz-btn-glass qz-btn-sm"
                      onClick={() => setTab('ringkas')}
                    >
                      <i className="fa-solid fa-brain" aria-hidden="true" /> Bacaan Mengingat
                    </button>
                    <button
                      type="button"
                      className="qz-btn qz-btn-glass qz-btn-sm"
                      onClick={() => startKdkUas('uas35', 'ranking')}
                    >
                      <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                    </button>
                    <button
                      type="button"
                      className="qz-btn qz-btn-glass qz-btn-sm"
                      onClick={() =>
                        setPrintPack({
                          key: 'print_kdk_uas35_card',
                          title: '35 Soal UAS Sulit Ringkas KDK (HOTS · Kisi-Kisi 7 Materi)',
                          subtitle: '5 Soal × 7 Materi Kisi-Kisi UAS KDK (TM 4, 5–6, 9–15) dengan opsi A–E rata dan pembahasan.',
                          questions: uas35HardNormalized,
                        })
                      }
                    >
                      <i className="fa-solid fa-print" aria-hidden="true" /> Print PDF
                    </button>
                  </div>
                </div>
              </article>

              {/* Kartu 1: 100 Soal UAS KDK */}
              <article className="uas-subj-card uas-subj-card--featured">
                <div className="uas-subj-top">
                  <div className="uas-subj-id">
                    <span className="uas-subj-ico" aria-hidden="true">📖</span>
                    <div>
                      <h4 className="uas-subj-name">Paket UAS KDK (100 Soal · Kisi-Kisi 7 Materi)</h4>
                      <CollapsibleDesc label="Lihat deskripsi paket 100 soal" closeLabel="Tutup deskripsi">
                        <p className="uas-subj-scope" style={{ margin: 0 }}>
                          100 soal proporsional sesuai Kisi-Kisi UAS (TM 4, 5–6, 9–15) beropsi A–E rata (opsi pendek juga kerap benar!), lengkap dengan soal bergambar diagram ICN, Kode Etik PPNI, infografis Yankes &amp; Advokasi, serta bagan Kübler-Ross.
                        </p>
                      </CollapsibleDesc>
                    </div>
                  </div>
                  <span className="uas-pill uas-pill--accent">100 SOAL UAS</span>
                </div>

                <div className="uas-subj-foot" style={{ marginTop: 12 }}>
                  <div className="uas-subj-links">
                    <button
                      type="button"
                      className="qz-btn qz-btn-primary"
                      onClick={() => startKdkUas('uas100', 'mulai')}
                    >
                      Mulai 100 Soal UAS →
                    </button>
                    <button
                      type="button"
                      className="qz-btn qz-btn-glass qz-btn-sm"
                      onClick={() => startKdkUas('uas100', 'ranking')}
                    >
                      <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                    </button>
                    <button
                      type="button"
                      className="qz-btn qz-btn-glass qz-btn-sm"
                      onClick={() =>
                        setPrintPack({
                          key: 'print_kdk_uas100_card',
                          title: 'UAS Konsep Dasar Keperawatan (100 Soal · Kisi-Kisi 7 Materi)',
                          subtitle: 'Cakupan penuh Kisi-Kisi UAS KDK (TM 4, 5–6, 9–15) dengan opsi A–E panjang rata.',
                          questions: uas100Normalized,
                        })
                      }
                    >
                      <i className="fa-solid fa-print" aria-hidden="true" /> Print PDF
                    </button>
                  </div>
                </div>
              </article>

              {/* Kartu 2: 50 Soal Latihan HOTS UAS KDK */}
              <article className="uas-subj-card uas-subj-card--featured">
                <div className="uas-subj-top">
                  <div className="uas-subj-id">
                    <span className="uas-subj-ico" aria-hidden="true">🔥</span>
                    <div>
                      <h4 className="uas-subj-name">Latihan HOTS UAS KDK (50 Soal C4–C5)</h4>
                      <CollapsibleDesc label="Lihat deskripsi paket 50 soal HOTS" closeLabel="Tutup deskripsi">
                        <p className="uas-subj-scope" style={{ margin: 0 }}>
                          50 soal latihan HOTS vignette klinis tingkat tinggi (C4–C5) di seluruh 7 Materi Kisi-Kisi UAS (termasuk TM 4 Yankes &amp; TM 5–6 Profesi), dengan panjang opsi A–E seimbang pendek &amp; panjang sehingga anti-tebak-panjang.
                        </p>
                      </CollapsibleDesc>
                    </div>
                  </div>
                  <span className="uas-pill uas-pill--accent">50 SOAL HOTS</span>
                </div>

                <div className="uas-subj-foot" style={{ marginTop: 12 }}>
                  <div className="uas-subj-links">
                    <button
                      type="button"
                      className="qz-btn qz-btn-primary"
                      onClick={() => startKdkUas('hots50', 'mulai')}
                    >
                      Mulai 50 Soal Latihan HOTS →
                    </button>
                    <button
                      type="button"
                      className="qz-btn qz-btn-glass qz-btn-sm"
                      onClick={() => startKdkUas('hots50', 'ranking')}
                    >
                      <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                    </button>
                    <button
                      type="button"
                      className="qz-btn qz-btn-glass qz-btn-sm"
                      onClick={() =>
                        setPrintPack({
                          key: 'print_kdk_hots50_card',
                          title: 'Latihan HOTS UAS KDK (50 Soal Studi Kasus C4–C5)',
                          subtitle: '50 soal penalaran tingkat tinggi (HOTS C4–C5) Kisi-Kisi 7 Materi UAS Konsep Dasar Keperawatan.',
                          questions: uas50HotsNormalized,
                        })
                      }
                    >
                      <i className="fa-solid fa-print" aria-hidden="true" /> Print PDF
                    </button>
                  </div>
                </div>
              </article>
            </div>

            {/* Pintasan Cepat ke Per-TM Cakupan Kisi-Kisi UAS (TM 4, 5–6, & 9–15) */}
            <div style={{ marginTop: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
                <h4 className="uas-sec-title" style={{ fontSize: '1rem', margin: 0 }}>
                  Latihan Per-TM Cakupan Kisi-Kisi UAS (TM 4, 5–6, &amp; 9–15)
                </h4>
                <button
                  type="button"
                  className="qz-row-link"
                  onClick={() => setTab('pertm')}
                  style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  Lihat Semua 14 TM (TM 1–15) →
                </button>
              </div>

              <div className="uas-subj-grid">
                {[4, 5, 6, 9, 10, 11, 12, 13, 14, 15].map((tmNum) => {
                  const meta = KDK_TM_META[tmNum];
                  const qList = soalPerTm[tmNum] || [];
                  const isKisiPreUts = tmNum <= 6;
                  return (
                    <article key={tmNum} className="uas-subj-card">
                      <div className="uas-subj-top">
                        <div className="uas-subj-id">
                          <span className="uas-subj-ico" aria-hidden="true">📋</span>
                          <div>
                            <h5 className="uas-subj-name" style={{ margin: 0 }}>
                              TM {tmNum} · {meta.shortTitle}
                            </h5>
                            <CollapsibleDesc label={`Lihat cakupan TM ${tmNum}`} closeLabel="Tutup cakupan">
                              <p className="uas-subj-scope" style={{ margin: 0 }}>{meta.desc}</p>
                            </CollapsibleDesc>
                          </div>
                        </div>
                        <span className="uas-pill uas-pill--accent">
                          {isKisiPreUts ? `Kisi UAS · ${qList.length}` : `${qList.length} Soal`}
                        </span>
                      </div>

                      <div className="uas-subj-foot" style={{ marginTop: 10 }}>
                        <div className="uas-subj-links">
                          <button
                            type="button"
                            className="qz-btn qz-btn-primary qz-btn-sm"
                            onClick={() => setSelectedTm(tmNum)}
                          >
                            Latihan TM {tmNum} ({qList.length} Soal) →
                          </button>
                          <Link to={babPath('kdk', 'materi', meta.babId)} className="qz-row-link">
                            Materi
                          </Link>
                          <button
                            type="button"
                            className="qz-row-link"
                            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                            onClick={() =>
                              setPrintPack({
                                key: `print_kdk_tm_${tmNum}`,
                                title: `KDK · TM ${tmNum} — ${meta.title}`,
                                subtitle: meta.desc,
                                questions: qList.map(normalizeQ),
                              })
                            }
                          >
                            Print
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* ── TAB 2: Semua 14 TM Per-TM (455 Soal Terintegrasi) ── */}
        {tab === 'pertm' && (
          <section aria-label="Daftar 14 TM Konsep Dasar Keperawatan">
            <div className="uas-hub-sub" style={{ marginBottom: '1rem' }}>
              <span>
                <i className="fa-solid fa-layer-group" aria-hidden="true" />{' '}
                <strong>14 TM Aktif = {KDK_PER_TM_TOTAL} Soal Latihan Per-TM</strong> (TM 1–7 Pra-UTS &amp; TM 9–15 Pasca-UTS/UAS + 35 Soal Pelengkap Kisi-Kisi) lengkap dengan diagram slide &amp; bedah kasus LKM 1–4.
              </span>
            </div>

            <TMPicker
              subjectName="Konsep Dasar Keperawatan"
              subjectSlug="kdk"
              availableTM={availableTM}
              onSelectTM={(tm) => setSelectedTm(tm)}
              milestones={KDK_MILESTONES}
              tmInfo={tmInfo}
            />
          </section>
        )}

        {printPack && (
          <PrintStudioModal
            key={printPack.key}
            open
            onClose={() => setPrintPack(null)}
            mode="quiz"
            title={printPack.title}
            subtitle={printPack.subtitle}
            questions={printPack.questions}
          />
        )}
      </CourseWorkspace>
    </QuizShell>
  );
}
