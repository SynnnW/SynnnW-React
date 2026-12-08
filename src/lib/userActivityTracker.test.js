// src/lib/userActivityTracker.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeQuizParticipationSummary,
  evaluateUserAccessState,
} from './userActivityTracker.js';

test('evaluateUserAccessState allows normal active user', () => {
  const res = evaluateUserAccessState({ name: 'Budi', isBanned: false }, 1700000000000);
  assert.equal(res.allowed, true);
  assert.equal(res.mode, null);
});

test('evaluateUserAccessState blocks banned user with custom reason', () => {
  const res = evaluateUserAccessState(
    { isBanned: true, banReason: 'Pelanggaran aturan ujian' },
    1700000000000
  );
  assert.equal(res.allowed, false);
  assert.equal(res.mode, 'banned');
  assert.equal(res.reason, 'Pelanggaran aturan ujian');
});

test('evaluateUserAccessState kicks user when forceLogoutAt is newer than sessionStartMs', () => {
  const sessionStart = new Date('2026-12-07T10:00:00Z').getTime();
  const res = evaluateUserAccessState(
    {
      forceLogoutAt: '2026-12-07T10:05:00Z',
      kickReason: 'Dikeluarkan oleh Admin',
    },
    sessionStart
  );
  assert.equal(res.allowed, false);
  assert.equal(res.mode, 'kicked');
  assert.equal(res.reason, 'Dikeluarkan oleh Admin');
});

test('computeQuizParticipationSummary combines leaderboard rows and community stats accurately', () => {
  const summary = computeQuizParticipationSummary({
    leaderboardRows: [
      { uid: 'u1', score: 900 },
      { uid: 'u2', score: 800 },
      { uid: 'u3', score: 700 },
    ],
    communityStats: {
      ts: 12,
      participantUids: ['u1', 'u2', 'u3', 'u4', 'u5'],
    },
    currentUid: 'u2',
    currentScore: 800,
  });

  assert.equal(summary.uniqueParticipants, 5);
  assert.equal(summary.totalSessions, 12);
  assert.equal(summary.avgScore, 800);
  assert.equal(summary.myRank, 2);
});
