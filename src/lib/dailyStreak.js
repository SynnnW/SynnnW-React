// src/lib/dailyStreak.js
// Sistem Streak Harian ala Duolingo untuk area Quiziz & Belajar SynnnW.
// Fitur: hitung hari beruntun (zona lokal perangkat), 1 Streak Freeze otomatis per 7 hari,
// kalender mingguan Sen–Min, cache localStorage instan, dan sinkronisasi best-effort ke Supabase.
import { doc, getDoc, setDoc } from '@/lib/firestoreCompat';
import { quizDb } from '@/components/quiz/useQuizAuth';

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

export function readDailyStreak(user) {
  const uid = user && !user.isAnonymous ? user.uid : null;
  return evaluateStreak(readLocalRaw(uid));
}

function emitUpdate(evaluated) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(STREAK_EVENT, { detail: evaluated }));
  }
}

async function persistCloud(user, raw) {
  if (!user?.uid || user.isAnonymous) return;
  try {
    await setDoc(doc(quizDb, 'users', user.uid), { dailyStreak: raw }, { merge: true });
  } catch { /* best-effort */ }
}

/** Sinkronkan streak dari akun Supabase (jika ada data lebih kaya di perangkat lain). */
export async function syncDailyStreakFromCloud(user) {
  if (!user?.uid || user.isAnonymous) return readDailyStreak(null);
  const local = readLocalRaw(user.uid);
  try {
    const snap = await getDoc(doc(quizDb, 'users', user.uid));
    const remote = snap.exists() ? sanitizeRaw(snap.data()?.dailyStreak) : null;
    if (!remote || (!remote.lastActiveDate && !remote.historyDates.length)) {
      if (local.lastActiveDate) persistCloud(user, local);
      return evaluateStreak(local);
    }

    const mergedHistory = [...new Set([...local.historyDates, ...remote.historyDates])].sort().slice(-45);
    const mergedFreeze = [...new Set([...local.usedFreezeDates, ...remote.usedFreezeDates])].sort().slice(-45);
    const pickRemote = (remote.lastActiveDate || '') > (local.lastActiveDate || '')
      || ((remote.lastActiveDate === local.lastActiveDate) && remote.currentStreak > local.currentStreak);

    const primary = pickRemote ? remote : local;
    const merged = sanitizeRaw({
      ...primary,
      longestStreak: Math.max(local.longestStreak, remote.longestStreak, primary.currentStreak),
      historyDates: mergedHistory,
      usedFreezeDates: mergedFreeze,
      totalActiveDays: Math.max(local.totalActiveDays, remote.totalActiveDays, mergedHistory.length),
      todayActions: local.todayDate === remote.todayDate
        ? Math.max(local.todayActions, remote.todayActions)
        : primary.todayActions,
    });

    writeLocal(user.uid, merged);
    const evaluated = evaluateStreak(merged);
    emitUpdate(evaluated);
    return evaluated;
  } catch {
    return evaluateStreak(local);
  }
}

/**
 * Catat aktivitas belajar hari ini (check-in / selesai latsol / selesai baca bab / latihan anatomi).
 * Mengembalikan `{ state, ignitedToday, usedFreeze, earnedFreeze, milestone }`.
 */
export function recordDailyActivity(user, source = 'belajar') {
  const uid = user && !user.isAnonymous ? user.uid : null;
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
  if (uid) persistCloud(user, nextRaw);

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
