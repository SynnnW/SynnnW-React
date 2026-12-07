import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_MODEL_CANDIDATES,
  buildCandidateModels,
  pickDynamicGeminiModels,
} from '../../api/leo-chat.js';

test('buildCandidateModels deduplicates, strips models/ prefix, and prioritizes override + cached', () => {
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
});

test('buildCandidateModels puts standard external Flash models before legacy internal preview names', () => {
  const list = buildCandidateModels();
  assert.equal(list[0], 'gemini-2.5-flash');
  assert.ok(list.indexOf('gemini-2.5-flash') < list.indexOf('gemini-4-hydrogen'));
  assert.ok(list.indexOf('gemini-3-flash-preview') < list.indexOf('gemini-3.1-flash-lite'));
});

test('pickDynamicGeminiModels filters non-text/non-generateContent models and ranks active Flash models first', () => {
  const models = [
    { name: 'models/imagen-3.0-generate-002', supportedActions: ['predict'] },
    { name: 'models/gemini-2.5-flash-image', supportedActions: ['generateContent'] },
    { name: 'models/gemini-2.5-flash-preview-tts', supportedActions: ['generateContent'] },
    { name: 'models/gemini-embedding-001', supportedActions: ['embedContent'] },
    { name: 'models/gemini-2.0-flash', supportedActions: ['generateContent'] },
    { name: 'models/gemini-2.5-pro', supportedActions: ['generateContent'] },
    { name: 'models/gemini-2.5-flash', supportedActions: ['generateContent'] },
    { name: 'models/gemini-3-flash-preview', supportedActions: ['generateContent'] },
    { name: 'models/gemini-2.5-flash-lite', supportedActions: ['generateContent'] },
  ];

  const picked = pickDynamicGeminiModels(models, new Set(['gemini-2.5-flash']));

  assert.ok(!picked.includes('gemini-2.5-flash'));
  assert.ok(!picked.some((m) => /imagen|image|tts|embedding/.test(m)));
  assert.equal(picked[0], 'gemini-2.5-flash-lite');
  assert.equal(picked[1], 'gemini-3-flash-preview');
  assert.ok(picked.indexOf('gemini-3-flash-preview') < picked.indexOf('gemini-2.0-flash'));
});
