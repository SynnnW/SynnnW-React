// src/pages/quiziz/QuizIlmuBahanMakanan.jsx — route: /quiziz/gizi-klinik/ilmu-bahan-makanan
// Hub Ilmu Bahan Makanan / IBM (Prodi Gizi Klinik):
//   - 70 Soal Belajar rinci dari seluruh 8 PPT perkuliahan
//   - 30 Soal Latihan HOTS (C4–C5) 100% terpisah dari bank belajar (0% duplikasi)
//   - Ringkasan terstruktur 8 materi PPT (Minyak & Lemak s.d. Susu dalam Gizi Klinik)
//   - Menggunakan kode akses khusus Prodi Gizi Klinik yang sama (200408)
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import QuizEngine from '../../components/quiz/QuizEngine';
import PrintStudioModal from '../../components/quiz/PrintStudioModal';
import CollapsibleDesc from '../../components/quiz/CollapsibleDesc';
import { AiDisclaimer } from '../../components/quiz/AiDisclaimer';
import {
  IBM_BELAJAR_70,
  IBM_DECKS,
  IBM_LATIHAN_30,
  IBM_STATS,
} from '../../data/quiziz/ilmuBahanMakanan';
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
  text: q.text ?? q.q ?? q.question,
  correct: q.correct ?? q.ans ?? q.correctIndex,
  materiTag: q.topic || 'Ilmu Bahan Makanan',
  materiSub: `${q.category || '8 PPT'} · ${q.level || 'HOTS'} · Prodi Gizi Klinik`,
});

export default function QuizIlmuBahanMakanan() {
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') || 'soal'; // 'soal' | 'ppt'

  const [unlocked, setUnlocked] = useState(() => readAnfisUnlocked());
  const [codeInput, setCodeInput] = useState('');
  const [codeError, setCodeError] = useState('');

  const [activeQuiz, setActiveQuiz] = useState(null); // { initialType: 'belajar70' | 'latihan30', initialTab: 'mulai' | 'ranking' }
  const [printPack, setPrintPack] = useState(null);
  const [selectedDeckId, setSelectedDeckId] = useState(IBM_DECKS[0].id);

  const belajar70Norm = useMemo(() => IBM_BELAJAR_70.map(normalizeQ), []);
  const latihan30Norm = useMemo(() => IBM_LATIHAN_30.map(normalizeQ), []);

  const deckCards = useMemo(
    () =>
      IBM_DECKS.map((deck) => {
        const prefix = `PPT ${deck.number} ·`;
        const belajarCount = IBM_BELAJAR_70.filter((q) => (q.topic || '').startsWith(prefix)).length;
        const latihanCount = IBM_LATIHAN_30.filter((q) => (q.topic || '').startsWith(prefix)).length;
        return {
          ...deck,
          code: `PPT ${deck.number}`,
          belajarCount,
          latihanCount,
        };
      }),
    []
  );

  const activeDeck = useMemo(
    () => deckCards.find((d) => d.id === selectedDeckId) || deckCards[0],
    [deckCards, selectedDeckId]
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
            <section className="anfis-gate-card" aria-labelledby="ibm-gate-heading">
              <span className="uas-hero-kicker">
                <i className="fa-solid fa-lock" aria-hidden="true" /> Prodi Gizi Klinik · Ilmu Bahan Makanan
              </span>
              <h1 id="ibm-gate-heading" className="anfis-gate-title">
                Masukkan Kode Akses Prodi Gizi Klinik
              </h1>
              <p className="uas-hero-lead" style={{ marginBottom: 16 }}>
                Gunakan 6 digit kode akses yang sama dengan Ilmu Komunikasi, Sosioantropologi, IKM, Ilmu Gizi &amp; ANFIS untuk membuka{' '}
                <strong>70 soal belajar rinci</strong>, <strong>30 soal latihan HOTS</strong>, serta ringkasan 8 PPT Ilmu Bahan Makanan.
              </p>
              <form className="anfis-gate-form" onSubmit={handleUnlockSubmit} noValidate>
                <label htmlFor="ibm-access-input" className="sr-only">
                  Kode akses 6 digit
                </label>
                <input
                  id="ibm-access-input"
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
                  <i className="fa-solid fa-unlock-keyhole" aria-hidden="true" /> Buka Bank Soal Ilmu Bahan Makanan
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
            ← Kembali ke Hub Ilmu Bahan Makanan
          </button>
          <button
            type="button"
            className="qz-btn qz-btn-glass qz-btn-sm"
            onClick={() => {
              setActiveQuiz(null);
              setActiveTab('ppt');
            }}
          >
            <i className="fa-solid fa-book-open" aria-hidden="true" /> Ringkasan 8 Materi PPT ({IBM_STATS.totalSlides} Slide)
          </button>
          <button
            type="button"
            className="qz-btn qz-btn-glass qz-btn-sm"
            onClick={() =>
              setPrintPack({
                key: 'print_ibm_belajar70',
                title: '70 Soal Belajar Ilmu Bahan Makanan (8 Materi PPT)',
                subtitle:
                  '70 soal belajar rinci Prodi Gizi Klinik mencakup Minyak & Lemak, Telur, Gula-Sirup-Penyegar, Ikan, Daging, Bumbu & Rempah, Karakter Susu, serta Susu dalam Gizi Klinik.',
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
                key: 'print_ibm_latihan30',
                title: '30 Soal Latihan HOTS Ilmu Bahan Makanan (C4–C5)',
                subtitle:
                  '30 soal latihan kasus pangan & gizi klinik yang 100% terpisah dari 70 soal belajar dengan kunci A–E seimbang dan pembahasan tiap pilihan.',
                questions: latihan30Norm,
              })
            }
          >
            <i className="fa-solid fa-print" aria-hidden="true" /> Print 30 Latihan
          </button>
        </div>

        <AiDisclaimer />

        <QuizEngine
          key={`ibm_${activeQuiz.initialType}_${activeQuiz.initialTab}`}
          subjects={[
            {
              key: 'ibm_gizi',
              icon: '🧪',
              name: 'Ilmu Bahan Makanan · Prodi Gizi Klinik',
              abbr: 'IBMGIZI',
              available: true,
              color: 'var(--accent-text)',
              gradient: 'var(--accent)',
              desc: '70 Soal Belajar rinci dari seluruh 8 PPT kuliah + 30 Soal Latihan HOTS (C4–C5) dengan campuran opsi singkat & analitis seimbang serta pembahasan setiap pilihan.',
            },
          ]}
          quizTypes={[
            {
              key: 'belajar70',
              icon: '📖',
              label: '70 Soal Belajar Ilmu Bahan Makanan (8 PPT)',
              soalCount: belajar70Norm.length,
              hardModeMinutes: 75,
              desc: '70 soal rinci mencakup seluruh tabel komposisi, angka standar, rumus mutu, dan sifat fisikokimia dari 8 PPT kuliah dengan kunci A–E seimbang 14× tiap huruf.',
              typeClass: 'qz-type-learn',
              badgeBg: 'color-mix(in srgb, var(--accent) 12%, transparent)',
              badgeBorder: 'color-mix(in srgb, var(--accent) 40%, transparent)',
              badgeColor: 'var(--accent-text)',
              badgeLabel: 'BELAJAR · 70 SOAL (8 PPT)',
            },
            {
              key: 'latihan30',
              icon: '🔥',
              label: '30 Soal Latihan HOTS (C4–C5)',
              soalCount: latihan30Norm.length,
              hardModeMinutes: 40,
              desc: '30 soal latihan kasus analitis terpisah (0% duplikasi dari bank belajar) lintas 8 PPT dengan kunci A–E seimbang 6× tiap huruf.',
              typeClass: 'qz-type-practice',
              badgeBg: 'color-mix(in srgb, var(--warn) 14%, transparent)',
              badgeBorder: 'color-mix(in srgb, var(--warn) 44%, transparent)',
              badgeColor: 'var(--warn)',
              badgeLabel: 'LATIHAN · 30 SOAL HOTS',
            },
          ]}
          storagePrefix="qz_ibm_gizi"
          questionGetter={(_subjKey, typeKey) =>
            typeKey === 'latihan30' ? latihan30Norm : belajar70Norm
          }
          leaderboardKeyFor={(_subjKey, typeKey) =>
            typeKey === 'latihan30' ? 'lb_ibm_gizi_latihan30' : 'lb_ibm_gizi_belajar70'
          }
          initialSubject="ibm_gizi"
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

  /* ── 3) Hub Utama Ilmu Bahan Makanan (70 Belajar + 30 Latihan + Ringkasan 8 PPT) ── */
  return (
    <QuizShell maxWidth={1260}>
      <div className="anfis-page">
        {/* Hero */}
        <section className="uas-hero-card">
          <div>
            <span className="uas-hero-kicker">
              <i className="fa-solid fa-flask-vial" aria-hidden="true" /> Prodi Gizi Klinik · 8 Materi PPT · {IBM_STATS.totalQuestions} Soal
            </span>
            <h1 className="uas-hero-title">Ilmu Bahan Makanan (IBM)</h1>
            <CollapsibleDesc label="Lihat rincian paket soal & 8 materi PPT" closeLabel="Tutup rincian">
              <p className="uas-hero-lead" style={{ margin: 0 }}>
                Bank soal terpadu <strong>Ilmu Bahan Makanan (Prodi Gizi Klinik)</strong> yang memuat{' '}
                <strong>70 Soal Belajar</strong> merinci seluruh isi <strong>8 dek PPT ({IBM_STATS.totalSlides} slide)</strong> ditambah{' '}
                <strong>30 Soal Latihan HOTS (C4–C5)</strong> terpisah tanpa duplikasi — mencakup Minyak &amp; Lemak,
                Karakteristik Telur, Gula-Sirup &amp; Bahan Penyegar, Ikan &amp; Cold Chain, Daging &amp; PSE/DFD,
                Bumbu &amp; Rempah, Karakteristik Fisikokimia Susu, hingga Susu dalam Gizi Klinik &amp; Tata Laksana Bangsal.
                Pola soal memadukan jawaban singkat dan analitis panjang dengan panjang opsi A–E seimbang serta analisis lengkap setiap pilihan.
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
          aria-label="Navigasi Ilmu Bahan Makanan"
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
            <i className="fa-solid fa-book-open" aria-hidden="true" /> Ringkasan 8 Materi PPT ({IBM_STATS.totalSlides} Slide)
          </button>
        </div>

        {/* ── TAB 1: PAKET SOAL (70 BELAJAR + 30 LATIHAN) ── */}
        {tab === 'soal' && (
          <>
            <section className="anfis-mode-grid" aria-label="Pilihan paket soal Ilmu Bahan Makanan">
              {/* Kartu 1: 70 Soal Belajar */}
              <article className="anfis-mode-card anfis-mode-card--3d">
                <div>
                  <div className="anfis-mode-top">
                    <span className="anfis-mode-ico" aria-hidden="true">
                      <i className="fa-solid fa-book-open-reader" />
                    </span>
                    <span className="anfis-mode-tag">70 SOAL · RINCI 8 PPT</span>
                  </div>
                  <h2 className="anfis-mode-title">70 Soal Belajar Ilmu Bahan Makanan</h2>
                  <p className="anfis-mode-desc">
                    Mencakup seluruh rincian 8 PPT kuliah (8–9 soal per PPT): 5 bilangan mutu lemak, Haugh Unit &amp; struktur telur,
                    gula invert &amp; HFCS, myomere &amp; TKPI ikan, karkas/mioglobin/aging daging, oleoresin rempah, standar susu, hingga formula gizi klinik.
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
                      <span>Tag topik PPT &amp; sub-bab terstruktur untuk belajar menyeluruh</span>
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
                        key: 'print_ibm_belajar70',
                        title: '70 Soal Belajar Ilmu Bahan Makanan (8 Materi PPT)',
                        subtitle:
                          '70 soal belajar rinci 8 PPT Ilmu Bahan Makanan Prodi Gizi Klinik dengan kunci A–E seimbang & analisis tiap pilihan.',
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
                    30 soal latihan studi kasus laboratorium pangan, instalasi gizi, &amp; bangsal klinik yang 100% terpisah dari bank 70 belajar:
                    ketengikan minyak, Nilai Z &amp; candling, studi kasus HFCS, cold chain ikan, mioglobin vakum, PSE/DFD, Cryoscope, hingga protokol Water-First &amp; Cronobacter.
                  </p>
                  <ul className="anfis-mode-list">
                    <li>
                      <i className="fa-solid fa-shield-halved" aria-hidden="true" style={{ color: 'var(--warn)' }} />
                      <span>0% duplikasi dengan 70 soal belajar · kunci A–E merata 6/6/6/6/6</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-microscope" aria-hidden="true" style={{ color: 'var(--warn)' }} />
                      <span>Berbasis skenario analisis mutu, kalkulasi, &amp; audit keamanan pangan</span>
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
                        key: 'print_ibm_latihan30',
                        title: '30 Soal Latihan HOTS Ilmu Bahan Makanan (C4–C5)',
                        subtitle:
                          '30 soal latihan simulasi ujian Prodi Gizi Klinik lintas 8 PPT dengan kunci seimbang dan pembahasan lengkap.',
                        questions: latihan30Norm,
                      })
                    }
                  >
                    <i className="fa-solid fa-print" aria-hidden="true" /> PDF
                  </button>
                </div>
              </article>
            </section>

            {/* Ringkasan Peta 8 Materi PPT */}
            <section className="uas-section" style={{ marginTop: 8 }}>
              <header className="uas-section-head">
                <div>
                  <span className="uas-section-eyebrow">CAKUPAN 8 PPT PERKULIAHAN</span>
                  <h2 className="uas-section-title">Distribusi Materi pada 70 Belajar + 30 Latihan</h2>
                </div>
                <span className="uas-section-meta">
                  {IBM_STATS.totalDecks} PPT · {IBM_STATS.totalSlides} Slide · {IBM_STATS.totalQuestions} Soal
                </span>
              </header>

              <div className="uas-subject-grid">
                {deckCards.map((deck) => (
                  <article key={deck.id} className="uas-subject-card">
                    <div className="uas-subject-head">
                      <span className="uas-subject-pill">{deck.code} · {deck.slides} Slide</span>
                      <span className="uas-subject-count">
                        {deck.belajarCount} Belajar · {deck.latihanCount} Latihan
                      </span>
                    </div>
                    <h3 className="uas-subject-title">{deck.title}</h3>
                    <p className="uas-subject-desc">{deck.summary}</p>
                    <div style={{ marginTop: 12 }}>
                      <button
                        type="button"
                        className="qz-btn qz-btn-secondary qz-btn-sm"
                        onClick={() => {
                          setSelectedDeckId(deck.id);
                          setActiveTab('ppt');
                        }}
                      >
                        <i className="fa-solid fa-book-open" aria-hidden="true" /> Baca Ringkasan Materi
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        {/* ── TAB 2: RINGKASAN TERSTRUKTUR 8 MATERI PPT ── */}
        {tab === 'ppt' && (
          <section className="uas-section" aria-label="Ringkasan 8 Materi PPT Ilmu Bahan Makanan">
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
              {deckCards.map((deck) => {
                const isActive = deck.id === activeDeck.id;
                return (
                  <button
                    key={deck.id}
                    type="button"
                    className={`qz-btn qz-btn-sm ${isActive ? 'qz-btn-primary' : 'qz-btn-secondary'}`}
                    onClick={() => setSelectedDeckId(deck.id)}
                  >
                    {deck.code}: {deck.shortTitle} ({deck.slides})
                  </button>
                );
              })}
            </div>

            <article className="uas-subject-card" style={{ padding: 20 }}>
              <div className="uas-subject-head" style={{ marginBottom: 8 }}>
                <span className="uas-subject-pill">{activeDeck.code} · {activeDeck.slides} SLIDE</span>
                <span className="uas-subject-count">
                  {activeDeck.belajarCount} Soal Belajar + {activeDeck.latihanCount} Soal Latihan
                </span>
              </div>
              <h2 className="uas-subject-title" style={{ fontSize: 22, marginBottom: 8 }}>
                {activeDeck.title}
              </h2>
              <p className="uas-subject-desc" style={{ marginBottom: 14 }}>
                {activeDeck.summary}
              </p>

              <h3 style={{ fontSize: 14, fontWeight: 700, margin: '0 0 10px', color: 'var(--text-primary)' }}>
                Poin Rinci Materi ({activeDeck.code})
              </h3>
              <ul className="anfis-mode-list" style={{ marginBottom: 18 }}>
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
                  onClick={() => setActiveQuiz({ initialType: 'belajar70', initialTab: 'mulai' })}
                >
                  <i className="fa-solid fa-play" aria-hidden="true" /> Mulai 70 Soal Belajar
                </button>
                <button
                  type="button"
                  className="qz-btn qz-btn-secondary qz-btn-sm"
                  onClick={() => setActiveQuiz({ initialType: 'latihan30', initialTab: 'mulai' })}
                >
                  <i className="fa-solid fa-bolt" aria-hidden="true" /> Mulai 30 Soal Latihan HOTS
                </button>
              </div>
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
