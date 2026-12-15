// src/pages/quiziz/QuizSosioantropologi.jsx — route: /quiziz/gizi-klinik/sosioantropologi
// Hub Sosioantropologi Gizi (Prodi Gizi Klinik):
//   - Tanpa pembagian Per-TM: langsung 100 Soal Belajar + 50 Soal Latihan Sulit HOTS (C4–C5)
//   - Galeri lengkap 92 gambar slide PPT dari 5 PDF kuliah (dengan zoom lightbox & navigasi antar-slide)
//   - Menggunakan kode akses khusus Prodi Gizi Klinik yang sama (200408)
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import QuizEngine from '../../components/quiz/QuizEngine';
import SosioSlideVisual from '../../components/quiz/SosioSlideVisual';
import VisualZoomModal from '../../components/quiz/VisualZoomModal';
import PrintStudioModal from '../../components/quiz/PrintStudioModal';
import CollapsibleDesc from '../../components/quiz/CollapsibleDesc';
import { AiDisclaimer } from '../../components/quiz/AiDisclaimer';
import {
  SOSIO_BELAJAR_100,
  SOSIO_DECKS,
  SOSIO_LATIHAN_50,
  SOSIO_STATS,
} from '../../data/quiziz/sosioantropologi';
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
  materiTag: q.topic || 'Sosioantropologi Gizi',
  materiSub: `${q.bloom || 'HOTS'} · Prodi Gizi Klinik`,
});

export default function QuizSosioantropologi() {
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') || 'soal'; // 'soal' | 'ppt'

  const [unlocked, setUnlocked] = useState(() => readAnfisUnlocked());
  const [codeInput, setCodeInput] = useState('');
  const [codeError, setCodeError] = useState('');

  const [activeQuiz, setActiveQuiz] = useState(null); // { initialType: 'belajar100' | 'latihan50', initialTab: 'mulai' | 'ranking' }
  const [printPack, setPrintPack] = useState(null);
  const [selectedDeckId, setSelectedDeckId] = useState(SOSIO_DECKS[0].id);
  const [lightboxState, setLightboxState] = useState(null); // { deckId, slideIdx }

  const belajar100Norm = useMemo(() => SOSIO_BELAJAR_100.map(normalizeQ), []);
  const latihan50Norm = useMemo(() => SOSIO_LATIHAN_50.map(normalizeQ), []);

  const activeDeck = useMemo(
    () => SOSIO_DECKS.find((d) => d.id === selectedDeckId) || SOSIO_DECKS[0],
    [selectedDeckId]
  );

  const lightboxDeck = useMemo(
    () => (lightboxState ? SOSIO_DECKS.find((d) => d.id === lightboxState.deckId) : null),
    [lightboxState]
  );
  const lightboxSlide = lightboxDeck && lightboxState ? lightboxDeck.slides[lightboxState.slideIdx] : null;

  useEffect(() => {
    if (!lightboxState || !lightboxDeck) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') {
        setLightboxState((prev) =>
          prev && prev.slideIdx < lightboxDeck.slides.length - 1
            ? { ...prev, slideIdx: prev.slideIdx + 1 }
            : prev
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxState((prev) =>
          prev && prev.slideIdx > 0 ? { ...prev, slideIdx: prev.slideIdx - 1 } : prev
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxState, lightboxDeck]);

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
            <section className="anfis-gate-card" aria-labelledby="sosio-gate-heading">
              <span className="uas-hero-kicker">
                <i className="fa-solid fa-lock" aria-hidden="true" /> Prodi Gizi Klinik · Sosioantropologi Gizi
              </span>
              <h1 id="sosio-gate-heading" className="anfis-gate-title">
                Masukkan Kode Akses Prodi Gizi Klinik
              </h1>
              <p className="uas-hero-lead" style={{ marginBottom: 16 }}>
                Gunakan 6 digit kode akses yang sama dengan IKM, Ilmu Gizi &amp; ANFIS untuk membuka 100 soal belajar, 50 soal latihan sulit HOTS, serta galeri 92 slide PPT Sosioantropologi Gizi.
              </p>
              <form className="anfis-gate-form" onSubmit={handleUnlockSubmit} noValidate>
                <label htmlFor="sosio-access-input" className="sr-only">
                  Kode akses 6 digit
                </label>
                <input
                  id="sosio-access-input"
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
                  <i className="fa-solid fa-unlock-keyhole" aria-hidden="true" /> Buka Bank Soal Sosioantropologi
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

  /* ── 2) Mode QuizEngine (100 Soal Belajar & 50 Soal Latihan HOTS) ── */
  if (activeQuiz) {
    return (
      <div className="qz-app qz-engine-host">
        <div className="qz-engine-toolbar">
          <button
            type="button"
            className="qz-btn qz-btn-ghost qz-btn-sm"
            onClick={() => setActiveQuiz(null)}
          >
            ← Kembali ke Hub Sosioantropologi
          </button>
          <button
            type="button"
            className="qz-btn qz-btn-glass qz-btn-sm"
            onClick={() => {
              setActiveQuiz(null);
              setActiveTab('ppt');
            }}
          >
            <i className="fa-regular fa-images" aria-hidden="true" /> Lihat Galeri 92 Slide PPT
          </button>
          <button
            type="button"
            className="qz-btn qz-btn-glass qz-btn-sm"
            onClick={() =>
              setPrintPack({
                key: 'print_sosio_belajar100',
                title: '100 Soal Belajar Sosioantropologi Gizi (5 Materi PPT)',
                subtitle:
                  '100 soal belajar Prodi Gizi Klinik mencakup Tabu Makanan, Nilai Sosial Pangan, Teknologi Pangan, Peranan Keluarga, dan Transformasi Perilaku Konsumsi dengan kunci A–E seimbang & pembahasan tiap opsi.',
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
                key: 'print_sosio_latihan50',
                title: '50 Soal Latihan Sulit HOTS Sosioantropologi Gizi (C4–C5)',
                subtitle:
                  '50 soal studi kasus, komparasi lintas budaya, dan integrasi 5 materi PPT dengan opsi pengecoh seimbang dan analisis lengkap A–E.',
                questions: latihan50Norm,
              })
            }
          >
            <i className="fa-solid fa-print" aria-hidden="true" /> Print 50 Latihan
          </button>
        </div>

        <AiDisclaimer />

        <QuizEngine
          key={`sosio_${activeQuiz.initialType}_${activeQuiz.initialTab}`}
          subjects={[
            {
              key: 'sosio_gizi',
              icon: '🍲',
              name: 'Sosioantropologi Gizi · Prodi Gizi Klinik',
              abbr: 'SOSIOGIZI',
              available: true,
              color: 'var(--accent-text)',
              gradient: 'var(--accent)',
              desc: '100 Soal Belajar + 50 Soal Latihan Sulit HOTS dari 5 dek PPT kuliah lengkap dengan gambar slide PPT, opsi seimbang, dan analisis tiap opsi A–E.',
            },
          ]}
          quizTypes={[
            {
              key: 'belajar100',
              icon: '📖',
              label: '100 Soal Belajar Sosioantropologi Gizi',
              soalCount: belajar100Norm.length,
              hardModeMinutes: 100,
              desc: '100 soal konseptual-aplikatif merata 20 soal per dek PPT, kunci A–E tepat 20× masing-masing, panjang opsi seimbang, serta slide PPT referensi.',
              typeClass: 'qz-type-learn',
              badgeBg: 'color-mix(in srgb, var(--accent) 12%, transparent)',
              badgeBorder: 'color-mix(in srgb, var(--accent) 40%, transparent)',
              badgeColor: 'var(--accent-text)',
              badgeLabel: 'BELAJAR · 100 SOAL (5 PPT)',
            },
            {
              key: 'latihan50',
              icon: '🔥',
              label: '50 Soal Latihan Sulit HOTS (C4–C5)',
              soalCount: latihan50Norm.length,
              hardModeMinutes: 60,
              desc: '50 soal studi kasus analitis, komparasi lintas budaya & integrasi 5 materi dengan pengecoh bernuansa akademik dan panjang opsi seimbang.',
              typeClass: 'qz-type-practice',
              badgeBg: 'color-mix(in srgb, var(--warn) 14%, transparent)',
              badgeBorder: 'color-mix(in srgb, var(--warn) 44%, transparent)',
              badgeColor: 'var(--warn)',
              badgeLabel: 'LATIHAN HOTS · 50 SOAL (C4–C5)',
            },
          ]}
          storagePrefix="qz_sosio_gizi"
          questionGetter={(_subjKey, typeKey) =>
            typeKey === 'latihan50' ? latihan50Norm : belajar100Norm
          }
          leaderboardKeyFor={(_subjKey, typeKey) =>
            typeKey === 'latihan50' ? 'lb_sosio_gizi_latihan50' : 'lb_sosio_gizi_belajar100'
          }
          initialSubject="sosio_gizi"
          initialType={activeQuiz.initialType}
          initialTab={activeQuiz.initialTab}
          onExit={() => setActiveQuiz(null)}
          allowUnlockedAccess={true}
          renderQuestionMedia={(q, meta) => (
            <SosioSlideVisual
              key={q.id}
              question={q}
              isRevealed={Boolean(meta?.isRevealed)}
            />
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

  /* ── 3) Hub Utama Sosioantropologi Gizi (Paket 100+50 Soal & Galeri 92 Slide PPT) ── */
  return (
    <QuizShell maxWidth={1260}>
      <div className="anfis-page">
        {/* Hero */}
        <section className="uas-hero-card">
          <div>
            <span className="uas-hero-kicker">
              <i className="fa-solid fa-people-group" aria-hidden="true" /> Prodi Gizi Klinik · 5 Materi PPT · {SOSIO_STATS.totalQuestions} Soal
            </span>
            <h1 className="uas-hero-title">Sosioantropologi Gizi</h1>
            <CollapsibleDesc label="Lihat rincian paket soal & materi" closeLabel="Tutup rincian">
              <p className="uas-hero-lead" style={{ margin: 0 }}>
                Bank soal terpadu <strong>Sosioantropologi Gizi</strong> tanpa sekat Per-TM: langsung tersedia{' '}
                <strong>100 Soal Belajar</strong> dan <strong>50 Soal Latihan Sulit (HOTS C4–C5)</strong> dari seluruh{' '}
                <strong>5 dek PPT kuliah ({SOSIO_STATS.totalSlides} slide)</strong> — mencakup Tabu Makanan, Nilai Sosial Pangan,
                Perkembangan Teknologi Pangan, Peranan Keluarga dalam Pembinaan Kebiasaan Makan, serta Transformasi Perilaku Konsumsi &amp; Gizi Budaya.
                Setiap soal disusun dengan pengecoh akademik yang menjebak, panjang opsi seimbang, kunci A–E terdistribusi merata, dan dilengkapi gambar slide PPT.
              </p>
            </CollapsibleDesc>
          </div>
          <div className="uas-hero-actions">
            <button
              type="button"
              className="qz-btn qz-btn-primary"
              onClick={() => setActiveQuiz({ initialType: 'belajar100', initialTab: 'mulai' })}
            >
              <i className="fa-solid fa-book-open-reader" aria-hidden="true" /> Mulai 100 Belajar
            </button>
            <button
              type="button"
              className="qz-btn qz-btn-secondary"
              onClick={() => setActiveQuiz({ initialType: 'latihan50', initialTab: 'mulai' })}
            >
              <i className="fa-solid fa-fire" aria-hidden="true" /> Mulai 50 Latihan HOTS
            </button>
            <Link to={PATHS.giziKlinik} className="qz-row-link">
              ← Hub Prodi Gizi Klinik
            </Link>
          </div>
        </section>

        {/* Tab Navigasi Utama: Paket Soal vs Galeri Slide PPT */}
        <div
          role="tablist"
          aria-label="Navigasi Sosioantropologi Gizi"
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
            <i className="fa-solid fa-clipboard-question" aria-hidden="true" /> Paket Soal (100 Belajar &amp; 50 Latihan)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'ppt'}
            className={`qz-btn ${tab === 'ppt' ? 'qz-btn-primary' : 'qz-btn-secondary'}`}
            onClick={() => setActiveTab('ppt')}
          >
            <i className="fa-regular fa-images" aria-hidden="true" /> Galeri Slide PPT ({SOSIO_STATS.totalDecks} Materi · {SOSIO_STATS.totalSlides} Slide)
          </button>
        </div>

        {/* ── TAB 1: PAKET SOAL (100 BELAJAR + 50 LATIHAN) ── */}
        {tab === 'soal' && (
          <>
            <section className="anfis-mode-grid" aria-label="Pilihan paket soal Sosioantropologi Gizi">
              {/* Kartu 1: 100 Soal Belajar */}
              <article className="anfis-mode-card anfis-mode-card--3d">
                <div>
                  <div className="anfis-mode-top">
                    <span className="anfis-mode-ico" aria-hidden="true">
                      <i className="fa-solid fa-book-open-reader" />
                    </span>
                    <span className="anfis-mode-tag">100 SOAL · 5 MATERI MERATA</span>
                  </div>
                  <h2 className="anfis-mode-title">100 Soal Belajar Sosioantropologi</h2>
                  <p className="anfis-mode-desc">
                    Mencakup 20 soal dari masing-masing 5 PPT kuliah dengan kunci A–E seimbang ketat (20× tiap huruf),
                    panjang opsi setara, pembahasan alasan benar &amp; salah tiap opsi A–E, serta akses langsung gambar slide PPT terkait.
                  </p>
                  <ul className="anfis-mode-list">
                    <li>
                      <i className="fa-solid fa-scale-balanced" aria-hidden="true" style={{ color: 'var(--accent-text)' }} />
                      <span>Kunci A–E seimbang 20/20/20/20/20 &amp; pengecoh konseptual non-klise</span>
                    </li>
                    <li>
                      <i className="fa-regular fa-image" aria-hidden="true" style={{ color: 'var(--accent-text)' }} />
                      <span>Slide PPT referensi tersedia di setiap soal &amp; bisa diperbesar</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-list-check" aria-hidden="true" style={{ color: 'var(--accent-text)' }} />
                      <span>Mode Belajar santai dengan evaluasi langsung &amp; analisis A–E</span>
                    </li>
                  </ul>
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
                  <button
                    type="button"
                    className="qz-btn qz-btn-primary"
                    style={{ flex: '1 1 180px' }}
                    onClick={() => setActiveQuiz({ initialType: 'belajar100', initialTab: 'mulai' })}
                  >
                    <i className="fa-solid fa-play" aria-hidden="true" /> Mulai 100 Soal Belajar
                  </button>
                  <button
                    type="button"
                    className="qz-btn qz-btn-secondary"
                    onClick={() => setActiveQuiz({ initialType: 'belajar100', initialTab: 'ranking' })}
                  >
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                  <button
                    type="button"
                    className="qz-btn qz-btn-secondary"
                    onClick={() =>
                      setPrintPack({
                        key: 'print_sosio_belajar100',
                        title: '100 Soal Belajar Sosioantropologi Gizi (5 Materi PPT)',
                        subtitle:
                          'Bank soal belajar terpadu 5 PPT Sosioantropologi Gizi Prodi Gizi Klinik dengan kunci A–E seimbang & pembahasan opsi A–E.',
                        questions: belajar100Norm,
                      })
                    }
                  >
                    <i className="fa-solid fa-print" aria-hidden="true" /> PDF
                  </button>
                </div>
              </article>

              {/* Kartu 2: 50 Soal Latihan HOTS */}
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
                      50 SOAL · HOTS C4–C5 SULIT
                    </span>
                  </div>
                  <h2 className="anfis-mode-title">50 Soal Latihan / Ujian Sulit HOTS</h2>
                  <p className="anfis-mode-desc">
                    50 soal studi kasus klinik-komunitas yang 100% terpisah dari bank belajar: membandingkan kasus tabu lintas wilayah,
                    konflik kewenangan nenek-ibu, dilema food delivery, uji adopsi tepung ikan/mocaf, hingga integrasi lintas 5 materi.
                  </p>
                  <ul className="anfis-mode-list">
                    <li>
                      <i className="fa-solid fa-brain" aria-hidden="true" style={{ color: 'var(--warn)' }} />
                      <span>Tingkat analisis C4–C5 dengan opsi pengecoh realistis &amp; sulit ditebak</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-ruler-horizontal" aria-hidden="true" style={{ color: 'var(--warn)' }} />
                      <span>Panjang kalimat tiap opsi A–E seimbang &amp; kunci merata 10× masing-masing</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-stopwatch" aria-hidden="true" style={{ color: 'var(--warn)' }} />
                      <span>Simulasi timer 60 menit atau latihan bertahap disertai pembahasan lengkap</span>
                    </li>
                  </ul>
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
                  <button
                    type="button"
                    className="qz-btn qz-btn-primary"
                    style={{ flex: '1 1 180px' }}
                    onClick={() => setActiveQuiz({ initialType: 'latihan50', initialTab: 'mulai' })}
                  >
                    <i className="fa-solid fa-bolt" aria-hidden="true" /> Mulai 50 Soal Latihan
                  </button>
                  <button
                    type="button"
                    className="qz-btn qz-btn-secondary"
                    onClick={() => setActiveQuiz({ initialType: 'latihan50', initialTab: 'ranking' })}
                  >
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                  <button
                    type="button"
                    className="qz-btn qz-btn-secondary"
                    onClick={() =>
                      setPrintPack({
                        key: 'print_sosio_latihan50',
                        title: '50 Soal Latihan Sulit HOTS Sosioantropologi Gizi (C4–C5)',
                        subtitle:
                          '50 soal analisis studi kasus dan integrasi lintas 5 materi PPT Sosioantropologi Gizi Prodi Gizi Klinik.',
                        questions: latihan50Norm,
                      })
                    }
                  >
                    <i className="fa-solid fa-print" aria-hidden="true" /> PDF
                  </button>
                </div>
              </article>
            </section>

            {/* Ringkasan Cakupan 5 Materi PPT */}
            <section className="anfis-scope-card" aria-labelledby="sosio-scope-heading">
              <div className="uas-sec-head" style={{ alignItems: 'center', marginBottom: 14 }}>
                <div>
                  <span className="uas-hero-kicker" style={{ marginBottom: 4 }}>
                    <i className="fa-solid fa-layer-group" aria-hidden="true" /> Sumber Materi Resmi · 5 PDF PPT
                  </span>
                  <h2 id="sosio-scope-heading" className="uas-sec-title">
                    Cakupan 5 Materi Kuliah (92 Slide PPT)
                  </h2>
                </div>
                <button
                  type="button"
                  className="qz-btn qz-btn-secondary qz-btn-sm"
                  onClick={() => setActiveTab('ppt')}
                >
                  <i className="fa-regular fa-images" aria-hidden="true" /> Buka Semua Slide PPT →
                </button>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                  gap: 12,
                }}
              >
                {SOSIO_DECKS.map((deck) => (
                  <div
                    key={deck.id}
                    style={{
                      border: '1px solid var(--nm-edge)',
                      borderRadius: 12,
                      padding: 12,
                      background: 'var(--nm-surface-2, var(--surface))',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: 10,
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '.72rem',
                            fontWeight: 700,
                            padding: '2px 8px',
                            borderRadius: 6,
                            background: 'color-mix(in srgb, var(--accent) 12%, transparent)',
                            color: 'var(--accent-text)',
                          }}
                        >
                          {deck.code} · {deck.slides.length} Slide
                        </span>
                        <span style={{ fontSize: '.72rem', color: 'var(--ink-3)', fontFamily: 'var(--font-mono)' }}>
                          20 Belajar + 10 HOTS
                        </span>
                      </div>
                      <h3 style={{ fontSize: '.94rem', fontWeight: 700, margin: '0 0 4px', color: 'var(--ink)' }}>
                        {deck.title}
                      </h3>
                      <p style={{ fontSize: '.78rem', color: 'var(--ink-3)', margin: '0 0 6px' }}>
                        {deck.lecturer}
                      </p>
                      <p style={{ fontSize: '.8rem', color: 'var(--ink-2)', margin: 0, lineHeight: 1.5 }}>
                        {deck.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="qz-btn qz-btn-ghost qz-btn-sm"
                      style={{ alignSelf: 'flex-start' }}
                      onClick={() => {
                        setSelectedDeckId(deck.id);
                        setActiveTab('ppt');
                      }}
                    >
                      <i className="fa-regular fa-images" aria-hidden="true" /> Lihat {deck.slides.length} Slide →
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* ── TAB 2: GALERI SLIDE PPT (5 MATERI · 92 SLIDE) ── */}
        {tab === 'ppt' && (
          <section className="anfis-scope-card" aria-labelledby="sosio-ppt-heading">
            <div className="uas-sec-head" style={{ alignItems: 'center', marginBottom: 14 }}>
              <div>
                <span className="uas-hero-kicker" style={{ marginBottom: 4 }}>
                  <i className="fa-regular fa-images" aria-hidden="true" /> Galeri Visual Slide Kuliah
                </span>
                <h2 id="sosio-ppt-heading" className="uas-sec-title">
                  {activeDeck.code} · {activeDeck.title} ({activeDeck.slides.length} Slide)
                </h2>
                <p className="uas-sec-sub" style={{ margin: '4px 0 0' }}>
                  {activeDeck.lecturer} — Klik slide mana saja untuk memperbesar layar penuh, zoom hingga 220%, dan geser pakai tombol panah kiri/kanan.
                </p>
              </div>
            </div>

            {/* Filter Dek PPT */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
              {SOSIO_DECKS.map((deck) => {
                const isSelected = deck.id === activeDeck.id;
                return (
                  <button
                    key={deck.id}
                    type="button"
                    className={`qz-btn qz-btn-sm ${isSelected ? 'qz-btn-primary' : 'qz-btn-secondary'}`}
                    onClick={() => setSelectedDeckId(deck.id)}
                  >
                    {deck.code}: {deck.shortTitle} ({deck.slides.length})
                  </button>
                );
              })}
            </div>

            {/* Grid Thumbnail Slide */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: 14,
              }}
            >
              {activeDeck.slides.map((s, idx) => (
                <button
                  key={`${activeDeck.id}-${s.slide}`}
                  type="button"
                  onClick={() => setLightboxState({ deckId: activeDeck.id, slideIdx: idx })}
                  style={{
                    textAlign: 'left',
                    padding: 8,
                    borderRadius: 12,
                    border: '1px solid var(--nm-edge)',
                    background: 'var(--nm-surface-2, var(--surface))',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    transition: 'transform 160ms ease, border-color 160ms ease',
                  }}
                  title={`Klik untuk perbesar Slide ${s.slide}`}
                >
                  <div
                    style={{
                      width: '100%',
                      aspectRatio: '16 / 9',
                      overflow: 'hidden',
                      borderRadius: 8,
                      background: 'rgba(15, 23, 42, 0.08)',
                    }}
                  >
                    <img
                      src={s.src}
                      alt={`${activeDeck.title} — Slide ${s.slide}: ${s.title}`}
                      loading="lazy"
                      decoding="async"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </div>
                  <div style={{ padding: '0 4px 2px' }}>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '.7rem',
                        color: 'var(--accent-text)',
                        fontWeight: 700,
                        marginBottom: 2,
                      }}
                    >
                      {activeDeck.code} · SLIDE {s.slide} / {activeDeck.slides.length}
                    </div>
                    <div style={{ fontSize: '.82rem', fontWeight: 600, color: 'var(--ink)', lineHeight: 1.35 }}>
                      {s.title}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Lightbox Slide PPT dengan Navigasi Prev / Next */}
        {lightboxState && lightboxDeck && lightboxSlide && (
          <VisualZoomModal
            open={true}
            onClose={() => setLightboxState(null)}
            title={`${lightboxDeck.code} · Slide ${lightboxSlide.slide}/${lightboxDeck.slides.length} — ${lightboxSlide.title}`}
            subtitle={`${lightboxDeck.title} · Tekan ← / → untuk berpindah slide · + / − untuk zoom · Esc untuk tutup`}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <img
                src={lightboxSlide.src}
                alt={`${lightboxDeck.title} — Slide ${lightboxSlide.slide}: ${lightboxSlide.title}`}
                style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 10 }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <button
                  type="button"
                  className="anfis-vis-modal-btn"
                  disabled={lightboxState.slideIdx <= 0}
                  onClick={() =>
                    setLightboxState((prev) =>
                      prev && prev.slideIdx > 0 ? { ...prev, slideIdx: prev.slideIdx - 1 } : prev
                    )
                  }
                >
                  <i className="fa-solid fa-chevron-left" aria-hidden="true" /> Slide Sebelumnya
                </button>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '.82rem', color: '#e2e8f0' }}>
                  Slide {lightboxSlide.slide} dari {lightboxDeck.slides.length}
                </span>
                <button
                  type="button"
                  className="anfis-vis-modal-btn"
                  disabled={lightboxState.slideIdx >= lightboxDeck.slides.length - 1}
                  onClick={() =>
                    setLightboxState((prev) =>
                      prev && prev.slideIdx < lightboxDeck.slides.length - 1
                        ? { ...prev, slideIdx: prev.slideIdx + 1 }
                        : prev
                    )
                  }
                >
                  Slide Berikutnya <i className="fa-solid fa-chevron-right" aria-hidden="true" />
                </button>
              </div>
            </div>
          </VisualZoomModal>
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
