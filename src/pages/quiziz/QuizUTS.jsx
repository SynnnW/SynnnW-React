// src/pages/quiziz/QuizUTS.jsx — route: /quizizuas/uts
// Arsip lengkap Bank Soal UTS yang sudah diupload:
//   - Ilmu Biomedik Dasar (IBD): 200 soal HOTS + 50 soal Simulasi UTS 2026
//   - Kesehatan Global (KesGlob): 100 soal Belajar + 50 soal Simulasi UTS
//   - Falsafah & Teori Keperawatan (FTK BAB 1–6): 100 soal Latihan + 50 soal Prediksi Sulit
// Semua langsung berjalan di QuizEngine dengan sistem pengulangan 2× untuk soal salah.
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import QuizEngine from '../../components/quiz/QuizEngine';
import PrintStudioModal from '../../components/quiz/PrintStudioModal';
import CollapsibleDesc from '../../components/quiz/CollapsibleDesc';
import SemesterPicker from '../../components/quiz/SemesterPicker';
import useQuizAuth from '../../components/quiz/useQuizAuth';
import { QUIZ_PROFILE_EVENT, readSelectedJurusan } from '@/lib/quizProfile';
import Ico from '../../components/Ico';
import { questions as ibd200Raw } from '../../data/quiziz/uts/ibd200';
import { questions50 as ibd50Raw } from '../../data/quiziz/uts/ibd50';
import { questionsUTS150 as komdasUts150Raw } from '../../data/quiziz/komdas/uts150';
import { questionsUTS50 as komdasUts50Raw } from '../../data/quiziz/komdas/uts50';
import { questions as all100Raw } from '../../data/100soal';
import { questions as all50Raw } from '../../data/50soal';
import { PATHS } from '../../data/quiziz/routes';
import '../../styles/quizUas.css';

const normalizeQ = (q, idx) => ({
  ...q,
  id: q.id ?? idx + 1,
  correct: q.correct ?? q.correctIndex,
});

const IBD_200 = ibd200Raw.map(normalizeQ);
const IBD_50 = ibd50Raw.map(normalizeQ);
const KOMDAS_UTS_150 = komdasUts150Raw.map(normalizeQ);
const KOMDAS_UTS_50 = komdasUts50Raw.map(normalizeQ);
const KESGLOB_100 = all100Raw.filter((q) => q.id >= 1 && q.id <= 100).map((q, i) => normalizeQ({ ...q, id: i + 1 }, i));
const KESGLOB_50 = all50Raw.filter((q) => q.id >= 1 && q.id <= 50).map((q, i) => normalizeQ({ ...q, id: i + 1 }, i));
const FTK_UTS_100 = all100Raw.filter((q) => q.id >= 101 && q.id <= 200).map((q, i) => normalizeQ({ ...q, id: i + 1 }, i));
const FTK_UTS_50 = all50Raw.filter((q) => q.id >= 51 && q.id <= 100).map((q, i) => normalizeQ({ ...q, id: i + 1 }, i));

const UTS_BANKS = {
  komdas: {
    slug: 'komdas',
    icon: '💬',
    name: 'Komunikasi Dasar Keperawatan (TM 1–7)',
    short: 'Komdas · UTS',
    materiTo: '/quiziz/komdas/materi',
    summary: '200 soal UTS Komdas TM 1–7 (150 Belajar HOTS + 50 Tryout/Latihan, 0% duplikat). Untuk UAS TM 9–14, buka UAS Komdas.',
    packs: [
      {
        key: 'uts150',
        icon: '📖',
        badge: 'BELAJAR · 150 SOAL',
        title: 'Bahan Belajar UTS Komdas TM 1–7 (150 Soal)',
        desc: '150 soal studi kasus HOTS mencakup TM 1–7 (Konsep Dasar, Verbal/Nonverbal, Terapeutik, Hambatan, Sosial Budaya, Agronursing, Multidisiplin).',
        soalCount: KOMDAS_UTS_150.length,
        questions: KOMDAS_UTS_150,
        typeClass: 'qz-type-learn',
      },
      {
        key: 'uts50',
        icon: '⏱️',
        badge: 'TRYOUT · 50 SOAL',
        title: 'Latihan / Tryout UTS Komdas TM 1–7 (50 Soal)',
        desc: '50 soal simulasi UTS Komdas TM 1–7 (100% berbeda dari paket 150) untuk uji kesiapan.',
        soalCount: KOMDAS_UTS_50.length,
        questions: KOMDAS_UTS_50,
        typeClass: 'qz-type-practice',
      },
    ],
  },
  ibd: {
    slug: 'ibd',
    icon: '🧬',
    name: 'Ilmu Biomedik Dasar (IBD)',
    short: 'IBD · UTS',
    materiTo: '/quiziz/ibd/materi',
    summary: '250 soal UTS IBD (200 HOTS komprehensif + 50 simulasi studi kasus tingkat sulit 2026).',
    packs: [
      {
        key: 'uts200',
        icon: '📖',
        badge: 'HOTS · 200 SOAL',
        title: 'Bahan Belajar IBD HOTS (200 Soal)',
        desc: '200 soal HOTS mencakup TM 1–UTS (anatomi dasar, sel, genetika, enzim, persarafan, pencernaan, endokrin, rangka, otot, kardiovaskular).',
        soalCount: IBD_200.length,
        questions: IBD_200,
        typeClass: 'qz-type-learn',
      },
      {
        key: 'uts50',
        icon: '⏱️',
        badge: 'SIMULASI · 50 SOAL',
        title: 'LATSOL UTS IBD 2026 (50 Soal)',
        desc: '50 soal studi kasus tingkat sulit untuk simulasi ujian UTS IBD (Timed 60 menit / Unlimited).',
        soalCount: IBD_50.length,
        questions: IBD_50,
        typeClass: 'qz-type-practice',
      },
    ],
  },
  kesglob: {
    slug: 'kesglob',
    icon: '🌍',
    name: 'Kesehatan Global',
    short: 'KesGlob · UTS',
    materiTo: '/quiziz/kesglob/materi',
    summary: '150 soal UTS Kesehatan Global (100 bahan belajar + 50 simulasi ujian).',
    packs: [
      {
        key: 'uts100',
        icon: '📖',
        badge: 'BELAJAR · 100 SOAL',
        title: 'Bahan Belajar Kesehatan Global (100 Soal)',
        desc: '100 soal mencakup definisi global health, beban penyakit (DALY/YLL/YLD), UHC, SDGs, epidemiologi, dan determinan sosial.',
        soalCount: KESGLOB_100.length,
        questions: KESGLOB_100,
        typeClass: 'qz-type-learn',
      },
      {
        key: 'uts50',
        icon: '⏱️',
        badge: 'SIMULASI · 50 SOAL',
        title: 'Simulasi UTS Kesehatan Global (50 Soal)',
        desc: '50 soal simulasi ujian Kesehatan Global berstandar hard mode 60 menit atau unlimited.',
        soalCount: KESGLOB_50.length,
        questions: KESGLOB_50,
        typeClass: 'qz-type-practice',
      },
    ],
  },
  ftk: {
    slug: 'ftk',
    icon: '🩺',
    name: 'Falsafah & Teori Keperawatan (BAB 1–6)',
    short: 'FTK · UTS',
    materiTo: '/quiziz/ftk/materi',
    summary: '150 soal UTS FTK BAB 1–6 (100 latihan + 50 prediksi sulit). Untuk UAS TM 6–14, buka halaman UAS FTK.',
    packs: [
      {
        key: 'uts100',
        icon: '📖',
        badge: 'LATIHAN · 100 SOAL',
        title: 'Latihan Soal UTS FTK BAB 1–6 (100 Soal)',
        desc: '100 soal latihan materi UTS BAB 1–6 lengkap dengan pembahasan konseptual.',
        soalCount: FTK_UTS_100.length,
        questions: FTK_UTS_100,
        typeClass: 'qz-type-learn',
      },
      {
        key: 'uts50',
        icon: '🔥',
        badge: 'PREDIKSI · 50 SOAL',
        title: 'Prediksi Sulit UTS FTK BAB 1–6 (50 Soal)',
        desc: '50 soal studi kasus tingkat sulit UTS FTK BAB 1–6 untuk latihan ujian.',
        soalCount: FTK_UTS_50.length,
        questions: FTK_UTS_50,
        typeClass: 'qz-type-practice',
      },
    ],
  },
};

export default function QuizUTS() {
  const user = useQuizAuth();
  const [params, setParams] = useSearchParams();
  const initialTab = params.get('matkul');
  const semParam = params.get('sem');
  const parsedSem = semParam ? Number(semParam) : null;
  // Jika ada deep-link ?matkul=..., otomatis buka Semester 1 supaya link lama tetap langsung kebuka
  const selectedSemester = Number.isInteger(parsedSem) && parsedSem >= 1 && parsedSem <= 7
    ? parsedSem
    : (initialTab && UTS_BANKS[initialTab] ? 1 : null);

  const [jurusan, setJurusan] = useState(() => readSelectedJurusan(user) || 'keperawatan');
  useEffect(() => {
    setJurusan(readSelectedJurusan(user) || 'keperawatan');
  }, [user]);
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onSync = () => setJurusan(readSelectedJurusan(user) || 'keperawatan');
    window.addEventListener(QUIZ_PROFILE_EVENT, onSync);
    return () => window.removeEventListener(QUIZ_PROFILE_EVENT, onSync);
  }, [user]);

  const isGizi = jurusan === 'gizi-klinik';
  const jurusanLabel = isGizi ? 'Gizi Klinik' : 'Ilmu Keperawatan';

  const activeTab = UTS_BANKS[initialTab] ? initialTab : 'ibd';
  const [activeSession, setActiveSession] = useState(null);
  const [choiceModal, setChoiceModal] = useState(null);

  const bank = UTS_BANKS[activeTab];

  const setMatkul = (slug) => {
    setParams({ sem: String(selectedSemester || 1), matkul: slug }, { replace: true });
  };

  const handleSelectSemester = (sem) => {
    if (sem === null) setParams({}, { replace: false });
    else setParams({ sem: String(sem) }, { replace: false });
  };

  const launchBank = (b, packKey, startTab = 'mulai') => {
    const types = b.packs.map((p) => ({
      key: p.key,
      icon: p.icon,
      label: p.title,
      soalCount: p.soalCount,
      desc: p.desc,
      typeClass: p.typeClass,
      badgeBg: p.typeClass === 'qz-type-learn'
        ? 'color-mix(in srgb, var(--accent) 12%, transparent)'
        : 'color-mix(in srgb, var(--warn) 12%, transparent)',
      badgeBorder: p.typeClass === 'qz-type-learn'
        ? 'color-mix(in srgb, var(--accent) 40%, transparent)'
        : 'color-mix(in srgb, var(--warn) 40%, transparent)',
      badgeColor: p.typeClass === 'qz-type-learn' ? 'var(--accent-text)' : 'var(--warn)',
      badgeLabel: p.badge,
    }));

    setActiveSession({
      key: `uts_${b.slug}`,
      icon: b.icon,
      name: `${b.name} — Arsip UTS`,
      abbr: b.short,
      desc: b.summary,
      materiUrl: b.materiTo,
      storagePrefix: `qz_uts_${b.slug}`,
      types,
      initialType: packKey,
      initialTab: startTab,
      getQuestions: (_, type) => b.packs.find((p) => p.key === type)?.questions || [],
    });
  };

  const promptPack = (b, pack, directPrint = false) => {
    setChoiceModal({
      key: `uts_${b.slug}_${pack.key}_${directPrint ? 'p' : 'c'}`,
      showChoiceFirst: !directPrint,
      title: pack.title,
      subtitle: `${b.name} · Arsip UTS`,
      questions: pack.questions || [],
      onStartOnline: () => launchBank(b, pack.key, 'mulai'),
    });
  };

  if (activeSession) {
    return (
      <QuizEngine
        key={`${activeSession.key}_${activeSession.initialType}_${activeSession.initialTab || 'mulai'}`}
        subjects={[{
          key: activeSession.key,
          icon: activeSession.icon,
          name: activeSession.name,
          abbr: activeSession.abbr,
          available: true,
          color: 'var(--accent-text)',
          gradient: 'var(--accent)',
          desc: activeSession.desc,
          materiLabel: 'Baca Materi Terkait',
          materiUrl: activeSession.materiUrl,
        }]}
        quizTypes={activeSession.types}
        storagePrefix={activeSession.storagePrefix}
        questionGetter={activeSession.getQuestions}
        initialSubject={activeSession.key}
        initialType={activeSession.initialType}
        initialTab={activeSession.initialTab || 'mulai'}
        onExit={() => setActiveSession(null)}
      />
    );
  }

  return (
    <QuizShell maxWidth={1120}>
      <div className="uas-page">
        <SemesterPicker
          kicker="UTS · Bank Soal & Arsip"
          title="Bank Soal UTS"
          subtitle={
            isGizi
              ? 'Pilih semester buat buka bank soal & latihan UTS Prodi Gizi Klinik.'
              : 'Pilih semester dulu ya buat masuk ke arsip bank soal UTS lengkap (Komdas, IBD, KesGlob, FTK).'
          }
          jurusanLabel={jurusanLabel}
          activeSemesters={[1]}
          semesterMeta={
            isGizi
              ? { 1: { badge: '4 Matkul · 900 Soal', desc: 'Akses latihan Prodi Gizi Klinik: Sosioantropologi, IKM, Ilmu Gizi, & ANFIS.' } }
              : { 1: { badge: '750 Soal · 4 Matkul', desc: 'Komdas TM 1–7, IBD 250 soal, Kesehatan Global 150 soal, dan FTK BAB 1–6.' } }
          }
          selectedSemester={selectedSemester}
          onSelectSemester={handleSelectSemester}
        >
        {isGizi ? (
          <div className="uas-hero-card">
            <div>
              <span className="uas-hero-kicker">
                <i className="fa-solid fa-box-archive" aria-hidden="true" /> UTS Gizi Klinik · Semester 1
              </span>
              <h1 className="uas-hero-title">Persiapan UTS Prodi Gizi Klinik</h1>
              <p className="uas-hero-lead">
                Semua latihan dan bank soal Semester 1 untuk Prodi Gizi Klinik (Sosioantropologi 150 soal + 92 Slide PPT, IKM 350 soal, Ilmu Gizi 200 soal, &amp; ANFIS 200 soal HOTS) bisa langsung kamu buka di bawah ini.
              </p>
            </div>
            <div className="uas-hero-actions">
              <Link to={PATHS.sosioantropologi} className="qz-btn qz-btn-primary">
                <i className="fa-solid fa-people-group" aria-hidden="true" /> Sosioantropologi Gizi
              </Link>
              <Link to={PATHS.ikm} className="qz-row-link">
                <i className="fa-solid fa-hospital-user" aria-hidden="true" /> Bank Soal IKM
              </Link>
              <Link to={PATHS.ilmuGizi} className="qz-row-link">
                <i className="fa-solid fa-apple-whole" aria-hidden="true" /> Bank Soal Ilmu Gizi
              </Link>
              <Link to={PATHS.anfis} className="qz-row-link">
                <i className="fa-solid fa-heart-pulse" aria-hidden="true" /> Bank Soal ANFIS
              </Link>
              <Link to={PATHS.giziKlinik} className="qz-row-link">
                <i className="fa-solid fa-key" aria-hidden="true" /> Hub Kode Gizi Klinik
              </Link>
            </div>
          </div>
        ) : (
        <>
        <div className="uas-hero-card">
          <div>
            <span className="uas-hero-kicker">
              <i className="fa-solid fa-box-archive" aria-hidden="true" /> Quiziz · Arsip Bank Soal UTS
            </span>
            <h1 className="uas-hero-title">Bank Soal UTS Lengkap (750 Soal)</h1>
            <CollapsibleDesc label="Lihat ringkasan bank UTS" closeLabel="Tutup ringkasan">
              <p className="uas-hero-lead" style={{ margin: 0 }}>
                Seluruh bank soal UTS untuk <strong>Komdas TM 1–7 (200 soal)</strong>, <strong>IBD (250 soal)</strong>,{' '}
                <strong>Kesehatan Global (150 soal)</strong>, dan <strong>FTK BAB 1–6 (150 soal)</strong> siap dikerjakan kapan saja lengkap dengan pengulangan 2× untuk soal salah.
              </p>
            </CollapsibleDesc>
          </div>
          <div className="uas-hero-actions">
            <Link to={PATHS.uas} className="qz-row-link">← Kembali ke Pusat UAS</Link>
            <Link to={PATHS.uasKomdas} className="qz-btn qz-btn-primary">
              <i className="fa-solid fa-comments" aria-hidden="true" /> Buka UAS Komdas
            </Link>
            <Link to={PATHS.uasFtk} className="qz-row-link">
              <i className="fa-solid fa-stethoscope" aria-hidden="true" /> Buka UAS FTK
            </Link>
          </div>
        </div>

        {/* Tab pemilih matkul UTS */}
        <div className="uas-tabs" role="tablist" aria-label="Pilih mata kuliah UTS">
          {Object.values(UTS_BANKS).map((b) => (
            <button
              key={b.slug}
              type="button"
              role="tab"
              className="uas-tab-btn"
              aria-selected={activeTab === b.slug}
              onClick={() => setMatkul(b.slug)}
            >
              <Ico e={b.icon} /> {b.name}
            </button>
          ))}
        </div>

        <section aria-label={`Paket UTS ${bank.name}`}>
          <div className="uas-sec-head" style={{ marginBottom: 14 }}>
            <div>
              <h2 className="uas-sec-title"><Ico e={bank.icon} /> {bank.name}</h2>
              <p className="uas-sec-sub">{bank.summary}</p>
            </div>
            <div className="uas-hero-actions">
              <Link to={bank.materiTo} className="qz-row-link">
                <i className="fa-solid fa-book-open" aria-hidden="true" /> Baca Materi {bank.slug.toUpperCase()}
              </Link>
              {bank.slug === 'ftk' && (
                <Link to={PATHS.uasFtk} className="qz-row-link">
                  Ke Paket UAS FTK →
                </Link>
              )}
              {bank.slug === 'komdas' && (
                <Link to={PATHS.uasKomdas} className="qz-row-link">
                  Ke Paket UAS Komdas →
                </Link>
              )}
            </div>
          </div>

          <div className="uas-pack-grid">
            {bank.packs.map((p) => (
              <article key={p.key} className="uas-pack-card">
                <div>
                  <span className={`uas-pill${p.typeClass === 'qz-type-learn' ? ' uas-pill--accent' : ' uas-pill--ok'}`}>
                    {p.badge}
                  </span>
                  <h3>{p.title}</h3>
                  <CollapsibleDesc label="Lihat deskripsi paket" closeLabel="Tutup deskripsi">
                    <p style={{ margin: 0 }}>{p.desc}</p>
                  </CollapsibleDesc>
                </div>
                <div className="uas-pack-meta">
                  <span><i className="fa-solid fa-list-ol" aria-hidden="true" /> {p.soalCount} Soal</span>
                  <span><i className="fa-solid fa-repeat" aria-hidden="true" /> Pengulangan 2× (Tengah &amp; Akhir)</span>
                  <span><i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking Terpisah</span>
                </div>
                <div className="uas-pack-actions">
                  <button
                    type="button"
                    className="qz-btn qz-btn-primary"
                    onClick={() => promptPack(bank, p, false)}
                  >
                    Mulai {p.soalCount} Soal →
                  </button>
                  <button
                    type="button"
                    className="qz-row-link"
                    onClick={() => promptPack(bank, p, true)}
                    title={`Print / simpan PDF ${p.title}`}
                  >
                    <i className="fa-solid fa-print" aria-hidden="true" /> Print
                  </button>
                  <button
                    type="button"
                    className="qz-row-link"
                    onClick={() => launchBank(bank, p.key, 'ranking')}
                    title={`Lihat ranking khusus ${p.title}`}
                  >
                    <i className="fa-solid fa-trophy" aria-hidden="true" /> Ranking
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
        </>
        )}
        </SemesterPicker>
      </div>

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
