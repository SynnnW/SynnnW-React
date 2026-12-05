// src/pages/quiziz/QuizKomdas.jsx — route: /quiziz/komdas
// Hub Latsol Per-TM Komunikasi Dasar Keperawatan (13 TM × 30 soal = 390 soal)
// plus pintasan cepat ke UAS Komdas TM 9–14 (200 soal), Arsip UTS TM 1–7 (200 soal), dan Simulasi OSCE.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import QuizEngine from '../../components/quiz/QuizEngine';
import QuizShell from '../../components/quiz/QuizShell';
import PrintStudioModal from '../../components/quiz/PrintStudioModal';
import CourseWorkspace from '../../components/quiz/CourseWorkspace';
import { AiDisclaimer } from './QuizBahasaInggris';
import { chapters } from '../../data/quiziz/komdas/manifest';
import { soalPerTM } from '../../data/quiziz/komdas/soalPerTm';
import { PATHS, babPath } from '../../data/quiziz/routes';
import '../../styles/quizGlass.css';
import '../../styles/quizUas.css';

const normalizeQ = (q, idx) => ({
  ...q,
  id: q.id ?? idx + 1,
  correct: q.correct ?? q.correctIndex,
});

export default function QuizKomdas() {
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [choiceModal, setChoiceModal] = useState(null);
  const [scopeFilter, setScopeFilter] = useState('all'); // 'all' | 'uas' | 'uts'

  const promptChapter = (ch, directPrint = false) => {
    const qs = (soalPerTM[ch.id] || []).map(normalizeQ);
    setChoiceModal({
      key: `komdas_${ch.id}_${directPrint ? 'p' : 'c'}`,
      showChoiceFirst: !directPrint,
      title: `Komdas · ${ch.tmLabel} — ${ch.title}`,
      subtitle: `Latsol Per TM (${ch.scope.toUpperCase()}) · ${qs.length} Soal`,
      questions: qs,
      onStartOnline: () => setSelectedChapter({ chapter: ch, initialTab: 'mulai' }),
    });
  };

  if (selectedChapter) {
    const ch = selectedChapter.chapter;
    const initTab = selectedChapter.initialTab || 'mulai';
    const lbKeyPrefix = `komdas_${ch.id}`;
    const qs = (soalPerTM[ch.id] || []).map(normalizeQ);
    return (
      <QuizEngine
        key={`${lbKeyPrefix}_${initTab}`}
        subjects={[{
          key: lbKeyPrefix,
          icon: '💬',
          name: `Komdas · ${ch.tmLabel} — ${ch.title}`,
          abbr: `Komdas · ${ch.tmLabel}`,
          available: true,
          color: 'var(--accent-text)',
          gradient: 'var(--accent)',
          desc: `${qs.length} soal HOTS studi kasus ${ch.tmLabel} dengan pengulangan 2× (tengah & menjelang selesai).`,
          materiLabel: `Baca Materi ${ch.tmLabel}`,
          materiUrl: babPath('komdas', 'materi', ch.materiId),
        }]}
        quizTypes={[
          {
            key: 'tm30',
            icon: '📝',
            label: `Latsol ${ch.tmLabel} (${ch.scope.toUpperCase()})`,
            soalCount: qs.length,
            desc: `${qs.length} soal studi kasus HOTS ${ch.title}. Soal salah diulang 2× di tengah & menjelang selesai.`,
            typeClass: 'qz-type-learn',
            badgeBg: 'color-mix(in srgb, var(--accent) 12%, transparent)',
            badgeBorder: 'color-mix(in srgb, var(--accent) 40%, transparent)',
            badgeColor: 'var(--accent-text)',
            badgeLabel: `${ch.tmLabel} · ${qs.length} SOAL`,
          },
        ]}
        storagePrefix={`qz_${lbKeyPrefix}`}
        questionGetter={() => qs}
        initialSubject={lbKeyPrefix}
        initialType="tm30"
        initialTab={initTab}
        onExit={() => setSelectedChapter(null)}
      />
    );
  }

  const visibleChapters = scopeFilter === 'all'
    ? chapters
    : chapters.filter((c) => c.scope === scopeFilter);

  return (
    <QuizShell maxWidth={1040}>
      <CourseWorkspace slug="komdas" active="latsol">
        <div className="uas-page">
          <AiDisclaimer />

          {/* Banner cepat ke UAS Komdas & OSCE */}
          <div className="uas-home-banner">
            <div className="uas-home-banner-copy">
              <span className="uas-home-kicker">
                <i className="fa-solid fa-graduation-cap" aria-hidden="true" /> Bank Soal Komdas Lengkap (790 Soal)
              </span>
              <h2>Mau langsung ke paket UAS TM 9–14 atau Simulasi OSCE?</h2>
              <p>
                Paket UAS Komdas (150 belajar + 50 tryout TM 9–14), Arsip UTS TM 1–7 (150 + 50 soal), dan Simulasi OSCE sudah siap dengan ranking terpisah per paket.
              </p>
            </div>
            <div className="uas-home-actions">
              <Link to={PATHS.uasKomdas} className="qz-btn qz-btn-primary">
                Buka UAS Komdas →
              </Link>
              <Link to={`${PATHS.uasKomdas}?tab=uts`} className="qz-row-link">
                Arsip UTS TM 1–7
              </Link>
              <Link to={PATHS.osce} className="qz-row-link">
                Simulasi OSCE
              </Link>
            </div>
          </div>

          <div className="uas-sec-head">
            <div>
              <h1 className="uas-sec-title">Latsol Per TM — Komdas (13 TM · 390 Soal)</h1>
              <p className="uas-sec-sub">
                30 soal HOTS studi kasus per TM (TM 1–7 UTS &amp; TM 9–14 UAS; TM 8 = UTS). Tiap TM punya ranking terpisah &amp; pengulangan 2× soal salah.
              </p>
            </div>
            <div className="qz-filters" role="group" aria-label="Filter TM Komdas">
              {[
                { id: 'all', label: 'Semua (13)' },
                { id: 'uas', label: 'UAS · TM 9–14' },
                { id: 'uts', label: 'UTS · TM 1–7' },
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
            {visibleChapters.map((ch) => (
              <article
                key={ch.id}
                className={`uas-bab-card${ch.scope === 'uas' ? ' uas-bab-card--uas' : ''}`}
              >
                <div>
                  <div className="uas-bab-head">
                    <span className="uas-bab-num">{ch.tmLabel}</span>
                    <span className={`uas-pill${ch.scope === 'uas' ? ' uas-pill--accent' : ''}`}>
                      {ch.scope === 'uas' ? 'Kisi-Kisi UAS' : 'Cakupan UTS'}
                    </span>
                  </div>
                  <h2 className="uas-bab-title" style={{ marginTop: 8 }}>{ch.title}</h2>
                </div>
                <div className="uas-bab-actions">
                  <button
                    type="button"
                    className="qz-btn qz-btn-primary"
                    onClick={() => promptChapter(ch, false)}
                  >
                    Mulai Latsol ({ch.soalCount} Soal) →
                  </button>
                  <button
                    type="button"
                    className="qz-row-link"
                    onClick={() => promptChapter(ch, true)}
                    title={`Print / simpan PDF soal ${ch.tmLabel}`}
                  >
                    <i className="fa-solid fa-print" aria-hidden="true" /> Print
                  </button>
                  <button
                    type="button"
                    className="qz-row-link"
                    onClick={() => setSelectedChapter({ chapter: ch, initialTab: 'ranking' })}
                    title={`Lihat ranking khusus ${ch.tmLabel}`}
                  >
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                  <Link to={babPath('komdas', 'materi', ch.materiId)} className="qz-row-link">
                    Materi
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </CourseWorkspace>

      {choiceModal && (
        <PrintStudioModal
          key={choiceModal.key}
          open
          onClose={() => setChoiceModal(null)}
          mode="quiz"
          showChoiceFirst={choiceModal.showChoiceFirst}
          onStartOnline={choiceModal.onStartOnline}
          title={choiceModal.title}
          subtitle={choiceModal.subtitle}
          questions={choiceModal.questions}
        />
      )}
    </QuizShell>
  );
}
