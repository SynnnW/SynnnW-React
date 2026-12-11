// src/lib/dailyStreak.js
// Sistem Streak Harian ala Duolingo untuk area Quiziz & Belajar SynnnW.
// Fitur: hitung hari beruntun (zona lokal perangkat), 1 Streak Freeze otomatis per 7 hari,
// kalender mingguan Sen–Min, cache localStorage instan, dan sinkronisasi best-effort ke Supabase.
import { supabase, isSupabaseConfigured } from '@/supabaseClient';
import { doc, getDoc, setDoc } from '@/lib/firestoreCompat';
import { quizDb } from '@/components/quiz/useQuizAuth';
import { getActiveSignedInUid, savePetState } from '@/lib/learningProgressSync';

export const STREAK_EVENT = 'qz:daily-streak-updated';
const LS_PREFIX = 'qz_daily_streak_v1_';
const MAX_FREEZES = 2;

const DAY_LABELS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

function pad2(n) {
  return String(n).padStart(2, '0');
}

export function getLocalDateKey(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function parseDateKey(key) {
  if (typeof key !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return null;
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function diffDays(fromKey, toKey) {
  const a = parseDateKey(fromKey);
  const b = parseDateKey(toKey);
  if (!a || !b) return 0;
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((utcB - utcA) / 86400000);
}

function addDaysKey(key, delta) {
  const d = parseDateKey(key);
  if (!d) return getLocalDateKey();
  d.setDate(d.getDate() + delta);
  return getLocalDateKey(d);
}

function lsKey(uid) {
  return `${LS_PREFIX}${uid || 'guest'}`;
}

function defaultRaw() {
  return {
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: null,
    historyDates: [],
    usedFreezeDates: [],
    freezes: 1, // 1 Streak Freeze starter biar semangat menjaga streak
    todayDate: null,
    todayActions: 0,
    totalActiveDays: 0,
    updatedAt: null,
  };
}

function sanitizeRaw(obj) {
  const base = defaultRaw();
  if (!obj || typeof obj !== 'object') return base;
  const uniqSorted = (arr) =>
    [...new Set((Array.isArray(arr) ? arr : []).filter((x) => typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x)))]
      .sort()
      .slice(-45);

  return {
    currentStreak: Math.max(0, Number(obj.currentStreak) || 0),
    longestStreak: Math.max(0, Number(obj.longestStreak) || 0),
    lastActiveDate: typeof obj.lastActiveDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(obj.lastActiveDate)
      ? obj.lastActiveDate
      : null,
    historyDates: uniqSorted(obj.historyDates),
    usedFreezeDates: uniqSorted(obj.usedFreezeDates),
    freezes: Math.min(MAX_FREEZES, Math.max(0, Number.isFinite(Number(obj.freezes)) ? Number(obj.freezes) : 1)),
    todayDate: typeof obj.todayDate === 'string' ? obj.todayDate : null,
    todayActions: Math.max(0, Number(obj.todayActions) || 0),
    totalActiveDays: Math.max(0, Number(obj.totalActiveDays) || 0),
    updatedAt: typeof obj.updatedAt === 'string' ? obj.updatedAt : null,
  };
}

/** Evaluasi status streak terhadap tanggal hari ini (termasuk cek apakah streak terancam atau diselamatkan freeze). */
export function evaluateStreak(rawInput, todayKey = getLocalDateKey()) {
  const s = sanitizeRaw(rawInput);
  const todayActive = s.lastActiveDate === todayKey || s.historyDates.includes(todayKey);
  const todayActions = s.todayDate === todayKey ? s.todayActions : (todayActive ? Math.max(1, s.todayActions) : 0);

  let effectiveStreak = s.currentStreak;
  let status; // 'lit' | 'at_risk' | 'freeze_ready' | 'broken' | 'new'
  let missedDays = 0;

  if (!s.lastActiveDate) {
    effectiveStreak = 0;
    status = 'new';
  } else {
    const gap = diffDays(s.lastActiveDate, todayKey);
    if (gap <= 0) {
      status = 'lit';
    } else if (gap === 1) {
      status = 'at_risk'; // Kemarin aktif, hari ini belum nyala
    } else if (gap === 2 && s.freezes > 0 && s.currentStreak > 0) {
      status = 'freeze_ready'; // Bolong 1 hari kemarin, masih bisa diselamatkan Streak Freeze hari ini!
      missedDays = 1;
    } else {
      effectiveStreak = 0;
      status = 'broken';
      missedDays = Math.max(0, gap - 1);
    }
  }

  return {
    ...s,
    effectiveStreak,
    todayActive,
    todayActions,
    todayKey,
    status,
    missedDays,
  };
}

function writeLocal(uid, data) {
  try {
    localStorage.setItem(lsKey(uid), JSON.stringify(data));
  } catch { /* abaikan */ }
}

function readLocalRaw(uid) {
  try {
    const raw = localStorage.getItem(lsKey(uid));
    if (raw) return sanitizeRaw(JSON.parse(raw));
    // Fallback dari guest jika user baru login pertama kali
    if (uid) {
      const guest = localStorage.getItem(lsKey(null));
      if (guest) return sanitizeRaw(JSON.parse(guest));
    }
  } catch { /* abaikan */ }
  return defaultRaw();
}

function resolveUid(user) {
  if (user && !user.isAnonymous && user.uid) return user.uid;
  if (user === undefined) return getActiveSignedInUid();
  return null;
}

export function readDailyStreak(user) {
  const uid = resolveUid(user);
  return evaluateStreak(readLocalRaw(uid));
}

function emitUpdate(evaluated) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(STREAK_EVENT, { detail: evaluated }));
  }
}

async function persistCloud(uid, raw) {
  if (!uid) return;
  let savedToTable = false;
  if (isSupabaseConfigured) {
    try {
      const { error } = await supabase
        .from('quiz_learning_state')
        .upsert(
          { user_id: uid, daily_streak: raw, updated_at: new Date().toISOString() },
          { onConflict: 'user_id' }
        );
      if (!error) savedToTable = true;
    } catch { /* fallback ke users.data */ }
  }
  if (!savedToTable) {
    try {
      await setDoc(doc(quizDb, 'users', uid), { dailyStreak: raw }, { merge: true });
    } catch { /* best-effort */ }
  }
}

function readExactLocalRaw(uid) {
  try {
    const raw = localStorage.getItem(lsKey(uid));
    if (raw) return sanitizeRaw(JSON.parse(raw));
  } catch { /* abaikan */ }
  return null;
}

function mergeRawStreaks(a, b) {
  if (!a) return b || defaultRaw();
  if (!b) return a || defaultRaw();
  if (!a.lastActiveDate && !a.historyDates.length) return b;
  if (!b.lastActiveDate && !b.historyDates.length) return a;

  const mergedHistory = [...new Set([...a.historyDates, ...b.historyDates])].sort().slice(-45);
  const mergedFreeze = [...new Set([...a.usedFreezeDates, ...b.usedFreezeDates])].sort().slice(-45);
  const pickB = (b.lastActiveDate || '') > (a.lastActiveDate || '')
    || ((b.lastActiveDate === a.lastActiveDate) && b.currentStreak > a.currentStreak);
  const primary = pickB ? b : a;

  return sanitizeRaw({
    ...primary,
    longestStreak: Math.max(a.longestStreak, b.longestStreak, primary.currentStreak),
    historyDates: mergedHistory,
    usedFreezeDates: mergedFreeze,
    totalActiveDays: Math.max(a.totalActiveDays, b.totalActiveDays, mergedHistory.length),
    todayActions: a.todayDate === b.todayDate
      ? Math.max(a.todayActions, b.todayActions)
      : primary.todayActions,
  });
}

/** Sinkronkan streak dari akun Supabase (`quiz_learning_state` + fallback `users.data`) serta gabungkan aktivitas tamu. */
export async function syncDailyStreakFromCloud(user) {
  const uid = resolveUid(user);
  if (!uid) return readDailyStreak(null);

  const guestRaw = readExactLocalRaw(null);
  const accountLocalRaw = readExactLocalRaw(uid);
  const hadGuest = Boolean(guestRaw && (guestRaw.lastActiveDate || guestRaw.historyDates.length));
  const local = mergeRawStreaks(accountLocalRaw, guestRaw);

  try {
    let remote = null;
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('quiz_learning_state')
        .select('daily_streak, pet_state')
        .eq('user_id', uid)
        .maybeSingle();
      if (!error && data) {
        if (data.pet_state && Object.keys(data.pet_state).length) {
          try {
            localStorage.setItem(`qz_pico_pet_v1_${uid}`, JSON.stringify(data.pet_state));
          } catch { /* abaikan */ }
        }
        if (data.daily_streak && (data.daily_streak.lastActiveDate || data.daily_streak.historyDates?.length)) {
          remote = sanitizeRaw(data.daily_streak);
        }
      }
    }

    if (!remote) {
      const snap = await getDoc(doc(quizDb, 'users', uid)).catch(() => null);
      if (snap?.exists?.()) {
        const legacy = sanitizeRaw(snap.data()?.dailyStreak);
        if (legacy.lastActiveDate || legacy.historyDates.length) {
          remote = legacy;
        }
      }
    }

    const merged = mergeRawStreaks(local, remote);
    writeLocal(uid, merged);

    const changedVsRemote = !remote || JSON.stringify(merged) !== JSON.stringify(remote);
    if (changedVsRemote && (merged.lastActiveDate || merged.historyDates.length)) {
      persistCloud(uid, merged);
    }

    if (hadGuest) {
      try { localStorage.removeItem(lsKey(null)); } catch { /* abaikan */ }
    }

    const evaluated = evaluateStreak(merged);
    emitUpdate(evaluated);
    return evaluated;
  } catch {
    if (hadGuest) writeLocal(uid, local);
    return evaluateStreak(local);
  }
}

export { savePetState };

/**
 * Catat aktivitas belajar hari ini (mulai ujian/latsol / buka atau cek materi / latihan anatomi).
 * Mengembalikan `{ state, ignitedToday, usedFreeze, earnedFreeze, milestone }`.
 */
export function recordDailyActivity(user, source = 'belajar') {
  const uid = resolveUid(user);
  const todayKey = getLocalDateKey();
  const prev = readLocalRaw(uid);

  let currentStreak = prev.currentStreak;
  let freezes = prev.freezes;
  const historyDates = [...prev.historyDates];
  const usedFreezeDates = [...prev.usedFreezeDates];
  let ignitedToday;
  let usedFreeze = false;
  let earnedFreeze = false;

  if (!prev.lastActiveDate) {
    currentStreak = 1;
    ignitedToday = true;
  } else {
    const gap = diffDays(prev.lastActiveDate, todayKey);
    if (gap <= 0) {
      // Sudah nyala hari ini — tambah counter aktivitas hari ini saja
      ignitedToday = false;
      if (currentStreak === 0) currentStreak = 1;
    } else if (gap === 1) {
      currentStreak += 1;
      ignitedToday = true;
    } else if (gap === 2 && freezes > 0 && prev.currentStreak > 0) {
      // Gunakan 1 Streak Freeze untuk menyelamatkan hari yang terlewat kemarin!
      const missedKey = addDaysKey(todayKey, -1);
      if (!usedFreezeDates.includes(missedKey)) usedFreezeDates.push(missedKey);
      freezes -= 1;
      currentStreak += 1;
      usedFreeze = true;
      ignitedToday = true;
    } else {
      // Mulai streak baru dari hari ini
      currentStreak = 1;
      ignitedToday = true;
    }
  }

  if (!historyDates.includes(todayKey)) {
    historyDates.push(todayKey);
  }

  // Hadiah +1 Streak Freeze tiap kelipatan 7 hari streak
  if (ignitedToday && currentStreak > 0 && currentStreak % 7 === 0 && freezes < MAX_FREEZES) {
    freezes += 1;
    earnedFreeze = true;
  }

  const todayActions = prev.todayDate === todayKey ? prev.todayActions + 1 : 1;
  const nextRaw = sanitizeRaw({
    currentStreak,
    longestStreak: Math.max(prev.longestStreak, currentStreak),
    lastActiveDate: todayKey,
    historyDates,
    usedFreezeDates,
    freezes,
    todayDate: todayKey,
    todayActions,
    totalActiveDays: Math.max(prev.totalActiveDays, historyDates.length),
    updatedAt: new Date().toISOString(),
    lastSource: source,
  });

  writeLocal(uid, nextRaw);
  const state = evaluateStreak(nextRaw, todayKey);
  emitUpdate(state);
  if (uid) persistCloud(uid, nextRaw);

  const milestone = ignitedToday && [3, 7, 14, 30, 50, 100].includes(currentStreak) ? currentStreak : null;
  return { state, ignitedToday, usedFreeze, earnedFreeze, milestone };
}

/** Kalender 7 hari minggu berjalan (Sen–Min) untuk tampilan strip ala Duolingo. */
export function getWeekCalendar(evaluated) {
  const todayKey = evaluated?.todayKey || getLocalDateKey();
  const today = parseDateKey(todayKey) || new Date();
  const dow = (today.getDay() + 6) % 7; // Senin = 0, Minggu = 6
  const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - dow);

  const doneSet = new Set(evaluated?.historyDates || []);
  const freezeSet = new Set(evaluated?.usedFreezeDates || []);

  return DAY_LABELS.map((label, idx) => {
    const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + idx);
    const key = getLocalDateKey(d);
    const isToday = key === todayKey;
    const isFuture = key > todayKey;

    let status = 'pending';
    if (doneSet.has(key)) status = 'done';
    else if (freezeSet.has(key)) status = 'freeze';
    else if (!isFuture && !isToday) status = 'missed';

    return { date: key, label, dayNum: d.getDate(), isToday, isFuture, status };
  });
}

/** Tanggal mentok akhir rangkaian UAS (18 Desember 2026) yang juga menyalakan Api Warna-Warni. */
export const UAS_RAINBOW_DATE_KEY = '2026-12-18';
export const BORDER_STREAK_7_DAYS = 7;
export const BORDER_STREAK_10_DAYS = 10;

/**
 * Menentukan tingkatan warna api streak:
 * - 10+ hari ATAU aktif mencapai/melewati tanggal 18 Desember -> Api Warna-Warni (rainbow)
 * - 7–9 hari -> Api Ungu (purple)
 * - 3–6 hari -> Api Biru (blue)
 * - 1–2 hari -> Api Oranye (orange)
 * - status freeze_ready -> Mode Freeze (frozen)
 * - 0 hari -> Belum Menyala (unlit)
 */
export function getStreakFlameTier(streak) {
  const count = Math.max(0, Number(streak?.effectiveStreak) || 0);
  const longest = Math.max(count, Number(streak?.longestStreak) || 0);
  const todayActive = Boolean(streak?.todayActive);
  const status = streak?.status || 'new';
  const todayKey = streak?.todayKey || getLocalDateKey();
  const isDec18Reached = todayKey >= UAS_RAINBOW_DATE_KEY && count >= 1 && todayActive;

  if (count >= BORDER_STREAK_10_DAYS || isDec18Reached) {
    return {
      id: 'rainbow',
      label: 'Api Warna-Warni',
      shortLabel: 'Pelangi',
      accentColor: '#ec4899',
      isLit: todayActive,
      count,
      longest,
      reachedDec18: isDec18Reached,
      nextTarget: null,
      nextHint: 'Level api tertinggi aktif — Border 10 Hari sudah terbuka di Profil!',
    };
  }

  if (count >= BORDER_STREAK_7_DAYS) {
    const rem = Math.max(1, BORDER_STREAK_10_DAYS - count);
    return {
      id: 'purple',
      label: 'Api Ungu',
      shortLabel: 'Ungu',
      accentColor: '#9333ea',
      isLit: todayActive,
      count,
      longest,
      reachedDec18: false,
      nextTarget: BORDER_STREAK_10_DAYS,
      nextHint: `${rem} hari lagi (atau mentok 18 Des) menuju Api Warna-Warni & Border 10 Hari`,
    };
  }

  if (count >= 3) {
    const rem = Math.max(1, BORDER_STREAK_7_DAYS - count);
    return {
      id: 'blue',
      label: 'Api Biru',
      shortLabel: 'Biru',
      accentColor: '#2563eb',
      isLit: todayActive,
      count,
      longest,
      reachedDec18: false,
      nextTarget: BORDER_STREAK_7_DAYS,
      nextHint: `${rem} hari lagi menuju Api Ungu & Border 7 Hari`,
    };
  }

  if (status === 'freeze_ready') {
    return {
      id: 'frozen',
      label: 'Mode Freeze',
      shortLabel: 'Freeze',
      accentColor: '#38bdf8',
      isLit: false,
      count,
      longest,
      reachedDec18: false,
      nextTarget: Math.max(3, count + 1),
      nextHint: 'Mulai belajar hari ini agar Freeze menyelamatkan streak-mu',
    };
  }

  if (count >= 1) {
    const rem = Math.max(1, 3 - count);
    return {
      id: 'orange',
      label: 'Api Oranye',
      shortLabel: 'Oranye',
      accentColor: '#ff6b00',
      isLit: todayActive,
      count,
      longest,
      reachedDec18: false,
      nextTarget: 3,
      nextHint: `${rem} hari lagi menuju Api Biru`,
    };
  }

  return {
    id: 'unlit',
    label: 'Belum Menyala',
    shortLabel: 'Padam',
    accentColor: '#94a3b8',
    isLit: false,
    count: 0,
    longest,
    reachedDec18: false,
    nextTarget: 3,
    nextHint: '3 hari Api Biru · 7 hari Api Ungu + Border · 10 hari / 18 Des Api Warna-Warni + Border',
  };
}

