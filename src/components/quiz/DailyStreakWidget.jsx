// src/components/quiz/DailyStreakWidget.jsx
// Widget Streak Harian ala Duolingo dengan Pico 2D kartun yang bisa emote gerak-gerak sendiri!
// Menyediakan:
//   - <DailyStreakCard />  : kartu streak penuh (Beranda Quiziz, Dashboard App, Profil, dan isi modal)
//   - <StreakNavPill />    : tombol api mungil di topbar QuizShell yang membuka modal streak
// Catatan: Streak TIDAK dinyalakan secara manual, melainkan otomatis menyala saat menekan
// tombol mulai Ujian / Latsol / Simulasi atau membuka / mengecek Materi.
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import MascotSprite from '../mascot/MascotSprite';
import { RollingNumber, MorphBackdrop, MorphDialog } from '../MotionPrimitives';
import {
  STREAK_EVENT,
  getStreakFlameTier,
  getWeekCalendar,
  readDailyStreak,
  syncDailyStreakFromCloud,
} from '../../lib/dailyStreak';
import { PATHS } from '../../data/quiziz/routes';
import { readPetState, savePetState } from '../../lib/learningProgressSync';
import '../../styles/dailyStreak.css';

/* Daftar emote otomatis saat streak HARI INI SUDAH NYALA */
const LIT_EMOTES = [
  { mood: 'fire',      sticker: '🔥', line: 'API NYALA! Streak aman, otak makin encer!' },
  { mood: 'celebrate', sticker: '🎉', line: 'Yeay! Jangan kasih kendor besok ya!' },
  { mood: 'proud',     sticker: '😎', line: 'Gokil, konsisten banget sih kamu hari ini~' },
  { mood: 'wave',      sticker: '✨', line: 'Pico bangga! Mau lanjut 1 latsol lagi?' },
  { mood: 'happy',     sticker: '💪', line: 'Sedikit tiap hari jauh lebih OP dari SKS!' },
];

/* Daftar emote otomatis ala burung hijau Duolingo saat HARI INI BELUM NYALA */
const UNLIT_EMOTES = [
  { mood: 'wave',     sticker: '👋', line: 'Halo! Buka materi atau mulai ujian buat nyalain apimu~' },
  { mood: 'thinking', sticker: '⏰', line: 'Hmm… hari makin jalan, yuk cek materi atau latsol!' },
  { mood: 'angry',    sticker: '💢', line: 'WOI! Gas mulai ujian atau baca materi biar apiku nyala!' },
  { mood: 'sad',      sticker: '🥺', line: 'Masa streak-nya mau dianggurin hari ini…' },
  { mood: 'sleepy',   sticker: '💤', line: 'Nungguin kamu buka materi atau ujian sampai ngantuk nih…' },
];

/* Reaksi kocak saat Pico dicolek / di-tap langsung */
const POKE_REACTIONS = [
  { mood: 'happy',     sticker: '💚', line: 'Hehe geli tau! Ayo gas belajar!' },
  { mood: 'celebrate', sticker: '⚡', line: 'BZZT! Energi penuh 100%!' },
  { mood: 'angry',     sticker: '💢', line: 'Jangan colek-colek doang, buka materi atau ujian sana!' },
  { mood: 'proud',     sticker: '✨', line: 'Pico mode kartun siap nemenin UAS!' },
  { mood: 'fire',      sticker: '🔥', line: 'Semangat membara! Gaskeun!' },
];

/* Tombol emote manual agar pengguna bisa mainin ekspresi Pico kapan saja */
const QUICK_EMOTES = [
  { id: 'auto',      ico: '✨', label: 'Auto' },
  { id: 'fire',      ico: '🔥', label: 'Api' },
  { id: 'celebrate', ico: '🎉', label: 'Joget' },
  { id: 'proud',     ico: '😎', label: 'Pede' },
  { id: 'angry',     ico: '💢', label: 'Sewot' },
  { id: 'sleepy',    ico: '😴', label: 'Ngantuk' },
];

export function FlameIcon({ active = false, frozen = false, tier = 'orange', size = 28 }) {
  const uid = useId().replace(/:/g, '');
  const outerGradId = `ds-fl-out-${uid}`;
  const innerGradId = `ds-fl-in-${uid}`;

  const effectiveTier = frozen
    ? 'frozen'
    : !active
      ? 'unlit'
      : (tier || 'orange');

  const isRainbow = effectiveTier === 'rainbow';
  const isPurple = effectiveTier === 'purple';
  const isBlue = effectiveTier === 'blue';
  const isOrange = effectiveTier === 'orange';

  let outerFill = '#94A3B8';
  let innerFill = '#CBD5E1';
  if (effectiveTier === 'frozen') {
    outerFill = '#38BDF8';
    innerFill = '#BAE6FD';
  } else if (isOrange || isBlue || isPurple || isRainbow) {
    outerFill = `url(#${outerGradId})`;
    innerFill = `url(#${innerGradId})`;
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      className={`ds-flame-svg ds-flame--${effectiveTier}${active ? ' is-lit' : ''}${frozen ? ' is-frozen' : ''}`}
      aria-hidden="true"
    >
      <defs>
        {isOrange && (
          <>
            <linearGradient id={outerGradId} x1="18" y1="3" x2="18" y2="31" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF922B" />
              <stop offset="55%" stopColor="#FF6B00" />
              <stop offset="100%" stopColor="#E8590C" />
            </linearGradient>
            <linearGradient id={innerGradId} x1="18" y1="14" x2="18" y2="28.2" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF3BF" />
              <stop offset="100%" stopColor="#FFD43B" />
            </linearGradient>
          </>
        )}
        {isBlue && (
          <>
            <linearGradient id={outerGradId} x1="18" y1="3" x2="18" y2="31" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="52%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
            <linearGradient id={innerGradId} x1="18" y1="14" x2="18" y2="28.2" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F0F9FF" />
              <stop offset="100%" stopColor="#7DD3FC" />
            </linearGradient>
          </>
        )}
        {isPurple && (
          <>
            <linearGradient id={outerGradId} x1="18" y1="3" x2="18" y2="31" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C084FC" />
              <stop offset="50%" stopColor="#9333EA" />
              <stop offset="100%" stopColor="#6D28D9" />
            </linearGradient>
            <linearGradient id={innerGradId} x1="18" y1="14" x2="18" y2="28.2" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FAF5FF" />
              <stop offset="100%" stopColor="#F0ABFC" />
            </linearGradient>
          </>
        )}
        {isRainbow && (
          <>
            <linearGradient id={outerGradId} x1="7" y1="3" x2="29" y2="31" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF3B30" />
              <stop offset="20%" stopColor="#FF9500" />
              <stop offset="40%" stopColor="#FFD60A" />
              <stop offset="58%" stopColor="#22C55E" />
              <stop offset="78%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
            <linearGradient id={innerGradId} x1="18" y1="14" x2="18" y2="28.2" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#F9A8D4" />
            </linearGradient>
          </>
        )}
      </defs>
      <path
        d="M18 3C18 3 27 10.2 27 19.8C27 25.6 22.9 31 18 31C13.1 31 9 25.6 9 19.8C9 15.2 11.4 11.4 13.4 9.2C13.2 12.1 14.5 13.8 15.4 14.2C14.7 10.3 16.5 5.8 18 3Z"
        fill={outerFill}
        stroke="#17160F"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M18 14C18 14 22.5 18 22.5 22.6C22.5 25.7 20.5 28.2 18 28.2C15.5 28.2 13.5 25.7 13.5 22.6C13.5 19.6 16 16.4 18 14Z"
        fill={innerFill}
      />
    </svg>
  );
}

function useDailyStreak(user) {
  const [streak, setStreak] = useState(() => readDailyStreak(user));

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

  return streak;
}

export function DailyStreakCard({ user, compact = false }) {
  const streak = useDailyStreak(user);
  const week = useMemo(() => getWeekCalendar(streak), [streak]);
  const flameTier = useMemo(() => getStreakFlameTier(streak), [streak]);
  const initialPet = useMemo(() => readPetState(user), [user]);

  const [emoteIdx, setEmoteIdx] = useState(0);
  const [manualMood, setManualMood] = useState(() => initialPet.selectedEmote || 'auto');
  const [pokeToast, setPokeToast] = useState(null);
  const [burstKey, setBurstKey] = useState(0);
  const pokeTimerRef = useRef(0);

  // Siklus emote otomatis (gerak-gerak sendiri tiap 4,4 detik)
  useEffect(() => {
    if (manualMood !== 'auto') return undefined;
    const id = window.setInterval(() => {
      setEmoteIdx((n) => n + 1);
    }, 4400);
    return () => window.clearInterval(id);
  }, [manualMood]);

  useEffect(() => () => {
    window.clearTimeout(pokeTimerRef.current);
  }, []);

  const pool = streak.todayActive ? LIT_EMOTES : UNLIT_EMOTES;
  const autoEmote = pool[emoteIdx % pool.length];

  const activeEmote = pokeToast
    || (manualMood !== 'auto'
      ? {
          mood: manualMood,
          sticker: QUICK_EMOTES.find((q) => q.id === manualMood)?.ico || '✨',
          line: manualMood === 'angry'
            ? 'Mode sewot aktif! Buruan buka materi atau ujian 💢'
            : manualMood === 'sleepy'
              ? 'Zzz… bangun dong, jangan rebahan terus~'
              : manualMood === 'celebrate'
                ? 'Wohoo! Joget dulu biar makin semangat!'
                : manualMood === 'fire'
                  ? 'Mode API MEMBARA! Gas terus!'
                  : 'Santai tapi pasti, streak jalan terus 😎',
        }
      : autoEmote);

  const handlePokePico = useCallback(() => {
    const nextReaction = POKE_REACTIONS[(burstKey + emoteIdx) % POKE_REACTIONS.length];
    setPokeToast(nextReaction);
    setBurstKey((k) => k + 1);
    const curPet = readPetState(user);
    savePetState(user, {
      pokeCount: (curPet.pokeCount || 0) + 1,
      lastPokedAt: new Date().toISOString(),
    });
    window.clearTimeout(pokeTimerRef.current);
    pokeTimerRef.current = window.setTimeout(() => setPokeToast(null), 2600);
  }, [burstKey, emoteIdx, user]);

  const handleSelectEmote = (id) => {
    setPokeToast(null);
    setManualMood(id);
    savePetState(user, { selectedEmote: id });
  };

  const count = streak.effectiveStreak;
  const isFrozenRisk = streak.status === 'freeze_ready';
  const tierClass = streak.todayActive ? ` ds-tier--${flameTier.id}` : '';

  return (
    <section
      data-tour="streak"
      className={`ds-card${streak.todayActive ? ' is-lit' : ''}${tierClass}${compact ? ' ds-card--compact' : ''}`}
      aria-label="Streak Harian Pico"
    >
      {/* Kiri: Panggung Kartun Pico 2D yang Emote Sendiri */}
      <div className="ds-stage">
        <div className="ds-speech" role="status" aria-live="polite">
          <span className="ds-speech-sticker" aria-hidden="true">{activeEmote.sticker}</span>
          <span>{activeEmote.line}</span>
        </div>

        <button
          type="button"
          className={`ds-pico-btn${burstKey > 0 ? ' is-poked' : ''}`}
          key={burstKey > 0 ? `poke-${burstKey}` : 'pico-base'}
          onClick={handlePokePico}
          aria-label="Colek Pico untuk ganti emote"
          title="Ketuk Pico untuk lihat reaksi!"
        >
          <span className="ds-float-sticker" key={`st-${activeEmote.mood}-${emoteIdx}-${burstKey}`} aria-hidden="true">
            {activeEmote.sticker}
          </span>
          <MascotSprite mood={activeEmote.mood} className="ds-pico-svg" />
        </button>

        {/* Mini emote bar */}
        <div className="ds-emote-bar" role="group" aria-label="Pilih emote Pico">
          {QUICK_EMOTES.map((em) => (
            <button
              key={em.id}
              type="button"
              className={`ds-emote-chip${manualMood === em.id ? ' is-active' : ''}`}
              aria-pressed={manualMood === em.id}
              onClick={() => handleSelectEmote(em.id)}
              title={`Emote ${em.label}`}
            >
              <span aria-hidden="true">{em.ico}</span>
              <span className="ds-emote-lbl">{em.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Kanan: Angka Streak + Kalender 7 Hari + Status Otomatis */}
      <div className="ds-info">
        <div className="ds-top-row">
          <div className="ds-counter-wrap">
            <FlameIcon
              active={streak.todayActive}
              frozen={isFrozenRisk}
              tier={flameTier.id}
              size={36}
            />
            <div>
              <div className="ds-count-line">
                <strong className="ds-count-num"><RollingNumber value={count} /></strong>
                <span className="ds-count-unit">Hari Streak</span>
                {streak.todayActive && (
                  <span className={`ds-tier-label ds-tier-label--${flameTier.id}`}>
                    · {flameTier.label}
                  </span>
                )}
              </div>
              <p className="ds-sub">
                {streak.todayActive
                  ? `${streak.todayActions} aktivitas hari ini · Rekor: ${streak.longestStreak} hari · ${flameTier.nextHint}`
                  : isFrozenRisk
                    ? `Kemarin bolong 1 hari — mulai ujian atau cek materi hari ini agar Streak Freeze ❄️ menyelamatkan apimu!`
                    : count > 0
                      ? `Api belum menyala hari ini (${flameTier.label} siap menyala) · Rekor: ${streak.longestStreak} hari`
                      : flameTier.nextHint}
              </p>
            </div>
          </div>

          <span
            className="ds-freeze-badge"
            title="Streak Freeze otomatis menyelamatkan streak jika bolong 1 hari (dapat +1 tiap 7 hari streak)"
          >
            ❄️ {streak.freezes} Freeze
          </span>
        </div>

        {/* Strip 7 Hari (Sen–Min) */}
        <div className="ds-week" role="list" aria-label="Kalender streak minggu ini">
          {week.map((day) => (
            <div
              key={day.date}
              role="listitem"
              className={`ds-day ds-day--${day.status}${day.isToday ? ' is-today' : ''}`}
              title={`${day.label} (${day.date}): ${day.status === 'done' ? 'Aktif' : day.status === 'freeze' ? 'Diselamatkan Freeze' : day.isToday ? 'Hari ini' : 'Kosong'}`}
            >
              <span className="ds-day-dot" aria-hidden="true">
                {day.status === 'done' ? '🔥' : day.status === 'freeze' ? '❄️' : day.isToday ? '•' : ''}
              </span>
              <span className="ds-day-lbl">{day.label}</span>
            </div>
          ))}
        </div>

        <div className="ds-actions">
          {streak.todayActive ? (
            <div className="ds-lit-status">
              <i className="fa-solid fa-circle-check" aria-hidden="true" />
              <span>
                Api hari ini menyala! 3 hari Biru · 7 hari Ungu (+Border) · 10 hari / 18 Des Warna-Warni (+Border).{' '}
                <Link to={PATHS.profil} className="ds-border-link">Cek Border Profil →</Link>
              </span>
            </div>
          ) : (
            <div className="ds-unlit-status">
              <i className="fa-solid fa-bolt" aria-hidden="true" />
              <span>
                Belum menyala hari ini — tekan <strong>Mulai Quiz / Simulasi</strong> atau buka{' '}
                <strong>Materi</strong> untuk menyalakan api otomatis.
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Tombol api mungil di topbar QuizShell yang menampilkan jumlah streak + buka popover streak. */
export function StreakNavPill({ user }) {
  const streak = useDailyStreak(user);
  const flameTier = useMemo(() => getStreakFlameTier(streak), [streak]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const tierClass = streak.todayActive ? ` ds-tier--${flameTier.id}` : '';

  return (
    <>
      <button
        type="button"
        className={`ds-nav-pill${streak.todayActive ? ' is-lit' : ''}${tierClass}`}
        onClick={() => setOpen(true)}
        aria-label={`Streak harian ${streak.effectiveStreak} hari (${flameTier.label})${streak.todayActive ? ', sudah menyala hari ini' : ', belum menyala hari ini'}`}
        title={streak.todayActive ? `Streak ${streak.effectiveStreak} hari · ${flameTier.label}` : 'Streak harian — nyalakan dengan mulai ujian atau cek materi'}
      >
        <FlameIcon
          active={streak.todayActive}
          frozen={streak.status === 'freeze_ready'}
          tier={flameTier.id}
          size={18}
        />
        <span className="ds-nav-num"><RollingNumber value={streak.effectiveStreak} /></span>
      </button>

      <AnimatePresence>
        {open && (
          <MorphBackdrop
            key="ds-streak-modal"
            className="ds-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Streak Harian Pico"
            onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
          >
            <MorphDialog className="ds-modal-box">
              <div className="ds-modal-head">
                <strong>🔥 Streak Harian · {flameTier.label}</strong>
                <button
                  type="button"
                  className="ds-modal-close"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup jendela streak"
                >
                  ✕
                </button>
              </div>
              <DailyStreakCard user={user} compact />
            </MorphDialog>
          </MorphBackdrop>
        )}
      </AnimatePresence>
    </>
  );
}

