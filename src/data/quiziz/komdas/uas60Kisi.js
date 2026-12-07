// src/data/quiziz/komdas/uas60Kisi.js
// Paket Tambahan 60 Soal HOTS Sesuai Kisi-Kisi Resmi UAS Komunikasi Dasar Keperawatan
// Mencakup 7 Topik Kisi-Kisi Resmi (50 Soal Berbasis Kasus di Ujian Asli · Total Bobot CPMK—Sub CPMK 15%)
import { komdasUASBlueprint as rawBlueprint, questions as rawQuestions } from './uas60Raw';

export const KOMDAS_UAS_KISI_META = {
  title: 'Kisi-Kisi Resmi UAS Komunikasi Dasar Keperawatan',
  formatDesc: 'UAS berbasis kasus dengan soal sebanyak 50 soal dan materi sebagai berikut:',
  cpmkNote: 'CPMK — Sub CPMK total bobot 15%',
  totalExamQuestions: 50,
  totalPracticeQuestions: 60,
  items: [
    {
      no: 1,
      officialTitle: 'Perspektif, Trend, dan Isu komunikasi dalam Pelayanan Kesehatan',
      examWeight: 8,
      practiceQuestions: 10,
      sourceTM: 'TM 9',
    },
    {
      no: 2,
      officialTitle: 'Perspektif, Trend, dan Isu komunikasi dalam Pelayanan Kesehatan dalam lingkup Agronursing',
      examWeight: 8,
      practiceQuestions: 10,
      sourceTM: 'TM 10',
    },
    {
      no: 3,
      officialTitle: 'Konsep komunikasi Efektif: Komunikasi efektif dalam hubungan interpersonal dengan klien',
      examWeight: 7,
      practiceQuestions: 8,
      sourceTM: 'TM 11',
    },
    {
      no: 4,
      officialTitle: 'Konsep komunikasi Efektif: Komunikasi efektif dalam hubungan interpersonal dengan keluarga',
      examWeight: 7,
      practiceQuestions: 8,
      sourceTM: 'TM 12',
    },
    {
      no: 5,
      officialTitle: 'Konsep komunikasi Efektif: Komunikasi efektif dalam hubungan interpersonal dengan kelompok',
      examWeight: 6,
      practiceQuestions: 7,
      sourceTM: 'TM 13',
    },
    {
      no: 6,
      officialTitle: 'Konsep komunikasi Efektif: Komunikasi efektif dalam hubungan interpersonal dengan perawat',
      examWeight: 7,
      practiceQuestions: 8,
      sourceTM: 'TM 14',
    },
    {
      no: 7,
      officialTitle: 'Konsep komunikasi Efektif: Komunikasi efektif dalam hubungan interpersonal dengan tenaga kesehatan lain',
      examWeight: 7,
      practiceQuestions: 9,
      sourceTM: 'TM 14',
    },
  ],
};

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
