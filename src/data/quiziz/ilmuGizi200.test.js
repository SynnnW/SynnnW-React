// src/data/quiziz/ilmuGizi200.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ILMU_GIZI_200_QUESTIONS,
  ILMU_GIZI_SECTIONS,
  summarizeIlmuGiziVisuals,
} from './ilmuGizi200.js';
import { isValidAnfisCode } from '../../lib/anfisAccess.js';
import { PATHS, activeNav } from './routes.js';

test('Bank Soal Ilmu Gizi 200 memuat tepat 200 soal valid di 5 topik (@40 soal)', () => {
  assert.equal(ILMU_GIZI_200_QUESTIONS.length, 200);
  assert.equal(ILMU_GIZI_SECTIONS.length, 5);

  for (const sec of ILMU_GIZI_SECTIONS) {
    const inSec = ILMU_GIZI_200_QUESTIONS.filter((q) => q.section === sec.id);
    assert.equal(inSec.length, 40, `Topik ${sec.id} harus memiliki 40 soal`);
  }

  for (let i = 0; i < ILMU_GIZI_200_QUESTIONS.length; i++) {
    const q = ILMU_GIZI_200_QUESTIONS[i];
    assert.equal(q.id, i + 1);
    assert.ok(q.text && q.text.length > 10);
    assert.equal(q.options.length, 5);
    assert.ok(q.options.every((opt) => typeof opt === 'string' && opt.length > 0));
    assert.ok(q.correct >= 0 && q.correct <= 4);
    assert.ok(q.explanation && q.explanation.includes('PEMBAHASAN:'));
  }
});

test('Pemetaan ilustrasi SVG Ilmu Gizi mencakup 89 soal representatif di 9 diagram', () => {
  const stats = summarizeIlmuGiziVisuals(ILMU_GIZI_200_QUESTIONS);
  assert.equal(stats.total, 200);
  assert.equal(stats.withDiagram, 89);
  assert.equal(stats.conceptualOnly, 111);

  const validDiagrams = new Set([
    'tbw_compartments',
    'trace_minerals',
    'tkpi_bdd',
    'dbmp_golongan',
    'tumpeng_pgs',
    'isi_piringku',
    'label_ing',
    'triple_burden',
    'mikro_defisiensi',
  ]);

  for (const q of ILMU_GIZI_200_QUESTIONS) {
    if (!q.visual) continue;
    assert.ok(validDiagrams.has(q.visual.diagram), `Diagram tidak dikenal: ${q.visual.diagram}`);
    assert.ok(q.visual.part && q.visual.part.length > 0);
    assert.ok(q.visual.label && q.visual.label.length > 5);
  }
});

test('Kode akses Prodi Gizi Klinik (200408) dan rute navigasi aktif berfungsi benar', () => {
  assert.equal(isValidAnfisCode('200408'), true);
  assert.equal(isValidAnfisCode(' 200408 '), true);
  assert.equal(isValidAnfisCode('123456'), false);

  assert.equal(PATHS.giziKlinik, '/quiziz/gizi-klinik');
  assert.equal(PATHS.ilmuGizi, '/quiziz/gizi-klinik/ilmu-gizi');
  assert.equal(activeNav('/quiziz/gizi-klinik'), 'latsol');
  assert.equal(activeNav('/quiziz/gizi-klinik/ilmu-gizi'), 'latsol');
});
