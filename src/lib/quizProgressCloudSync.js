// src/lib/quizProgressCloudSync.js
// Cache & sinkronisasi progres pengerjaan soal kuis (localStorage + Supabase server).
// Memastikan setiap kali user keluar dari aplikasi / menekan "Yakin Keluar",
// progres soal terakhir, jawaban yang sudah dipilih, status Periksa Jawaban,
// sisa waktu timer, serta state Refleksi 2× tersimpan permanen dan langsung
// dilanjutkan tanpa mengulang dari awal.

let cloudDepsPromise = null;
async function loadCloudDeps() {
  if (!cloudDepsPromise) {
    cloudDepsPromise = Promise.all([
      import('../supabaseClient'),
      import('./learningProgressSync'),
    ]).then(([sbMod, syncMod]) => ({
      supabase: sbMod.supabase,
      isSupabaseConfigured: sbMod.isSupabaseConfigured,
      getActiveSignedInUid: syncMod.getActiveSignedInUid,
    })).catch(() => ({
      supabase: null,
      isSupabaseConfigured: false,
      getActiveSignedInUid: () => null,
    }));
  }
  return cloudDepsPromise;
}

export const LAST_ACTIVE_QUIZ_KEY = 'qz_last_active_progress_v1';
const FALLBACK_FIELD_IN_QUIZ_BEST = '__active_progress__';

export function buildProgStorageKey(prefix, subjectKey, typeKey) {
  return `${prefix}_prog_${subjectKey}_${typeKey}`;
}

export function hasMeaningfulProgress(snap) {
  if (!snap || typeof snap !== 'object') return false;
  const ansCount = snap.answers && typeof snap.answers === 'object'
    ? Object.keys(snap.answers).length
    : 0;
  const curQ = Number(snap.currentQ) || 0;
  const refActive = Boolean(snap.refleksiActive);
  return ansCount > 0 || curQ > 0 || refActive;
}

export function buildQuizProgressSnapshot({
  answers = {},
  currentQ = 0,
  mode = 'unlimited',
  deadline = null,
  timeLeft = null,
  startTime = null,
  checkedSet = {},
  refleksiShown = {},
  refleksiDone = {},
  refleksiActive = false,
  refleksiQueue = [],
  refleksiStage = 'mid',
  refleksiStageTotal = 0,
  refleksiStageDone = 0,
  refleksiNextTarget = null,
  refleksiAnswers = {},
  refleksiChecked = {},
  showRefleksiBanner = false,
  questionIds = [],
  optionOrders = null,
  totalQuestions = 0,
  subjectKey = '',
  typeKey = '',
  storagePrefix = 'qz',
  nowMs = Date.now(),
} = {}) {
  const safeAnswers = answers && typeof answers === 'object' ? answers : {};
  const answeredCount = Object.keys(safeAnswers).length;

  let remainingTimeSec = null;
  if (mode === 'hard') {
    if (typeof timeLeft === 'number' && timeLeft > 0) {
      remainingTimeSec = Math.round(timeLeft);
    } else if (typeof deadline === 'number' && deadline > nowMs) {
      remainingTimeSec = Math.max(10, Math.round((deadline - nowMs) / 1000));
    }
  }

  return {
    version: 2,
    answers: safeAnswers,
    answeredCount,
    currentQ: Math.max(0, Number(currentQ) || 0),
    mode: mode === 'hard' ? 'hard' : 'unlimited',
    deadline: typeof deadline === 'number' ? deadline : null,
    remainingTimeSec,
    startTime: typeof startTime === 'number' ? startTime : nowMs,
    checkedSet: checkedSet && typeof checkedSet === 'object' ? checkedSet : {},
    refleksiShown: refleksiShown && typeof refleksiShown === 'object' ? refleksiShown : {},
    refleksiDone: refleksiDone && typeof refleksiDone === 'object' ? refleksiDone : {},
    refleksiActive: Boolean(refleksiActive),
    refleksiQueue: Array.isArray(refleksiQueue) ? refleksiQueue : [],
    refleksiStage: refleksiStage === 'end' ? 'end' : 'mid',
    refleksiStageTotal: Number(refleksiStageTotal) || 0,
    refleksiStageDone: Number(refleksiStageDone) || 0,
    refleksiNextTarget: refleksiNextTarget ?? null,
    refleksiAnswers: refleksiAnswers && typeof refleksiAnswers === 'object' ? refleksiAnswers : {},
    refleksiChecked: refleksiChecked && typeof refleksiChecked === 'object' ? refleksiChecked : {},
    showRefleksiBanner: Boolean(showRefleksiBanner),
    questionIds: Array.isArray(questionIds) ? questionIds : [],
    optionOrders: optionOrders || null,
    totalQuestions: Number(totalQuestions) || (Array.isArray(questionIds) ? questionIds.length : 0),
    subjectKey: String(subjectKey || ''),
    typeKey: String(typeKey || ''),
    storagePrefix: String(storagePrefix || 'qz'),
    pausedAt: nowMs,
    updatedAtMs: nowMs,
    updatedAtIso: new Date(nowMs).toISOString(),
  };
}

export function computeResumedDeadline(snapshot, nowMs = Date.now()) {
  if (!snapshot || snapshot.mode !== 'hard') return null;
  if (typeof snapshot.remainingTimeSec === 'number' && snapshot.remainingTimeSec > 0) {
    return nowMs + snapshot.remainingTimeSec * 1000;
  }
  if (typeof snapshot.deadline === 'number' && typeof snapshot.pausedAt === 'number') {
    const adjourned = snapshot.deadline + Math.max(0, nowMs - snapshot.pausedAt);
    if (adjourned > nowMs) return adjourned;
  }
  if (typeof snapshot.deadline === 'number' && snapshot.deadline > nowMs) {
    return snapshot.deadline;
  }
  // Fallback aman agar timer tidak langsung habis (0 detik) saat dibuka kembali berjam-jam kemudian
  const fallbackMinutes = Math.max(15, Math.round((Number(snapshot.totalQuestions) || 50) * 0.8));
  return nowMs + fallbackMinutes * 60 * 1000;
}

export function pickNewerQuizProgress(localSnap, remoteSnap) {
  const hasLocal = hasMeaningfulProgress(localSnap);
  const hasRemote = hasMeaningfulProgress(remoteSnap);
  if (!hasLocal && !hasRemote) return null;
  if (hasLocal && !hasRemote) return localSnap;
  if (!hasLocal && hasRemote) return remoteSnap;

  const localAns = Object.keys(localSnap.answers || {}).length;
  const remoteAns = Object.keys(remoteSnap.answers || {}).length;
  const localTime = Number(localSnap.updatedAtMs || localSnap.pausedAt || 0);
  const remoteTime = Number(remoteSnap.updatedAtMs || remoteSnap.pausedAt || 0);

  if (localAns !== remoteAns) {
    // Jika satu sisi memiliki jawaban lebih banyak dan tidak jauh lebih lama, utamakan yang lebih lengkap
    if (localAns > remoteAns && localTime >= remoteTime - 60_000) return localSnap;
    if (remoteAns > localAns && remoteTime >= localTime - 60_000) return remoteSnap;
  }
  return remoteTime > localTime ? remoteSnap : localSnap;
}

export function readQuizProgressLocal(progKey, storage = typeof window !== 'undefined' ? window.localStorage : null) {
  try {
    if (!storage || !progKey) return null;
    const raw = storage.getItem(progKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

export function saveQuizProgressLocal(progKey, snapshot, storage = typeof window !== 'undefined' ? window.localStorage : null) {
  try {
    if (!storage || !progKey || !snapshot) return false;
    storage.setItem(progKey, JSON.stringify(snapshot));
    if (hasMeaningfulProgress(snapshot)) {
      storage.setItem(
        LAST_ACTIVE_QUIZ_KEY,
        JSON.stringify({
          progKey,
          subjectKey: snapshot.subjectKey || '',
          typeKey: snapshot.typeKey || '',
          storagePrefix: snapshot.storagePrefix || 'qz',
          currentQ: snapshot.currentQ || 0,
          answeredCount: Object.keys(snapshot.answers || {}).length,
          totalQuestions: snapshot.totalQuestions || 0,
          updatedAtMs: snapshot.updatedAtMs || Date.now(),
        })
      );
    }
    return true;
  } catch {
    return false;
  }
}

export function clearQuizProgressLocal(progKey, storage = typeof window !== 'undefined' ? window.localStorage : null) {
  try {
    if (!storage || !progKey) return;
    storage.removeItem(progKey);
    const lastRaw = storage.getItem(LAST_ACTIVE_QUIZ_KEY);
    if (lastRaw) {
      const last = JSON.parse(lastRaw);
      if (last?.progKey === progKey) {
        storage.removeItem(LAST_ACTIVE_QUIZ_KEY);
      }
    }
  } catch { /* ignore */ }
}

async function resolveCloudContext(user) {
  const { supabase, isSupabaseConfigured, getActiveSignedInUid } = await loadCloudDeps();
  const uid = (user && !user.isAnonymous ? user.uid : null) || getActiveSignedInUid();
  return { supabase, isSupabaseConfigured, uid };
}

export async function saveQuizProgressToCloud(progKey, snapshot, user = null) {
  const savedLocal = saveQuizProgressLocal(progKey, snapshot);
  const { supabase, isSupabaseConfigured, uid } = await resolveCloudContext(user);
  if (!uid || !isSupabaseConfigured || !supabase || !progKey || !snapshot) {
    return { savedLocal, savedCloud: false };
  }

  try {
    // 1) Coba simpan ke kolom `quiz_progress` di `public.quiz_learning_state`
    const { data, error } = await supabase
      .from('quiz_learning_state')
      .select('quiz_progress')
      .eq('user_id', uid)
      .maybeSingle();

    if (!error) {
      const prevAll = data?.quiz_progress && typeof data.quiz_progress === 'object' ? data.quiz_progress : {};
      const nextAll = { ...prevAll, [progKey]: snapshot };
      const { error: upErr } = await supabase
        .from('quiz_learning_state')
        .upsert(
          {
            user_id: uid,
            quiz_progress: nextAll,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'user_id' }
        );
      if (!upErr) {
        return { savedLocal, savedCloud: true };
      }
    }

    // 2) Fallback otomatis ke kolom `quiz_best.__active_progress__` bila SQL kolom `quiz_progress` belum dijalankan
    const { data: fbData, error: fbErr } = await supabase
      .from('quiz_learning_state')
      .select('quiz_best')
      .eq('user_id', uid)
      .maybeSingle();

    if (!fbErr) {
      const prevBest = fbData?.quiz_best && typeof fbData.quiz_best === 'object' ? fbData.quiz_best : {};
      const prevActive = prevBest[FALLBACK_FIELD_IN_QUIZ_BEST] && typeof prevBest[FALLBACK_FIELD_IN_QUIZ_BEST] === 'object'
        ? prevBest[FALLBACK_FIELD_IN_QUIZ_BEST]
        : {};
      const nextBest = {
        ...prevBest,
        [FALLBACK_FIELD_IN_QUIZ_BEST]: {
          ...prevActive,
          [progKey]: snapshot,
        },
      };
      const { error: upFbErr } = await supabase
        .from('quiz_learning_state')
        .upsert(
          {
            user_id: uid,
            quiz_best: nextBest,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'user_id' }
        );
      if (!upFbErr) {
        return { savedLocal, savedCloud: true };
      }
    }
  } catch {
    // fallback ke localStorage tetap aman
  }

  return { savedLocal, savedCloud: false };
}

export async function syncQuizProgressFromCloud(progKey, user = null) {
  const localSnap = readQuizProgressLocal(progKey);
  const { supabase, isSupabaseConfigured, uid } = await resolveCloudContext(user);
  if (!uid || !isSupabaseConfigured || !supabase || !progKey) {
    return hasMeaningfulProgress(localSnap) ? localSnap : null;
  }

  try {
    let remoteSnap = null;
    const { data, error } = await supabase
      .from('quiz_learning_state')
      .select('quiz_progress, quiz_best')
      .eq('user_id', uid)
      .maybeSingle();

    if (!error && data) {
      remoteSnap = data?.quiz_progress?.[progKey]
        || data?.quiz_best?.[FALLBACK_FIELD_IN_QUIZ_BEST]?.[progKey]
        || null;
    } else {
      // Fallback jika kolom `quiz_progress` belum ada di tabel
      const { data: fbData } = await supabase
        .from('quiz_learning_state')
        .select('quiz_best')
        .eq('user_id', uid)
        .maybeSingle();
      remoteSnap = fbData?.quiz_best?.[FALLBACK_FIELD_IN_QUIZ_BEST]?.[progKey] || null;
    }

    const winner = pickNewerQuizProgress(localSnap, remoteSnap);
    if (winner) {
      saveQuizProgressLocal(progKey, winner);
      if (!remoteSnap || JSON.stringify(winner) !== JSON.stringify(remoteSnap)) {
        saveQuizProgressToCloud(progKey, winner, user).catch(() => {});
      }
      return winner;
    }
  } catch {
    // ignore network error
  }

  return hasMeaningfulProgress(localSnap) ? localSnap : null;
}

export async function clearQuizProgressFromCloud(progKey, user = null) {
  clearQuizProgressLocal(progKey);
  const { supabase, isSupabaseConfigured, uid } = await resolveCloudContext(user);
  if (!uid || !isSupabaseConfigured || !supabase || !progKey) return;

  try {
    const { data, error } = await supabase
      .from('quiz_learning_state')
      .select('quiz_progress, quiz_best')
      .eq('user_id', uid)
      .maybeSingle();

    if (!error && data) {
      const nextProg = { ...(data.quiz_progress || {}) };
      delete nextProg[progKey];

      const nextBest = { ...(data.quiz_best || {}) };
      if (nextBest[FALLBACK_FIELD_IN_QUIZ_BEST] && typeof nextBest[FALLBACK_FIELD_IN_QUIZ_BEST] === 'object') {
        const nextActive = { ...nextBest[FALLBACK_FIELD_IN_QUIZ_BEST] };
        delete nextActive[progKey];
        nextBest[FALLBACK_FIELD_IN_QUIZ_BEST] = nextActive;
      }

      await supabase
        .from('quiz_learning_state')
        .upsert(
          {
            user_id: uid,
            quiz_progress: nextProg,
            quiz_best: nextBest,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'user_id' }
        );
      return;
    }

    // Fallback bila kolom quiz_progress belum dibuat
    const { data: fbData } = await supabase
      .from('quiz_learning_state')
      .select('quiz_best')
      .eq('user_id', uid)
      .maybeSingle();
    if (fbData?.quiz_best?.[FALLBACK_FIELD_IN_QUIZ_BEST]) {
      const nextBest = { ...fbData.quiz_best };
      const nextActive = { ...nextBest[FALLBACK_FIELD_IN_QUIZ_BEST] };
      delete nextActive[progKey];
      nextBest[FALLBACK_FIELD_IN_QUIZ_BEST] = nextActive;
      await supabase
        .from('quiz_learning_state')
        .upsert(
          {
            user_id: uid,
            quiz_best: nextBest,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'user_id' }
        );
    }
  } catch {
    // ignore
  }
}
