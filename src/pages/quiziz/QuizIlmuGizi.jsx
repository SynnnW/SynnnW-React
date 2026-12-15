// src/pages/quiziz/QuizIlmuGizi.jsx — route: /quiziz/gizi-klinik/ilmu-gizi
// Bank Soal Ilmu Gizi (200 Soal, 5 Materi) khusus Prodi Gizi Klinik (kode akses 200408).
// Dilengkapi ilustrasi SVG vektor interaktif (sorotan kuning #facc15) pada 80 soal representatif
// di seluruh 5 topik materi:
//   1. Air dan Mineral Mikro (40 Soal)
//   2. TKPI, DKBM, dan DBMP (40 Soal)
//   3. Pedoman Umum Gizi Seimbang (40 Soal)
//   4. Informasi Nilai Gizi pada Label Pangan (40 Soal)
//   5. Akibat Kekurangan dan Kelebihan Zat Gizi (40 Soal)
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import QuizEngine from '../../components/quiz/QuizEngine';
import IlmuGiziVisual from '../../components/quiz/IlmuGiziVisual';
import PrintStudioModal from '../../components/quiz/PrintStudioModal';
import CollapsibleDesc from '../../components/quiz/CollapsibleDesc';
import {
  ILMU_GIZI_200_QUESTIONS,
  ILMU_GIZI_SECTIONS,
  summarizeIlmuGiziVisuals,
} from '../../data/quiziz/ilmuGizi200';
import { PATHS } from '../../data/quiziz/routes';
import {
  isValidAnfisCode,
  readAnfisUnlocked,
  writeAnfisUnlocked,
} from '../../lib/anfisAccess';
import '../../styles/quizUas.css';

const PREVIEW_SVG_SAMPLES = [
  { id: 5,   badge: '1. Kompartemen Cairan (TBW/ICF/ECF)' },
  { id: 21,  badge: '2. Mineral Mikro & Bioavailabilitas' },
  { id: 47,  badge: '3. Rumus %BDD & TKPI/DKBM' },
  { id: 63,  badge: '4. 8 Golongan DBMP & Penukar' },
  { id: 108, badge: '5. Tumpeng PGS & Batas G4-G1-L5' },
  { id: 103, badge: '6. Visual Isi Piringku & ASI/MPASI' },
  { id: 134, badge: '7. Tabel Informasi Nilai Gizi (ING)' },
  { id: 165, badge: '8. Triple Burden & Stunting/Wasting' },
  { id: 175, badge: '9. Peta Defisiensi Mikronutrien' },
];

export default function QuizIlmuGizi() {
  const [unlocked, setUnlocked] = useState(() => readAnfisUnlocked());
  const [codeInput, setCodeInput] = useState('');
  const [codeError, setCodeError] = useState('');

  const [selectedScope, setSelectedScope] = useState('all'); // 'all' | section.id
  const [activeSession, setActiveSession] = useState(null); // { scopeKey, tab: 'mulai'|'ranking' }
  const [printOpen, setPrintOpen] = useState(false);
  const [previewSampleId, setPreviewSampleId] = useState(PREVIEW_SVG_SAMPLES[0].id);

  const previewQuestion = useMemo(
    () => ILMU_GIZI_200_QUESTIONS.find((q) => q.id === previewSampleId) || ILMU_GIZI_200_QUESTIONS[4],
    [previewSampleId]
  );

  const scopedQuestions = useMemo(() => {
    if (selectedScope === 'all') return ILMU_GIZI_200_QUESTIONS;
    return ILMU_GIZI_200_QUESTIONS.filter((q) => q.section === selectedScope);
  }, [selectedScope]);

  const activeSectionObj = useMemo(
    () => ILMU_GIZI_SECTIONS.find((s) => s.id === selectedScope) || null,
    [selectedScope]
  );

  const visualStats = useMemo(
    () => summarizeIlmuGiziVisuals(scopedQuestions),
    [scopedQuestions]
  );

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

  const handleStartQuiz = (scopeOverride = selectedScope, tab = 'mulai') => {
    setSelectedScope(scopeOverride);
    setActiveSession({
      scopeKey: scopeOverride === 'all' ? 'all200' : scopeOverride,
      tab,
    });
  };

  // 1) Gate Kode Akses (jika dibuka langsung ke /quiziz/gizi-klinik/ilmu-gizi sebelum memasukkan kode)
  if (!unlocked) {
    return (
      <QuizShell maxWidth={960}>
        <div className="anfis-page">
          <div className="anfis-gate-wrap">
            <section className="anfis-gate-card" aria-labelledby="gizi-gate-heading">
              <span className="uas-hero-kicker">
                <i className="fa-solid fa-lock" aria-hidden="true" /> Prodi Gizi Klinik · Ilmu Gizi
              </span>
              <h1 id="gizi-gate-heading" className="anfis-gate-title">
                Masukkan Kode Akses Prodi Gizi Klinik
              </h1>
              <form className="anfis-gate-form" onSubmit={handleUnlockSubmit} noValidate>
                <label htmlFor="gizi-access-input" className="sr-only">
                  Kode akses 6 digit
                </label>
                <input
                  id="gizi-access-input"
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

  // 2) Layar QuizEngine saat sesi latihan dimulai
  if (activeSession) {
    const scopeKey = selectedScope === 'all' ? 'all200' : selectedScope;
    const scopeTitle = activeSectionObj
      ? `${activeSectionObj.title} (${scopedQuestions.length} Soal)`
      : `Ilmu Gizi Lengkap (${scopedQuestions.length} Soal)`;

    return (
      <QuizEngine
        key={`ilmugizi_${scopeKey}_${activeSession.tab}`}
        subjects={[{
          key: 'ilmugizi',
          icon: '🥗',
          name: `Ilmu Gizi · ${scopeTitle}`,
          abbr: 'ILMU GIZI · Prodi Gizi Klinik',
          available: true,
          color: 'var(--accent-text)',
          gradient: 'var(--accent)',
          desc: `${scopedQuestions.length} soal Ilmu Gizi (${visualStats.withDiagram} soal dilengkapi ilustrasi SVG konsep gizi bertanda kuning).`,
          materiLabel: '',
          materiUrl: '',
        }]}
        quizTypes={[{
          key: scopeKey,
          icon: activeSectionObj?.icon || '🥗',
          label: scopeTitle,
          soalCount: scopedQuestions.length,
          desc: 'Dilengkapi diagram SVG vektor (kompartemen cairan, mineral mikro, rumus TKPI/DBMP, Tumpeng PGS, Isi Piringku, label ING, dan triple burden) dengan sorotan kuning (#facc15).',
          typeClass: 'qz-type-learn',
          badgeBg: 'color-mix(in srgb, #facc15 16%, transparent)',
          badgeBorder: 'color-mix(in srgb, #eab308 48%, transparent)',
          badgeColor: '#eab308',
          badgeLabel: `SVG GIZI · ${scopedQuestions.length} SOAL`,
        }]}
        storagePrefix={`qz_ilmugizi_${scopeKey}`}
        questionGetter={() => scopedQuestions}
        initialSubject="ilmugizi"
        initialType={scopeKey}
        initialTab={activeSession.tab}
        onExit={() => setActiveSession(null)}
        allowUnlockedAccess={true}
        renderQuestionMedia={(q, meta) => (
          <IlmuGiziVisual
            question={q}
            isRevealed={Boolean(meta?.isRevealed)}
          />
        )}
      />
    );
  }

  // 3) Layar Pemilihan Topik & Mulai Kuis Ilmu Gizi
  return (
    <QuizShell maxWidth={1260}>
      <div className="anfis-page">
        <div className="uas-hero-card">
          <div>
            <span className="uas-hero-kicker">
              <i className="fa-solid fa-apple-whole" aria-hidden="true" /> UAS Semester 1 · Prodi Gizi Klinik · Ilmu Gizi
            </span>
            <h1 className="uas-hero-title">Bank Soal UAS Ilmu Gizi ({scopedQuestions.length} Soal)</h1>
            <CollapsibleDesc label="Lihat ringkasan materi & SVG" closeLabel="Tutup ringkasan">
              <p className="uas-hero-lead" style={{ margin: 0 }}>
                <strong>{visualStats.withDiagram} dari {visualStats.total} soal</strong> dilengkapi ilustrasi SVG vektor interaktif (kompartemen cairan TBW/ICF/ECF, bioavailabilitas mineral mikro, rumus %BDD &amp; 8 golongan DBMP, Tumpeng Gizi Seimbang, Isi Piringku, Tabel ING PerBPOM 10/2026, hingga Triple Burden &amp; defisiensi klinis) dengan bagian yang ditanyakan disorot <strong>kuning (#facc15)</strong>.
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
              onClick={() => handleStartQuiz(selectedScope, 'ranking')}
            >
              <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
            </button>
          </div>
        </div>

        {/* Kartu Mulai Cepat */}
        <section aria-label="Mulai latihan soal Ilmu Gizi">
          <div className="anfis-mode-grid">
            <article className="anfis-mode-card anfis-mode-card--3d">
              <div>
                <div className="anfis-mode-top">
                  <span className="anfis-mode-ico" aria-hidden="true">
                    <i className="fa-solid fa-apple-whole" />
                  </span>
                  <span className="anfis-mode-tag">
                    Instan · {visualStats.withDiagram} Ilustrasi SVG
                  </span>
                </div>
                <h2 className="anfis-mode-title">
                  {activeSectionObj ? `Latihan: ${activeSectionObj.title}` : 'Paket Lengkap Ilmu Gizi (200 Soal)'}
                </h2>
                <CollapsibleDesc label="Lihat deskripsi paket" closeLabel="Tutup deskripsi">
                  <p className="anfis-mode-desc" style={{ margin: 0 }}>
                    {activeSectionObj
                      ? activeSectionObj.desc
                      : 'Kerjakan seluruh 200 soal Ilmu Gizi dari 5 materi utama dengan pengulangan otomatis 2× untuk soal yang keliru dan pembahasan lengkap per soal.'}
                  </p>
                </CollapsibleDesc>
                <ul className="anfis-mode-list">
                  <li>
                    <i className="fa-solid fa-vector-square" aria-hidden="true" style={{ color: '#eab308' }} />
                    <span>
                      <strong>{visualStats.withDiagram} soal</strong> tampil dengan diagram SVG gizi &amp; klinis bertanda kuning (<strong>#facc15</strong>)
                    </span>
                  </li>
                  <li>
                    <i className="fa-solid fa-rotate" aria-hidden="true" style={{ color: 'var(--accent-text)' }} />
                    <span>
                      Sistem pengulangan <strong>2× otomatis</strong> (di tengah &amp; akhir sesi) untuk soal yang dijawab salah
                    </span>
                  </li>
                  <li>
                    <i className="fa-solid fa-book-medical" aria-hidden="true" style={{ color: '#eab308' }} />
                    <span>
                      Opsi A–E teracak seimbang disertai pembahasan rasional klinis &amp; perhitungan gizi
                    </span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                className="qz-btn qz-btn-primary anfis-mode-btn"
                onClick={() => handleStartQuiz(selectedScope, 'mulai')}
              >
                <i className="fa-solid fa-play" aria-hidden="true" />
                Mulai Kerjakan ({scopedQuestions.length} Soal) →
              </button>
            </article>

            <article className="anfis-mode-card anfis-mode-card--fast">
              <div>
                <div className="anfis-mode-top">
                  <span className="anfis-mode-ico" aria-hidden="true">
                    <i className="fa-solid fa-layer-group" />
                  </span>
                  <span className="anfis-mode-tag">5 Topik · @40 Soal</span>
                </div>
                <h2 className="anfis-mode-title">Pilih Fokus Per Materi (40 Soal/Topik)</h2>
                <CollapsibleDesc label="Lihat panduan topik" closeLabel="Tutup panduan">
                  <p className="anfis-mode-desc" style={{ margin: 0 }}>
                    Klik salah satu topik di bawah untuk langsung fokus mengerjakan 40 soal per materi, atau pilih Semua Materi untuk simulasi 200 soal penuh.
                  </p>
                </CollapsibleDesc>
                <div className="anfis-scope-grid" role="group" aria-label="Filter materi soal Ilmu Gizi" style={{ marginTop: 8 }}>
                  <button
                    type="button"
                    className="anfis-scope-btn"
                    aria-pressed={selectedScope === 'all'}
                    onClick={() => setSelectedScope('all')}
                  >
                    <strong>Semua Materi (1–5)</strong>
                    <small>{ILMU_GIZI_200_QUESTIONS.length} soal · 89 SVG</small>
                  </button>
                  {ILMU_GIZI_SECTIONS.map((sec) => {
                    const secCount = sec.range[1] - sec.range[0] + 1;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        className="anfis-scope-btn"
                        aria-pressed={selectedScope === sec.id}
                        onClick={() => setSelectedScope(sec.id)}
                      >
                        <strong>
                          {sec.icon} {sec.title}
                        </strong>
                        <small>{secCount} soal (No. {sec.range[0]}–{sec.range[1]})</small>
                      </button>
                    );
                  })}
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Pratinjau Interaktif 9 Ilustrasi SVG Ilmu Gizi */}
        <section className="anfis-scope-card" aria-label="Pratinjau Ilustrasi SVG Ilmu Gizi">
          <div className="uas-sec-head">
            <div>
              <h2 className="uas-sec-title">Pratinjau Ilustrasi SVG Ilmu Gizi (9 Diagram Vektor)</h2>
              <p className="uas-sec-sub">
                Ilustrasi di bawah otomatis muncul pada soal-soal yang relevan selama pengerjaan kuis dengan sorotan kuning (#facc15).
              </p>
            </div>
          </div>
          <div className="anfis-scope-grid" role="group" aria-label="Pilih contoh diagram SVG Ilmu Gizi">
            {PREVIEW_SVG_SAMPLES.map((item) => (
              <button
                key={item.id}
                type="button"
                className="anfis-scope-btn"
                aria-pressed={previewSampleId === item.id}
                onClick={() => setPreviewSampleId(item.id)}
              >
                <strong>{item.badge}</strong>
                <small>Contoh Soal #{item.id}</small>
              </button>
            ))}
          </div>
          {previewQuestion && (
            <div style={{ marginTop: 6 }}>
              <IlmuGiziVisual question={previewQuestion} isRevealed={true} />
            </div>
          )}
        </section>
      </div>

      {printOpen && (
        <PrintStudioModal
          open
          onClose={() => setPrintOpen(false)}
          mode="quiz"
          showChoiceFirst={false}
          title={activeSectionObj ? `Ilmu Gizi · ${activeSectionObj.title}` : 'Bank Soal Ilmu Gizi (200 Soal)'}
          subtitle={`Prodi Gizi Klinik · ${scopedQuestions.length} Soal`}
          questions={scopedQuestions}
        />
      )}
    </QuizShell>
  );
}
