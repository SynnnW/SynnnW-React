// src/pages/quiziz/QuizKomdas.jsx — route: /quiziz/komdas
// Hub Latsol Per-TM Komunikasi Dasar Keperawatan (13 TM × 30 soal = 390 soal)
// plus pintasan cepat ke UAS Komdas TM 9–14 (200 soal), Arsip UTS TM 1–7 (200 soal), dan Simulasi OSCE.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import QuizEngine from '../../components/quiz/QuizEngine';
import QuizShell from '../../components/quiz/QuizShell';
import PrintStudioModal from '../../components/quiz/PrintStudioModal';
import CourseWorkspace from '../../components/quiz/CourseWorkspace';
import KomdasUasUrgentBanner from '../../components/quiz/KomdasUasUrgentBanner';
import CollapsibleDesc from '../../components/quiz/CollapsibleDesc';
import { AiDisclaimer } from '../../components/quiz/AiDisclaimer';
import { chapters } from '../../data/quiziz/komdas/manifest';
import { soalPerTM } from '../../data/quiziz/komdas/soalPerTm';
import { questionsUAS60 } from '../../data/quiziz/komdas/uas60Kisi';
import { PATHS, babPath } from '../../data/quiziz/routes';
import '../../styles/quizGlass.css';
import '../../styles/quizUas.css';

const normalizeQ = (q, idx) => ({
  ...q,
  id: q.id ?? idx + 1,
  text: q.text ?? q.question,
  correct: q.correct ?? q.correctIndex,
});

export default function QuizKomdas() {
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [activeUas60, setActiveUas60] = useState(false);
  const [choiceModal, setChoiceModal] = useState(null);
  const [scopeFilter, setScopeFilter] = useState('all'); // 'all' | 'uas' | 'uts'

  const promptUas60 = (directPrint = false) => {
    const qs = questionsUAS60.map(normalizeQ);
    setChoiceModal({
      key: `komdas_uas60_${directPrint ? 'p' : 'c'}`,
      showChoiceFirst: !directPrint,
      title: 'Paket Kisi-Kisi Resmi UAS Komdas (60 Soal HOTS Tambahan)',
      subtitle: 'Komunikasi Dasar Keperawatan · 7 Topik Kisi-Kisi Resmi TM 9–14 (Proporsi 50 Soal Kasus · Bobot CPMK 15%)',
      questions: qs,
      onStartOnline: () => setActiveUas60(true),
    });
  };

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

  if (activeUas60) {
    const qs = questionsUAS60.map(normalizeQ);
    return (
      <QuizEngine
        key="komdas_uas_uas60"
        subjects={[{
          key: 'komdas_uas',
          icon: '💬',
          name: 'Komdas UAS · Kisi-Kisi Resmi (60 Soal HOTS)',
          abbr: 'Komdas · UAS 60',
          available: true,
          color: 'var(--accent-text)',
          gradient: 'var(--accent)',
          desc: '60 soal studi kasus HOTS sesuai 7 poin kisi-kisi resmi UAS Komdas (TM 9–14) dengan pengulangan 2× untuk soal salah.',
          materiLabel: 'Baca Materi Komdas',
          materiUrl: '/quiziz/komdas/materi',
        }]}
        quizTypes={[
          {
            key: 'uas60',
            icon: '🔥',
            label: 'Kisi-Kisi Resmi UAS Komdas (60 Soal HOTS)',
            soalCount: qs.length,
            desc: '60 soal studi kasus HOTS tambahan yang disusun persis mengikuti 7 poin kisi-kisi resmi dosen (50 soal berbasis kasus · total bobot CPMK 15%).',
            typeClass: 'qz-type-practice',
            badgeBg: 'color-mix(in srgb, var(--warn) 15%, transparent)',
            badgeBorder: 'color-mix(in srgb, var(--warn) 45%, transparent)',
            badgeColor: 'var(--warn)',
            badgeLabel: 'KISI-KISI RESMI · 60 SOAL',
          },
        ]}
        storagePrefix="qz_komdas_uas"
        questionGetter={() => qs}
        initialSubject="komdas_uas"
        initialType="uas60"
        initialTab="mulai"
        onExit={() => setActiveUas60(false)}
      />
    );
  }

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

          <KomdasUasUrgentBanner
            onStartUas60={() => promptUas60(false)}
            onPrintUas60={() => promptUas60(true)}
          />

          {/* Banner cepat ke UAS Komdas & OSCE */}
          <div className="uas-home-banner">
            <div className="uas-home-banner-copy">
              <span className="uas-home-kicker">
                <i className="fa-solid fa-graduation-cap" aria-hidden="true" /> Bank Soal Komdas Lengkap (885 Soal)
              </span>
              <h2>Mau langsung ke Bacaan Mengingat, 35 Soal Sulit, atau Paket UAS (295 Soal)?</h2>
              <CollapsibleDesc label="Lihat rincian paket" closeLabel="Tutup rincian">
                <p style={{ margin: 0 }}>
                  Tersedia Bacaan Mengingat Sebelum Ujian (7 Kisi-Kisi), 35 Soal UAS Sulit Ringkas, 60 Soal Kisi-Kisi Resmi, UAS Komdas (150 belajar + 50 tryout TM 9–14), Arsip UTS TM 1–7 (150 + 50 soal), dan Simulasi OSCE dengan ranking terpisah per paket.
                </p>
              </CollapsibleDesc>
            </div>
            <div className="uas-home-actions">
              <Link to={`${PATHS.uasKomdas}?tab=ringkas`} className="qz-btn qz-btn-primary">
                <i className="fa-solid fa-brain" aria-hidden="true" /> Bacaan Mengingat
              </Link>
              <Link to={`${PATHS.uasKomdas}?auto=uas35`} className="qz-row-link">
                35 Soal Sulit UAS →
              </Link>
              <Link to={PATHS.uasKomdas} className="qz-row-link">
                Buka UAS Komdas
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
