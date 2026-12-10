// src/pages/quiziz/QuizAnfisProdiLain.jsx — route: /quiziz/anfis
// Bank Soal HOTS Anatomi & Fisiologi (ANFIS · 200 Soal, 7 Bagian) khusus akses kode 200408.
// Menyediakan 2 pilihan tampilan sebelum mulai:
//   1. Pakai 3D: memuat semua model 3D organ GLB di awal (loading lebih lama di awal) lalu menampilkan organ + highlight kuning (#facc15) per soal.
//   2. Tanpa 3D (Langsung Loss): masuk seketika tanpa load 3D, menampilkan skema anatomi 2D ringan dengan bagian yang ditanyakan disorot kuning (#facc15).
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import QuizEngine from '../../components/quiz/QuizEngine';
import AnfisVisual from '../../components/quiz/AnfisVisual';
import PrintStudioModal from '../../components/quiz/PrintStudioModal';
import CollapsibleDesc from '../../components/quiz/CollapsibleDesc';
import { ANFIS_200_QUESTIONS, ANFIS_SECTIONS } from '../../data/quiziz/anfis200';
import { PATHS } from '../../data/quiziz/routes';
import { estimateDownloadSize, loadOrganModels } from '../../lib/anatomy3d/loadOrganModel';
import {
  ANFIS_MODES,
  collectUniqueAnfisMeshKeys,
  isValidAnfisCode,
  readAnfisUnlocked,
  summarizeAnfisVisuals,
  writeAnfisUnlocked,
} from '../../lib/anfisAccess';
import '../../styles/quizUas.css';

export default function QuizAnfisProdiLain() {
  const [unlocked, setUnlocked] = useState(() => readAnfisUnlocked());
  const [codeInput, setCodeInput] = useState('');
  const [codeError, setCodeError] = useState('');

  const [selectedScope, setSelectedScope] = useState('all'); // 'all' | section.id
  const [activeSession, setActiveSession] = useState(null); // { mode: 'fast'|'3d', tab: 'mulai'|'ranking' }
  const [preloadState, setPreloadState] = useState(null); // { status: 'loading'|'error', percent, loadedCount, totalCount, formattedLoaded, formattedTotal, currentKey, errorMsg }
  const [printOpen, setPrintOpen] = useState(false);

  const mountedRef = useRef(true);
  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  const scopedQuestions = useMemo(() => {
    if (selectedScope === 'all') return ANFIS_200_QUESTIONS;
    return ANFIS_200_QUESTIONS.filter((q) => q.section === selectedScope);
  }, [selectedScope]);

  const activeSectionObj = useMemo(
    () => ANFIS_SECTIONS.find((s) => s.id === selectedScope) || null,
    [selectedScope]
  );

  const visualStats = useMemo(() => summarizeAnfisVisuals(scopedQuestions), [scopedQuestions]);

  const uniqueMeshKeys = useMemo(
    () => collectUniqueAnfisMeshKeys(scopedQuestions),
    [scopedQuestions]
  );

  const estimated3D = useMemo(() => estimateDownloadSize(uniqueMeshKeys), [uniqueMeshKeys]);

  const handleUnlockSubmit = (e) => {
    e.preventDefault();
    if (isValidAnfisCode(codeInput)) {
      writeAnfisUnlocked(true);
      setUnlocked(true);
      setCodeError('');
      return;
    }
    setCodeError('Kode akses salah. Masukkan 6 digit kode yang benar.');
  };

  const handleStartFast = (tab = 'mulai') => {
    setPreloadState(null);
    setActiveSession({ mode: ANFIS_MODES.FAST, tab });
  };

  const handleStart3D = async (tab = 'mulai') => {
    if (uniqueMeshKeys.length === 0) {
      setActiveSession({ mode: ANFIS_MODES.THREE_D, tab });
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
      setActiveSession({ mode: ANFIS_MODES.THREE_D, tab });
    } catch (err) {
      if (!mountedRef.current) return;
      setPreloadState((prev) => ({
        ...(prev || {}),
        status: 'error',
        errorMsg: err?.message || 'Gagal memuat sebagian aset 3D organ.',
      }));
    }
  };

  // 1) Gate Kode Akses (jika dibuka langsung ke /quiziz/anfis sebelum memasukkan kode)
  if (!unlocked) {
    return (
      <QuizShell maxWidth={960}>
        <div className="anfis-page">
          <div className="anfis-gate-wrap">
            <section className="anfis-gate-card" aria-labelledby="anfis-gate-heading">
              <span className="uas-hero-kicker">
                <i className="fa-solid fa-lock" aria-hidden="true" /> Prodi Gizi Klinik · Anatomi &amp; Fisiologi
              </span>
              <h1 id="anfis-gate-heading" className="anfis-gate-title">
                Masukkan Kode Akses Prodi Gizi Klinik
              </h1>
              <form className="anfis-gate-form" onSubmit={handleUnlockSubmit} noValidate>
                <label htmlFor="anfis-access-input" className="sr-only">
                  Kode akses 6 digit
                </label>
                <input
                  id="anfis-access-input"
                  type="password"
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={12}
                  placeholder="Kode akses"
                  className="anfis-gate-input"
                  value={codeInput}
                  onChange={(e) => {
                    setCodeInput(e.target.value);
                    if (codeError) setCodeError('');
                  }}
                />
                {codeError && (
                  <p className="qz-code-err" role="alert">
                    {codeError}
                  </p>
                )}
                <div className="anfis-gate-actions">
                  <button type="submit" className="qz-btn qz-btn-primary">
                    Masuk <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </button>
                  <Link to={PATHS.giziKlinik} className="qz-row-link">
                    ← Kembali ke Prodi Gizi Klinik
                  </Link>
                </div>
              </form>
            </section>
          </div>
        </div>
      </QuizShell>
    );
  }

  // 2) Layar QuizEngine saat mode dipilih
  if (activeSession) {
    const scopeKey = selectedScope === 'all' ? 'all200' : selectedScope;
    const scopeTitle = activeSectionObj
      ? `${activeSectionObj.title} (${scopedQuestions.length} Soal)`
      : `ANFIS HOTS Lengkap (${scopedQuestions.length} Soal)`;
    const modeTag = activeSession.mode === ANFIS_MODES.THREE_D ? 'MODE 3D' : 'TANPA 3D';

    return (
      <QuizEngine
        key={`anfis_${scopeKey}_${activeSession.mode}_${activeSession.tab}`}
        subjects={[{
          key: 'anfis',
          icon: '🩻',
          name: `Anatomi & Fisiologi · ${scopeTitle}`,
          abbr: 'ANFIS · Prodi Gizi Klinik',
          available: true,
          color: 'var(--accent-text)',
          gradient: 'var(--accent)',
          desc: `${scopedQuestions.length} soal HOTS ANFIS (${visualStats.withDiagram} soal dilengkapi ilustrasi struktur bertanda kuning).`,
          materiLabel: '',
          materiUrl: '',
        }]}
        quizTypes={[{
          key: scopeKey,
          icon: activeSession.mode === ANFIS_MODES.THREE_D ? '🧬' : '⚡',
          label: scopeTitle,
          soalCount: scopedQuestions.length,
          desc: activeSession.mode === ANFIS_MODES.THREE_D
            ? 'Tampilan model 3D interaktif per organ + fallback skema 2D, bagian ditanyakan disorot kuning (#facc15).'
            : 'Tampilan cepat tanpa loading 3D dengan skema anatomi 2D bertanda kuning (#facc15).',
          typeClass: activeSession.mode === ANFIS_MODES.THREE_D ? 'qz-type-practice' : 'qz-type-learn',
          badgeBg: activeSession.mode === ANFIS_MODES.THREE_D
            ? 'color-mix(in srgb, #facc15 16%, transparent)'
            : 'color-mix(in srgb, var(--accent) 14%, transparent)',
          badgeBorder: activeSession.mode === ANFIS_MODES.THREE_D
            ? 'color-mix(in srgb, #eab308 48%, transparent)'
            : 'color-mix(in srgb, var(--accent) 42%, transparent)',
          badgeColor: activeSession.mode === ANFIS_MODES.THREE_D ? '#eab308' : 'var(--accent-text)',
          badgeLabel: `${modeTag} · ${scopedQuestions.length} SOAL`,
        }]}
        storagePrefix={`qz_anfis_${scopeKey}`}
        questionGetter={() => scopedQuestions}
        initialSubject="anfis"
        initialType={scopeKey}
        initialTab={activeSession.tab}
        onExit={() => setActiveSession(null)}
        allowUnlockedAccess={true}
        renderQuestionMedia={(q, meta) => (
          <AnfisVisual
            question={q}
            mode={activeSession.mode}
            isRevealed={Boolean(meta?.isRevealed)}
          />
        )}
      />
    );
  }

  // 3) Layar Pemilihan Mode (Pakai 3D vs Tanpa 3D) & Pilihan Bagian
  const isPreloading = preloadState?.status === 'loading';

  return (
    <QuizShell maxWidth={1080}>
      <div className="anfis-page">
        <div className="uas-hero-card">
          <div>
            <span className="uas-hero-kicker">
              <i className="fa-solid fa-stethoscope" aria-hidden="true" /> Prodi Gizi Klinik · Anatomi &amp; Fisiologi
            </span>
            <h1 className="uas-hero-title">Bank Soal HOTS ANFIS ({scopedQuestions.length} Soal)</h1>
            <CollapsibleDesc label="Lihat ringkasan visual ANFIS" closeLabel="Tutup ringkasan">
              <p className="uas-hero-lead" style={{ margin: 0 }}>
                <strong>{visualStats.withDiagram} dari {visualStats.total} soal</strong> sudah dianalisis dan dipasangkan ilustrasi anatomi/histologi yang relevan — bagian yang ditanyakan otomatis ditandai <strong>warna kuning (#facc15)</strong>. Soal konsep murni &amp; perhitungan tetap tampil bersih tanpa gambar yang membingungkan.
              </p>
            </CollapsibleDesc>
          </div>
          <div className="uas-hero-actions">
            <Link to={PATHS.giziKlinik} className="qz-row-link">
              ← Kembali ke Prodi Gizi Klinik
            </Link>
            <button
              type="button"
              className="qz-row-link"
              onClick={() => setPrintOpen(true)}
            >
              <i className="fa-solid fa-print" aria-hidden="true" /> Print PDF ({scopedQuestions.length} Soal)
            </button>
            <button
              type="button"
              className="qz-row-link"
              onClick={() => handleStartFast('ranking')}
            >
              <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
            </button>
          </div>
        </div>

        {/* Status Preloading 3D saat user memilih Pakai 3D */}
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

        {/* 2 Pilihan Mode Tampilan: Pakai 3D vs Tanpa 3D (Langsung Loss) */}
        <section aria-label="Pilih mode tampilan quiz ANFIS">
          <div className="anfis-mode-grid">
            <article className="anfis-mode-card anfis-mode-card--3d">
              <div>
                <div className="anfis-mode-top">
                  <span className="anfis-mode-ico" aria-hidden="true">
                    <i className="fa-solid fa-cubes" />
                  </span>
                  <span className="anfis-mode-tag">
                    Loading Awal · {estimated3D.formattedSize}
                  </span>
                </div>
                <h2 className="anfis-mode-title">1. Pakai 3D Interaktif</h2>
                <CollapsibleDesc label="Lihat detail mode 3D" closeLabel="Tutup detail">
                  <p className="anfis-mode-desc" style={{ margin: 0 }}>
                    Memuat semua {uniqueMeshKeys.length} model organ 3D sekaligus di awal supaya bisa diputar &amp; dizoom tiap soal. Loading awal memang agak lama.
                  </p>
                </CollapsibleDesc>
                <ul className="anfis-mode-list">
                  <li>
                    <i className="fa-solid fa-cube" aria-hidden="true" style={{ color: '#eab308' }} />
                    <span><strong>{visualStats.with3D} soal</strong> tampil dengan model organ 3D interaktif</span>
                  </li>
                  <li>
                    <i className="fa-solid fa-diagram-project" aria-hidden="true" style={{ color: '#eab308' }} />
                    <span><strong>{visualStats.withDiagram - visualStats.with3D} soal</strong> mikro/histologi memakai skema 2D + tombol switch 2D/3D</span>
                  </li>
                  <li>
                    <i className="fa-solid fa-highlighter" aria-hidden="true" style={{ color: '#eab308' }} />
                    <span>Bagian yang ditanyakan disorot <strong>kuning (#facc15)</strong></span>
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
                {isPreloading ? `Memuat 3D (${preloadState.percent}%)…` : 'Pilih Pakai 3D (Load di Awal) →'}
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
                  <p className="anfis-mode-desc" style={{ margin: 0 }}>
                    Tanpa unduh model 3D dan tanpa loading tambahan — langsung masuk ke soal seketika dengan diagram anatomi 2D ringan.
                  </p>
                </CollapsibleDesc>
                <ul className="anfis-mode-list">
                  <li>
                    <i className="fa-solid fa-gauge-high" aria-hidden="true" style={{ color: 'var(--accent-text)' }} />
                    <span><strong>Masuk langsung</strong> tanpa menunggu loading aset 3D</span>
                  </li>
                  <li>
                    <i className="fa-solid fa-image" aria-hidden="true" style={{ color: 'var(--accent-text)' }} />
                    <span><strong>{visualStats.withDiagram} soal</strong> tampil dengan diagram 2D anatomi &amp; histologi</span>
                  </li>
                  <li>
                    <i className="fa-solid fa-highlighter" aria-hidden="true" style={{ color: '#eab308' }} />
                    <span>Bagian yang ditanyakan langsung ditandai <strong>kuning (#facc15)</strong></span>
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

        {/* Opsional: Pilih Semua 200 Soal atau Fokus Per Bagian */}
        <section className="anfis-scope-card" aria-label="Pilih cakupan soal ANFIS">
          <div className="uas-sec-head">
            <div>
              <h2 className="uas-sec-title">Cakupan Paket Soal</h2>
              <p className="uas-sec-sub">
                Default langsung semua 200 soal, atau pilih salah satu bagian jika ingin fokus materi tertentu.
              </p>
            </div>
          </div>
          <div className="anfis-scope-grid" role="group" aria-label="Filter bagian soal ANFIS">
            <button
              type="button"
              className="anfis-scope-btn"
              aria-pressed={selectedScope === 'all'}
              disabled={isPreloading}
              onClick={() => setSelectedScope('all')}
            >
              <strong>Semua Bagian (1–7)</strong>
              <small>{ANFIS_200_QUESTIONS.length} soal · lengkap</small>
            </button>
            {ANFIS_SECTIONS.map((sec) => {
              const secCount = sec.range ? (sec.range[1] - sec.range[0] + 1) : 0;
              return (
                <button
                  key={sec.id}
                  type="button"
                  className="anfis-scope-btn"
                  aria-pressed={selectedScope === sec.id}
                  disabled={isPreloading}
                  onClick={() => setSelectedScope(sec.id)}
                >
                  <strong>{sec.title}</strong>
                  <small>{secCount} soal</small>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {printOpen && (
        <PrintStudioModal
          open
          onClose={() => setPrintOpen(false)}
          mode="quiz"
          showChoiceFirst={false}
          title={activeSectionObj ? `ANFIS · ${activeSectionObj.title}` : 'Bank Soal HOTS ANFIS (200 Soal)'}
          subtitle={`Anatomi & Fisiologi · ${scopedQuestions.length} Soal HOTS`}
          questions={scopedQuestions}
        />
      )}
    </QuizShell>
  );
}
