import test from 'node:test';
import assert from 'node:assert/strict';
import { chapters, UAS_CHAPTER_KEYS } from './manifest.js';
import {
  chapterQuestions,
  chapterQuestionsByChapter,
  uasPracticeQuestions,
  uasStudyQuestions,
} from './bankSoal.js';
import bab08 from './materi/buku-bab-08.js';
import bab09 from './materi/buku-bab-09.js';
import bab10 from './materi/buku-bab-10.js';
import bab11 from './materi/buku-bab-11.js';
import bab12 from './materi/buku-bab-12.js';
import bab13 from './materi/buku-bab-13.js';
import bab14 from './materi/buku-bab-14.js';

test('FTK manifest maps BAB 1-7 to TM 1-7 (UTS), skips TM 8 (UTS exam), and maps BAB 8-14 to TM 9-15 (UAS)', () => {
  assert.equal(chapters.length, 14);
  const utsChapters = chapters.slice(0, 7);
  const uasChapters = chapters.slice(7);

  utsChapters.forEach((ch, idx) => {
    assert.equal(ch.chapterKey, `BAB ${idx + 1}`);
    assert.equal(ch.tm, idx + 1);
    assert.equal(ch.scope, 'uts');
    assert.equal(ch.soalCount, 30);
  });

  // TM 8 is UTS exam week, so BAB 8 starts at TM 9 up to BAB 14 at TM 15
  assert.equal(chapters.some((c) => c.tm === 8), false);

  uasChapters.forEach((ch, idx) => {
    const babNum = idx + 8;
    const expectedTm = idx + 9;
    assert.equal(ch.chapterKey, `BAB ${babNum}`);
    assert.equal(ch.tm, expectedTm);
    assert.equal(ch.scope, 'uas');
    assert.equal(ch.soalCount, 45);
  });

  assert.deepEqual(UAS_CHAPTER_KEYS, ['BAB 8', 'BAB 9', 'BAB 10', 'BAB 11', 'BAB 12', 'BAB 13', 'BAB 14']);
});

test('FTK bankSoal has 45 questions per chapter for BAB 8-14 (TM 9-15), valid 5-option format, exact schema, and zero duplicate stems', () => {
  assert.equal(chapterQuestions.length, 525);
  assert.equal(uasStudyQuestions.length, 150);
  assert.equal(uasPracticeQuestions.length, 50);

  for (let b = 1; b <= 7; b++) {
    assert.equal(chapterQuestionsByChapter[`BAB ${b}`].length, 30);
  }
  for (let b = 8; b <= 14; b++) {
    assert.equal(chapterQuestionsByChapter[`BAB ${b}`].length, 45);
  }

  const allQuestions = [...chapterQuestions, ...uasStudyQuestions, ...uasPracticeQuestions];
  const stemSet = new Set();
  const expectedKeys = ['answerText', 'chapter', 'correct', 'explanation', 'id', 'options', 'pack', 'text', 'type'];
  for (const q of allQuestions) {
    assert.deepEqual(Object.keys(q).sort(), expectedKeys);
    const norm = q.text.toLowerCase().replace(/\s+/g, ' ').trim();
    assert.equal(stemSet.has(norm), false, `Duplicate stem found in FTK bank: ${q.text}`);
    stemSet.add(norm);
  }

  const uasKeySet = new Set(UAS_CHAPTER_KEYS);
  for (const q of [...uasStudyQuestions, ...uasPracticeQuestions]) {
    assert.equal(uasKeySet.has(q.chapter), true, `Question ${q.id} should belong to BAB 8-14, got ${q.chapter}`);
    assert.equal(Array.isArray(q.options), true);
    assert.equal(q.options.length, 5, `Question ${q.id} must have 5 options`);
    assert.equal(new Set(q.options).size, 5, `Question ${q.id} options must be distinct`);
    assert.equal(Number.isInteger(q.correct) && q.correct >= 0 && q.correct <= 4, true);
    assert.equal(q.answerText, q.options[q.correct], `Question ${q.id} answerText mismatch`);
    assert.equal(typeof q.explanation === 'string' && q.explanation.length > 20, true);
  }
});

test('FTK buku-bab-08 through buku-bab-14 each have all 10 complete book practice questions and no missing-question warnings', () => {
  const books = [bab08, bab09, bab10, bab11, bab12, bab13, bab14];
  books.forEach((book, idx) => {
    const babNum = idx + 8;
    const quizzes = book.blocks.filter((b) => b.t === 'quiz');
    const warnings = book.blocks.filter((b) => b.t === 'box' && b.v === 'warn');
    assert.equal(quizzes.length, 10, `BAB ${babNum} must have 10 book quizzes, got ${quizzes.length}`);
    assert.equal(warnings.length, 0, `BAB ${babNum} should have 0 warning boxes`);
    quizzes.forEach((qz, qIdx) => {
      const expectedId = `ftk-b${String(babNum).padStart(2, '0')}-q${String(qIdx + 1).padStart(2, '0')}`;
      assert.equal(qz.id, expectedId);
      assert.equal(qz.opts.length, 5);
      assert.equal(qz.ans >= 0 && qz.ans < 5, true);
    });
  });
});
