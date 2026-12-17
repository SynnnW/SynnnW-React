// src/pages/quiziz/QuizIlmuKomunikasi.jsx — route: /quiziz/gizi-klinik/ilmu-komunikasi
// Hub Ilmu Komunikasi (Prodi Gizi Klinik):
//   - 70 Soal Belajar rinci dari seluruh 6 PPT kuliah (131 slide)
//   - 30 Soal Latihan HOTS (C4–C5) 100% terpisah dari bank belajar (5 soal × 6 PPT)
//   - Ringkasan materi terstruktur & penampil PDF asli dari 6 PPT perkuliahan
//   - Menggunakan kode akses khusus Prodi Gizi Klinik yang sama (200408)
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import QuizEngine from '../../components/quiz/QuizEngine';
import PrintStudioModal from '../../components/quiz/PrintStudioModal';
import CollapsibleDesc from '../../components/quiz/CollapsibleDesc';
import { AiDisclaimer } from '../../components/quiz/AiDisclaimer';
import {
  ILKOM_BELAJAR_70,
  ILKOM_DECKS,
  ILKOM_LATIHAN_30,
  ILKOM_STATS,
} from '../../data/quiziz/ilmuKomunikasi';
import { PATHS } from '../../data/quiziz/routes';
import {
  isValidAnfisCode,
  readAnfisUnlocked,
  writeAnfisUnlocked,
} from '../../lib/anfisAccess';
import '../../styles/quizGlass.css';
import '../../styles/quizUas.css';

const normalizeQ = (q, i) => ({
  ...q,
  id: q.id ?? i + 1,
  text: q.text ?? q.question,
  correct: q.correct ?? q.correctIndex,
  materiTag: q.topic || 'Ilmu Komunikasi',
  materiSub: `${q.slideRef || '6 PPT'} · ${q.bloom || 'HOTS'} · Prodi Gizi Klinik`,
});

export default function QuizIlmuKomunikasi() {
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') || 'soal'; // 'soal' | 'ppt'

  const [unlocked, setUnlocked] = useState(() => readAnfisUnlocked());
  const [codeInput, setCodeInput] = useState('');
  const [codeError, setCodeError] = useState('');

  const [activeQuiz, setActiveQuiz] = useState(null); // { initialType: 'belajar70' | 'latihan30', initialTab: 'mulai' | 'ranking' }
  const [printPack, setPrintPack] = useState(null);
  const [selectedDeckId, setSelectedDeckId] = useState(ILKOM_DECKS[0].id);
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  const belajar70Norm = useMemo(() => ILKOM_BELAJAR_70.map(normalizeQ), []);
  const latihan30Norm = useMemo(() => ILKOM_LATIHAN_30.map(normalizeQ), []);

  const activeDeck = useMemo(
    () => ILKOM_DECKS.find((d) => d.id === selectedDeckId) || ILKOM_DECKS[0],
    [selectedDeckId]
  );

  const setActiveTab = (nextTab) => {
    setParams(nextTab === 'soal' ? {} : { tab: nextTab }, { replace: true });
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
            <section className="anfis-gate-card" aria-labelledby="ilkom-gate-heading">
              <span className="uas-hero-kicker">
                <i className="fa-solid fa-lock" aria-hidden="true" /> Prodi Gizi Klinik · Ilmu Komunikasi
              </span>
              <h1 id="ilkom-gate-heading" className="anfis-gate-title">
                Masukkan Kode Akses Prodi Gizi Klinik
              </h1>
              <p className="uas-hero-lead" style={{ marginBottom: 16 }}>
                Gunakan 6 digit kode akses yang sama dengan Sosioantropologi, IKM, Ilmu Gizi &amp; ANFIS untuk membuka{' '}
                <strong>70 soal belajar rinci</strong>, <strong>30 soal latihan HOTS</strong>, serta ringkasan 6 PPT Ilmu Komunikasi.
              </p>
              <form className="anfis-gate-form" onSubmit={handleUnlockSubmit} noValidate>
                <label htmlFor="ilkom-access-input" className="sr-only">
                  Kode akses 6 digit
                </label>
                <input
                  id="ilkom-access-input"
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
                  <i className="fa-solid fa-unlock-keyhole" aria-hidden="true" /> Buka Bank Soal Ilmu Komunikasi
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

  /* ── 2) Mode QuizEngine (70 Soal Belajar & 30 Soal Latihan HOTS) ── */
  if (activeQuiz) {
    return (
      <div className="qz-app qz-engine-host">
        <div className="qz-engine-toolbar">
          <button
            type="button"
            className="qz-btn qz-btn-ghost qz-btn-sm"
            onClick={() => setActiveQuiz(null)}
          >
            ← Kembali ke Hub Ilmu Komunikasi
          </button>
          <button
            type="button"
            className="qz-btn qz-btn-glass qz-btn-sm"
            onClick={() => {
              setActiveQuiz(null);
              setActiveTab('ppt');
            }}
          >
            <i className="fa-solid fa-file-powerpoint" aria-hidden="true" /> Ringkasan 6 PPT ({ILKOM_STATS.totalSlides} Slide)
          </button>
          <button
            type="button"
            className="qz-btn qz-btn-glass qz-btn-sm"
            onClick={() =>
              setPrintPack({
                key: 'print_ilkom_belajar70',
                title: '70 Soal Belajar Ilmu Komunikasi (6 Materi PPT)',
                subtitle:
                  '70 soal belajar terperinci Prodi Gizi Klinik mencakup Komunikasi Massa, Psikologi Komunikasi, Berpikir Kritis & Problem Solving, Personal Branding, Strategi Belajar Efektif, dan Komunikasi Organisasi.',
                questions: belajar70Norm,
              })
            }
          >
            <i className="fa-solid fa-print" aria-hidden="true" /> Print 70 Belajar
          </button>
          <button
            type="button"
            className="qz-btn qz-btn-glass qz-btn-sm"
            onClick={() =>
              setPrintPack({
                key: 'print_ilkom_latihan30',
                title: '30 Soal Latihan HOTS Ilmu Komunikasi (C4–C5)',
                subtitle:
                  '30 soal latihan kasus klinik-komunitas yang 100% terpisah dari 70 soal belajar (5 soal × 6 PPT) dengan kunci A–E seimbang dan pembahasan lengkap.',
                questions: latihan30Norm,
              })
            }
          >
            <i className="fa-solid fa-print" aria-hidden="true" /> Print 30 Latihan
          </button>
        </div>

        <AiDisclaimer />

        <QuizEngine
          key={`ilkom_${activeQuiz.initialType}_${activeQuiz.initialTab}`}
          subjects={[
            {
              key: 'ilkom_gizi',
              icon: '💬',
              name: 'Ilmu Komunikasi · Prodi Gizi Klinik',
              abbr: 'ILKOMGIZI',
              available: true,
              color: 'var(--accent-text)',
              gradient: 'var(--accent)',
              desc: '70 Soal Belajar rinci dari seluruh 6 PPT kuliah + 30 Soal Latihan HOTS (C4–C5) dengan campuran opsi singkat dan analitis seimbang serta analisis tiap opsi.',
            },
          ]}
          quizTypes={[
            {
              key: 'belajar70',
              icon: '📖',
              label: '70 Soal Belajar Ilmu Komunikasi (6 PPT)',
              soalCount: belajar70Norm.length,
              hardModeMinutes: 75,
              desc: '70 soal rinci mencakup seluruh slide, tabel, tokoh, dan contoh dari 6 PPT kuliah, kunci A–E seimbang 14× tiap huruf, campuran opsi singkat dan panjang seimbang.',
              typeClass: 'qz-type-learn',
              badgeBg: 'color-mix(in srgb, var(--accent) 12%, transparent)',
              badgeBorder: 'color-mix(in srgb, var(--accent) 40%, transparent)',
              badgeColor: 'var(--accent-text)',
              badgeLabel: 'BELAJAR · 70 SOAL (6 PPT)',
            },
            {
              key: 'latihan30',
              icon: '🔥',
              label: '30 Soal Latihan HOTS (C4–C5)',
              soalCount: latihan30Norm.length,
              hardModeMinutes: 40,
              desc: '30 soal latihan kasus terpisah (0% duplikasi dari bank belajar), 5 soal per PPT, kunci A–E seimbang 6× tiap huruf dengan pembahasan mendalam.',
              typeClass: 'qz-type-practice',
              badgeBg: 'color-mix(in srgb, var(--warn) 14%, transparent)',
              badgeBorder: 'color-mix(in srgb, var(--warn) 44%, transparent)',
              badgeColor: 'var(--warn)',
              badgeLabel: 'LATIHAN · 30 SOAL HOTS',
            },
          ]}
          storagePrefix="qz_ilkom_gizi"
          questionGetter={(_subjKey, typeKey) =>
            typeKey === 'latihan30' ? latihan30Norm : belajar70Norm
          }
          leaderboardKeyFor={(_subjKey, typeKey) =>
            typeKey === 'latihan30' ? 'lb_ilkom_gizi_latihan30' : 'lb_ilkom_gizi_belajar70'
          }
          initialSubject="ilkom_gizi"
          initialType={activeQuiz.initialType}
          initialTab={activeQuiz.initialTab}
          onExit={() => setActiveQuiz(null)}
          allowUnlockedAccess={true}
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

  /* ── 3) Hub Utama Ilmu Komunikasi (70 Belajar + 30 Latihan + Ringkasan 6 PPT) ── */
  return (
    <QuizShell maxWidth={1260}>
      <div className="anfis-page">
        {/* Hero */}
        <section className="uas-hero-card">
          <div>
            <span className="uas-hero-kicker">
              <i className="fa-solid fa-comments" aria-hidden="true" /> Prodi Gizi Klinik · 6 Materi PPT · {ILKOM_STATS.totalQuestions} Soal
            </span>
            <h1 className="uas-hero-title">Ilmu Komunikasi</h1>
            <CollapsibleDesc label="Lihat rincian paket soal & 6 materi PPT" closeLabel="Tutup rincian">
              <p className="uas-hero-lead" style={{ margin: 0 }}>
                Bank soal terpadu <strong>Ilmu Komunikasi (Prodi Gizi Klinik)</strong> yang memuat{' '}
                <strong>70 Soal Belajar</strong> merinci seluruh isi <strong>6 dek PPT ({ILKOM_STATS.totalSlides} slide)</strong> ditambah{' '}
                <strong>30 Soal Latihan HOTS (C4–C5)</strong> terpisah tanpa duplikasi — mencakup Komunikasi Massa,
                Dasar Psikologi &amp; Perilaku Komunikasi, Berpikir Kritis &amp; Problem Solving, Personal Branding,
                Strategi Belajar Efektif &amp; Lifelong Learning, serta Peran Komunikasi Organisasi, Kepemimpinan &amp; Manajemen Konflik.
                Pola opsi disusun memadukan soal berjawaban singkat dan analitis panjang dengan panjang opsi A–E seimbang serta analisis lengkap setiap pilihan.
              </p>
            </CollapsibleDesc>
          </div>
          <div className="uas-hero-actions">
            <button
              type="button"
              className="qz-btn qz-btn-primary"
              onClick={() => setActiveQuiz({ initialType: 'belajar70', initialTab: 'mulai' })}
            >
              <i className="fa-solid fa-book-open-reader" aria-hidden="true" /> Mulai 70 Belajar
            </button>
            <button
              type="button"
              className="qz-btn qz-btn-secondary"
              onClick={() => setActiveQuiz({ initialType: 'latihan30', initialTab: 'mulai' })}
            >
              <i className="fa-solid fa-fire" aria-hidden="true" /> Mulai 30 Latihan
            </button>
            <Link to={PATHS.giziKlinik} className="qz-row-link">
              ← Hub Prodi Gizi Klinik
            </Link>
          </div>
        </section>

        {/* Tab Navigasi Utama */}
        <div
          role="tablist"
          aria-label="Navigasi Ilmu Komunikasi"
          style={{
            display: 'flex',
            gap: 10,
            flexWrap: 'wrap',
            marginBottom: 4,
          }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'soal'}
            className={`qz-btn ${tab === 'soal' ? 'qz-btn-primary' : 'qz-btn-secondary'}`}
            onClick={() => setActiveTab('soal')}
          >
            <i className="fa-solid fa-clipboard-question" aria-hidden="true" /> Paket Soal (70 Belajar &amp; 30 Latihan)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'ppt'}
            className={`qz-btn ${tab === 'ppt' ? 'qz-btn-primary' : 'qz-btn-secondary'}`}
            onClick={() => setActiveTab('ppt')}
          >
            <i className="fa-solid fa-file-powerpoint" aria-hidden="true" /> Materi &amp; Slide 6 PPT ({ILKOM_STATS.totalSlides} Slide)
          </button>
        </div>

        {/* ── TAB 1: PAKET SOAL (70 BELAJAR + 30 LATIHAN) ── */}
        {tab === 'soal' && (
          <>
            <section className="anfis-mode-grid" aria-label="Pilihan paket soal Ilmu Komunikasi">
              {/* Kartu 1: 70 Soal Belajar */}
              <article className="anfis-mode-card anfis-mode-card--3d">
                <div>
                  <div className="anfis-mode-top">
                    <span className="anfis-mode-ico" aria-hidden="true">
                      <i className="fa-solid fa-book-open-reader" />
                    </span>
                    <span className="anfis-mode-tag">70 SOAL · RINCI 6 PPT</span>
                  </div>
                  <h2 className="anfis-mode-title">70 Soal Belajar Ilmu Komunikasi</h2>
                  <p className="anfis-mode-desc">
                    Mencakup seluruh rincian 6 PPT kuliah (11–12 soal per PPT) mulai dari definisi tokoh, tabel perbandingan,
                    teori psikologi perilaku, tahapan berpikir kritis, personal branding, gaya belajar &amp; andragogi, hingga komunikasi organisasi.
                  </p>
                  <ul className="anfis-mode-list">
                    <li>
                      <i className="fa-solid fa-scale-balanced" aria-hidden="true" style={{ color: 'var(--accent-text)' }} />
                      <span>Kunci A–E seimbang 14/14/14/14/14 &amp; campuran opsi singkat–panjang setara</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-list-check" aria-hidden="true" style={{ color: 'var(--accent-text)' }} />
                      <span>Pembahasan alasan benar &amp; salah pada seluruh 5 pilihan per soal</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-layer-group" aria-hidden="true" style={{ color: 'var(--accent-text)' }} />
                      <span>Tag referensi PPT &amp; nomor slide di setiap butir untuk belajar terarah</span>
                    </li>
                  </ul>
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
                  <button
                    type="button"
                    className="qz-btn qz-btn-primary"
                    style={{ flex: '1 1 180px' }}
                    onClick={() => setActiveQuiz({ initialType: 'belajar70', initialTab: 'mulai' })}
                  >
                    <i className="fa-solid fa-play" aria-hidden="true" /> Mulai 70 Soal Belajar
                  </button>
                  <button
                    type="button"
                    className="qz-btn qz-btn-secondary"
                    onClick={() => setActiveQuiz({ initialType: 'belajar70', initialTab: 'ranking' })}
                  >
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                  <button
                    type="button"
                    className="qz-btn qz-btn-secondary"
                    onClick={() =>
                      setPrintPack({
                        key: 'print_ilkom_belajar70',
                        title: '70 Soal Belajar Ilmu Komunikasi (6 Materi PPT)',
                        subtitle:
                          '70 soal belajar terperinci 6 PPT Ilmu Komunikasi Prodi Gizi Klinik dengan kunci A–E seimbang & analisis tiap pilihan.',
                        questions: belajar70Norm,
                      })
                    }
                  >
                    <i className="fa-solid fa-print" aria-hidden="true" /> PDF
                  </button>
                </div>
              </article>

              {/* Kartu 2: 30 Soal Latihan HOTS */}
              <article className="anfis-mode-card anfis-mode-card--fast">
                <div>
                  <div className="anfis-mode-top">
                    <span className="anfis-mode-ico" aria-hidden="true">
                      <i className="fa-solid fa-fire-flame-curved" />
                    </span>
                    <span
                      className="anfis-mode-tag"
                      style={{
                        background: 'color-mix(in srgb, var(--warn) 14%, transparent)',
                        color: 'var(--warn)',
                        borderColor: 'color-mix(in srgb, var(--warn) 42%, transparent)',
                      }}
                    >
                      30 SOAL · LATIHAN HOTS C4–C5
                    </span>
                  </div>
                  <h2 className="anfis-mode-title">30 Soal Latihan / Simulasi Ujian</h2>
                  <p className="anfis-mode-desc">
                    30 soal latihan kasus aplikasi gizi klinik &amp; masyarakat yang 100% terpisah dari bank 70 belajar
                    (5 soal × 6 PPT): menguji daya analisis hambatan media, teori perilaku, problem solving, kredibilitas, manajemen waktu, dan konflik tim.
                  </p>
                  <ul className="anfis-mode-list">
                    <li>
                      <i className="fa-solid fa-shield-halved" aria-hidden="true" style={{ color: 'var(--warn)' }} />
                      <span>0% duplikasi dengan 70 soal belajar · kunci A–E merata 6/6/6/6/6</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-brain" aria-hidden="true" style={{ color: 'var(--warn)' }} />
                      <span>Kasus nyata puskesmas, posyandu, konseling klinik, dan instalasi gizi</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-stopwatch" aria-hidden="true" style={{ color: 'var(--warn)' }} />
                      <span>Tersedia mode latihan santai maupun timer ujian 40 menit</span>
                    </li>
                  </ul>
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
                  <button
                    type="button"
                    className="qz-btn qz-btn-primary"
                    style={{ flex: '1 1 180px' }}
                    onClick={() => setActiveQuiz({ initialType: 'latihan30', initialTab: 'mulai' })}
                  >
                    <i className="fa-solid fa-bolt" aria-hidden="true" /> Mulai 30 Soal Latihan
                  </button>
                  <button
                    type="button"
                    className="qz-btn qz-btn-secondary"
                    onClick={() => setActiveQuiz({ initialType: 'latihan30', initialTab: 'ranking' })}
                  >
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                  <button
                    type="button"
                    className="qz-btn qz-btn-secondary"
                    onClick={() =>
                      setPrintPack({
                        key: 'print_ilkom_latihan30',
                        title: '30 Soal Latihan HOTS Ilmu Komunikasi (C4–C5)',
                        subtitle:
                          '30 soal latihan simulasi ujian Prodi Gizi Klinik (5 soal × 6 PPT) dengan kunci seimbang dan pembahasan lengkap.',
                        questions: latihan30Norm,
                      })
                    }
                  >
                    <i className="fa-solid fa-print" aria-hidden="true" /> PDF
                  </button>
                </div>
              </article>
            </section>

            {/* Ringkasan Peta 6 Materi PPT */}
            <section className="uas-section" style={{ marginTop: 8 }}>
              <header className="uas-section-head">
                <div>
                  <span className="uas-section-eyebrow">CAKUPAN 6 PPT PERKULIAHAN</span>
                  <h2 className="uas-section-title">Distribusi Materi pada 70 Belajar + 30 Latihan</h2>
                </div>
                <span className="uas-section-meta">
                  {ILKOM_STATS.totalDecks} PPT · {ILKOM_STATS.totalSlides} Slide · {ILKOM_STATS.totalQuestions} Soal
                </span>
              </header>

              <div className="uas-subject-grid">
                {ILKOM_DECKS.map((deck) => (
                  <article key={deck.id} className="uas-subject-card">
                    <div className="uas-subject-head">
                      <span className="uas-subject-pill">{deck.code}</span>
                      <span className="uas-subject-count">
                        {deck.belajarCount} Belajar · {deck.latihanCount} Latihan
                      </span>
                    </div>
                    <h3 className="uas-subject-title">{deck.title}</h3>
                    <p style={{ margin: '0 0 8px', fontSize: 12, color: 'var(--accent-text)', fontWeight: 600 }}>
                      <i className="fa-solid fa-user-tie" aria-hidden="true" /> {deck.lecturer} · {deck.slideCount} Slide
                    </p>
                    <p className="uas-subject-desc">{deck.summary}</p>
                    <div style={{ marginTop: 12 }}>
                      <button
                        type="button"
                        className="qz-btn qz-btn-secondary qz-btn-sm"
                        onClick={() => {
                          setSelectedDeckId(deck.id);
                          setShowPdfPreview(false);
                          setActiveTab('ppt');
                        }}
                      >
                        <i className="fa-solid fa-book-open" aria-hidden="true" /> Baca Ringkasan &amp; Slide
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        {/* ── TAB 2: MATERI & SLIDE 6 PPT ── */}
        {tab === 'ppt' && (
          <section className="uas-section" aria-label="Ringkasan dan PDF 6 PPT Ilmu Komunikasi">
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
              {ILKOM_DECKS.map((deck) => {
                const isActive = deck.id === activeDeck.id;
                return (
                  <button
                    key={deck.id}
                    type="button"
                    className={`qz-btn qz-btn-sm ${isActive ? 'qz-btn-primary' : 'qz-btn-secondary'}`}
                    onClick={() => {
                      setSelectedDeckId(deck.id);
                      setShowPdfPreview(false);
                    }}
                  >
                    {deck.code}: {deck.shortTitle} ({deck.slideCount})
                  </button>
                );
              })}
            </div>

            <article className="uas-subject-card" style={{ padding: 20 }}>
              <div className="uas-subject-head" style={{ marginBottom: 8 }}>
                <span className="uas-subject-pill">{activeDeck.code} · {activeDeck.slideCount} SLIDE</span>
                <span className="uas-subject-count">
                  {activeDeck.belajarCount} Soal Belajar + {activeDeck.latihanCount} Soal Latihan
                </span>
              </div>
              <h2 className="uas-subject-title" style={{ fontSize: 22, marginBottom: 6 }}>
                {activeDeck.title}
              </h2>
              <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--accent-text)', fontWeight: 600 }}>
                <i className="fa-solid fa-chalkboard-user" aria-hidden="true" /> Pengampu: {activeDeck.lecturer}
              </p>
              <p className="uas-subject-desc" style={{ marginBottom: 14 }}>
                {activeDeck.summary}
              </p>

              <h3 style={{ fontSize: 14, fontWeight: 700, margin: '0 0 10px', color: 'var(--text-primary)' }}>
                Poin Rinci Materi Slide ({activeDeck.code})
              </h3>
              <ul className="anfis-mode-list" style={{ marginBottom: 16 }}>
                {activeDeck.highlights.map((item, idx) => (
                  <li key={idx}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" style={{ color: 'var(--accent-text)' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                <button
                  type="button"
                  className="qz-btn qz-btn-primary qz-btn-sm"
                  onClick={() => setShowPdfPreview((v) => !v)}
                >
                  <i className={`fa-solid ${showPdfPreview ? 'fa-eye-slash' : 'fa-file-pdf'}`} aria-hidden="true" />{' '}
                  {showPdfPreview ? 'Tutup Penampil PDF Slide' : 'Buka Penampil PDF Slide Asli'}
                </button>
                <a
                  href={activeDeck.pdfUrl}
                  download
                  className="qz-btn qz-btn-secondary qz-btn-sm"
                >
                  <i className="fa-solid fa-download" aria-hidden="true" /> Unduh PDF {activeDeck.code}
                </a>
                <button
                  type="button"
                  className="qz-btn qz-btn-secondary qz-btn-sm"
                  onClick={() => setActiveQuiz({ initialType: 'belajar70', initialTab: 'mulai' })}
                >
                  <i className="fa-solid fa-play" aria-hidden="true" /> Latih Soal di Mode Belajar
                </button>
              </div>

              {showPdfPreview && (
                <div style={{ marginTop: 16 }}>
                  <iframe
                    title={`Slide PDF ${activeDeck.title}`}
                    src={activeDeck.pdfUrl}
                    style={{
                      width: '100%',
                      height: 540,
                      borderRadius: 12,
                      border: '1px solid var(--border-subtle)',
                      background: '#ffffff',
                    }}
                  />
                </div>
              )}
            </article>
          </section>
        )}

        <AiDisclaimer />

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
