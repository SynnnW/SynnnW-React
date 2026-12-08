// src/lib/uasPrivateVault.js
// Brankas Nilai UAS Pribadi (100% lokal di perangkat pengguna via localStorage, tidak dikirim ke server/admin)
// + Generator SVG Share Card IG Story 9:16 & 1:1 ala YouTube Recap dengan Aurora Mesh Cloud-Blue
//   (persis referensi gambar user) & 3 Karakter Pico 2D beranimasi dengan ekspresi/emote berbeda.

export const UAS_VAULT_LS_KEY = 'qz_uas_private_scores_v1';
export const UAS_VAULT_META_LS_KEY = 'qz_uas_private_meta_v1';
export const UAS_RAPOT_ALL_TERMS_LS_KEY = 'qz_uas_rapot_2026_2030_v1';
export const DEFAULT_RAPOT_TERM = '2026-S1';

/** Daftar 8 Semester Perjalanan Kuliah & Recap 2026 – 2030 */
export const RAPOT_TERMS_2026_2030 = [
  { code: '2026-S1', academicYear: 2026, semesterNo: 1, label: 'Semester 1 · 2026/2027 (Ganjil)', shortLabel: '2026 · Sem 1' },
  { code: '2027-S2', academicYear: 2027, semesterNo: 2, label: 'Semester 2 · 2026/2027 (Genap)', shortLabel: '2027 · Sem 2' },
  { code: '2027-S3', academicYear: 2027, semesterNo: 3, label: 'Semester 3 · 2027/2028 (Ganjil)', shortLabel: '2027 · Sem 3' },
  { code: '2028-S4', academicYear: 2028, semesterNo: 4, label: 'Semester 4 · 2027/2028 (Genap)', shortLabel: '2028 · Sem 4' },
  { code: '2028-S5', academicYear: 2028, semesterNo: 5, label: 'Semester 5 · 2028/2029 (Ganjil)', shortLabel: '2028 · Sem 5' },
  { code: '2029-S6', academicYear: 2029, semesterNo: 6, label: 'Semester 6 · 2028/2029 (Genap)', shortLabel: '2029 · Sem 6' },
  { code: '2029-S7', academicYear: 2029, semesterNo: 7, label: 'Semester 7 · 2029/2030 (Ganjil)', shortLabel: '2029 · Sem 7' },
  { code: '2030-S8', academicYear: 2030, semesterNo: 8, label: 'Semester 8 · 2029/2030 (Lulus 2030)', shortLabel: '2030 · Sem 8' },
];

export function getRapotTermMeta(termCode = DEFAULT_RAPOT_TERM) {
  return (
    RAPOT_TERMS_2026_2030.find((t) => t.code === termCode) ||
    RAPOT_TERMS_2026_2030[0]
  );
}

/** Daftar Tema Warna Aurora Mesh untuk IG Story Recap */
export const STORY_MESH_THEMES = [
  {
    id: 'cloud-blue',
    label: 'Cloud Blue Aurora (Persis Gambar)',
    baseTop: '#dff1ff',
    baseMid: '#f7fbff',
    baseBot: '#d6ecff',
    blob1: '#3b82f6', // Cerulean blue kiri-atas
    blob2: '#60a5fa', // Sky blue tengah-kiri
    blob3: '#7dd3fc', // Ice cyan kanan-atas
    blob4: '#4f7df3', // Royal periwinkle kanan-bawah
    blob5: '#a5b4fc', // Soft lavender mist bawah-kiri
    cardFill: 'rgba(255, 255, 255, 0.92)',
    cardStroke: 'rgba(255, 255, 255, 0.98)',
    shadowCol: 'rgba(37, 99, 235, 0.18)',
    inkPrimary: '#0f172a',
    inkSecondary: '#334155',
    inkMuted: '#64748b',
    accentMain: '#2563eb',
    accentSoft: '#dbeafe',
    badgeGrad1: '#2563eb',
    badgeGrad2: '#38bdf8',
  },
  {
    id: 'lavender-dream',
    label: 'Periwinkle & Dreamy Violet',
    baseTop: '#ece8ff',
    baseMid: '#faf8ff',
    baseBot: '#e0e7ff',
    blob1: '#6366f1',
    blob2: '#818cf8',
    blob3: '#38bdf8',
    blob4: '#7c3aed',
    blob5: '#c084fc',
    cardFill: 'rgba(255, 255, 255, 0.92)',
    cardStroke: 'rgba(255, 255, 255, 0.98)',
    shadowCol: 'rgba(99, 102, 241, 0.19)',
    inkPrimary: '#1e1b4b',
    inkSecondary: '#312e81',
    inkMuted: '#6366f1',
    accentMain: '#4f46e5',
    accentSoft: '#e0e7ff',
    badgeGrad1: '#4f46e5',
    badgeGrad2: '#ec4899',
  },
  {
    id: 'matcha-sky',
    label: 'Pico Matcha & Sky Cloud',
    baseTop: '#e6f9f0',
    baseMid: '#f8fffb',
    baseBot: '#e0f2fe',
    blob1: '#10b981',
    blob2: '#38bdf8',
    blob3: '#84cc16',
    blob4: '#0284c7',
    blob5: '#6ee7b7',
    cardFill: 'rgba(255, 255, 255, 0.92)',
    cardStroke: 'rgba(255, 255, 255, 0.98)',
    shadowCol: 'rgba(16, 185, 129, 0.18)',
    inkPrimary: '#064e3b',
    inkSecondary: '#0f172a',
    inkMuted: '#475569',
    accentMain: '#059669',
    accentSoft: '#d1fae5',
    badgeGrad1: '#059669',
    badgeGrad2: '#0284c7',
  },
  {
    id: 'sunset-recap',
    label: 'YouTube Recap Sunset Glow',
    baseTop: '#ffe8e5',
    baseMid: '#fffaf5',
    baseBot: '#e0e7ff',
    blob1: '#f43f5e',
    blob2: '#fb923c',
    blob3: '#38bdf8',
    blob4: '#6366f1',
    blob5: '#f472b6',
    cardFill: 'rgba(255, 255, 255, 0.92)',
    cardStroke: 'rgba(255, 255, 255, 0.98)',
    shadowCol: 'rgba(244, 63, 94, 0.17)',
    inkPrimary: '#18181b',
    inkSecondary: '#3f3f46',
    inkMuted: '#71717a',
    accentMain: '#e11d48',
    accentSoft: '#ffe4e6',
    badgeGrad1: '#e11d48',
    badgeGrad2: '#f97316',
  },
];

/** Konversi nilai angka (0–100) ke huruf mutu & bobot standar FKEP UNEJ */
export function letterGradeForScore(score) {
  const n = Number(score);
  if (!Number.isFinite(n) || n < 0) return { letter: '-', weight: 0, label: 'Belum diisi' };
  if (n >= 80) return { letter: 'A', weight: 4.0, label: 'Sangat Istimewa' };
  if (n >= 75) return { letter: 'AB', weight: 3.5, label: 'Istimewa' };
  if (n >= 70) return { letter: 'B', weight: 3.0, label: 'Baik' };
  if (n >= 65) return { letter: 'BC', weight: 2.5, label: 'Cukup Baik' };
  if (n >= 60) return { letter: 'C', weight: 2.0, label: 'Cukup' };
  if (n >= 50) return { letter: 'D', weight: 1.0, label: 'Kurang' };
  return { letter: 'E', weight: 0.0, label: 'Perlu Perbaikan' };
}

/** Persona ala YouTube Recap berdasarkan nilai UAS */
export function computeNursingRecapPersona(score, summary = null, subjectShort = 'UAS') {
  const s = Number(score) || 0;
  const count = summary?.count || 1;
  if (s >= 90) {
    return {
      archetype: 'The Clinical Case Mastermind',
      tag: 'TOP 1% HOTS SOLVER',
      vibe: 'Diagnosa cepat, intervensi tepat, soal jebakan lewat!',
      stat1Label: 'Akurasi Klinis',
      stat1Val: `${Math.min(99, Math.round(s))}%`,
      stat2Label: 'Level Fokus',
      stat2Val: ' S-Tier',
      badgeText: `MVP ${subjectShort.toUpperCase()} 2026`,
    };
  }
  if (s >= 80) {
    return {
      archetype: 'The Florence Nightingale Heir',
      tag: 'PREDIKAT A ACHIEVER',
      vibe: 'Tenang saat ujian, tajam saat analisis studi kasus.',
      stat1Label: 'Penguasaan Materi',
      stat1Val: `${Math.round(s)}%`,
      stat2Label: 'Matkul Tuntas',
      stat2Val: `${count} Matkul`,
      badgeText: 'HONOR ROLL FKEP',
    };
  }
  if (s >= 72) {
    return {
      archetype: 'The Resilient Night-Shift Hero',
      tag: 'SOLID CLINICAL THINKER',
      vibe: 'Tahan banting hadapi 15 TM dan studi kasus panjang.',
      stat1Label: 'Skor Akhir',
      stat1Val: `${s}`,
      stat2Label: 'Status',
      stat2Val: 'Aman Terkendali',
      badgeText: 'SURVIVOR UAS 2026',
    };
  }
  return {
    archetype: 'The Unstoppable Comeback Nurse',
    tag: 'WARRIOR ANGKATAN 2026',
    vibe: 'Setiap ujian adalah pijakan buat bangkit lebih kencang!',
    stat1Label: 'Semangat',
    stat1Val: '100%',
    stat2Label: 'Target Berikutnya',
    stat2Val: 'Auto A!',
    badgeText: 'NEVER GIVE UP',
  };
}

/** Validasi & normalisasi input nilai UAS (0–100) */
export function normalizeUasScoreInput(rawScore, rawNote = '') {
  const trimmed = String(rawScore ?? '').trim().replace(',', '.');
  if (!trimmed) {
    return { valid: false, error: 'Masukkan nilai angka antara 0 sampai 100.' };
  }
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num < 0 || num > 100) {
    return { valid: false, error: 'Nilai harus berupa angka valid antara 0 hingga 100.' };
  }
  const rounded = Math.round(num * 10) / 10;
  const grade = letterGradeForScore(rounded);
  return {
    valid: true,
    score: rounded,
    letter: grade.letter,
    weight: grade.weight,
    gradeLabel: grade.label,
    note: String(rawNote ?? '').trim().slice(0, 140),
    error: '',
  };
}

/** Hitung ringkasan nilai UAS pribadi dari daftar matkul */
export function computeUasVaultSummary(entriesBySlug = {}, subjects = []) {
  const validEntries = [];
  for (const subj of subjects) {
    const entry = entriesBySlug?.[subj.slug];
    if (entry && typeof entry.score === 'number' && Number.isFinite(entry.score)) {
      const grade = letterGradeForScore(entry.score);
      validEntries.push({
        slug: subj.slug,
        name: subj.name,
        short: subj.short || subj.name,
        icon: subj.icon || '📘',
        score: entry.score,
        letter: entry.letter || grade.letter,
        weight: typeof entry.weight === 'number' ? entry.weight : grade.weight,
        note: entry.note || '',
        updatedAt: entry.updatedAt || null,
      });
    }
  }

  const count = validEntries.length;
  if (count === 0) {
    return {
      count: 0,
      totalSubjects: subjects.length,
      avgScore: 0,
      avgGpa: 0,
      bestSubject: null,
      entries: [],
    };
  }

  const sumScore = validEntries.reduce((acc, item) => acc + item.score, 0);
  const sumWeight = validEntries.reduce((acc, item) => acc + item.weight, 0);
  const sorted = [...validEntries].sort((a, b) => b.score - a.score);

  return {
    count,
    totalSubjects: subjects.length,
    avgScore: Math.round((sumScore / count) * 10) / 10,
    avgGpa: Math.round((sumWeight / count) * 100) / 100,
    bestSubject: sorted[0],
    entries: validEntries,
  };
}

/** Baca seluruh data Rapot Multi-Semester (2026 - 2030) dari localStorage */
export function readAllRapotTerms(storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  if (!storage) return {};
  let allTerms = {};
  try {
    const rawAll = storage.getItem(UAS_RAPOT_ALL_TERMS_LS_KEY);
    const parsedAll = rawAll ? JSON.parse(rawAll) : null;
    if (parsedAll && typeof parsedAll === 'object' && !Array.isArray(parsedAll)) {
      allTerms = { ...parsedAll };
    }
  } catch {
    allTerms = {};
  }

  // Migrasi/sinkronisasi otomatis dengan key lama (UAS_VAULT_LS_KEY) untuk semester default 2026-S1
  try {
    const rawLegacy = storage.getItem(UAS_VAULT_LS_KEY);
    const parsedLegacy = rawLegacy ? JSON.parse(rawLegacy) : null;
    if (parsedLegacy && typeof parsedLegacy === 'object' && !Array.isArray(parsedLegacy)) {
      allTerms[DEFAULT_RAPOT_TERM] = {
        ...(allTerms[DEFAULT_RAPOT_TERM] || {}),
        ...parsedLegacy,
      };
    }
  } catch {
    /* ignore */
  }
  return allTerms;
}

/** Simpan seluruh data Rapot Multi-Semester (2026 - 2030) ke localStorage */
export function writeAllRapotTerms(
  allTermsMap = {},
  storage = typeof localStorage !== 'undefined' ? localStorage : null
) {
  if (!storage) return allTermsMap;
  const cleanAll = allTermsMap && typeof allTermsMap === 'object' ? allTermsMap : {};
  try {
    storage.setItem(UAS_RAPOT_ALL_TERMS_LS_KEY, JSON.stringify(cleanAll));
    const defaultSlice =
      cleanAll[DEFAULT_RAPOT_TERM] && typeof cleanAll[DEFAULT_RAPOT_TERM] === 'object'
        ? cleanAll[DEFAULT_RAPOT_TERM]
        : {};
    storage.setItem(UAS_VAULT_LS_KEY, JSON.stringify(defaultSlice));
  } catch {
    /* ignore quota error */
  }
  return cleanAll;
}

/** Gabungkan data Rapot lokal & cloud Supabase berdasarkan timestamp updatedAt terbaru (anti hilang walau cache terhapus) */
export function mergeRapotTerms(localTerms = {}, remoteTerms = {}) {
  const loc = localTerms && typeof localTerms === 'object' ? localTerms : {};
  const rem = remoteTerms && typeof remoteTerms === 'object' ? remoteTerms : {};
  const termKeys = new Set([...Object.keys(loc), ...Object.keys(rem)]);
  const merged = {};

  for (const tCode of termKeys) {
    const lSubj = loc[tCode] && typeof loc[tCode] === 'object' ? loc[tCode] : {};
    const rSubj = rem[tCode] && typeof rem[tCode] === 'object' ? rem[tCode] : {};
    const slugs = new Set([...Object.keys(lSubj), ...Object.keys(rSubj)]);
    const outSubj = {};

    for (const slug of slugs) {
      const a = lSubj[slug];
      const b = rSubj[slug];
      const aValid = a && typeof a.score === 'number' && Number.isFinite(a.score);
      const bValid = b && typeof b.score === 'number' && Number.isFinite(b.score);
      if (aValid && bValid) {
        const aTime = Date.parse(a.updatedAt || '') || 0;
        const bTime = Date.parse(b.updatedAt || '') || 0;
        outSubj[slug] = aTime >= bTime ? a : b;
      } else if (aValid) {
        outSubj[slug] = a;
      } else if (bValid) {
        outSubj[slug] = b;
      }
    }

    if (Object.keys(outSubj).length > 0) {
      merged[tCode] = outSubj;
    }
  }
  return merged;
}

/** Hitung ringkasan Rapot Kumulatif 2026–2030 lintas semester (IPK Kumulatif, Total Matkul, Breakdown per Semester) */
export function computeMultiYearRapotSummary(allTermsMap = {}, subjects = []) {
  const safeAll = allTermsMap && typeof allTermsMap === 'object' ? allTermsMap : {};
  const termSummaries = [];
  let totalCourses = 0;
  let totalScoreSum = 0;
  let totalWeightSum = 0;
  let bestOverall = null;

  for (const term of RAPOT_TERMS_2026_2030) {
    const slice = safeAll[term.code] && typeof safeAll[term.code] === 'object' ? safeAll[term.code] : {};
    const entries = Object.values(slice).filter(
      (e) => e && typeof e.score === 'number' && Number.isFinite(e.score)
    );
    const count = entries.length;
    if (count > 0) {
      const sumScore = entries.reduce((acc, e) => acc + e.score, 0);
      const sumWeight = entries.reduce((acc, e) => {
        const g = letterGradeForScore(e.score);
        return acc + (typeof e.weight === 'number' ? e.weight : g.weight);
      }, 0);
      totalCourses += count;
      totalScoreSum += sumScore;
      totalWeightSum += sumWeight;

      for (const e of entries) {
        if (!bestOverall || e.score > bestOverall.score) {
          const subjMeta = subjects.find((s) => s.slug === e.slug);
          bestOverall = {
            ...e,
            termCode: term.code,
            termLabel: term.shortLabel,
            name: subjMeta?.name || e.subjectName || e.slug,
            short: subjMeta?.short || e.slug,
          };
        }
      }

      const ipsVal = Math.round((sumWeight / count) * 100) / 100;
      termSummaries.push({
        ...term,
        count,
        avgScore: Math.round((sumScore / count) * 10) / 10,
        ips: ipsVal,
        avgGpa: ipsVal,
      });
    } else {
      termSummaries.push({
        ...term,
        count: 0,
        avgScore: 0,
        ips: 0,
        avgGpa: 0,
      });
    }
  }

  const activeTermsCount = termSummaries.filter((t) => t.count > 0).length;
  const cumulativeAvgScore = totalCourses > 0 ? Math.round((totalScoreSum / totalCourses) * 10) / 10 : 0;
  const cumulativeIpk = totalCourses > 0 ? Math.round((totalWeightSum / totalCourses) * 100) / 100 : 0;

  return {
    totalCourses,
    totalRecordedCourses: totalCourses,
    activeTermsCount,
    activeSemestersCount: activeTermsCount,
    cumulativeAvgScore,
    cumulativeIpk,
    cumulativeGpa: cumulativeIpk,
    bestOverall,
    termSummaries,
  };
}

/** Baca data nilai UAS dari localStorage (mendukung parameter termCode untuk Semester 1..8 tahun 2026-2030) */
export function readUasVault(
  storage = typeof localStorage !== 'undefined' ? localStorage : null,
  termCode = DEFAULT_RAPOT_TERM
) {
  if (!storage) return {};
  const targetTerm = termCode || DEFAULT_RAPOT_TERM;
  const allTerms = readAllRapotTerms(storage);
  if (allTerms[targetTerm] && typeof allTerms[targetTerm] === 'object') {
    return allTerms[targetTerm];
  }
  return {};
}

/** Simpan nilai 1 mata kuliah ke brankas lokal (dan multi-semester Rapot 2026-2030) */
export function saveUasScoreEntry(
  slug,
  rawScoreOrObj,
  rawNoteOrStorage = '',
  maybeStorage = typeof localStorage !== 'undefined' ? localStorage : null,
  termCode = DEFAULT_RAPOT_TERM
) {
  const cleanSlug = String(slug || '').trim();
  if (!cleanSlug) return { ok: false, error: 'Mata kuliah tidak valid.' };

  let rawScore = rawScoreOrObj;
  let rawNote = rawNoteOrStorage;
  let storage = maybeStorage;
  let activeTerm = termCode || DEFAULT_RAPOT_TERM;
  let subjectName = '';

  if (rawScoreOrObj && typeof rawScoreOrObj === 'object' && !Array.isArray(rawScoreOrObj)) {
    rawScore = rawScoreOrObj.score;
    rawNote = rawScoreOrObj.note ?? '';
    if (rawScoreOrObj.termCode) activeTerm = rawScoreOrObj.termCode;
    if (rawScoreOrObj.subjectName) subjectName = String(rawScoreOrObj.subjectName);
    if (rawNoteOrStorage && typeof rawNoteOrStorage === 'object' && typeof rawNoteOrStorage.getItem === 'function') {
      storage = rawNoteOrStorage;
    } else if (typeof rawNoteOrStorage === 'string' && rawNoteOrStorage.startsWith('20')) {
      activeTerm = rawNoteOrStorage;
    }
  }

  const norm = normalizeUasScoreInput(rawScore, rawNote);
  if (!norm.valid) return { ok: false, error: norm.error };

  const allTerms = readAllRapotTerms(storage);
  const current = allTerms[activeTerm] && typeof allTerms[activeTerm] === 'object' ? allTerms[activeTerm] : {};
  const nextEntry = {
    slug: cleanSlug,
    ...(subjectName ? { subjectName } : {}),
    termCode: activeTerm,
    score: norm.score,
    letter: norm.letter,
    weight: norm.weight,
    gradeLabel: norm.gradeLabel,
    note: norm.note,
    updatedAt: new Date().toISOString(),
  };
  const nextVault = { ...current, [cleanSlug]: nextEntry };
  const nextAllTerms = { ...allTerms, [activeTerm]: nextVault };

  if (storage) {
    writeAllRapotTerms(nextAllTerms, storage);
  }
  return { ok: true, entry: nextEntry, vault: nextVault, allTerms: nextAllTerms, termCode: activeTerm };
}

/** Hapus nilai 1 mata kuliah dari brankas lokal & Rapot 2026-2030 */
export function removeUasScoreEntry(
  slug,
  storage = typeof localStorage !== 'undefined' ? localStorage : null,
  termCode = DEFAULT_RAPOT_TERM
) {
  const activeTerm = termCode || DEFAULT_RAPOT_TERM;
  const allTerms = readAllRapotTerms(storage);
  const current = allTerms[activeTerm] && typeof allTerms[activeTerm] === 'object' ? allTerms[activeTerm] : {};
  const nextVault = { ...current };
  delete nextVault[slug];
  const nextAllTerms = { ...allTerms, [activeTerm]: nextVault };
  if (Object.keys(nextVault).length === 0) {
    delete nextAllTerms[activeTerm];
  }
  if (storage) {
    writeAllRapotTerms(nextAllTerms, storage);
  }
  return nextVault;
}

const escapeXml = (str) =>
  String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

/**
 * Generator Bintang 4-Sudut Berkilau (4-Point Star Flare `✦`)
 * Persis seperti kilauan bintang putih lembut di kiri-atas & kanan-bawah gambar referensi user.
 */
function buildFourPointStarSvg({ cx, cy, size = 110, delaySec = 0 }) {
  const rOuter = size;
  const rInner = size * 0.16;
  const d = [
    `M ${cx} ${cy - rOuter}`,
    `Q ${cx + rInner} ${cy - rInner} ${cx + rOuter} ${cy}`,
    `Q ${cx + rInner} ${cy + rInner} ${cx} ${cy + rOuter}`,
    `Q ${cx - rInner} ${cy + rInner} ${cx - rOuter} ${cy}`,
    `Q ${cx - rInner} ${cy - rInner} ${cx} ${cy - rOuter}`,
    'Z',
  ].join(' ');

  return `
    <g class="story-star-flare" style="transform-origin: ${cx}px ${cy}px; animation: starPulse 3.6s ease-in-out ${delaySec}s infinite;">
      <circle cx="${cx}" cy="${cy}" r="${Math.round(size * 0.62)}" fill="#ffffff" opacity="0.55" filter="url(#softStarBlur)" />
      <path d="${d}" fill="#ffffff" opacity="0.96" filter="url(#starGlowFilter)" />
      <path d="${d}" fill="#ffffff" />
      <animateTransform attributeName="transform" type="scale" values="1;1.12;1" dur="3.6s" begin="${delaySec}s" repeatCount="indefinite" additive="sum" />
    </g>
  `;
}

/**
 * ══════════════════════════════════════════════════════════════════════════
 * GENERATOR KARAKTER PICO 2D (CEL-SHADED + TUNAS DAUN + STETOSKOP + EMOTE BEDA-BEDA)
 * Menggunakan desain autentik Pico 2D dari MascotSprite.jsx & CloudeeBubble.jsx!
 * ══════════════════════════════════════════════════════════════════════════
 * variant:
 *  - 'star-hype'       -> Pico #1 (Kanan-Atas): Mata bintang berkilau, mahkota kecil, tangan sorak gembira
 *  - 'cool-shades'     -> Pico #2 (Kiri-Tengah "pico beda"): Kacamata hitam cool, senyum miring pede, pose peace/jempol
 *  - 'giant-peek-love' -> Pico #3 (Kanan-Bawah besar): Mata berbinar/hati, ketawa lebar bahagia, melambai dari pojok
 *  - 'fire-scholar'    -> Pico mode semangat membara + topi toga/bintang
 */
export function buildPico2DSvgGroup({
  variant = 'star-hype',
  x = 540,
  y = 500,
  scale = 1,
  flipX = false,
  badgeText = '',
}) {
  const INK = '#17160F';
  const bodyFill = variant === 'fire-scholar' ? '#BEF264' : '#D7FF3A';
  const bodyShade = '#B7E41E';
  const animClass =
    variant === 'star-hype'
      ? 'pico-anim-bob'
      : variant === 'cool-shades'
        ? 'pico-anim-groove'
        : 'pico-anim-wave';

  // Wajah & Aksesori unik untuk masing-masing Pico supaya BEDA EMOT SEMUA
  let faceAndPropsSvg;
  let leftArmSvg = `<ellipse cx="24" cy="132" rx="13" ry="19" fill="#C4EC24" stroke="${INK}" stroke-width="5.5" transform="rotate(18 24 132)" />`;
  let rightArmSvg = `<ellipse cx="176" cy="132" rx="13" ry="19" fill="#C4EC24" stroke="${INK}" stroke-width="5.5" transform="rotate(-18 176 132)" />`;

  if (variant === 'star-hype') {
    // Tangan terangkat sorak Hype!
    leftArmSvg = `
      <g class="pico-wave-arm" style="transform-origin: 32px 115px;">
        <ellipse cx="20" cy="96" rx="13" ry="21" fill="#C4EC24" stroke="${INK}" stroke-width="5.5" transform="rotate(-38 20 96)" />
      </g>`;
    rightArmSvg = `
      <g class="pico-wave-arm-r" style="transform-origin: 168px 115px;">
        <ellipse cx="180" cy="96" rx="13" ry="21" fill="#C4EC24" stroke="${INK}" stroke-width="5.5" transform="rotate(38 180 96)" />
      </g>`;
    faceAndPropsSvg = `
      <!-- Mahkota Kecil Juara di samping tunas -->
      <path d="M132 14 L140 -4 L151 8 L163 -2 L166 18 Z" fill="#FACC15" stroke="${INK}" stroke-width="4" stroke-linejoin="round" />
      <!-- Mata Bintang Berbinar (Star-Eyes) -->
      <ellipse cx="76" cy="108" rx="12" ry="14" fill="${INK}" />
      <ellipse cx="124" cy="108" rx="12" ry="14" fill="${INK}" />
      <path d="M76 98 L78.8 104.5 L85.5 107 L78.8 109.5 L76 116 L73.2 109.5 L66.5 107 L73.2 104.5 Z" fill="#FDE047" />
      <path d="M124 98 L126.8 104.5 L133.5 107 L126.8 109.5 L124 116 L121.2 109.5 L114.5 107 L121.2 104.5 Z" fill="#FDE047" />
      <circle cx="82" cy="101" r="2.6" fill="#FFFFFF" />
      <circle cx="130" cy="101" r="2.6" fill="#FFFFFF" />
      <!-- Pipi Merona -->
      <ellipse cx="55" cy="130" rx="12" ry="7.2" fill="#FF7E6B" opacity="0.85" />
      <ellipse cx="145" cy="130" rx="12" ry="7.2" fill="#FF7E6B" opacity="0.85" />
      <!-- Mulut Ketawa Lebar Bahagia -->
      <path d="M79 131 Q100 169 121 131 Q100 137 79 131 Z" fill="${INK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round" />
      <path d="M89 150 Q100 161 111 150 Q100 144 89 150 Z" fill="#FF7E6B" />
      <path d="M85 135 Q100 139 115 135" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" />
      <!-- Partikel Bintang Mengelilingi Pico #1 -->
      <path d="M8 42 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill="#FACC15" stroke="${INK}" stroke-width="2.5" />
      <path d="M186 30 l3.5 9 9 3.5 -9 3.5 -3.5 9 -3.5 -9 -9 -3.5 9 -3.5z" fill="#38BDF8" stroke="${INK}" stroke-width="2.5" />
    `;
  } else if (variant === 'cool-shades') {
    // Pico #2 ("pico beda"): Kacamata Hitam Cool + Senyum Smug Pede + Tangan Pose Cool
    rightArmSvg = `
      <g class="pico-wave-arm" style="transform-origin: 168px 124px;">
        <ellipse cx="182" cy="112" rx="14" ry="20" fill="#C4EC24" stroke="${INK}" stroke-width="5.5" transform="rotate(28 182 112)" />
      </g>`;
    faceAndPropsSvg = `
      <!-- Alis Pede Smug -->
      <path d="M60 86 Q76 79 89 86" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" />
      <path d="M112 83 Q126 74 140 84" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" />
      <!-- Kacamata Hitam Aviator/Pixel Cool -->
      <g>
        <path d="M46 98 L154 98" stroke="${INK}" stroke-width="5.5" stroke-linecap="round" />
        <rect x="54" y="94" width="40" height="27" rx="8" fill="#0F172A" stroke="${INK}" stroke-width="4.5" />
        <rect x="106" y="94" width="40" height="27" rx="8" fill="#0F172A" stroke="${INK}" stroke-width="4.5" />
        <!-- Kilau Lensa Cyan -->
        <path d="M62 100 L74 100 L66 115 L58 115 Z" fill="#38BDF8" opacity="0.75" />
        <path d="M114 100 L126 100 L118 115 L110 115 Z" fill="#38BDF8" opacity="0.75" />
      </g>
      <!-- Pipi Merona -->
      <ellipse cx="56" cy="135" rx="11" ry="6.5" fill="#FF8F7A" opacity="0.78" />
      <ellipse cx="144" cy="135" rx="11" ry="6.5" fill="#FF8F7A" opacity="0.78" />
      <!-- Senyum Miring Smug Pede + Sparkle -->
      <path d="M82 142 Q104 154 122 133" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round" />
      <path d="M126 127 l3 6 6 3 -6 3 -3 6 -3 -6 -6 -3 6 -3z" fill="#FACC15" stroke="${INK}" stroke-width="2" />
      <!-- Note Musik / Vibe Cool -->
      <circle cx="16" cy="68" r="6" fill="#38BDF8" stroke="${INK}" stroke-width="2.5" />
      <path d="M22 68 L22 44 L34 48" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
    `;
  } else {
    // Pico #3 ('giant-peek-love'): Kanan-Bawah Besar, Mata Melengkung Bahagia + Hati Melayang + Melambai
    leftArmSvg = `
      <g class="pico-wave-arm" style="transform-origin: 28px 120px;">
        <ellipse cx="14" cy="96" rx="14" ry="22" fill="#C4EC24" stroke="${INK}" stroke-width="5.5" transform="rotate(-42 14 96)" />
      </g>`;
    faceAndPropsSvg = `
      <!-- Mata Melengkung Super Happy & Mengedip -->
      <path d="M62 112 Q77 92 92 112" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" />
      <path d="M108 112 Q123 92 138 112" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" />
      <!-- Pipi Merona Tebal + Garis Blush -->
      <ellipse cx="55" cy="133" rx="13" ry="8" fill="#FF6B8B" opacity="0.85" />
      <ellipse cx="145" cy="133" rx="13" ry="8" fill="#FF6B8B" opacity="0.85" />
      <line x1="50" y1="135" x2="54" y2="130" stroke="#E11D48" stroke-width="2.5" stroke-linecap="round" />
      <line x1="57" y1="135" x2="61" y2="130" stroke="#E11D48" stroke-width="2.5" stroke-linecap="round" />
      <line x1="140" y1="135" x2="144" y2="130" stroke="#E11D48" stroke-width="2.5" stroke-linecap="round" />
      <line x1="147" y1="135" x2="151" y2="130" stroke="#E11D48" stroke-width="2.5" stroke-linecap="round" />
      <!-- Mulut Senyum Kucing / Happy Cat Open Smile -->
      <path d="M80 133 Q90 144 100 134 Q110 144 120 133 Q115 162 100 162 Q85 162 80 133 Z" fill="${INK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round" />
      <path d="M89 149 Q100 160 111 149 Q100 144 89 149 Z" fill="#FF7E6B" />
      <!-- Hati & Bintang Melayang di atas Pico #3 -->
      <path d="M24 38 C16 26 2 34 10 48 L24 62 L38 48 C46 34 32 26 24 38 Z" fill="#FB7185" stroke="${INK}" stroke-width="3" stroke-linejoin="round" />
      <path d="M178 24 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4z" fill="#FACC15" stroke="${INK}" stroke-width="2.5" />
    `;
  }

  const flipTransform = flipX ? 'scale(-1, 1)' : '';

  const badgePillSvg = badgeText
    ? `
      <g transform="translate(0, -148)">
        <rect x="-112" y="-28" width="224" height="52" rx="26" fill="rgba(255,255,255,0.95)" stroke="#ffffff" stroke-width="2" filter="url(#cardDropShadow)" />
        <text x="0" y="5" text-anchor="middle" fill="#1e293b" font-family="'Plus Jakarta Sans', 'Segoe UI', sans-serif" font-size="21" font-weight="800" letter-spacing="0.4">${escapeXml(badgeText)}</text>
      </g>
    `
    : '';

  return `
    <g transform="translate(${x}, ${y})">
      <g class="${animClass}">
        <g transform="scale(${scale}) ${flipTransform}">
          <g transform="translate(-100, -110)">
            <!-- Bayangan lembut di bawah Pico -->
            <ellipse cx="100" cy="210" rx="54" ry="10" fill="#1e3a8a" opacity="0.16" />

            <!-- Kaki Kartun Pico -->
            <ellipse cx="73" cy="198" rx="18" ry="11" fill="#A8CB1A" stroke="${INK}" stroke-width="5.5" />
            <ellipse cx="127" cy="198" rx="18" ry="11" fill="#A8CB1A" stroke="${INK}" stroke-width="5.5" />

            <!-- Lengan Kiri -->
            ${leftArmSvg}

            <!-- Badan Bulat Cel-Shaded Kartun Pico -->
            <path
              d="M100 24 C154 24 176 70 176 122 C176 174 147 201 100 201 C53 201 24 174 24 122 C24 70 46 24 100 24Z"
              fill="${bodyFill}"
              stroke="${INK}"
              stroke-width="6"
              stroke-linejoin="round"
            />
            <!-- Cel-Shading Bawah 2-Tone -->
            <path
              d="M34 150 C48 184 74 196 100 196 C138 196 164 176 171 134 C162 164 134 182 96 182 C66 182 46 168 34 150 Z"
              fill="${bodyShade}"
            />
            <!-- Highlight Glossy Atas -->
            <path
              d="M54 58 C65 40 82 34 98 35 C82 42 68 54 60 70 C54 74 49 66 54 58 Z"
              fill="#F4FFAE"
              opacity="0.92"
            />
            <!-- Perut Cerah -->
            <ellipse cx="100" cy="150" rx="43" ry="37" fill="#EEFF9B" opacity="0.84" />

            <!-- Tunas Daun Khas Pico di Kepala -->
            <g class="pico-sprout-wiggle" style="transform-origin: 100px 24px;">
              <path d="M100 26 Q96 4 105 -8" fill="none" stroke="#3E5200" stroke-width="6" stroke-linecap="round" />
              <path d="M105 -4 Q132 -18 140 6 Q116 18 105 -4Z" fill="#6E9A00" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" />
              <path d="M111 -1 Q124 -8 131 3" fill="none" stroke="#A6DB2A" stroke-width="2.8" stroke-linecap="round" />
              <path d="M101 8 Q78 -4 67 16 Q89 28 101 8Z" fill="#8DBA10" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" />
            </g>

            <!-- Stetoskop Keperawatan Kecil Khas Pico -->
            <path d="M60 66 Q100 100 140 66" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round" />
            <path d="M140 66 Q168 112 143 160" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" />
            <circle cx="143" cy="164" r="9.5" fill="#DCE2E8" stroke="${INK}" stroke-width="4.2" />
            <circle cx="140.5" cy="161.5" r="2.8" fill="#FFFFFF" />

            <!-- Ekspresi Wajah & Aksesori Unik -->
            ${faceAndPropsSvg}

            <!-- Lengan Kanan -->
            ${rightArmSvg}
          </g>
        </g>
        ${badgePillSvg}
      </g>
    </g>
  `;
}

/**
 * Defs + Background Aurora Mesh Cloud-Blue + Film Grain + Bintang 4-Sudut Berkilau
 */
function buildAuroraMeshDefsAndBg(width, height, theme) {
  const isStory = height > 1200;
  return `
    <defs>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&amp;family=Plus+Jakarta+Sans:wght@500;600;700;800&amp;family=Space+Grotesk:wght@700;800&amp;display=swap');

        @keyframes picoBob {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-16px) rotate(2.5deg); }
        }
        @keyframes picoGroove {
          0%, 100% { transform: translateX(0px) translateY(0px) rotate(-2deg); }
          50% { transform: translateX(12px) translateY(-10px) rotate(3deg); }
        }
        @keyframes picoWaveCorner {
          0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
          50% { transform: translateY(-14px) rotate(-2.5deg) scale(1.03); }
        }
        @keyframes armWave {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-18deg); }
        }
        @keyframes sproutWiggle {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(8deg); }
        }
        @keyframes starPulse {
          0%, 100% { opacity: 0.92; transform: scale(0.95); }
          50% { opacity: 1; transform: scale(1.12); }
        }
        @keyframes blobDrift1 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(36px, 28px) scale(1.08); }
        }
        @keyframes blobDrift2 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(-32px, -24px) scale(1.06); }
        }
        @keyframes cardFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }

        .pico-anim-bob { animation: picoBob 3.2s ease-in-out infinite; }
        .pico-anim-groove { animation: picoGroove 2.8s ease-in-out infinite; }
        .pico-anim-wave { animation: picoWaveCorner 3.5s ease-in-out infinite; }
        .pico-wave-arm { animation: armWave 1.4s ease-in-out infinite; }
        .pico-sprout-wiggle { animation: sproutWiggle 2.2s ease-in-out infinite; }
        .mesh-blob-1 { animation: blobDrift1 7s ease-in-out infinite; }
        .mesh-blob-2 { animation: blobDrift2 8s ease-in-out infinite; }
        .floating-card { animation: cardFloat 4.2s ease-in-out infinite; }
      </style>

      <!-- Gradient Dasar Awan Cerah (Cloud White & Ice Sky) -->
      <linearGradient id="cloudBaseGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${theme.baseTop}" />
        <stop offset="48%" stop-color="${theme.baseMid}" />
        <stop offset="100%" stop-color="${theme.baseBot}" />
      </linearGradient>

      <!-- Gradient Teks Nilai & Badge -->
      <linearGradient id="scoreTextGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${theme.inkPrimary}" />
        <stop offset="100%" stop-color="${theme.accentMain}" />
      </linearGradient>

      <linearGradient id="pillBadgeGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${theme.badgeGrad1}" />
        <stop offset="100%" stop-color="${theme.badgeGrad2}" />
      </linearGradient>

      <!-- Filter Blur Lembut untuk Aurora Mesh Blobs -->
      <filter id="auroraMeshBlur" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="115" />
      </filter>

      <filter id="softStarBlur" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="28" />
      </filter>

      <filter id="starGlowFilter" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="8" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      <!-- Drop Shadow Halus untuk Kartu Frosted White (Persis Gambar Referensi) -->
      <filter id="cardDropShadow" x="-20%" y="-15%" width="140%" height="140%">
        <feDropShadow dx="0" dy="18" stdDeviation="24" flood-color="${theme.shadowCol}" />
        <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="rgba(15, 23, 42, 0.06)" />
      </filter>

      <!-- Efek Grain / Noise Halus ala Poster Aesthetic Pinterest / YouTube Recap -->
      <filter id="subtleFilmGrain" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="3" stitchTiles="stitch" result="noise" />
        <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise" />
        <feComposite operator="in" in="softNoise" in2="SourceGraphic" />
      </filter>
    </defs>

    <!-- Latar Utama Cloud-Blue -->
    <rect width="${width}" height="${height}" fill="url(#cloudBaseGrad)" />

    <!-- Gugusan Blob Aurora Mesh Beranimasi (Persis Posisi Biru Kiri-Atas, Tengah-Kiri, Kanan-Bawah di Gambar) -->
    <g filter="url(#auroraMeshBlur)">
      <!-- Blob Biru Cerulean Kiri-Atas -->
      <g class="mesh-blob-1">
        <ellipse cx="110" cy="210" rx="340" ry="290" fill="${theme.blob1}" opacity="0.62">
          <animate attributeName="cx" values="110;155;110" dur="7s" repeatCount="indefinite" />
          <animate attributeName="cy" values="210;245;210" dur="7s" repeatCount="indefinite" />
        </ellipse>
      </g>
      <!-- Blob Biru Langit Kiri-Tengah -->
      <ellipse cx="-20" cy="${isStory ? 690 : 420}" rx="280" ry="360" fill="${theme.blob2}" opacity="0.58">
        <animate attributeName="ry" values="360;410;360" dur="8s" repeatCount="indefinite" />
      </ellipse>
      <!-- Blob Cyan Lembut Kanan-Atas -->
      <ellipse cx="940" cy="140" rx="290" ry="230" fill="${theme.blob3}" opacity="0.52" />
      <!-- Blob Awan Putih Terang di Tengah (Menciptakan efek kabut diagonal seperti di foto) -->
      <ellipse cx="560" cy="${isStory ? 890 : 540}" rx="490" ry="420" fill="#ffffff" opacity="0.88" />
      <!-- Blob Royal Blue / Periwinkle Kanan-Bawah -->
      <g class="mesh-blob-2">
        <ellipse cx="960" cy="${isStory ? 1560 : 880}" rx="390" ry="370" fill="${theme.blob4}" opacity="0.66">
          <animate attributeName="cx" values="960;910;960" dur="8s" repeatCount="indefinite" />
        </ellipse>
      </g>
      <!-- Blob Periwinkle Lavender Bawah-Kiri -->
      <ellipse cx="230" cy="${isStory ? 1780 : 990}" rx="380" ry="240" fill="${theme.blob5}" opacity="0.54" />
    </g>

    <!-- Kilauan Bintang 4-Sudut Putih (Persis di Kiri-Atas & Kanan-Bawah Gambar Referensi) -->
    ${buildFourPointStarSvg({ cx: 215, cy: isStory ? 225 : 145, size: isStory ? 118 : 82, delaySec: 0, idSuffix: 'top' })}
    ${buildFourPointStarSvg({ cx: 790, cy: isStory ? 1505 : 835, size: isStory ? 112 : 76, delaySec: 1.4, idSuffix: 'bot' })}
    ${buildFourPointStarSvg({ cx: 885, cy: isStory ? 340 : 210, size: 42, delaySec: 0.8, idSuffix: 'mini1' })}
    ${buildFourPointStarSvg({ cx: 145, cy: isStory ? 1050 : 620, size: 38, delaySec: 2.1, idSuffix: 'mini2' })}

    <!-- Lapisan Film Grain Aesthetic -->
    <rect width="${width}" height="${height}" fill="#ffffff" filter="url(#subtleFilmGrain)" pointer-events="none" />
  `;
}

/**
 * Header Bar ala YouTube Recap / Instagram Story Progress Bar
 */
function buildYoutubeRecapTopBar({ isStory, activeSlideIndex = 0, theme, studentClass }) {
  const yBar = isStory ? 58 : 36;
  const segW = 286;
  const gap = 16;
  const startX = (1080 - (segW * 3 + gap * 2)) / 2;

  const bars = [0, 1, 2]
    .map((idx) => {
      const x = startX + idx * (segW + gap);
      const isFilled = idx <= activeSlideIndex;
      return `
        <rect x="${x}" y="${yBar}" width="${segW}" height="8" rx="4" fill="rgba(255,255,255,0.45)" />
        ${
          isFilled
            ? `<rect x="${x}" y="${yBar}" width="${segW}" height="8" rx="4" fill="${theme.inkPrimary}" opacity="0.82" />`
            : ''
        }
      `;
    })
    .join('');

  return `
    <g>
      ${bars}
      <g transform="translate(84, ${yBar + 26})">
        <rect width="340" height="44" rx="22" fill="rgba(255,255,255,0.75)" stroke="#ffffff" stroke-width="1.5" />
        <circle cx="26" cy="22" r="7" fill="${theme.accentMain}" />
        <text x="44" y="28" fill="${theme.inkPrimary}" font-family="'Plus Jakarta Sans', 'Segoe UI', sans-serif" font-size="18" font-weight="800" letter-spacing="1.2">2026 UAS RECAP · SYNNNW</text>
      </g>
      <g transform="translate(724, ${yBar + 26})">
        <rect width="272" height="44" rx="22" fill="rgba(255,255,255,0.75)" stroke="#ffffff" stroke-width="1.5" />
        <text x="136" y="28" text-anchor="middle" fill="${theme.inkSecondary}" font-family="'Plus Jakarta Sans', 'Segoe UI', sans-serif" font-size="17" font-weight="700">${escapeXml(studentClass.slice(0, 24))}</text>
      </g>
    </g>
  `;
}

/**
 * ══════════════════════════════════════════════════════════════════════════
 * GENERATOR SVG SHARE CARD UTAMA (9:16 IG STORY & 1:1 FEED)
 * Mendukung:
 *  - Slide 1 (`mode: 'single'`): Persis Komposisi Gambar User (`judul (UAS)`, `pico` #1, `nilai`, `pico beda` #2, `pico` #3 besar)
 *  - Slide 2 (`mode: 'recap'`): YouTube Recap Daftar Nilai Semua Matkul + IPS + 3 Pico 2D
 *  - Slide 3 (`mode: 'persona'`): YouTube Recap Nursing Persona & Statistik Belajar + 3 Pico 2D
 * ══════════════════════════════════════════════════════════════════════════
 */
export function buildShareCardSvgString({
  mode = 'single', // 'single' | 'recap' | 'persona'
  format = 'story', // 'story' (1080x1920) | 'square' (1080x1080)
  aspect = null, // alias untuk unit test ('story' | 'square')
  themeId = 'cloud-blue',
  studentName = 'Mahasiswa FKEP',
  displayName = null, // alias untuk unit test
  studentClass = 'Angkatan 2026',
  subjectName = 'Kesehatan Global',
  subjectShort = 'KesGlob',
  subject = null, // alias object { name, short }
  score = 92,
  entry = null, // alias object { score, note }
  letter = '',
  note = 'Alhamdulillah lulus UAS dengan hasil maksimal!',
  customQuote = null,
  summary = null,
}) {
  const resolvedFormat = aspect || format || 'story';
  const isStory = resolvedFormat === 'story';
  const width = 1080;
  const height = isStory ? 1920 : 1080;

  const theme = STORY_MESH_THEMES.find((t) => t.id === themeId) || STORY_MESH_THEMES[0];
  const finalName = displayName || studentName || 'Mahasiswa FKEP';
  const finalSubjName = subject?.name || subjectName || 'Kesehatan Global';
  const finalSubjShort = subject?.short || subjectShort || 'KesGlob';
  const finalScore = entry?.score ?? score ?? 92;
  const grade = letterGradeForScore(finalScore);
  const cleanLetter = letter || grade.letter;
  const finalNote = customQuote || entry?.note || note || grade.label;

  const rawEntries = summary?.entries || [];
  const hasSavedEntries = rawEntries.length > 0;
  const avgScore = hasSavedEntries ? summary.avgScore : finalScore;
  const avgGpa = hasSavedEntries ? Number(summary.avgGpa).toFixed(2) : Number(grade.weight).toFixed(2);
  const persona = computeNursingRecapPersona(finalScore, summary, finalSubjShort);

  const slideIdx = mode === 'recap' ? 1 : mode === 'persona' ? 2 : 0;

  // ── SLIDE 2: YOUTUBE RECAP DAFTAR SEMUA MATKUL ──
  if (mode === 'recap') {
    const sampleFallbackPool = [
      { name: 'Kesehatan Global', short: 'KesGlob', score: 92, letter: 'A' },
      { name: 'Komunikasi Dasar Keperawatan', short: 'Komdas', score: 90, letter: 'A' },
      { name: 'Falsafah & Teori Keperawatan', short: 'FTK', score: 88, letter: 'A' },
      { name: 'Ilmu Biomedik Dasar', short: 'IBD', score: 86, letter: 'A' },
    ].filter((s) => s.name !== finalSubjName);
    const shownEntries = hasSavedEntries
      ? rawEntries.slice(0, isStory ? 6 : 4)
      : [
          { name: finalSubjName, short: finalSubjShort, score: finalScore, letter: cleanLetter },
          ...sampleFallbackPool.slice(0, 3),
        ].slice(0, isStory ? 6 : 4);
    const startY = isStory ? 660 : 350;
    const rowH = isStory ? 112 : 84;

    const listRowsSvg = shownEntries
      .map((item, idx) => {
        const y = startY + idx * rowH;
        const itemLetter = item.letter || item.grade || letterGradeForScore(item.score).letter;
        return `
          <g transform="translate(110, ${y})">
            <rect width="860" height="${rowH - 16}" rx="28" fill="${theme.cardFill}" stroke="${theme.cardStroke}" stroke-width="2" filter="url(#cardDropShadow)" />
            <circle cx="52" cy="${Math.round((rowH - 16) / 2)}" r="22" fill="${theme.accentSoft}" />
            <text x="52" y="${Math.round((rowH - 16) / 2) + 7}" text-anchor="middle" fill="${theme.accentMain}" font-family="'Space Grotesk', sans-serif" font-size="20" font-weight="800">#${idx + 1}</text>
            <text x="94" y="${Math.round((rowH - 16) / 2) + 8}" fill="${theme.inkPrimary}" font-family="'Plus Jakarta Sans', 'Segoe UI', sans-serif" font-size="26" font-weight="800">${escapeXml(item.name.slice(0, 32))}</text>
            <rect x="650" y="${Math.round((rowH - 16) * 0.2)}" width="78" height="${Math.round((rowH - 16) * 0.6)}" rx="16" fill="${theme.accentSoft}" />
            <text x="689" y="${Math.round((rowH - 16) / 2) + 8}" text-anchor="middle" fill="${theme.accentMain}" font-family="'Space Grotesk', sans-serif" font-size="24" font-weight="800">${escapeXml(itemLetter)}</text>
            <text x="824" y="${Math.round((rowH - 16) / 2) + 10}" text-anchor="end" fill="${theme.inkPrimary}" font-family="'Space Grotesk', sans-serif" font-size="32" font-weight="800">${escapeXml(item.score)}</text>
          </g>
        `;
      })
      .join('\n');

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
      ${buildAuroraMeshDefsAndBg(width, height, theme)}
      ${buildYoutubeRecapTopBar({ isStory, activeSlideIndex: slideIdx, theme, studentClass })}

      <!-- Judul Recap Card (Atas Tengah) -->
      <g transform="translate(540, ${isStory ? 265 : 165})">
        <g class="floating-card">
          <rect x="-310" y="-68" width="620" height="136" rx="38" fill="${theme.cardFill}" stroke="${theme.cardStroke}" stroke-width="2.5" filter="url(#cardDropShadow)" />
          <text x="0" y="-16" text-anchor="middle" fill="${theme.accentMain}" font-family="'Plus Jakarta Sans', sans-serif" font-size="19" font-weight="800" letter-spacing="3">YOUTUBE RECAP · SEMESTER UAS</text>
          <text x="0" y="34" text-anchor="middle" fill="${theme.inkPrimary}" font-family="'Instrument Serif', Georgia, serif" font-style="italic" font-size="54" font-weight="400">Transkrip Nilai Pribadi</text>
        </g>
      </g>

      <!-- Kartu Rata-Rata & Estimasi IPS -->
      <g transform="translate(110, ${isStory ? 440 : 245})">
        <rect width="415" height="${isStory ? 180 : 92}" rx="34" fill="${theme.cardFill}" stroke="${theme.cardStroke}" stroke-width="2" filter="url(#cardDropShadow)" />
        <text x="36" y="${isStory ? 54 : 36}" fill="${theme.inkMuted}" font-family="'Plus Jakarta Sans', sans-serif" font-size="19" font-weight="800" letter-spacing="1.5">RATA-RATA UAS</text>
        <text x="36" y="${isStory ? 138 : 76}" fill="${theme.inkPrimary}" font-family="'Space Grotesk', sans-serif" font-size="${isStory ? 68 : 34}" font-weight="800">${escapeXml(avgScore)}</text>

        <rect x="445" width="415" height="${isStory ? 180 : 92}" rx="34" fill="${theme.cardFill}" stroke="${theme.cardStroke}" stroke-width="2" filter="url(#cardDropShadow)" />
        <text x="481" y="${isStory ? 54 : 36}" fill="${theme.inkMuted}" font-family="'Plus Jakarta Sans', sans-serif" font-size="19" font-weight="800" letter-spacing="1.5">ESTIMASI IPS UAS</text>
        <text x="481" y="${isStory ? 138 : 76}" fill="${theme.accentMain}" font-family="'Space Grotesk', sans-serif" font-size="${isStory ? 64 : 34}" font-weight="800">${escapeXml(avgGpa)} <tspan font-size="${isStory ? 28 : 18}" fill="${theme.inkMuted}">/ 4.00</tspan></text>
      </g>

      ${listRowsSvg}

      <!-- 3 Karakter Pico 2D Berbeda Emot -->
      ${buildPico2DSvgGroup({ variant: 'star-hype', x: 920, y: isStory ? 275 : 165, scale: isStory ? 0.72 : 0.52 })}
      ${buildPico2DSvgGroup({ variant: 'cool-shades', x: 205, y: isStory ? 1560 : 870, scale: isStory ? 0.85 : 0.62, badgeText: finalName.slice(0, 18) })}
      ${buildPico2DSvgGroup({ variant: 'giant-peek-love', x: 880, y: isStory ? 1720 : 960, scale: isStory ? 1.45 : 0.95 })}

      <text x="540" y="${height - 44}" text-anchor="middle" fill="${theme.inkSecondary}" font-family="'Plus Jakarta Sans', sans-serif" font-size="21" font-weight="700" opacity="0.78">synnnw.com/quizizuas · 2026 Nursing Recap</text>
    </svg>`;
  }

  // ── SLIDE 3: YOUTUBE RECAP NURSING PERSONA & TOP STATS ──
  if (mode === 'persona') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
      ${buildAuroraMeshDefsAndBg(width, height, theme)}
      ${buildYoutubeRecapTopBar({ isStory, activeSlideIndex: slideIdx, theme, studentClass })}

      <!-- Kicker Title Card -->
      <g transform="translate(500, ${isStory ? 285 : 175})">
        <g class="floating-card">
          <rect x="-280" y="-64" width="560" height="128" rx="36" fill="${theme.cardFill}" stroke="${theme.cardStroke}" stroke-width="2.5" filter="url(#cardDropShadow)" />
          <text x="0" y="-14" text-anchor="middle" fill="${theme.accentMain}" font-family="'Plus Jakarta Sans', sans-serif" font-size="19" font-weight="800" letter-spacing="2.5">KEPRIBADIAN BELAJAR KAMU</text>
          <text x="0" y="34" text-anchor="middle" fill="${theme.inkPrimary}" font-family="'Instrument Serif', Georgia, serif" font-style="italic" font-size="52">${escapeXml(finalSubjShort)} Recap Aura</text>
        </g>
      </g>

      <!-- Pico #1 Star-Hype di Kanan Atas -->
      ${buildPico2DSvgGroup({ variant: 'star-hype', x: 870, y: isStory ? 485 : 310, scale: isStory ? 0.85 : 0.62, badgeText: persona.tag })}

      <!-- Kartu Utama Persona ala YouTube Recap -->
      <g transform="translate(540, ${isStory ? 945 : 535})">
        <g class="floating-card">
          <rect x="-410" y="-295" width="820" height="590" rx="58" fill="${theme.cardFill}" stroke="${theme.cardStroke}" stroke-width="3" filter="url(#cardDropShadow)" />
          <rect x="-170" y="-252" width="340" height="46" rx="23" fill="url(#pillBadgeGrad)" />
          <text x="0" y="-222" text-anchor="middle" fill="#ffffff" font-family="'Plus Jakarta Sans', sans-serif" font-size="19" font-weight="800" letter-spacing="2">${escapeXml(persona.badgeText)}</text>

          <text x="0" y="-132" text-anchor="middle" fill="${theme.inkPrimary}" font-family="'Instrument Serif', Georgia, serif" font-style="italic" font-size="62">${escapeXml(persona.archetype)}</text>
          <text x="0" y="-76" text-anchor="middle" fill="${theme.inkSecondary}" font-family="'Plus Jakarta Sans', sans-serif" font-size="24" font-weight="600">&quot;${escapeXml(persona.vibe)}&quot;</text>

          <line x1="-310" y1="-34" x2="310" y2="-34" stroke="${theme.accentSoft}" stroke-width="3" />

          <!-- 3 Kotak Stat Mini -->
          <g transform="translate(-330, 8)">
            <rect width="205" height="146" rx="28" fill="${theme.accentSoft}" opacity="0.65" />
            <text x="102" y="46" text-anchor="middle" fill="${theme.inkMuted}" font-family="'Plus Jakarta Sans', sans-serif" font-size="17" font-weight="700">NILAI UTAMA</text>
            <text x="102" y="112" text-anchor="middle" fill="${theme.inkPrimary}" font-family="'Space Grotesk', sans-serif" font-size="52" font-weight="800">${escapeXml(finalScore)}</text>
          </g>
          <g transform="translate(-102, 8)">
            <rect width="205" height="146" rx="28" fill="${theme.accentSoft}" opacity="0.65" />
            <text x="102" y="46" text-anchor="middle" fill="${theme.inkMuted}" font-family="'Plus Jakarta Sans', sans-serif" font-size="17" font-weight="700">${escapeXml(persona.stat1Label.toUpperCase())}</text>
            <text x="102" y="112" text-anchor="middle" fill="${theme.accentMain}" font-family="'Space Grotesk', sans-serif" font-size="46" font-weight="800">${escapeXml(persona.stat1Val)}</text>
          </g>
          <g transform="translate(125, 8)">
            <rect width="205" height="146" rx="28" fill="${theme.accentSoft}" opacity="0.65" />
            <text x="102" y="46" text-anchor="middle" fill="${theme.inkMuted}" font-family="'Plus Jakarta Sans', sans-serif" font-size="17" font-weight="700">PREDIKAT</text>
            <text x="102" y="112" text-anchor="middle" fill="${theme.inkPrimary}" font-family="'Space Grotesk', sans-serif" font-size="52" font-weight="800">${escapeXml(cleanLetter)}</text>
          </g>

          <text x="0" y="214" text-anchor="middle" fill="${theme.inkPrimary}" font-family="'Plus Jakarta Sans', sans-serif" font-size="29" font-weight="800">${escapeXml(finalName)}</text>
          <text x="0" y="252" text-anchor="middle" fill="${theme.inkMuted}" font-family="'Plus Jakarta Sans', sans-serif" font-size="21" font-weight="600">${escapeXml(finalNote.slice(0, 64))}</text>
        </g>
      </g>

      <!-- Pico #2 ("pico beda") Kiri-Bawah & Pico #3 Besar Kanan-Bawah -->
      ${buildPico2DSvgGroup({ variant: 'cool-shades', x: 220, y: isStory ? 1455 : 835, scale: isStory ? 0.92 : 0.65, badgeText: 'Cool Nurse Mode 😎' })}
      ${buildPico2DSvgGroup({ variant: 'giant-peek-love', x: 860, y: isStory ? 1715 : 955, scale: isStory ? 1.62 : 0.98 })}

      <text x="540" y="${height - 44}" text-anchor="middle" fill="${theme.inkSecondary}" font-family="'Plus Jakarta Sans', sans-serif" font-size="21" font-weight="700" opacity="0.78">synnnw.com/quizizuas · 2026 Nursing Recap</text>
    </svg>`;
  }

  // ── SLIDE 1 (DEFAULT): PERSIS KOMPOSISI & WARNA GAMBAR REFERENSI USER ──
  // 1. `judul (UAS)` di tengah-atas
  // 2. `pico` #1 di kanan-atas (antara judul & nilai)
  // 3. `nilai` di kartu squircle putih tengah
  // 4. `pico beda` #2 di kiri-tengah bawah nilai
  // 5. `pico` #3 besar di pojok kanan-bawah
  const yJudul = isStory ? 395 : 225;
  const yPico1 = isStory ? 635 : 350;
  const yNilai = isStory ? 975 : 545;
  const yPicoBeda = isStory ? 1340 : 755;
  const yPicoBig = isStory ? 1720 : 955;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
    ${buildAuroraMeshDefsAndBg(width, height, theme)}
    ${buildYoutubeRecapTopBar({ isStory, activeSlideIndex: slideIdx, theme, studentClass })}

    <!-- 1. KOTAK "judul (UAS)" — Posisi persis di tengah-atas sesuai sketsa user -->
    <g transform="translate(500, ${yJudul})">
      <g class="floating-card">
        <rect x="-275" y="-76" width="550" height="152" rx="38" fill="${theme.cardFill}" stroke="${theme.cardStroke}" stroke-width="2.5" filter="url(#cardDropShadow)" />
        <rect x="-135" y="-54" width="270" height="36" rx="18" fill="${theme.accentSoft}" />
        <text x="0" y="-30" text-anchor="middle" fill="${theme.accentMain}" font-family="'Plus Jakarta Sans', 'Segoe UI', sans-serif" font-size="17" font-weight="800" letter-spacing="2.5">UAS · ${escapeXml(finalSubjShort.toUpperCase())}</text>
        <text x="0" y="34" text-anchor="middle" fill="${theme.inkPrimary}" font-family="'Instrument Serif', Georgia, serif" font-style="italic" font-size="${finalSubjName.length > 24 ? 42 : 52}" font-weight="400">${escapeXml(finalSubjName.slice(0, 32))}</text>
      </g>
    </g>

    <!-- 2. "pico" #1 (Kanan-Atas) — Pico 2D Emot Star-Eyed Hype + Mahkota Kecil -->
    ${buildPico2DSvgGroup({
      variant: 'star-hype',
      x: 845,
      y: yPico1,
      scale: isStory ? 0.92 : 0.68,
      badgeText: `Predikat ${cleanLetter} ✨`,
    })}

    <!-- 3. KOTAK "nilai" — Squircle Putih Frosted Besar Persis di Tengah Sketsa User -->
    <g transform="translate(520, ${yNilai})">
      <g class="floating-card">
        <rect x="-255" y="-220" width="510" height="440" rx="64" fill="${theme.cardFill}" stroke="${theme.cardStroke}" stroke-width="3" filter="url(#cardDropShadow)" />

        <!-- Kicker Kecil di Atas Angka Nilai -->
        <text x="0" y="-150" text-anchor="middle" fill="${theme.inkMuted}" font-family="'Plus Jakarta Sans', 'Segoe UI', sans-serif" font-size="19" font-weight="800" letter-spacing="3.5">NILAI AKHIR UAS</text>

        <!-- Angka Nilai Besar Aesthetic -->
        <text x="0" y="24" text-anchor="middle" fill="url(#scoreTextGrad)" font-family="'Space Grotesk', 'Plus Jakarta Sans', sans-serif" font-size="168" font-weight="800" letter-spacing="-4">${escapeXml(finalScore)}</text>

        <!-- Pill Predikat & Persona Recap -->
        <rect x="-215" y="64" width="430" height="52" rx="26" fill="url(#pillBadgeGrad)" />
        <text x="0" y="96" text-anchor="middle" fill="#ffffff" font-family="'Plus Jakarta Sans', 'Segoe UI', sans-serif" font-size="18.5" font-weight="800" letter-spacing="1.2">PREDIKAT ${escapeXml(cleanLetter)} · ${escapeXml(grade.label.toUpperCase())}</text>

        <!-- Nama Mahasiswa & Quote Singkat -->
        <text x="0" y="154" text-anchor="middle" fill="${theme.inkPrimary}" font-family="'Plus Jakarta Sans', 'Segoe UI', sans-serif" font-size="27" font-weight="800">${escapeXml(finalName)}</text>
        <text x="0" y="188" text-anchor="middle" fill="${theme.inkMuted}" font-family="'Instrument Serif', Georgia, serif" font-style="italic" font-size="25">&quot;${escapeXml(finalNote.slice(0, 48))}&quot;</text>
      </g>
    </g>

    <!-- 4. "pico beda" #2 (Kiri-Tengah Bawah) — Pico 2D Emot Beda (Kacamata Hitam Cool + Smug Grin) -->
    ${buildPico2DSvgGroup({
      variant: 'cool-shades',
      x: 225,
      y: yPicoBeda,
      scale: isStory ? 0.96 : 0.72,
      badgeText: persona.tag,
    })}

    <!-- 5. "pico" #3 (Pojok Kanan-Bawah Besar) — Pico 2D Emot Ketiga (Laughing Heart-Eyes Melambai Besar) -->
    ${buildPico2DSvgGroup({
      variant: 'giant-peek-love',
      x: 855,
      y: yPicoBig,
      scale: isStory ? 1.68 : 1.05,
      badgeText: '',
    })}

    <!-- Footer Pill Kecil di Kiri-Bawah -->
    <g transform="translate(84, ${height - 108})">
      <rect width="460" height="54" rx="27" fill="rgba(255,255,255,0.82)" stroke="#ffffff" stroke-width="2" />
      <text x="230" y="34" text-anchor="middle" fill="${theme.inkSecondary}" font-family="'Plus Jakarta Sans', 'Segoe UI', sans-serif" font-size="20" font-weight="700">synnnw.com/quizizuas · FKEP UNEJ</text>
    </g>
  </svg>`;
}
