// src/lib/userActivityTracker.js
// Pelacak aktivitas user terpadu & penegak kontrol Admin (Edit Profil, Reset Sandi, Kick / Keluarkan dari Website, Blokir Akses, & Statistik Peserta Quiz).

import { auth, db } from '../supabaseClient';
import { signOut } from './authCompat';
import {
  addDoc,
  arrayUnion,
  collection,
  doc,
  getDoc,
  increment,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from './firestoreCompat';
function readQuizProfile(user) {
  if (typeof window === 'undefined') return {};
  try {
    const key = `qz_profile_v1_${user?.uid || user?.id || 'anon'}`;
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeQuizProfile(user, nextProf) {
  if (typeof window === 'undefined') return;
  try {
    const key = `qz_profile_v1_${user?.uid || user?.id || 'anon'}`;
    localStorage.setItem(key, JSON.stringify(nextProf));
    window.dispatchEvent(new CustomEvent('qz:profile-updated', { detail: nextProf }));
  } catch {
    /* ignore */
  }
}

const SESSION_START_KEY = 'synnnw_session_start_ms_v1';
const KICK_NOTICE_KEY = 'synnnw_admin_kick_notice_v1';

export function getOrInitSessionStartMs() {
  if (typeof window === 'undefined') return Date.now();
  try {
    const raw = sessionStorage.getItem(SESSION_START_KEY);
    if (raw && Number.isFinite(Number(raw))) return Number(raw);
    const now = Date.now();
    sessionStorage.setItem(SESSION_START_KEY, String(now));
    return now;
  } catch {
    return Date.now();
  }
}

export function resetSessionStartMs() {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(SESSION_START_KEY, String(Date.now()));
  } catch {
    /* ignore */
  }
}

export function readAdminKickNotice() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(KICK_NOTICE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearAdminKickNotice() {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(KICK_NOTICE_KEY);
  } catch {
    /* ignore */
  }
}

/**
 * Murni (pure function) untuk mengevaluasi apakah dokumen user di `users/{uid}`
 * harus dikeluarkan paksa (kick) atau diblokir (banned).
 */
export function evaluateUserAccessState(userDoc, sessionStartMs = 0) {
  if (!userDoc || typeof userDoc !== 'object') {
    return { allowed: true, reason: null, mode: null };
  }
  if (userDoc.isBanned === true || userDoc.status === 'banned') {
    return {
      allowed: false,
      mode: 'banned',
      reason:
        userDoc.banReason ||
        'Akses akunmu ke website ini telah dinonaktifkan sementara oleh Admin.',
    };
  }
  if (userDoc.forceLogoutAt) {
    const kickMs = new Date(userDoc.forceLogoutAt).getTime();
    if (Number.isFinite(kickMs) && kickMs > sessionStartMs) {
      return {
        allowed: false,
        mode: 'kicked',
        reason:
          userDoc.kickReason ||
          'Sesi login kamu telah dikeluarkan dari website oleh Admin. Silakan login kembali.',
      };
    }
  }
  return { allowed: true, reason: null, mode: null };
}

/**
 * Murni (pure function) untuk menghitung ringkasan jumlah peserta & sesi pada suatu quiz
 * di akhir ulangan (`showResult && finalStat`) maupun di Admin Dashboard.
 */
export function computeQuizParticipationSummary(arg1 = {}, arg2 = null) {
  const isPositional = Array.isArray(arg1);
  const leaderboardRows = isPositional ? arg1 : (arg1?.leaderboardRows || []);
  const communityStats = isPositional ? arg2 : (arg1?.communityStats || null);
  const currentUid = isPositional ? null : (arg1?.currentUid || null);
  const currentScore = isPositional ? null : (arg1?.currentScore ?? null);

  const lbUids = new Set(
    (Array.isArray(leaderboardRows) ? leaderboardRows : [])
      .map((r) => r?.user_id || r?.uid || r?.id)
      .filter(Boolean)
  );
  const commUids = Array.isArray(communityStats?.participantUids)
    ? communityStats.participantUids.filter(Boolean)
    : [];
  for (const u of commUids) lbUids.add(u);
  if (currentUid) lbUids.add(currentUid);

  const uniqueParticipants = Math.max(
    lbUids.size,
    Array.isArray(leaderboardRows) ? leaderboardRows.length : 0,
    currentScore != null ? 1 : 0
  );

  const rawSessions = Number(communityStats?.ts || communityStats?.totalSessions || 0);
  const totalSessions = Math.max(rawSessions, uniqueParticipants);

  const scores = (Array.isArray(leaderboardRows) ? leaderboardRows : [])
    .map((r) => Number(r?.score))
    .filter((n) => Number.isFinite(n));
  const avgScore =
    scores.length > 0
      ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
      : currentScore != null
      ? Math.round(Number(currentScore) || 0)
      : 0;

  let myRank = null;
  if (currentUid && Array.isArray(leaderboardRows) && leaderboardRows.length > 0) {
    const idx = leaderboardRows.findIndex((r) => (r.user_id || r.uid || r.id) === currentUid);
    if (idx >= 0) myRank = idx + 1;
  }

  return {
    uniqueParticipants,
    totalSessions,
    avgScore,
    averageScore: avgScore,
    myRank,
  };
}

/**
 * Sinkronisasi profil & kehadiran user ke koleksi `users/{uid}` agar Admin Dashboard
 * selalu melihat semua user (baik klien order maupun peserta Quiziz).
 */
export async function syncUserPresenceToFirestore(user, currentPath = '') {
  if (!user?.uid || user.isAnonymous) return;
  try {
    const prof = readQuizProfile(user);
    const ref = doc(db, 'users', user.uid);
    const payload = {
      email: user.email || '',
      name: prof?.displayName || user.displayName || user.email?.split('@')[0] || 'User',
      display_name: prof?.displayName || user.displayName || '',
      photoURL: user.photoURL || '',
      kelas: prof?.kelas || '',
      nim: prof?.nim || '',
      prodi: prof?.prodi || '',
      authMethod: user.providerData?.[0]?.providerId || 'google.com',
      lastActiveAt: new Date().toISOString(),
      lastPage: currentPath || (typeof window !== 'undefined' ? window.location.pathname : ''),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, payload, { merge: true });
  } catch (err) {
    console.warn('[userActivityTracker] syncUserPresence failed:', err);
  }
}

/**
 * Catat aktivitas user ("dia sudah ngelakuin apa aja") ke dokumen `users/{uid}` dan koleksi `activities`.
 */
export async function logUserActivityEvent(user, { action, detail, meta = {} }) {
  if (!user?.uid || user.isAnonymous) return;
  const nowIso = new Date().toISOString();
  const prof = readQuizProfile(user);
  const entry = {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    action: action || 'activity',
    detail: detail || '',
    path: typeof window !== 'undefined' ? window.location.pathname : '',
    at: nowIso,
    ...meta,
  };

  try {
    const userRef = doc(db, 'users', user.uid);
    const snap = await getDoc(userRef);
    const prevData = snap.exists() ? snap.data() : {};
    const prevLog = Array.isArray(prevData?.recentActivities) ? prevData.recentActivities : [];
    const nextLog = [entry, ...prevLog].slice(0, 40);

    await setDoc(
      userRef,
      {
        email: user.email || prevData.email || '',
        name: prof?.displayName || prevData.name || user.displayName || 'User',
        kelas: prof?.kelas || prevData.kelas || '',
        lastActiveAt: nowIso,
        lastAction: detail || action,
        recentActivities: nextLog,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );

    await addDoc(collection(db, 'activities'), {
      userId: user.uid,
      userEmail: user.email || '',
      userName: prof?.displayName || prevData.name || user.displayName || 'User',
      action: action || 'activity',
      detail: detail || '',
      meta,
      createdAt: serverTimestamp(),
      actor: 'user',
    });
  } catch (err) {
    console.warn('[userActivityTracker] logUserActivityEvent failed:', err);
  }
}

/**
 * Dipanggil dari `QuizEngine.jsx` setiap kali user menyelesaikan quiz/ulangan (`finishQuiz`).
 * Menyimpan riwayat ulangan pada `users/{uid}`, `activities`, dan `qzCommunityWrong/{lbCollection}`.
 */
export async function recordQuizCompletionActivity({
  user,
  lbCollection,
  subjectKey,
  subjectName,
  typeKey,
  typeLabel,
  score,
  correct,
  total,
  durationSec,
  mode,
  displayName,
  kelas,
}) {
  const nowIso = new Date().toISOString();
  const participantId = user?.uid || `guest_${nowIso.slice(0, 10)}`;
  const participantName = (displayName || user?.displayName || user?.email?.split('@')[0] || 'Peserta').slice(0, 28);

  // 1. Update counter di qzCommunityWrong/{lbCollection}
  if (lbCollection) {
    try {
      const commRef = doc(db, 'qzCommunityWrong', lbCollection);
      await setDoc(
        commRef,
        {
          lbKey: lbCollection,
          subjectKey: subjectKey || '',
          subjectName: subjectName || subjectKey || '',
          typeKey: typeKey || '',
          typeLabel: typeLabel || typeKey || '',
          participantUids: arrayUnion(participantId),
          lastCompletedAt: nowIso,
          lastParticipantName: participantName,
          lastScore: score,
        },
        { merge: true }
      );
    } catch (e) {
      console.warn('[userActivityTracker] update qzCommunityWrong meta failed:', e);
    }
  }

  // 2. Simpan ke riwayat user & koleksi activities
  if (!user?.uid || user.isAnonymous) return;

  try {
    const userRef = doc(db, 'users', user.uid);
    const snap = await getDoc(userRef);
    const prev = snap.exists() ? snap.data() : {};
    const prevQuizzes = Array.isArray(prev?.quizHistory) ? prev.quizHistory : [];
    const prevActs = Array.isArray(prev?.recentActivities) ? prev.recentActivities : [];

    const quizRecord = {
      id: `${Date.now()}_${lbCollection || 'quiz'}`,
      lbKey: lbCollection || '',
      subjectKey: subjectKey || '',
      subjectName: subjectName || subjectKey || '',
      typeKey: typeKey || '',
      typeLabel: typeLabel || typeKey || '',
      score: Number(score) || 0,
      correct: Number(correct) || 0,
      total: Number(total) || 0,
      durationSec: Number(durationSec) || 0,
      mode: mode || 'unlimited',
      completedAt: nowIso,
    };

    const actRecord = {
      id: quizRecord.id,
      action: 'quiz_completed',
      detail: `Menyelesaikan ${subjectName || subjectKey} (${typeLabel || typeKey}) — Skor ${score} (${correct}/${total} benar)`,
      path: typeof window !== 'undefined' ? window.location.pathname : '/quiziz',
      at: nowIso,
    };

    await setDoc(
      userRef,
      {
        email: user.email || prev.email || '',
        name: participantName,
        display_name: participantName,
        kelas: kelas || prev.kelas || '',
        lastActiveAt: nowIso,
        lastAction: actRecord.detail,
        totalQuizzesCompleted: increment(1),
        quizHistory: [quizRecord, ...prevQuizzes].slice(0, 50),
        recentActivities: [actRecord, ...prevActs].slice(0, 40),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );

    await addDoc(collection(db, 'activities'), {
      userId: user.uid,
      userEmail: user.email || '',
      userName: participantName,
      action: 'quiz_completed',
      detail: actRecord.detail,
      lbKey: lbCollection || '',
      score: Number(score) || 0,
      correct: Number(correct) || 0,
      total: Number(total) || 0,
      durationSec: Number(durationSec) || 0,
      createdAt: serverTimestamp(),
      actor: 'user',
    });
  } catch (err) {
    console.warn('[userActivityTracker] recordQuizCompletionActivity failed:', err);
  }
}

/**
 * Listener realtime pada `users/{uid}` untuk menerapkan:
 * - Perubahan nama/kelas/NIM/prodi yang dilakukan Admin dari Admin Dashboard
 * - Perintah Kick (`forceLogoutAt`) atau Blokir (`isBanned`) dari Admin
 */
export function subscribeUserAdminEnforcement(user, onKickedOrBanned) {
  if (!user?.uid || user.isAnonymous) return () => {};
  const sessionStartMs = getOrInitSessionStartMs();

  return onSnapshot(doc(db, 'users', user.uid), async (snap) => {
    if (!snap.exists()) return;
    const data = snap.data() || {};

    // Cek apakah user di-kick atau di-ban oleh Admin
    const access = evaluateUserAccessState(data, sessionStartMs);
    if (!access.allowed) {
      try {
        localStorage.setItem(
          KICK_NOTICE_KEY,
          JSON.stringify({
            mode: access.mode,
            reason: access.reason,
            at: new Date().toISOString(),
          })
        );
      } catch {
        /* ignore */
      }
      resetSessionStartMs();
      try {
        await signOut(auth);
      } catch {
        /* ignore */
      }
      onKickedOrBanned?.(access);
      return;
    }

    // Jika Admin mengubah nama / kelas / NIM / prodi dari Admin Dashboard, sinkronkan ke profil lokal user
    if (data.adminUpdatedAt) {
      const currentProf = readQuizProfile(user) || {};
      const nextName = data.name || data.display_name || currentProf.displayName;
      const nextKelas = data.kelas ?? currentProf.kelas;
      const nextNim = data.nim ?? currentProf.nim;
      const nextProdi = data.prodi ?? currentProf.prodi;
      if (
        (nextName && nextName !== currentProf.displayName) ||
        (nextKelas !== undefined && nextKelas !== currentProf.kelas)
      ) {
        writeQuizProfile(user, {
          ...currentProf,
          displayName: nextName || currentProf.displayName || 'Peserta',
          kelas: nextKelas ?? currentProf.kelas ?? '',
          nim: nextNim ?? currentProf.nim ?? '',
          prodi: nextProdi ?? currentProf.prodi ?? '',
        });
      }
    }
  });
}
