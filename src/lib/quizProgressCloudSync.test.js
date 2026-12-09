import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildQuizProgressSnapshot,
  hasMeaningfulProgress,
  computeResumedDeadline,
  pickNewerQuizProgress,
  saveQuizProgressLocal,
  readQuizProgressLocal,
  clearQuizProgressLocal,
} from './quizProgressCloudSync.js';

test('buildQuizProgressSnapshot captures full quiz and refleksi state plus remainingTimeSec', () => {
  const now = 1_700_000_000_000;
  const snap = buildQuizProgressSnapshot({
    answers: { 0: 2, 1: 4 },
    currentQ: 2,
    mode: 'hard',
    timeLeft: 1420,
    checkedSet: { 0: true, 1: true },
    questionIds: [10, 20, 30],
    totalQuestions: 3,
    subjectKey: 'ilmugizi',
    typeKey: 'all200',
    storagePrefix: 'qz_ilmugizi_all200',
    nowMs: now,
  });

  assert.equal(snap.answeredCount, 2);
  assert.equal(snap.currentQ, 2);
  assert.equal(snap.remainingTimeSec, 1420);
  assert.equal(hasMeaningfulProgress(snap), true);
  assert.equal(computeResumedDeadline(snap, now + 500_000), now + 500_000 + 1420 * 1000);
});

test('pickNewerQuizProgress chooses the more complete or more recent snapshot', () => {
  const older = buildQuizProgressSnapshot({
    answers: { 0: 1 },
    currentQ: 1,
    nowMs: 1000,
  });
  const newer = buildQuizProgressSnapshot({
    answers: { 0: 1, 1: 3, 2: 0 },
    currentQ: 3,
    nowMs: 5000,
  });

  assert.deepEqual(pickNewerQuizProgress(older, newer), newer);
  assert.deepEqual(pickNewerQuizProgress(newer, null), newer);
  assert.equal(pickNewerQuizProgress({}, null), null);
});

test('saveQuizProgressLocal, readQuizProgressLocal, and clearQuizProgressLocal round-trip cleanly', () => {
  const map = new Map();
  const mockStorage = {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => map.set(k, v),
    removeItem: (k) => map.delete(k),
  };

  const key = 'qz_prog_ftk_100';
  const snap = buildQuizProgressSnapshot({
    answers: { 0: 2 },
    currentQ: 1,
    subjectKey: 'ftk',
    typeKey: '100',
  });

  saveQuizProgressLocal(key, snap, mockStorage);
  const loaded = readQuizProgressLocal(key, mockStorage);
  assert.equal(loaded.currentQ, 1);
  assert.equal(loaded.answers[0], 2);

  clearQuizProgressLocal(key, mockStorage);
  assert.equal(readQuizProgressLocal(key, mockStorage), null);
});
