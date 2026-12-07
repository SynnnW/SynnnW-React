import test from 'node:test';
import assert from 'node:assert/strict';
import { KOMDAS_UAS_KISI_META, komdasUASBlueprint, questionsUAS60 } from './uas60Kisi';
import { shuffleQuestionsOptions } from '../../../lib/shuffleQuizOptions';

test('KOMDAS_UAS_KISI_META matches the 7 official kisi-kisi topics and 50 exam / 60 practice counts', () => {
  assert.equal(KOMDAS_UAS_KISI_META.items.length, 7);
  assert.equal(komdasUASBlueprint.length, 7);
  const examSum = KOMDAS_UAS_KISI_META.items.reduce((acc, it) => acc + it.examWeight, 0);
  const pracSum = KOMDAS_UAS_KISI_META.items.reduce((acc, it) => acc + it.practiceQuestions, 0);
  assert.equal(examSum, 50);
  assert.equal(pracSum, 60);
  assert.equal(KOMDAS_UAS_KISI_META.cpmkNote, 'CPMK — Sub CPMK total bobot 15%');
});

test('questionsUAS60 has 60 normalized HOTS questions compatible with QuizEngine and PrintStudioModal', () => {
  assert.equal(questionsUAS60.length, 60);
  questionsUAS60.forEach((q, idx) => {
    assert.equal(q.id, idx + 1);
    assert.ok(q.code.startsWith('KOMDAS-UAS-HOTS-'));
    assert.ok(typeof q.text === 'string' && q.text.length > 20);
    assert.equal(q.text, q.question);
    assert.equal(Array.isArray(q.options), true);
    assert.equal(q.options.length, 5);
    assert.ok(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < 5);
    assert.equal(q.correctIndex, q.correct);
    assert.equal(q.options[q.correct], q.answerText);
    assert.ok(typeof q.explanation === 'string' && q.explanation.length > 10);
  });
});

test('shuffleQuestionsOptions keeps 1..60 question order intact while shuffling options accurately', () => {
  const { questions: shuffled, optionOrders } = shuffleQuestionsOptions(questionsUAS60, null, 12345);
  assert.equal(shuffled.length, 60);
  assert.equal(Object.keys(optionOrders).length, 60);
  shuffled.forEach((sq, idx) => {
    const orig = questionsUAS60[idx];
    assert.equal(sq.id, orig.id);
    assert.equal(sq.text, orig.text);
    assert.equal(sq.options[sq.correct], orig.options[orig.correct]);
    assert.equal(sq.correctIndex, sq.correct);
  });
});
