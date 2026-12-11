// src/lib/quizProfile.js
// Helper profil khusus Quiziz (Nama Tampilan, Kelas, NIM, Prodi/Angkatan, Bio/Target).
// Foto profil SENGAJA tidak bisa diubah di sini — selalu mengikuti akun Google / avatar bawaan.
// Data disimpan di Supabase Auth user_metadata (lintas perangkat) + mirror aman ke localStorage & users doc.
import { supabase } from '@/supabaseClient';
import { doc, setDoc } from '@/lib/firestoreCompat';
import { quizDb } from '@/components/quiz/useQuizAuth';
import { saveUasSession } from '@/data/quiziz/uasSchedule';
import { VALID_AVATAR_BORDER_IDS } from '@/lib/avatarBorders';

export const QUIZ_PROFILE_EVENT = 'qz:profile-updated';
export const QUIZ_KELAS_OPTIONS = ['A', 'B', 'C', 'D', 'Lainnya'];

const RESERVED_RE = /^(ns|mr)[\s._-]*leo$/i;

function lsKey(uid) {
  return `qz_profile_v1_${uid || 'anon'}`;
}

export function isReservedQuizName(raw) {
  const s = String(raw || '').trim().replace(/\s+/g, ' ');
  return RESERVED_RE.test(s);
}

function sanitizeBorderId(raw) {
  const s = String(raw || 'none').trim();
  return VALID_AVATAR_BORDER_IDS.has(s) ? s : 'none';
}

/** Membaca profil Quiziz gabungan dari Supabase user_metadata + cache localStorage (tanpa mengubah foto profil). */
export function readQuizProfile(user) {
  const meta = user?.raw?.user_metadata || {};
  const remote = meta.quiz_profile && typeof meta.quiz_profile === 'object' ? meta.quiz_profile : {};
  let local = {};
  if (user?.uid) {
    try {
      const parsed = JSON.parse(localStorage.getItem(lsKey(user.uid)) || '{}');
      if (parsed && typeof parsed === 'object') local = parsed;
    } catch { /* ignore */ }
  }

  const fallbackName = (
    remote.displayName
    || local.displayName
    || meta.full_name
    || meta.name
    || user?.displayName
    || (user?.email ? user.email.split('@')[0] : 'Peserta')
  );

  return {
    displayName: String(fallbackName || '').trim().slice(0, 24),
    kelas: String(remote.kelas ?? local.kelas ?? '').trim().slice(0, 16),
    nim: String(remote.nim ?? local.nim ?? '').trim().slice(0, 24),
    prodi: String(remote.prodi ?? local.prodi ?? 'Ilmu Keperawatan · 2026').trim().slice(0, 48),
    bio: String(remote.bio ?? local.bio ?? '').trim().slice(0, 140),
    avatarBorder: sanitizeBorderId(local.avatarBorder ?? remote.avatarBorder ?? 'none'),
  };
}

/**
 * Menyimpan perubahan profil Quiziz (Nama, Kelas, NIM, Prodi, Bio, Border Avatar).
 * TIDAK pernah menyentuh avatar_url / picture / photo_url maupun email/role admin.
 */
export async function saveQuizProfile(user, draft) {
  if (!user?.uid || user.isAnonymous) {
    throw new Error('Silakan masuk dengan akun Google atau Email terlebih dahulu untuk menyimpan profil.');
  }

  const existing = readQuizProfile(user);
  const displayName = String(draft?.displayName ?? existing.displayName ?? '').trim().replace(/\s+/g, ' ').slice(0, 24);
  if (displayName.length < 2) {
    throw new Error('Nama tampilan minimal 2 karakter.');
  }
  if (isReservedQuizName(displayName)) {
    throw new Error('Nama tersebut sudah dicadangkan. Silakan pilih nama lain.');
  }

  const kelas = String(draft?.kelas ?? existing.kelas ?? '').trim().slice(0, 16);
  const nim = String(draft?.nim ?? existing.nim ?? '').trim().replace(/[^a-zA-Z0-9._\-\s]/g, '').slice(0, 24);
  const prodi = String(draft?.prodi ?? existing.prodi ?? '').trim().slice(0, 48);
  const bio = String(draft?.bio ?? existing.bio ?? '').trim().slice(0, 140);
  const avatarBorder = sanitizeBorderId(draft?.avatarBorder ?? existing.avatarBorder ?? 'none');

  const quizProfile = { displayName, kelas, nim, prodi, bio, avatarBorder };

  // 1. Simpan cache lokal instan agar TopBar & halaman lain langsung berubah
  try {
    localStorage.setItem(lsKey(user.uid), JSON.stringify(quizProfile));
  } catch { /* ignore */ }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(QUIZ_PROFILE_EVENT, { detail: quizProfile }));
  }

  // 2. Simpan ke Supabase Auth user_metadata (hanya full_name + quiz_profile — foto profil tetap terkunci)
  const { error } = await supabase.auth.updateUser({
    data: {
      full_name: displayName,
      quiz_profile: quizProfile,
    },
  });
  if (error) throw error;

  // 3. Jika memilih Kelas A/B atau C/D, selaraskan sesi countdown UAS otomatis
  if (kelas === 'A' || kelas === 'B') saveUasSession('1');
  else if (kelas === 'C' || kelas === 'D') saveUasSession('2');

  // 4. Mirror ringan ke dokumen users (best-effort, tidak menyentuh photo_url / role)
  try {
    await setDoc(
      doc(quizDb, 'users', user.uid),
      { display_name: displayName, name: displayName, quizProfile },
      { merge: true }
    );
  } catch { /* abaikan bila RLS membatasi */ }

  return quizProfile;
}

/** Simpan pilihan border profil secara langsung (1 klik). */
export async function saveAvatarBorder(user, borderId) {
  const existing = readQuizProfile(user);
  return saveQuizProfile(user, { ...existing, avatarBorder: sanitizeBorderId(borderId) });
}

