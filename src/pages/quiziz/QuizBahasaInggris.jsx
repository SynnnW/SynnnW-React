// src/pages/quiziz/QuizBahasaInggris.jsx
// Halaman Bahasa Inggris:
//   - TM 1: Paket Dasar UAS (100 Bahan Belajar + 50 Latihan Serius)
//   - TM 2: Latihan Format Dosen — Grammar Combos, Error Analysis & Non-FKEP (60 Soal · Langsung Terbuka)
//   - TM 3: Latihan Reading T/F/NG, Netiquette AACN, Campus Listening & RTM 1–3 (50 Soal · Langsung Terbuka)
import { useEffect, useState } from 'react';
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
import { AiDisclaimer } from '../../components/quiz/AiDisclaimer';
import { availableTM } from '../../data/quiziz/bahasaInggris/manifest';
import { soalBelajar } from '../../data/quiziz/bahasaInggris/tm01/soal-belajar';
import { soalLatihan } from '../../data/quiziz/bahasaInggris/tm01/soal-latihan';
import {
  grammarCombosLecturer60,
  readingNetiquetteRtm50,
} from '../../data/quiziz/bahasaInggris/lecturerPracticeBank';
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

  const packParam = params.get('pack');
  const [selectedTm, setSelectedTm] = useState(null);
  const [printModal, setPrintModal] = useState(null);

  const tm = selectedTm ?? (packParam === 'combos' ? 2 : packParam === 'reading' ? 3 : null);

  const clearTm = () => {
    setSelectedTm(null);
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

  if (tm === null) {
    return (
      <QuizShell>
        <CourseWorkspace slug="bahasainggris" active="latsol">
          <AiDisclaimer />

          <section className="uas-pack-grid" aria-label="Latihan Format Dosen Bahasa Inggris (Terbuka Tanpa Gembok)" style={{ marginBottom: '1.25rem' }}>
            <article className="uas-pack-card uas-pack-card--primary">
              <div>
                <span className="uas-pill uas-pill--accent">Terbaru · Terbuka Tanpa Gembok</span>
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
    <div className="qz-app" style={{ maxWidth: 680, margin: '0 auto', padding: '24px 16px' }}>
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
      <AiDisclaimer />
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
