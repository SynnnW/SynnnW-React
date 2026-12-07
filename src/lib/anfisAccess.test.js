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

import { getAllStructures } from '../data/anatomy-lab/registry.js';
import {
  findSubpartMeta,
  getScientificBaseColor,
  getSubpartsConfig,
  HIGHLIGHT_YELLOW,
  isMeshSelectedForTarget,
  resolveOrganContextKeys,
  resolveStructure2DDiagram,
} from './anatomy3d/organContextBundles.js';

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
  'heart_chambers_valves',
  'heart_conduction',
  'blood_circulation',
  'blood_vessels',
  'cell_animal',
  'cell_plant',
  'cell_neuron',
  'cell_muscle',
  'cell_wbc',
  'cell_dna',
  'histology_tooth',
  'bone_histology',
  'skeleton_axial_appendicular',
  'joints_synovial',
  'brain_cns',
  'cranial_spinal_nerves',
  'autonomic_nervous',
  'digestive_tract',
  'hepatobiliary_pancreas',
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

test('3D heart valve context bundle includes chambers and valves while stripping opaque heart shell', () => {
  const valveBundle = resolveOrganContextKeys(['valve_tricuspid'], 'valve_tricuspid');
  assert.ok(valveBundle.includes('valve_tricuspid'));
  assert.ok(valveBundle.includes('valve_mitral'));
  assert.ok(valveBundle.includes('heart_atrium_r'));
  assert.ok(valveBundle.includes('heart_ventricle_r'));
  assert.equal(valveBundle.includes('heart'), false);

  assert.equal(isMeshSelectedForTarget('valve_tricuspid', 'valve_tricuspid', 'valve_tricuspid'), true);
  assert.equal(isMeshSelectedForTarget('heart_atrium_r', 'heart_atrium_r', 'valve_tricuspid'), false);
});

test('getScientificBaseColor never returns yellow (#facc15) for unselected structures', () => {
  const forbiddenYellows = new Set(['#facc15', '#fde047', '#eab308', '#f59e0b', '#fef08a', '#f2c14e', '#f2d27a']);
  const keys = [
    'heart',
    'heart_atrium_r',
    'heart_ventricle_l',
    'valve_tricuspid',
    'valve_mitral',
    'valve_pulmonary',
    'valve_aortic',
    'eye_lens_l',
    'eye_retina_l',
    'optic_nerve_l',
    'adrenal_l',
    'cranial_nerves',
  ];
  for (const k of keys) {
    const col = getScientificBaseColor(k, '#facc15').toLowerCase();
    assert.equal(forbiddenYellows.has(col), false, `Key ${k} returned yellow base color ${col}`);
    assert.notEqual(col, HIGHLIGHT_YELLOW);
  }
});

test('all cell, DNA, dental histology, and isolated organ models have color-coded subparts with Latin names', () => {
  const segmentedModels = [
    'cell_animal',
    'cell_plant',
    'cell_neuron',
    'cell_muscle',
    'cell_wbc',
    'cell_dna',
    'organ_heart_isolated',
    'organ_kidney_isolated',
    'physio_histology_tooth',
  ];

  for (const key of segmentedModels) {
    const cfg = getSubpartsConfig(key);
    assert.ok(cfg, `Missing subparts config for ${key}`);
    assert.ok(Array.isArray(cfg.parts) && cfg.parts.length >= 4, `Too few parts for ${key}`);
    for (const p of cfg.parts) {
      assert.ok(p.subKey && p.nameId && p.nameLatin && p.color && p.role, `Incomplete part on ${key}`);
      assert.equal(findSubpartMeta(p.subKey)?.nameLatin, p.nameLatin);
    }
    if (cfg.mode === 'spatial') {
      const sample = cfg.classify(0, 0, 0);
      assert.ok(cfg.parts.some((p) => p.subKey === sample), `Invalid classify output ${sample} for ${key}`);
    }
  }
});

test('100% of structures across all 11 Anatomy Lab systems resolve to a valid 2D scientific diagram', () => {
  const allStructures = getAllStructures();
  assert.ok(allStructures.length >= 130);

  for (const st of allStructures) {
    const resolved = resolveStructure2DDiagram(st);
    assert.ok(resolved, `Missing 2D diagram mapping for structure ${st.id} (${st.nameId})`);
    assert.ok(
      EXPECTED_DIAGRAMS.has(resolved.diagram),
      `Unknown 2D diagram "${resolved.diagram}" for structure ${st.id}`
    );
    assert.ok(resolved.part, `Missing 2D part for structure ${st.id}`);
  }
});

