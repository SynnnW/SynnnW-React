// src/pages/quiziz/QuizGiziKlinikHub.jsx — route: /quiziz/gizi-klinik
// Halaman khusus Prodi Gizi Klinik:
//   - Tempat terpusat untuk semua mata kuliah berkode khusus Prodi Gizi Klinik
//   - Semua bank soal di halaman ini memakai kode akses yang sama (200408)
//   - Memuat mata kuliah:
//       1. Anatomi & Fisiologi (ANFIS · 200 Soal HOTS, 7 Bagian, Model 3D & Diagram 2D)
//       2. Ilmu Gizi (200 Soal, 5 Topik Materi, Dilengkapi Ilustrasi SVG Gizi & Klinis)
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import CollapsibleDesc from '../../components/quiz/CollapsibleDesc';
import { ANFIS_200_QUESTIONS, ANFIS_SECTIONS } from '../../data/quiziz/anfis200';
import {
  ILMU_GIZI_200_QUESTIONS,
  ILMU_GIZI_SECTIONS,
  summarizeIlmuGiziVisuals,
} from '../../data/quiziz/ilmuGizi200';
import { PATHS } from '../../data/quiziz/routes';
import {
  isValidAnfisCode,
  readAnfisUnlocked,
  summarizeAnfisVisuals,
  writeAnfisUnlocked,
} from '../../lib/anfisAccess';
import { IKM_AVAILABLE_TM, IKM_TM_META } from '../../data/quiziz/ikm/manifest';
import { IKM_PER_TM_TOTAL } from '../../data/quiziz/ikm/soalPerTm';
import { IKM_UAS_TOTAL } from '../../data/quiziz/ikm/uasIkmBank';
import { SOSIO_DECKS, SOSIO_STATS } from '../../data/quiziz/sosioantropologi';
import { ILKOM_DECKS, ILKOM_STATS } from '../../data/quiziz/ilmuKomunikasi';
import { IBM_DECKS, IBM_STATS } from '../../data/quiziz/ilmuBahanMakanan';
import '../../styles/quizUas.css';

const anfisStats = summarizeAnfisVisuals(ANFIS_200_QUESTIONS);
const giziStats = summarizeIlmuGiziVisuals(ILMU_GIZI_200_QUESTIONS);
const ikmTotalSoal = IKM_PER_TM_TOTAL + IKM_UAS_TOTAL;
const sosioTotalSoal = SOSIO_STATS.totalQuestions;
const ilkomTotalSoal = ILKOM_STATS.totalQuestions;
const ibmTotalSoal = IBM_STATS.totalQuestions;
const totalGiziKlinikSoal =
  ibmTotalSoal +
  ilkomTotalSoal +
  sosioTotalSoal +
  ikmTotalSoal +
  ILMU_GIZI_200_QUESTIONS.length +
  ANFIS_200_QUESTIONS.length;

const GIZI_KLINIK_COURSES = [
  {
    id: 'ilmu-bahan-makanan',
    title: 'Ilmu Bahan Makanan (IBM)',
    kicker: 'Prodi Gizi Klinik · 8 Materi PPT',
    badge: `${ibmTotalSoal} Soal · ${IBM_STATS.totalDecks} PPT`,
    icon: 'fa-flask-vial',
    to: PATHS.ilmuBahanMakanan,
    totalQuestions: ibmTotalSoal,
    visualNote: `Ringkasan terstruktur ${IBM_STATS.totalDecks} PPT (${IBM_STATS.totalSlides} slide) + analisis alasan benar/salah di seluruh 5 pilihan`,
    desc: '70 Soal Belajar rinci dari seluruh 8 PPT perkuliahan + 30 Soal Latihan HOTS (C4–C5) terpisah tanpa duplikasi — mencakup Minyak & Lemak, Karakteristik Telur, Gula-Sirup-Penyegar, Ikan, Daging & PSE/DFD, Bumbu & Rempah, Karakter Susu, serta Susu dalam Gizi Klinik.',
    topics: IBM_DECKS.map((d) => `PPT ${d.number}: ${d.shortTitle}`),
    isNew: true,
    tagLabel: 'BARU · 70 BELAJAR + 30 LATIHAN',
  },
  {
    id: 'ilmu-komunikasi',
    title: 'Ilmu Komunikasi',
    kicker: 'Prodi Gizi Klinik · 6 Materi PPT',
    badge: `${ilkomTotalSoal} Soal · ${ILKOM_STATS.totalSlides} Slide PPT`,
    icon: 'fa-comments',
    to: PATHS.ilmuKomunikasi,
    totalQuestions: ilkomTotalSoal,
    visualNote: `Penampil PDF slide asli & ringkasan ${ILKOM_STATS.totalDecks} PPT (${ILKOM_STATS.totalSlides} slide) + pembahasan tiap opsi A–E`,
    desc: '70 Soal Belajar rinci mencakup seluruh 6 dek PPT kuliah + 30 Soal Latihan HOTS (C4–C5) terpisah — meliputi Komunikasi Massa, Psikologi Komunikasi, Berpikir Kritis & Problem Solving, Personal Branding, Strategi Belajar Efektif, dan Komunikasi Organisasi.',
    topics: ILKOM_DECKS.map((d) => `${d.code}: ${d.shortTitle}`),
    isNew: true,
    tagLabel: 'BARU · 70 BELAJAR + 30 LATIHAN',
  },
  {
    id: 'sosioantropologi',
    title: 'Sosioantropologi Gizi',
    kicker: 'Prodi Gizi Klinik · 5 Materi PPT',
    badge: `${sosioTotalSoal} Soal · ${SOSIO_STATS.totalSlides} Slide PPT`,
    icon: 'fa-people-group',
    to: PATHS.sosioantropologi,
    totalQuestions: sosioTotalSoal,
    visualNote: `Galeri lengkap ${SOSIO_STATS.totalSlides} gambar slide PPT dari 5 PDF kuliah (zoom 220%) + referensi slide langsung di soal`,
    desc: 'Tanpa sekat Per-TM: langsung 100 Soal Belajar & 50 Soal Latihan Sulit HOTS (C4–C5) dengan pengecoh akademik yang menjebak, panjang opsi A–E seimbang, dan analisis tiap opsi dari 5 dek PPT (Tabu Makanan, Nilai Sosial Pangan, Teknologi Pangan, Peranan Keluarga, & Transformasi Perilaku Konsumsi).',
    topics: SOSIO_DECKS.map((d) => `${d.code}: ${d.shortTitle}`),
    isNew: true,
    tagLabel: 'BARU · 150 SOAL + 92 SLIDE PPT',
  },
  {
    id: 'ikm',
    title: 'Ilmu Kesehatan Masyarakat (IKM)',
    kicker: 'UAS Semester 1 · Prodi Gizi Klinik',
    badge: `${ikmTotalSoal} Soal · ${IKM_AVAILABLE_TM.length} TM + Materi`,
    icon: 'fa-hospital-user',
    to: PATHS.ikm,
    totalQuestions: ikmTotalSoal,
    visualNote: '9 diagram SVG PPT interaktif (#facc15), Bacaan Mengingat (Quick Recall), 8 Bab Materi Bacaan & analisis tiap opsi A–E',
    desc: 'Paket lengkap UAS Semester 1 dari 5 PPT Kuliah IKM: 8 TM × 25 Soal (200 Per-TM), 100 Soal Latihan Belajar, & 50 Soal Ujian Paling Sulit HOTS C4–C5 mencakup Manajemen 6M/POACE, Posyandu/ILP, Puskesmas, RS/PGRS/PAGT, Pemberdayaan, Sistem Rujukan, Wabah/AR–CFR/Surveilens, serta Gizi Masyarakat, 1000 HPK, H.L. Blum & GERMAS.',
    topics: IKM_AVAILABLE_TM.map((n) => `TM ${n}: ${IKM_TM_META[n].shortTitle}`),
    isNew: true,
    tagLabel: 'BARU · 350 SOAL + MATERI',
  },
  {
    id: 'ilmu-gizi',
    title: 'Ilmu Gizi',
    kicker: 'UAS Semester 1 · Prodi Gizi Klinik',
    badge: `${ILMU_GIZI_200_QUESTIONS.length} Soal · ${ILMU_GIZI_SECTIONS.length} Materi`,
    icon: 'fa-apple-whole',
    to: PATHS.ilmuGizi,
    totalQuestions: ILMU_GIZI_200_QUESTIONS.length,
    visualNote: `${giziStats.withDiagram} soal dilengkapi ilustrasi SVG vektor bertanda kuning (#facc15)`,
    desc: 'Bank soal UAS Semester 1 mencakup Air & Mineral Mikro, Perhitungan TKPI/DKBM/%BDD & 8 Golongan DBMP, Pedoman Umum Gizi Seimbang (PGS, Tumpeng, Isi Piringku, G4-G1-L5), Informasi Nilai Gizi Label Pangan (PerBPOM 10/2026), serta Triple Burden & Defisiensi Zat Gizi.',
    topics: ILMU_GIZI_SECTIONS.map((s) => `${s.title} (${s.range[1] - s.range[0] + 1})`),
    isNew: false,
  },
  {
    id: 'anfis',
    title: 'Anatomi & Fisiologi (ANFIS)',
    kicker: 'UAS Semester 1 · Prodi Gizi Klinik',
    badge: `${ANFIS_200_QUESTIONS.length} Soal · ${ANFIS_SECTIONS.length} Bagian`,
    icon: 'fa-heart-pulse',
    to: PATHS.anfis,
    totalQuestions: ANFIS_200_QUESTIONS.length,
    visualNote: `${anfisStats.withDiagram} soal dilengkapi model 3D organ & skema anatomi 2D bertanda kuning (#facc15)`,
    desc: 'Bank soal HOTS UAS Semester 1 Anatomi & Fisiologi mencakup Sistem Indera 1 & 2, Sistem Reproduksi, Sistem Respirasi, Sistem Urinaria, Sistem Endokrin, serta Praktikum Usus Besar & Histologi dengan pilihan Mode 3D Interaktif atau Mode Cepat 2D.',
    topics: ANFIS_SECTIONS.map((s) => `${s.title} (${s.range[1] - s.range[0] + 1})`),
    isNew: false,
  },
];

export default function QuizGiziKlinikHub() {
  const navigate = useNavigate();
  const [unlocked, setUnlocked] = useState(() => readAnfisUnlocked());
  const [codeInput, setCodeInput] = useState('');
  const [codeError, setCodeError] = useState('');
  const [pendingCoursePath, setPendingCoursePath] = useState(null);

  const handleUnlockSubmit = (e) => {
    e.preventDefault();
    if (isValidAnfisCode(codeInput)) {
      writeAnfisUnlocked(true);
      setUnlocked(true);
      setCodeError('');
      if (pendingCoursePath) {
        const dest = pendingCoursePath;
        setPendingCoursePath(null);
        navigate(dest);
      }
      return;
    }
    setCodeError('Kode akses salah. Masukkan 6 digit kode khusus Prodi Gizi Klinik.');
  };

  const handleLockAgain = () => {
    writeAnfisUnlocked(false);
    setUnlocked(false);
    setCodeInput('');
    setCodeError('');
    setPendingCoursePath(null);
  };

  const handleCourseAction = (course) => {
    if (unlocked) {
      navigate(course.to);
      return;
    }
    setPendingCoursePath(course.to);
    const inputEl = document.getElementById('gizi-klinik-access-input');
    if (inputEl) inputEl.focus();
  };

  return (
    <QuizShell maxWidth={1260}>
      <div className="anfis-page">
        {/* Hero Prodi Gizi Klinik */}
        <div className="uas-hero-card">
          <div>
            <span className="uas-hero-kicker">
              <i className="fa-solid fa-user-doctor" aria-hidden="true" /> Ruang Khusus · Prodi Gizi Klinik
            </span>
            <h1 className="uas-hero-title">Bank Soal Khusus Prodi Gizi Klinik</h1>
            <CollapsibleDesc label="Lihat rincian halaman" closeLabel="Tutup rincian">
              <p className="uas-hero-lead" style={{ margin: 0 }}>
                Seluruh bank soal pada halaman ini dikhususkan untuk persiapan <strong>Prodi Gizi Klinik</strong> dan dilindungi{' '}
                <strong>kode akses yang sama</strong>. Saat ini tersedia <strong>6 mata kuliah ({totalGiziKlinikSoal.toLocaleString('id-ID')} soal)</strong>: Ilmu Bahan Makanan (100 soal), Ilmu Komunikasi (100 soal), Sosioantropologi Gizi (150 soal + 92 slide PPT), Ilmu Kesehatan Masyarakat (350 soal + materi), Ilmu Gizi (200 soal), dan ANFIS (200 soal).
              </p>
            </CollapsibleDesc>
          </div>
          <div className="uas-hero-actions">
            <Link to={PATHS.ai} className="qz-btn qz-btn-primary" style={{ textDecoration: 'none' }}>
              <i className="fa-solid fa-robot" aria-hidden="true" /> Tanya AI Gizi Klinik
            </Link>
            <Link to={PATHS.beranda} className="qz-row-link">
              ← Kembali ke Beranda
            </Link>
            {unlocked && (
              <button
                type="button"
                className="qz-row-link"
                onClick={handleLockAgain}
              >
                <i className="fa-solid fa-lock" aria-hidden="true" /> Kunci Ulang Kode
              </button>
            )}
          </div>
        </div>

        {/* Panel Kode Akses (dipindahkan dari beranda ke halaman Prodi Gizi Klinik) */}
        <section
          className="anfis-scope-card"
          aria-labelledby="gizi-klinik-code-heading"
          style={{
            borderColor: unlocked
              ? 'color-mix(in srgb, var(--accent-text) 45%, var(--nm-edge))'
              : 'color-mix(in srgb, #eab308 55%, var(--nm-edge))',
          }}
        >
          <div className="uas-sec-head" style={{ alignItems: 'center' }}>
            <div>
              <span className="uas-hero-kicker" style={{ marginBottom: 4 }}>
                <i
                  className={`fa-solid ${unlocked ? 'fa-lock-open' : 'fa-lock'}`}
                  aria-hidden="true"
                />{' '}
                {unlocked ? 'Kode Akses Terverifikasi' : 'Kode Akses Khusus Prodi Gizi Klinik'}
              </span>
              <h2 id="gizi-klinik-code-heading" className="uas-sec-title">
                {unlocked
                  ? 'Semua Mata Kuliah Prodi Gizi Klinik Sudah Terbuka'
                  : pendingCoursePath
                    ? 'Masukkan Kode Akses untuk Membuka Mata Kuliah Ini'
                    : 'Masukkan Kode Akses Prodi Gizi Klinik'}
              </h2>
              <p className="uas-sec-sub">
                {unlocked
                  ? 'Kamu dapat langsung membuka latihan soal Ilmu Bahan Makanan (IBM), Ilmu Komunikasi, Sosioantropologi Gizi, Ilmu Kesehatan Masyarakat (IKM), Ilmu Gizi, maupun Anatomi & Fisiologi (ANFIS) di bawah ini.'
                  : 'Satu kode akses yang sama membuka seluruh bank soal mata kuliah di halaman Prodi Gizi Klinik.'}
              </p>
            </div>
          </div>

          {!unlocked && (
            <form
              className="qz-code-form"
              onSubmit={handleUnlockSubmit}
              noValidate
              style={{ maxWidth: 500 }}
            >
              <label htmlFor="gizi-klinik-access-input" className="sr-only">
                Masukkan kode akses Prodi Gizi Klinik
              </label>
              <div className="qz-code-row" style={{ display: 'flex', gap: 10, alignItems: ' stretch' }}>
                <input
                  id="gizi-klinik-access-input"
                  type="password"
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={12}
                  placeholder="Masukkan 6 digit kode akses…"
                  className="anfis-gate-input"
                  style={{ flex: 1, minHeight: 44, margin: 0, textAlign: 'left', padding: '0 14px', letterSpacing: '0.12em' }}
                  value={codeInput}
                  onChange={(e) => {
                    setCodeInput(e.target.value);
                    if (codeError) setCodeError('');
                  }}
                />
                <button type="submit" className="qz-btn qz-btn-primary qz-code-btn">
                  <i className="fa-solid fa-unlock-keyhole" aria-hidden="true" /> Buka Akses
                </button>
              </div>
              {codeError && (
                <p className="qz-code-err" role="alert">
                  {codeError}
                </p>
              )}
            </form>
          )}
        </section>

        {/* Daftar Mata Kuliah Prodi Gizi Klinik */}
        <section aria-label="Daftar mata kuliah Prodi Gizi Klinik">
          <div className="anfis-mode-grid">
            {GIZI_KLINIK_COURSES.map((course) => (
              <article
                key={course.id}
                className={`anfis-mode-card ${course.isNew ? 'anfis-mode-card--3d' : 'anfis-mode-card--fast'}`}
              >
                <div>
                  <div className="anfis-mode-top">
                    <span className="anfis-mode-ico" aria-hidden="true">
                      <i className={`fa-solid ${course.icon}`} />
                    </span>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                      {course.isNew && (
                        <span
                          className="anfis-mode-tag"
                          style={{
                            background: '#0f172a',
                            color: '#facc15',
                            border: '1px solid #eab308',
                            fontWeight: 700,
                          }}
                        >
                          {course.tagLabel || 'BARU · SVG'}
                        </span>
                      )}
                      <span className="anfis-mode-tag">
                        <i
                          className={`fa-solid ${unlocked ? 'fa-lock-open' : 'fa-key'}`}
                          aria-hidden="true"
                          style={{ marginRight: 5 }}
                        />
                        {course.badge}
                      </span>
                    </div>
                  </div>

                  <h2 className="anfis-mode-title">{course.title}</h2>
                  <CollapsibleDesc label="Lihat deskripsi mata kuliah" closeLabel="Tutup deskripsi">
                    <p className="anfis-mode-desc" style={{ margin: 0 }}>{course.desc}</p>
                  </CollapsibleDesc>

                  <ul className="anfis-mode-list">
                    <li>
                      <i className="fa-solid fa-highlighter" aria-hidden="true" style={{ color: '#eab308' }} />
                      <span>{course.visualNote}</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-layer-group" aria-hidden="true" style={{ color: 'var(--accent-text)' }} />
                      <span>
                        <strong>Cakupan:</strong> {course.topics.join(' · ')}
                      </span>
                    </li>
                    <li>
                      <i className="fa-solid fa-shield-halved" aria-hidden="true" style={{ color: '#eab308' }} />
                      <span>
                        Status:{' '}
                        <strong>
                          {unlocked ? 'Terbuka (Siap Dikerjakan)' : 'Terkunci (Pakai Kode Prodi Gizi Klinik)'}
                        </strong>
                      </span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  className={`qz-btn ${course.isNew ? 'qz-btn-primary' : 'qz-btn-secondary'} anfis-mode-btn`}
                  onClick={() => handleCourseAction(course)}
                >
                  <i
                    className={`fa-solid ${unlocked ? 'fa-arrow-right' : 'fa-lock'}`}
                    aria-hidden="true"
                  />
                  {unlocked
                    ? `Buka ${course.title} (${course.totalQuestions} Soal) →`
                    : `Masukkan Kode untuk Buka ${course.title} →`}
                </button>
              </article>
            ))}
          </div>
        </section>
      </div>
    </QuizShell>
  );
}
