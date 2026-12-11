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
    scope: 'Kisi-kisi UAS: TM 9–15 (BAB 8–14 · TM 8 = UTS) · 50 soal sulit baru + 150 soal belajar + 50 simulasi paket 2 + 35 ringkas + 14 BAB Per-TM (525 soal) + Potret Tokoh',
    statusLabel: 'UAS + BAB 8–14 (810 Soal)',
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
    scope: 'UAS TM 9–15 (100 Soal UAS + 50 Soal Latihan HOTS C4–C5) + 14 TM Latihan Per-TM (30 Soal/TM = 420 Soal) + Diagram PPT & LKM 1–4',
    statusLabel: 'UAS + 14 TM (570 Soal)',
    statusReady: true,
    ctaLabel: 'Buka UAS (100+50) & 14 TM KDK',
    to: '/quiziz/kdk',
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
    scope: 'UAS PPT TM 9–15 (150 Belajar + 50 Simulasi 50m) + 14 TM Per-TM (420 Soal) + 14 Praktikum Mandiri (280 Soal) + Visual 3D/2D & Gambar Modul',
    statusLabel: 'UAS + 14 TM + 14 Prak',
    statusReady: true,
    ctaLabel: 'Buka UAS & 14 Prak IBD',
    to: '/quiziz/ibd',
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
export const UAS_SESSION_CHANGE_EVENT = 'qz:uas-session-change';

/** Membaca sesi pilihan pengguna ('1' = Kelas A & B, '2' = Kelas C & D) dari localStorage */
export function getSavedUasSession() {
  try {
    const v = localStorage.getItem(UAS_SESSION_LS_KEY);
    return v === '2' ? '2' : '1';
  } catch {
    return '1';
  }
}

/** Menyimpan sesi pilihan pengguna ('1' atau '2') dan memberi tahu komponen banner/countdown */
export function saveUasSession(session) {
  const clean = session === '2' ? '2' : '1';
  try { localStorage.setItem(UAS_SESSION_LS_KEY, clean); } catch { /* ignore */ }
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    try {
      window.dispatchEvent(new CustomEvent(UAS_SESSION_CHANGE_EVENT, { detail: { session: clean } }));
    } catch { /* ignore */ }
  }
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

/**
 * Mengambil matkul ujian terdekat yang masih ongoing atau upcoming untuk sesi tertentu ('1' atau '2').
 * Otomatis maju ke matkul berikutnya begitu countdown matkul sebelumnya selesai (state === 'done').
 */
export function getNextExamForSession(
  subjects = UAS_SUBJECTS,
  session = '1',
  overrides = {},
  nowMs = Date.now()
) {
  const cleanSession = session === '2' ? '2' : '1';
  const enriched = subjects.map((s) => {
    const dateIso = getSubjectExamIso(s, cleanSession, overrides);
    const activeTime = getSubjectSessionTime(s, cleanSession);
    const countdown = getCountdownParts(dateIso, nowMs);
    return { ...s, session: cleanSession, dateIso, activeTime, countdown };
  });

  const active = enriched
    .filter((s) => s.countdown.state === 'ongoing' || s.countdown.state === 'upcoming')
    .sort((a, b) => a.countdown.diffMs - b.countdown.diffMs);

  const pendingMku = enriched.filter((s) => s.countdown.state === 'unset');

  return {
    allDone: active.length === 0,
    entry: active[0] || null,
    activeList: active,
    pendingMku,
    allSubjects: enriched,
  };
}

/**
 * Mengurutkan daftar matkul UAS:
 * 1. Sedang berlangsung ('ongoing') — paling atas
 * 2. Akan ujian ('upcoming') — naik ke atas, paling dekat lebih dulu
 * 3. Jadwal menyusul ('unset', belum ujian) — di bawah yang sudah terjadwal, di atas yang selesai
 * 4. Ujian selesai ('done') — turun ke bawah (tetap bisa diklik)
 */
export function sortUasSubjectsByExamState(subjectsWithSchedule = []) {
  const rankOf = (state) => {
    if (state === 'ongoing') return 0;
    if (state === 'upcoming') return 1;
    if (state === 'unset') return 2;
    return 3; // 'done'
  };

  return subjectsWithSchedule
    .map((item, idx) => ({ item, idx }))
    .sort((a, b) => {
      const ra = rankOf(a.item?.countdown?.state);
      const rb = rankOf(b.item?.countdown?.state);
      if (ra !== rb) return ra - rb;
      if (ra === 1) {
        const da = Number(a.item?.countdown?.diffMs ?? Infinity);
        const db = Number(b.item?.countdown?.diffMs ?? Infinity);
        if (da !== db) return da - db;
      }
      return a.idx - b.idx;
    })
    .map((wrap) => wrap.item);
}

/**
 * Menentukan target peringatan header UAS yang otomatis maju begitu countdown selesai,
 * memperhitungkan Sesi 1 (Kelas A & B) dan Sesi 2 (Kelas C & D) sekaligus.
 * Jika sesi pilihan user sudah selesai semua tetapi sesi lain masih aktif/mendekati, otomatis beralih ke sesi aktif tersebut.
 */
export function getApproachingUrgentTarget(
  subjects = UAS_SUBJECTS,
  preferredSession = '1',
  overrides = {},
  nowMs = Date.now()
) {
  const pref = preferredSession === '2' ? '2' : '1';
  const other = pref === '2' ? '1' : '2';

  const prefRes = getNextExamForSession(subjects, pref, overrides, nowMs);
  const otherRes = getNextExamForSession(subjects, other, overrides, nowMs);

  const allSlots = [
    ...prefRes.activeList.map((e) => ({ ...e, preferred: true })),
    ...otherRes.activeList.map((e) => ({ ...e, preferred: false })),
  ].sort((a, b) => a.countdown.diffMs - b.countdown.diffMs);

  // Jika ada sesi lain yang SEDANG BERLANGSUNG sementara sesi pilihan user baru selesai/belum mulai
  const otherOngoing = otherRes.activeList.find((e) => e.countdown.state === 'ongoing') || null;
  // Jika pada hari yang sama sesi lain masih lebih dekat dari matkul sesi pilihan berikutnya
  const earliestOverall = allSlots[0] || null;
  const primary = prefRes.entry || earliestOverall;

  return {
    allDone: !primary,
    entry: primary,
    preferredSession: pref,
    otherSessionLive: otherOngoing && primary?.slug !== otherOngoing.slug ? otherOngoing : otherOngoing?.session !== primary?.session ? otherOngoing : null,
    earliestOverall,
    hasAnyActiveCountdown: allSlots.length > 0,
  };
}

/** Preferensi tampil/sembunyikan blok Countdown & Sesi UAS (default: tersembunyi agar tampilan lebih tenang). */
export const UAS_CD_VISIBLE_LS_KEY = 'qz_uas_cd_visible_v1';
export const UAS_CD_VISIBILITY_EVENT = 'qz:uas-cd-visibility-change';

export function getUasCountdownVisible() {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(UAS_CD_VISIBLE_LS_KEY) === '1';
  } catch {
    return false;
  }
}

export function saveUasCountdownVisible(visible) {
  const next = Boolean(visible);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(UAS_CD_VISIBLE_LS_KEY, next ? '1' : '0');
    } catch { /* ignore */ }
    try {
      window.dispatchEvent(new CustomEvent(UAS_CD_VISIBILITY_EVENT, { detail: { visible: next } }));
    } catch { /* ignore */ }
  }
  return next;
}

