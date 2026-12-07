// src/lib/anfisAccess.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import organManifest from '../data/anatomy-lab/organAssetsManifest.json' with { type: 'json' };
import { ANFIS_200_QUESTIONS } from '../data/quiziz/anfis200.js';
import {
  ANFIS_ACCESS_CODE,
  collectUniqueAnfisMeshKeys,
  isValidAnfisCode,
  readAnfisUnlocked,
  summarizeAnfisVisuals,
  writeAnfisUnlocked,
} from './anfisAccess.js';

const EXPECTED_DIAGRAMS = new Set([
  'eye',
  'eye_accessory',
  'skin',
  'nose',
  'tongue',
  'ear',
  'cochlea',
  'repro_male',
  'sperm',
  'repro_female',
  'respiratory',
  'airway_upper',
  'alveoli',
  'respiratory_muscles',
  'urinary_tract',
  'kidney_cross',
  'nephron',
  'endocrine_brain',
  'thyroid',
  'adrenal',
  'pancreas',
  'colon',
  'colon_histology',
]);

test('validates access code 200408 strictly', () => {
  assert.equal(ANFIS_ACCESS_CODE, '200408');
  assert.equal(isValidAnfisCode('200408'), true);
  assert.equal(isValidAnfisCode(' 200408 '), true);
  assert.equal(isValidAnfisCode('200409'), false);
  assert.equal(isValidAnfisCode(''), false);
  assert.equal(isValidAnfisCode(null), false);
});

test('persists unlock status into storage safely', () => {
  const map = new Map();
  const mockStorage = {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
  };
  assert.equal(readAnfisUnlocked(mockStorage), false);
  assert.equal(writeAnfisUnlocked(true, mockStorage), true);
  assert.equal(readAnfisUnlocked(mockStorage), true);
  assert.equal(writeAnfisUnlocked(false, mockStorage), true);
  assert.equal(readAnfisUnlocked(mockStorage), false);
});

test('ANFIS 200 dataset has 200 complete audited questions and valid fixes for ID 11 & 19', () => {
  assert.equal(ANFIS_200_QUESTIONS.length, 200);
  ANFIS_200_QUESTIONS.forEach((q, i) => {
    assert.equal(q.id, i + 1);
    assert.ok(typeof q.text === 'string' && q.text.length > 10);
    assert.equal(Array.isArray(q.options), true);
    assert.equal(q.options.length, 5);
    assert.ok(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < q.options.length);
    assert.ok(typeof q.explanation === 'string' && q.explanation.length > 10);
  });

  const q11 = ANFIS_200_QUESTIONS.find((q) => q.id === 11);
  assert.equal(q11.correct, 1);
  assert.match(q11.options[q11.correct], /^Stratum korneum, lusidum, granulosum, spinosum, basale$/i);

  const q19 = ANFIS_200_QUESTIONS.find((q) => q.id === 19);
  assert.equal(q19.correct, 4);
  assert.equal(q19.options[q19.correct], 'Hipodermis');
});

test('every visual mapping references a valid 2D diagram and real GLB manifest keys', () => {
  const manifestOrgans = organManifest.organs || {};
  const uniqueMeshes = collectUniqueAnfisMeshKeys(ANFIS_200_QUESTIONS);
  assert.ok(uniqueMeshes.length > 30);

  for (const k of uniqueMeshes) {
    assert.ok(manifestOrgans[k], `Missing GLB manifest entry for ${k}`);
    assert.ok(manifestOrgans[k].assetPath, `Missing assetPath for ${k}`);
  }

  for (const q of ANFIS_200_QUESTIONS) {
    if (!q.visual) continue;
    assert.ok(EXPECTED_DIAGRAMS.has(q.visual.diagram), `Unknown diagram "${q.visual.diagram}" on Q#${q.id}`);
    assert.ok(q.visual.part && q.visual.label, `Missing part/label on Q#${q.id}`);
  }

  const summary = summarizeAnfisVisuals(ANFIS_200_QUESTIONS);
  assert.equal(summary.total, 200);
  assert.ok(summary.withDiagram >= 130);
  assert.ok(summary.with3D >= 100);
});
