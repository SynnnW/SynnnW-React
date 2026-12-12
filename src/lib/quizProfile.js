// src/lib/quizProfile.js
// Helper profil terpadu SynnnW / Quiziz (Nama Tampilan, Kelas, NIM, Prodi, Universitas, Jurusan, Rapor, Bio, Border).
// Foto profil SENGAJA tidak bisa diubah di sini — selalu mengikuti akun Google / avatar bawaan.
// Data disimpan di Supabase Auth user_metadata (lintas perangkat) + mirror aman ke localStorage & users doc.
import { supabase } from '@/supabaseClient';
import { doc, setDoc } from '@/lib/firestoreCompat';
import { quizDb } from '@/components/quiz/useQuizAuth';
import { saveUasSession } from '@/data/quiziz/uasSchedule';
import { VALID_AVATAR_BORDER_IDS } from '@/lib/avatarBorders';
import {
  QUIZ_KELAS_OPTIONS,
  QUIZ_UNIVERSITAS_OPTIONS,
  QUIZ_JURUSAN_OPTIONS,
  QUIZ_PRODI_SUGGESTIONS,
  RAPOR_SEMESTERS,
  isReservedQuizName,
  sanitizeUniversitas,
  sanitizeJurusan,
  parseUnejEmailAutofill,
  normalizeRaporMap,
} from '@/lib/quizProfilePure';

export {
  QUIZ_KELAS_OPTIONS,
  QUIZ_UNIVERSITAS_OPTIONS,
  QUIZ_JURUSAN_OPTIONS,
  QUIZ_PRODI_SUGGESTIONS,
  RAPOR_SEMESTERS,
  isReservedQuizName,
  sanitizeUniversitas,
  sanitizeJurusan,
  parseUnejEmailAutofill,
  normalizeRaporMap,
};

export const QUIZ_PROFILE_EVENT = 'qz:profile-updated';

function lsKey(uid) {
  return `qz_profile_v1_${uid || 'anon'}`;
}

function jurusanLsKey(uid) {
  return `qz_jurusan_v1_${uid || 'guest'}`;
}

function sanitizeBorderId(raw) {
  const s = String(raw || 'none').trim();
  return VALID_AVATAR_BORDER_IDS.has(s) ? s : 'none';
}

/** Membaca jurusan aktif dari profil user (Supabase metadata / cache lokal) atau pilihan tamu. */
export function readSelectedJurusan(user) {
  const meta = user?.raw?.user_metadata || user?.user_metadata || {};
  const remote = meta.quiz_profile && typeof meta.quiz_profile === 'object' ? meta.quiz_profile : {};
  const fromRemote = sanitizeJurusan(remote.jurusan);
  if (fromRemote) return fromRemote;

  try {
    if (user?.uid) {
      const localProf = JSON.parse(localStorage.getItem(lsKey(user.uid)) || '{}');
      const fromLocalProf = sanitizeJurusan(localProf?.jurusan);
      if (fromLocalProf) return fromLocalProf;

      const fromUidKey = sanitizeJurusan(localStorage.getItem(jurusanLsKey(user.uid)));
      if (fromUidKey) return fromUidKey;
    }
    const fromGuest = sanitizeJurusan(localStorage.getItem(jurusanLsKey(null)));
    if (fromGuest) return fromGuest;
  } catch { /* ignore */ }
  return '';
}

/** Menyimpan pilihan jurusan (bekerja baik untuk user login maupun tamu). */
export async function saveSelectedJurusan(user, rawJurusan) {
  const jurusan = sanitizeJurusan(rawJurusan);
  if (!jurusan) throw new Error('Pilih salah satu jurusan dulu ya.');

  try {
    localStorage.setItem(jurusanLsKey(user?.uid || null), jurusan);
    localStorage.setItem(jurusanLsKey(null), jurusan);
  } catch { /* ignore */ }

  if (user?.uid && !user.isAnonymous) {
    try {
      const existing = readQuizProfile(user);
      const next = { ...existing, jurusan };
      localStorage.setItem(lsKey(user.uid), JSON.stringify(next));
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent(QUIZ_PROFILE_EVENT, { detail: next }));
      }
      await supabase.auth.updateUser({
        data: {
          full_name: next.displayName,
          quiz_profile: next,
        },
      });
      await supabase
        .from('quiz_onboarding')
        .update({ jurusan })
        .eq('user_id', user.uid);
    } catch {
      /* tetap jalan meski offline / tabel belum punya kolom jurusan */
    }
  } else if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(QUIZ_PROFILE_EVENT, { detail: { jurusan } }));
  }

  return jurusan;
}

/** Membaca profil Quiziz gabungan dari Supabase user_metadata + cache localStorage (tanpa mengubah foto profil). */
export function readQuizProfile(user) {
  const meta = user?.raw?.user_metadata || user?.user_metadata || {};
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

  const photoURL = (
    user?.photoURL
    || meta.avatar_url
    || meta.picture
    || ''
  );

  // PENTING: prodi TIDAK dipaksa default 'Ilmu Keperawatan' — biarkan kosong sampai user memilih sendiri
  const rawProdi = remote.prodi ?? local.prodi ?? '';
  const universitas = sanitizeUniversitas(remote.universitas ?? local.universitas ?? '');
  const jurusan = sanitizeJurusan(remote.jurusan ?? local.jurusan ?? '') || readSelectedJurusan(user);
  const rapor = normalizeRaporMap(remote.rapor ?? local.rapor ?? {});

  return {
    displayName: String(fallbackName || '').trim().slice(0, 24),
    kelas: String(remote.kelas ?? local.kelas ?? '').trim().slice(0, 16),
    nim: String(remote.nim ?? local.nim ?? '').trim().slice(0, 24),
    prodi: String(rawProdi || '').trim().slice(0, 48),
    universitas,
    jurusan,
    rapor,
    bio: String(remote.bio ?? local.bio ?? '').trim().slice(0, 140),
    avatarBorder: sanitizeBorderId(local.avatarBorder ?? remote.avatarBorder ?? 'none'),
    photoURL,
  };
}

/** Identitas terpadu "1 Akun SynnnW" untuk dipakai di Quiziz, 26Menfess, dan Dashboard Client. */
export function getUnifiedUserIdentity(user) {
  if (!user) {
    return { name: 'Tamu', displayName: 'Tamu', photoURL: '', initial: 'T', email: '' };
  }
  const prof = readQuizProfile(user);
  const displayName = prof.displayName || user.displayName || user.email?.split('@')[0] || 'Pengguna';
  const initial = (displayName[0] || user.email?.[0] || 'U').toUpperCase();
  return {
    name: displayName,
    displayName,
    photoURL: prof.photoURL || '',
    initial,
    email: user.email || '',
    jurusan: prof.jurusan || '',
    universitas: prof.universitas || '',
  };
}

/**
 * Menyimpan perubahan profil Quiziz (Nama, Kelas, NIM, Prodi, Universitas, Jurusan, Rapor, Bio, Border Avatar).
 * TIDAK pernah menyentuh avatar_url / picture / photo_url maupun email/role admin.
 */
export async function saveQuizProfile(user, draft) {
  if (!user?.uid || user.isAnonymous) {
    throw new Error('Silakan masuk dengan akun Google atau Email dulu buat nyimpen profil ya.');
  }

  const existing = readQuizProfile(user);
  const displayName = String(draft?.displayName ?? existing.displayName ?? '').trim().replace(/\s+/g, ' ').slice(0, 24);
  if (displayName.length < 2) {
    throw new Error('Nama tampilan minimal 2 karakter ya.');
  }
  if (isReservedQuizName(displayName)) {
    throw new Error('Nama itu udah dicadangin, coba pilih nama lain ya.');
  }

  const kelas = String(draft?.kelas ?? existing.kelas ?? '').trim().slice(0, 16);
  const nim = String(draft?.nim ?? existing.nim ?? '').trim().replace(/[^a-zA-Z0-9._\-\s]/g, '').slice(0, 24);
  const prodi = String(draft?.prodi ?? existing.prodi ?? '').trim().slice(0, 48);
  const universitas = sanitizeUniversitas(draft?.universitas ?? existing.universitas ?? '');
  const jurusan = sanitizeJurusan(draft?.jurusan ?? existing.jurusan ?? '');
  const rapor = normalizeRaporMap(draft?.rapor ?? existing.rapor ?? {});
  const bio = String(draft?.bio ?? existing.bio ?? '').trim().slice(0, 140);
  const avatarBorder = sanitizeBorderId(draft?.avatarBorder ?? existing.avatarBorder ?? 'none');

  const quizProfile = {
    displayName,
    kelas,
    nim,
    prodi,
    universitas,
    jurusan,
    rapor,
    bio,
    avatarBorder,
  };

  // 1. Simpan cache lokal instan agar TopBar & halaman lain langsung berubah
  try {
    localStorage.setItem(lsKey(user.uid), JSON.stringify(quizProfile));
    if (jurusan) {
      localStorage.setItem(jurusanLsKey(user.uid), jurusan);
      localStorage.setItem(jurusanLsKey(null), jurusan);
    }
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

/** Simpan data Rapor Semester 1–8 saja tanpa menimpa field profil lain. */
export async function saveQuizRapor(user, raporDraft) {
  const existing = readQuizProfile(user);
  return saveQuizProfile(user, { ...existing, rapor: normalizeRaporMap(raporDraft) });
}

/** Simpan pilihan border profil secara langsung (1 klik). */
export async function saveAvatarBorder(user, borderId) {
  const existing = readQuizProfile(user);
  return saveQuizProfile(user, { ...existing, avatarBorder: sanitizeBorderId(borderId) });
}
