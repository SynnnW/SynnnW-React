// src/components/quiz/quizOnboarding.js
// ─────────────────────────────────────────────────────────────
// Helper status onboarding Quiziz (login Google + kuis singkat profil & feedback).
// Sumber kebenaran = tabel `quiz_onboarding` di Supabase (lihat supabase/quiziz-onboarding.sql),
// BUKAN localStorage, jadi status ikut akun di device manapun.
//
// Kebijakan kegagalan: kalau tabelnya belum dibuat / query error, gate dibiarkan TERBUKA
// (fail-open) supaya situs tidak terkunci untuk semua orang sebelum SQL dijalankan.
// ─────────────────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { supabase } from '@/supabaseClient';
import { getAuth, onAuthStateChanged } from '@/lib/authCompat';

const auth = getAuth();

export const GATE_ACK_KEY = 'qz_gate_ack';
export const FRESH_QUIZ_LOGIN_KEY = 'qz_fresh_login';
export const ONBOARDING_PROMPT_SKIP_KEY = 'qz_onboarding_prompt_skip';

/** Tandai bahwa user BARU saja menyelesaikan login Google untuk area Quiziz di sesi ini. */
export function markFreshQuizLogin() {
  try { sessionStorage.setItem(FRESH_QUIZ_LOGIN_KEY, '1'); } catch { /* abaikan */ }
}

export function isFreshQuizLogin() {
  try { return sessionStorage.getItem(FRESH_QUIZ_LOGIN_KEY) === '1'; } catch { return false; }
}

export function clearFreshQuizLogin() {
  try { sessionStorage.removeItem(FRESH_QUIZ_LOGIN_KEY); } catch { /* abaikan */ }
}

/** Simpan pilihan "Nanti aja / Langsung kerjakan soal" untuk sesi tab saat ini. */
export function dismissOnboardingPrompt(uid) {
  try { sessionStorage.setItem(ONBOARDING_PROMPT_SKIP_KEY, uid || '1'); } catch { /* abaikan */ }
}

export function isOnboardingPromptDismissed(uid) {
  try {
    const val = sessionStorage.getItem(ONBOARDING_PROMPT_SKIP_KEY);
    if (!val) return false;
    return !uid || val === uid || val === '1';
  } catch {
    return false;
  }
}

/** Sesi login + penanda "sudah selesai dicek" (beda dari useQuizAuth yang tidak bisa bedakan loading vs logout). */
export function useQuizSession() {
  const [state, setState] = useState({ ready: false, user: null });
  useEffect(() => onAuthStateChanged(auth, (u) => setState({ ready: true, user: u })), []);
  return state;
}

// cache per-user selama sesi tab, supaya pindah antar halaman Quiziz tidak query ulang
const cache = new Map(); // uid -> 'done' | 'legacy' | 'todo' | 'open'

/**
 * @returns {Promise<'done'|'legacy'|'todo'|'open'>}
 *  done   = sudah selesai kuis singkat v2 (profil + feedback)
 *  legacy = sudah pernah onboarding versi lama (v1) sebelum rombak profil
 *  todo   = belum pernah isi kuis singkat onboarding
 *  open   = tidak bisa dicek (fail-open)
 */
export async function fetchOnboardingStatus(uid) {
  const cached = cache.get(uid);
  if (cached === 'done') return 'done';
  try {
    const { data, error } = await supabase
      .from('quiz_onboarding')
      .select('user_id, answers')
      .eq('user_id', uid)
      .maybeSingle();
    if (error) throw error;
    if (data) {
      const isV2 = Number(data?.answers?.v) >= 2;
      const result = isV2 ? 'done' : 'legacy';
      cache.set(uid, result);
      return result;
    }
    return 'todo';
  } catch (e) {
    console.warn('[quiz-onboarding] gagal cek status, gate dibiarkan terbuka:', e?.message || e);
    return 'open';
  }
}

export async function saveOnboarding(user, answers, extra = {}) {
  const payload = {
    user_id: user.uid,
    email: user.email || null,
    answers: { ...answers, ...(extra?.profile ? { profile: extra.profile } : {}) },
    completed_at: new Date().toISOString(),
  };
  const { error } = await supabase.from('quiz_onboarding').upsert(payload, { onConflict: 'user_id' });
  if (error) throw error;
  cache.set(user.uid, 'done');
  clearFreshQuizLogin();
}

/** Hanya terima path internal Quiziz sebagai tujuan setelah onboarding (cegah open-redirect). */
export function safeNext(raw) {
  if (typeof raw !== 'string') return '/quiziz';
  if (!raw.startsWith('/quiziz') && !raw.startsWith('/quizizuas')) return '/quiziz';
  if (raw.startsWith('//')) return '/quiziz';
  if (raw.startsWith('/quiziz/masuk') || raw.startsWith('/quiziz/kuesioner')) return '/quiziz';
  return raw;
}
