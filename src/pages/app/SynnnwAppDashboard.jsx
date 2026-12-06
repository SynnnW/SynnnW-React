// src/pages/app/SynnnwAppDashboard.jsx — route: /app
// Dashboard pintar SynnnW Studio App:
//   - Tamu: sambutan Pico, tombol Login fleksibel, Daily Streak, & kartu pintasan Quiziz / 26Menfess / Anatomy 3D
//   - Client: switcher "Ringkasan App" & "Panel Client" penuh langsung di dalam shell aplikasi
//   - Admin (aldokraksaan@gmail.com): switcher "Ringkasan App", "Panel Admin", & "Panel Client"
import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { buildLoginUrl } from '@/lib/authRedirect';
import { readQuizProfile } from '@/lib/quizProfile';
import Mascot from '@/components/mascot/Mascot';
import { DailyStreakCard } from '@/components/quiz/DailyStreakWidget';
import { openBeginnerTutorial } from '@/components/quiz/tutorialBus';
import PWAInstallButton from '@/components/app/PWAInstallButton';

const ClientDashboard = lazy(() => import('../ClientDashboard'));
const AdminDashboard = lazy(() => import('../AdminDashboard'));

const ADMIN_EMAIL = 'aldokraksaan@gmail.com';

export default function SynnnwAppDashboard({ user }) {
  const isSignedIn = Boolean(user && !user.isAnonymous);
  const isAdmin = isSignedIn && user.email === ADMIN_EMAIL;
  const profile = isSignedIn ? readQuizProfile(user) : null;
  const displayName = isSignedIn
    ? (profile?.displayName || user.displayName || user.email?.split('@')[0] || 'Pengguna')
    : 'Sobat SynnnW';

  const [view, setView] = useState('ringkasan'); // 'ringkasan' | 'admin' | 'client'
  const loginHref = buildLoginUrl({ next: '/app', from: 'app' });

  useEffect(() => {
    document.title = 'SynnnW Studio App';
  }, []);

  const activeView = !isSignedIn
    ? 'ringkasan'
    : view === 'admin' && !isAdmin
      ? 'ringkasan'
      : view;

  return (
    <div className="sw-dash">
      {/* ── Hero Sambutan + Status Akun ── */}
      <section className="sw-dash-hero" aria-label="Ringkasan akun SynnnW Studio">
        <div className="sw-dash-hero-copy">
          <span className="sw-dash-kicker">
            {isAdmin
              ? `Admin Studio · ${user.email}`
              : isSignedIn
                ? `Client & Mahasiswa · ${user.email}`
                : 'Mode Tamu · Login kapan saja dari sini atau sidebar'}
          </span>
          <h1 className="sw-dash-title">
            {isSignedIn ? `Halo, ${displayName}` : 'Selamat datang di SynnnW Studio'}
          </h1>
          <p className="sw-dash-lead">
            {isAdmin
              ? 'Semua kontrol Studio, Quiziz, Anatomy 3D, dan 26Menfess terkumpul rapi dalam satu aplikasi.'
              : isSignedIn
                ? 'Akses cepat Dashboard Client, latihan soal & materi Quiziz, Streak harian, hingga 26Menfess tanpa halaman yang berantakan.'
                : 'Kamu bisa langsung belajar di Quiziz, jaga Streak harian, atau intip 26Menfess sebagai Tamu—lalu masuk akun kapan pun untuk sinkronisasi & dashboard pribadi.'}
          </p>

          <div className="sw-dash-hero-actions">
            {!isSignedIn ? (
              <Link to={loginHref} data-tour="app-auth" className="sw-primary-btn">
                <i className="fa-solid fa-right-to-bracket" aria-hidden="true" /> Masuk Akun Sekarang
              </Link>
            ) : (
              <button
                type="button"
                data-tour="app-auth"
                className="sw-primary-btn"
                onClick={() => setView(isAdmin ? (activeView === 'admin' ? 'ringkasan' : 'admin') : (activeView === 'client' ? 'ringkasan' : 'client'))}
              >
                <i className={`fa-solid ${activeView === 'ringkasan' ? 'fa-sliders' : 'fa-table-cells-large'}`} aria-hidden="true" />
                {activeView === 'ringkasan'
                  ? (isAdmin ? 'Buka Panel Admin' : 'Buka Panel Client')
                  : 'Kembali ke Ringkasan'}
              </button>
            )}
            <PWAInstallButton variant="card" />
            <button
              type="button"
              className="sw-ghost-btn"
              onClick={() => openBeginnerTutorial(0)}
              style={{ minHeight: 42, padding: '0 16px' }}
            >
              <i className="fa-solid fa-compass" aria-hidden="true" /> Panduan Pemula
            </button>
          </div>
        </div>

        <div className="sw-dash-mascot" title="Pico siap menemani!">
          <Mascot mood={isSignedIn ? 'happy' : 'wave'} size="sm" />
        </div>
      </section>

      {/* ── Switcher Tab untuk Pengguna yang Sudah Login ── */}
      {isSignedIn && (
        <div className="sw-dash-tabs" role="tablist" aria-label="Tampilan Dashboard">
          <button
            type="button"
            role="tab"
            aria-selected={activeView === 'ringkasan'}
            className={`sw-dash-tab${activeView === 'ringkasan' ? ' is-active' : ''}`}
            onClick={() => setView('ringkasan')}
          >
            Ringkasan App
          </button>
          {isAdmin && (
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'admin'}
              className={`sw-dash-tab${activeView === 'admin' ? ' is-active' : ''}`}
              onClick={() => setView('admin')}
            >
              Panel Admin
            </button>
          )}
          <button
            type="button"
            role="tab"
            aria-selected={activeView === 'client'}
            className={`sw-dash-tab${activeView === 'client' ? ' is-active' : ''}`}
            onClick={() => setView('client')}
          >
            Panel Client
          </button>
        </div>
      )}

      {/* ── Isi Tab Aktif ── */}
      {activeView === 'ringkasan' && (
        <>
          <DailyStreakCard user={user} />

          <section aria-labelledby="sw-modules-heading">
            <div className="sw-dash-section-head">
              <h2 id="sw-modules-heading">Ruang Utama</h2>
              <span>Pindah cepat lewat sidebar atau tab bawah</span>
            </div>

            <div className="sw-module-grid" style={{ marginTop: 12 }}>
              <Link to="/app/quiziz" data-tour="app-quiziz" className="sw-module-card">
                <div className="sw-module-ico">
                  <i className="fa-solid fa-graduation-cap" aria-hidden="true" />
                </div>
                <strong>Quiziz &amp; Materi</strong>
                <p>Latihan soal CBT, ringkasan materi per bab, Print PDF offline, Pico AI, dan Pusat UAS.</p>
                <span className="sw-module-meta">
                  Buka Quiziz <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </span>
              </Link>

              <Link to="/app/menfess" data-tour="app-menfess" className="sw-module-card">
                <div className="sw-module-ico">
                  <i className="fa-solid fa-paper-plane" aria-hidden="true" />
                </div>
                <strong>26Menfess</strong>
                <p>Baca feed menfess angkatan, kirim pesan anonim, pantau riwayat, atau kelola moderasi.</p>
                <span className="sw-module-meta">
                  Buka 26Menfess <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </span>
              </Link>

              <Link to="/app/anatomy" data-tour="app-anatomy" className="sw-module-card">
                <div className="sw-module-ico">
                  <i className="fa-solid fa-cube" aria-hidden="true" />
                </div>
                <strong>Anatomy Structured (Beta)</strong>
                <p>Eksplorasi model 3D anatomi tubuh manusia (Pria &amp; Wanita), kamus istilah, flashcard, dan simulasi ujian.</p>
                <span className="sw-module-meta">
                  Buka Lab 3D <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </section>
        </>
      )}

      {activeView === 'admin' && isAdmin && (
        <div className="sw-embedded-panel">
          <Suspense fallback={<div className="sw-dash-lead" style={{ padding: 24 }}>Memuat Panel Admin…</div>}>
            <AdminDashboard />
          </Suspense>
        </div>
      )}

      {activeView === 'client' && isSignedIn && (
        <div className="sw-embedded-panel">
          <Suspense fallback={<div className="sw-dash-lead" style={{ padding: 24 }}>Memuat Panel Client…</div>}>
            <ClientDashboard />
          </Suspense>
        </div>
      )}
    </div>
  );
}
