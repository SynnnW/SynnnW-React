import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_MODEL_CANDIDATES,
  buildCandidateModels,
  pickDynamicGeminiModels,
} from '../../api/leo-chat.js';
import { searchSitePages } from '../data/quiziz/picoPagesIndex.js';

test('buildCandidateModels deduplicates, strips models/ prefix, prioritizes override + cached, and excludes hydrogen', () => {
  const list = buildCandidateModels({
    modelOverride: 'models/gemini-2.5-flash',
    cachedModel: 'gemini-3-flash-preview',
  });

  assert.equal(list[0], 'gemini-2.5-flash');
  assert.equal(list[1], 'gemini-3-flash-preview');
  assert.equal(new Set(list).size, list.length);
  for (const fallback of DEFAULT_MODEL_CANDIDATES) {
    assert.ok(list.includes(fallback));
  }
  assert.ok(!list.some((m) => /hydrogen/i.test(m)));

  const strippedOverride = buildCandidateModels({
    modelOverride: 'gemini-4-hydrogen',
    cachedModel: 'gemini-4-hydrogen',
  });
  assert.ok(!strippedOverride.some((m) => /hydrogen/i.test(m)));
});

test('buildCandidateModels only uses active Flash models and never includes hydrogen or deprecated versions', () => {
  const list = buildCandidateModels();
  assert.equal(list[0], 'gemini-2.5-flash');
  assert.ok(list.every((m) => m.includes('flash')));
  assert.ok(!list.some((m) => /hydrogen|^gemini-(?:1\.0|1\.5|2\.0)-/i.test(m)));
  assert.ok(list.indexOf('gemini-3-flash-preview') < list.indexOf('gemini-3.1-flash-lite'));
});

test('pickDynamicGeminiModels filters hydrogen/pro/non-text/deprecated models and ranks active Flash models first', () => {
  const models = [
    { name: 'models/imagen-3.0-generate-002', supportedActions: ['predict'] },
    { name: 'models/gemini-2.5-flash-image', supportedActions: ['generateContent'] },
    { name: 'models/gemini-2.5-flash-preview-tts', supportedActions: ['generateContent'] },
    { name: 'models/gemini-embedding-001', supportedActions: ['embedContent'] },
    { name: 'models/gemini-4-hydrogen', supportedActions: ['generateContent'] },
    { name: 'models/gemini-2.0-flash', supportedActions: ['generateContent'] },
    { name: 'models/gemini-2.5-pro', supportedActions: ['generateContent'] },
    { name: 'models/gemini-2.5-flash', supportedActions: ['generateContent'] },
    { name: 'models/gemini-3-flash-preview', supportedActions: ['generateContent'] },
    { name: 'models/gemini-2.5-flash-lite', supportedActions: ['generateContent'] },
  ];

  const picked = pickDynamicGeminiModels(models, new Set(['gemini-2.5-flash']));

  assert.ok(!picked.includes('gemini-2.5-flash'));
  assert.ok(!picked.some((m) => /imagen|image|tts|embedding|hydrogen|pro|2\.0/i.test(m)));
  assert.equal(picked[0], 'gemini-2.5-flash-lite');
  assert.equal(picked[1], 'gemini-3-flash-preview');
  assert.ok(picked.every((m) => m.includes('flash')));
});

test('searchSitePages recommends exact pages and sections for user navigation queries', () => {
  const verbRes = searchSitePages('di mana latihan verb bahasa inggris?');
  assert.equal(verbRes.pages[0]?.to, '/quiziz/bahasainggris?tab=agronursing');

  const riwayatRes = searchSitePages('cara lihat history soal yang salah di mana');
  assert.equal(riwayatRes.pages[0]?.to, '/quiziz/riwayat');

  const ringkasFtk = searchSitePages('ringkasan mengingat tokoh FTK ada di bagian mana');
  assert.equal(ringkasFtk.pages[0]?.to, '/quizizuas/ftk?tab=ringkas');

  const profilBorder = searchSitePages('tempat ganti border foto google api streak di halaman mana');
  assert.equal(profilBorder.pages[0]?.to, '/quiziz/profil');

  const aiHub = searchSitePages('halaman khusus tanya ai keperawatan dan gizi klinik ada di mana');
  assert.equal(aiHub.pages[0]?.to, '/quiziz/ai');

  const giziHub = searchSitePages('di mana soal ilmu gizi dbmp tkpi gizi klinik');
  assert.ok(giziHub.pages.some((p) => p.to.startsWith('/quiziz/gizi-klinik')));
});

