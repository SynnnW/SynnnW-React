// src/lib/quizProfilePure.js
// Logika murni (bebas Vite/Supabase) untuk profil Quiziz, auto-fill email UNEJ, jurusan, dan rapor.
// Di-re-export oleh src/lib/quizProfile.js agar bisa diuji langsung via node:test.

export const QUIZ_KELAS_OPTIONS = ['A', 'B', 'C', 'D', 'Lainnya'];

export const QUIZ_UNIVERSITAS_OPTIONS = [
  'Universitas Jember',
  'Politeknik Negeri Jember',
];

export const QUIZ_JURUSAN_OPTIONS = [
  {
    id: 'keperawatan',
    label: 'Ilmu Keperawatan',
    shortLabel: 'Keperawatan',
    kicker: 'FKEP · 8 Matkul Aktif',
    desc: 'Latihan soal, rangkuman materi, Anatomy Lab 3D, arsip UTS, dan persiapan UAS khusus Ilmu Keperawatan.',
    icon: 'fa-user-nurse',
  },
  {
    id: 'gizi-klinik',
    label: 'Gizi Klinik',
    shortLabel: 'Gizi Klinik',
    kicker: 'Prodi Gizi · Ilmu Gizi & ANFIS',
    desc: 'Akses ruang belajar Gizi Klinik lengkap dengan Ilmu Gizi dan Anatomi Fisiologi (ANFIS) dalam satu portal.',
    icon: 'fa-apple-whole',
  },
];

export const QUIZ_PRODI_SUGGESTIONS = [
  'Ilmu Keperawatan',
  'Gizi Klinik',
  'Kesehatan Masyarakat',
  'Pendidikan Dokter',
  'Farmasi',
  'Keperawatan',
];

export const RAPOR_SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];

const RESERVED_RE = /^(ns|mr)[\s._-]*leo$/i;
const UNEJ_NIM_EMAIL_RE = /^(\d{12})@mail\.unej\.ac\.id$/i;
const VALID_JURUSAN_SET = new Set(QUIZ_JURUSAN_OPTIONS.map((j) => j.id));

export function isReservedQuizName(raw) {
  const s = String(raw || '').trim().replace(/\s+/g, ' ');
  return RESERVED_RE.test(s);
}

export function sanitizeUniversitas(raw) {
  const s = String(raw || '').trim();
  return QUIZ_UNIVERSITAS_OPTIONS.includes(s) ? s : '';
}

export function sanitizeJurusan(raw) {
  const s = String(raw || '').trim().toLowerCase();
  return VALID_JURUSAN_SET.has(s) ? s : '';
}

/**
 * Deteksi otomatis NIM & Universitas dari email kampus UNEJ (`12digit@mail.unej.ac.id`).
 * PENTING: Prodi TIDAK pernah ditebak dari NIM — user harus selalu memilih prodi sendiri.
 */
export function parseUnejEmailAutofill(email) {
  const clean = String(email || '').trim();
  const match = UNEJ_NIM_EMAIL_RE.exec(clean);
  if (!match) {
    return { matched: false, nim: '', universitas: '' };
  }
  return {
    matched: true,
    nim: match[1],
    universitas: 'Universitas Jember',
  };
}

/** Normalisasi struktur rapor Semester 1–8 agar selalu aman disimpan & dibaca. */
export function normalizeRaporMap(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const out = {};
  for (const sem of RAPOR_SEMESTERS) {
    const key = String(sem);
    const entry = src[key] && typeof src[key] === 'object' ? src[key] : {};
    const ips = String(entry.ips ?? '').trim().slice(0, 6);
    const sks = String(entry.sks ?? '').trim().slice(0, 4);
    const catatan = String(entry.catatan ?? '').trim().slice(0, 160);
    const items = Array.isArray(entry.items)
      ? entry.items.slice(0, 16).map((it) => ({
          matkul: String(it?.matkul ?? '').trim().slice(0, 48),
          nilai: String(it?.nilai ?? '').trim().slice(0, 8),
        }))
      : [];
    out[key] = { ips, sks, catatan, items };
  }
  return out;
}
