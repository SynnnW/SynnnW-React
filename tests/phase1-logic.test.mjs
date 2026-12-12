import test from 'node:test';
import assert from 'node:assert/strict';

import {
  QUIZ_UNIVERSITAS_OPTIONS,
  QUIZ_JURUSAN_OPTIONS,
  RAPOR_SEMESTERS,
  parseUnejEmailAutofill,
  sanitizeUniversitas,
  sanitizeJurusan,
  normalizeRaporMap,
} from '../src/lib/quizProfilePure.js';

import {
  AI_QUOTA_LIMIT,
  AI_WINDOW_MS,
  computeQuotaState,
  formatResetCountdown,
} from '../src/lib/quizAiQuota.js';

import {
  parsePicoMarkdown,
  parseInlineTokens,
} from '../src/lib/picoMarkdown.js';

/* ══════════════════════════════════════════════
   1. UNEJ Email Autofill & Profile Pure Rules
══════════════════════════════════════════════ */
test('parseUnejEmailAutofill extracts 12-digit NIM and Universitas Jember without guessing prodi', () => {
  const res = parseUnejEmailAutofill('252310101042@mail.unej.ac.id');
  assert.equal(res.matched, true);
  assert.equal(res.nim, '252310101042');
  assert.equal(res.universitas, 'Universitas Jember');
  assert.equal('prodi' in res, false, 'Must never auto-guess prodi from NIM/email');
});

test('parseUnejEmailAutofill handles uppercase/whitespace and rejects non-matching emails', () => {
  const upper = parseUnejEmailAutofill('  252310101099@MAIL.UNEJ.AC.ID ');
  assert.equal(upper.matched, true);
  assert.equal(upper.nim, '252310101099');
  assert.equal(upper.universitas, 'Universitas Jember');

  for (const bad of [
    '',
    null,
    'aldo@gmail.com',
    '12345@mail.unej.ac.id',
    '1234567890123@mail.unej.ac.id',
    'abc123456789@mail.unej.ac.id',
    '252310101042@unej.ac.id',
  ]) {
    const out = parseUnejEmailAutofill(bad);
    assert.equal(out.matched, false);
    assert.equal(out.nim, '');
    assert.equal(out.universitas, '');
  }
});

test('Universitas options are strictly UNEJ and Politeknik Negeri Jember', () => {
  assert.deepEqual(QUIZ_UNIVERSITAS_OPTIONS, ['Universitas Jember', 'Politeknik Negeri Jember']);
  assert.equal(sanitizeUniversitas('Universitas Jember'), 'Universitas Jember');
  assert.equal(sanitizeUniversitas('Politeknik Negeri Jember'), 'Politeknik Negeri Jember');
  assert.equal(sanitizeUniversitas('Universitas Lain'), '');
});

test('Jurusan options and Rapor normalization work across Semester 1-8', () => {
  assert.deepEqual(QUIZ_JURUSAN_OPTIONS.map(j => j.id), ['keperawatan', 'gizi-klinik']);
  assert.equal(sanitizeJurusan('keperawatan'), 'keperawatan');
  assert.equal(sanitizeJurusan('gizi-klinik'), 'gizi-klinik');
  assert.equal(sanitizeJurusan('unknown'), '');

  assert.equal(RAPOR_SEMESTERS.length, 8);
  const rapor = normalizeRaporMap({
    1: { ips: '3.85', sks: '20', catatan: 'Lancar', items: [{ matkul: 'IBD', nilai: 'A' }] },
    9: { ips: '4.0' }, // out of range, ignored
  });
  assert.equal(rapor['1'].ips, '3.85');
  assert.equal(rapor['1'].sks, '20');
  assert.equal(rapor['1'].items.length, 1);
  assert.equal(rapor['1'].items[0].matkul, 'IBD');
  assert.equal(rapor['1'].items[0].nilai, 'A');
  assert.equal(rapor['8'].ips, '');
  assert.equal('9' in rapor, false);
});

/* ══════════════════════════════════════════════
   2. AI Sliding-Window Quota (5x / 3 hours)
══════════════════════════════════════════════ */
test('computeQuotaState enforces 5x per 3-hour sliding window', () => {
  const now = Date.UTC(2026, 4, 10, 12, 0, 0);

  const empty = computeQuotaState([], now);
  assert.equal(empty.limit, AI_QUOTA_LIMIT);
  assert.equal(empty.used, 0);
  assert.equal(empty.remaining, 5);
  assert.equal(empty.allowed, true);
  assert.equal(empty.resetAt, null);

  // 3 recent + 2 expired (>= 3h ago)
  const timestamps = [
    new Date(now - AI_WINDOW_MS - 60_000).toISOString(), // expired
    new Date(now - AI_WINDOW_MS).toISOString(),          // exact 3h boundary -> expired
    new Date(now - 2 * 60 * 60 * 1000).toISOString(),    // active (2h ago)
    new Date(now - 60 * 60 * 1000).toISOString(),        // active (1h ago)
    new Date(now - 5 * 60 * 1000).toISOString(),         // active (5m ago)
  ];
  const partial = computeQuotaState(timestamps, now);
  assert.equal(partial.used, 3);
  assert.equal(partial.remaining, 2);
  assert.equal(partial.allowed, true);

  // 5 active within 3h -> blocked until oldest + 3h
  const fiveActive = [
    now - 150 * 60 * 1000, // 2h 30m ago (oldest active -> resets in 30m)
    now - 120 * 60 * 1000,
    now - 90 * 60 * 1000,
    now - 30 * 60 * 1000,
    now - 1 * 60 * 1000,
  ];
  const exhausted = computeQuotaState(fiveActive, now);
  assert.equal(exhausted.used, 5);
  assert.equal(exhausted.remaining, 0);
  assert.equal(exhausted.allowed, false);
  assert.equal(exhausted.retryAfterSec, 30 * 60);
  assert.equal(formatResetCountdown(exhausted.resetAt, now), '30 menit lagi');
});

/* ══════════════════════════════════════════════
   3. Safe Pico Markdown Parser (GFM Tables + Fenced Code Blocks)
══════════════════════════════════════════════ */
test('parsePicoMarkdown parses GFM tables, fenced code blocks, headings, lists, and inline tokens safely', () => {
  const md = [
    '### Ringkasan Tanda Vital',
    '',
    'Berikut nilai normal **dewasa** dan `SpO2`:',
    '',
    '| Parameter | Nilai Normal | Satuan |',
    '| :--- | :---: | ---: |',
    '| Tekanan Darah | 120/80 | mmHg |',
    '| Nadi | 60-100 | x/menit |',
    '',
    '```js',
    'const bmi = (kg, m) => +(kg / (m * m)).toFixed(1);',
    '```',
    '',
    '- Cek *kesadaran* pasien',
    '- Catat hasil di lembar observasi',
    '',
    '1. Cuci tangan',
    '2. Perkenalkan diri',
  ].join('\n');

  const blocks = parsePicoMarkdown(md);
  assert.equal(blocks[0].type, 'heading');
  assert.equal(blocks[0].text, 'Ringkasan Tanda Vital');

  const table = blocks.find(b => b.type === 'table');
  assert.ok(table, 'Expected GFM table block');
  assert.deepEqual(table.headers, ['Parameter', 'Nilai Normal', 'Satuan']);
  assert.deepEqual(table.aligns, ['left', 'center', 'right']);
  assert.equal(table.rows.length, 2);
  assert.deepEqual(table.rows[0], ['Tekanan Darah', '120/80', 'mmHg']);

  const code = blocks.find(b => b.type === 'code');
  assert.ok(code, 'Expected fenced code block');
  assert.equal(code.lang, 'js');
  assert.ok(code.content.includes('const bmi ='));

  const ul = blocks.find(b => b.type === 'ul');
  assert.ok(ul && ul.items.length === 2);

  const ol = blocks.find(b => b.type === 'ol');
  assert.ok(ol && ol.items.length === 2);

  const inline = parseInlineTokens('Halo **dunia** dengan *miring* dan `kode` <script>alert(1)</script>');
  assert.ok(inline.some(t => t.type === 'strong' && t.value === 'dunia'));
  assert.ok(inline.some(t => t.type === 'em' && t.value === 'miring'));
  assert.ok(inline.some(t => t.type === 'code' && t.value === 'kode'));
  assert.ok(inline.some(t => t.type === 'text' && t.value.includes('<script>')));
});

/* ══════════════════════════════════════════════
   4. Quiziz Access Rules: Free Materi, Login on Soal, Interactive Prompt
══════════════════════════════════════════════ */
import { isFreeQuizPath, decideQuizGateAction } from '../src/lib/quizAccessRules.js';

test('Materi, Praktikum, and catalog hubs are free without login while Soal and AI require login', () => {
  for (const freePath of [
    '/quiziz',
    '/quiziz/komdas/materi',
    '/quiziz/komdas/materi/konsep-dasar',
    '/quiziz/ibd/praktikum',
    '/quiziz/ibd/praktikum/modul-1',
    '/quiziz/bahasainggris/materi',
    '/quiziz/gizi-klinik',
    '/quizizuas',
    '/quizizuas/uts',
    '/quizizuas/osce',
  ]) {
    assert.equal(isFreeQuizPath(freePath), true, `Expected free path: ${freePath}`);
    assert.deepEqual(
      decideQuizGateAction({ pathname: freePath, ready: true, isGoogle: false }),
      { action: 'allow' }
    );
  }

  for (const soalPath of [
    '/quiziz/komdas',
    '/quiziz/ftk',
    '/quiziz/ibd',
    '/quiziz/kesglob',
    '/quiziz/kdk',
    '/quiziz/pai',
    '/quiziz/pancasila',
    '/quiziz/bahasainggris',
    '/quiziz/anfis',
    '/quiziz/gizi-klinik/ilmu-gizi',
    '/quizizuas/ftk',
    '/quizizuas/komdas',
    '/quizizuas/osce/solo/case-1',
    '/quiziz/ai',
  ]) {
    assert.equal(isFreeQuizPath(soalPath), false, `Expected login-gated soal/AI path: ${soalPath}`);
    assert.deepEqual(
      decideQuizGateAction({ pathname: soalPath, ready: true, isGoogle: false }),
      { action: 'login' }
    );
  }
});

test('Fresh login redirects to short quiz, whereas already-logged-in user gets interactive choice prompt', () => {
  // Fresh login -> short quiz automatically
  assert.deepEqual(
    decideQuizGateAction({
      pathname: '/quiziz/komdas',
      ready: true,
      isGoogle: true,
      onboardingStatus: 'todo',
      freshLogin: true,
      promptDismissed: false,
    }),
    { action: 'redirect_survey' }
  );

  // Already logged in (todo or legacy v1) -> interactive choice prompt on top of page
  assert.deepEqual(
    decideQuizGateAction({
      pathname: '/quiziz/komdas',
      ready: true,
      isGoogle: true,
      onboardingStatus: 'legacy',
      freshLogin: false,
      promptDismissed: false,
    }),
    { action: 'prompt_interactive', isQuestionRoute: true }
  );

  // Already logged in and clicked "Langsung Kerjakan Soal" -> allow directly
  assert.deepEqual(
    decideQuizGateAction({
      pathname: '/quiziz/komdas',
      ready: true,
      isGoogle: true,
      onboardingStatus: 'legacy',
      freshLogin: false,
      promptDismissed: true,
    }),
    { action: 'allow' }
  );

  // Already completed v2 -> allow directly
  assert.deepEqual(
    decideQuizGateAction({
      pathname: '/quiziz/komdas',
      ready: true,
      isGoogle: true,
      onboardingStatus: 'done',
      freshLogin: false,
      promptDismissed: false,
    }),
    { action: 'allow' }
  );
});

/* ══════════════════════════════════════════════
   5. Maintenance Mode: Default Off + Admin Bypass & Customization
══════════════════════════════════════════════ */
import {
  MAINTENANCE_CONFIG,
  normalizeMaintenanceConfig,
  shouldShowMaintenancePage,
  getMaintenanceTargetMs,
} from '../src/config/maintenance.js';

test('Maintenance defaults completely OFF and respects admin/login bypass when turned ON', () => {
  assert.equal(MAINTENANCE_CONFIG.enabled, false);
  assert.equal(
    shouldShowMaintenancePage({ config: MAINTENANCE_CONFIG, pathname: '/', userEmail: '' }),
    false
  );

  const activeCfg = normalizeMaintenanceConfig({
    enabled: true,
    title: 'Maintenance Malam',
    message: 'Sebentar ya lagi update!',
    endTimeText: '22.30 WIB',
  });
  assert.equal(activeCfg.enabled, true);
  assert.equal(activeCfg.title, 'Maintenance Malam');

  // Regular visitor sees maintenance page
  assert.equal(
    shouldShowMaintenancePage({ config: activeCfg, pathname: '/quiziz', userEmail: 'user@gmail.com' }),
    true
  );

  // Admin, /login, and /admin-dashboard ALWAYS bypass maintenance
  assert.equal(
    shouldShowMaintenancePage({ config: activeCfg, pathname: '/quiziz', userEmail: 'aldokraksaan@gmail.com' }),
    false
  );
  assert.equal(
    shouldShowMaintenancePage({ config: activeCfg, pathname: '/login', userEmail: '' }),
    false
  );
  assert.equal(
    shouldShowMaintenancePage({ config: activeCfg, pathname: '/admin-dashboard', userEmail: '' }),
    false
  );

  // Explicit ISO countdown target is honored
  const iso = '2026-12-25T16:00:00.000Z';
  assert.equal(
    getMaintenanceTargetMs(Date.UTC(2026, 11, 25, 10, 0, 0), { ...activeCfg, endIso: iso }),
    Date.parse(iso)
  );
});


