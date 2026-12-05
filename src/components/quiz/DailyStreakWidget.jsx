// src/components/quiz/DailyStreakWidget.jsx
// Widget Streak Harian ala Duolingo dengan Pico 2D kartun yang bisa emote gerak-gerak sendiri!
// Menyediakan:
//   - <DailyStreakCard />  : kartu streak penuh (Beranda Quiziz, Profil, dan isi modal)
//   - <StreakNavPill />    : tombol api mungil di topbar QuizShell yang membuka modal streak
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import MascotSprite from '../mascot/MascotSprite';
import {
  STREAK_EVENT,
  getWeekCalendar,
  readDailyStreak,
  recordDailyActivity,
  syncDailyStreakFromCloud,
} from '../../lib/dailyStreak';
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
  { mood: 'wave',     sticker: '👋', line: 'Halo! Api streak hari ini belum dinyalain nih~' },
  { mood: 'thinking', sticker: '⏰', line: 'Hmm… hari makin jalan, yuk nyalain dulu!' },
  { mood: 'angry',    sticker: '💢', line: 'WOI! Jangan bikin apiku padam dong!!' },
  { mood: 'sad',      sticker: '🥺', line: 'Masa streak-nya mau dianggurin hari ini…' },
  { mood: 'sleepy',   sticker: '💤', line: 'Nungguin kamu belajar sampai ngantuk nih…' },
];

/* Reaksi kocak saat Pico dicolek / di-tap langsung */
const POKE_REACTIONS = [
  { mood: 'happy',     sticker: '💚', line: 'Hehe geli tau! Ayo gas belajar!' },
  { mood: 'celebrate', sticker: '⚡', line: 'BZZT! Energi penuh 100%!' },
  { mood: 'angry',     sticker: '💢', line: 'Jangan colek-colek doang, kerjain soal sana!' },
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

function FlameIcon({ active = false, frozen = false, size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      className={`ds-flame-svg${active ? ' is-lit' : ''}${frozen ? ' is-frozen' : ''}`}
      aria-hidden="true"
    >
      <path
        d="M18 3C18 3 27 10.2 27 19.8C27 25.6 22.9 31 18 31C13.1 31 9 25.6 9 19.8C9 15.2 11.4 11.4 13.4 9.2C13.2 12.1 14.5 13.8 15.4 14.2C14.7 10.3 16.5 5.8 18 3Z"
        fill={active ? '#FF6B00' : frozen ? '#38BDF8' : '#94A3B8'}
        stroke="#17160F"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M18 14C18 14 22.5 18 22.5 22.6C22.5 25.7 20.5 28.2 18 28.2C15.5 28.2 13.5 25.7 13.5 22.6C13.5 19.6 16 16.4 18 14Z"
        fill={active ? '#FFD43B' : frozen ? '#BAE6FD' : '#CBD5E1'}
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

  const [emoteIdx, setEmoteIdx] = useState(0);
  const [manualMood, setManualMood] = useState('auto');
  const [pokeToast, setPokeToast] = useState(null);
  const [burstKey, setBurstKey] = useState(0);
  const [celebrateBanner, setCelebrateBanner] = useState('');
  const pokeTimerRef = useRef(0);
  const bannerTimerRef = useRef(0);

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
    window.clearTimeout(bannerTimerRef.current);
  }, []);

  const pool = streak.todayActive ? LIT_EMOTES : UNLIT_EMOTES;
  const autoEmote = pool[emoteIdx % pool.length];

  const activeEmote = pokeToast
    || (manualMood !== 'auto'
      ? {
          mood: manualMood,
          sticker: QUICK_EMOTES.find((q) => q.id === manualMood)?.ico || '✨',
          line: manualMood === 'angry'
            ? 'Mode sewot aktif! Buruan nyalain streak 💢'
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
    window.clearTimeout(pokeTimerRef.current);
    pokeTimerRef.current = window.setTimeout(() => setPokeToast(null), 2600);
  }, [burstKey, emoteIdx]);

  const handleCheckIn = () => {
    const res = recordDailyActivity(user, 'checkin');
    setManualMood('auto');
    setBurstKey((k) => k + 1);
    setPokeToast({
      mood: 'fire',
      sticker: '🔥',
      line: res.usedFreeze
        ? 'Streak diselamatkan Freeze ❄️ & api nyala lagi!'
        : res.milestone
          ? `GOKIL! Tembus ${res.milestone} hari beruntun!! 🏆`
          : res.ignitedToday
            ? `WOOHOO! Api hari ke-${res.state.effectiveStreak} menyala!`
            : 'Mantap! Tambah poin semangat hari ini 🔥',
    });
    window.clearTimeout(pokeTimerRef.current);
    pokeTimerRef.current = window.setTimeout(() => setPokeToast(null), 3600);

    if (res.ignitedToday) {
      setCelebrateBanner(
        res.earnedFreeze
          ? `Streak ${res.state.effectiveStreak} hari! Dapat bonus +1 Streak Freeze ❄️`
          : `Api streak hari ke-${res.state.effectiveStreak} berhasil dinyalakan!`
      );
      window.clearTimeout(bannerTimerRef.current);
      bannerTimerRef.current = window.setTimeout(() => setCelebrateBanner(''), 4200);
    }
  };

  const count = streak.effectiveStreak;
  const isFrozenRisk = streak.status === 'freeze_ready';

  return (
    <section
      className={`ds-card${streak.todayActive ? ' is-lit' : ''}${compact ? ' ds-card--compact' : ''}`}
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
              onClick={() => { setPokeToast(null); setManualMood(em.id); }}
              title={`Emote ${em.label}`}
            >
              <span aria-hidden="true">{em.ico}</span>
              <span className="ds-emote-lbl">{em.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Kanan: Angka Streak + Kalender 7 Hari + Aksi */}
      <div className="ds-info">
        <div className="ds-top-row">
          <div className="ds-counter-wrap">
            <FlameIcon active={streak.todayActive} frozen={isFrozenRisk} size={34} />
            <div>
              <div className="ds-count-line">
                <strong className="ds-count-num">{count}</strong>
                <span className="ds-count-unit">Hari Streak</span>
              </div>
              <p className="ds-sub">
                {streak.todayActive
                  ? `Api hari ini menyala · ${streak.todayActions} aktivitas · Rekor: ${streak.longestStreak} hari`
                  : isFrozenRisk
                    ? `Kemarin bolong 1 hari — nyalain sekarang, Streak Freeze ❄️ siap menyelamatkan!`
                    : count > 0
                      ? `Api belum nyala hari ini · Rekor terbaik: ${streak.longestStreak} hari`
                      : 'Nyalakan api pertamamu hari ini, lalu jaga tiap hari ala Duolingo!'}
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

        {celebrateBanner && (
          <div className="ds-banner-ok" role="status">
            <i className="fa-solid fa-fire-flame-curved" aria-hidden="true" /> {celebrateBanner}
          </div>
        )}

        <div className="ds-actions">
          {!streak.todayActive ? (
            <button type="button" className="ds-ignite-btn" onClick={handleCheckIn}>
              <i className="fa-solid fa-fire" aria-hidden="true" /> Nyalakan Api Hari Ini
            </button>
          ) : (
            <div className="ds-lit-status">
              <i className="fa-solid fa-circle-check" aria-hidden="true" />
              <span>Streak hari ini aman! Otomatis tercatat saat selesai Latsol atau baca Materi.</span>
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
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={`ds-nav-pill${streak.todayActive ? ' is-lit' : ''}`}
        onClick={() => setOpen(true)}
        aria-label={`Streak harian ${streak.effectiveStreak} hari${streak.todayActive ? ', sudah menyala hari ini' : ', belum menyala hari ini'}`}
        title={streak.todayActive ? `Streak ${streak.effectiveStreak} hari (aman hari ini)` : 'Streak harian — klik untuk nyalakan api hari ini'}
      >
        <FlameIcon active={streak.todayActive} frozen={streak.status === 'freeze_ready'} size={18} />
        <span className="ds-nav-num">{streak.effectiveStreak}</span>
      </button>

      {open && (
        <div
          className="ds-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Streak Harian Pico"
          onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
        >
          <div className="ds-modal-box">
            <div className="ds-modal-head">
              <strong>🔥 Streak Harian · Pico</strong>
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
          </div>
        </div>
      )}
    </>
  );
}
