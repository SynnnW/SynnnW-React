// src/pages/quiziz/QuizFTK.jsx — route: /quiziz/ftk
// Latsol FTK per TM / per BAB (BAB 1–14 × 30 soal dari bankSoal.js) dengan pengulangan 2× untuk soal salah,
// plus akses cepat ke paket UAS Kisi-Kisi (TM 6–14 / BAB 6–14) dan Arsip UTS BAB 1–6.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import QuizEngine from '../../components/quiz/QuizEngine';
import QuizShell from '../../components/quiz/QuizShell';
import PrintStudioModal from '../../components/quiz/PrintStudioModal';
import CourseWorkspace from '../../components/quiz/CourseWorkspace';
import CollapsibleDesc from '../../components/quiz/CollapsibleDesc';
import { AiDisclaimer } from '../../components/quiz/AiDisclaimer';
import { chapters } from '../../data/quiziz/ftk/manifest';
import { chapterQuestionsByChapter } from '../../data/quiziz/ftk/bankSoal';
import { PATHS, babPath } from '../../data/quiziz/routes';
import '../../styles/quizGlass.css';
import '../../styles/quizUas.css';

const FTK_CHAPTER_META = Object.fromEntries(
  chapters.map((c) => [
    c.chapterKey,
    {
      materiTag: `${c.chapterKey} (TM ${c.tm}) · ${c.theorist || c.title}`,
      materiSub: c.theoryLabel || c.title,
    },
  ])
);

const normalizeQ = (q, idx) => {
  const mapped = q.chapter ? FTK_CHAPTER_META[q.chapter] : null;
  return {
    ...q,
    id: q.id ?? idx + 1,
    correct: q.correct ?? q.correctIndex,
    materiTag: q.materiTag || mapped?.materiTag || '',
    materiSub: q.materiSub || mapped?.materiSub || '',
  };
};

export default function QuizFTK() {
  const [selectedChapter, setSelectedChapter] = useState(null);
  // selectedChapter = { chapter, initialTab: 'mulai' | 'ranking' }
  const [choiceModal, setChoiceModal] = useState(null);
  const [scopeFilter, setScopeFilter] = useState('all'); // 'all' | 'uas' | 'uts'

  const promptChapter = (ch, directPrint = false) => {
    const qs = (chapterQuestionsByChapter[ch.chapterKey] || []).map(normalizeQ);
    setChoiceModal({
      key: `ftk_${ch.id}_${directPrint ? 'p' : 'c'}`,
      showChoiceFirst: !directPrint,
      title: `FTK · ${ch.chapterKey} (TM ${ch.tm}) — ${ch.title}`,
      subtitle: `Latsol Per TM / BAB · ${qs.length} Soal`,
      questions: qs,
      onStartOnline: () => setSelectedChapter({ chapter: ch, initialTab: 'mulai' }),
    });
  };

  if (selectedChapter) {
    const ch = selectedChapter.chapter;
    const initTab = selectedChapter.initialTab || 'mulai';
    const lbKeyPrefix = `ftk_${ch.id}`;
    const qs = (chapterQuestionsByChapter[ch.chapterKey] || []).map(normalizeQ);
    return (
      <QuizEngine
        key={`${lbKeyPrefix}_${initTab}`}
        subjects={[{
          key: lbKeyPrefix,
          icon: '🩺',
          name: `FTK · ${ch.chapterKey} (TM ${ch.tm}) — ${ch.title}`,
          abbr: `FTK · ${ch.chapterKey}`,
          available: true,
          color: 'var(--accent-text)',
          gradient: 'var(--accent)',
          desc: `${qs.length} soal latihan bab ini dengan pengulangan 2× (tengah & menjelang selesai).`,
          materiLabel: `Baca Materi ${ch.chapterKey}`,
          materiUrl: babPath('ftk', 'materi', ch.materiId),
        }]}
        quizTypes={[
          {
            key: 'bab30',
            icon: '📝',
            label: `Latsol ${ch.chapterKey} (TM ${ch.tm})`,
            soalCount: qs.length,
            desc: `${qs.length} soal studi kasus & konsep ${ch.title}. Soal salah diulang 2× di tengah & menjelang selesai.`,
            typeClass: 'qz-type-learn',
            badgeBg: 'color-mix(in srgb, var(--accent) 12%, transparent)',
            badgeBorder: 'color-mix(in srgb, var(--accent) 40%, transparent)',
            badgeColor: 'var(--accent-text)',
            badgeLabel: `${ch.chapterKey} · ${qs.length} SOAL`,
          },
        ]}
        storagePrefix={`qz_${lbKeyPrefix}`}
        questionGetter={() => qs}
        initialSubject={lbKeyPrefix}
        initialType="bab30"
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
      <CourseWorkspace slug="ftk" active="latsol">
        <div className="uas-page">
          <AiDisclaimer />

          {/* Banner akses cepat ke UAS Kisi-Kisi & Arsip UTS */}
          <div className="uas-home-banner">
            <div className="uas-home-banner-copy">
              <span className="uas-home-kicker">
                <i className="fa-solid fa-graduation-cap" aria-hidden="true" /> Paket Ujian FTK Tersedia (TM 8 = UTS · BAB 8–14 = TM 9–15)
              </span>
              <h2>Mau langsung latihan paket UAS sesuai kisi-kisi BAB 8–14 (TM 9–15)?</h2>
              <CollapsibleDesc label="Lihat rincian paket" closeLabel="Tutup rincian">
                <p style={{ margin: 0 }}>
                  Paket UAS FTK (<strong>TM 9–15 / BAB 8–14</strong>: 150 soal belajar + 50 simulasi sulit + galeri 8 tokoh PDF dosen) dan Arsip UTS BAB 1–7 sudah siap dengan pengulangan 2× soal salah.
                </p>
              </CollapsibleDesc>
            </div>
            <div className="uas-home-actions">
              <Link to={PATHS.uasFtk} className="qz-btn qz-btn-primary">
                Buka UAS FTK (35 Ringkas · 150 · 50) →
              </Link>
              <Link to={`${PATHS.uasFtk}?tab=ringkas`} className="qz-row-link">
                <i className="fa-solid fa-highlighter" aria-hidden="true" /> Bacaan Mengingat (7 Tokoh)
              </Link>
              <Link to={`${PATHS.uasFtk}?tab=uts`} className="qz-row-link">
                Arsip UTS BAB 1–7
              </Link>
            </div>
          </div>

          <div className="uas-sec-head">
            <div>
              <h1 className="uas-sec-title">Latsol Per TM / Per BAB — FTK (14 BAB · 525 Soal)</h1>
              <p className="uas-sec-sub">
                <strong>BAB 1–7 = TM 1–7 (UTS · 30 soal/bab)</strong> · <strong>TM 8 = UTS</strong> · <strong>BAB 8–14 = TM 9–15 (UAS · 45 soal/bab lengkap dengan tokoh &amp; seluruh materi buku)</strong>.
              </p>
            </div>
            <div className="qz-filters" role="group" aria-label="Filter bab FTK">
              {[
                { id: 'all', label: 'Semua (14 BAB · 525 Soal)' },
                { id: 'uas', label: 'UAS · BAB 8–14 (TM 9–15)' },
                { id: 'uts', label: 'UTS · BAB 1–7 (TM 1–7)' },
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
                    <span className="uas-bab-num">{ch.chapterKey} · TM {ch.tm}</span>
                    <span className={`uas-pill${ch.scope === 'uas' ? ' uas-pill--accent' : ''}`}>
                      {ch.scope === 'uas' ? 'Kisi-Kisi UAS' : 'Cakupan UTS'}
                    </span>
                  </div>
                  {ch.portrait ? (
                    <div className="uas-bab-row">
                      <div className="uas-bab-portrait">
                        <img src={ch.portrait} alt={`Potret ${ch.theorist || ch.title}`} loading="lazy" />
                      </div>
                      <div className="uas-bab-copy">
                        <h2 className="uas-bab-title">{ch.title}</h2>
                        {ch.theoryLabel && <p className="uas-bab-sub">{ch.theoryLabel}</p>}
                      </div>
                    </div>
                  ) : (
                    <h2 className="uas-bab-title" style={{ marginTop: 8 }}>{ch.title}</h2>
                  )}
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
                    title={`Print / simpan PDF soal ${ch.chapterKey}`}
                  >
                    <i className="fa-solid fa-print" aria-hidden="true" /> Print
                  </button>
                  <button
                    type="button"
                    className="qz-row-link"
                    onClick={() => setSelectedChapter({ chapter: ch, initialTab: 'ranking' })}
                    title={`Lihat ranking khusus ${ch.chapterKey}`}
                  >
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                  <Link to={babPath('ftk', 'materi', ch.materiId)} className="qz-row-link">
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
