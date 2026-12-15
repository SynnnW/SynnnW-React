// src/pages/quiziz/QuizBahasaInggris.jsx
// Halaman Bahasa Inggris (Keperawatan & Agronursing):
//   - Tab 'agronursing':
//       * 35 Soal UAS Sulit Banget Agronursing (singkat tanpa bacaan panjang, opsi A–D setara)
//       * 3 Latihan Terfokus Agronursing (masing-masing 15 soal): Verb, Menyusun Kata, Memilih Kata
//   - Tab 'ringkas': Bacaan Mengingat Sebelum Ujian (Quick Recall 7 pilar Grammar & Agronursing)
//   - Tab 'paket': Paket Format Dosen (60 Combos, 50 Reading & RTM) + TM 1 Dasar (100 Belajar + 50 Latihan)
import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { getAuth, onAuthStateChanged } from '@/lib/authCompat';
import { getFirestore, doc, getDoc } from '@/lib/firestoreCompat';
import { buildLoginUrl } from '@/lib/authRedirect';
import { isGoogleQuizUser } from '@/lib/quizAuth';
import useQuizAuth from '../../components/quiz/useQuizAuth';

import TMPicker from '../../components/quiz/TMPicker';
import QuizEngine from '../../components/quiz/QuizEngine';
import QuizShell from '../../components/quiz/QuizShell';
import CourseWorkspace from '../../components/quiz/CourseWorkspace';
import PrintStudioModal from '../../components/quiz/PrintStudioModal';
import CollapsibleDesc from '../../components/quiz/CollapsibleDesc';
import QuickRecallPanel from '../../components/quiz/QuickRecallPanel';
import { AiDisclaimer } from '../../components/quiz/AiDisclaimer';
import { availableTM } from '../../data/quiziz/bahasaInggris/manifest';
import { soalBelajar } from '../../data/quiziz/bahasaInggris/tm01/soal-belajar';
import { soalLatihan } from '../../data/quiziz/bahasaInggris/tm01/soal-latihan';
import {
  grammarCombosLecturer60,
  readingNetiquetteRtm50,
} from '../../data/quiziz/bahasaInggris/lecturerPracticeBank';
import {
  ENG_QUICK_RECALL,
  engUas35Hard,
  engDrillVerb15,
  engDrillArrange15,
  engDrillChoice15,
} from '../../data/quiziz/bahasaInggris/recallAndAgronursingDrills';
import '../../styles/quizGlass.css';
import '../../styles/quizUas.css';

export { AiDisclaimer };

const BI_MILESTONES = {
  1: 'UAS',
  2: 'Dosen · Combos',
  3: 'Reading & RTM',
};

const BI_TM_INFO = {
  1: {
    title: 'Grammar, Vocabulary & Reading Dasar',
    desc: '100 Bahan Belajar + 50 Latihan Serius — paket dasar Grammar, Vocabulary Campus/Tech/Env/Nursing & Reading Comprehension.',
  },
  2: {
    title: 'Format Dosen: Grammar Combos & Non-FKEP (60 Soal)',
    desc: 'Langsung terbuka tanpa gembok! Fokus Error Analysis [A/B/C/D], Sentence Completion, SVA "of", Modal Passive, Subjunctive & General Academic English.',
  },
  3: {
    title: 'Reading T/F/NG, Netiquette AACN, Listening & RTM 1–3 (50 Soal)',
    desc: 'Langsung terbuka tanpa gembok! Netiquette AACN (hal. 34–36), Kate Zydor, Exchange Program Matching Headings/T/F/NG, British Council Note-Taking & RTM 1–3.',
  },
};

const quizAuth = getAuth();
const quizDb = getFirestore();

function useHasCompleted100(lbKeyPrefix) {
  const [status, setStatus] = useState('checking');
  useEffect(() => {
    const unsub = onAuthStateChanged(quizAuth, async (u) => {
      if (!isGoogleQuizUser(u)) { setStatus('loggedout'); return; }
      try {
        const snap = await getDoc(doc(quizDb, `lb_${lbKeyPrefix}_p100`, u.uid));
        setStatus(snap.exists() ? 'unlocked' : 'locked');
      } catch {
        setStatus('locked');
      }
    });
    return unsub;
  }, [lbKeyPrefix]);
  return status;
}

const mapQ = (q, i) => ({
  ...q,
  id: q.id ?? i + 1,
  text: q.text ?? q.question,
  correct: q.correct ?? q.correctIndex,
  materiTag: q.materiTag || q.category || '',
  materiSub: q.materiSub || q.topic || '',
});

const LB_KEY_PREFIX_TM01 = 'bahasaInggris_tm01';

const SUBJECTS_TM01 = [
  {
    key: LB_KEY_PREFIX_TM01,
    icon: '🇬🇧',
    name: 'Bahasa Inggris — TM 1 (Dasar)',
    abbr: 'ENG · TM1',
    available: true,
    color: '#3b82f6',
    gradient: 'linear-gradient(135deg,#3b82f6,#60a5fa)',
    desc: 'Grammar & Vocabulary (100 Bahan Belajar) + simulasi (50 Latihan Serius)',
  },
];

const SUBJECTS_TM02 = [
  {
    key: 'bahasaInggris_tm02_combos',
    icon: '🧩',
    name: 'Bahasa Inggris — Format Dosen: Grammar Combos & Non-FKEP',
    abbr: 'ENG · COMBOS',
    available: true,
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg,#8b5cf6,#6366f1)',
    desc: '60 soal Error Analysis [A/B/C/D], Sentence Completion & Combo Grammar + Non-FKEP',
  },
];

const SUBJECTS_TM03 = [
  {
    key: 'bahasaInggris_tm03_reading_rtm',
    icon: '📘',
    name: 'Bahasa Inggris — Reading T/F/NG, Netiquette AACN & RTM 1–3',
    abbr: 'ENG · READING & RTM',
    available: true,
    color: '#0ea5e9',
    gradient: 'linear-gradient(135deg,#0ea5e9,#10b981)',
    desc: '50 soal AACN Netiquette, Kate Zydor, Exchange Program T/F/NG, Listening & RTM 1–3',
  },
];

const AGRONURSING_PACKS = {
  uas35: {
    key: 'eng_agro_uas35',
    typeKey: 'uas35',
    storagePrefix: 'qz_bi_agro_uas35',
    lbKey: 'lb_bi_agro_uas35',
    icon: '🔥',
    abbr: 'ENG · 35 SULIT',
    name: 'Bahasa Inggris Agronursing — 35 Soal UAS Sulit Banget',
    label: '35 Soal UAS Sulit Banget (Agronursing & Nursing)',
    badgeLabel: 'SULIT BANGET · 35 SOAL',
    hardModeMinutes: 40,
    desc: '35 soal Bahasa Inggris klinis & agronursing tingkat sangat sulit tanpa bacaan panjang, opsi A–D sama rata, dan label Bagian Materi di tiap soal.',
    questions: engUas35Hard,
  },
  verb15: {
    key: 'eng_agro_verb15',
    typeKey: 'verb15',
    storagePrefix: 'qz_bi_agro_verb15',
    lbKey: 'lb_bi_agro_verb15',
    icon: '⚡',
    abbr: 'ENG · VERB 15',
    name: 'Latihan Verb Agronursing (15 Soal)',
    label: 'Latihan Verb Agronursing (15 Soal)',
    badgeLabel: 'LATIHAN VERB · 15 SOAL',
    hardModeMinutes: 18,
    desc: '15 soal fokus bentuk kata kerja (V1–V5, tenses, passive, modal, SVA, gerund/infinitive, subjunctive) pada kasus perawat agronursing.',
    questions: engDrillVerb15,
  },
  arrange15: {
    key: 'eng_agro_arrange15',
    typeKey: 'arrange15',
    storagePrefix: 'qz_bi_agro_arrange15',
    lbKey: 'lb_bi_agro_arrange15',
    icon: '🧱',
    abbr: 'ENG · SUSUN 15',
    name: 'Latihan Menyusun Kata Agronursing (15 Soal)',
    label: 'Latihan Menyusun Kata / Word Order Agronursing (15 Soal)',
    badgeLabel: 'MENYUSUN KATA · 15 SOAL',
    hardModeMinutes: 18,
    desc: '15 soal menyusun potongan kata acak menjadi kalimat keperawatan agronursing baku (SVOMPT, indirect question, passive, inversion, adjective order).',
    questions: engDrillArrange15,
  },
  choice15: {
    key: 'eng_agro_choice15',
    typeKey: 'choice15',
    storagePrefix: 'qz_bi_agro_choice15',
    lbKey: 'lb_bi_agro_choice15',
    icon: '🎯',
    abbr: 'ENG · PILIH 15',
    name: 'Latihan Memilih Kata Agronursing (15 Soal)',
    label: 'Latihan Memilih Kata / Word Choice Agronursing (15 Soal)',
    badgeLabel: 'MEMILIH KATA · 15 SOAL',
    hardModeMinutes: 18,
    desc: '15 soal memilih kosakata klinis agronursing, preposisi wajib (exposed to, recover from, comply with), word family, dan penghubung kalimat.',
    questions: engDrillChoice15,
  },
};

const getQuestionsTM01 = (_subject, type) => {
  try {
    if (type === '100') return soalBelajar.map(mapQ);
    if (type === '50') return soalLatihan.map(mapQ);
    return [];
  } catch {
    return [];
  }
};

const getQuestionsTM02 = () => grammarCombosLecturer60.map(mapQ);
const getQuestionsTM03 = () => readingNetiquetteRtm50.map(mapQ);

export default function QuizBahasaInggris() {
  const navigate = useNavigate();
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const user = useQuizAuth();
  const lockStatus = useHasCompleted100(LB_KEY_PREFIX_TM01);

  const tab = params.get('tab') || 'agronursing'; // 'agronursing' | 'ringkas' | 'paket'
  const packParam = params.get('pack');
  const [selectedTm, setSelectedTm] = useState(null);
  const [activeAgroPack, setActiveAgroPack] = useState(null); // { packId, initialTab }
  const [printModal, setPrintModal] = useState(null);

  const tm = selectedTm ?? (packParam === 'combos' ? 2 : packParam === 'reading' ? 3 : null);

  const setTab = (nextTab) => {
    const next = new URLSearchParams(params);
    if (nextTab === 'agronursing') next.delete('tab');
    else next.set('tab', nextTab);
    setParams(next, { replace: true });
  };

  const clearTm = () => {
    setSelectedTm(null);
    setActiveAgroPack(null);
    if (params.has('pack')) {
      const next = new URLSearchParams(params);
      next.delete('pack');
      setParams(next, { replace: true });
    }
  };

  const handleSelectTM = (pickedTm) => {
    if (pickedTm === 1 && !isGoogleQuizUser(user)) {
      navigate(buildLoginUrl({ next: location.pathname + location.search, from: 'quiziz' }));
      return;
    }
    setSelectedTm(pickedTm);
  };

  const agroNormalized = useMemo(
    () => ({
      uas35: engUas35Hard.map(mapQ),
      verb15: engDrillVerb15.map(mapQ),
      arrange15: engDrillArrange15.map(mapQ),
      choice15: engDrillChoice15.map(mapQ),
    }),
    []
  );

  const openAgroPrint = (packId) => {
    const meta = AGRONURSING_PACKS[packId];
    if (!meta) return;
    setPrintModal({
      key: `print_${meta.key}`,
      title: meta.name,
      subtitle: meta.desc,
      questions: agroNormalized[packId],
    });
  };

  const quizTypesTM01 = [
    {
      key: '100',
      icon: '📖',
      label: 'Bahan Belajar',
      soalCount: 100,
      desc: 'Gabungan 100 soal Grammar & Vocabulary dasar — kerjakan ini dulu untuk membuka Latihan Serius.',
      typeClass: 'qz-type-learn',
      badgeBg: 'rgba(94,234,212,0.10)',
      badgeBorder: 'rgba(94,234,212,0.35)',
      badgeColor: '#5eead4',
      badgeLabel: 'BELAJAR',
    },
    {
      key: '50',
      icon: '⏱️',
      label: 'Latihan Serius',
      soalCount: 50,
      desc: '50 soal simulasi. Target waktu 60 menit di Timed Mode.',
      typeClass: 'qz-type-practice',
      badgeBg: 'rgba(251,191,36,0.10)',
      badgeBorder: 'rgba(251,191,36,0.35)',
      badgeColor: '#fbbf24',
      badgeLabel: 'LATIHAN',
      locked: lockStatus !== 'unlocked',
      lockedMsg: lockStatus === 'loggedout'
        ? 'Masuk dengan Google dulu, lalu selesaikan "Bahan Belajar" untuk membuka ini.'
        : 'Selesaikan "Bahan Belajar" (100 soal) dulu untuk membuka ini.',
    },
  ];

  const quizTypesTM02 = [
    {
      key: 'combos60',
      icon: '🧩',
      label: 'Latihan Format Dosen · Grammar Combos & Non-FKEP',
      soalCount: 60,
      desc: '60 soal Error Analysis [A/B/C/D], Sentence Completion, SVA "of", Modal Passive, Subjunctive, plus grammar kampus umum.',
      typeClass: 'qz-type-learn',
      badgeBg: 'rgba(139,92,246,0.12)',
      badgeBorder: 'rgba(139,92,246,0.38)',
      badgeColor: '#a78bfa',
      badgeLabel: 'TERBUKA',
    },
  ];

  const quizTypesTM03 = [
    {
      key: 'reading50',
      icon: '📘',
      label: 'Reading T/F/NG, Netiquette AACN & RTM 1–3',
      soalCount: 50,
      desc: '50 soal berbasis Reading Netiquette AACN, Text 1 Kate Zydor, Exchange Program Matching Headings + T/F/NG, Listening & RTM 1–3.',
      typeClass: 'qz-type-learn',
      badgeBg: 'rgba(14,165,233,0.12)',
      badgeBorder: 'rgba(14,165,233,0.38)',
      badgeColor: '#38bdf8',
      badgeLabel: 'TERBUKA',
    },
  ];

  /* ── Mode Aktif: 35 Soal Sulit Banget atau 3×15 Latihan Agronursing ── */
  if (activeAgroPack) {
    const meta = AGRONURSING_PACKS[activeAgroPack.packId];
    const qs = agroNormalized[activeAgroPack.packId] || [];
    return (
      <div className="qz-app" style={{ width: '100%', maxWidth: 1380, margin: '0 auto', padding: 'clamp(16px, 2vw, 28px) clamp(12px, 2.4vw, 32px)' }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
          <button type="button" className="qz-btn qz-btn-ghost qz-btn-sm" onClick={clearTm}>
            ← Kembali ke Hub Bahasa Inggris
          </button>
          <button
            type="button"
            className="qz-btn qz-btn-glass qz-btn-sm"
            onClick={() => openAgroPrint(activeAgroPack.packId)}
          >
            <i className="fa-solid fa-print" aria-hidden="true" /> Print PDF ({qs.length} Soal)
          </button>
          <button
            type="button"
            className="qz-btn qz-btn-glass qz-btn-sm"
            onClick={() => navigate('/quiziz/bahasainggris/materi/grammar-combos')}
          >
            <i className="fa-solid fa-book-open" aria-hidden="true" /> Materi Grammar Combos
          </button>
        </div>
        <AiDisclaimer tutorName="Mr Leo" />
        <QuizEngine
          key={`${meta.key}_${activeAgroPack.initialTab}`}
          subjects={[{
            key: meta.key,
            icon: meta.icon,
            name: meta.name,
            abbr: meta.abbr,
            available: true,
            color: 'var(--accent-text)',
            gradient: 'var(--accent)',
            desc: meta.desc,
            materiLabel: 'Materi Bahasa Inggris',
            materiUrl: '/quiziz/bahasainggris/materi',
          }]}
          quizTypes={[{
            key: meta.typeKey,
            icon: meta.icon,
            label: meta.label,
            soalCount: qs.length,
            hardModeMinutes: meta.hardModeMinutes,
            desc: meta.desc,
            typeClass: activeAgroPack.packId === 'uas35' ? 'qz-type-practice' : 'qz-type-learn',
            badgeBg: 'color-mix(in srgb, var(--accent) 14%, transparent)',
            badgeBorder: 'color-mix(in srgb, var(--accent) 44%, transparent)',
            badgeColor: 'var(--accent-text)',
            badgeLabel: meta.badgeLabel,
          }]}
          storagePrefix={meta.storagePrefix}
          questionGetter={() => qs}
          leaderboardKeyFor={() => meta.lbKey}
          initialSubject={meta.key}
          initialType={meta.typeKey}
          initialTab={activeAgroPack.initialTab || 'mulai'}
          onExit={clearTm}
          allowUnlockedAccess
        />

        {printModal && (
          <PrintStudioModal
            key={printModal.key}
            open
            onClose={() => setPrintModal(null)}
            mode="quiz"
            title={printModal.title}
            subtitle={printModal.subtitle}
            questions={printModal.questions}
          />
        )}
      </div>
    );
  }

  /* ── Hub Utama Bahasa Inggris ── */
  if (tm === null) {
    return (
      <QuizShell>
        <CourseWorkspace slug="bahasainggris" active="latsol">
          <AiDisclaimer tutorName="Mr Leo" />

          {/* Tab Switcher Bahasa Inggris */}
          <div className="uas-tabs" role="tablist" aria-label="Pilih mode latihan Bahasa Inggris" style={{ marginBottom: '1.15rem' }}>
            <button
              type="button"
              role="tab"
              className="uas-tab-btn"
              aria-selected={tab === 'agronursing'}
              onClick={() => setTab('agronursing')}
            >
              <i className="fa-solid fa-seedling" aria-hidden="true" /> 35 Soal Sulit &amp; Latihan Agronursing (3×15)
            </button>
            <button
              type="button"
              role="tab"
              className="uas-tab-btn"
              aria-selected={tab === 'ringkas'}
              onClick={() => setTab('ringkas')}
            >
              <i className="fa-solid fa-brain" aria-hidden="true" /> Bacaan Mengingat (7 Materi)
            </button>
            <button
              type="button"
              role="tab"
              className="uas-tab-btn"
              aria-selected={tab === 'paket'}
              onClick={() => setTab('paket')}
            >
              <i className="fa-solid fa-layer-group" aria-hidden="true" /> Paket Format Dosen &amp; Dasar (260 Soal)
            </button>
          </div>

          {/* ── TAB 1: 35 SOAL SULIT BANGET + 3×15 LATIHAN TERFOKUS AGRONURSING ── */}
          {tab === 'agronursing' && (
            <section aria-label="Paket 35 Soal Sulit dan Latihan 15 Soal Agronursing">
              <div className="uas-pack-grid" style={{ marginBottom: '1.25rem' }}>
                {/* Featured: 35 Soal UAS Sulit Banget Agronursing */}
                <article className="uas-pack-card uas-pack-card--featured" style={{ gridColumn: '1 / -1' }}>
                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                      <span className="uas-pill uas-pill--urgent">SULIT BANGET · 35 SOAL UAS</span>
                      <span className="uas-pill uas-pill--ok">Tanpa Bacaan Panjang · Opsi A–D Sama Rata</span>
                    </div>
                    <h3>35 Soal UAS Sulit Banget — English for Agronursing &amp; Nursing</h3>
                    <CollapsibleDesc label="Lihat cakupan 35 soal sulit" closeLabel="Tutup deskripsi">
                      <p style={{ margin: 0 }}>
                        35 soal <strong>tingkat sangat sulit</strong> bergaya klinis perawat agronursing (tanpa teks bacaan panjang agar efektif): menguji{' '}
                        <strong>Perfect Passive</strong>, <strong>SVA &amp; jebakan "of"</strong>, <strong>Medical Subjunctive</strong>,{' '}
                        <strong>Mixed Conditional &amp; Negative Inversion</strong>, <strong>Despite vs Although</strong>, <strong>Collocations Agronursing</strong>,{' '}
                        <strong>Word Order</strong>, serta <strong>Inference/T-F-NG singkat</strong>. Semua opsi A–D setara panjangnya &amp; ada label Bagian Materi!
                      </p>
                    </CollapsibleDesc>
                  </div>
                  <div className="uas-pack-meta">
                    <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 35 Soal Sangat Sulit</span>
                    <span><i className="fa-solid fa-scale-balanced" aria-hidden="true" /> Opsi A–D Sama Rata</span>
                    <span><i className="fa-solid fa-unlock" aria-hidden="true" /> Langsung Terbuka</span>
                    <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Khusus</span>
                  </div>
                  <div className="uas-pack-actions">
                    <button
                      type="button"
                      className="qz-btn qz-btn-primary"
                      onClick={() => setActiveAgroPack({ packId: 'uas35', initialTab: 'mulai' })}
                    >
                      Mulai 35 Soal Sulit Banget →
                    </button>
                    <button type="button" className="qz-row-link" onClick={() => setTab('ringkas')}>
                      <i className="fa-solid fa-brain" aria-hidden="true" /> Bacaan Mengingat
                    </button>
                    <button type="button" className="qz-row-link" onClick={() => openAgroPrint('uas35')}>
                      <i className="fa-solid fa-print" aria-hidden="true" /> Print 35 Soal
                    </button>
                    <button
                      type="button"
                      className="qz-row-link"
                      onClick={() => setActiveAgroPack({ packId: 'uas35', initialTab: 'ranking' })}
                    >
                      <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                    </button>
                  </div>
                </article>

                {/* Latihan 1: Verb Agronursing (15 Soal) */}
                <article className="uas-pack-card">
                  <div>
                    <span className="uas-pill uas-pill--accent">Latihan Fokus 1 · 15 Soal Efektif</span>
                    <h3>⚡ Latihan Verb Agronursing (15 Soal)</h3>
                    <CollapsibleDesc label="Lihat fokus latihan verb" closeLabel="Tutup deskripsi">
                      <p style={{ margin: 0 }}>
                        Khusus melatih ketepatan <strong>Verb (V1–V5, Tenses, Passive, Modal+V1, Gerund vs To-Infinitive, SVA &amp; Subjunctive)</strong> pada skenario perawat petani, pestisida, heatstroke, dan klinik desa.
                      </p>
                    </CollapsibleDesc>
                  </div>
                  <div className="uas-pack-meta">
                    <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 15 Soal Fokus</span>
                    <span><i className="fa-solid fa-scale-balanced" aria-hidden="true" /> Opsi Setara</span>
                    <span><i className="fa-solid fa-seedling" aria-hidden="true" /> Konteks Agronursing</span>
                  </div>
                  <div className="uas-pack-actions">
                    <button
                      type="button"
                      className="qz-btn qz-btn-primary"
                      onClick={() => setActiveAgroPack({ packId: 'verb15', initialTab: 'mulai' })}
                    >
                      Mulai Latihan Verb (15) →
                    </button>
                    <button type="button" className="qz-row-link" onClick={() => openAgroPrint('verb15')}>
                      <i className="fa-solid fa-print" aria-hidden="true" /> Print
                    </button>
                    <button
                      type="button"
                      className="qz-row-link"
                      onClick={() => setActiveAgroPack({ packId: 'verb15', initialTab: 'ranking' })}
                    >
                      <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                    </button>
                  </div>
                </article>

                {/* Latihan 2: Menyusun Kata Agronursing (15 Soal) */}
                <article className="uas-pack-card">
                  <div>
                    <span className="uas-pill uas-pill--accent">Latihan Fokus 2 · 15 Soal Efektif</span>
                    <h3>🧱 Latihan Menyusun Kata Agronursing (15 Soal)</h3>
                    <CollapsibleDesc label="Lihat fokus menyusun kata" closeLabel="Tutup deskripsi">
                      <p style={{ margin: 0 }}>
                        Susun potongan kata acak menjadi kalimat klinis agronursing yang benar: <strong>SVOMPT (Manner–Place–Time)</strong>, <strong>Indirect Question</strong>, <strong>Adverb Frequency</strong>, <strong>Adjective Order</strong>, <strong>Passive</strong>, hingga <strong>Inversion</strong>.
                      </p>
                    </CollapsibleDesc>
                  </div>
                  <div className="uas-pack-meta">
                    <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 15 Soal Fokus</span>
                    <span><i className="fa-solid fa-scale-balanced" aria-hidden="true" /> Panjang Identik</span>
                    <span><i className="fa-solid fa-seedling" aria-hidden="true" /> Konteks Agronursing</span>
                  </div>
                  <div className="uas-pack-actions">
                    <button
                      type="button"
                      className="qz-btn qz-btn-primary"
                      onClick={() => setActiveAgroPack({ packId: 'arrange15', initialTab: 'mulai' })}
                    >
                      Mulai Menyusun Kata (15) →
                    </button>
                    <button type="button" className="qz-row-link" onClick={() => openAgroPrint('arrange15')}>
                      <i className="fa-solid fa-print" aria-hidden="true" /> Print
                    </button>
                    <button
                      type="button"
                      className="qz-row-link"
                      onClick={() => setActiveAgroPack({ packId: 'arrange15', initialTab: 'ranking' })}
                    >
                      <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                    </button>
                  </div>
                </article>

                {/* Latihan 3: Memilih Kata Agronursing (15 Soal) */}
                <article className="uas-pack-card" style={{ gridColumn: '1 / -1' }}>
                  <div>
                    <span className="uas-pill uas-pill--accent">Latihan Fokus 3 · 15 Soal Efektif</span>
                    <h3>🎯 Latihan Memilih Kata / Word &amp; Preposition Choice Agronursing (15 Soal)</h3>
                    <CollapsibleDesc label="Lihat fokus memilih kata" closeLabel="Tutup deskripsi">
                      <p style={{ margin: 0 }}>
                        Pilih kosakata klinis agronursing yang paling presisi: <strong>exposed to</strong>, <strong>recover from</strong>, <strong>comply with</strong>, <strong>refrain from</strong>, pembeda <strong>advise/advice</strong> &amp; <strong>breathe/breath</strong>, <strong>word family</strong>, serta penghubung <strong>because of / although</strong>.
                      </p>
                    </CollapsibleDesc>
                  </div>
                  <div className="uas-pack-meta">
                    <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 15 Soal Fokus</span>
                    <span><i className="fa-solid fa-scale-balanced" aria-hidden="true" /> Opsi Sama Rata</span>
                    <span><i className="fa-solid fa-seedling" aria-hidden="true" /> Kosakata Perawat Agro</span>
                  </div>
                  <div className="uas-pack-actions">
                    <button
                      type="button"
                      className="qz-btn qz-btn-primary"
                      onClick={() => setActiveAgroPack({ packId: 'choice15', initialTab: 'mulai' })}
                    >
                      Mulai Memilih Kata (15) →
                    </button>
                    <button type="button" className="qz-row-link" onClick={() => openAgroPrint('choice15')}>
                      <i className="fa-solid fa-print" aria-hidden="true" /> Print
                    </button>
                    <button
                      type="button"
                      className="qz-row-link"
                      onClick={() => setActiveAgroPack({ packId: 'choice15', initialTab: 'ranking' })}
                    >
                      <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                    </button>
                  </div>
                </article>
              </div>
            </section>
          )}

          {/* ── TAB 2: BACAAN MENGINGAT SEBELUM UJIAN ── */}
          {tab === 'ringkas' && (
            <QuickRecallPanel
              data={ENG_QUICK_RECALL}
              onStartUas35={() => setActiveAgroPack({ packId: 'uas35', initialTab: 'mulai' })}
              onPrintUas35={() => openAgroPrint('uas35')}
              uas35Label="Latihan 35 Soal Sulit Banget"
            />
          )}

          {/* ── TAB 3: PAKET FORMAT DOSEN & DASAR (60 + 50 + TM 1 150) ── */}
          {tab === 'paket' && (
            <>
              <section className="uas-pack-grid" aria-label="Latihan Format Dosen Bahasa Inggris (Terbuka Tanpa Gembok)" style={{ marginBottom: '1.25rem' }}>
                <article className="uas-pack-card uas-pack-card--primary">
                  <div>
                    <span className="uas-pill uas-pill--accent">Terbuka Tanpa Gembok</span>
                    <h3>Format Dosen: Grammar Combos &amp; Error Analysis (60 Soal)</h3>
                    <CollapsibleDesc label="Lihat cakupan soal" closeLabel="Tutup deskripsi">
                      <p style={{ margin: 0 }}>
                        Mirip format tugas &amp; latihan kelas: spot kesalahan <strong>[A/B/C/D]</strong>, lengkapi klausa{' '}
                        <strong>Despite vs Although</strong>, jebakan <strong>of / The number of</strong>,{' '}
                        <strong>Modal + be + V3</strong>, <strong>Subjunctive</strong>, plus materi umum <strong>Non-FKEP</strong> dengan pembahasan santai.
                      </p>
                    </CollapsibleDesc>
                  </div>
                  <div className="uas-pack-meta">
                    <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 60 Soal</span>
                    <span><i className="fa-solid fa-unlock" aria-hidden="true" /> Langsung Terbuka</span>
                    <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Salah Ulang 2×</span>
                  </div>
                  <div className="uas-pack-actions">
                    <button type="button" className="qz-btn qz-btn-primary" onClick={() => setSelectedTm(2)}>
                      Mulai Latihan Combos (60 Soal) →
                    </button>
                    <button
                      type="button"
                      className="qz-row-link"
                      onClick={() => setPrintModal({
                        key: 'bi-combos-60',
                        title: 'Bahasa Inggris · Format Dosen: Grammar Combos & Non-FKEP (60 Soal)',
                        subtitle: 'Error Analysis [A/B/C/D], Sentence Completion & Combo Grammar',
                        questions: grammarCombosLecturer60.map(mapQ),
                      })}
                    >
                      <i className="fa-solid fa-print" aria-hidden="true" /> Print PDF
                    </button>
                    <button type="button" className="qz-row-link" onClick={() => navigate('/quiziz/bahasainggris/materi/grammar-combos')}>
                      Materi Combo + SVG
                    </button>
                  </div>
                </article>

                <article className="uas-pack-card">
                  <div>
                    <span className="uas-pill uas-pill--accent">Reading, Listening &amp; RTM 1–3</span>
                    <h3>Reading T/F/NG, Netiquette AACN &amp; RTM 1–3 (50 Soal)</h3>
                    <CollapsibleDesc label="Lihat cakupan soal" closeLabel="Tutup deskripsi">
                      <p style={{ margin: 0 }}>
                        Bahas tuntas <strong>Passage 1 AACN (hal. 34–36)</strong>, <strong>Student Organizations (Kate Zydor)</strong>,{' '}
                        <strong>Exchange Program (Matching Headings + T/F/NG)</strong>, <strong>Campus Listening Note-Taking</strong>, dan kasus terapan <strong>RTM 1–3</strong>.
                      </p>
                    </CollapsibleDesc>
                  </div>
                  <div className="uas-pack-meta">
                    <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> 50 Soal</span>
                    <span><i className="fa-solid fa-unlock" aria-hidden="true" /> Langsung Terbuka</span>
                    <span><i className="fa-solid fa-book-open" aria-hidden="true" /> Non-FKEP + RTM</span>
                  </div>
                  <div className="uas-pack-actions">
                    <button type="button" className="qz-btn qz-btn-primary" onClick={() => setSelectedTm(3)}>
                      Mulai Reading &amp; RTM (50 Soal) →
                    </button>
                    <button
                      type="button"
                      className="qz-row-link"
                      onClick={() => setPrintModal({
                        key: 'bi-reading-50',
                        title: 'Bahasa Inggris · Reading T/F/NG, Netiquette AACN & RTM 1–3 (50 Soal)',
                        subtitle: 'Passage AACN, Kate Zydor, Exchange Program, British Council Listening & RTM 1–3',
                        questions: readingNetiquetteRtm50.map(mapQ),
                      })}
                    >
                      <i className="fa-solid fa-print" aria-hidden="true" /> Print PDF
                    </button>
                    <button type="button" className="qz-row-link" onClick={() => navigate('/quiziz/bahasainggris/materi/reading-tfng-headings')}>
                      Materi Reading &amp; RTM
                    </button>
                  </div>
                </article>
              </section>

              <TMPicker
                subjectName="Bahasa Inggris"
                subjectSlug="bahasaInggris"
                availableTM={availableTM}
                onSelectTM={handleSelectTM}
                milestones={BI_MILESTONES}
                tmInfo={BI_TM_INFO}
              />
            </>
          )}
        </CourseWorkspace>

        {printModal && (
          <PrintStudioModal
            key={printModal.key}
            open
            onClose={() => setPrintModal(null)}
            mode="quiz"
            title={printModal.title}
            subtitle={printModal.subtitle}
            questions={printModal.questions}
          />
        )}
      </QuizShell>
    );
  }

  const isTm2 = tm === 2;
  const isTm3 = tm === 3;

  return (
    <div className="qz-app" style={{ width: '100%', maxWidth: 1380, margin: '0 auto', padding: 'clamp(16px, 2vw, 28px) clamp(12px, 2.4vw, 32px)' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
        <button className="qz-btn qz-btn-ghost qz-btn-sm" onClick={clearTm}>
          ← Kembali ke daftar paket
        </button>
        <button
          className="qz-btn qz-btn-glass qz-btn-sm"
          onClick={() => navigate(
            isTm2
              ? '/quiziz/bahasainggris/materi/grammar-combos'
              : isTm3
              ? '/quiziz/bahasainggris/materi/reading-tfng-headings'
              : '/quiziz/bahasainggris/materi'
          )}
        >
          <i className="fa-solid fa-book-open" aria-hidden="true" /> Pelajari Materi {isTm2 ? 'Combo SVG' : isTm3 ? 'Reading & RTM' : ''}
        </button>
      </div>
      <AiDisclaimer tutorName="Mr Leo" />
      {isTm2 ? (
        <QuizEngine
          key="bi-tm02"
          subjects={SUBJECTS_TM02}
          quizTypes={quizTypesTM02}
          storagePrefix="qz_bi_tm02"
          questionGetter={getQuestionsTM02}
          initialSubject="bahasaInggris_tm02_combos"
          initialType="combos60"
          onExit={clearTm}
          allowUnlockedAccess
        />
      ) : isTm3 ? (
        <QuizEngine
          key="bi-tm03"
          subjects={SUBJECTS_TM03}
          quizTypes={quizTypesTM03}
          storagePrefix="qz_bi_tm03"
          questionGetter={getQuestionsTM03}
          initialSubject="bahasaInggris_tm03_reading_rtm"
          initialType="reading50"
          onExit={clearTm}
          allowUnlockedAccess
        />
      ) : (
        <QuizEngine
          key="bi-tm01"
          subjects={SUBJECTS_TM01}
          quizTypes={quizTypesTM01}
          storagePrefix="qz_bi_tm01"
          questionGetter={getQuestionsTM01}
        />
      )}
    </div>
  );
}
