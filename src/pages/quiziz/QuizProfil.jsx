// src/pages/quiziz/QuizProfil.jsx — route: /quiziz/profil
// Halaman profil khusus area Quiziz:
//   - Sub-tab 1 "Profil & Border": Nama Tampilan, Jurusan (Ilmu Keperawatan / Gizi Klinik), Universitas (UNEJ / Polije),
//     Kelas (otomatis sinkron Sesi 1/2 UAS), NIM, Prodi, Bio, Border Avatar, & Riwayat.
//   - Sub-tab 2 "Rapor (Semester 1–8)": Input IPS, SKS, catatan, & daftar nilai mata kuliah per Semester 1 sampai 8
//     yang terpisah rapi dari form identitas akun.
import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import AvatarWithBorder from '../../components/quiz/AvatarWithBorder';
import { DailyStreakCard } from '../../components/quiz/DailyStreakWidget';
import QuizHistoryPanel from '../../components/quiz/QuizHistoryPanel';
import { ADMIN_EMAIL } from '../../components/quiz/useQuizAuth';
import { useQuizSession } from '../../components/quiz/quizOnboarding';
import { signOut } from '@/lib/authCompat';
import { buildLoginUrl } from '@/lib/authRedirect';
import { isGoogleQuizUser } from '@/lib/quizAuth';
import {
  QUIZ_JURUSAN_OPTIONS,
  QUIZ_KELAS_OPTIONS,
  QUIZ_UNIVERSITAS_OPTIONS,
  RAPOR_SEMESTERS,
  normalizeRaporMap,
  readQuizProfile,
  saveAvatarBorder,
  saveQuizProfile,
  saveQuizRapor,
} from '@/lib/quizProfile';
import {
  STREAK_EVENT,
  readDailyStreak,
  syncDailyStreakFromCloud,
} from '@/lib/dailyStreak';
import {
  AVATAR_BORDERS,
  extractBorderProgress,
  getAvatarBorderMeta,
  isAvatarBorderUnlocked,
  resolveEquippedAvatarBorder,
} from '@/lib/avatarBorders';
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

  const [activeTab, setActiveTab] = useState('profil'); // 'profil' | 'rapor'

  // Field profil akun
  const [displayName, setDisplayName] = useState(initial.displayName);
  const [jurusan, setJurusan] = useState(initial.jurusan || 'keperawatan');
  const [universitas, setUniversitas] = useState(initial.universitas || '');
  const [kelas, setKelas] = useState(initial.kelas);
  const [nim, setNim] = useState(initial.nim);
  const [prodi, setProdi] = useState(initial.prodi || '');
  const [bio, setBio] = useState(initial.bio);
  const [avatarBorder, setAvatarBorder] = useState(initial.avatarBorder || 'none');

  // State khusus sub-tab Rapor (Semester 1–8)
  const [rapor, setRapor] = useState(() => normalizeRaporMap(initial.rapor));
  const [activeSem, setActiveSem] = useState(1);
  const [raporSaving, setRaporSaving] = useState(false);
  const [raporStatus, setRaporStatus] = useState({ type: '', text: '' });

  const [streak, setStreak] = useState(() => readDailyStreak(user));
  const [borderSavingId, setBorderSavingId] = useState(null);
  const [borderMsg, setBorderMsg] = useState({ type: '', text: '' });

  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  useEffect(() => {
    let alive = true;
    const refresh = () => { if (alive) setStreak(readDailyStreak(user)); };
    window.addEventListener(STREAK_EVENT, refresh);
    window.addEventListener('storage', refresh);
    syncDailyStreakFromCloud(user).then((next) => {
      if (alive && next) setStreak(next);
    });
    return () => {
      alive = false;
      window.removeEventListener(STREAK_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [user]);

  const progress = useMemo(() => extractBorderProgress(streak), [streak]);
  const unlockCtx = useMemo(
    () => ({ maxStreak: progress.maxStreak, isAdmin, reachedDec18: progress.reachedDec18 }),
    [progress.maxStreak, progress.reachedDec18, isAdmin]
  );

  const equippedBorder = resolveEquippedAvatarBorder(avatarBorder, unlockCtx);
  const equippedBorderMeta = getAvatarBorderMeta(equippedBorder);

  const unlockedCount = useMemo(
    () => AVATAR_BORDERS.filter((b) => isAvatarBorderUnlocked(b.id, unlockCtx)).length,
    [unlockCtx]
  );

  // Ringkasan IPK & total SKS dari Rapor Semester 1–8
  const raporSummary = useMemo(() => {
    let ipsSum = 0;
    let ipsCount = 0;
    let totalSks = 0;
    for (const s of RAPOR_SEMESTERS) {
      const entry = rapor[String(s)];
      const ipsVal = parseFloat(String(entry?.ips || '').replace(',', '.'));
      if (Number.isFinite(ipsVal) && ipsVal > 0 && ipsVal <= 4) {
        ipsSum += ipsVal;
        ipsCount += 1;
      }
      const sksVal = parseInt(entry?.sks || '0', 10);
      if (Number.isFinite(sksVal) && sksVal > 0) totalSks += sksVal;
    }
    return {
      ipk: ipsCount > 0 ? (ipsSum / ipsCount).toFixed(2) : '—',
      filledSemesters: ipsCount,
      totalSks,
    };
  }, [rapor]);

  const curSemKey = String(activeSem);
  const curSemEntry = rapor[curSemKey] || { ips: '', sks: '', catatan: '', items: [] };

  const updateSemField = (field, value) => {
    setRapor((prev) => ({
      ...prev,
      [curSemKey]: {
        ...(prev[curSemKey] || { ips: '', sks: '', catatan: '', items: [] }),
        [field]: value,
      },
    }));
    setRaporStatus({ type: '', text: '' });
  };

  const addSemCourseRow = () => {
    const nextItems = [...(curSemEntry.items || []), { matkul: '', nilai: '' }];
    updateSemField('items', nextItems);
  };

  const updateSemCourseRow = (idx, field, val) => {
    const nextItems = (curSemEntry.items || []).map((row, i) => (i === idx ? { ...row, [field]: val } : row));
    updateSemField('items', nextItems);
  };

  const removeSemCourseRow = (idx) => {
    const nextItems = (curSemEntry.items || []).filter((_, i) => i !== idx);
    updateSemField('items', nextItems);
  };

  const handleSaveRapor = async (e) => {
    e.preventDefault();
    setRaporSaving(true);
    setRaporStatus({ type: '', text: '' });
    try {
      const saved = await saveQuizRapor(user, rapor);
      setRapor(normalizeRaporMap(saved.rapor));
      setRaporStatus({
        type: 'ok',
        text: `Rapor Semester ${activeSem} udah kesimpan ke akunmu!`,
      });
    } catch (err) {
      setRaporStatus({
        type: 'err',
        text: err?.message || 'Gagal nyimpen rapor. Cek koneksi lalu coba lagi ya.',
      });
    } finally {
      setRaporSaving(false);
    }
  };

  const handleSelectBorder = async (border) => {
    const unlocked = isAvatarBorderUnlocked(border.id, unlockCtx);
    if (!unlocked) return;
    if (equippedBorder === border.id) return;

    setAvatarBorder(border.id);
    setBorderSavingId(border.id);
    setBorderMsg({ type: '', text: '' });
    try {
      await saveAvatarBorder(user, border.id);
      setBorderMsg({
        type: 'ok',
        text: `Border "${border.name}" berhasil dipasang ke foto profil Google-mu.`,
      });
    } catch (err) {
      setBorderMsg({
        type: 'err',
        text: err?.message || 'Border terpasang di perangkat ini, tapi gagal sinkron ke cloud.',
      });
    } finally {
      setBorderSavingId(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: '', text: '' });
    try {
      const saved = await saveQuizProfile(user, {
        displayName,
        jurusan,
        universitas,
        kelas,
        nim,
        prodi,
        bio,
        rapor,
        avatarBorder: equippedBorder,
      });
      setDisplayName(saved.displayName);
      setJurusan(saved.jurusan || 'keperawatan');
      setUniversitas(saved.universitas || '');
      setKelas(saved.kelas);
      setNim(saved.nim);
      setProdi(saved.prodi);
      setBio(saved.bio);
      setAvatarBorder(saved.avatarBorder);
      setStatus({
        type: 'ok',
        text: 'Profil berhasil disimpan! Nama, jurusan, kampus, kelas, dan border terbaru langsung aktif.',
      });
    } catch (err) {
      setStatus({ type: 'err', text: err?.message || 'Gagal menyimpan profil. Coba lagi sebentar ya.' });
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate(PATHS.beranda, { replace: true });
  };

  const previewName = (displayName || user.displayName || 'Peserta').trim();
  const activeJurusanLabel = QUIZ_JURUSAN_OPTIONS.find((j) => j.id === jurusan)?.label || 'Ilmu Keperawatan';
  const sesiHint = kelas === 'A' || kelas === 'B'
    ? 'Otomatis disetel ke Sesi 1 UAS (Kelas A & B)'
    : kelas === 'C' || kelas === 'D'
      ? 'Otomatis disetel ke Sesi 2 UAS (Kelas C & D)'
      : 'Pilih kelasmu biar sesi countdown UAS otomatis nyinkron';

  return (
    <QuizShell maxWidth={980}>
      <div className="uas-page">
        {/* ── Header Profil ── */}
        <section className="uas-hero-card">
          <div className="uas-sec-head">
            <div>
              <span className="uas-hero-kicker">
                <i className="fa-solid fa-id-card" aria-hidden="true" /> 1 Akun SynnnW · Profil &amp; Rapor
              </span>
              <h1 className="uas-hero-title">Profil Quiziz</h1>
              <p className="uas-hero-lead">
                Atur nama, jurusan, kampus, kelas, dan border avatar kamu di sini — plus simpan catatan nilai kuliah di sub-tab <strong>Rapor (Semester 1–8)</strong> yang terpisah rapi.
              </p>
            </div>
            <div className="uas-hero-actions">
              <Link to={PATHS.riwayat} className="qz-row-link">
                <i className="fa-solid fa-clock-rotate-left" aria-hidden="true" /> Riwayat &amp; Refleksi
              </Link>
              <Link to={PATHS.beranda} className="qz-row-link">← Beranda Quiziz</Link>
              {isAdmin && (
                <Link to="/admin-dashboard" className="qz-btn qz-btn-primary">
                  <i className="fa-solid fa-shield-halved" aria-hidden="true" /> Panel Admin
                </Link>
              )}
            </div>
          </div>

          {/* Switcher Sub-Tab: pisahkan Profil Akun vs Rapor Semester 1–8 */}
          <div className="qzp-subtabs" role="tablist" aria-label="Bagian halaman profil">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'profil'}
              className={`qzp-subtab${activeTab === 'profil' ? ' is-active' : ''}`}
              onClick={() => setActiveTab('profil')}
            >
              <i className="fa-solid fa-user-pen" aria-hidden="true" />
              <span>Profil &amp; Border</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'rapor'}
              className={`qzp-subtab${activeTab === 'rapor' ? ' is-active' : ''}`}
              onClick={() => setActiveTab('rapor')}
            >
              <i className="fa-solid fa-book-bookmark" aria-hidden="true" />
              <span>Rapor (Semester 1–8)</span>
            </button>
          </div>
        </section>

        {activeTab === 'rapor' ? (
          /* ── SUB-TAB KHUSUS: RAPOR SEMESTER 1–8 ── */
          <section className="qzp-rapor-wrap" aria-labelledby="qzp-rapor-heading">
            <div className="qzp-card qzp-rapor-summary">
              <div>
                <h2 id="qzp-rapor-heading">Rapor Nilai Semester 1–8</h2>
                <p>Catat IPS, total SKS, dan nilai mata kuliah tiap semester supaya progres kuliahmu rapi di satu tempat.</p>
              </div>
              <div className="qzp-rapor-kpis">
                <div className="qzp-rapor-kpi">
                  <span>Rata-rata IPK</span>
                  <strong>{raporSummary.ipk}</strong>
                </div>
                <div className="qzp-rapor-kpi">
                  <span>Semester Terisi</span>
                  <strong>{raporSummary.filledSemesters} / 8</strong>
                </div>
                <div className="qzp-rapor-kpi">
                  <span>Total SKS</span>
                  <strong>{raporSummary.totalSks}</strong>
                </div>
              </div>
            </div>

            {/* Pemilih Semester 1–8 */}
            <div className="qzp-rapor-sem-bar" role="tablist" aria-label="Pilih semester rapor">
              {RAPOR_SEMESTERS.map((s) => {
                const filled = Boolean(rapor[String(s)]?.ips || (rapor[String(s)]?.items || []).length > 0);
                return (
                  <button
                    key={s}
                    type="button"
                    role="tab"
                    aria-selected={activeSem === s}
                    className={`qzp-rapor-sem-btn${activeSem === s ? ' is-active' : ''}${filled ? ' has-data' : ''}`}
                    onClick={() => { setActiveSem(s); setRaporStatus({ type: '', text: '' }); }}
                  >
                    <span>Sem {s}</span>
                    {rapor[String(s)]?.ips && <small>IPS {rapor[String(s)].ips}</small>}
                  </button>
                );
              })}
            </div>

            <form className="qzp-card qzp-form" onSubmit={handleSaveRapor}>
              <div className="qzp-form-head">
                <h2>Input Nilai · Semester {activeSem}</h2>
                <p>Data rapor ini terpisah dari profil akun dan langsung tersimpan ke akun SynnnW kamu.</p>
              </div>

              <div className="qzp-field-row">
                <div className="qzp-field">
                  <label htmlFor="qzp-rapor-ips">IPS Semester {activeSem}</label>
                  <input
                    id="qzp-rapor-ips"
                    type="text"
                    inputMode="decimal"
                    value={curSemEntry.ips}
                    onChange={(e) => updateSemField('ips', e.target.value)}
                    placeholder="Contoh: 3.85"
                    maxLength={6}
                    disabled={raporSaving}
                  />
                </div>
                <div className="qzp-field">
                  <label htmlFor="qzp-rapor-sks">Jumlah SKS Diambil</label>
                  <input
                    id="qzp-rapor-sks"
                    type="text"
                    inputMode="numeric"
                    value={curSemEntry.sks}
                    onChange={(e) => updateSemField('sks', e.target.value.replace(/[^0-9]/g, ''))}
                    placeholder="Contoh: 20"
                    maxLength={4}
                    disabled={raporSaving}
                  />
                </div>
              </div>

              <div className="qzp-field">
                <div className="qzp-rapor-course-head">
                  <span className="qzp-label">Daftar Nilai Mata Kuliah (Opsional)</span>
                  <button
                    type="button"
                    className="qz-row-link"
                    onClick={addSemCourseRow}
                    disabled={raporSaving || (curSemEntry.items || []).length >= 16}
                  >
                    <i className="fa-solid fa-plus" aria-hidden="true" /> Tambah Matkul
                  </button>
                </div>

                {(curSemEntry.items || []).length === 0 ? (
                  <p className="qzp-rapor-empty">
                    Belum ada baris mata kuliah di Semester {activeSem}. Klik <strong>Tambah Matkul</strong> kalau mau catat nilai per mata kuliah.
                  </p>
                ) : (
                  <div className="qzp-rapor-rows">
                    {curSemEntry.items.map((row, idx) => (
                      <div key={idx} className="qzp-rapor-row">
                        <input
                          type="text"
                          value={row.matkul}
                          onChange={(e) => updateSemCourseRow(idx, 'matkul', e.target.value)}
                          placeholder="Nama mata kuliah (mis. IBD)"
                          maxLength={48}
                          disabled={raporSaving}
                        />
                        <input
                          type="text"
                          value={row.nilai}
                          onChange={(e) => updateSemCourseRow(idx, 'nilai', e.target.value)}
                          placeholder="Nilai (A / 88)"
                          maxLength={8}
                          className="qzp-rapor-grade-inp"
                          disabled={raporSaving}
                        />
                        <button
                          type="button"
                          className="qzp-rapor-del"
                          onClick={() => removeSemCourseRow(idx)}
                          aria-label="Hapus baris mata kuliah"
                          disabled={raporSaving}
                        >
                          <i className="fa-solid fa-trash" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="qzp-field">
                <label htmlFor="qzp-rapor-note">Catatan / Refleksi Semester {activeSem} (Opsional)</label>
                <textarea
                  id="qzp-rapor-note"
                  rows={2}
                  value={curSemEntry.catatan}
                  onChange={(e) => updateSemField('catatan', e.target.value)}
                  maxLength={160}
                  placeholder="Contoh: Fokus ningkatin praktikum dan latsol sebelum UTS."
                  disabled={raporSaving}
                />
              </div>

              {raporStatus.text && (
                <div
                  className={`qzp-alert ${raporStatus.type === 'ok' ? 'qzp-alert--ok' : 'qzp-alert--err'}`}
                  role={raporStatus.type === 'err' ? 'alert' : 'status'}
                >
                  <i className={`fa-solid ${raporStatus.type === 'ok' ? 'fa-circle-check' : 'fa-circle-exclamation'}`} aria-hidden="true" />
                  <span>{raporStatus.text}</span>
                </div>
              )}

              <div className="qzp-form-actions">
                <button type="submit" className="qz-btn qz-btn-primary" disabled={raporSaving}>
                  <i className={`fa-solid ${raporSaving ? 'fa-spinner fa-spin' : 'fa-floppy-disk'}`} aria-hidden="true" />
                  {raporSaving ? 'Menyimpan…' : `Simpan Rapor Semester ${activeSem}`}
                </button>
              </div>
            </form>
          </section>
        ) : (
          /* ── SUB-TAB 1: PROFIL AKUN, JURUSAN, UNIVERSITAS, BORDER & RIWAYAT ── */
          <>
            <DailyStreakCard user={user} />

            {/* ── Koleksi Border Foto Profil ── */}
            <section className="qzp-border-section" aria-labelledby="qzp-border-heading">
              <div className="qzp-border-head">
                <div>
                  <h2 id="qzp-border-heading">Border Foto Profil</h2>
                  <p>
                    Pasang bingkai di sekeliling foto Google-mu. Ada 2 border yang terkunci (terbuka di 7 hari &amp; 10 hari api streak) plus 1 border khusus Admin.
                  </p>
                </div>
                <span className="qzp-border-summary">
                  {unlockedCount} / {AVATAR_BORDERS.length} terbuka · Rekor api {progress.maxStreak} hari
                </span>
              </div>

              <div className="qzp-border-grid" role="radiogroup" aria-label="Pilih border avatar">
                {AVATAR_BORDERS.map((border) => {
                  const unlocked = isAvatarBorderUnlocked(border.id, unlockCtx);
                  const selected = equippedBorder === border.id;
                  const isBusy = borderSavingId === border.id;

                  const reqDays = border.requiredDays || 0;
                  const currentDays = Math.min(progress.maxStreak, reqDays);
                  const pct = reqDays > 0 ? Math.min(100, Math.round((currentDays / reqDays) * 100)) : 100;

                  let statusText = 'Terbuka · Klik untuk pakai';
                  if (selected) {
                    statusText = isBusy ? 'Menyimpan…' : 'Sedang dipakai';
                  } else if (!unlocked) {
                    if (border.kind === 'admin') {
                      statusText = 'Terkunci · Khusus Admin';
                    } else {
                      statusText = `Terkunci · ${currentDays}/${reqDays} hari api`;
                    }
                  }

                  return (
                    <button
                      key={border.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      disabled={!unlocked || Boolean(borderSavingId)}
                      className={`qzp-border-item${selected ? ' is-selected' : ''}${!unlocked ? ' is-locked' : ''}`}
                      onClick={() => handleSelectBorder(border)}
                    >
                      {selected ? (
                        <span className="qzp-border-check" aria-hidden="true">
                          <i className="fa-solid fa-check" />
                        </span>
                      ) : !unlocked ? (
                        <span className="qzp-border-lock-veil" aria-hidden="true">
                          <i className="fa-solid fa-lock" />
                        </span>
                      ) : null}

                      <AvatarWithBorder
                        photoURL={user.photoURL}
                        name={previewName}
                        borderId={border.id}
                        size="md"
                        showCornerBadge={border.id !== 'none'}
                      />

                      <div>
                        <div className="qzp-border-name">{border.name}</div>
                        <div className="qzp-border-sub">{border.subtitle}</div>
                      </div>

                      <div
                        className={`qzp-border-req${unlocked ? ' is-unlocked' : ''}${border.kind === 'admin' && unlocked ? ' is-admin' : ''}`}
                      >
                        <span>{statusText}</span>
                        {border.kind === 'streak' && !unlocked && (
                          <div className="qzp-border-bar" aria-hidden="true">
                            <span style={{ width: `${pct}%` }} />
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {borderMsg.text && (
                <div
                  className={`qzp-alert ${borderMsg.type === 'ok' ? 'qzp-alert--ok' : 'qzp-alert--err'}`}
                  role={borderMsg.type === 'err' ? 'alert' : 'status'}
                >
                  <i className={`fa-solid ${borderMsg.type === 'ok' ? 'fa-circle-check' : 'fa-circle-exclamation'}`} aria-hidden="true" />
                  <span>{borderMsg.text}</span>
                </div>
              )}
            </section>

            {/* ── Grid 2 Kolom: Kartu Identitas + Form Edit ── */}
            <div className="qzp-grid">
              <aside className="qzp-side">
                <div className="qzp-card">
                  <div className="qzp-avatar-wrap">
                    <AvatarWithBorder
                      photoURL={user.photoURL}
                      name={previewName}
                      borderId={equippedBorder}
                      size="lg"
                      showCornerBadge
                      showGoogleLock
                      ariaLabel={`Foto profil ${previewName} dengan border ${equippedBorderMeta.name}`}
                    />
                    <div className="qzp-identity">
                      <h2>{previewName}</h2>
                      <p className="qzp-email">{user.email}</p>
                      <p className="qzp-email" style={{ marginTop: 6 }}>
                        {isAdmin ? 'Admin' : activeJurusanLabel}
                        {kelas ? ` · Kelas ${kelas}` : ''}
                        {universitas ? ` · ${universitas}` : ''}
                      </p>
                    </div>
                  </div>

                  <div className="qzp-lock-note">
                    <i className="fa-solid fa-circle-info" aria-hidden="true" />
                    <span>
                      <strong>Foto profil dari Google.</strong> Foto &amp; nama akunmu otomatis konsisten dipakai di Quiziz, 26Menfess, dan Dashboard SynnnW.
                    </span>
                  </div>

                  <div className="qzp-preview">
                    <span className="qzp-preview-label">Pratinjau di Ranking Latsol</span>
                    <div className="qzp-preview-row">
                      <span className="qzp-preview-rank">#1</span>
                      <AvatarWithBorder
                        photoURL={user.photoURL}
                        name={previewName}
                        borderId={equippedBorder}
                        size="sm"
                      />
                      <div className="qzp-preview-info">
                        <strong>
                          {previewName}
                          {kelas ? <span className="qzp-kelas-tag">Kelas {kelas}</span> : null}
                        </strong>
                        <small>{bio || prodi || activeJurusanLabel}</small>
                      </div>
                      <span className="qzp-preview-score">98</span>
                    </div>
                  </div>

                  <div className="qzp-side-actions">
                    <Link to="/app" className="qz-row-link">
                      <i className="fa-solid fa-table-cells-large" aria-hidden="true" /> Portal SynnnW
                    </Link>
                    <button type="button" className="qz-row-link qzp-signout" onClick={handleSignOut}>
                      <i className="fa-solid fa-right-from-bracket" aria-hidden="true" /> Keluar Akun
                    </button>
                  </div>
                </div>
              </aside>

              {/* ── Form Edit Profil ── */}
              <form className="qzp-card qzp-form" onSubmit={handleSubmit}>
                <div className="qzp-form-head">
                  <h2>Edit Informasi Profil</h2>
                  <p>Perubahan langsung tersimpan ke akunmu tanpa mengubah riwayat ranking atau peran admin.</p>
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
                  <span className="qzp-label">Jurusan Aktif di Quiziz</span>
                  <div className="qzp-kelas-grid" role="group" aria-label="Pilih jurusan Quiziz">
                    {QUIZ_JURUSAN_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className="qzp-kelas-btn"
                        aria-pressed={jurusan === opt.id}
                        onClick={() => setJurusan(opt.id)}
                        disabled={saving}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <small>Menentukan daftar mata kuliah yang tampil di Beranda, MALA, UTS, dan UAS.</small>
                </div>

                <div className="qzp-field">
                  <span className="qzp-label">Universitas / Politeknik</span>
                  <div className="qzp-kelas-grid" role="group" aria-label="Pilih universitas atau politeknik">
                    {QUIZ_UNIVERSITAS_OPTIONS.map((u) => (
                      <button
                        key={u}
                        type="button"
                        className="qzp-kelas-btn"
                        aria-pressed={universitas === u}
                        onClick={() => setUniversitas(u)}
                        disabled={saving}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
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
                    <label htmlFor="qzp-prodi">Program Studi</label>
                    <input
                      id="qzp-prodi"
                      type="text"
                      value={prodi}
                      onChange={(e) => setProdi(e.target.value)}
                      maxLength={48}
                      placeholder="Pilih atau ketik prodi kamu"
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

            {/* ── Riwayat Pengerjaan & Refleksi Soal Salah ── */}
            <div className="qzp-card">
              <QuizHistoryPanel
                user={user}
                compactLimit={6}
                showFullPageLink
                heading="Riwayat Latsol & Refleksi Soal Salah"
                subtitle="Daftar paket soal yang sudah kamu kerjakan. Klik salah satu sesi untuk memeriksa soal yang masih salah dan pembahasannya."
              />
            </div>
          </>
        )}
      </div>
    </QuizShell>
  );
}
