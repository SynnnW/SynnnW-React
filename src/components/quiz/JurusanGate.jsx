// src/components/quiz/JurusanGate.jsx
// Gerbang Pilih Jurusan (Ilmu Keperawatan atau Gizi Klinik) sebelum masuk Beranda Quiziz pertama kali.
// Pilihan disimpan di profil Quiziz (Supabase user_metadata + localStorage) dan bisa diganti kapan saja di Profil.
import { useState } from 'react';
import { QUIZ_JURUSAN_OPTIONS, saveSelectedJurusan } from '@/lib/quizProfile';

export default function JurusanGate({ user, onSelect }) {
  const [busyId, setBusyId] = useState('');
  const [err, setErr] = useState('');

  async function handleChoose(id) {
    if (busyId) return;
    setBusyId(id);
    setErr('');
    try {
      const saved = await saveSelectedJurusan(user, id);
      onSelect?.(saved);
    } catch (e) {
      setErr(e?.message || 'Gagal nyimpen pilihan jurusan. Coba klik lagi ya.');
      setBusyId('');
    }
  }

  return (
    <section className="qz-jurusan-gate" aria-labelledby="qz-jurusan-heading">
      <div className="qz-beranda-hero qz-jurusan-hero">
        <span className="qz-beranda-kicker">
          <i className="fa-solid fa-compass" aria-hidden="true" /> Pilih Jurusan Dulu Ya
        </span>
        <h1 id="qz-jurusan-heading" className="qz-beranda-title">
          Kamu mau masuk ruang belajar jurusan mana?
        </h1>
        <div className="qz-beranda-copy">
          <p>
            Pilih jurusanmu sekarang biar Beranda Quiziz langsung nampilin mata kuliah, materi, latsol, UTS, dan UAS yang pas buat kamu.
            Tenang aja, kalau suatu saat mau pindah jurusan, kamu tetap bisa ganti kapan aja lewat halaman <strong>Profil</strong>.
          </p>
        </div>
      </div>

      {err && <p className="qg-err" role="alert">{err}</p>}

      <div className="qz-jurusan-grid" role="list">
        {QUIZ_JURUSAN_OPTIONS.map((opt) => {
          const isLoading = busyId === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="listitem"
              disabled={Boolean(busyId)}
              onClick={() => handleChoose(opt.id)}
              className="qz-nav-card qz-nav-card--featured qz-jurusan-card"
            >
              <div>
                <div className="qz-nav-card-top">
                  <span className="qz-nav-card-ico" aria-hidden="true">
                    <i className={`fa-solid ${opt.icon}`} />
                  </span>
                  <span className="qz-nav-card-badge">{opt.kicker}</span>
                </div>
                <h2 className="qz-nav-card-title">{opt.label}</h2>
                <p className="qz-nav-card-desc">{opt.desc}</p>
              </div>
              <span className="qz-nav-card-cta">
                {isLoading ? 'Menyiapkan ruang belajar…' : `Masuk ${opt.label}`}{' '}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
