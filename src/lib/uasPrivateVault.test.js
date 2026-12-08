import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeUasScoreInput,
  letterGradeForScore,
  readUasVault,
  readAllRapotTerms,
  writeAllRapotTerms,
  mergeRapotTerms,
  computeMultiYearRapotSummary,
  RAPOT_TERMS_2026_2030,
  saveUasScoreEntry,
  removeUasScoreEntry,
  computeUasVaultSummary,
  buildShareCardSvgString,
  buildPico2DSvgGroup,
  computeNursingRecapPersona,
  STORY_MESH_THEMES,
} from './uasPrivateVault.js';
import {
  questionsByTM,
  questionsUAS150,
  questionsUAS50,
  validateKesglobBank,
} from '../data/quiziz/kesglob/kesglobBank620.js';
import kesglobMateriManifest from '../data/quiziz/kesglob/materi/manifest.js';

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
  };
}

test('KesGlob 620-question bank passes strict validation with zero mismatches', () => {
  const report = validateKesglobBank();
  assert.equal(report.valid, true, `Validation errors: ${report.errors.join('; ')}`);
  assert.equal(report.total, 620);
  assert.equal(report.perTmCount, 420);
  assert.equal(report.uasStudyCount, 150);
  assert.equal(report.uasPracticeCount, 50);

  // Ensure all 14 TMs (1..7, 9..15) have 30 questions each
  const expectedTms = [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15];
  for (const tmNum of expectedTms) {
    const list = questionsByTM[tmNum] || questionsByTM[`tm${String(tmNum).padStart(2, '0')}`];
    assert.equal(list?.length, 30, `TM ${tmNum} must have 30 questions`);
  }

  // Ensure none of the 50 UAS simulation questions have duplicate options
  for (const q of questionsUAS50) {
    const opts = q.options || q.o || [];
    const uniqueOpts = new Set(opts.map((x) => x.trim()));
    assert.equal(uniqueOpts.size, 5, `Question ${q.id} should have 5 distinct options`);
    const ansIdx = typeof q.correctIndex === 'number' ? q.correctIndex : q.a;
    assert.ok(ansIdx >= 0 && ansIdx < 5, `Question ${q.id} answer index out of range`);
  }
  assert.equal(questionsUAS150.length, 150);
});

test('KesGlob Materi Manifest covers all 14 TMs with animated SVG visual schemas', async () => {
  const allBabs = kesglobMateriManifest.flatMap((group) => group.babs || []);
  const tmBabs = allBabs.filter((b) => /^tm\d{2}$/.test(b.id));
  assert.equal(tmBabs.length, 14);
  for (const ch of tmBabs) {
    const mod = await ch.load();
    const data = mod.default || mod;
    assert.ok(data, `Missing chapter module for ${ch.id}`);
    const hasSvgBlock =
      (Array.isArray(data.visuals) && data.visuals.length > 0) ||
      (data.blocks || []).some((b) => b.t === 'svg-visual' || b.type === 'svg-visual');
    assert.equal(hasSvgBlock, true, `Chapter ${ch.id} should include an svg-visual block`);
    const quizBlocks = (data.blocks || []).filter((b) => b.t === 'quiz');
    assert.ok(quizBlocks.length >= 5, `Chapter ${ch.id} should include practice questions`);
  }
});

test('normalizeUasScoreInput & letterGradeForScore handle boundary values & errors', () => {
  assert.equal(normalizeUasScoreInput('').valid, false);
  assert.equal(normalizeUasScoreInput('-5').valid, false);
  assert.equal(normalizeUasScoreInput('105').valid, false);

  const valid88 = normalizeUasScoreInput('88,45', 'Target A');
  assert.equal(valid88.valid, true);
  assert.equal(valid88.score, 88.5);
  assert.equal(valid88.letter, 'A');

  assert.equal(letterGradeForScore(92).letter, 'A');
  assert.equal(letterGradeForScore(76).letter, 'AB');
  assert.equal(letterGradeForScore(72).letter, 'B');
  assert.equal(letterGradeForScore(66).letter, 'BC');
  assert.equal(letterGradeForScore(52).letter, 'D');
});

test('saveUasScoreEntry, removeUasScoreEntry, and computeUasVaultSummary persist privately', () => {
  const storage = createMemoryStorage();
  assert.deepEqual(readUasVault(storage), {});

  const res1 = saveUasScoreEntry('kesglob', { score: '91.5', note: 'Lulus target A!' }, storage);
  assert.equal(res1.ok, true);
  assert.equal(res1.entry.score, 91.5);
  assert.equal(res1.entry.letter, 'A');

  const res2 = saveUasScoreEntry('komdas', 84, 'Mantap', storage);
  assert.equal(res2.ok, true);

  const summary = computeUasVaultSummary(readUasVault(storage), [
    { slug: 'kesglob', name: 'Keperawatan Kesehatan Global', short: 'KesGlob' },
    { slug: 'komdas', name: 'Komunikasi Dasar Keperawatan', short: 'Komdas' },
    { slug: 'ftk', name: 'Falsafah & Teori Keperawatan', short: 'FTK' },
  ]);
  assert.equal(summary.count, 2);
  assert.equal(summary.totalSubjects, 3);
  assert.equal(summary.avgScore, 87.8);
  assert.equal(summary.bestSubject.slug, 'kesglob');

  const afterRemove = removeUasScoreEntry('komdas', storage);
  assert.equal(Boolean(afterRemove.komdas), false);
  assert.equal(Boolean(afterRemove.kesglob), true);
});

test('Rapot 2026-2030 multi-semester storage & Supabase cloud merge restore scores when local cache is cleared', () => {
  assert.equal(RAPOT_TERMS_2026_2030.length, 8);
  assert.equal(RAPOT_TERMS_2026_2030[0].code, '2026-S1');
  assert.equal(RAPOT_TERMS_2026_2030[7].code, '2030-S8');

  const storage = createMemoryStorage();
  // Save in Semester 1 (2026-S1) and Semester 2 (2027-S2)
  saveUasScoreEntry('kesglob', { score: 92, note: 'Sem 1 A', termCode: '2026-S1' }, storage);
  saveUasScoreEntry('ftk', { score: 86, note: 'Sem 1 A', termCode: '2026-S1' }, storage);
  saveUasScoreEntry('komdas', { score: 88, note: 'Sem 2 A', termCode: '2027-S2' }, storage);

  const cloudSnapshot = readAllRapotTerms(storage);
  assert.equal(cloudSnapshot['2026-S1'].kesglob.score, 92);
  assert.equal(cloudSnapshot['2027-S2'].komdas.score, 88);

  // Simulate user clearing browser cache (fresh empty storage)
  const wipedStorage = createMemoryStorage();
  assert.deepEqual(readUasVault(wipedStorage, '2026-S1'), {});

  // Restore from Supabase cloud snapshot using mergeRapotTerms + writeAllRapotTerms
  const merged = mergeRapotTerms(readAllRapotTerms(wipedStorage), cloudSnapshot);
  writeAllRapotTerms(merged, wipedStorage);

  // Verify scores are 100% restored into local storage even after cache wipe
  const restoredSem1 = readUasVault(wipedStorage, '2026-S1');
  const restoredSem2 = readUasVault(wipedStorage, '2027-S2');
  assert.equal(restoredSem1.kesglob.score, 92);
  assert.equal(restoredSem1.ftk.score, 86);
  assert.equal(restoredSem2.komdas.score, 88);

  const multiYear = computeMultiYearRapotSummary(readAllRapotTerms(wipedStorage), [
    { slug: 'kesglob', name: 'KesGlob', short: 'KesGlob' },
    { slug: 'ftk', name: 'FTK', short: 'FTK' },
    { slug: 'komdas', name: 'Komdas', short: 'Komdas' },
  ]);
  assert.equal(multiYear.totalRecordedCourses, 3);
  assert.equal(multiYear.cumulativeGpa, 4);
  assert.equal(multiYear.activeSemestersCount, 2);
});

test('buildShareCardSvgString generates Cloud-Blue Aurora Mesh, 3 distinct animated 2D Picos, and all 3 YouTube Recap Story slides', () => {
  assert.ok(STORY_MESH_THEMES.length >= 4);

  const pico1 = buildPico2DSvgGroup({ variant: 'star-hype', badgeText: 'Predikat A' });
  const pico2 = buildPico2DSvgGroup({ variant: 'cool-shades', badgeText: 'Cool Mode' });
  const pico3 = buildPico2DSvgGroup({ variant: 'giant-peek-love' });
  assert.notEqual(pico1, pico2);
  assert.notEqual(pico2, pico3);
  assert.ok(pico1.includes('pico-anim-bob'));
  assert.ok(pico2.includes('pico-anim-groove'));
  assert.ok(pico3.includes('pico-anim-wave'));

  const persona = computeNursingRecapPersona(94, { count: 3 }, 'KesGlob');
  assert.equal(persona.archetype, 'The Clinical Case Mastermind');

  const storySvg = buildShareCardSvgString({
    mode: 'single',
    format: 'story',
    themeId: 'cloud-blue',
    studentName: 'Aldo FKEP UNEJ',
    subjectName: 'Keperawatan Kesehatan Global',
    subjectShort: 'KesGlob',
    score: 94,
    letter: 'A',
    note: 'Studi kasus SDGs & DALY lancar',
  });
  assert.ok(storySvg.startsWith('<svg'));
  assert.ok(storySvg.includes('viewBox="0 0 1080 1920"'));
  assert.ok(storySvg.includes('Aldo FKEP UNEJ'));
  assert.ok(storySvg.includes('94'));
  assert.ok(storySvg.includes('pico-anim-bob'));
  assert.ok(storySvg.includes('pico-anim-groove'));
  assert.ok(storySvg.includes('pico-anim-wave'));

  const recapSvg = buildShareCardSvgString({
    mode: 'recap',
    format: 'square',
    themeId: 'lavender-dream',
    studentName: 'Aldo FKEP UNEJ',
    summary: {
      count: 2,
      totalSubjects: 8,
      avgScore: 89.5,
      avgGpa: 4.0,
      entries: [
        { slug: 'kesglob', short: 'KesGlob', name: 'Keperawatan Kesehatan Global', score: 94, letter: 'A' },
        { slug: 'komdas', short: 'Komdas', name: 'Komunikasi Dasar Keperawatan', score: 85, letter: 'A' },
      ],
    },
  });
  assert.ok(recapSvg.includes('viewBox="0 0 1080 1080"'));
  assert.ok(recapSvg.includes('89.5'));

  const personaSvg = buildShareCardSvgString({
    mode: 'persona',
    format: 'story',
    themeId: 'cloud-blue',
    studentName: 'Aldo FKEP UNEJ',
    subjectShort: 'KesGlob',
    score: 94,
  });
  assert.ok(personaSvg.includes('The Clinical Case Mastermind'));
});
