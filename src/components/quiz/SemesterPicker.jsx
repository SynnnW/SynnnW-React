// src/components/quiz/SemesterPicker.jsx
// Lapisan pilihan Semester 1–7 yang dipakai ulang di MALA, UTS, dan UAS untuk kedua jurusan.
// Semester yang punya isi langsung tembus ke konten existing; semester kosong menampilkan state ramah "Segera hadir".
import Mascot from '@/components/mascot/Mascot';

export const QUIZ_SEMESTERS = [1, 2, 3, 4, 5, 6, 7];

export default function SemesterPicker({
  kicker = 'Pilih Semester',
  title,
  subtitle,
  jurusanLabel = 'Ilmu Keperawatan',
  activeSemesters = [1],
  semesterMeta = {},
  selectedSemester = null,
  onSelectSemester,
  children,
}) {
  const activeSet = new Set(activeSemesters);

  // 1) Jika semester sudah dipilih DAN tersedia -> tampilkan bar semester aktif + konten di bawahnya
  if (selectedSemester !== null && activeSet.has(selectedSemester)) {
    return (
      <div className="qz-sem-active-wrap">
        <div className="qz-sem-bar" role="region" aria-label="Semester aktif">
          <div className="qz-sem-bar-info">
            <span className="qz-sem-pill">Semester {selectedSemester}</span>
            <span className="qz-sem-bar-meta">
              {jurusanLabel} · {title}
            </span>
          </div>
          <button
            type="button"
            className="qz-btn qz-btn-glass qz-sem-switch-btn"
            onClick={() => onSelectSemester(null)}
          >
            <i className="fa-solid fa-layer-group" aria-hidden="true" />
            Ganti Semester
          </button>
        </div>
        {children}
      </div>
    );
  }

  // 2) Jika semester sudah dipilih TAPI belum ada isinya -> state ramah "Segera hadir"
  if (selectedSemester !== null && !activeSet.has(selectedSemester)) {
    return (
      <section className="qz-sem-soon" aria-labelledby="qz-sem-soon-title">
        <div className="qz-sem-soon-mascot" aria-hidden="true">
          <Mascot mood="wave" size="sm" />
        </div>
        <span className="qz-nav-card-badge">Semester {selectedSemester} · Segera Hadir</span>
        <h2 id="qz-sem-soon-title" className="qz-sem-soon-title">
          Konten {title} Semester {selectedSemester} lagi disiapin nih!
        </h2>
        <p className="qz-sem-soon-desc">
          Materi dan bank soal untuk <strong>{jurusanLabel} Semester {selectedSemester}</strong> belum diunggah ke ruang ini.
          Sementara itu, kamu bisa buka semester yang sudah aktif buat latihan atau baca materi dulu ya.
        </p>
        <div className="qz-sem-soon-actions">
          <button
            type="button"
            className="qz-btn qz-btn-primary"
            onClick={() => onSelectSemester(null)}
          >
            <i className="fa-solid fa-arrow-left" aria-hidden="true" />
            Pilih Semester Lain
          </button>
          {activeSemesters.length > 0 && (
            <button
              type="button"
              className="qz-btn qz-btn-glass"
              onClick={() => onSelectSemester(activeSemesters[0])}
            >
              Buka Semester {activeSemesters[0]}
            </button>
          )}
        </div>
      </section>
    );
  }

  // 3) Tampilan awal: Grid pilihan Semester 1 sampai Semester 7
  return (
    <section className="qz-sem-picker" aria-labelledby="qz-sem-heading">
      <div className="qz-beranda-hero qz-sem-hero">
        <span className="qz-beranda-kicker">
          <i className="fa-solid fa-layer-group" aria-hidden="true" /> {kicker} · {jurusanLabel}
        </span>
        <h1 id="qz-sem-heading" className="qz-beranda-title">
          {title}
        </h1>
        {subtitle && (
          <div className="qz-beranda-copy">
            <p>{subtitle}</p>
          </div>
        )}
      </div>

      <div className="qz-sem-grid" role="list" aria-label="Daftar Semester 1 sampai 7">
        {QUIZ_SEMESTERS.map((sem) => {
          const isReady = activeSet.has(sem);
          const meta = semesterMeta[sem] || {};
          return (
            <button
              key={sem}
              type="button"
              role="listitem"
              onClick={() => onSelectSemester(sem)}
              className={`qz-sem-card${isReady ? ' qz-sem-card--ready' : ' qz-sem-card--soon'}`}
            >
              <div className="qz-sem-card-top">
                <span className="qz-sem-num">S{sem}</span>
                <span className={`qz-sem-status${isReady ? ' is-ready' : ''}`}>
                  {isReady ? (meta.badge || 'Tersedia') : 'Segera hadir'}
                </span>
              </div>
              <div className="qz-sem-card-body">
                <strong>Semester {sem}</strong>
                <p>
                  {isReady
                    ? (meta.desc || 'Materi & bank soal sudah siap dibuka.')
                    : 'Materi & soal sedang disusun, pantau terus ya.'}
                </p>
              </div>
              <span className="qz-sem-card-cta">
                {isReady ? 'Buka Semester' : 'Lihat Status'}{' '}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
