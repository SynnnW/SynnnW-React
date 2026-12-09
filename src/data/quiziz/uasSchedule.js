// src/data/quiziz/uasSchedule.js
// Jadwal resmi UAS FKEP Semester 1 (Desember 2026) — Sesi 1 (Kelas A & B) dan Sesi 2 (Kelas C & D).
// Format tanggal menggunakan ISO 8601 WIB (+07:00) agar countdown akurat di semua perangkat.
// Admin tetap dapat menyesuaikan tanggal & jam langsung dari halaman /quizizuas (tersimpan di Supabase).

export const UAS_SESSION_OPTIONS = [
  { id: '1', label: 'Sesi 1', classes: 'Kelas A & B' },
  { id: '2', label: 'Sesi 2', classes: 'Kelas C & D' },
];

export const UAS_SUBJECTS = [
  {
    slug: 'komdas',
    name: 'Komunikasi Dasar Keperawatan',
    short: 'Komdas',
    icon: '💬',
    dayLabel: 'Selasa, 8 Desember 2026',
    sesi1Iso: '2026-12-08T08:00:00+07:00',
    sesi2Iso: '2026-12-08T09:00:00+07:00',
    sesi1Time: '08.00 – 09.00 WIB',
    sesi2Time: '09.00 – 10.00 WIB',
    defaultDateIso: '2026-12-08T08:00:00+07:00',
    scope: 'Kisi-kisi Resmi 60 Soal HOTS + UAS TM 9–14 (200 soal) + 13 TM Per-TM (390 soal) + Arsip UTS (200 soal) + OSCE',
    statusLabel: 'Kisi-Kisi Resmi + 850 Soal',
    statusReady: true,
    ctaLabel: 'Buka UAS & Kisi-Kisi 60 Soal',
    to: '/quizizuas/komdas',
    materiTo: '/quiziz/komdas/materi',
    utsTo: '/quizizuas/uts?matkul=komdas',
  },
  {
    slug: 'kesglob',
    name: 'Kesehatan Global',
    short: 'KesGlob',
    icon: '🌍',
    dayLabel: 'Jumat, 11 Desember 2026',
    sesi1Iso: '2026-12-11T07:30:00+07:00',
    sesi2Iso: '2026-12-11T08:30:00+07:00',
    sesi1Time: '07.30 – 08.30 WIB',
    sesi2Time: '08.30 – 09.30 WIB',
    defaultDateIso: '2026-12-11T07:30:00+07:00',
    scope: 'UAS TM 9–15 (150 Soal Belajar + 50 Simulasi 50 Menit) + 14 TM Per-TM (420 Soal) + Materi Visual SVG + Arsip UTS (150 Soal)',
    statusLabel: 'UAS + 14 TM (770 Soal)',
    statusReady: true,
    ctaLabel: 'Buka UAS & 14 TM KesGlob',
    to: '/quiziz/kesglob',
    materiTo: '/quiziz/kesglob/materi',
    utsTo: '/quizizuas/uts?matkul=kesglob',
  },
  {
    slug: 'ftk',
    name: 'Falsafah dan Teori Keperawatan',
    short: 'FTK',
    icon: '🩺',
    dayLabel: 'Jumat, 11 Desember 2026',
    sesi1Iso: '2026-12-11T14:45:00+07:00',
    sesi2Iso: '2026-12-11T15:45:00+07:00',
    sesi1Time: '14.45 – 15.45 WIB',
    sesi2Time: '15.45 – 16.45 WIB',
    defaultDateIso: '2026-12-11T14:45:00+07:00',
    scope: 'Kisi-kisi UAS: TM 9–15 (BAB 8–14 · TM 8 = UTS) · 200 soal UAS + 105 soal tambahan buku/tokoh + 14 BAB Per-TM (525 soal)',
    statusLabel: 'UAS + BAB 8–14 (725 Soal)',
    statusReady: true,
    ctaLabel: 'Buka UAS & Per-TM (BAB 8–14)',
    to: '/quizizuas/ftk',
    materiTo: '/quiziz/ftk/materi',
    utsTo: '/quizizuas/uts?matkul=ftk',
  },
  {
    slug: 'bahasainggris',
    name: 'Bahasa Inggris',
    short: 'Bahasa Inggris',
    icon: '🇬🇧',
    dayLabel: 'Senin, 14 Desember 2026',
    sesi1Iso: '2026-12-14T07:30:00+07:00',
    sesi2Iso: '2026-12-14T08:30:00+07:00',
    sesi1Time: '07.30 – 08.30 WIB',
    sesi2Time: '08.30 – 09.30 WIB',
    defaultDateIso: '2026-12-14T07:30:00+07:00',
    scope: 'Grammar, Vocabulary & Reading Comprehension (100 Belajar + 50 Simulasi)',
    statusLabel: 'UAS Siap',
    statusReady: true,
    ctaLabel: 'Mulai Latsol UAS',
    to: '/quiziz/bahasainggris',
    materiTo: '/quiziz/bahasainggris/materi',
    utsTo: null,
  },
  {
    slug: 'kdk',
    name: 'Konsep Dasar Keperawatan',
    short: 'KDK',
    icon: '📋',
    dayLabel: 'Rabu, 16 Desember 2026',
    sesi1Iso: '2026-12-16T13:00:00+07:00',
    sesi2Iso: '2026-12-16T14:00:00+07:00',
    sesi1Time: '13.00 – 14.00 WIB',
    sesi2Time: '14.00 – 15.00 WIB',
    defaultDateIso: '2026-12-16T13:00:00+07:00',
    scope: 'Materi Konsep Dasar Keperawatan siap dipelajari, bank soal UAS menyusul',
    statusLabel: 'Materi Siap',
    statusReady: true,
    ctaLabel: 'Baca Materi KDK',
    to: '/quiziz/kdk/materi',
    materiTo: '/quiziz/kdk/materi',
    utsTo: null,
  },
  {
    slug: 'ibd',
    name: 'Ilmu Biomedik Dasar',
    short: 'IBD',
    icon: '🧬',
    dayLabel: 'Kamis, 17 Desember 2026',
    sesi1Iso: '2026-12-17T13:00:00+07:00',
    sesi2Iso: '2026-12-17T14:00:00+07:00',
    sesi1Time: '13.00 – 14.00 WIB',
    sesi2Time: '14.00 – 15.00 WIB',
    defaultDateIso: '2026-12-17T13:00:00+07:00',
    scope: 'Materi UAS 7 sistem (Indera–Cairan) + Bank Soal UTS 250 soal + Anatomy Structured (Beta) 3D',
    statusLabel: 'Materi + 3D Beta',
    statusReady: true,
    ctaLabel: 'Buka Materi & UTS',
    to: '/quizizuas/uts?matkul=ibd',
    materiTo: '/quiziz/ibd/materi',
    utsTo: '/quizizuas/uts?matkul=ibd',
    extraTo: '/anatomy-lab',
    extraLabel: 'Anatomy Structured (Beta)',
  },
  {
    slug: 'pai',
    name: 'Pendidikan Agama Islam',
    short: 'PAI',
    icon: '🕌',
    dayLabel: 'Jadwal menyusul (MKU)',
    sesi1Iso: null,
    sesi2Iso: null,
    sesi1Time: null,
    sesi2Time: null,
    defaultDateIso: null,
    scope: 'Bank soal & jadwal resmi MKU dalam persiapan',
    statusLabel: 'Menyusul',
    statusReady: false,
    ctaLabel: 'Lihat Halaman PAI',
    to: '/quiziz/pai',
    materiTo: null,
    utsTo: null,
  },
  {
    slug: 'pancasila',
    name: 'Pendidikan Pancasila',
    short: 'Pancasila',
    icon: '🇮🇩',
    dayLabel: 'Jadwal menyusul (MKU)',
    sesi1Iso: null,
    sesi2Iso: null,
    sesi1Time: null,
    sesi2Time: null,
    defaultDateIso: null,
    scope: 'Bank soal & jadwal resmi MKU dalam persiapan',
    statusLabel: 'Menyusul',
    statusReady: false,
    ctaLabel: 'Lihat Halaman Pancasila',
    to: '/quiziz/pancasila',
    materiTo: null,
    utsTo: null,
  },
];

export const UAS_SCHEDULE_DOC = { collection: 'quizToggles', docId: 'uasScheduleV2' };
export const UAS_SCHEDULE_LS_KEY = 'qz_uas_schedule_overrides_v2';
export const UAS_SESSION_LS_KEY = 'qz_uas_session_v1';

/** Membaca sesi pilihan pengguna ('1' = Kelas A & B, '2' = Kelas C & D) dari localStorage */
export function getSavedUasSession() {
  try {
    const v = localStorage.getItem(UAS_SESSION_LS_KEY);
    return v === '2' ? '2' : '1';
  } catch {
    return '1';
  }
}

/** Menyimpan sesi pilihan pengguna ('1' atau '2') */
export function saveUasSession(session) {
  const clean = session === '2' ? '2' : '1';
  try { localStorage.setItem(UAS_SESSION_LS_KEY, clean); } catch { /* ignore */ }
  return clean;
}

/** Mengambil ISO jadwal aktif untuk matkul & sesi tertentu (memperhatikan override admin bila ada) */
export function getSubjectExamIso(subject, session = '1', overrides = {}) {
  if (!subject) return null;
  const sessionKey = `${subject.slug}_s${session === '2' ? '2' : '1'}`;
  if (overrides?.[sessionKey]) return overrides[sessionKey];
  if (overrides?.[subject.slug]) return overrides[subject.slug];
  return session === '2' ? (subject.sesi2Iso || subject.sesi1Iso) : subject.sesi1Iso;
}

/** Mengambil label rentang jam sesi yang sedang aktif (contoh: "08.00 – 09.00 WIB") */
export function getSubjectSessionTime(subject, session = '1') {
  if (!subject) return null;
  return session === '2' ? subject.sesi2Time : subject.sesi1Time;
}

/** Mengubah ISO string menjadi nilai <input type="datetime-local"> zona lokal/WIB */
export function isoToLocalInput(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** Mengubah nilai <input type="datetime-local"> menjadi ISO WIB (+07:00) */
export function localInputToWibIso(val) {
  if (!val) return '';
  return val.length === 16 ? `${val}:00+07:00` : `${val}+07:00`;
}

/** Format tanggal + jam Indonesia yang rapi, contoh: "Sel, 8 Des 2026 · 08.00 WIB" */
export function formatExamDate(iso, fallbackLabel = 'Jadwal menyusul (MKU)') {
  if (!iso) return fallbackLabel;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return fallbackLabel;
  const datePart = d.toLocaleDateString('id-ID', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  });
  const timePart = d.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Jakarta',
  });
  return `${datePart} · ${timePart} WIB`;
}

/** Hitung sisa waktu menuju jadwal ujian (durasi ujian CBT 60 menit) */
export function getCountdownParts(iso, nowMs = Date.now()) {
  if (!iso) return { state: 'unset', days: 0, hours: 0, minutes: 0, seconds: 0, diffMs: Infinity };
  const targetMs = new Date(iso).getTime();
  if (Number.isNaN(targetMs)) return { state: 'unset', days: 0, hours: 0, minutes: 0, seconds: 0, diffMs: Infinity };
  const diffMs = targetMs - nowMs;
  const durationMs = 60 * 60 * 1000; // 1 jam sesuai jadwal CBT
  if (diffMs <= 0 && diffMs > -durationMs) {
    return { state: 'ongoing', days: 0, hours: 0, minutes: 0, seconds: 0, diffMs };
  }
  if (diffMs <= -durationMs) {
    return { state: 'done', days: 0, hours: 0, minutes: 0, seconds: 0, diffMs };
  }
  const totalSec = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { state: 'upcoming', days, hours, minutes, seconds, diffMs };
}
