import test from 'node:test';
import assert from 'node:assert/strict';

import { KDK_QUICK_RECALL, kdkUas35Hard } from '../src/data/quiziz/kdk/recallAndUas35.js';
import { kdkUas50Hots, kdkUas100 } from '../src/data/quiziz/kdk/uasKdkBank.js';
import { RECALL_PARAGRAPHS_BY_ID } from '../src/data/quiziz/recallParagraphs.js';

function inspectBank(list) {
  const byTm = {};
  const slots = [0, 0, 0, 0, 0];
  let strictMax = 0;
  let tiedOrMin = 0;
  let allShort = 0;
  let allLong = 0;
  let maxRatio = 0;

  for (const q of list) {
    assert.equal(Array.isArray(q.options), true, `Soal ${q.id} harus punya array options`);
    assert.equal(q.options.length, 5, `Soal ${q.id} harus punya 5 opsi`);
    assert.equal(typeof q.correct, 'number', `Soal ${q.id} harus punya correct index`);
    assert.ok(q.correct >= 0 && q.correct < 5, `Soal ${q.id} correct di luar rentang 0..4`);
    slots[q.correct] += 1;
    byTm[q.tm] = (byTm[q.tm] || 0) + 1;

    const lens = q.options.map((o) => String(o || '').trim().length);
    for (const l of lens) assert.ok(l > 0, `Soal ${q.id} memiliki opsi kosong`);

    const minL = Math.min(...lens);
    const maxL = Math.max(...lens);
    const cLen = lens[q.correct];
    const ratio = maxL / minL;
    if (ratio > maxRatio) maxRatio = ratio;

    assert.ok(
      ratio <= 1.22,
      `Soal ${q.id} (TM ${q.tm}: ${q.topic}) punya rasio panjang opsi ${ratio.toFixed(2)} > 1.22 (${minL}..${maxL})`
    );

    const maxCount = lens.filter((l) => l === maxL).length;
    if (cLen === maxL && maxCount === 1) strictMax += 1;
    if (cLen === minL) tiedOrMin += 1;
    if (maxL <= 58) allShort += 1;
    if (minL >= 70) allLong += 1;

    const fullText = `${q.text || q.question || ''} ${q.options.join(' ')}`.toLowerCase();
    assert.equal(
      fullText.includes('moral distress') || fullText.includes('moral resilience'),
      false,
      `Soal ${q.id} tidak boleh memakai topik yang belum ada di materi (moral distress/resilience)`
    );
  }

  return { byTm, slots, strictMax, tiedOrMin, allShort, allLong, maxRatio };
}

test('KDK Quick Recall mencakup 7 materi kisi-kisi UAS termasuk TM 4 & TM 5', () => {
  assert.equal(KDK_QUICK_RECALL.items.length, 8);
  const expectedKeys = ['kdk-tm4', 'kdk-tm5', 'kdk-tm9', 'kdk-tm10', 'kdk-tm11', 'kdk-tm12', 'kdk-tm13', 'kdk-tm15'];
  for (const key of expectedKeys) {
    const item = KDK_QUICK_RECALL.items.find((c) => c.id === key);
    assert.ok(item, `Kartu ringkas ${key} harus ada`);
    assert.ok(RECALL_PARAGRAPHS_BY_ID[key]?.length >= 2, `Paragraf ${key} harus tersedia`);
  }
  assert.ok(KDK_QUICK_RECALL.cheatTableRows.length >= 7);
});

test('35 Soal UAS Sulit Ringkas mencakup 7 materi kisi-kisi UAS & opsi seragam pendek-panjang', () => {
  assert.equal(kdkUas35Hard.length, 35);
  const stats = inspectBank(kdkUas35Hard);
  for (const tm of [4, 5, 9, 10, 11, 13, 15]) {
    assert.ok((stats.byTm[tm] || 0) >= 4, `TM ${tm} harus terwakili di kdkUas35Hard`);
  }
  assert.ok(stats.allShort >= 10, `Minimal 10 soal beropsi pendek seragam (actual: ${stats.allShort})`);
  assert.ok(stats.allLong >= 18, `Minimal 18 soal beropsi panjang seragam (actual: ${stats.allLong})`);
  assert.ok(stats.strictMax / 35 <= 0.22, `strictMax terlalu tinggi: ${stats.strictMax}/35`);
  assert.ok(stats.tiedOrMin / 35 >= 0.22, `tiedOrMin terlalu rendah: ${stats.tiedOrMin}/35`);
});

test('50 Soal HOTS UAS KDK mencakup 7 materi kisi-kisi & bebas bias panjang jawaban', () => {
  assert.equal(kdkUas50Hots.length, 50);
  const stats = inspectBank(kdkUas50Hots);
  assert.deepEqual(stats.slots, [10, 10, 10, 10, 10]);
  for (const tm of [4, 5, 6, 9, 10, 11, 12, 13, 14, 15]) {
    assert.ok((stats.byTm[tm] || 0) >= 1, `TM ${tm} harus terwakili di kdkUas50Hots`);
  }
  assert.ok(stats.allShort >= 6, `Minimal 6 soal HOTS beropsi pendek seragam (actual: ${stats.allShort})`);
  assert.ok(stats.allLong >= 30, `Minimal 30 soal HOTS beropsi panjang seragam (actual: ${stats.allLong})`);
  assert.ok(stats.strictMax / 50 <= 0.22, `strictMax terlalu tinggi: ${stats.strictMax}/50`);
  assert.ok(stats.tiedOrMin / 50 >= 0.22, `tiedOrMin terlalu rendah: ${stats.tiedOrMin}/50`);
});

test('100 Soal UAS KDK mencakup 7 materi kisi-kisi, distribusi A–E merata, & anti-tebak-panjang', () => {
  assert.equal(kdkUas100.length, 100);
  const stats = inspectBank(kdkUas100);
  assert.deepEqual(stats.slots, [20, 20, 20, 20, 20]);
  for (const tm of [4, 5, 6, 9, 10, 11, 12, 13, 14, 15]) {
    assert.ok((stats.byTm[tm] || 0) >= 2, `TM ${tm} harus terwakili di kdkUas100`);
  }
  assert.ok(stats.allShort >= 20, `Minimal 20 soal UAS beropsi pendek seragam (actual: ${stats.allShort})`);
  assert.ok(stats.allLong >= 50, `Minimal 50 soal UAS beropsi panjang seragam (actual: ${stats.allLong})`);
  assert.ok(stats.strictMax / 100 <= 0.20, `strictMax harus <= 20% (actual: ${stats.strictMax}/100)`);
  assert.ok(stats.tiedOrMin / 100 >= 0.24, `tiedOrMin harus >= 24% (actual: ${stats.tiedOrMin}/100)`);
});
