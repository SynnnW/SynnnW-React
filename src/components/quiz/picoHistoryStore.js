// src/components/quiz/picoHistoryStore.js
// Penyimpanan & sinkronisasi riwayat chat Pico AI per akun (Supabase `users.data.picoAiChats` + cache localStorage).
// Tidak mengubah kolom eksplisit (role, email, display_name, photo_url) maupun field profil lain di dokumen users.
import { db } from '@/supabaseClient';
import { doc, getDoc, setDoc } from '@/lib/firestoreCompat';

const MAX_THREADS = 25;
const MAX_MESSAGES_PER_THREAD = 40;
const LOCAL_PREFIX = 'pico_ai_chats_v1_';

function storageKey(uid) {
  return `${LOCAL_PREFIX}${uid || 'guest'}`;
}

/** Bersihkan & batasi struktur riwayat agar hemat ruang & aman dari data korup */
export function sanitizeThreads(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((t) => t && typeof t.id === 'string' && Array.isArray(t.messages))
    .map((t) => ({
      id: String(t.id).slice(0, 64),
      title: String(t.title || 'Obrolan Baru').slice(0, 60),
      autoNamed: Boolean(t.autoNamed),
      createdAt: Number(t.createdAt) || Date.now(),
      updatedAt: Number(t.updatedAt) || Number(t.createdAt) || Date.now(),
      messages: t.messages
        .filter((m) => m && (m.role === 'user' || m.role === 'model') && typeof m.text === 'string' && !m.error)
        .slice(-MAX_MESSAGES_PER_THREAD)
        .map((m) => ({
          id: String(m.id || `${m.ts || Date.now()}`),
          role: m.role,
          text: String(m.text).slice(0, 3500),
          ts: Number(m.ts) || Date.now(),
          ...(Array.isArray(m.sources) && m.sources.length
            ? {
                sources: m.sources.slice(0, 3).map((s) => ({
                  label: String(s.label || '').slice(0, 80),
                  matkul: String(s.matkul || '').slice(0, 40),
                  badge: String(s.badge || '').slice(0, 28),
                  to: String(s.to || '').slice(0, 160),
                })),
              }
            : {}),
        })),
    }))
    .filter((t) => t.messages.length > 0)
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, MAX_THREADS);
}

/** Gabungkan riwayat lokal & remote berdasarkan id + updatedAt terbaru */
export function mergeThreads(localList, remoteList) {
  const byId = new Map();
  for (const t of sanitizeThreads(remoteList)) byId.set(t.id, t);
  for (const t of sanitizeThreads(localList)) {
    const prev = byId.get(t.id);
    if (!prev || t.updatedAt >= prev.updatedAt) byId.set(t.id, t);
  }
  return Array.from(byId.values())
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, MAX_THREADS);
}

export function readLocalThreads(uid) {
  try {
    const raw = localStorage.getItem(storageKey(uid));
    if (!raw) return [];
    return sanitizeThreads(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function writeLocalThreads(uid, threads) {
  try {
    localStorage.setItem(storageKey(uid), JSON.stringify(sanitizeThreads(threads)));
  } catch {
    /* abaikan jika storage penuh */
  }
}

export function clearLocalThreads(uid) {
  try {
    localStorage.removeItem(storageKey(uid));
  } catch {
    /* abaikan */
  }
}

export async function loadRemoteThreads(uid) {
  if (!uid) return [];
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return [];
    const data = snap.data();
    return sanitizeThreads(data?.picoAiChats);
  } catch {
    return [];
  }
}

export async function saveRemoteThreads(uid, threads) {
  if (!uid) return;
  try {
    await setDoc(doc(db, 'users', uid), { picoAiChats: sanitizeThreads(threads) }, { merge: true });
  } catch {
    /* gagal sinkron remote tidak mengganggu cache lokal */
  }
}

/** Format waktu relatif ringkas untuk daftar riwayat */
export function formatThreadTime(ts) {
  if (!ts) return '';
  const diff = Math.max(0, Date.now() - Number(ts));
  const min = Math.floor(diff / 60000);
  if (min < 1) return 'Baru saja';
  if (min < 60) return `${min}m lalu`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}j lalu`;
  const day = Math.floor(hr / 24);
  if (day < 7) return `${day}h lalu`;
  try {
    return new Date(ts).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
  } catch {
    return '';
  }
}
