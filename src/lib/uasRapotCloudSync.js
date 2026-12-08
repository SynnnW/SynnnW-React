// src/lib/uasRapotCloudSync.js
// Sinkronisasi Cloud Supabase untuk Rapot Nilai UAS & Multi-Year Recap (2026 - 2030).
// Setiap kali pengguna menekan tombol Simpan / Hapus nilai UAS:
//   1. Disimpan instan ke localStorage (agar tetap responsif & bisa offline).
//   2. Di-upsert otomatis ke tabel relasional `public.quiz_uas_rapot` di Supabase (RLS 100% privat per akun).
//   3. Dicadangkan juga ke kolom JSONB `public.quiz_learning_state.uas_rapot` (dan fallback `public.users.data.uas_rapot_2026_2030`)
//      supaya meskipun cache browser terhapus atau pindah HP/laptop, nilai Rapot 2026–2030 otomatis pulih utuh!

import { supabase, isSupabaseConfigured } from '@/supabaseClient';
import { getActiveSignedInUid } from './learningProgressSync';
import {
  DEFAULT_RAPOT_TERM,
  UAS_VAULT_META_LS_KEY,
  getRapotTermMeta,
  letterGradeForScore,
  mergeRapotTerms,
  readAllRapotTerms,
  writeAllRapotTerms,
} from './uasPrivateVault';

export const UAS_RAPOT_SYNC_EVENT = 'qz:uas-rapot-synced';

function resolveUid(user) {
  if (user && !user.isAnonymous && user.uid) return user.uid;
  return getActiveSignedInUid();
}

function readLocalMeta() {
  if (typeof localStorage === 'undefined') return { name: '', kelas: '' };
  try {
    const raw = localStorage.getItem(UAS_VAULT_META_LS_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      name: String(parsed?.name || '').trim().slice(0, 80),
      kelas: String(parsed?.kelas || '').trim().slice(0, 60),
    };
  } catch {
    return { name: '', kelas: '' };
  }
}

/** Simpan snapshot lengkap multi-semester 2026-2030 ke quiz_learning_state.uas_rapot (dengan fallback users.data) */
async function persistRapotSnapshotJson(uid, allTermsMap) {
  if (!uid || !isSupabaseConfigured) return false;
  const payload = allTermsMap && typeof allTermsMap === 'object' ? allTermsMap : {};
  try {
    const { error } = await supabase
      .from('quiz_learning_state')
      .upsert(
        {
          user_id: uid,
          uas_rapot: payload,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id' }
      );
    if (!error) return true;
  } catch {
    /* lanjut ke fallback users.data bila kolom uas_rapot belum dibuat */
  }

  try {
    const { data: existing } = await supabase
      .from('users')
      .select('data')
      .eq('id', uid)
      .maybeSingle();
    const prevData = existing?.data && typeof existing.data === 'object' ? existing.data : {};
    const { error: uErr } = await supabase
      .from('users')
      .upsert(
        {
          id: uid,
          data: {
            ...prevData,
            uas_rapot_2026_2030: payload,
            uas_rapot_updated_at: new Date().toISOString(),
          },
        },
        { onConflict: 'id' }
      );
    return !uErr;
  } catch {
    return false;
  }
}

/**
 * Simpan 1 nilai mata kuliah ke Supabase setiap kali pengguna menekan tombol Simpan.
 * Mengisi tabel relasional `public.quiz_uas_rapot` sekaligus snapshot JSONB `uas_rapot`.
 */
export async function saveUasScoreToSupabase(
  user,
  {
    termCode = DEFAULT_RAPOT_TERM,
    slug,
    subjectName = '',
    entry,
    allTermsMap = null,
  } = {}
) {
  const uid = resolveUid(user);
  if (!uid) {
    return { synced: false, reason: 'guest' };
  }
  if (!isSupabaseConfigured) {
    return { synced: false, reason: 'offline' };
  }

  const termMeta = getRapotTermMeta(termCode);
  const meta = readLocalMeta();
  const fullTerms = allTermsMap || readAllRapotTerms();
  let tableSaved = false;

  if (slug && entry && typeof entry.score === 'number') {
    const grade = letterGradeForScore(entry.score);
    const row = {
      user_id: uid,
      term_code: termMeta.code,
      academic_year: termMeta.academicYear,
      semester_no: termMeta.semesterNo,
      subject_slug: String(slug),
      subject_name: String(subjectName || entry.subjectName || slug),
      score: entry.score,
      letter_grade: entry.letter || grade.letter,
      grade_weight: typeof entry.weight === 'number' ? entry.weight : grade.weight,
      sks: Number(entry.sks) > 0 ? Number(entry.sks) : 3,
      note: String(entry.note || '').slice(0, 140),
      student_name: meta.name || user?.displayName || '',
      student_class: meta.kelas || '',
      updated_at: entry.updatedAt || new Date().toISOString(),
    };

    try {
      const { error } = await supabase
        .from('quiz_uas_rapot')
        .upsert(row, { onConflict: 'user_id,term_code,subject_slug' });
      if (!error) tableSaved = true;
    } catch {
      /* tabel quiz_uas_rapot mungkin belum dijalankan di SQL Editor, lanjut ke JSONB backup */
    }
  }

  const jsonSaved = await persistRapotSnapshotJson(uid, fullTerms);
  return {
    synced: tableSaved || jsonSaved,
    mode: tableSaved ? 'table' : jsonSaved ? 'json_backup' : 'local_only',
    syncedAt: new Date().toISOString(),
  };
}

/**
 * Hapus 1 nilai mata kuliah dari Supabase saat pengguna menekan tombol Hapus.
 */
export async function deleteUasScoreFromSupabase(
  user,
  {
    termCode = DEFAULT_RAPOT_TERM,
    slug,
    allTermsMap = null,
  } = {}
) {
  const uid = resolveUid(user);
  if (!uid || !isSupabaseConfigured) {
    return { synced: false, reason: !uid ? 'guest' : 'offline' };
  }

  const fullTerms = allTermsMap || readAllRapotTerms();
  let tableDeleted = false;

  if (slug) {
    try {
      const { error } = await supabase
        .from('quiz_uas_rapot')
        .delete()
        .eq('user_id', uid)
        .eq('term_code', termCode)
        .eq('subject_slug', String(slug));
      if (!error) tableDeleted = true;
    } catch {
      /* abaikan bila tabel belum dibuat */
    }
  }

  const jsonSaved = await persistRapotSnapshotJson(uid, fullTerms);
  return {
    synced: tableDeleted || jsonSaved,
    syncedAt: new Date().toISOString(),
  };
}

/**
 * Muat & gabungkan seluruh Rapot Nilai UAS (2026 - 2030) dari Supabase ke localStorage.
 * Bila cache browser sempat terhapus (localStorage kosong), fungsi ini otomatis memulihkan
 * semua nilai dari Supabase. Bila ada nilai baru di localStorage yang belum sempat naik ke cloud,
 * fungsi ini otomatis mengunggahnya ke Supabase.
 */
export async function syncUasRapotFromSupabase(user) {
  const localTerms = readAllRapotTerms();
  const uid = resolveUid(user);
  if (!uid || !isSupabaseConfigured) {
    return { allTerms: localTerms, synced: false, reason: !uid ? 'guest' : 'offline' };
  }

  const remoteFromTable = {};
  let tableAvailable = false;

  // 1) Baca dari tabel relasional `public.quiz_uas_rapot`
  try {
    const { data: rows, error } = await supabase
      .from('quiz_uas_rapot')
      .select('*')
      .eq('user_id', uid);
    if (!error && Array.isArray(rows)) {
      tableAvailable = true;
      for (const r of rows) {
        const tCode = r.term_code || DEFAULT_RAPOT_TERM;
        const sSlug = r.subject_slug;
        if (!sSlug) continue;
        const numScore = Number(r.score);
        if (!Number.isFinite(numScore)) continue;
        const grade = letterGradeForScore(numScore);
        if (!remoteFromTable[tCode]) remoteFromTable[tCode] = {};
        remoteFromTable[tCode][sSlug] = {
          slug: sSlug,
          score: numScore,
          letter: r.letter_grade || grade.letter,
          weight: Number.isFinite(Number(r.grade_weight)) ? Number(r.grade_weight) : grade.weight,
          gradeLabel: grade.label,
          note: r.note || '',
          updatedAt: r.updated_at || r.created_at || new Date().toISOString(),
        };
      }
    }
  } catch {
    /* lanjut ke sumber JSONB */
  }

  // 2) Baca juga dari kolom JSONB `public.quiz_learning_state.uas_rapot` atau fallback `users.data`
  let remoteFromJson = {};
  try {
    const { data: lsRow, error: lsErr } = await supabase
      .from('quiz_learning_state')
      .select('uas_rapot')
      .eq('user_id', uid)
      .maybeSingle();
    if (!lsErr && lsRow?.uas_rapot && typeof lsRow.uas_rapot === 'object') {
      remoteFromJson = lsRow.uas_rapot;
    } else {
      const { data: uRow } = await supabase
        .from('users')
        .select('data')
        .eq('id', uid)
        .maybeSingle();
      if (uRow?.data?.uas_rapot_2026_2030 && typeof uRow.data.uas_rapot_2026_2030 === 'object') {
        remoteFromJson = uRow.data.uas_rapot_2026_2030;
      }
    }
  } catch {
    /* abaikan */
  }

  // 3) Gabungkan remoteTable + remoteJson + localTerms berdasarkan updatedAt terbaru
  const combinedRemote = mergeRapotTerms(remoteFromJson, remoteFromTable);
  const mergedAll = mergeRapotTerms(localTerms, combinedRemote);

  // Simpan hasil gabungan kembali ke localStorage (memulihkan nilai bila cache sempat hilang)
  writeAllRapotTerms(mergedAll);

  // 4) Jika ada nilai di mergedAll yang belum ada di remote, dorong balik ke Supabase
  const mergedSig = JSON.stringify(mergedAll);
  if (mergedSig !== JSON.stringify(combinedRemote) && Object.keys(mergedAll).length > 0) {
    await persistRapotSnapshotJson(uid, mergedAll);
    if (tableAvailable) {
      const meta = readLocalMeta();
      const upsertRows = [];
      for (const [tCode, subjMap] of Object.entries(mergedAll)) {
        if (!subjMap || typeof subjMap !== 'object') continue;
        const tMeta = getRapotTermMeta(tCode);
        for (const [sSlug, entry] of Object.entries(subjMap)) {
          if (!entry || typeof entry.score !== 'number') continue;
          const grade = letterGradeForScore(entry.score);
          upsertRows.push({
            user_id: uid,
            term_code: tMeta.code,
            academic_year: tMeta.academicYear,
            semester_no: tMeta.semesterNo,
            subject_slug: sSlug,
            subject_name: entry.subjectName || sSlug,
            score: entry.score,
            letter_grade: entry.letter || grade.letter,
            grade_weight: typeof entry.weight === 'number' ? entry.weight : grade.weight,
            sks: 3,
            note: String(entry.note || '').slice(0, 140),
            student_name: meta.name || user?.displayName || '',
            student_class: meta.kelas || '',
            updated_at: entry.updatedAt || new Date().toISOString(),
          });
        }
      }
      if (upsertRows.length > 0) {
        try {
          await supabase
            .from('quiz_uas_rapot')
            .upsert(upsertRows, { onConflict: 'user_id,term_code,subject_slug' });
        } catch {
          /* abaikan */
        }
      }
    }
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(UAS_RAPOT_SYNC_EVENT, { detail: mergedAll }));
  }

  return {
    allTerms: mergedAll,
    synced: true,
    mode: tableAvailable ? 'table' : 'json_backup',
    syncedAt: new Date().toISOString(),
  };
}
