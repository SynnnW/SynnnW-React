// src/components/quiz/AiDisclaimer.jsx
// Komponen disclaimer AI ringan yang dipakai bersama lintas halaman Latsol Quiziz.
// Dipisahkan dari QuizBahasaInggris.jsx agar import AiDisclaimer tidak menarik seluruh bank soal Bahasa Inggris.
import { useState } from 'react';

export function AiDisclaimer({ tutorName = 'Ns Leo' } = {}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="qz-disclaimer">
      <span className="qz-dc-icon"><i className="fa-solid fa-robot" aria-hidden="true" /></span>
      <div>
        <h4 style={{ display: 'inline', marginRight: 4 }}>Disclaimer AI:</h4>
        <span>
          Semua soal, penjelasan, dan penyusunan materi di sini
          dibuat dengan bantuan AI, sesuai PPT Kelas D &amp; Jadwal Kelas D/{tutorName}.{' '}
        </span>
        <button type="button" onClick={() => setOpen((o) => !o)}>
          {open ? 'Tutup ▲' : 'Baca selengkapnya ▼'}
        </button>
        {open && (
          <p style={{ margin: '0.5rem 0 0', lineHeight: 1.55 }}>
            Soal-soal ini merupakan bahan latihan mandiri, <em>bukan</em> soal resmi dari dosen.
            Validasi ulang dengan materi &amp; catatan dosen pengampumu. Ada soal yang kurang tepat?
            Laporkan lewat fitur saran di halaman Quiziz.
          </p>
        )}
      </div>
    </div>
  );
}

export default AiDisclaimer;
