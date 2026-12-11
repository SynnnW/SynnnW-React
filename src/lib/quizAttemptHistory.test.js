import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildQuizAttemptRecord,
  computeHistoryStats,
  mergeAttemptHistories,
} from './quizAttemptHistory.js';

test('buildQuizAttemptRecord captures only wrong and unanswered questions with exact option text', () => {
  const qs = [
    {
      id: 1,
      materiTag: 'BAB 8 · Orem',
      materiSub: 'Sistem Keperawatan',
      text: 'Soal Orem 1',
      options: ['Opsi A', 'Opsi B', 'Opsi C', 'Opsi D', 'Opsi E'],
      correct: 2,
      explanation: 'Karena C benar.',
    },
    {
      id: 2,
      materiTag: 'BAB 9 · Roy',
      materiSub: 'Stimulus',
      text: 'Soal Roy 2',
      options: ['R-A', 'R-B', 'R-C', 'R-D', 'R-E'],
      correct: 0,
      explanation: 'Karena A benar.',
    },
    {
      id: 3,
      materiTag: 'BAB 10 · Neuman',
      materiSub: 'Stresor',
      text: 'Soal Neuman 3',
      options: ['N-A', 'N-B', 'N-C', 'N-D', 'N-E'],
      correct: 4,
      explanation: 'Karena E benar.',
    },
  ];

  const rec = buildQuizAttemptRecord({
    activeQuestions: qs,
    answers: { 0: 2, 1: 3 }, // Q1 right, Q2 wrong (picked D), Q3 unanswered
    lbCollection: 'lb_ftk_uas50hard',
    subjectKey: 'ftk_uas_kisi',
    subjectName: 'FTK UAS',
    typeKey: 'uas50hard',
    typeLabel: '50 Soal Sulit',
    score: 667,
    correct: 1,
    total: 3,
    durationSec: 125,
    mode: 'hard',
  });

  assert.equal(rec.correct, 1);
  assert.equal(rec.wrong, 2);
  assert.equal(rec.unanswered, 1);
  assert.equal(rec.accuracy, 33);
  assert.equal(rec.wrongItems.length, 2);

  // Q2 wrong
  assert.equal(rec.wrongItems[0].qNum, 2);
  assert.equal(rec.wrongItems[0].userAnswerLabel, 'D');
  assert.equal(rec.wrongItems[0].userAnswerText, 'R-D');
  assert.equal(rec.wrongItems[0].correctLabel, 'A');
  assert.equal(rec.wrongItems[0].correctText, 'R-A');

  // Q3 unanswered
  assert.equal(rec.wrongItems[1].qNum, 3);
  assert.equal(rec.wrongItems[1].userAnswerIndex, null);
  assert.equal(rec.wrongItems[1].userAnswerLabel, 'Kosong');
  assert.equal(rec.wrongItems[1].correctLabel, 'E');
});

test('mergeAttemptHistories preserves detailed reflection and reviewed flags across devices', () => {
  const local = [
    {
      id: 'att_1',
      subjectName: 'FTK',
      correct: 40,
      total: 50,
      completedAt: '2026-12-10T10:00:00.000Z',
      hasDetailedReflection: true,
      wrongItems: [{ key: 'q1_1', qNum: 1, text: 'Q1', correctLabel: 'A', correctText: 'Ans', reviewed: true }],
    },
  ];
  const remote = [
    {
      id: 'att_1',
      subjectName: 'FTK',
      correct: 40,
      total: 50,
      completedAt: '2026-12-10T10:00:00.000Z',
      hasDetailedReflection: false,
      wrongItems: [],
    },
    {
      id: 'att_2',
      subjectName: 'KesGlob',
      correct: 30,
      total: 35,
      completedAt: '2026-12-10T12:00:00.000Z',
      hasDetailedReflection: true,
      wrongItems: [{ key: 'q5_5', qNum: 5, text: 'Q5', correctLabel: 'B', correctText: 'Ans', reviewed: false }],
    },
  ];

  const merged = mergeAttemptHistories(local, remote);
  assert.equal(merged.length, 2);
  assert.equal(merged[0].id, 'att_2');
  assert.equal(merged[1].id, 'att_1');
  assert.equal(merged[1].hasDetailedReflection, true);
  assert.equal(merged[1].wrongItems[0].reviewed, true);

  const stats = computeHistoryStats(merged);
  assert.equal(stats.totalSessions, 2);
  assert.equal(stats.totalWrongItems, 2);
  assert.equal(stats.reviewedWrongItems, 1);
  assert.equal(stats.unreviewedWrongItems, 1);
});
