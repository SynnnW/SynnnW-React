// src/lib/learningProgressSync.js
// Sinkronisasi ringan ke tabel Supabase `public.quiz_learning_state` untuk:
//   - pet_state (emote pilihan & jumlah colek maskot Pico)
//   - anatomy_progress (penguasaan struktur & riwayat simulasi ujian Anatomy Structured)
//   - materi_progress (daftar bab yang ditandai selesai per matkul + Bahasa Inggris)
//   - quiz_best (personal best Latsol / UTS / UAS dari localStorage tamu ke akun)
// Tetap aman kalau SQL belum dijalankan di Supabase (fallback ke localStorage tanpa crash).
import { supabase, isSupabaseConfigured } from '@/supabaseClient';

const PET_LS_PREFIX = 'qz_pico_pet_v1_';
const ANATOMY_STORE_KEY = 'anatomylab_progress_v1';
const ANATOMY_EVENT = 'al:progress-updated';
const MATERI_EVENT = 'qz:materi-progress-updated';

let cachedUid = null;
let authWatchStarted = false;

export function getActiveSignedInUid() {
  if (!authWatchStarted && typeof window !== 'undefined' && isSupabaseConfigured) {
    authWatchStarted = true;
    supabase.auth.getSession().then(({ data }) => {
      const u = data?.session?.user;
      cachedUid = u && !u.is_anonymous ? u.id : null;
    }).catch(() => {});
    supabase.auth.onAuthStateChange((_evt, session) => {
      const u = session?.user;
      cachedUid = u && !u.is_anonymous ? u.id : null;
    });
  }
  return cachedUid;
}

if (typeof window !== 'undefined' && isSupabaseConfigured) {
  getActiveSignedInUid();
}

function readJsonLs(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonLs(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch { /* abaikan */ }
}

function isMateriStoreKey(key) {
  return typeof key === 'string' && (
    key === 'bi_materi_progress'
    || key.endsWith('_materi_progress')
    || key.endsWith('_praktikum_progress')
  );
}

function isQuizBestKey(key) {
  return typeof key === 'string' && /^[a-z0-9_]+_best_[a-z0-9_-]+$/i.test(key);
}

/* ── 1) Pet State (Pico Emote & Poke Count) ── */
const DEFAULT_PET = {
  selectedEmote: 'auto',
  pokeCount: 0,
  lastPokedAt: null,
};

function sanitizePet(obj) {
  if (!obj || typeof obj !== 'object') return { ...DEFAULT_PET };
  const validEmotes = new Set(['auto', 'fire', 'celebrate', 'proud', 'angry', 'sleepy']);
  return {
    selectedEmote: validEmotes.has(obj.selectedEmote) ? obj.selectedEmote : 'auto',
    pokeCount: Math.max(0, Number(obj.pokeCount) || 0),
    lastPokedAt: typeof obj.lastPokedAt === 'string' ? obj.lastPokedAt : null,
  };
}

export function readPetState(user) {
  const uid = user && !user.isAnonymous ? user.uid : getActiveSignedInUid();
  const raw = readJsonLs(`${PET_LS_PREFIX}${uid || 'guest'}`, null)
    || (uid ? readJsonLs(`${PET_LS_PREFIX}guest`, null) : null);
  return sanitizePet(raw);
}

export async function savePetState(user, patch) {
  const uid = (user && !user.isAnonymous ? user.uid : null) || getActiveSignedInUid();
  const next = sanitizePet({ ...readPetState(user), ...(patch || {}) });
  writeJsonLs(`${PET_LS_PREFIX}${uid || 'guest'}`, next);
  if (!uid || !isSupabaseConfigured) return next;
  try {
    await supabase
      .from('quiz_learning_state')
      .upsert(
        { user_id: uid, pet_state: next, updated_at: new Date().toISOString() },
        { onConflict: 'user_id' }
      );
  } catch { /* fallback lokal */ }
  return next;
}

export async function syncPetStateFromCloud(user) {
  const uid = (user && !user.isAnonymous ? user.uid : null) || getActiveSignedInUid();
  if (!uid || !isSupabaseConfigured) return readPetState(null);

  const guestRaw = readJsonLs(`${PET_LS_PREFIX}guest`, null);
  const localRaw = readJsonLs(`${PET_LS_PREFIX}${uid}`, null);

  try {
    const { data, error } = await supabase
      .from('quiz_learning_state')
      .select('pet_state')
      .eq('user_id', uid)
      .maybeSingle();

    const remote = !error && data?.pet_state ? sanitizePet(data.pet_state) : null;
    const localPet = sanitizePet(localRaw);
    const guestPet = sanitizePet(guestRaw);

    const pokeCount = Math.max(remote?.pokeCount || 0, localPet.pokeCount, guestPet.pokeCount);
    const selectedEmote = (guestRaw && guestPet.selectedEmote !== 'auto')
      ? guestPet.selectedEmote
      : (localPet.selectedEmote !== 'auto' ? localPet.selectedEmote : (remote?.selectedEmote || 'auto'));
    const lastPokedAt = [remote?.lastPokedAt, localPet.lastPokedAt, guestPet.lastPokedAt]
      .filter(Boolean)
      .sort()
      .pop() || null;

    const merged = sanitizePet({ selectedEmote, pokeCount, lastPokedAt });
    writeJsonLs(`${PET_LS_PREFIX}${uid}`, merged);

    if (!error && (!remote || JSON.stringify(merged) !== JSON.stringify(remote)) && (merged.pokeCount > 0 || merged.selectedEmote !== 'auto')) {
      await supabase
        .from('quiz_learning_state')
        .upsert(
          { user_id: uid, pet_state: merged, updated_at: new Date().toISOString() },
          { onConflict: 'user_id' }
        );
    }

    if (guestRaw) {
      try { localStorage.removeItem(`${PET_LS_PREFIX}guest`); } catch { /* abaikan */ }
    }
    return merged;
  } catch {
    return readPetState(user);
  }
}

/* ── 2) Merge & Sync Anatomy Progress ── */
export function mergeAnatomyProgress(localObj, remoteObj) {
  const local = localObj && typeof localObj === 'object' ? localObj : {};
  const remote = remoteObj && typeof remoteObj === 'object' ? remoteObj : {};
  const merged = {};
  const keys = new Set([...Object.keys(local), ...Object.keys(remote)]);

  for (const k of keys) {
    if (k === '__examHistory') continue;
    const a = local[k] || { seen: 0, correct: 0, streak: 0 };
    const b = remote[k] || { seen: 0, correct: 0, streak: 0 };
    merged[k] = {
      seen: Math.max(Number(a.seen) || 0, Number(b.seen) || 0),
      correct: Math.max(Number(a.correct) || 0, Number(b.correct) || 0),
      streak: Math.max(Number(a.streak) || 0, Number(b.streak) || 0),
    };
  }

  const histMap = new Map();
  const allHist = [
    ...(Array.isArray(remote.__examHistory) ? remote.__examHistory : []),
    ...(Array.isArray(local.__examHistory) ? local.__examHistory : []),
  ];
  for (const item of allHist) {
    if (!item || !item.at) continue;
    histMap.set(item.at, item);
  }
  const mergedHist = Array.from(histMap.values())
    .sort((a, b) => String(b.at).localeCompare(String(a.at)))
    .slice(0, 20);
  if (mergedHist.length) merged.__examHistory = mergedHist;

  return merged;
}

export async function syncAnatomyProgressFromCloud(user) {
  const uid = (user && !user.isAnonymous ? user.uid : null) || getActiveSignedInUid();
  const local = readJsonLs(ANATOMY_STORE_KEY, {});
  if (!uid || !isSupabaseConfigured) return local;
  try {
    const { data, error } = await supabase
      .from('quiz_learning_state')
      .select('anatomy_progress')
      .eq('user_id', uid)
      .maybeSingle();
    if (error) return local;
    const remote = data?.anatomy_progress || {};
    const merged = mergeAnatomyProgress(local, remote);
    writeJsonLs(ANATOMY_STORE_KEY, merged);
    if (Object.keys(merged).length > 0 && JSON.stringify(merged) !== JSON.stringify(remote)) {
      await supabase
        .from('quiz_learning_state')
        .upsert(
          { user_id: uid, anatomy_progress: merged, updated_at: new Date().toISOString() },
          { onConflict: 'user_id' }
        );
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(ANATOMY_EVENT, { detail: merged }));
    }
    return merged;
  } catch {
    return local;
  }
}

export async function saveAnatomyProgressToCloud(prog, user = null) {
  const uid = (user && !user.isAnonymous ? user.uid : null) || getActiveSignedInUid();
  if (!uid || !isSupabaseConfigured) return;
  try {
    await supabase
      .from('quiz_learning_state')
      .upsert(
        { user_id: uid, anatomy_progress: prog || {}, updated_at: new Date().toISOString() },
        { onConflict: 'user_id' }
      );
  } catch { /* fallback lokal */ }
}

/* ── 3) Sync Materi Progress per storeKey ── */
function mergeMateriMaps(remoteSlice, local) {
  const merged = { ...(remoteSlice || {}) };
  for (const [k, v] of Object.entries(local || {})) {
    if (v) merged[k] = v;
  }
  return merged;
}

export async function syncMateriProgressFromCloud(storeKey, user) {
  const uid = (user && !user.isAnonymous ? user.uid : null) || getActiveSignedInUid();
  const local = readJsonLs(storeKey, {});
  if (!uid || !isSupabaseConfigured) return local;
  try {
    const { data, error } = await supabase
      .from('quiz_learning_state')
      .select('materi_progress')
      .eq('user_id', uid)
      .maybeSingle();
    if (error) return local;
    const allRemote = data?.materi_progress && typeof data.materi_progress === 'object' ? data.materi_progress : {};
    const remoteSlice = allRemote[storeKey] && typeof allRemote[storeKey] === 'object' ? allRemote[storeKey] : {};
    const merged = mergeMateriMaps(remoteSlice, local);
    writeJsonLs(storeKey, merged);
    const hasChanges = Object.keys(merged).some((k) => Boolean(merged[k]) !== Boolean(remoteSlice[k]));
    if (hasChanges) {
      await supabase
        .from('quiz_learning_state')
        .upsert(
          {
            user_id: uid,
            materi_progress: { ...allRemote, [storeKey]: merged },
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'user_id' }
        );
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(MATERI_EVENT, { detail: { storeKey, progress: merged } }));
    }
    return merged;
  } catch {
    return local;
  }
}

export async function saveMateriProgressToCloud(storeKey, nextMap, user) {
  const uid = (user && !user.isAnonymous ? user.uid : null) || getActiveSignedInUid();
  if (!uid || !isSupabaseConfigured) return;
  try {
    const { data } = await supabase
      .from('quiz_learning_state')
      .select('materi_progress')
      .eq('user_id', uid)
      .maybeSingle();
    const prevAll = data?.materi_progress && typeof data.materi_progress === 'object' ? data.materi_progress : {};
    await supabase
      .from('quiz_learning_state')
      .upsert(
        {
          user_id: uid,
          materi_progress: { ...prevAll, [storeKey]: nextMap || {} },
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id' }
      );
  } catch { /* fallback lokal */ }
}

/* ── 4) Sync Quiz Personal Best Scores (localStorage -> Supabase) ── */
function pickBetterBest(a, b) {
  if (!a || typeof a !== 'object') return b || null;
  if (!b || typeof b !== 'object') return a || null;
  const sa = Number(a.score) || 0;
  const sb = Number(b.score) || 0;
  if (sb > sa) return b;
  if (sa > sb) return a;
  return (Number(b.durationSec) || Infinity) < (Number(a.durationSec) || Infinity) ? b : a;
}

export async function saveQuizBestToCloud(bestKey, bestObj, user) {
  const uid = (user && !user.isAnonymous ? user.uid : null) || getActiveSignedInUid();
  if (!uid || !isSupabaseConfigured || !bestKey || !bestObj) return;
  try {
    const { data, error } = await supabase
      .from('quiz_learning_state')
      .select('quiz_best')
      .eq('user_id', uid)
      .maybeSingle();
    if (error) return;
    const prevAll = data?.quiz_best && typeof data.quiz_best === 'object' ? data.quiz_best : {};
    const mergedOne = pickBetterBest(prevAll[bestKey], bestObj);
    if (!mergedOne) return;
    await supabase
      .from('quiz_learning_state')
      .upsert(
        {
          user_id: uid,
          quiz_best: { ...prevAll, [bestKey]: mergedOne },
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id' }
      );
  } catch { /* kolom quiz_best opsional bila SQL lama belum diperbarui */ }
}

export async function syncQuizBestFromCloud(user) {
  const uid = (user && !user.isAnonymous ? user.uid : null) || getActiveSignedInUid();
  if (!uid || !isSupabaseConfigured || typeof localStorage === 'undefined') return {};

  const localAll = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (!isQuizBestKey(k)) continue;
    const val = readJsonLs(k, null);
    if (val && typeof val.score === 'number') localAll[k] = val;
  }

  try {
    const { data, error } = await supabase
      .from('quiz_learning_state')
      .select('quiz_best')
      .eq('user_id', uid)
      .maybeSingle();
    if (error) return localAll;

    const remoteAll = data?.quiz_best && typeof data.quiz_best === 'object' ? data.quiz_best : {};
    const allKeys = new Set([...Object.keys(remoteAll), ...Object.keys(localAll)]);
    const mergedAll = {};
    let dirtyRemote = false;

    for (const k of allKeys) {
      const winner = pickBetterBest(remoteAll[k], localAll[k]);
      if (!winner) continue;
      mergedAll[k] = winner;
      writeJsonLs(k, winner);
      if (JSON.stringify(winner) !== JSON.stringify(remoteAll[k])) dirtyRemote = true;
    }

    if (dirtyRemote && Object.keys(mergedAll).length > 0) {
      await supabase
        .from('quiz_learning_state')
        .upsert(
          { user_id: uid, quiz_best: mergedAll, updated_at: new Date().toISOString() },
          { onConflict: 'user_id' }
        );
    }
    return mergedAll;
  } catch {
    return localAll;
  }
}

/* ── 5) Sinkronisasi Menyeluruh Saat Tamu Login ke Akun ── */
export async function syncAllGuestLearningToCloud(user) {
  const uid = (user && !user.isAnonymous ? user.uid : null) || getActiveSignedInUid();
  if (!uid || !isSupabaseConfigured || typeof localStorage === 'undefined') return;

  try {
    const [{ syncDailyStreakFromCloud }, { syncUasRapotFromSupabase }] = await Promise.all([
      import('./dailyStreak'),
      import('./uasRapotCloudSync'),
    ]);
    await Promise.all([
      syncDailyStreakFromCloud(user),
      syncPetStateFromCloud(user),
      syncAnatomyProgressFromCloud(user),
      syncQuizBestFromCloud(user),
      syncUasRapotFromSupabase(user),
    ]);

    // Gabungkan semua progress materi yang sempat disimpan saat mode Tamu
    const localMateri = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!isMateriStoreKey(k)) continue;
      const map = readJsonLs(k, {});
      if (Object.keys(map).length > 0) localMateri[k] = map;
    }

    const { data, error } = await supabase
      .from('quiz_learning_state')
      .select('materi_progress')
      .eq('user_id', uid)
      .maybeSingle();
    if (error) return;

    const remoteAll = data?.materi_progress && typeof data.materi_progress === 'object' ? data.materi_progress : {};
    const allKeys = new Set([...Object.keys(remoteAll), ...Object.keys(localMateri)]);
    const mergedAll = {};
    let dirtyRemote = false;

    for (const k of allKeys) {
      const rSlice = remoteAll[k] && typeof remoteAll[k] === 'object' ? remoteAll[k] : {};
      const lSlice = localMateri[k] && typeof localMateri[k] === 'object' ? localMateri[k] : {};
      const mergedSlice = mergeMateriMaps(rSlice, lSlice);
      mergedAll[k] = mergedSlice;
      if (Object.keys(mergedSlice).length > 0) writeJsonLs(k, mergedSlice);
      if (Object.keys(mergedSlice).some((bab) => Boolean(mergedSlice[bab]) !== Boolean(rSlice[bab]))) {
        dirtyRemote = true;
      }
    }

    if (dirtyRemote) {
      await supabase
        .from('quiz_learning_state')
        .upsert(
          { user_id: uid, materi_progress: mergedAll, updated_at: new Date().toISOString() },
          { onConflict: 'user_id' }
        );
    }
  } catch { /* best-effort */ }
}
