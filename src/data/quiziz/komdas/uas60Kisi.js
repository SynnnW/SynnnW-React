// src/data/quiziz/komdas/uas60Kisi.js
// Paket Tambahan 60 Soal HOTS Sesuai Kisi-Kisi Resmi UAS Komunikasi Dasar Keperawatan
// Mencakup 7 Topik Kisi-Kisi Resmi (50 Soal Berbasis Kasus di Ujian Asli · Total Bobot CPMK—Sub CPMK 15%)
import { komdasUASBlueprint as rawBlueprint, questions as rawQuestions } from './uas60Raw';
import { KOMDAS_UAS_KISI_META } from './uas60Meta';

export { KOMDAS_UAS_KISI_META };
export const komdasUASBlueprint = rawBlueprint;

export const questionsUAS60 = rawQuestions.map((q, idx) => ({
  id: idx + 1,
  code: q.id,
  tm: q.sourceTM,
  sourceTM: q.sourceTM,
  periode: 'UAS',
  difficulty: q.difficulty || 'HOTS',
  type: q.type || 'studi_kasus',
  topic: q.topic,
  subtopic: q.subtopic,
  text: q.question,
  question: q.question,
  options: q.options,
  correct: q.correct,
  correctIndex: q.correct,
  answerText: q.answerText,
  explanation: `PEMBAHASAN (${q.sourceTM} · ${q.subtopic}):\n${q.explanation}`,
}));

export default questionsUAS60;
