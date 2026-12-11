// src/pages/quiziz/QuizIBD.jsx — route: /quiziz/ibd
// Hub lengkap Ilmu Biomedik Dasar (IBD):
//   1. UAS PPT/Teori TM 9–15: 150 Soal Belajar + 50 Soal Simulasi HOTS C4–C5 (50 Menit)
//   2. Latsol Per-TM: 14 TM Aktif × 30 Soal = 420 Soal (TM 1–7 UTS + TM 9–15 UAS; TM 8 UTS & TM 16 UAS)
//   3. Latsol Praktikum Mandiri: 14 Modul × 20 Soal = 280 Soal (dipisah satu-satu, tidak digabung ke UAS)
//   4. Arsip UTS IBD: 200 Soal HOTS + 50 Soal Simulasi UTS 2026
// Dilengkapi pemilih mode visual sebelum mulai (Model 3D Interaktif preload vs Tanpa 3D / Skema 2D + Gambar Modul).
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { doc, onSnapshot } from '@/lib/firestoreCompat';
import QuizShell from '../../components/quiz/QuizShell';
import QuizEngine from '../../components/quiz/QuizEngine';
import IbdVisual from '../../components/quiz/IbdVisual';
import PrintStudioModal from '../../components/quiz/PrintStudioModal';
import CourseWorkspace from '../../components/quiz/CourseWorkspace';
import CollapsibleDesc from '../../components/quiz/CollapsibleDesc';
import QuickRecallPanel from '../../components/quiz/QuickRecallPanel';
import { UasCountdownToggleBtn, useUasCountdownVisible } from '../../components/quiz/useUasCountdownVisible';
import { AiDisclaimer } from '../../components/quiz/AiDisclaimer';
import { quizDb } from '../../components/quiz/useQuizAuth';
import { IBD_QUICK_RECALL, ibdUas35Hard } from '../../data/quiziz/ibd/recallAndUas35';
import { IBD_UAS_150 } from '../../data/quiziz/ibd/uas150';
import { IBD_UAS_50 } from '../../data/quiziz/ibd/uas50';
import { SOAL_PER_TM_IBD } from '../../data/quiziz/ibd/soalPerTm';
import { SOAL_PRAKTIKUM_IBD } from '../../data/quiziz/ibd/soalPraktikum';
import { IBD_TM_META, IBD_PRAKTIKUM_META } from '../../data/quiziz/ibd/manifest';
import { questions as ibdUts200Raw } from '../../data/quiziz/uts/ibd200';
import { questions50 as ibdUts50Raw } from '../../data/quiziz/uts/ibd50';
import { estimateDownloadSize, loadOrganModels } from '../../lib/anatomy3d/loadOrganModel';
import {
  IBD_VISUAL_MODES,
  collectUniqueIbdMeshKeys,
  summarizeIbdVisuals,
} from '../../lib/ibdVisualAccess';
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
  materiTag: q.materiTag || (q.tm ? `TM ${q.tm} · IBD` : ''),
  materiSub: q.materiSub || q.topic || '',
});

const IBD_UTS_200 = ibdUts200Raw.map(normalizeQ);
const IBD_UTS_50 = ibdUts50Raw.map(normalizeQ);
const pad2 = (n) => String(Math.max(0, n)).padStart(2, '0');
const IBD_SUBJ = UAS_SUBJECTS.find((s) => s.slug === 'ibd');

export default function QuizIBD() {
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') || 'uas'; // 'uas' | 'pertm' | 'praktikum' | 'uts'
  const [scopeFilter, setScopeFilter] = useState('all'); // 'all' | 'uas' | 'uts'

  // State pemilihan mode visual (3D preload vs 2D/Fast) dan sesi QuizEngine aktif
  const [visualPickerPacket, setVisualPickerPacket] = useState(null);
  const [activeSession, setActiveSession] = useState(null); // { packet, mode, tab: 'mulai'|'ranking' }
  const [preloadState, setPreloadState] = useState(null);
  const [printModal, setPrintModal] = useState(null);

  const mountedRef = useRef(true);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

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
    try {
      return JSON.parse(localStorage.getItem(UAS_SCHEDULE_LS_KEY) || '{}');
    } catch {
      return {};
    }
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
    () => getSubjectExamIso(IBD_SUBJ, session, overrides),
    [session, overrides]
  );
  const examTimeLabel = getSubjectSessionTime(IBD_SUBJ, session);
  const countdown = useMemo(() => getCountdownParts(examDateIso, nowMs), [examDateIso, nowMs]);

  useEffect(() => {
    if (activeSession || (countdown.state !== 'upcoming' && countdown.state !== 'ongoing')) return undefined;
    const id = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(id);
  }, [activeSession, countdown.state]);

  const setTab = (nextTab) => {
    setParams(nextTab === 'uas' ? {} : { tab: nextTab }, { replace: true });
  };

  const filteredTm = useMemo(() => {
    if (scopeFilter === 'uas') return IBD_TM_META.filter((m) => m.scope === 'uas');
    if (scopeFilter === 'uts') return IBD_TM_META.filter((m) => m.scope === 'uts');
    return IBD_TM_META;
  }, [scopeFilter]);

  /* ── Builders Paket Soal ── */
  const buildUasPacket = (type) => {
    if (type === 'uas35') {
      const qs = ibdUas35Hard.map(normalizeQ);
      return {
        key: 'ibd_uas',
        subjKey: 'ibd_uas',
        typeKey: 'uas35',
        title: '35 Soal UAS Sulit Ringkas IBD (HOTS · TM 9–15)',
        abbr: 'IBD · UAS 35',
        desc: '35 soal HOTS C4–C5 terfokus (5 soal × 7 materi UAS TM 9–15) dengan panjang opsi A–E sama rata, label Bagian Materi, dan visual 3D/2D interaktif.',
        storagePrefix: 'qz_ibd_uas',
        materiUrl: '/quiziz/ibd/materi',
        materiLabel: 'Baca Materi IBD',
        badgeLabel: 'HOTS RINGKAS · 35 SOAL (TM 9–15)',
        typeClass: 'qz-type-practice',
        hardModeMinutes: 40,
        questions: qs,
      };
    }
    const is150 = type === 'uas150';
    const qs = (is150 ? IBD_UAS_150 : IBD_UAS_50).map(normalizeQ);
    return {
      key: 'ibd_uas',
      subjKey: 'ibd_uas',
      typeKey: type,
      title: is150
        ? 'Bahan Belajar UAS IBD (150 Soal · PPT TM 9–15)'
        : 'Simulasi Latihan UAS IBD (50 Soal · 50 Menit · TM 9–15)',
      abbr: 'IBD · UAS',
      desc: is150
        ? '150 soal materi PPT/teori TM 9–15 (Hematologi-Imunologi, Perkemihan & Cairan-Asam Basa, Penginderaan, Pernapasan, Reproduksi, Integumen, & Integrasi Homeostasis).'
        : '50 soal studi kasus C4–C5 terintegrasi dari seluruh PPT/teori TM 9–15 dengan waktu 50 menit (Timed) atau Unlimited.',
      storagePrefix: 'qz_ibd_uas',
      materiUrl: '/quiziz/ibd/materi',
      materiLabel: 'Baca Materi IBD',
      badgeLabel: is150 ? 'BELAJAR · 150 SOAL (TM 9–15)' : 'SIMULASI · 50 SOAL / 50 MENIT',
      typeClass: is150 ? 'qz-type-learn' : 'qz-type-practice',
      hardModeMinutes: is150 ? undefined : 50,
      questions: qs,
    };
  };

  const buildTmPacket = (meta) => {
    const qs = (SOAL_PER_TM_IBD[meta.tm] || []).map(normalizeQ);
    return {
      key: `ibd_${meta.id}`,
      subjKey: `ibd_${meta.id}`,
      typeKey: 'tm30',
      title: `IBD · ${meta.tmLabel} — ${meta.title}`,
      abbr: `IBD · ${meta.tmLabel}`,
      desc: `${qs.length} soal per-TM (${meta.scope.toUpperCase()}) dengan pembahasan konsep biomedik & visual 3D/2D/gambar slide.`,
      storagePrefix: `qz_ibd_${meta.id}`,
      materiUrl: babPath('ibd', 'materi', meta.materiId),
      materiLabel: `Materi ${meta.tmLabel}`,
      badgeLabel: `${meta.tmLabel} · ${qs.length} SOAL`,
      typeClass: meta.scope === 'uas' ? 'qz-type-learn' : 'qz-type-practice',
      questions: qs,
    };
  };

  const buildPrakPacket = (meta) => {
    const qs = (SOAL_PRAKTIKUM_IBD[meta.id] || []).map(normalizeQ);
    return {
      key: `ibd_${meta.id}`,
      subjKey: `ibd_${meta.id}`,
      typeKey: 'prak20',
      title: `IBD · ${meta.label} — ${meta.title}`,
      abbr: `IBD · ${meta.label}`,
      desc: `${qs.length} soal khusus ${meta.label} (SOP, gambar anatomi modul praktikum, dan analisis kasus LKP — berdiri sendiri tidak digabung).`,
      storagePrefix: `qz_ibd_${meta.id}`,
      materiUrl: babPath('ibd', 'praktikum', meta.materiId),
      materiLabel: `Modul ${meta.label}`,
      badgeLabel: `${meta.label.toUpperCase()} · ${qs.length} SOAL`,
      typeClass: 'qz-type-learn',
      questions: qs,
    };
  };

  const buildUtsPacket = (type) => {
    const is200 = type === 'uts200';
    const qs = is200 ? IBD_UTS_200 : IBD_UTS_50;
    return {
      key: 'ibd_uts',
      subjKey: 'ibd_uts',
      typeKey: type,
      title: is200 ? 'Arsip UTS IBD HOTS (200 Soal)' : 'Arsip Simulasi UTS IBD 2026 (50 Soal)',
      abbr: 'IBD · UTS',
      desc: is200
        ? '200 soal HOTS mencakup materi TM 1–UTS (anatomi dasar, sel, saraf, cerna, endokrin, rangka, otot, kardiovaskular).'
        : '50 soal studi kasus tingkat sulit simulasi ujian UTS IBD.',
      storagePrefix: 'qz_uts_ibd',
      materiUrl: '/quiziz/ibd/materi',
      materiLabel: 'Materi IBD',
      badgeLabel: is200 ? 'UTS · 200 SOAL' : 'UTS · 50 SOAL',
      typeClass: is200 ? 'qz-type-learn' : 'qz-type-practice',
      questions: qs,
    };
  };

  /* ── Statistik & Mesh Unik untuk Layar Pilih Mode Visual ── */
  const pickerQuestions = useMemo(
    () => visualPickerPacket?.questions || [],
    [visualPickerPacket]
  );
  const visualStats = useMemo(() => summarizeIbdVisuals(pickerQuestions), [pickerQuestions]);
  const uniqueMeshKeys = useMemo(() => collectUniqueIbdMeshKeys(pickerQuestions), [pickerQuestions]);
  const estimated3D = useMemo(() => estimateDownloadSize(uniqueMeshKeys), [uniqueMeshKeys]);

  const openVisualPicker = (packet) => {
    setPreloadState(null);
    setVisualPickerPacket(packet);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openRankingDirect = (packet) => {
    setPreloadState(null);
    setVisualPickerPacket(null);
    setActiveSession({ packet, mode: IBD_VISUAL_MODES.FAST, tab: 'ranking' });
  };

  const openPrint = (packet) => {
    setPrintModal({
      key: `${packet.key}_${packet.typeKey}`,
      title: packet.title,
      subtitle: `${packet.abbr} · ${packet.questions.length} Soal`,
      questions: packet.questions,
    });
  };

  const handleStartFast = (tabTarget = 'mulai') => {
    if (!visualPickerPacket) return;
    setPreloadState(null);
    setActiveSession({ packet: visualPickerPacket, mode: IBD_VISUAL_MODES.FAST, tab: tabTarget });
  };

  const handleStart3D = async (tabTarget = 'mulai') => {
    if (!visualPickerPacket) return;
    if (uniqueMeshKeys.length === 0) {
      setActiveSession({ packet: visualPickerPacket, mode: IBD_VISUAL_MODES.THREE_D, tab: tabTarget });
      return;
    }

    setPreloadState({
      status: 'loading',
      percent: 0,
      loadedCount: 0,
      totalCount: uniqueMeshKeys.length,
      formattedLoaded: '0 B',
      formattedTotal: estimated3D.formattedSize,
      currentKey: null,
      errorMsg: '',
    });

    try {
      await loadOrganModels(uniqueMeshKeys, {
        onProgress: (p) => {
          if (!mountedRef.current) return;
          setPreloadState({
            status: 'loading',
            percent: p.percent,
            loadedCount: p.loadedCount,
            totalCount: p.totalCount,
            formattedLoaded: p.formattedLoaded,
            formattedTotal: p.formattedTotal,
            currentKey: p.currentKey,
            errorMsg: '',
          });
        },
      });
      if (!mountedRef.current) return;
      setPreloadState(null);
      setActiveSession({ packet: visualPickerPacket, mode: IBD_VISUAL_MODES.THREE_D, tab: tabTarget });
    } catch (err) {
      if (!mountedRef.current) return;
      setPreloadState((prev) => ({
        ...(prev || {}),
        status: 'error',
        errorMsg: err?.message || 'Gagal memuat sebagian aset 3D organ.',
      }));
    }
  };

  /* ── 1) Layar QuizEngine saat sesi aktif ── */
  if (activeSession?.packet) {
    const pkt = activeSession.packet;
    const is3DMode = activeSession.mode === IBD_VISUAL_MODES.THREE_D;
    const modeTag = is3DMode ? 'MODE 3D' : 'TANPA 3D';

    return (
      <QuizEngine
        key={`${pkt.key}_${pkt.typeKey}_${activeSession.mode}_${activeSession.tab}`}
        subjects={[{
          key: pkt.subjKey,
          icon: '🧬',
          name: pkt.title,
          abbr: pkt.abbr,
          available: true,
          color: 'var(--accent-text)',
          gradient: 'var(--accent)',
          desc: pkt.desc,
          materiLabel: pkt.materiLabel || 'Materi IBD',
          materiUrl: pkt.materiUrl || '/quiziz/ibd/materi',
        }]}
        quizTypes={[{
          key: pkt.typeKey,
          icon: is3DMode ? '🧊' : '⚡',
          label: pkt.title,
          soalCount: pkt.questions.length,
          hardModeMinutes: pkt.hardModeMinutes,
          desc: is3DMode
            ? 'Model 3D organ interaktif per soal + switch ke Skema 2D & Gambar Modul, bagian fokus disorot kuning (#facc15).'
            : 'Tanpa loading 3D — langsung masuk dengan Skema 2D sorot kuning (#facc15) & Gambar Asli Modul PDF.',
          typeClass: pkt.typeClass,
          badgeBg: is3DMode
            ? 'color-mix(in srgb, #facc15 16%, transparent)'
            : 'color-mix(in srgb, var(--accent) 14%, transparent)',
          badgeBorder: is3DMode
            ? 'color-mix(in srgb, #eab308 48%, transparent)'
            : 'color-mix(in srgb, var(--accent) 42%, transparent)',
          badgeColor: is3DMode ? '#eab308' : 'var(--accent-text)',
          badgeLabel: `${modeTag} · ${pkt.badgeLabel}`,
        }]}
        storagePrefix={pkt.storagePrefix}
        questionGetter={() => pkt.questions}
        initialSubject={pkt.subjKey}
        initialType={pkt.typeKey}
        initialTab={activeSession.tab}
        allowUnlockedAccess={true}
        onExit={() => {
          setActiveSession(null);
          setPreloadState(null);
        }}
        renderQuestionMedia={(q, meta) => (
          <IbdVisual
            question={q}
            mode={activeSession.mode}
            isRevealed={Boolean(meta?.isRevealed)}
          />
        )}
      />
    );
  }

  /* ── 2) Layar Pemilihan Mode Visual (Pakai 3D Interaktif vs Tanpa 3D / Langsung Loss) ── */
  if (visualPickerPacket) {
    const pkt = visualPickerPacket;
    const isPreloading = preloadState?.status === 'loading';

    return (
      <QuizShell maxWidth={1080}>
        <div className="anfis-page">
          <div className="uas-hero-card">
            <div>
              <span className="uas-hero-kicker">
                <i className="fa-solid fa-dna" aria-hidden="true" /> {pkt.abbr} · Pilih Mode Tampilan Soal
              </span>
              <h1 className="uas-hero-title">{pkt.title}</h1>
              <CollapsibleDesc label="Lihat ringkasan visual paket" closeLabel="Tutup ringkasan">
                <p className="uas-hero-lead" style={{ margin: 0 }}>
                  Paket berisi <strong>{visualStats.total} soal</strong>: <strong>{visualStats.with3D} soal</strong> siap dengan{' '}
                  <strong>Model 3D organ</strong> ({uniqueMeshKeys.length} organ unik), <strong>{visualStats.withDiagram} soal</strong>{' '}
                  memiliki <strong>Skema 2D</strong> bertanda kuning (#facc15), dan <strong>{visualStats.withImage} soal</strong>{' '}
                  dilengkapi <strong>Gambar Asli Modul Dosen</strong>. Soal analisis teks/perhitungan tetap tampil bersih tanpa gambar yang membingungkan.
                </p>
              </CollapsibleDesc>
            </div>
            <div className="uas-hero-actions">
              <button
                type="button"
                className="qz-row-link"
                disabled={isPreloading}
                onClick={() => {
                  setVisualPickerPacket(null);
                  setPreloadState(null);
                }}
              >
                ← Ganti Paket Soal IBD
              </button>
              <button
                type="button"
                className="qz-row-link"
                disabled={isPreloading}
                onClick={() => openPrint(pkt)}
              >
                <i className="fa-solid fa-print" aria-hidden="true" /> Print PDF ({pkt.questions.length} Soal)
              </button>
              <button
                type="button"
                className="qz-row-link"
                disabled={isPreloading}
                onClick={() => handleStartFast('ranking')}
              >
                <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
              </button>
            </div>
          </div>

          {preloadState && (
            <section className="anfis-preload-card" aria-live="polite" aria-label="Proses memuat model 3D">
              <div className="anfis-preload-head">
                <div>
                  <h2 style={{ margin: 0, fontSize: '1.12rem', fontWeight: 700 }}>
                    {preloadState.status === 'error'
                      ? 'Gagal Memuat Sebagian Model 3D'
                      : 'Memuat Model 3D Organ di Awal…'}
                  </h2>
                  <p style={{ margin: '4px 0 0', fontSize: '.85rem', color: 'var(--qzg-text-dim)' }}>
                    {preloadState.status === 'error'
                      ? preloadState.errorMsg
                      : `Semua ${preloadState.totalCount} organ 3D sedang diunduh ke cache agar saat soal berjalan tampil tanpa jeda.`}
                  </p>
                </div>
                <span className="anfis-preload-pct">{preloadState.percent}%</span>
              </div>

              <div
                className="anfis-progress-track"
                role="progressbar"
                aria-valuenow={preloadState.percent}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div className="anfis-progress-bar" style={{ width: `${preloadState.percent}%` }} />
              </div>

              <div className="anfis-preload-meta">
                <span>{preloadState.loadedCount} / {preloadState.totalCount} model organ</span>
                <span>{preloadState.formattedLoaded} / {preloadState.formattedTotal}</span>
                <span>{preloadState.currentKey ? `Memuat: ${preloadState.currentKey}` : 'Menyiapkan aset…'}</span>
              </div>

              {preloadState.status === 'error' && (
                <div className="anfis-gate-actions">
                  <button type="button" className="qz-btn qz-btn-primary" onClick={() => handleStart3D('mulai')}>
                    Coba Muat 3D Lagi
                  </button>
                  <button type="button" className="qz-btn qz-btn-secondary" onClick={() => handleStartFast('mulai')}>
                    Pindah ke Tanpa 3D (Langsung Loss)
                  </button>
                </div>
              )}
            </section>
          )}

          <section aria-label="Pilih mode tampilan soal IBD">
            <div className="anfis-mode-grid">
              <article className="anfis-mode-card anfis-mode-card--3d">
                <div>
                  <div className="anfis-mode-top">
                    <span className="anfis-mode-ico" aria-hidden="true">
                      <i className="fa-solid fa-cubes" />
                    </span>
                    <span className="anfis-mode-tag">
                      Loading Awal · {uniqueMeshKeys.length ? estimated3D.formattedSize : '0 MB'}
                    </span>
                  </div>
                  <h2 className="anfis-mode-title">1. Pakai 3D Interaktif</h2>
                  <CollapsibleDesc label="Lihat detail mode 3D" closeLabel="Tutup detail">
                    <p className="anfis-mode-desc">
                      Memuat {uniqueMeshKeys.length} model organ 3D unik sekaligus di awal agar bisa diputar &amp; dizoom per soal, dilengkapi tombol switch ke Skema 2D &amp; Gambar Asli Modul PDF.
                    </p>
                  </CollapsibleDesc>
                  <ul className="anfis-mode-list">
                    <li>
                      <i className="fa-solid fa-cube" aria-hidden="true" style={{ color: '#eab308' }} />
                      <span><strong>{visualStats.with3D} soal</strong> tampil dengan Model 3D organ interaktif</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-diagram-project" aria-hidden="true" style={{ color: '#eab308' }} />
                      <span><strong>{visualStats.withDiagram} soal</strong> ada Skema 2D &amp; tombol switch 3D/2D/Gambar</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-image" aria-hidden="true" style={{ color: '#eab308' }} />
                      <span><strong>{visualStats.withImage} soal</strong> disertai foto/diagram asli PPT &amp; modul</span>
                    </li>
                  </ul>
                </div>
                <button
                  type="button"
                  className="qz-btn qz-btn-primary anfis-mode-btn"
                  disabled={isPreloading}
                  onClick={() => handleStart3D('mulai')}
                >
                  <i className="fa-solid fa-cube" aria-hidden="true" />
                  {isPreloading
                    ? `Memuat 3D (${preloadState.percent}%)…`
                    : (uniqueMeshKeys.length ? 'Pilih Pakai 3D (Load di Awal) →' : 'Mulai Paket Ini →')}
                </button>
              </article>

              <article className="anfis-mode-card anfis-mode-card--fast">
                <div>
                  <div className="anfis-mode-top">
                    <span className="anfis-mode-ico" aria-hidden="true">
                      <i className="fa-solid fa-bolt" />
                    </span>
                    <span className="anfis-mode-tag">Instan · 0 MB Load 3D</span>
                  </div>
                  <h2 className="anfis-mode-title">2. Tanpa 3D (Langsung Loss)</h2>
                  <CollapsibleDesc label="Lihat detail mode cepat" closeLabel="Tutup detail">
                    <p className="anfis-mode-desc">
                      Masuk seketika tanpa menunggu unduh model 3D. Tetap tampil lengkap dengan Skema Vektor 2D sorot kuning (#facc15) dan Gambar Asli PPT/Modul.
                    </p>
                  </CollapsibleDesc>
                  <ul className="anfis-mode-list">
                    <li>
                      <i className="fa-solid fa-gauge-high" aria-hidden="true" style={{ color: 'var(--accent-text)' }} />
                      <span><strong>Masuk langsung</strong> hemat kuota &amp; super ringan di HP</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-highlighter" aria-hidden="true" style={{ color: '#eab308' }} />
                      <span><strong>{visualStats.withDiagram} soal</strong> dengan Skema 2D sorot kuning (#facc15)</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-images" aria-hidden="true" style={{ color: 'var(--accent-text)' }} />
                      <span><strong>{visualStats.withImage} soal</strong> tetap membawa gambar modul asli dosen</span>
                    </li>
                  </ul>
                </div>
                <button
                  type="button"
                  className="qz-btn qz-btn-secondary anfis-mode-btn"
                  disabled={isPreloading}
                  onClick={() => handleStartFast('mulai')}
                >
                  <i className="fa-solid fa-bolt" aria-hidden="true" />
                  Masuk Tanpa 3D (Langsung Loss) →
                </button>
              </article>
            </div>
          </section>
        </div>

        {printModal && (
          <PrintStudioModal
            key={printModal.key}
            open
            onClose={() => setPrintModal(null)}
            mode="quiz"
            showChoiceFirst={false}
            title={printModal.title}
            subtitle={printModal.subtitle}
            questions={printModal.questions}
          />
        )}
      </QuizShell>
    );
  }

  /* ── 3) Hub Utama IBD ── */
  return (
    <QuizShell maxWidth={1120}>
      <CourseWorkspace slug="ibd" active="latsol">
        <div className="uas-page">
          <AiDisclaimer />

          {/* ── Hero IBD UAS, 14 TM, 14 Praktikum & Live Countdown ── */}
          <section className={`uas-hero-grid${showCountdown ? '' : ' uas-hero-grid--single'}`}>
            <div className="uas-hero-card">
              <div>
                <span className="uas-hero-kicker">
                  <i className="fa-solid fa-dna" aria-hidden="true" /> Ilmu Biomedik Dasar · 1.185 Soal + Visual 3D/2D
                </span>
                <h1 className="uas-hero-title">IBD (Ringkas, 35 Sulit, UAS TM 9–15, 14 TM &amp; 14 Praktikum)</h1>
                <CollapsibleDesc label="Lihat rincian cakupan soal IBD" closeLabel="Tutup rincian">
                  <p className="uas-hero-lead" style={{ margin: 0 }}>
                    Tersedia <strong>Bacaan Mengingat Sebelum Ujian (7 Bab UAS)</strong>, <strong>35 Soal UAS Sulit Ringkas (HOTS)</strong>,{' '}
                    <strong>150 Soal Belajar UAS</strong> &amp; <strong>50 Soal Simulasi UAS</strong> (murni PPT/teori TM 9–15),{' '}
                    <strong>420 Soal Per-TM (14 TM × 30 Soal)</strong>, <strong>280 Soal Praktikum Mandiri (14 Modul × 20 Soal, terpisah satu-satu)</strong>,
                    serta <strong>250 Soal Arsip UTS</strong>. Sebelum mulai, kamu bebas memilih <strong>Mode 3D Interaktif</strong> atau{' '}
                    <strong>Mode Cepat 2D + Gambar Asli Modul Dosen</strong>.
                  </p>
                </CollapsibleDesc>
              </div>
              <div className="uas-hero-actions">
                <button
                  type="button"
                  className="qz-btn qz-btn-primary"
                  onClick={() => openVisualPicker(buildUasPacket('uas35'))}
                >
                  <i className="fa-solid fa-bolt" aria-hidden="true" /> Mulai 35 Soal Sulit →
                </button>
                <button
                  type="button"
                  className="qz-row-link"
                  onClick={() => setTab('ringkas')}
                >
                  <i className="fa-solid fa-brain" aria-hidden="true" /> Bacaan Mengingat (7 Bab)
                </button>
                <button
                  type="button"
                  className="qz-row-link"
                  onClick={() => openVisualPicker(buildUasPacket('uas50'))}
                >
                  <i className="fa-solid fa-stopwatch" aria-hidden="true" /> Simulasi 50 Soal
                </button>
                <Link to="/quiziz/ibd/materi" className="qz-row-link">
                  <i className="fa-solid fa-book-open" aria-hidden="true" /> Materi IBD (15 Bab)
                </Link>
                <Link to="/quiziz/ibd/praktikum" className="qz-row-link">
                  <i className="fa-solid fa-flask" aria-hidden="true" /> Modul Praktikum (14 Lab)
                </Link>
                <Link to="/anatomy-lab" className="qz-row-link">
                  <i className="fa-solid fa-cubes" aria-hidden="true" /> Anatomy Lab 3D
                </Link>
                <UasCountdownToggleBtn show={showCountdown} onToggle={toggleCountdown} />
              </div>
            </div>

            {showCountdown && (
            <div className="uas-hero-card uas-hero-card--accent" aria-live="polite">
              <div>
                <span className="uas-hero-kicker">
                  <i className="fa-solid fa-clock" aria-hidden="true" /> Countdown UAS IBD · {activeSessionMeta.label} ({activeSessionMeta.classes})
                </span>
                <div className="uas-next-subject">Jadwal Ujian Ilmu Biomedik Dasar</div>
                <div className="uas-next-date">
                  {IBD_SUBJ?.dayLabel} · {examTimeLabel || formatExamDate(examDateIso)}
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

          {/* ── Tabs Mode IBD ── */}
          <div className="uas-tabs" role="tablist" aria-label="Pilih paket soal IBD">
            <button
              type="button"
              role="tab"
              className="uas-tab-btn"
              aria-selected={tab === 'ringkas'}
              onClick={() => setTab('ringkas')}
            >
              <i className="fa-solid fa-brain" aria-hidden="true" /> Bacaan Mengingat (7 Bab UAS)
            </button>
            <button
              type="button"
              role="tab"
              className="uas-tab-btn"
              aria-selected={tab === 'uas'}
              onClick={() => setTab('uas')}
            >
              <i className="fa-solid fa-graduation-cap" aria-hidden="true" /> UAS TM 9–15 (35 Sulit + 150 + 50)
            </button>
            <button
              type="button"
              role="tab"
              className="uas-tab-btn"
              aria-selected={tab === 'pertm'}
              onClick={() => setTab('pertm')}
            >
              <i className="fa-solid fa-layer-group" aria-hidden="true" /> Latsol Per TM (14 TM · 420 Soal)
            </button>
            <button
              type="button"
              role="tab"
              className="uas-tab-btn"
              aria-selected={tab === 'praktikum'}
              onClick={() => setTab('praktikum')}
            >
              <i className="fa-solid fa-flask" aria-hidden="true" /> 14 Praktikum Mandiri (280 Soal)
            </button>
            <button
              type="button"
              role="tab"
              className="uas-tab-btn"
              aria-selected={tab === 'uts'}
              onClick={() => setTab('uts')}
            >
              <i className="fa-solid fa-box-archive" aria-hidden="true" /> Arsip UTS (250 Soal)
            </button>
          </div>

          {/* ── TAB 0: BACAAN MENGINGAT SEBELUM UJIAN (7 BAB UAS IBD) ── */}
          {tab === 'ringkas' && (
            <QuickRecallPanel
              data={IBD_QUICK_RECALL}
              onStartUas35={() => openVisualPicker(buildUasPacket('uas35'))}
              onPrintUas35={() => openPrint(buildUasPacket('uas35'))}
              uas35Label="Latihan 35 Soal UAS Sulit"
            />
          )}

          {/* ── TAB 1: UAS TM 9–15 (35 SULIT + 150 BELAJAR + 50 SIMULASI) ── */}
          {tab === 'uas' && (
            <section className="uas-pack-grid" aria-label="Paket UAS IBD TM 9 sampai 15">
              <article className="uas-pack-card uas-pack-card--featured" style={{ gridColumn: '1 / -1' }}>
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                    <span className="uas-pill uas-pill--accent">RINGKAS &amp; SULIT · 35 SOAL HOTS</span>
                    <span className="uas-pill uas-pill--ok">Opsi A–E Setara + Label Materi + 3D/2D</span>
                  </div>
                  <h3>35 Soal UAS Sulit Ringkas IBD (5 Soal × 7 Bab UAS TM 9–15)</h3>
                  <CollapsibleDesc label="Lihat cakupan 35 soal sulit IBD" closeLabel="Tutup deskripsi">
                    <p style={{ margin: 0 }}>
                      35 soal penalaran klinis &amp; fisiologi HOTS C4–C5 (TM 9 Hematologi-Imunologi, TM 10 Perkemihan &amp; Cairan-Asam Basa, TM 11 Indera, TM 12 Pernapasan, TM 13 Reproduksi, TM 14 Integumen, TM 15 Homeostasis) dengan panjang opsi A–E sama rata dan label Bagian Materi di tiap soal.
                    </p>
                  </CollapsibleDesc>
                </div>
                <div className="uas-pack-meta">
                  <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 35 Soal HOTS</span>
                  <span><i className="fa-solid fa-scale-balanced" aria-hidden="true" /> Opsi Sama Panjang</span>
                  <span><i className="fa-solid fa-cubes" aria-hidden="true" /> Pilih 3D / 2D</span>
                  <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Khusus 35</span>
                </div>
                <div className="uas-pack-actions">
                  <button
                    type="button"
                    className="qz-btn qz-btn-primary"
                    onClick={() => openVisualPicker(buildUasPacket('uas35'))}
                  >
                    Pilih Mode Visual &amp; Mulai (35 Soal) →
                  </button>
                  <button
                    type="button"
                    className="qz-row-link"
                    onClick={() => setTab('ringkas')}
                  >
                    <i className="fa-solid fa-brain" aria-hidden="true" /> Bacaan Mengingat
                  </button>
                  <button
                    type="button"
                    className="qz-row-link"
                    onClick={() => openPrint(buildUasPacket('uas35'))}
                  >
                    <i className="fa-solid fa-print" aria-hidden="true" /> Print 35 Soal
                  </button>
                  <button
                    type="button"
                    className="qz-row-link"
                    onClick={() => openRankingDirect(buildUasPacket('uas35'))}
                  >
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                </div>
              </article>

              <article className="uas-pack-card uas-pack-card--featured">
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                    <span className="uas-pill uas-pill--urgent">BAHAN BELAJAR UTAMA · PPT TM 9–15</span>
                    <span className="uas-pill uas-pill--accent">3D + 2D + Gambar PPT</span>
                  </div>
                  <h3>Bahan Belajar UAS IBD (150 Soal · TM 9–15)</h3>
                  <CollapsibleDesc label="Lihat cakupan TM 9–15" closeLabel="Tutup deskripsi">
                    <p style={{ margin: 0 }}>
                      150 soal komprehensif murni dari cakupan PPT teori <strong>TM 9–15</strong> sesuai RPS &amp; LKM TM 15:
                      Penginderaan Khusus, Endokrin, Pernapasan, Pencernaan, Perkemihan, Reproduksi &amp; Integumen, serta Cairan-Elektrolit-Asam Basa.
                      Tidak mencampur materi praktikum.
                    </p>
                  </CollapsibleDesc>
                </div>
                <div className="uas-pack-meta">
                  <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 150 Soal Teori</span>
                  <span><i className="fa-solid fa-cubes" aria-hidden="true" /> Pilih 3D / 2D</span>
                  <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2× Soal Salah</span>
                  <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Terpisah</span>
                </div>
                <div className="uas-pack-actions">
                  <button
                    type="button"
                    className="qz-btn qz-btn-primary"
                    onClick={() => openVisualPicker(buildUasPacket('uas150'))}
                  >
                    Pilih Mode Visual &amp; Mulai (150 Soal) →
                  </button>
                  <button
                    type="button"
                    className="qz-row-link"
                    onClick={() => openPrint(buildUasPacket('uas150'))}
                    title="Print / simpan PDF 150 soal UAS IBD"
                  >
                    <i className="fa-solid fa-print" aria-hidden="true" /> Print 150 Soal
                  </button>
                  <button
                    type="button"
                    className="qz-row-link"
                    onClick={() => openRankingDirect(buildUasPacket('uas150'))}
                  >
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                </div>
              </article>

              <article className="uas-pack-card">
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                    <span className="uas-pill uas-pill--ok">SIMULASI UJIAN · 50 MENIT</span>
                    <span className="uas-pill">HOTS C4–C5</span>
                  </div>
                  <h3>Simulasi Latihan UAS IBD (50 Soal · 50 Menit)</h3>
                  <CollapsibleDesc label="Lihat detail simulasi" closeLabel="Tutup deskripsi">
                    <p style={{ margin: 0 }}>
                      50 soal studi kasus terintegrasi tingkat sulit (C4–C5) dari seluruh PPT teori <strong>TM 9–15</strong> dengan{' '}
                      <strong>0% duplikasi</strong> terhadap paket 150 soal. Lengkap dengan timer 50 menit (Timed Mode) dan analisis visual.
                    </p>
                  </CollapsibleDesc>
                </div>
                <div className="uas-pack-meta">
                  <span><i className="fa-solid fa-stopwatch" aria-hidden="true" /> 50 Soal / 50 Menit</span>
                  <span><i className="fa-solid fa-brain" aria-hidden="true" /> C4–C5 Integratif</span>
                  <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2× Soal Salah</span>
                  <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Khusus</span>
                </div>
                <div className="uas-pack-actions">
                  <button
                    type="button"
                    className="qz-btn qz-btn-primary"
                    onClick={() => openVisualPicker(buildUasPacket('uas50'))}
                  >
                    Pilih Mode Visual &amp; Mulai (50 Soal) →
                  </button>
                  <button
                    type="button"
                    className="qz-row-link"
                    onClick={() => openPrint(buildUasPacket('uas50'))}
                    title="Print / simpan PDF 50 soal simulasi UAS IBD"
                  >
                    <i className="fa-solid fa-print" aria-hidden="true" /> Print 50 Soal
                  </button>
                  <button
                    type="button"
                    className="qz-row-link"
                    onClick={() => openRankingDirect(buildUasPacket('uas50'))}
                  >
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                </div>
              </article>
            </section>
          )}

          {/* ── TAB 2: LATSOL PER TM (14 TM × 30 SOAL = 420 SOAL) ── */}
          {tab === 'pertm' && (
            <section aria-label="Latsol IBD per TM">
              <div className="uas-sec-head" style={{ marginBottom: 14 }}>
                <div>
                  <h2 className="uas-sec-title">Latsol Per TM — IBD Teori (14 TM × 30 Soal = 420 Soal)</h2>
                  <CollapsibleDesc label="Lihat keterangan jadwal TM" closeLabel="Tutup keterangan">
                    <p className="uas-sec-sub" style={{ margin: 0 }}>
                      TM 8 = UTS, TM 16 = UAS. Tersedia lengkap TM 1–7 (UTS) dan TM 9–15 (UAS), masing-masing 30 soal lengkap dengan opsi 3D/2D &amp; gambar modul.
                    </p>
                  </CollapsibleDesc>
                </div>
                <div className="qz-filters" role="group" aria-label="Filter cakupan TM IBD">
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
                {filteredTm.map((ch) => (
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
                      <CollapsibleDesc label="Lihat deskripsi TM" closeLabel="Tutup deskripsi">
                        <p className="uas-bab-desc" style={{ margin: 0 }}>{ch.desc}</p>
                      </CollapsibleDesc>
                    </div>

                    <div className="uas-bab-actions">
                      <button
                        type="button"
                        className="qz-btn qz-btn-primary"
                        onClick={() => openVisualPicker(buildTmPacket(ch))}
                      >
                        Mulai Latsol ({ch.soalCount} Soal) →
                      </button>
                      <button
                        type="button"
                        className="qz-row-link"
                        onClick={() => openPrint(buildTmPacket(ch))}
                        title={`Print / simpan PDF soal ${ch.tmLabel}`}
                      >
                        <i className="fa-solid fa-print" aria-hidden="true" /> Print
                      </button>
                      <button
                        type="button"
                        className="qz-row-link"
                        onClick={() => openRankingDirect(buildTmPacket(ch))}
                        title={`Lihat ranking khusus ${ch.tmLabel}`}
                      >
                        <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                      </button>
                      <Link to={babPath('ibd', 'materi', ch.materiId)} className="qz-row-link">
                        <i className="fa-solid fa-book-open" aria-hidden="true" /> Materi
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* ── TAB 3: 14 PRAKTIKUM MANDIRI (TERPISAH SATU-SATU · 20 SOAL/MODUL = 280 SOAL) ── */}
          {tab === 'praktikum' && (
            <section aria-label="Latsol Praktikum Mandiri IBD">
              <div className="uas-sec-head" style={{ marginBottom: 14 }}>
                <div>
                  <h2 className="uas-sec-title">Latsol Khusus Praktikum — 14 Modul Terpisah (14 × 20 Soal = 280 Soal)</h2>
                  <CollapsibleDesc label="Lihat aturan pemisahan praktikum" closeLabel="Tutup keterangan">
                    <p className="uas-sec-sub" style={{ margin: 0 }}>
                      Setiap modul praktikum berdiri sendiri (20 soal per praktikum), tidak digabung satu sama lain maupun dicampur ke bank soal UAS teori.
                      Soal mencakup SOP lab, gambar LKP/diagram modul asli, serta analisis kasus klinis praktikum 1–14.
                    </p>
                  </CollapsibleDesc>
                </div>
                <Link to="/quiziz/ibd/praktikum" className="qz-row-link">
                  <i className="fa-solid fa-flask" aria-hidden="true" /> Buka Semua Buku Praktikum
                </Link>
              </div>

              <div className="uas-bab-grid">
                {IBD_PRAKTIKUM_META.map((prak) => (
                  <article key={prak.id} className="uas-bab-card uas-bab-card--uas">
                    <div>
                      <div className="uas-bab-head">
                        <span className="uas-bab-num">{prak.label}</span>
                        <span className="uas-pill uas-pill--ok">Mandiri · {prak.soalCount} Soal</span>
                      </div>
                      <h3 className="uas-bab-title" style={{ marginTop: 8 }}>{prak.title}</h3>
                      <CollapsibleDesc label="Lihat fokus praktikum" closeLabel="Tutup deskripsi">
                        <p className="uas-bab-desc" style={{ margin: 0 }}>{prak.desc}</p>
                      </CollapsibleDesc>
                    </div>

                    <div className="uas-bab-actions">
                      <button
                        type="button"
                        className="qz-btn qz-btn-primary"
                        onClick={() => openVisualPicker(buildPrakPacket(prak))}
                      >
                        Latihan {prak.label} ({prak.soalCount} Soal) →
                      </button>
                      <button
                        type="button"
                        className="qz-row-link"
                        onClick={() => openPrint(buildPrakPacket(prak))}
                        title={`Print / simpan PDF soal ${prak.label}`}
                      >
                        <i className="fa-solid fa-print" aria-hidden="true" /> Print
                      </button>
                      <button
                        type="button"
                        className="qz-row-link"
                        onClick={() => openRankingDirect(buildPrakPacket(prak))}
                        title={`Lihat ranking ${prak.label}`}
                      >
                        <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                      </button>
                      <Link to={babPath('ibd', 'praktikum', prak.materiId)} className="qz-row-link">
                        <i className="fa-solid fa-flask" aria-hidden="true" /> Modul
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* ── TAB 4: ARSIP UTS IBD (200 HOTS + 50 SIMULASI 2026) ── */}
          {tab === 'uts' && (
            <section className="uas-pack-grid" aria-label="Arsip soal UTS Ilmu Biomedik Dasar">
              <article className="uas-pack-card">
                <div>
                  <span className="uas-pill">Arsip UTS · HOTS 200</span>
                  <h3>Bahan Belajar IBD HOTS (200 Soal)</h3>
                  <CollapsibleDesc label="Lihat detail arsip UTS 200" closeLabel="Tutup deskripsi">
                    <p style={{ margin: 0 }}>
                      200 soal HOTS mencakup materi paruh pertama sebelum UTS: anatomi dasar, sel, genetika, enzim, saraf, pencernaan, endokrin, rangka, otot, dan kardiovaskular.
                    </p>
                  </CollapsibleDesc>
                </div>
                <div className="uas-pack-meta">
                  <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 200 Soal</span>
                  <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2× Aktif</span>
                  <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Terpisah</span>
                </div>
                <div className="uas-pack-actions">
                  <button
                    type="button"
                    className="qz-btn qz-btn-primary"
                    onClick={() => openVisualPicker(buildUtsPacket('uts200'))}
                  >
                    Mulai Belajar UTS (200 Soal) →
                  </button>
                  <button
                    type="button"
                    className="qz-row-link"
                    onClick={() => openPrint(buildUtsPacket('uts200'))}
                  >
                    <i className="fa-solid fa-print" aria-hidden="true" /> Print
                  </button>
                  <button
                    type="button"
                    className="qz-row-link"
                    onClick={() => openRankingDirect(buildUtsPacket('uts200'))}
                  >
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                </div>
              </article>

              <article className="uas-pack-card">
                <div>
                  <span className="uas-pill">Arsip UTS · Simulasi 50</span>
                  <h3>LATSOL UTS IBD 2026 (50 Soal)</h3>
                  <CollapsibleDesc label="Lihat detail simulasi UTS 50" closeLabel="Tutup deskripsi">
                    <p style={{ margin: 0 }}>
                      50 soal studi kasus tingkat sulit simulasi ujian UTS Ilmu Biomedik Dasar (Timed 60 menit / Unlimited).
                    </p>
                  </CollapsibleDesc>
                </div>
                <div className="uas-pack-meta">
                  <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 50 Soal</span>
                  <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2× Aktif</span>
                  <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Terpisah</span>
                </div>
                <div className="uas-pack-actions">
                  <button
                    type="button"
                    className="qz-btn qz-btn-primary"
                    onClick={() => openVisualPicker(buildUtsPacket('uts50'))}
                  >
                    Mulai Simulasi UTS (50 Soal) →
                  </button>
                  <button
                    type="button"
                    className="qz-row-link"
                    onClick={() => openPrint(buildUtsPacket('uts50'))}
                  >
                    <i className="fa-solid fa-print" aria-hidden="true" /> Print
                  </button>
                  <button
                    type="button"
                    className="qz-row-link"
                    onClick={() => openRankingDirect(buildUtsPacket('uts50'))}
                  >
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                  <Link to={`${PATHS.uasUts}?matkul=ibd`} className="qz-row-link">
                    Halaman Arsip UTS →
                  </Link>
                </div>
              </article>
            </section>
          )}
        </div>
      </CourseWorkspace>

      {printModal && (
        <PrintStudioModal
          key={printModal.key}
          open
          onClose={() => setPrintModal(null)}
          mode="quiz"
          showChoiceFirst={false}
          title={printModal.title}
          subtitle={printModal.subtitle}
          questions={printModal.questions}
        />
      )}
    </QuizShell>
  );
}
