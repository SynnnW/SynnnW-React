// src/lib/quizAttemptHistory.js
// Penyimpanan riwayat pengerjaan latsol + detail soal salah untuk refleksi belajar.
// - Cache instan di localStorage per akun (maks. 40 sesi terakhir).
// - Sinkronisasi otomatis ke cloud pada `users/{uid}` (field `quizReflectionHistory`, maks. 25 sesi)
//   serta otomatis menggabungkan riwayat lama dari `users/{uid}.quizHistory` agar histori lama tetap terlihat.
let cloudDepsPromise = null;
async function loadCloudDeps() {
  if (!cloudDepsPromise) {
    cloudDepsPromise = Promise.all([
      import('@/lib/firestoreCompat'),
      import('@/components/quiz/useQuizAuth'),
    ])
      .then(([fsMod, authMod]) => ({
        doc: fsMod.doc,
        getDoc: fsMod.getDoc,
        setDoc: fsMod.setDoc,
        quizDb: authMod.quizDb,
      }))
      .catch(() => null);
  }
  return cloudDepsPromise;
}

export const QUIZ_HISTORY_EVENT = 'qz:attempt-history-updated';
const LS_PREFIX = 'qz_attempt_history_v1_';
const MAX_LOCAL_ATTEMPTS = 40;
const MAX_CLOUD_ATTEMPTS = 25;
const OPTION_LABELS = ['A', 'B', 'C', 'D', 'E'];

function lsKey(userOrUid) {
  const uid = typeof userOrUid === 'string'
    ? userOrUid
    : (userOrUid && !userOrUid.isAnonymous && userOrUid.uid ? userOrUid.uid : 'guest');
  return `${LS_PREFIX}${uid || 'guest'}`;
}

function getSignedInUid(user) {
  if (!user || user.isAnonymous || !user.uid) return null;
  return String(user.uid);
}

function truncateText(val, maxLen) {
  const str = String(val ?? '').replace(/\s+/g, ' ').trim();
  if (!str) return '';
  return str.length > maxLen ? `${str.slice(0, maxLen - 1)}…` : str;
}

function sanitizeWrongItem(item, fallbackIdx = 0) {
  if (!item || typeof item !== 'object') return null;
  const qNum = Math.max(1, Number(item.qNum) || fallbackIdx + 1);
  const qId = item.qId ?? item.id ?? qNum;
  const userIdx = item.userAnswerIndex === null || item.userAnswerIndex === undefined
    ? null
    : Number(item.userAnswerIndex);
  const correctIdx = Number.isInteger(Number(item.correctIndex)) ? Number(item.correctIndex) : 0;

  return {
    key: String(item.key || `q${qId}_${qNum}`),
    qNum,
    qId,
    materiTag: truncateText(item.materiTag || '', 90),
    materiSub: truncateText(item.materiSub || '', 90),
    text: truncateText(item.text || '', 620),
    userAnswerIndex: Number.isInteger(userIdx) && userIdx >= 0 ? userIdx : null,
    userAnswerLabel: truncateText(
      item.userAnswerLabel || (Number.isInteger(userIdx) && userIdx >= 0 ? (OPTION_LABELS[userIdx] || '?') : 'Kosong'),
      24
    ),
    userAnswerText: truncateText(item.userAnswerText || 'Tidak dijawab', 260),
    correctIndex: correctIdx,
    correctLabel: truncateText(item.correctLabel || OPTION_LABELS[correctIdx] || '?', 16),
    correctText: truncateText(item.correctText || '', 260),
    explanation: truncateText(item.explanation || '', 520),
    reviewed: Boolean(item.reviewed),
  };
}

export function sanitizeAttemptRecord(rec) {
  if (!rec || typeof rec !== 'object') return null;
  const id = String(rec.id || '').trim();
  if (!id) return null;

  const total = Math.max(0, Number(rec.total) || 0);
  const correct = Math.max(0, Math.min(total || 9999, Number(rec.correct) || 0));
  const rawWrongItems = Array.isArray(rec.wrongItems)
    ? rec.wrongItems.map((w, idx) => sanitizeWrongItem(w, idx)).filter(Boolean)
    : [];
  const hasDetailedReflection = rec.hasDetailedReflection !== undefined
    ? Boolean(rec.hasDetailedReflection)
    : Array.isArray(rec.wrongItems);
  const wrongCount = Number.isFinite(Number(rec.wrong))
    ? Math.max(0, Number(rec.wrong))
    : Math.max(0, total - correct);
  const unanswered = Math.max(0, Number(rec.unanswered) || 0);
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

  return {
    id,
    lbKey: String(rec.lbKey || ''),
    subjectKey: String(rec.subjectKey || ''),
    subjectName: truncateText(rec.subjectName || rec.subjectKey || 'Latihan Soal', 90),
    subjectAbbr: truncateText(rec.subjectAbbr || '', 28),
    typeKey: String(rec.typeKey || ''),
    typeLabel: truncateText(rec.typeLabel || rec.typeKey || 'Paket Soal', 90),
    path: String(rec.path || '/quiziz'),
    score: Math.max(0, Number(rec.score) || 0),
    maxScore: Math.max(100, Number(rec.maxScore) || 2000),
    correct,
    wrong: wrongCount,
    unanswered,
    total,
    accuracy,
    durationSec: Math.max(0, Number(rec.durationSec) || 0),
    mode: rec.mode === 'hard' ? 'hard' : 'unlimited',
    refleksiPenalty: Math.max(0, Number(rec.refleksiPenalty) || 0),
    isTimeout: Boolean(rec.isTimeout),
    completedAt: typeof rec.completedAt === 'string' && rec.completedAt
      ? rec.completedAt
      : new Date().toISOString(),
    hasDetailedReflection,
    wrongItems: rawWrongItems,
  };
}

/**
 * Membangun 1 catatan riwayat lengkap (beserta daftar soal yang salah / tidak dijawab)
 * tepat ketika pengguna menyelesaikan sesi quiz di QuizEngine.
 */
export function buildQuizAttemptRecord({
  activeQuestions = [],
  answers = {},
  lbCollection = '',
  subjectKey = '',
  subjectName = '',
  subjectAbbr = '',
  typeKey = '',
  typeLabel = '',
  score = 0,
  maxScore = 2000,
  correct = 0,
  total = 0,
  durationSec = 0,
  mode = 'unlimited',
  refleksiPenalty = 0,
  isTimeout = false,
  path = '',
  nowIso = new Date().toISOString(),
  id = '',
} = {}) {
  const safeQuestions = Array.isArray(activeQuestions) ? activeQuestions : [];
  const safeTotal = total || safeQuestions.length;
  const wrongItems = [];
  let unanswered = 0;

  safeQuestions.forEach((q, idx) => {
    if (!q) return;
    const rawSel = answers[idx];
    const hasAnswer = rawSel !== undefined && rawSel !== null && rawSel !== '';
    const selIdx = hasAnswer ? Number(rawSel) : null;
    const corrIdx = Number.isInteger(Number(q.correct))
      ? Number(q.correct)
      : Number(q.correctIndex ?? 0);

    if (!hasAnswer) {
      unanswered += 1;
    }
    if (!hasAnswer || selIdx !== corrIdx) {
      const opts = Array.isArray(q.options) ? q.options : [];
      const userAnswerText = hasAnswer && opts[selIdx] !== undefined
        ? opts[selIdx]
        : 'Tidak dijawab';
      const correctText = opts[corrIdx] !== undefined ? opts[corrIdx] : '';

      wrongItems.push({
        key: `q${q.id ?? idx + 1}_${idx + 1}`,
        qNum: idx + 1,
        qId: q.id ?? idx + 1,
        materiTag: q.materiTag || q.chapter || '',
        materiSub: q.materiSub || '',
        text: q.text || q.question || '',
        userAnswerIndex: hasAnswer ? selIdx : null,
        userAnswerLabel: hasAnswer ? (OPTION_LABELS[selIdx] || '?') : 'Kosong',
        userAnswerText,
        correctIndex: corrIdx,
        correctLabel: OPTION_LABELS[corrIdx] || '?',
        correctText,
        explanation: q.explanation || '',
        reviewed: false,
      });
    }
  });

  const computedWrong = Math.max(wrongItems.length, Math.max(0, safeTotal - correct));

  return sanitizeAttemptRecord({
    id: id || `${Date.now()}_${lbCollection || `${subjectKey}_${typeKey}` || 'quiz'}`,
    lbKey: lbCollection,
    subjectKey,
    subjectName: subjectName || subjectKey || 'Latihan Soal',
    subjectAbbr,
    typeKey,
    typeLabel: typeLabel || typeKey || 'Paket Soal',
    path: path || (typeof window !== 'undefined' ? window.location.pathname : '/quiziz'),
    score,
    maxScore,
    correct,
    wrong: computedWrong,
    unanswered,
    total: safeTotal,
    durationSec,
    mode,
    refleksiPenalty,
    isTimeout,
    completedAt: nowIso,
    hasDetailedReflection: true,
    wrongItems,
  });
}

/** Gabungkan daftar riwayat lokal & remote berdasarkan id (utamakan versi dengan detail refleksi / reviewed). */
export function mergeAttemptHistories(localList = [], remoteList = [], maxItems = MAX_LOCAL_ATTEMPTS) {
  const byId = new Map();

  const upsert = (raw) => {
    const item = sanitizeAttemptRecord(raw);
    if (!item) return;
    const prev = byId.get(item.id);
    if (!prev) {
      byId.set(item.id, item);
      return;
    }
    // Utamakan record yang memiliki wrongItems detail; gabungkan status `reviewed`
    const primary = item.hasDetailedReflection && !prev.hasDetailedReflection ? item : prev;
    const secondary = primary === item ? prev : item;
    if (primary.hasDetailedReflection && secondary.hasDetailedReflection) {
      const secReviewed = new Map(
        (secondary.wrongItems || []).map((w) => [w.key, Boolean(w.reviewed)])
      );
      const mergedWrong = (primary.wrongItems || []).map((w) => ({
        ...w,
        reviewed: Boolean(w.reviewed || secReviewed.get(w.key)),
      }));
      byId.set(item.id, { ...primary, wrongItems: mergedWrong });
    } else {
      byId.set(item.id, primary);
    }
  };

  (Array.isArray(localList) ? localList : []).forEach(upsert);
  (Array.isArray(remoteList) ? remoteList : []).forEach(upsert);

  return [...byId.values()]
    .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime())
    .slice(0, maxItems);
}

function writeLocalHistory(user, list, storage = typeof window !== 'undefined' ? window.localStorage : null) {
  if (!storage) return;
  const key = lsKey(user);
  let trimmed = (Array.isArray(list) ? list : []).slice(0, MAX_LOCAL_ATTEMPTS);
  while (trimmed.length > 0) {
    try {
      storage.setItem(key, JSON.stringify(trimmed));
      break;
    } catch {
      // Jika kuota localStorage penuh, kurangi jumlah sesi paling lama
      trimmed = trimmed.slice(0, Math.max(1, Math.floor(trimmed.length * 0.7)));
      if (trimmed.length === 1) {
        try { storage.setItem(key, JSON.stringify(trimmed)); } catch { /* ignore */ }
        break;
      }
    }
  }
  if (typeof window !== 'undefined') {
    try {
      window.dispatchEvent(new CustomEvent(QUIZ_HISTORY_EVENT, { detail: { count: trimmed.length } }));
    } catch {
      /* ignore */
    }
  }
}

export function readQuizAttemptHistory(user, storage = typeof window !== 'undefined' ? window.localStorage : null) {
  if (!storage) return [];
  try {
    const raw = storage.getItem(lsKey(user));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(sanitizeAttemptRecord).filter(Boolean);
  } catch {
    return [];
  }
}

async function pushHistoryToCloud(user, list) {
  const uid = getSignedInUid(user);
  if (!uid) return false;
  try {
    const deps = await loadCloudDeps();
    if (!deps) return false;
    const payload = (Array.isArray(list) ? list : [])
      .filter((x) => x.hasDetailedReflection)
      .slice(0, MAX_CLOUD_ATTEMPTS);
    await deps.setDoc(
      deps.doc(deps.quizDb, 'users', uid),
      {
        quizReflectionHistory: payload,
        quizReflectionUpdatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.warn('[quizAttemptHistory] pushHistoryToCloud failed:', err);
    return false;
  }
}

/** Simpan 1 sesi quiz baru ke localStorage + cloud `users/{uid}.quizReflectionHistory`. */
export async function recordQuizAttemptHistory(user, recordInput) {
  const record = recordInput?.hasDetailedReflection !== undefined
    ? sanitizeAttemptRecord(recordInput)
    : buildQuizAttemptRecord(recordInput);
  if (!record) return null;

  const existing = readQuizAttemptHistory(user);
  const merged = mergeAttemptHistories([record], existing, MAX_LOCAL_ATTEMPTS);
  writeLocalHistory(user, merged);

  // Sync ke cloud secara best-effort (untuk akun Google yang login)
  pushHistoryToCloud(user, merged).catch(() => {});
  return record;
}

/** Tarik & gabungkan riwayat refleksi + riwayat lama `quizHistory` dari `users/{uid}`. */
export async function syncQuizAttemptHistoryFromCloud(user) {
  const local = readQuizAttemptHistory(user);
  const uid = getSignedInUid(user);
  if (!uid) return local;

  try {
    const deps = await loadCloudDeps();
    if (!deps) return local;
    const snap = await deps.getDoc(deps.doc(deps.quizDb, 'users', uid));
    if (!snap.exists()) return local;
    const data = snap.data() || {};

    const remoteDetailed = Array.isArray(data.quizReflectionHistory)
      ? data.quizReflectionHistory
      : [];

    // Riwayat lama (sebelum fitur refleksi detail) tetap ikut ditampilkan agar user tahu apa yang pernah dikerjakan
    const remoteLegacy = Array.isArray(data.quizHistory)
      ? data.quizHistory.map((item) => ({
          ...item,
          hasDetailedReflection: false,
          wrongItems: [],
        }))
      : [];

    const merged = mergeAttemptHistories(local, [...remoteDetailed, ...remoteLegacy], MAX_LOCAL_ATTEMPTS);
    writeLocalHistory(user, merged);
    return merged;
  } catch (err) {
    console.warn('[quizAttemptHistory] syncQuizAttemptHistoryFromCloud failed:', err);
    return local;
  }
}

/** Tandai / batal tandai 1 soal salah sebagai "Sudah dipahami" untuk refleksi. */
export function toggleWrongItemReviewed(user, attemptId, wrongKey) {
  const list = readQuizAttemptHistory(user);
  let changed = false;
  const next = list.map((att) => {
    if (att.id !== attemptId || !Array.isArray(att.wrongItems)) return att;
    const nextWrong = att.wrongItems.map((w) => {
      if (w.key !== wrongKey) return w;
      changed = true;
      return { ...w, reviewed: !w.reviewed };
    });
    return { ...att, wrongItems: nextWrong };
  });
  if (!changed) return list;
  writeLocalHistory(user, next);
  pushHistoryToCloud(user, next).catch(() => {});
  return next;
}

/** Hapus 1 entri riwayat tertentu. */
export function deleteQuizAttemptRecord(user, attemptId) {
  const list = readQuizAttemptHistory(user);
  const next = list.filter((att) => att.id !== attemptId);
  writeLocalHistory(user, next);
  pushHistoryToCloud(user, next).catch(() => {});
  return next;
}

/** Ringkasan analitik refleksi lintas seluruh riwayat user. */
export function computeHistoryStats(attempts = []) {
  const list = Array.isArray(attempts) ? attempts : [];
  const totalSessions = list.length;
  if (totalSessions === 0) {
    return {
      totalSessions: 0,
      avgAccuracy: 0,
      totalWrongItems: 0,
      reviewedWrongItems: 0,
      unreviewedWrongItems: 0,
      topMissedTopics: [],
    };
  }

  let accuracySum = 0;
  let totalWrongItems = 0;
  let reviewedWrongItems = 0;
  const topicCounts = new Map();

  list.forEach((att) => {
    accuracySum += Number(att.accuracy) || 0;
    if (att.hasDetailedReflection && Array.isArray(att.wrongItems)) {
      att.wrongItems.forEach((w) => {
        totalWrongItems += 1;
        if (w.reviewed) reviewedWrongItems += 1;
        const topic = (w.materiTag || att.subjectName || '').trim();
        if (topic) {
          topicCounts.set(topic, (topicCounts.get(topic) || 0) + 1);
        }
      });
    }
  });

  const topMissedTopics = [...topicCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([topic, count]) => ({ topic, count }));

  return {
    totalSessions,
    avgAccuracy: Math.round(accuracySum / totalSessions),
    totalWrongItems,
    reviewedWrongItems,
    unreviewedWrongItems: Math.max(0, totalWrongItems - reviewedWrongItems),
    topMissedTopics,
  };
}
