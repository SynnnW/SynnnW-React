// src/pages/quiziz/QuizKuesioner.jsx — route: /quiziz/kuesioner
// Alur onboarding bertahap (step-by-step): data diri (Nama, Kelas, NIM opsional, Prodi manual, Universitas)
// + 3 pertanyaan feedback singkat dalam satu rangkaian layar penuh dengan transisi halus framer-motion.
// Di akhir, tampilkan loading screen PicoStageCard sebelum lanjut ke gerbang pilih jurusan.
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import QuizShell from '../../components/quiz/QuizShell';
import {
  useQuizSession,
  fetchOnboardingStatus,
  saveOnboarding,
  safeNext,
  GATE_ACK_KEY,
  clearFreshQuizLogin,
  dismissOnboardingPrompt,
} from '../../components/quiz/quizOnboarding';
import {
  QUIZ_KELAS_OPTIONS,
  QUIZ_UNIVERSITAS_OPTIONS,
  QUIZ_PRODI_SUGGESTIONS,
  isReservedQuizName,
  parseUnejEmailAutofill,
  readQuizProfile,
  readSelectedJurusan,
  saveQuizProfile,
} from '@/lib/quizProfile';
import { buildLoginUrl } from '@/lib/authRedirect';
import { isGoogleQuizUser } from '@/lib/quizAuth';
import { PicoStageCard } from '@/components/PicoLoader';
import '../../styles/quizGate.css';

const Q1 = [
  ['pas', 'Udah pas, nggak ada masalah'],
  ['meleset', 'Ada beberapa jawaban yang meleset'],
  ['ragu', 'Kurang yakin / nggak terlalu merhatiin'],
];
const Q2 = [
  ['luas', 'Udah luas, hampir semua kebahas'],
  ['lumayan', 'Lumayan, tapi ada bagian yang kelewat'],
  ['sedikit', 'Masih sedikit, banyak yang belum kesentuh'],
];
const Q3 = [
  ['ux', 'Tampilan/UX'],
  ['materi', 'Materi belum lengkap'],
  ['soal', 'Soal kurang variatif'],
  ['performa', 'Performa/loading'],
  ['lainnya', 'Lainnya'],
];

const STEPS = [
  { id: 'nama', label: 'Nama', kicker: 'Langkah 1 · Kenalan dulu' },
  { id: 'kelas', label: 'Kelas', kicker: 'Langkah 2 · Kelas kamu' },
  { id: 'nim', label: 'NIM', kicker: 'Langkah 3 · Opsional' },
  { id: 'prodi', label: 'Prodi', kicker: 'Langkah 4 · Program studi' },
  { id: 'universitas', label: 'Kampus', kicker: 'Langkah 5 · Asal kampus' },
  { id: 'q1', label: 'Soal', kicker: 'Langkah 6 · Feedback soal' },
  { id: 'q2', label: 'Materi', kicker: 'Langkah 7 · Cakupan materi' },
  { id: 'q3', label: 'Masukan', kicker: 'Langkah 8 · Saran pengembangan' },
];

const SLIDE_VARIANTS = {
  enter: (dir) => ({ opacity: 0, x: dir >= 0 ? 36 : -36 }),
  center: { opacity: 1, x: 0 },
  exit: (dir) => ({ opacity: 0, x: dir >= 0 ? -36 : 36 }),
};

export default function QuizKuesioner() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeNext(params.get('next'));
  const fromInteractivePrompt = params.get('mode') === 'prompt';
  const { ready, user } = useQuizSession();
  const isGoogle = isGoogleQuizUser(user);

  const autofill = useMemo(() => parseUnejEmailAutofill(user?.email), [user?.email]);

  const [stepIdx, setStepIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [initialized, setInitialized] = useState(false);

  // Field data diri
  const [displayName, setDisplayName] = useState('');
  const [kelas, setKelas] = useState('');
  const [nim, setNim] = useState('');
  const [prodi, setProdi] = useState(''); // WAJIB dipilih manual — jangan di-auto-tebak dari NIM
  const [universitas, setUniversitas] = useState('');

  // Field feedback 3 pertanyaan existing
  const [q1, setQ1] = useState('');
  const [q2, setQ2] = useState('');
  const [q3, setQ3] = useState([]);
  const [q3text, setQ3text] = useState('');

  // Status simpan & layar persiapan profil
  const [preparing, setPreparing] = useState(false);
  const [prepPct, setPrepPct] = useState(12);
  const [err, setErr] = useState('');

  useEffect(() => {
    if (!ready || !isGoogle || !user?.uid) return;
    clearFreshQuizLogin();
    fetchOnboardingStatus(user.uid).then((s) => {
      if (s === 'done' || s === 'open') navigate(next, { replace: true });
    });
  }, [ready, isGoogle, user?.uid]); // eslint-disable-line react-hooks/exhaustive-deps

  // Inisialisasi nilai awal (termasuk auto-isi NIM & Universitas dari email @mail.unej.ac.id, TANPA auto-isi Prodi)
  useEffect(() => {
    if (!ready || !user || initialized) return;
    const prof = readQuizProfile(user);
    setDisplayName(prof.displayName || '');
    setKelas(prof.kelas || '');
    setNim(prof.nim || (autofill.matched ? autofill.nim : ''));
    setProdi(prof.prodi || '');
    setUniversitas(prof.universitas || (autofill.matched ? autofill.universitas : ''));
    setInitialized(true);
  }, [ready, user, initialized, autofill]);

  if (!ready) return <div className="qg-loading" role="status">Memeriksa sesi…</div>;
  if (!isGoogle) return <Navigate to={buildLoginUrl({ next, from: 'quiziz' })} replace />;

  const curStep = STEPS[stepIdx];
  const isLastStep = stepIdx === STEPS.length - 1;
  const toggleQ3 = (k) => setQ3((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));

  function validateCurrentStep() {
    const cleanName = displayName.trim().replace(/\s+/g, ' ');
    if (curStep.id === 'nama') {
      if (cleanName.length < 2) return 'Isi nama panggilanmu minimal 2 karakter dulu ya.';
      if (isReservedQuizName(cleanName)) return 'Nama itu udah dicadangin, coba pakai nama lain ya.';
    }
    if (curStep.id === 'kelas' && !kelas) return 'Pilih kelasmu dulu ya.';
    if (curStep.id === 'prodi' && prodi.trim().length < 2) return 'Pilih atau ketik prodi kamu dulu ya.';
    if (curStep.id === 'universitas' && !universitas) return 'Pilih salah satu kampus di bawah dulu ya.';
    if (curStep.id === 'q1' && !q1) return 'Pilih salah satu jawaban dulu ya.';
    if (curStep.id === 'q2' && !q2) return 'Pilih salah satu jawaban dulu ya.';
    if (curStep.id === 'q3' && q3.length === 0 && q3text.trim().length === 0) {
      return 'Pilih minimal satu poin atau tulis saran singkatmu dulu ya.';
    }
    return '';
  }

  function goNext() {
    const problem = validateCurrentStep();
    if (problem) {
      setErr(problem);
      return;
    }
    setErr('');
    if (stepIdx < STEPS.length - 1) {
      setDirection(1);
      setStepIdx((i) => i + 1);
    }
  }

  function goBack() {
    setErr('');
    if (stepIdx > 0) {
      setDirection(-1);
      setStepIdx((i) => i - 1);
    }
  }

  function skipNim() {
    setErr('');
    setNim('');
    setDirection(1);
    setStepIdx((i) => Math.min(STEPS.length - 1, i + 1));
  }

  async function handleFinalSubmit(e) {
    e.preventDefault();
    if (!isLastStep) {
      goNext();
      return;
    }
    const problem = validateCurrentStep();
    if (problem || preparing) {
      if (problem) setErr(problem);
      return;
    }

    setErr('');
    setPreparing(true);
    setPrepPct(20);

    const ticker = window.setInterval(() => {
      setPrepPct((p) => (p < 88 ? p + 7 : p));
    }, 110);

    try {
      const profileDraft = {
        displayName: displayName.trim().replace(/\s+/g, ' '),
        kelas,
        nim: nim.trim(),
        prodi: prodi.trim(),
        universitas,
      };
      await saveQuizProfile(user, profileDraft);
      setPrepPct(78);

      await saveOnboarding(
        user,
        {
          v: 2,
          jawabanSoal: q1,
          cakupanMateri: q2,
          kekurangan: q3,
          kekuranganDetail: q3text.trim().slice(0, 1000),
        },
        { profile: profileDraft }
      );

      try { sessionStorage.removeItem(GATE_ACK_KEY); } catch { /* abaikan */ }

      window.clearInterval(ticker);
      setPrepPct(100);
      const hasJurusan = Boolean(readSelectedJurusan(user));
      const destination = hasJurusan ? next : '/quiziz';
      window.setTimeout(() => {
        // Jika user belum pilih jurusan -> ke /quiziz (Gerbang Pilih Jurusan); jika sudah -> lanjut ke halaman soal/tujuan
        navigate(destination, { replace: true });
      }, 650);
    } catch {
      window.clearInterval(ticker);
      setPreparing(false);
      setErr('Profil dan jawabanmu belum kesimpan. Cek koneksi lalu coba kirim lagi ya.');
    }
  }

  // Loading screen akhir: reuse estetika PicoStageCard dari src/components/PicoLoader.jsx
  if (preparing) {
    return (
      <QuizShell maxWidth={720} variant="focus">
        <div className="qg-prep-screen" role="status" aria-live="polite">
          <PicoStageCard pct={prepPct} phase={prepPct >= 100 ? 'running' : 'jumping'} />
          <h1 className="qg-prep-title">Sedang memasukkan dan menyiapkan profilmu…</h1>
          <p className="qg-prep-sub">
            Tunggu sebentar ya, habis ini kamu tinggal pilih jurusan dan langsung siap belajar!
          </p>
        </div>
      </QuizShell>
    );
  }

  return (
    <QuizShell maxWidth={760} variant="focus">
      <form className="qg-wrap qg-wizard" onSubmit={handleFinalSubmit}>
        {/* Indikator progress dots di atas */}
        <header className="qg-wiz-top">
          <div className="qg-wiz-meta">
            <span className="qg-wiz-kicker">{curStep.kicker}</span>
            <span className="qg-wiz-counter">
              {stepIdx + 1} / {STEPS.length}
            </span>
          </div>
          <div className="qg-wiz-dots" role="tablist" aria-label="Progres onboarding">
            {STEPS.map((st, idx) => (
              <span
                key={st.id}
                className={`qg-wiz-dot${idx === stepIdx ? ' is-current' : idx < stepIdx ? ' is-done' : ''}`}
                title={st.label}
              />
            ))}
          </div>
        </header>

        {/* Area step aktif dengan transisi halus framer-motion */}
        <div className="qg-wiz-stage">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={curStep.id}
              custom={direction}
              variants={SLIDE_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="qg-wiz-card"
            >
              {curStep.id === 'nama' && (
                <>
                  <h1 className="qg-wiz-title">Siapa nama panggilan kamu?</h1>
                  <p className="qg-wiz-desc">
                    Nama ini bakal dipakai di profil Quiziz, leaderboard latihan, dan ruang belajar kamu.
                  </p>
                  <input
                    className="qg-input"
                    type="text"
                    value={displayName}
                    maxLength={24}
                    autoFocus
                    onChange={(e) => { setDisplayName(e.target.value); setErr(''); }}
                    placeholder="Contoh: Raka Pratama"
                    aria-label="Nama tampilan"
                  />
                </>
              )}

              {curStep.id === 'kelas' && (
                <>
                  <h1 className="qg-wiz-title">Kamu dari kelas mana?</h1>
                  <p className="qg-wiz-desc">
                    Kelas juga bantu nyinkronin jadwal sesi ujian kamu otomatis nanti.
                  </p>
                  <div className="qg-choice-grid">
                    {QUIZ_KELAS_OPTIONS.map((k) => (
                      <button
                        key={k}
                        type="button"
                        className={`qg-choice-btn${kelas === k ? ' is-active' : ''}`}
                        onClick={() => { setKelas(k); setErr(''); }}
                        aria-pressed={kelas === k}
                      >
                        {k === 'Lainnya' ? 'Lainnya' : `Kelas ${k}`}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {curStep.id === 'nim' && (
                <>
                  <h1 className="qg-wiz-title">Mau isi NIM sekarang?</h1>
                  <p className="qg-wiz-desc">
                    Bagian ini opsional kok. Kalau lagi malas ngetik atau nggak mau diisi, klik <strong>Lewati</strong> aja.
                  </p>
                  {autofill.matched && (
                    <div className="qg-autofill-note">
                      <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
                      <span>NIM otomatis keisi dari email UNEJ kamu ({user?.email}). Tetap bisa diedit kalau perlu.</span>
                    </div>
                  )}
                  <input
                    className="qg-input"
                    type="text"
                    inputMode="numeric"
                    value={nim}
                    maxLength={24}
                    autoFocus
                    onChange={(e) => { setNim(e.target.value); setErr(''); }}
                    placeholder="Contoh: 262310101001 (opsional)"
                    aria-label="NIM (opsional)"
                  />
                </>
              )}

              {curStep.id === 'prodi' && (
                <>
                  <h1 className="qg-wiz-title">Program studi kamu apa?</h1>
                  <p className="qg-wiz-desc">
                    Pilih langsung dari daftar atau ketik manual nama prodinya — biar profilmu akurat dan nggak ketebak salah.
                  </p>
                  <div className="qg-chip-row">
                    {QUIZ_PRODI_SUGGESTIONS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        className={`qg-chip-btn${prodi === item ? ' is-active' : ''}`}
                        onClick={() => { setProdi(item); setErr(''); }}
                        aria-pressed={prodi === item}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                  <input
                    className="qg-input"
                    type="text"
                    value={prodi}
                    maxLength={48}
                    onChange={(e) => { setProdi(e.target.value); setErr(''); }}
                    placeholder="Atau ketik nama prodi kamu di sini…"
                    aria-label="Program studi"
                  />
                </>
              )}

              {curStep.id === 'universitas' && (
                <>
                  <h1 className="qg-wiz-title">Kamu kuliah di kampus mana?</h1>
                  <p className="qg-wiz-desc">
                    Pilih salah satu dari dua kampus yang didukung di ruang belajar ini.
                  </p>
                  {autofill.matched && (
                    <div className="qg-autofill-note">
                      <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
                      <span>Terdeteksi email @mail.unej.ac.id, jadi Universitas Jember otomatis kepilih.</span>
                    </div>
                  )}
                  <div className="qg-univ-grid">
                    {QUIZ_UNIVERSITAS_OPTIONS.map((u) => (
                      <button
                        key={u}
                        type="button"
                        className={`qg-univ-btn${universitas === u ? ' is-active' : ''}`}
                        onClick={() => { setUniversitas(u); setErr(''); }}
                        aria-pressed={universitas === u}
                      >
                        <i className="fa-solid fa-building-columns" aria-hidden="true" />
                        <span>{u}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {curStep.id === 'q1' && (
                <>
                  <h1 className="qg-wiz-title">Soal-soal Quiziz kemarin, menurutmu gimana dari segi jawabannya?</h1>
                  <p className="qg-wiz-desc">Nggak ada jawaban benar atau salah — santai aja jawabnya.</p>
                  <div className="qg-opt-stack">
                    {Q1.map(([k, t]) => (
                      <label className={`qg-opt${q1 === k ? ' is-checked' : ''}`} key={k}>
                        <input type="radio" name="q1" value={k} checked={q1 === k} onChange={() => { setQ1(k); setErr(''); }} />
                        <span>{t}</span>
                      </label>
                    ))}
                  </div>
                </>
              )}

              {curStep.id === 'q2' && (
                <>
                  <h1 className="qg-wiz-title">Soal kemarin udah nyakup banyak materi atau belum?</h1>
                  <p className="qg-wiz-desc">Biar kami tahu bagian mana yang perlu ditambahin lagi.</p>
                  <div className="qg-opt-stack">
                    {Q2.map(([k, t]) => (
                      <label className={`qg-opt${q2 === k ? ' is-checked' : ''}`} key={k}>
                        <input type="radio" name="q2" value={k} checked={q2 === k} onChange={() => { setQ2(k); setErr(''); }} />
                        <span>{t}</span>
                      </label>
                    ))}
                  </div>
                </>
              )}

              {curStep.id === 'q3' && (
                <>
                  <h1 className="qg-wiz-title">Menurutmu yang masih kurang dari web ini apa?</h1>
                  <p className="qg-wiz-desc">Boleh centang lebih dari satu atau tambahin catatan singkat di bawah.</p>
                  <div className="qg-opt-stack">
                    {Q3.map(([k, t]) => (
                      <label className={`qg-opt${q3.includes(k) ? ' is-checked' : ''}`} key={k}>
                        <input type="checkbox" checked={q3.includes(k)} onChange={() => { toggleQ3(k); setErr(''); }} />
                        <span>{t}</span>
                      </label>
                    ))}
                  </div>
                  <textarea
                    className="qg-text"
                    value={q3text}
                    maxLength={1000}
                    onChange={(e) => { setQ3text(e.target.value); setErr(''); }}
                    placeholder="Detail tambahan (opsional kalau udah milih di atas)"
                    aria-label="Detail tambahan"
                  />
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {err && <p className="qg-err" role="alert">{err}</p>}

        <div className="qg-wiz-actions">
          {stepIdx > 0 ? (
            <button type="button" className="qg-btn-ghost" onClick={goBack}>
              <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Kembali
            </button>
          ) : fromInteractivePrompt ? (
            <button
              type="button"
              className="qg-btn-ghost"
              onClick={() => {
                if (user?.uid) dismissOnboardingPrompt(user.uid);
                navigate(next, { replace: true });
              }}
            >
              Nanti aja, langsung lanjut
            </button>
          ) : (
            <span />
          )}

          <div className="qg-wiz-right">
            {curStep.id === 'nim' && (
              <button type="button" className="qg-btn-ghost" onClick={skipNim}>
                Lewati
              </button>
            )}
            <button className="qg-btn" type="submit">
              {isLastStep ? 'Selesai & Siapkan Profil' : 'Lanjut'}{' '}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </button>
          </div>
        </div>
      </form>
    </QuizShell>
  );
}
