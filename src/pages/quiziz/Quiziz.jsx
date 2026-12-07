// src/pages/quiziz/Quiziz.jsx — route: /quiziz
// Beranda (/quiziz tanpa parameter ?view=) HANYA menampilkan:
//   1. Hero singkat (1-2 paragraf) yang menjelaskan cara kerja web ruang belajar ini.
//   2. Grid/card navigasi besar ke 5 pintu utama: Materi, Latsol, UTS, UAS, dan Anatomy Lab.
// Daftar katalog mata kuliah (Materi & Latsol) ditampilkan saat pengguna membuka halaman Materi (/quiziz?view=materi)
// atau halaman Latsol (/quiziz?view=quiz) — tidak ada data mata kuliah/soal yang dihapus.
import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import SubjectComments from '../../components/SubjectComments';
import SaranWebsite from '../../components/SaranWebsite';
import useQuizAuth from '../../components/quiz/useQuizAuth';
import QuizShell from '../../components/quiz/QuizShell';
import KomdasUasUrgentBanner from '../../components/quiz/KomdasUasUrgentBanner';
import { DailyStreakCard } from '../../components/quiz/DailyStreakWidget';
import { CourseRow, FilterChips, SearchButton, UasRow } from '../../components/quiz/Catalog';
import { FILTERS, SUBJECTS } from '../../data/quiziz/registry';
import { FILTER_VIEW, PATHS, filterFromView } from '../../data/quiziz/routes';
import { openBeginnerTutorial } from '../../components/quiz/tutorialBus';
import { isValidAnfisCode, writeAnfisUnlocked } from '../../lib/anfisAccess';
import '../../styles/quizUas.css';

const BERANDA_CARDS = [
  {
    id: 'materi',
    title: 'Materi Kuliah & Praktikum',
    badge: '8 Mata Kuliah',
    icon: 'fa-book-open',
    to: PATHS.berandaMateri,
    desc: 'Baca rangkuman modul per pertemuan (TM) dan modul praktikum lengkap dengan navigasi bab, pencarian cepat, serta mode cetak/PDF.',
    cta: 'Buka Daftar Materi',
  },
  {
    id: 'latsol',
    title: 'Latihan Soal (Latsol)',
    badge: 'Per-TM & Paket',
    icon: 'fa-list-check',
    to: PATHS.latsolLama,
    desc: 'Kerjakan latihan soal interaktif per mata kuliah dengan pembahasan langsung, sistem pengulangan 2× untuk soal salah, dan opsi cetak offline.',
    cta: 'Buka Daftar Latsol',
  },
  {
    id: 'uts',
    title: 'Bank Soal UTS',
    badge: '750 Soal',
    icon: 'fa-box-archive',
    to: PATHS.uasUts,
    desc: 'Arsip lengkap persiapan dan latihan UTS untuk IBD (250 soal), Komdas TM 1–7 (200 soal), Kesehatan Global (150 soal), dan FTK BAB 1–6 (150 soal).',
    cta: 'Masuk Halaman UTS',
  },
  {
    id: 'uas',
    title: 'Pusat Persiapan UAS',
    badge: 'Countdown & Kisi-Kisi',
    icon: 'fa-graduation-cap',
    to: PATHS.uas,
    desc: 'Pantau jadwal countdown UAS 8 mata kuliah, kerjakan paket sesuai kisi-kisi (Komdas 60 Soal Kisi-Kisi Resmi + TM 9–14, FTK TM 6–14, IBD, KDK), dan simulasi OSCE.',
    cta: 'Masuk Pusat UAS',
    featured: true,
  },
  {
    id: 'anatomy',
    title: 'Anatomy Lab 3D',
    badge: '11 Sistem · 3D Per-Organ',
    icon: 'fa-cube',
    to: PATHS.anatomyLab,
    desc: 'Eksplorasi model anatomi 3D per-bagian yang ringan, fisiologi dinamis, biologi sel, kamus istilah Latin, flashcard, dan latihan Tebak Organ 3D.',
    cta: 'Buka Anatomy Lab',
    featured: true,
  },
];

export default function Quiziz() {
  const user = useQuizAuth();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [prodiCode, setProdiCode] = useState('');
  const [prodiErr, setProdiErr] = useState('');
  const viewParam = params.get('view');
  const isBerandaRoot = !viewParam;

  const handleProdiCodeSubmit = (e) => {
    e.preventDefault();
    if (isValidAnfisCode(prodiCode)) {
      writeAnfisUnlocked(true);
      setProdiErr('');
      navigate(PATHS.anfis);
      return;
    }
    setProdiErr('Kode akses salah.');
  };

  const filter = filterFromView(viewParam);
  const activeFilterObj = FILTERS.find((f) => f.id === filter) || FILTERS[0];
  const rows = SUBJECTS.filter(activeFilterObj.test);

  const setFilter = (id) => {
    const mapped = FILTER_VIEW[id];
    setParams({ view: mapped || 'all' }, { replace: true });
  };

  // 1) Tampilan Beranda (/quiziz): Pengumuman UAS Komdas + Hero singkat + Streak Harian Pico + Grid Navigasi Besar ke 5 menu utama
  if (isBerandaRoot) {
    return (
      <QuizShell maxWidth={1180}>
        <div className="qz-home">
          <KomdasUasUrgentBanner />

          <section className="qz-beranda-hero" aria-labelledby="qz-beranda-heading">
            <span className="qz-beranda-kicker">
              <i className="fa-solid fa-compass" aria-hidden="true" /> SynnnW Quiziz · Ruang Belajar Terpadu
            </span>
            <h1 id="qz-beranda-heading" className="qz-beranda-title">
              Satu pintu untuk baca materi, latihan soal, persiapan UTS/UAS, dan eksplorasi Anatomy Lab 3D.
            </h1>
            <div className="qz-beranda-copy">
              <p>
                Website ini dirancang supaya kamu bisa belajar secara bertahap tanpa terdistraksi tumpukan daftar yang berantakan.
                Mulai dari membaca modul kuliah dan praktikum di halaman <strong>Materi</strong>, menguji pemahaman lewat{' '}
                <strong>Latsol</strong> interaktif dengan pengulangan otomatis untuk soal yang masih keliru, hingga mencetak
                paket soal ke PDF lengkap dengan kunci jawaban untuk belajar offline.
              </p>
              <p>
                Untuk persiapan ujian semester, gunakan halaman khusus <strong>UTS</strong> dan <strong>UAS</strong> yang sudah
                dikelompokkan sesuai kisi-kisi pertemuan, atau buka <strong>Anatomy Lab</strong> untuk memutar model 3D per-organ,
                biologi sel, dan fisiologi secara langsung di browser.
              </p>
            </div>
            <div className="qz-beranda-actions">
              <button
                type="button"
                className="qz-btn qz-btn-primary"
                onClick={() => openBeginnerTutorial(0)}
              >
                <i className="fa-solid fa-compass" aria-hidden="true" />
                Tutorial Cara Pakai (Pemula)
              </button>
              <Link to={PATHS.berandaMateri} className="qz-btn qz-btn-glass" style={{ textDecoration: 'none' }}>
                <i className="fa-solid fa-book-open" aria-hidden="true" />
                Mulai dari Materi
              </Link>
            </div>
          </section>

          <DailyStreakCard user={user} />

          <section aria-label="Menu utama ruang belajar">
            <div className="qz-nav-grid">
              {BERANDA_CARDS.map((card) => (
                <Link
                  key={card.id}
                  to={card.to}
                  data-tour={card.id}
                  className={`qz-nav-card${card.featured ? ' qz-nav-card--featured' : ''}`}
                >
                  <div>
                    <div className="qz-nav-card-top">
                      <span className="qz-nav-card-ico" aria-hidden="true">
                        <i className={`fa-solid ${card.icon}`} />
                      </span>
                      <span className="qz-nav-card-badge">{card.badge}</span>
                    </div>
                    <h2 className="qz-nav-card-title">{card.title}</h2>
                    <p className="qz-nav-card-desc">{card.desc}</p>
                  </div>
                  <span className="qz-nav-card-cta">
                    {card.cta} <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </span>
                </Link>
              ))}

              {/* Card minimalis kode akses prodi lain (tanpa penjelasan) */}
              <article className="qz-nav-card qz-nav-card--code" aria-label="Akses kode prodi lain">
                <div>
                  <div className="qz-nav-card-top">
                    <span className="qz-nav-card-ico" aria-hidden="true">
                      <i className="fa-solid fa-lock" />
                    </span>
                    <span className="qz-nav-card-badge">Prodi Lain</span>
                  </div>
                  <h2 className="qz-nav-card-title">Akses Kode</h2>
                </div>
                <form className="qz-code-form" onSubmit={handleProdiCodeSubmit} noValidate>
                  <label htmlFor="qz-prodi-code" className="sr-only">
                    Masukkan kode akses
                  </label>
                  <div className="qz-code-row">
                    <input
                      id="qz-prodi-code"
                      type="password"
                      inputMode="numeric"
                      autoComplete="off"
                      maxLength={12}
                      placeholder="Kode akses"
                      className="qz-code-input"
                      value={prodiCode}
                      onChange={(e) => {
                        setProdiCode(e.target.value);
                        if (prodiErr) setProdiErr('');
                      }}
                    />
                    <button type="submit" className="qz-btn qz-btn-primary qz-code-btn">
                      Masuk
                    </button>
                  </div>
                  {prodiErr && (
                    <p className="qz-code-err" role="alert">
                      {prodiErr}
                    </p>
                  )}
                </form>
              </article>
            </div>
          </section>
        </div>
      </QuizShell>
    );
  }

  // 2) Tampilan Halaman Materi (/quiziz?view=materi) atau Latsol (/quiziz?view=quiz)
  const isLatsolView = filter === 'latsol';
  const catalogHeading = isLatsolView
    ? 'Daftar Latihan Soal (Latsol)'
    : filter === 'praktikum'
      ? 'Daftar Modul Praktikum'
      : 'Daftar Materi Kuliah & Praktikum';
  const catalogLead = isLatsolView
    ? 'Pilih mata kuliah untuk langsung mengerjakan latihan soal per-TM, paket 150/50 soal, atau cetak PDF untuk dikerjakan offline.'
    : 'Pilih mata kuliah untuk membuka rangkuman materi kuliah, modul praktikum, atau masuk ke Anatomy Lab 3D.';

  return (
    <QuizShell maxWidth={1180}>
      <div className="qz-home">
        <KomdasUasUrgentBanner compact />

        <section className="qz-catalog" aria-labelledby="qz-catalog-title">
          <div className="qz-catalog-head">
            <div>
              <h1 id="qz-catalog-title" className="qz-catalog-title">{catalogHeading}</h1>
              <p className="qz-catalog-lead">{catalogLead}</p>
            </div>
            <SearchButton />
          </div>
          <FilterChips value={filter} onChange={setFilter} />
          <p className="qz-aibar">
            <i className="fa-solid fa-robot" aria-hidden="true" />
            <span>
              <b>Disclaimer AI:</b> semua soal, penjelasan, dan penyusunan materi dibuat dengan bantuan AI. Gunakan sebagai bahan latihan mandiri, bukan pengganti materi resmi dari dosen pengampu.
            </span>
          </p>
          <ul className="qz-rows">
            {rows.map((s) => <CourseRow key={s.slug} subject={s} filter={filter} />)}
            {filter === 'semua' && <UasRow />}
          </ul>
        </section>

        <div className="qz-section"><SubjectComments subjectKey="quizizLatsol" user={user} /></div>
        <div className="qz-section"><SaranWebsite user={user} /></div>
      </div>
    </QuizShell>
  );
}
