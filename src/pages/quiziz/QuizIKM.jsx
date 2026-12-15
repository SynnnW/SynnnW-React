// src/pages/quiziz/QuizIKM.jsx — route: /quiziz/gizi-klinik/ikm
// Hub Lengkap Ilmu Kesehatan Masyarakat (IKM · Prodi Gizi Klinik Polije · UAS Semester 1):
//   1. Paket UAS & Mengingat: 100 Soal Latihan Belajar + 50 Soal Ujian Paling Sulit (HOTS C4–C5) + Quick Recall 8 TM
//   2. Latihan Per-TM: 8 TM × 25 Soal = 200 Soal (TM 1–8) + tautan Materi Bacaan per bab
//   3. Pratinjau 9 Diagram SVG Vektor dari 5 PPT Kuliah + Materi Bacaan Lengkap (/quiziz/ikm/materi)
// Menggunakan kode akses Prodi Gizi Klinik yang sama (200408) dan template Keperawatan (QuizEngine + QuickRecallPanel).
import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import QuizEngine from '../../components/quiz/QuizEngine';
import QuickRecallPanel from '../../components/quiz/QuickRecallPanel';
import IkmVisual, { IKM_DIAGRAM_META } from '../../components/quiz/IkmVisual';
import PrintStudioModal from '../../components/quiz/PrintStudioModal';
import CollapsibleDesc from '../../components/quiz/CollapsibleDesc';
import { AiDisclaimer } from '../../components/quiz/AiDisclaimer';
import {
  IKM_AVAILABLE_TM,
  IKM_LECTURERS,
  IKM_TM_META,
} from '../../data/quiziz/ikm/manifest';
import { soalPerTm, IKM_PER_TM_TOTAL } from '../../data/quiziz/ikm/soalPerTm';
import {
  ikmBelajar100,
  ikmUjianSulit50,
  IKM_UAS_TOTAL,
} from '../../data/quiziz/ikm/uasIkmBank';
import { IKM_QUICK_RECALL } from '../../data/quiziz/ikm/recallData';
import { PATHS, babPath, materiPath } from '../../data/quiziz/routes';
import {
  isValidAnfisCode,
  readAnfisUnlocked,
  writeAnfisUnlocked,
} from '../../lib/anfisAccess';
import '../../styles/quizGlass.css';
import '../../styles/quizUas.css';

const normalizeQ = (q, i) => {
  const tmNum = typeof q.tm === 'number' ? q.tm : null;
  const meta = tmNum ? IKM_TM_META[tmNum] : null;
  return {
    ...q,
    id: q.id ?? i + 1,
    text: q.text ?? q.question,
    correct: q.correct ?? q.correctIndex,
    materiTag: q.materiTag || (meta ? `TM ${tmNum} · ${meta.shortTitle}` : 'IKM · Gizi Klinik'),
    materiSub: q.materiSub || 'UAS Semester 1 · Prodi Gizi Klinik',
  };
};

const TOTAL_IKM_SOAL = IKM_PER_TM_TOTAL + IKM_UAS_TOTAL; // 200 + 150 = 350 soal

export default function QuizIKM() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') || 'uas'; // 'uas' | 'pertm' | 'svg'

  const [unlocked, setUnlocked] = useState(() => readAnfisUnlocked());
  const [codeInput, setCodeInput] = useState('');
  const [codeError, setCodeError] = useState('');

  const [selectedTm, setSelectedTm] = useState(null);
  const [activeUasQuiz, setActiveUasQuiz] = useState(null); // { initialType: 'belajar100'|'sulit50', initialTab: 'mulai'|'ranking' }
  const [printPack, setPrintPack] = useState(null); // { key, title, subtitle, questions }
  const [previewDiagramId, setPreviewDiagramId] = useState(IKM_DIAGRAM_META[0].id);

  const belajar100Norm = useMemo(() => ikmBelajar100.map(normalizeQ), []);
  const sulit50Norm = useMemo(() => ikmUjianSulit50.map(normalizeQ), []);

  const activeMeta = selectedTm !== null ? IKM_TM_META[selectedTm] : null;
  const activeTmQuestions = useMemo(() => {
    if (selectedTm === null) return [];
    return (soalPerTm[selectedTm] || []).map(normalizeQ);
  }, [selectedTm]);

  const activePreviewDiagram = useMemo(
    () => IKM_DIAGRAM_META.find((d) => d.id === previewDiagramId) || IKM_DIAGRAM_META[0],
    [previewDiagramId]
  );

  const setActiveTab = (nextTab) => {
    setParams(nextTab === 'uas' ? {} : { tab: nextTab }, { replace: true });
  };

  const handleUnlockSubmit = (e) => {
    e.preventDefault();
    if (isValidAnfisCode(codeInput)) {
      writeAnfisUnlocked(true);
      setUnlocked(true);
      setCodeError('');
      return;
    }
    setCodeError('Kode akses salah. Masukkan 6 digit kode khusus Prodi Gizi Klinik.');
  };

  /* ── 1) Gate Kode Akses Prodi Gizi Klinik (200408) ── */
  if (!unlocked) {
    return (
      <QuizShell maxWidth={960}>
        <div className="anfis-page">
          <div className="anfis-gate-wrap">
            <section className="anfis-gate-card" aria-labelledby="ikm-gate-heading">
              <span className="uas-hero-kicker">
                <i className="fa-solid fa-lock" aria-hidden="true" /> Prodi Gizi Klinik · Ilmu Kesehatan Masyarakat
              </span>
              <h1 id="ikm-gate-heading" className="anfis-gate-title">
                Masukkan Kode Akses Prodi Gizi Klinik
              </h1>
              <p className="uas-hero-lead" style={{ marginBottom: 16 }}>
                Gunakan 6 digit kode akses yang sama dengan Ilmu Gizi &amp; ANFIS untuk membuka seluruh 350 soal, 9 diagram SVG PPT, dan materi bacaan IKM.
              </p>
              <form className="anfis-gate-form" onSubmit={handleUnlockSubmit} noValidate>
                <label htmlFor="ikm-access-input" className="sr-only">
                  Kode akses 6 digit
                </label>
                <input
                  id="ikm-access-input"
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
                <button type="submit" className="qz-btn qz-btn-primary">
                  <i className="fa-solid fa-unlock-keyhole" aria-hidden="true" /> Buka Bank Soal IKM
                </button>
              </form>
              <div style={{ marginTop: 14 }}>
                <Link to={PATHS.giziKlinik} className="qz-row-link">
                  ← Kembali ke Hub Prodi Gizi Klinik
                </Link>
              </div>
            </section>
          </div>
        </div>
      </QuizShell>
    );
  }

  /* ── 2) Mode QuizEngine Paket UAS (100 Soal Belajar & 50 Soal Ujian Paling Sulit) ── */
  if (activeUasQuiz) {
    return (
      <div className="qz-app" style={{ width: '100%', maxWidth: 1380, margin: '0 auto', padding: 'clamp(16px, 2vw, 28px) clamp(12px, 2.4vw, 32px)' }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="qz-btn qz-btn-ghost qz-btn-sm"
            onClick={() => setActiveUasQuiz(null)}
          >
            ← Kembali ke Hub IKM
          </button>
          <button
            type="button"
            className="qz-btn qz-btn-glass qz-btn-sm"
            onClick={() => navigate(materiPath('ikm'))}
          >
            <i className="fa-solid fa-book-open" aria-hidden="true" /> Baca Materi IKM (8 TM)
          </button>
          <button
            type="button"
            className="qz-btn qz-btn-glass qz-btn-sm"
            onClick={() =>
              setPrintPack({
                key: 'print_ikm_belajar100',
                title: 'Latihan Belajar UAS IKM (100 Soal · TM 1–8)',
                subtitle: '100 soal latihan belajar UAS Semester 1 Prodi Gizi Klinik mencakup 8 TM IKM dengan kunci A–E seimbang & pembahasan tiap opsi.',
                questions: belajar100Norm,
              })
            }
          >
            <i className="fa-solid fa-print" aria-hidden="true" /> Print 100 Belajar
          </button>
          <button
            type="button"
            className="qz-btn qz-btn-glass qz-btn-sm"
            onClick={() =>
              setPrintPack({
                key: 'print_ikm_sulit50',
                title: 'Ujian Paling Sulit UAS IKM (50 Soal HOTS C4–C5)',
                subtitle: '50 soal studi kasus sulit, perhitungan AR/CFR/KLB, & diferensiasi regulasi lintas 8 TM IKM Prodi Gizi Klinik.',
                questions: sulit50Norm,
              })
            }
          >
            <i className="fa-solid fa-print" aria-hidden="true" /> Print 50 Ujian Sulit
          </button>
        </div>

        <AiDisclaimer />

        <QuizEngine
          key={`ikm_uas_${activeUasQuiz.initialType}_${activeUasQuiz.initialTab}`}
          subjects={[{
            key: 'ikm_uas',
            icon: '🏥',
            name: 'UAS Ilmu Kesehatan Masyarakat (IKM) · Prodi Gizi Klinik',
            abbr: 'IKM · UAS',
            available: true,
            color: 'var(--accent-text)',
            gradient: 'var(--accent)',
            desc: 'Paket UAS Semester 1 Prodi Gizi Klinik (100 Soal Latihan Belajar + 50 Soal Ujian Paling Sulit HOTS C4–C5) lengkap dengan 9 diagram SVG PPT dan analisis tiap opsi A–E.',
            materiLabel: 'Baca Materi IKM (TM 1–8)',
            materiUrl: materiPath('ikm'),
            navigateTo: materiPath('ikm'),
          }]}
          quizTypes={[
            {
              key: 'sulit50',
              icon: '🔥',
              label: '50 Soal Ujian Paling Sulit IKM (HOTS C4–C5)',
              soalCount: sulit50Norm.length,
              hardModeMinutes: 60,
              desc: 'Simulasi ujian paling sulit lintas TM 1–8: kasus berlapis, perhitungan Food-Specific AR & CFR, 4 kriteria KLB, diagnosis PAGT, Kwashiorkor vs Marasmus, dan regulasi Permenkes/UU.',
              typeClass: 'qz-type-practice',
              badgeBg: 'color-mix(in srgb, var(--warn) 14%, transparent)',
              badgeBorder: 'color-mix(in srgb, var(--warn) 44%, transparent)',
              badgeColor: 'var(--warn)',
              badgeLabel: 'UJIAN PALING SULIT · 50 SOAL (C4–C5)',
            },
            {
              key: 'belajar100',
              icon: '📖',
              label: '100 Soal Latihan Belajar UAS IKM (TM 1–8)',
              soalCount: belajar100Norm.length,
              hardModeMinutes: 100,
              desc: '100 soal latihan belajar baru (berbeda dari Per-TM) dengan kunci A–E seimbang ketat, ilustrasi SVG PPT interaktif, dan analisis alasan benar/salah untuk setiap opsi A–E.',
              typeClass: 'qz-type-learn',
              badgeBg: 'color-mix(in srgb, var(--accent) 12%, transparent)',
              badgeBorder: 'color-mix(in srgb, var(--accent) 40%, transparent)',
              badgeColor: 'var(--accent-text)',
              badgeLabel: 'LATIHAN BELAJAR · 100 SOAL',
            },
          ]}
          storagePrefix="qz_ikm_uas"
          questionGetter={(_subjKey, typeKey) =>
            typeKey === 'sulit50' ? sulit50Norm : belajar100Norm
          }
          leaderboardKeyFor={(_subjKey, typeKey) =>
            typeKey === 'sulit50' ? 'lb_ikm_uas_sulit50' : 'lb_ikm_uas_belajar100'
          }
          initialSubject="ikm_uas"
          initialType={activeUasQuiz.initialType}
          initialTab={activeUasQuiz.initialTab}
          onExit={() => setActiveUasQuiz(null)}
          allowUnlockedAccess={true}
          renderQuestionMedia={(q, meta) => (
            <IkmVisual question={q} isRevealed={Boolean(meta?.isRevealed)} />
          )}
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

  /* ── 3) Mode QuizEngine Latihan Per-TM (25 Soal per TM) ── */
  if (selectedTm !== null && activeMeta) {
    const subjKey = `ikm_tm${String(selectedTm).padStart(2, '0')}`;
    return (
      <div className="qz-app" style={{ width: '100%', maxWidth: 1380, margin: '0 auto', padding: 'clamp(16px, 2vw, 28px) clamp(12px, 2.4vw, 32px)' }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="qz-btn qz-btn-ghost qz-btn-sm"
            onClick={() => setSelectedTm(null)}
          >
            ← Kembali ke Daftar Per-TM IKM
          </button>
          <button
            type="button"
            className="qz-btn qz-btn-glass qz-btn-sm"
            onClick={() => navigate(babPath('ikm', 'materi', activeMeta.babId))}
          >
            <i className="fa-solid fa-book-open" aria-hidden="true" /> Baca Materi TM {selectedTm}
          </button>
          <button
            type="button"
            className="qz-btn qz-btn-glass qz-btn-sm"
            onClick={() =>
              setPrintPack({
                key: `print_ikm_tm${selectedTm}`,
                title: `IKM TM ${selectedTm} — ${activeMeta.shortTitle} (25 Soal)`,
                subtitle: `${activeMeta.title} · Dosen: ${activeMeta.lecturer}`,
                questions: activeTmQuestions,
              })
            }
          >
            <i className="fa-solid fa-print" aria-hidden="true" /> Print 25 Soal TM {selectedTm}
          </button>
        </div>

        <AiDisclaimer />

        <QuizEngine
          key={subjKey}
          subjects={[{
            key: subjKey,
            icon: '🏥',
            name: `IKM TM ${selectedTm} · ${activeMeta.shortTitle}`,
            abbr: `IKM TM ${selectedTm}`,
            available: true,
            color: 'var(--accent-text)',
            gradient: 'var(--accent)',
            desc: activeMeta.desc,
            materiLabel: `Baca Materi TM ${selectedTm}`,
            materiUrl: babPath('ikm', 'materi', activeMeta.babId),
            navigateTo: babPath('ikm', 'materi', activeMeta.babId),
          }]}
          quizTypes={[{
            key: 'tm25',
            icon: '🎯',
            label: `Latihan Per-TM ${selectedTm} (${activeTmQuestions.length} Soal)`,
            soalCount: activeTmQuestions.length,
            hardModeMinutes: 30,
            desc: `${activeMeta.title}. Kunci A–E seimbang ketat (5× tiap opsi), pembahasan unik per soal, dan analisis setiap pilihan jawaban A–E.`,
            typeClass: 'qz-type-practice',
            badgeBg: 'color-mix(in srgb, var(--accent) 12%, transparent)',
            badgeBorder: 'color-mix(in srgb, var(--accent) 40%, transparent)',
            badgeColor: 'var(--accent-text)',
            badgeLabel: `TM ${selectedTm} · ${activeTmQuestions.length} SOAL`,
          }]}
          storagePrefix={`qz_${subjKey}`}
          questionGetter={() => activeTmQuestions}
          leaderboardKeyFor={() => `lb_${subjKey}_tm25`}
          initialSubject={subjKey}
          initialType="tm25"
          initialTab="mulai"
          onExit={() => setSelectedTm(null)}
          allowUnlockedAccess={true}
          renderQuestionMedia={(q, meta) => (
            <IkmVisual question={q} isRevealed={Boolean(meta?.isRevealed)} />
          )}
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

  /* ── 4) Layar Utama Hub Ilmu Kesehatan Masyarakat (IKM) ── */
  return (
    <QuizShell maxWidth={1280}>
      <div className="anfis-page">
        {/* Hero */}
        <div className="uas-hero-card">
          <div>
            <span className="uas-hero-kicker">
              <i className="fa-solid fa-hospital-user" aria-hidden="true" /> Prodi Gizi Klinik · UAS Semester 1 · IKM
            </span>
            <h1 className="uas-hero-title">
              Ilmu Kesehatan Masyarakat ({TOTAL_IKM_SOAL} Soal + Materi)
            </h1>
            <CollapsibleDesc label="Lihat rincian dosen & struktur bank soal" closeLabel="Tutup rincian">
              <p className="uas-hero-lead" style={{ margin: '0 0 8px' }}>
                Disusun lengkap dari 5 PPT Kuliah IKM Prodi Gizi Klinik (<strong>8 TM × 25 Soal = 200 Soal Per-TM</strong>,{' '}
                <strong>100 Soal Latihan Belajar</strong>, dan <strong>50 Soal Ujian Paling Sulit HOTS C4–C5</strong>), dilengkapi{' '}
                <strong>9 Diagram SVG Vektor PPT</strong>, <strong>Bacaan Mengingat (Quick Recall)</strong>, <strong>8 Bab Materi Bacaan</strong>, serta{' '}
                <strong>analisis alasan benar/salah di setiap pilihan A–E</strong>.
              </p>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: 'var(--text-dim)', lineHeight: 1.55 }}>
                {IKM_LECTURERS.map((lec) => (
                  <li key={lec}>{lec}</li>
                ))}
              </ul>
            </CollapsibleDesc>
          </div>
          <div className="uas-hero-actions">
            <Link to={materiPath('ikm')} className="qz-btn qz-btn-primary" style={{ textDecoration: 'none' }}>
              <i className="fa-solid fa-book-open" aria-hidden="true" /> Materi Bacaan 8 TM
            </Link>
            <Link to={PATHS.giziKlinik} className="qz-row-link">
              ← Hub Prodi Gizi Klinik
            </Link>
            <Link to={PATHS.uas} className="qz-row-link">
              <i className="fa-solid fa-graduation-cap" aria-hidden="true" /> Pusat UAS
            </Link>
          </div>
        </div>

        {/* Tab Navigasi Utama */}
        <div className="qr-filter-bar" role="tablist" aria-label="Pilih mode belajar IKM" style={{ marginBottom: 4 }}>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'uas'}
            aria-pressed={tab === 'uas'}
            className="qr-filter-btn"
            onClick={() => setActiveTab('uas')}
          >
            <i className="fa-solid fa-fire" aria-hidden="true" /> Paket UAS (100 + 50 Sulit) &amp; Mengingat
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'pertm'}
            aria-pressed={tab === 'pertm'}
            className="qr-filter-btn"
            onClick={() => setActiveTab('pertm')}
          >
            <i className="fa-solid fa-layer-group" aria-hidden="true" /> Per-TM (8 TM · 200 Soal · @25)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'svg'}
            aria-pressed={tab === 'svg'}
            className="qr-filter-btn"
            onClick={() => setActiveTab('svg')}
          >
            <i className="fa-solid fa-diagram-project" aria-hidden="true" /> 9 Diagram SVG PPT
          </button>
        </div>

        {/* ── TAB 1: Paket UAS (100 Belajar + 50 Sulit) & Bacaan Mengingat ── */}
        {tab === 'uas' && (
          <>
            <section aria-label="Paket UAS IKM Prodi Gizi Klinik">
              <div className="anfis-mode-grid">
                {/* Kartu 50 Soal Ujian Paling Sulit */}
                <article className="anfis-mode-card anfis-mode-card--3d">
                  <div>
                    <div className="anfis-mode-top">
                      <span className="anfis-mode-ico" aria-hidden="true">
                        <i className="fa-solid fa-fire-flame-curved" />
                      </span>
                      <span
                        className="anfis-mode-tag"
                        style={{
                          background: '#0f172a',
                          color: '#facc15',
                          border: '1px solid #eab308',
                          fontWeight: 700,
                        }}
                      >
                        UJIAN PALING SULIT · 50 SOAL (C4–C5)
                      </span>
                    </div>
                    <h2 className="anfis-mode-title">50 Soal Ujian Paling Sulit IKM</h2>
                    <p className="anfis-mode-desc">
                      Simulasi ujian HOTS lintas 8 TM: vignette klinis-komunitas, hitung Food-Specific AR &amp; CFR, 4 kriteria KLB, diagnosis 3 domain PAGT, Kwashiorkor vs Marasmus, dan regulasi Permenkes/UU.
                    </p>
                    <ul className="anfis-mode-list">
                      <li>
                        <i className="fa-solid fa-stopwatch" aria-hidden="true" style={{ color: '#eab308' }} />
                        <span>Timer ujian 60 menit · Kunci A–E seimbang ketat (10× tiap opsi)</span>
                      </li>
                      <li>
                        <i className="fa-solid fa-list-check" aria-hidden="true" style={{ color: 'var(--accent-text)' }} />
                        <span>Pembahasan unik per soal + analisis tiap opsi A–E &amp; Diagram SVG PPT</span>
                      </li>
                    </ul>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="qz-btn qz-btn-primary"
                      style={{ flex: 1 }}
                      onClick={() => setActiveUasQuiz({ initialType: 'sulit50', initialTab: 'mulai' })}
                    >
                      Mulai 50 Ujian Sulit →
                    </button>
                    <button
                      type="button"
                      className="qz-row-link"
                      onClick={() => setActiveUasQuiz({ initialType: 'sulit50', initialTab: 'ranking' })}
                    >
                      <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                    </button>
                    <button
                      type="button"
                      className="qz-row-link"
                      onClick={() =>
                        setPrintPack({
                          key: 'print_ikm_sulit50_hub',
                          title: 'Ujian Paling Sulit UAS IKM (50 Soal HOTS C4–C5)',
                          subtitle: '50 soal studi kasus sulit lintas 8 TM IKM Prodi Gizi Klinik.',
                          questions: sulit50Norm,
                        })
                      }
                    >
                      <i className="fa-solid fa-print" aria-hidden="true" /> PDF
                    </button>
                  </div>
                </article>

                {/* Kartu 100 Soal Latihan Belajar */}
                <article className="anfis-mode-card anfis-mode-card--fast">
                  <div>
                    <div className="anfis-mode-top">
                      <span className="anfis-mode-ico" aria-hidden="true">
                        <i className="fa-solid fa-book-open-reader" />
                      </span>
                      <span className="anfis-mode-tag">
                        LATIHAN BELAJAR · 100 SOAL (TM 1–8)
                      </span>
                    </div>
                    <h2 className="anfis-mode-title">100 Soal Latihan Belajar UAS IKM</h2>
                    <p className="anfis-mode-desc">
                      100 soal latihan belajar baru (seluruhnya berbeda dari 200 soal Per-TM) untuk memantapkan konsep seluruh 8 TM sebelum simulasi ujian sulit.
                    </p>
                    <ul className="anfis-mode-list">
                      <li>
                        <i className="fa-solid fa-repeat" aria-hidden="true" style={{ color: 'var(--accent-text)' }} />
                        <span>Mode Belajar (ulang otomatis 2× soal salah) atau Mode Ujian 100 menit</span>
                      </li>
                      <li>
                        <i className="fa-solid fa-highlighter" aria-hidden="true" style={{ color: '#eab308' }} />
                        <span>Kunci A–E merata (20× tiap opsi) + alasan khusus setiap pilihan A–E</span>
                      </li>
                    </ul>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="qz-btn qz-btn-secondary"
                      style={{ flex: 1 }}
                      onClick={() => setActiveUasQuiz({ initialType: 'belajar100', initialTab: 'mulai' })}
                    >
                      Mulai 100 Latihan Belajar →
                    </button>
                    <button
                      type="button"
                      className="qz-row-link"
                      onClick={() => setActiveUasQuiz({ initialType: 'belajar100', initialTab: 'ranking' })}
                    >
                      <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                    </button>
                    <button
                      type="button"
                      className="qz-row-link"
                      onClick={() =>
                        setPrintPack({
                          key: 'print_ikm_belajar100_hub',
                          title: 'Latihan Belajar UAS IKM (100 Soal · TM 1–8)',
                          subtitle: '100 soal latihan belajar UAS Semester 1 Prodi Gizi Klinik (TM 1–8).',
                          questions: belajar100Norm,
                        })
                      }
                    >
                      <i className="fa-solid fa-print" aria-hidden="true" /> PDF
                    </button>
                  </div>
                </article>
              </div>
            </section>

            {/* Panel Bacaan Mengingat Sebelum Ujian (Quick Recall 8 TM) */}
            <section className="anfis-scope-card" aria-label="Bacaan mengingat sebelum ujian IKM">
              <QuickRecallPanel
                data={IKM_QUICK_RECALL}
                onStartUas35={() => setActiveUasQuiz({ initialType: 'sulit50', initialTab: 'mulai' })}
                onPrintUas35={() =>
                  setPrintPack({
                    key: 'print_ikm_sulit50_recall',
                    title: 'Ujian Paling Sulit UAS IKM (50 Soal HOTS C4–C5)',
                    subtitle: '50 soal studi kasus HOTS C4–C5 lintas 8 TM IKM Prodi Gizi Klinik.',
                    questions: sulit50Norm,
                  })
                }
                uas35Label="Mulai 50 Soal Ujian Sulit"
                printLabel="Print 50 Ujian Sulit"
              />
            </section>
          </>
        )}

        {/* ── TAB 2: Latihan Per-TM (8 TM × 25 Soal = 200 Soal) ── */}
        {tab === 'pertm' && (
          <section className="anfis-scope-card" aria-label="Daftar latihan per pertemuan TM 1 hingga TM 8">
            <div className="uas-sec-head" style={{ marginBottom: 16 }}>
              <div>
                <span className="uas-hero-kicker">
                  <i className="fa-solid fa-layer-group" aria-hidden="true" /> Bank Soal Per-TM · 8 Pertemuan
                </span>
                <h2 className="uas-sec-title">Latihan Per-TM IKM ({IKM_PER_TM_TOTAL} Soal · @25 Soal)</h2>
                <p className="uas-sec-sub">
                  Pilih TM yang ingin dilatih. Setiap TM berisi 25 soal baru dengan kunci A–E seimbang (5× A, 5× B, 5× C, 5× D, 5× E), pembahasan unik, dan analisis setiap pilihan jawaban.
                </p>
              </div>
              <Link to={materiPath('ikm')} className="qz-row-link">
                <i className="fa-solid fa-book-open" aria-hidden="true" /> Buka Semua Bab Materi
              </Link>
            </div>

            <div className="anfis-mode-grid">
              {IKM_AVAILABLE_TM.map((tmNum) => {
                const meta = IKM_TM_META[tmNum];
                const tmList = soalPerTm[tmNum] || [];
                return (
                  <article key={tmNum} className="anfis-mode-card anfis-mode-card--fast">
                    <div>
                      <div className="anfis-mode-top">
                        <span className="anfis-mode-ico" aria-hidden="true">
                          <strong style={{ fontSize: 13 }}>TM {tmNum}</strong>
                        </span>
                        <span className="anfis-mode-tag">
                          {tmList.length} Soal · {meta.lecturer.split(',')[0]}
                        </span>
                      </div>
                      <h3 className="anfis-mode-title" style={{ fontSize: '1.05rem' }}>
                        {meta.title}
                      </h3>
                      <p className="anfis-mode-desc">{meta.desc}</p>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="qz-btn qz-btn-primary"
                        style={{ flex: 1, minHeight: 40 }}
                        onClick={() => setSelectedTm(tmNum)}
                      >
                        Mulai {tmList.length} Soal TM {tmNum} →
                      </button>
                      <button
                        type="button"
                        className="qz-row-link"
                        onClick={() => navigate(babPath('ikm', 'materi', meta.babId))}
                      >
                        <i className="fa-solid fa-book-open" aria-hidden="true" /> Materi
                      </button>
                      <button
                        type="button"
                        className="qz-row-link"
                        onClick={() =>
                          setPrintPack({
                            key: `print_ikm_tm${tmNum}_card`,
                            title: `IKM TM ${tmNum} — ${meta.shortTitle} (${tmList.length} Soal)`,
                            subtitle: `${meta.title} · Dosen: ${meta.lecturer}`,
                            questions: tmList.map(normalizeQ),
                          })
                        }
                      >
                        <i className="fa-solid fa-print" aria-hidden="true" /> PDF
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* ── TAB 3: Pratinjau 9 Diagram SVG PPT ── */}
        {tab === 'svg' && (
          <section className="anfis-scope-card" aria-label="Pratinjau 9 Diagram SVG PPT IKM">
            <div className="uas-sec-head" style={{ marginBottom: 14 }}>
              <div>
                <span className="uas-hero-kicker">
                  <i className="fa-solid fa-diagram-project" aria-hidden="true" /> Visual Ringkasan 5 PPT Kuliah
                </span>
                <h2 className="uas-sec-title">Pratinjau 9 Diagram SVG Interaktif IKM</h2>
                <p className="uas-sec-sub">
                  Klik setiap judul diagram di bawah untuk meninjau rangkuman visual PPT (6M–POACE, 5 Meja Posyandu/ILP, Basic Six Puskesmas, PAGT–Makanan RS, Pemberdayaan, Sistem Rujukan, AR–CFR–KLB, 1000 HPK, hingga H.L. Blum–GERMAS).
                </p>
              </div>
              <Link to={materiPath('ikm')} className="qz-btn qz-btn-primary" style={{ textDecoration: 'none' }}>
                <i className="fa-solid fa-book-open" aria-hidden="true" /> Baca 8 Bab Materi Lengkap
              </Link>
            </div>

            <div className="qr-filter-bar" role="group" aria-label="Pilih diagram SVG IKM" style={{ marginBottom: 14 }}>
              {IKM_DIAGRAM_META.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className="qr-filter-btn"
                  aria-pressed={activePreviewDiagram.id === d.id}
                  onClick={() => setPreviewDiagramId(d.id)}
                >
                  {d.title}
                </button>
              ))}
            </div>

            <IkmVisual
              diagramId={activePreviewDiagram.id}
              part={activePreviewDiagram.defaultPart}
              label={activePreviewDiagram.label}
              isRevealed={true}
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
      </div>
    </QuizShell>
  );
}
