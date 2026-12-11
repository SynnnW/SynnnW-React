import test from 'node:test';
import assert from 'node:assert/strict';
import {
  UAS_SUBJECTS,
  getApproachingUrgentTarget,
  getCountdownParts,
  getNextExamForSession,
  sortUasSubjectsByExamState,
} from './uasSchedule.js';

const wib = (isoLocal) => new Date(`${isoLocal}+07:00`).getTime();

test('getCountdownParts marks ongoing within 60-min window and done right after', () => {
  const start = '2026-12-11T07:30:00+07:00';
  assert.equal(getCountdownParts(start, wib('2026-12-11T07:29:59')).state, 'upcoming');
  assert.equal(getCountdownParts(start, wib('2026-12-11T07:30:00')).state, 'ongoing');
  assert.equal(getCountdownParts(start, wib('2026-12-11T08:29:59')).state, 'ongoing');
  assert.equal(getCountdownParts(start, wib('2026-12-11T08:30:00')).state, 'done');
});

test('getNextExamForSession advances automatically from Komdas -> KesGlob -> FTK -> Bahasa Inggris -> KDK -> IBD', () => {
  // Before Komdas -> Komdas
  assert.equal(
    getNextExamForSession(UAS_SUBJECTS, '1', {}, wib('2026-12-07T20:00:00')).entry.slug,
    'komdas'
  );
  // Dec 9 (after Komdas finished) -> KesGlob
  assert.equal(
    getNextExamForSession(UAS_SUBJECTS, '1', {}, wib('2026-12-09T12:00:00')).entry.slug,
    'kesglob'
  );
  // Dec 11 08:31 (after KesGlob Sesi 1 finished at 08:30) -> FTK for Sesi 1, but still KesGlob for Sesi 2!
  assert.equal(
    getNextExamForSession(UAS_SUBJECTS, '1', {}, wib('2026-12-11T08:31:00')).entry.slug,
    'ftk'
  );
  assert.equal(
    getNextExamForSession(UAS_SUBJECTS, '2', {}, wib('2026-12-11T08:31:00')).entry.slug,
    'kesglob'
  );
  assert.equal(
    getNextExamForSession(UAS_SUBJECTS, '2', {}, wib('2026-12-11T08:31:00')).entry.countdown.state,
    'ongoing'
  );
  // Dec 12 -> Bahasa Inggris
  assert.equal(
    getNextExamForSession(UAS_SUBJECTS, '1', {}, wib('2026-12-12T09:00:00')).entry.slug,
    'bahasainggris'
  );
  // After all dated exams -> allDone true
  const afterAll = getNextExamForSession(UAS_SUBJECTS, '1', {}, wib('2026-12-18T10:00:00'));
  assert.equal(afterAll.allDone, true);
  assert.equal(afterAll.entry, null);
});

test('getApproachingUrgentTarget accounts for Sesi 2 when Sesi 1 has finished', () => {
  // Dec 17 14:15: IBD Sesi 1 (13:00-14:00) is done, while IBD Sesi 2 (14:00-15:00) is still ongoing!
  const target = getApproachingUrgentTarget(UAS_SUBJECTS, '1', {}, wib('2026-12-17T14:15:00'));
  assert.equal(target.allDone, false);
  assert.equal(target.entry.slug, 'ibd');
  assert.equal(target.entry.session, '2');
  assert.equal(target.entry.countdown.state, 'ongoing');

  // Dec 11 08:35: KesGlob Sesi 1 done -> primary for Sesi 1 user is FTK, with otherSessionLive noting KesGlob Sesi 2
  const midDay = getApproachingUrgentTarget(UAS_SUBJECTS, '1', {}, wib('2026-12-11T08:35:00'));
  assert.equal(midDay.entry.slug, 'ftk');
  assert.equal(midDay.otherSessionLive.slug, 'kesglob');
  assert.equal(midDay.otherSessionLive.session, '2');

  // After Dec 17 15:05 both sessions done -> allDone true
  const doneAll = getApproachingUrgentTarget(UAS_SUBJECTS, '1', {}, wib('2026-12-17T15:05:00'));
  assert.equal(doneAll.allDone, true);
});

test('sortUasSubjectsByExamState moves upcoming exams to top and completed exams to bottom', () => {
  // Dec 11 08:35 Sesi 1: Komdas & KesGlob are done, FTK/Bahasa Inggris/KDK/IBD are upcoming, MKU are unset
  const res = getNextExamForSession(UAS_SUBJECTS, '1', {}, wib('2026-12-11T08:35:00'));
  const ordered = sortUasSubjectsByExamState(res.allSubjects);
  const slugs = ordered.map((s) => s.slug);

  // Upcoming scheduled exams come first, nearest first
  assert.deepEqual(slugs.slice(0, 4), ['ftk', 'bahasainggris', 'kdk', 'ibd']);
  // Completed exams drop to the very bottom
  assert.deepEqual(slugs.slice(-2), ['komdas', 'kesglob']);
  assert.equal(ordered[ordered.length - 1].countdown.state, 'done');
  assert.equal(ordered[ordered.length - 2].countdown.state, 'done');
});

