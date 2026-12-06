// src/data/anatomy-lab/helpers.js
// Fungsi generik yang dipakai lintas halaman Anatomy Lab: pencarian, localStorage progress,
// dan generator soal (flashcard/identifikasi/simulasi ujian). Tidak ada data akademik di sini.
import { SYSTEMS, getAllStructures } from './registry';
import { saveAnatomyProgressToCloud } from '@/lib/learningProgressSync';

const STORE_KEY = 'anatomylab_progress_v1';

export function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
  } catch {
    return {};
  }
}

export function saveProgress(next) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(next)); } catch { /* abaikan */ }
  saveAnatomyProgressToCloud(next);
}

/** mastery: -1 belum dicoba, 0..n kali "sudah tahu" berturut-turut (dipakai flashcard spaced-ish). */
export function markStructure(id, knewIt) {
  const prog = loadProgress();
  const cur = prog[id] || { seen: 0, correct: 0, streak: 0 };
  cur.seen += 1;
  if (knewIt) { cur.correct += 1; cur.streak += 1; } else { cur.streak = 0; }
  prog[id] = cur;
  saveProgress(prog);
  return prog;
}

export function recordExamResult(result) {
  const prog = loadProgress();
  const history = prog.__examHistory || [];
  history.unshift({ ...result, at: new Date().toISOString() });
  prog.__examHistory = history.slice(0, 20);
  saveProgress(prog);
  return prog;
}

/** Pencarian sederhana lintas nama ID/Latin/Inggris — dipakai Anatomy Dictionary. */
export function searchStructures(query) {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  return getAllStructures().filter((s) => (
    s.nameId.toLowerCase().includes(q)
    || (s.nameLatin || '').toLowerCase().includes(q)
    || (s.nameEnglish || '').toLowerCase().includes(q)
    || s.systemName.toLowerCase().includes(q)
  )).slice(0, 30);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Soal pilihan ganda: 1 struktur benar + distractor dari sistem yang sama (biar masuk akal, bukan menyesatkan). */
export function buildMultipleChoice(structure, pool, count = 4) {
  const sameSystem = pool.filter((p) => p.systemSlug === structure.systemSlug && p.id !== structure.id);
  const distractors = shuffle(sameSystem).slice(0, count - 1);
  const options = shuffle([structure, ...distractors]);
  return { structure, options, correctId: structure.id };
}

/**
 * Simulasi Ujian Praktikum IBD: 10 soal dari 3 sistem tubuh (bagian 13 MASTER PROMPT).
 * JUJUR terhadap data yang tersedia: kalau sistem `available` kurang dari 3, kembalikan sebanyak yang bisa
 * dibuat dari data nyata + flag `limited` supaya UI menjelaskan kenapa belum 3 sistem penuh — tidak mengarang
 * sistem/struktur tambahan hanya supaya angkanya pas.
 */
export function buildExam({ questionCount = 10, systemCount = 3 } = {}) {
  const available = SYSTEMS.filter((s) => s.status === 'available' && s.data);
  const chosenSystems = shuffle(available).slice(0, systemCount);
  const pool = chosenSystems.flatMap((s) => s.data.structures.map((st) => ({ ...st, systemSlug: s.slug, systemName: s.name })));
  const picked = shuffle(pool).slice(0, Math.min(questionCount, pool.length));
  const questions = picked.map((structure) => buildMultipleChoice(structure, pool));
  return {
    questions,
    systems: chosenSystems.map((s) => s.name),
    limited: chosenSystems.length < systemCount || questions.length < questionCount,
    requestedQuestionCount: questionCount,
    requestedSystemCount: systemCount,
  };
}
