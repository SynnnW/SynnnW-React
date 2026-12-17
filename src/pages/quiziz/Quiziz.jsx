// src/pages/quiziz/Quiziz.jsx — route: /quiziz
// 1.1 Gerbang Pilih Jurusan (Ilmu Keperawatan / Gizi Klinik) sebelum pertama kali masuk Beranda.
// 1.2 Beranda disederhanakan jadi 5 pintu utama: Beranda (hero), MALA (Materi & Latsol), UTS, UAS, dan AI.
//     Anatomy Lab 3D dipindah jadi sub-pintu di dalam MALA (bagian materi IBD).
// 1.3 Lapisan Semester 1–7 saat masuk MALA (Semester 1 tembus ke daftar matkul existing; 2–7 tampilkan "Segera hadir").
//     Template Beranda & MALA dipakai ulang sepenuhnya untuk Keperawatan dan Gizi Klinik — hanya datanya yang berbeda.
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, LayoutGroup } from 'framer-motion';
import { StaggerGroup, StaggerCard } from '../../components/MotionPrimitives';
import SubjectComments from '../../components/SubjectComments';
import SaranWebsite from '../../components/SaranWebsite';
import useQuizAuth from '../../components/quiz/useQuizAuth';
import QuizShell from '../../components/quiz/QuizShell';
import KomdasUasUrgentBanner from '../../components/quiz/KomdasUasUrgentBanner';
import { DailyStreakCard } from '../../components/quiz/DailyStreakWidget';
import { CourseRow, FilterChips, SearchButton, UasRow } from '../../components/quiz/Catalog';
import JurusanGate from '../../components/quiz/JurusanGate';
import SemesterPicker from '../../components/quiz/SemesterPicker';
import { FILTERS, SUBJECTS } from '../../data/quiziz/registry';
import { FILTER_VIEW, PATHS, filterFromView } from '../../data/quiziz/routes';
import { openBeginnerTutorial } from '../../components/quiz/tutorialBus';
import CollapsibleDesc from '../../components/quiz/CollapsibleDesc';
import {
  QUIZ_PROFILE_EVENT,
  readSelectedJurusan,
} from '@/lib/quizProfile';
import '../../styles/quizUas.css';

function buildBerandaCards(jurusan) {
  const isGizi = jurusan === 'gizi-klinik';
  return [
    {
      id: 'mala',
      title: 'MALA',
      sublabel: 'Materi dan Latsol',
      tooltip: 'MALA = Materi dan Latsol (gabungan modul bacaan, praktikum, dan latihan soal)',
      badge: isGizi ? '6 Matkul · 1.100 Soal' : '6 Matkul + Anatomy 3D',
      icon: 'fa-book-open',
      to: PATHS.mala,
      desc: isGizi
        ? 'Satu pintu Materi dan Latsol Prodi Gizi Klinik: Ilmu Bahan Makanan (100 soal), Ilmu Komunikasi (100 soal), Sosioantropologi Gizi (150 soal), IKM (350 soal), Ilmu Gizi (200 soal), dan ANFIS (200 soal).'
        : 'Satu pintu Materi dan Latsol (Materi kuliah, praktikum, latihan soal per-TM, cetak PDF, plus akses Anatomy Lab 3D untuk IBD).',
      cta: 'Buka MALA',
      featured: true,
    },
    {
      id: 'uts',
      title: 'UTS',
      sublabel: 'Arsip & Latihan UTS',
      badge: isGizi ? 'Persiapan UTS' : '750 Soal UTS',
      icon: 'fa-box-archive',
      to: PATHS.uasUts,
      desc: isGizi
        ? 'Kumpulan latihan dan arsip UTS per semester untuk Gizi Klinik — terhubung langsung ke bank soal IKM, Ilmu Gizi & ANFIS.'
        : 'Arsip lengkap persiapan UTS per semester untuk IBD (250 soal), Komdas TM 1–7 (200 soal), KesGlob (150 soal), dan FTK BAB 1–6 (150 soal).',
      cta: 'Masuk UTS',
    },
    {
      id: 'uas',
      title: 'UAS',
      sublabel: 'Pusat Persiapan UAS',
      badge: isGizi ? '6 Matkul · 1.100 Soal' : 'Countdown & Kisi-Kisi',
      icon: 'fa-graduation-cap',
      to: PATHS.uas,
      desc: isGizi
        ? 'Ruang persiapan UAS Prodi Gizi Klinik: Ilmu Bahan Makanan (100 soal), Ilmu Komunikasi (100 soal), Sosioantropologi Gizi (150 soal), IKM (350 soal), Ilmu Gizi (200 soal), & ANFIS (200 soal).'
        : 'Pantau jadwal countdown UAS 6 matkul, kerjakan paket sesuai kisi-kisi (Komdas, FTK, IBD, KDK, KesGlob, B. Inggris), dan simulasi OSCE.',
      cta: 'Masuk UAS',
      featured: true,
    },
    {
      id: 'ai',
      title: 'AI',
      sublabel: 'Asisten Belajar Pico',
      badge: '5 Token / 3 Jam',
      icon: 'fa-sparkles',
      to: PATHS.ai,
      desc: 'Tanya apa aja seputar Keperawatan maupun Gizi Klinik (ADIME, dietetik, TKPI/DBMP, ANFIS), bikin tabel ringkasan, sampai cari letak materi otomatis.',
      cta: 'Buka AI',
    },
  ];
}

const GIZI_MALA_COURSES = [
  {
    id: 'ilmu-bahan-makanan',
    title: 'Ilmu Bahan Makanan (IBM)',
    badge: '100 Soal (70 Belajar + 30 Latihan HOTS) · 8 Materi PPT',
    desc: 'Bank soal 8 PPT kuliah (Minyak & Lemak, Telur, Gula-Sirup-Penyegar, Ikan, Daging, Bumbu & Rempah, Karakter Susu, Susu Gizi Klinik) dengan opsi singkat–panjang seimbang & analisis tiap pilihan.',
    icon: 'fa-flask-vial',
    to: PATHS.ilmuBahanMakanan,
    hubTo: PATHS.giziKlinik,
  },
  {
    id: 'ilmu-komunikasi',
    title: 'Ilmu Komunikasi',
    badge: '100 Soal (70 Belajar + 30 Latihan HOTS) · 6 PPT (131 Slide)',
    desc: 'Bank soal 6 PPT kuliah (Komunikasi Massa, Psikologi Komunikasi, Berpikir Kritis & Problem Solving, Personal Branding, Strategi Belajar, Komunikasi Organisasi) + penampil PDF slide asli.',
    icon: 'fa-comments',
    to: PATHS.ilmuKomunikasi,
    hubTo: PATHS.giziKlinik,
  },
  {
    id: 'sosioantropologi',
    title: 'Sosioantropologi Gizi',
    badge: '150 Soal (100 Belajar + 50 Latihan HOTS) · 92 Slide PPT',
    desc: 'Bank soal 5 PPT kuliah (Tabu Makanan, Nilai Sosial Pangan, Teknologi Pangan, Peranan Keluarga, Perilaku Konsumsi) dengan opsi seimbang & galeri 92 gambar slide PPT.',
    icon: 'fa-people-group',
    to: PATHS.sosioantropologi,
    hubTo: PATHS.giziKlinik,
  },
  {
    id: 'ikm',
    title: 'Ilmu Kesehatan Masyarakat (IKM)',
    badge: '350 Soal · 8 TM · 9 SVG PPT · Materi & Mengingat',
    desc: '8 TM × 25 Soal Per-TM (200) + 100 Latihan Belajar + 50 Ujian Paling Sulit HOTS, lengkap dengan Materi Bacaan 8 Bab, Quick Recall, & analisis opsi A–E.',
    icon: 'fa-hospital-user',
    to: PATHS.ikm,
    materiTo: PATHS.ikmMateri,
    hubTo: PATHS.giziKlinik,
  },
  {
    id: 'ilmu-gizi',
    title: 'Ilmu Gizi',
    badge: '200 Soal · 5 Materi · Ilustrasi SVG · UAS Sem 1',
    desc: 'Air & Mineral Mikro, perhitungan TKPI/DKBM/%BDD & 8 Golongan DBMP, PGS, Label Pangan PerBPOM, serta Triple Burden.',
    icon: 'fa-apple-whole',
    to: PATHS.ilmuGizi,
    hubTo: PATHS.giziKlinik,
  },
  {
    id: 'anfis',
    title: 'Anatomi & Fisiologi (ANFIS)',
    badge: '200 Soal HOTS · 3D & 2D · UAS Sem 1',
    desc: 'Sistem Indera 1 & 2, Reproduksi, Respirasi, Urinaria, Endokrin, serta Praktikum Usus Besar & Histologi.',
    icon: 'fa-heart-pulse',
    to: PATHS.anfis,
    hubTo: PATHS.giziKlinik,
  },
];

export default function Quiziz() {
  const user = useQuizAuth();
  const [params, setParams] = useSearchParams();
  const viewParam = params.get('view');
  const semParam = params.get('sem');
  const parsedSem = semParam ? Number(semParam) : null;
  const selectedSemester = Number.isInteger(parsedSem) && parsedSem >= 1 && parsedSem <= 7 ? parsedSem : null;

  const [jurusan, setJurusan] = useState(() => readSelectedJurusan(user));

  useEffect(() => {
    setJurusan(readSelectedJurusan(user));
  }, [user]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onSync = () => setJurusan(readSelectedJurusan(user));
    window.addEventListener(QUIZ_PROFILE_EVENT, onSync);
    return () => window.removeEventListener(QUIZ_PROFILE_EVENT, onSync);
  }, [user]);

  const isBerandaRoot = !viewParam;
  const isGizi = jurusan === 'gizi-klinik';
  const jurusanLabel = isGizi ? 'Gizi Klinik' : 'Ilmu Keperawatan';

  const filter = filterFromView(viewParam);
  const activeFilterObj = FILTERS.find((f) => f.id === filter) || FILTERS[0];
  const rows = SUBJECTS.filter(activeFilterObj.test);

  const setFilter = (id) => {
    const mapped = FILTER_VIEW[id] || 'mala';
    const nextParams = { view: mapped };
    if (selectedSemester) nextParams.sem = String(selectedSemester);
    setParams(nextParams, { replace: true });
  };

  const handleSelectSemester = (sem) => {
    const nextParams = { view: viewParam || 'mala' };
    if (sem !== null) nextParams.sem = String(sem);
    setParams(nextParams, { replace: false });
  };

  // 0) Gerbang Pilih Jurusan (1.1): tampil sebelum user pertama kali mendarat di Beranda Quiziz
  if (!jurusan) {
    return (
      <QuizShell maxWidth={1020}>
        <JurusanGate user={user} onSelect={(j) => setJurusan(j)} />
      </QuizShell>
    );
  }

  // 1) Tampilan Beranda (/quiziz): Hero singkat (Pintu 1: Beranda) + Streak + 4 Kartu Navigasi (MALA, UTS, UAS, AI)
  if (isBerandaRoot) {
    const cards = buildBerandaCards(jurusan);
    return (
      <QuizShell maxWidth={1180}>
        <div className="qz-home">
          {!isGizi && <KomdasUasUrgentBanner />}

          <section className="qz-beranda-hero" aria-labelledby="qz-beranda-heading">
            <div className="qz-beranda-toprow">
              <span className="qz-beranda-kicker">
                <i className="fa-solid fa-compass" aria-hidden="true" /> SynnnW Quiziz · {jurusanLabel}
              </span>
              <Link to={PATHS.profil} className="qz-jurusan-switch-link" title="Ganti jurusan di halaman Profil">
                <i className="fa-solid fa-repeat" aria-hidden="true" /> Ganti Jurusan
              </Link>
            </div>
            <h1 id="qz-beranda-heading" className="qz-beranda-title">
              Satu ruang belajar rapi buat baca materi, latsol, UTS/UAS, sampai tanya AI.
            </h1>
            <div className="qz-beranda-copy">
              <p>
                Website ini dibuat biar kamu bisa belajar pelan-pelan tanpa pusing sama menu yang rame.
                Semua modul bacaan dan latihan soal sekarang digabung rapi di pintu <strong>MALA</strong>{' '}
                (<em>Materi dan Latsol</em>) — lengkap dengan pembahasan langsung, pengulangan otomatis 2× buat soal yang masih salah, dan opsi cetak PDF.
              </p>
              <p>
                Kalau mau fokus ngebut jelang ujian, langsung lompat ke pintu <strong>UTS</strong> atau <strong>UAS</strong> yang udah disusun per semester,
                atau buka <strong>AI</strong> kapan aja buat nanya konsep yang masih bikin bingung.
              </p>
            </div>
            <div className="qz-beranda-actions">
              <Link to={PATHS.mala} className="qz-btn qz-btn-primary" style={{ textDecoration: 'none' }}>
                <i className="fa-solid fa-book-open" aria-hidden="true" />
                Mulai dari MALA
              </Link>
              <button
                type="button"
                className="qz-btn qz-btn-glass"
                onClick={() => openBeginnerTutorial(0)}
              >
                <i className="fa-solid fa-compass" aria-hidden="true" />
                Panduan Pemula
              </button>
            </div>
          </section>

          <DailyStreakCard user={user} />

          <section aria-label="Pintu utama ruang belajar">
            <StaggerGroup className="qz-nav-grid qz-nav-grid--4" stagger={0.045}>
              {cards.map((card) => (
                <StaggerCard key={card.id} style={{ display: 'flex' }}>
                  <Link
                    to={card.to}
                    data-tour={card.id}
                    title={card.tooltip || undefined}
                    className={`qz-nav-card${card.featured ? ' qz-nav-card--featured' : ''}`}
                    style={{ width: '100%' }}
                  >
                    <div>
                      <div className="qz-nav-card-top">
                        <span className="qz-nav-card-ico" aria-hidden="true">
                          {card.id === 'ai' ? (
                            <span className="qz-ai-monogram">AI</span>
                          ) : (
                            <i className={`fa-solid ${card.icon}`} />
                          )}
                        </span>
                        <span className="qz-nav-card-badge">{card.badge}</span>
                      </div>
                      <h2 className="qz-nav-card-title">{card.title}</h2>
                      {card.sublabel && (
                        <p className="qz-nav-card-sublabel">{card.sublabel}</p>
                      )}
                      <CollapsibleDesc label="Lihat deskripsi" closeLabel="Tutup deskripsi">
                        <p className="qz-nav-card-desc" style={{ margin: 0 }}>{card.desc}</p>
                      </CollapsibleDesc>
                    </div>
                    <span className="qz-nav-card-cta">
                      {card.cta} <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                    </span>
                  </Link>
                </StaggerCard>
              ))}
            </StaggerGroup>
          </section>
        </div>
      </QuizShell>
    );
  }

  // 2) Tampilan MALA (/quiziz?view=mala|materi|quiz|praktikum):
  //    Lapisan Semester 1–7 tampil duluan sebelum masuk daftar mata kuliah!
  const semesterMeta = isGizi
    ? {
        1: {
          badge: '6 Matkul Aktif · 1.100 Soal',
          desc: 'Ilmu Bahan Makanan (100 Soal), Ilmu Komunikasi (100 Soal), Sosioantropologi Gizi (150 Soal), IKM (350 Soal), Ilmu Gizi (200 Soal), & ANFIS (200 Soal).',
        },
      }
    : {
        1: {
          badge: '6 Matkul + Lab 3D',
          desc: 'Komdas, FTK, IBD (+ Anatomy Lab 3D), KesGlob, KDK, dan Bahasa Inggris.',
        },
      };

  return (
    <QuizShell maxWidth={1180}>
      <div className="qz-home">
        {!isGizi && <KomdasUasUrgentBanner compact />}

        <SemesterPicker
          kicker="MALA · Materi dan Latsol"
          title="MALA (Materi dan Latsol)"
          subtitle="MALA adalah singkatan dari Materi dan Latsol — satu tempat untuk baca rangkuman bab, praktikum, latihan soal interaktif, dan Anatomy Lab 3D. Pilih semester dulu ya!"
          jurusanLabel={jurusanLabel}
          activeSemesters={[1]}
          semesterMeta={semesterMeta}
          selectedSemester={selectedSemester}
          onSelectSemester={handleSelectSemester}
        >
          {isGizi ? (
            // Dataset Gizi Klinik memakai layout katalog yang sama persis
            <section className="qz-catalog" aria-labelledby="qz-catalog-title">
              <div className="qz-catalog-head">
                <div>
                  <h1 id="qz-catalog-title" className="qz-catalog-title">
                    MALA Gizi Klinik · Semester 1
                  </h1>
                  <p className="qz-catalog-lead">
                    MALA (Materi dan Latsol) untuk Prodi Gizi Klinik. Buka hub akses kode atau langsung masuk ke bank soal Ilmu Gizi &amp; ANFIS.
                  </p>
                </div>
                <Link to={PATHS.giziKlinik} className="qz-btn qz-btn-primary" style={{ textDecoration: 'none' }}>
                  <i className="fa-solid fa-key" aria-hidden="true" /> Buka Hub &amp; Kode Akses
                </Link>
              </div>

              <ul className="qz-rows">
                {GIZI_MALA_COURSES.map((course) => (
                  <li key={course.id} className="qz-row">
                    <span className="qz-row-ico" aria-hidden="true">
                      <i className={`fa-solid ${course.icon}`} />
                    </span>
                    <div>
                      <h2 className="qz-row-name">{course.title}</h2>
                      <p className="qz-catalog-lead" style={{ marginTop: 4, fontSize: '.85rem' }}>{course.desc}</p>
                      <ul className="qz-row-status">
                        <li className="qz-chip">{course.badge}</li>
                      </ul>
                    </div>
                    <div className="qz-row-actions">
                      <Link to={course.to} className="qz-btn qz-btn-primary">
                        Buka Latsol <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                      </Link>
                      {course.materiTo && (
                        <Link to={course.materiTo} className="qz-row-link">
                          Baca Materi
                        </Link>
                      )}
                      <Link to={course.hubTo} className="qz-row-link">
                        Info &amp; Kode
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ) : (
            // Dataset Ilmu Keperawatan (8 matkul existing + Anatomy Lab 3D sebagai sub-pintu IBD di dalam MALA)
            <section className="qz-catalog" aria-labelledby="qz-catalog-title">
              <div className="qz-catalog-head">
                <div>
                  <h1 id="qz-catalog-title" className="qz-catalog-title">
                    MALA Keperawatan · Semester 1
                  </h1>
                  <p className="qz-catalog-lead">
                    <strong>MALA</strong> (<em>Materi dan Latsol</em>) — pilih mata kuliah buat baca modul per pertemuan, praktikum, atau kerjakan latihan soal interaktif.
                  </p>
                </div>
                <SearchButton />
              </div>

              {/* Sub-pintu Anatomy Lab 3D (bagian dari materi IBD, dipindah ke dalam MALA) */}
              <Link to={PATHS.anatomyLab} className="qz-mala-subdoor" data-tour="anatomy">
                <span className="qz-row-ico" aria-hidden="true">
                  <i className="fa-solid fa-cube" />
                </span>
                <div className="qz-mala-subdoor-body">
                  <span className="qz-nav-card-badge">Bagian Materi IBD · 11 Sistem 3D</span>
                  <h2>Anatomy Lab 3D</h2>
                  <p>
                    Eksplorasi model anatomi 3D per-organ yang ringan, fisiologi dinamis, biologi sel, kamus Latin, flashcard, dan Tebak Organ 3D.
                  </p>
                </div>
                <span className="qz-btn qz-btn-primary">
                  Buka Lab 3D <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </span>
              </Link>

              <FilterChips value={filter} onChange={setFilter} />

              <p className="qz-aibar">
                <i className="fa-solid fa-robot" aria-hidden="true" />
                <span>
                  <b>Disclaimer AI:</b> semua soal, penjelasan, dan penyusunan materi dibuat dengan bantuan AI. Gunakan sebagai bahan latihan mandiri, bukan pengganti materi resmi dari dosen pengampu.
                </span>
              </p>

              <LayoutGroup id="qz-catalog-rows">
                <ul className="qz-rows">
                  <AnimatePresence mode="popLayout">
                    {rows.map((s) => <CourseRow key={s.slug} subject={s} filter={filter} />)}
                    {filter === 'semua' && <UasRow key="__uas_row" />}
                  </AnimatePresence>
                </ul>
              </LayoutGroup>
            </section>
          )}

          <div className="qz-section"><SubjectComments subjectKey="quizizLatsol" user={user} /></div>
          <div className="qz-section"><SaranWebsite user={user} /></div>
        </SemesterPicker>
      </div>
    </QuizShell>
  );
}
