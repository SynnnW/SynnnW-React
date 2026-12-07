// src/pages/quiziz/QuizProfil.jsx — route: /quiziz/profil
// Halaman profil khusus area Quiziz: pengguna dapat mengubah Nama Tampilan (dipakai di ranking semua latsol),
// Kelas (otomatis sinkron dengan Sesi 1/2 UAS), NIM, Program Studi/Angkatan, dan Bio/Target Belajar.
// Foto profil dikunci (mengikuti akun Google / avatar bawaan) dan tidak dapat diganti.
import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import { DailyStreakCard } from '../../components/quiz/DailyStreakWidget';
import { ADMIN_EMAIL } from '../../components/quiz/useQuizAuth';
import { useQuizSession } from '../../components/quiz/quizOnboarding';
import { signOut } from '@/lib/authCompat';
import { buildLoginUrl } from '@/lib/authRedirect';
import { isGoogleQuizUser } from '@/lib/quizAuth';
import {
  QUIZ_KELAS_OPTIONS,
  readQuizProfile,
  saveQuizProfile,
} from '@/lib/quizProfile';
import { PATHS } from '../../data/quiziz/routes';
import '../../styles/quizUas.css';

export default function QuizProfil() {
  const { ready, user } = useQuizSession();
  const isSignedIn = isGoogleQuizUser(user);
  const isAdmin = isSignedIn && user.email === ADMIN_EMAIL;

  useEffect(() => {
    document.title = 'Profil Quiziz · SynnnW';
  }, []);

  if (!ready) {
    return (
      <QuizShell maxWidth={960}>
        <div className="qz-state" role="status">
          <p className="qz-state-text">Memuat profil…</p>
        </div>
      </QuizShell>
    );
  }

  if (!isSignedIn) {
    return <Navigate to={buildLoginUrl({ next: PATHS.profil, from: 'quiziz' })} replace />;
  }

  return <QuizProfilForm key={user.uid} user={user} isAdmin={isAdmin} />;
}

function QuizProfilForm({ user, isAdmin }) {
  const navigate = useNavigate();
  const initial = readQuizProfile(user);

  const [displayName, setDisplayName] = useState(initial.displayName);
  const [kelas, setKelas] = useState(initial.kelas);
  const [nim, setNim] = useState(initial.nim);
  const [prodi, setProdi] = useState(initial.prodi || 'Ilmu Keperawatan · 2026');
  const [bio, setBio] = useState(initial.bio);

  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: '', text: '' });
    try {
      const saved = await saveQuizProfile(user, { displayName, kelas, nim, prodi, bio });
      setDisplayName(saved.displayName);
      setKelas(saved.kelas);
      setNim(saved.nim);
      setProdi(saved.prodi);
      setBio(saved.bio);
      setStatus({
        type: 'ok',
        text: 'Profil Quiziz berhasil disimpan! Nama & kelas terbaru langsung aktif di ranking semua latsol.',
      });
    } catch (err) {
      setStatus({ type: 'err', text: err?.message || 'Gagal menyimpan profil. Coba lagi sebentar.' });
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate(PATHS.uas, { replace: true });
  };

  const previewName = (displayName || user.displayName || 'Peserta').trim();
  const initials = previewName.slice(0, 2).toUpperCase();
  const sesiHint = kelas === 'A' || kelas === 'B'
    ? 'Otomatis disetel ke Sesi 1 UAS (Kelas A & B)'
    : kelas === 'C' || kelas === 'D'
      ? 'Otomatis disetel ke Sesi 2 UAS (Kelas C & D)'
      : 'Pilih kelasmu agar sesi countdown UAS otomatis menyesuaikan';

  return (
    <QuizShell maxWidth={980}>
      <div className="uas-page">
        {/* ── Header Profil ── */}
        <section className="uas-hero-card">
          <div className="uas-sec-head">
            <div>
              <span className="uas-hero-kicker">
                <i className="fa-solid fa-id-card" aria-hidden="true" /> Quiziz · Profil Akun
              </span>
              <h1 className="uas-hero-title">Profil Quiziz</h1>
              <p className="uas-hero-lead">
                Ubah nama tampilan, kelas, NIM, prodi, atau target belajarmu di sini. Nama &amp; kelas yang kamu simpan dipakai di seluruh papan ranking per-latsol.
              </p>
            </div>
            <div className="uas-hero-actions">
              <Link to={PATHS.uas} className="qz-row-link">← Pusat UAS</Link>
              {isAdmin && (
                <Link to="/admin-dashboard" className="qz-btn qz-btn-primary">
                  <i className="fa-solid fa-shield-halved" aria-hidden="true" /> Panel Admin
                </Link>
              )}
            </div>
          </div>
        </section>

        <DailyStreakCard user={user} />

        {/* ── Grid 2 Kolom: Kartu Identitas (Foto Terkunci) + Form Edit ── */}
        <div className="qzp-grid">
          <aside className="qzp-side">
            <div className="qzp-card">
              <div className="qzp-avatar-wrap">
                <div className="qzp-avatar" aria-label="Foto profil akun (terkunci)">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt={previewName} referrerPolicy="no-referrer" />
                  ) : (
                    <span>{initials}</span>
                  )}
                  <span className="qzp-avatar-lock" title="Foto profil tidak dapat diubah">
                    <i className="fa-solid fa-lock" aria-hidden="true" />
                  </span>
                </div>
                <div className="qzp-identity">
                  <h2>{previewName}</h2>
                  <p className="qzp-email">{user.email}</p>
                  <div className="qzp-badges">
                    <span className={`uas-pill${isAdmin ? ' uas-pill--accent' : ''}`}>
                      {isAdmin ? 'Admin' : 'Mahasiswa'}
                    </span>
                    {kelas && <span className="uas-pill">Kelas {kelas}</span>}
                  </div>
                </div>
              </div>

              <div className="qzp-lock-note">
                <i className="fa-solid fa-circle-info" aria-hidden="true" />
                <span>
                  <strong>Foto profil dikunci.</strong> Foto mengikuti akun Google / avatar bawaan dan tidak dapat diganti dari halaman ini.
                </span>
              </div>

              {/* Preview tampilan di papan ranking latsol */}
              <div className="qzp-preview">
                <span className="qzp-preview-label">Pratinjau di Ranking Latsol</span>
                <div className="qzp-preview-row">
                  <span className="qzp-preview-rank">#1</span>
                  <div className="qzp-preview-av">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="" referrerPolicy="no-referrer" />
                    ) : (
                      initials
                    )}
                  </div>
                  <div className="qzp-preview-info">
                    <strong>
                      {previewName}
                      {kelas ? <span className="qzp-kelas-tag">Kelas {kelas}</span> : null}
                    </strong>
                    <small>{bio || prodi || 'Siap menghadapi UAS'}</small>
                  </div>
                  <span className="qzp-preview-score">98</span>
                </div>
              </div>

              <div className="qzp-side-actions">
                <Link to="/Dashboard" className="qz-row-link">
                  <i className="fa-solid fa-gauge" aria-hidden="true" /> Dashboard Utama
                </Link>
                <button type="button" className="qz-row-link qzp-signout" onClick={handleSignOut}>
                  <i className="fa-solid fa-right-from-bracket" aria-hidden="true" /> Keluar Akun
                </button>
              </div>
            </div>
          </aside>

          {/* ── Form Edit Profil (Semua field kecuali foto) ── */}
          <form className="qzp-card qzp-form" onSubmit={handleSubmit}>
            <div className="qzp-form-head">
              <h2>Edit Informasi Profil</h2>
              <p>Perubahan langsung tersimpan ke akunmu tanpa mengubah data ranking atau peran admin.</p>
            </div>

            <div className="qzp-field">
              <label htmlFor="qzp-name">Nama Tampilan (di Quiziz &amp; Ranking) *</label>
              <input
                id="qzp-name"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                maxLength={24}
                minLength={2}
                required
                placeholder="Contoh: Aldo Leo"
                disabled={saving}
              />
              <small>2–24 karakter. Dipakai pada seluruh papan ranking setiap latsol.</small>
            </div>

            <div className="qzp-field">
              <span className="qzp-label">Kelas</span>
              <div className="qzp-kelas-grid" role="group" aria-label="Pilih kelas">
                {QUIZ_KELAS_OPTIONS.map((k) => (
                  <button
                    key={k}
                    type="button"
                    className="qzp-kelas-btn"
                    aria-pressed={kelas === k}
                    onClick={() => setKelas(kelas === k ? '' : k)}
                    disabled={saving}
                  >
                    {k === 'Lainnya' ? k : `Kelas ${k}`}
                  </button>
                ))}
              </div>
              <small>{sesiHint}</small>
            </div>

            <div className="qzp-field-row">
              <div className="qzp-field">
                <label htmlFor="qzp-nim">NIM (Opsional)</label>
                <input
                  id="qzp-nim"
                  type="text"
                  value={nim}
                  onChange={(e) => setNim(e.target.value)}
                  maxLength={24}
                  placeholder="Contoh: 262310101001"
                  disabled={saving}
                />
              </div>
              <div className="qzp-field">
                <label htmlFor="qzp-prodi">Program Studi / Angkatan</label>
                <input
                  id="qzp-prodi"
                  type="text"
                  value={prodi}
                  onChange={(e) => setProdi(e.target.value)}
                  maxLength={48}
                  placeholder="Ilmu Keperawatan · 2026"
                  disabled={saving}
                />
              </div>
            </div>

            <div className="qzp-field">
              <label htmlFor="qzp-bio">Bio Singkat / Target Belajar (Opsional)</label>
              <textarea
                id="qzp-bio"
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                maxLength={140}
                placeholder="Contoh: Target UAS FTK & IBD di atas 90!"
                disabled={saving}
              />
              <small>{bio.length}/140 karakter</small>
            </div>

            {status.text && (
              <div
                className={`qzp-alert ${status.type === 'ok' ? 'qzp-alert--ok' : 'qzp-alert--err'}`}
                role={status.type === 'err' ? 'alert' : 'status'}
              >
                <i className={`fa-solid ${status.type === 'ok' ? 'fa-circle-check' : 'fa-circle-exclamation'}`} aria-hidden="true" />
                <span>{status.text}</span>
              </div>
            )}

            <div className="qzp-form-actions">
              <button type="submit" className="qz-btn qz-btn-primary" disabled={saving}>
                <i className={`fa-solid ${saving ? 'fa-spinner fa-spin' : 'fa-floppy-disk'}`} aria-hidden="true" />
                {saving ? 'Menyimpan…' : 'Simpan Profil'}
              </button>
              <Link to={PATHS.beranda} className="qz-row-link">Kembali ke Quiziz</Link>
            </div>
          </form>
        </div>
      </div>
    </QuizShell>
  );
}
