// src/pages/quiziz/QuizKDK.jsx — route: /quiziz/kdk
// Latihan Per-TM Konsep Dasar Keperawatan (KDK · KKA1101) — TM 1–7 & TM 9–15 (15 soal/TM = 210 soal).
// Catatan: KDK berfokus pada materi gabungan lengkap + soal latihan per-TM (tanpa paket 150/50).
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TMPicker from '../../components/quiz/TMPicker';
import QuizEngine from '../../components/quiz/QuizEngine';
import QuizShell from '../../components/quiz/QuizShell';
import CourseWorkspace from '../../components/quiz/CourseWorkspace';
import PrintStudioModal from '../../components/quiz/PrintStudioModal';
import KdkQuestionMedia from '../../components/quiz/KdkQuestionMedia';
import { AiDisclaimer } from '../../components/quiz/AiDisclaimer';
import { availableTM, KDK_MILESTONES, KDK_TM_META } from '../../data/quiziz/kdk/manifest';
import { soalPerTm, KDK_PER_TM_TOTAL } from '../../data/quiziz/kdk/soalPerTm';
import { babPath } from '../../data/quiziz/routes';
import '../../styles/quizGlass.css';
import '../../styles/quizUas.css';

const normalizeQ = (q, i) => ({
  ...q,
  id: q.id ?? i + 1,
  text: q.text ?? q.question,
  correct: q.correct ?? q.correctIndex,
});

export default function QuizKDK() {
  const navigate = useNavigate();
  const [selectedTm, setSelectedTm] = useState(null);
  const [printTm, setPrintTm] = useState(null);

  const tmInfo = useMemo(() => {
    const out = {};
    Object.values(KDK_TM_META).forEach((m) => {
      out[m.tm] = { title: m.title, desc: m.desc };
    });
    return out;
  }, []);

  const activeMeta = selectedTm !== null ? KDK_TM_META[selectedTm] : null;
  const activeQuestions = useMemo(() => {
    if (selectedTm === null) return [];
    return (soalPerTm[selectedTm] || []).map(normalizeQ);
  }, [selectedTm]);

  if (selectedTm !== null && activeMeta) {
    const subjKey = `kdk_tm${String(selectedTm).padStart(2, '0')}`;
    const typeKey = 'tm15';
    return (
      <div className="qz-app" style={{ maxWidth: 680, margin: '0 auto', padding: '24px 16px' }}>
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
            onClick={() => setPrintTm(selectedTm)}
          >
            <i className="fa-solid fa-print" aria-hidden="true" /> Print PDF
          </button>
        </div>

        <AiDisclaimer />

        <QuizEngine
          key={subjKey}
          subjects={[{
            key: subjKey,
            icon: '📋',
            name: `KDK · TM ${selectedTm} — ${activeMeta.title.replace(/\s*\([^)]*\)$/, '')}`,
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
            label: `Latihan Soal TM ${selectedTm}`,
            soalCount: activeQuestions.length,
            desc: `${activeQuestions.length} soal studi kasus & visual materi TM ${selectedTm} (${activeMeta.scope.toUpperCase()}).`,
            typeClass: activeMeta.scope === 'uas' ? 'qz-type-practice' : 'qz-type-learn',
            badgeBg: 'color-mix(in srgb, var(--accent) 12%, transparent)',
            badgeBorder: 'color-mix(in srgb, var(--accent) 38%, transparent)',
            badgeColor: 'var(--accent-text)',
            badgeLabel: `TM ${selectedTm} · ${activeQuestions.length} SOAL`,
          }]}
          storagePrefix={`qz_${subjKey}`}
          questionGetter={() => activeQuestions}
          initialSubject={subjKey}
          initialType={typeKey}
          onExit={() => setSelectedTm(null)}
          allowUnlockedAccess={true}
          renderQuestionMedia={(q) => <KdkQuestionMedia question={q} />}
        />

        {printTm !== null && (
          <PrintStudioModal
            key={`print_kdk_${printTm}`}
            open
            onClose={() => setPrintTm(null)}
            mode="quiz"
            title={`KDK · TM ${printTm} — ${activeMeta.title}`}
            subtitle={activeMeta.desc}
            questions={activeQuestions}
          />
        )}
      </div>
    );
  }

  return (
    <QuizShell>
      <CourseWorkspace slug="kdk" active="latsol">
        <AiDisclaimer />

        <div className="uas-hub-sub" style={{ marginBottom: '1rem' }}>
          <span>
            <i className="fa-solid fa-layer-group" aria-hidden="true" />{' '}
            <strong>14 TM Aktif × 15 Soal = {KDK_PER_TM_TOTAL} Soal Latihan Per-TM</strong> (TM 1–7 UTS &amp; TM 9–15 UAS) lengkap dengan diagram slide &amp; bedah kasus LKM 1–4.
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
      </CourseWorkspace>
    </QuizShell>
  );
}
