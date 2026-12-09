import test from 'node:test';
import assert from 'node:assert/strict';
import {
  grammarCombosLecturer60,
  readingNetiquetteRtm50,
} from './lecturerPracticeBank.js';

function assertBankIntegrity(label, questions, expectedCount) {
  assert.equal(questions.length, expectedCount, `${label} should have ${expectedCount} questions`);

  const ids = new Set();
  const stems = new Set();
  const distribution = [0, 0, 0, 0];

  for (const q of questions) {
    assert.ok(q.id != null, `${label} question missing id`);
    assert.ok(!ids.has(q.id), `${label} duplicate id ${q.id}`);
    ids.add(q.id);

    const normStem = String(q.text || '').trim().toLowerCase();
    assert.ok(normStem.length > 15, `${label} #${q.id} stem too short`);
    assert.ok(!stems.has(normStem), `${label} duplicate stem at #${q.id}`);
    stems.add(normStem);

    assert.ok(Array.isArray(q.options) && q.options.length === 4, `${label} #${q.id} must have 4 options`);
    const uniqueOpts = new Set(q.options.map((o) => String(o).trim().toLowerCase()));
    assert.equal(uniqueOpts.size, 4, `${label} #${q.id} options must be unique`);

    assert.ok(
      Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < 4,
      `${label} #${q.id} invalid correctIndex: ${q.correctIndex}`
    );
    distribution[q.correctIndex] += 1;

    assert.ok(
      typeof q.explanation === 'string' && q.explanation.trim().length > 20,
      `${label} #${q.id} explanation too short`
    );
  }

  for (let i = 0; i < 4; i++) {
    assert.ok(distribution[i] >= 5, `${label} answer index ${i} underrepresented (${distribution[i]})`);
  }
}

test('Bahasa Inggris lecturer practice banks satisfy uniqueness, schema, and balance checks', () => {
  assertBankIntegrity('grammarCombosLecturer60', grammarCombosLecturer60, 60);
  assertBankIntegrity('readingNetiquetteRtm50', readingNetiquetteRtm50, 50);

  const grammarStems = new Set(grammarCombosLecturer60.map((q) => q.text.trim().toLowerCase()));
  for (const q of readingNetiquetteRtm50) {
    assert.ok(!grammarStems.has(q.text.trim().toLowerCase()), 'Cross-pack duplicate stem detected');
  }
});
