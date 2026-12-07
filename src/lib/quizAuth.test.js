import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getQuizizAuthStatus,
  isBannerDismissed,
  isGoogleQuizUser,
  persistBannerDismissed,
  shouldAutoRedirectAfterLogin,
} from './quizAuth.js';

test('isGoogleQuizUser allows genuine Google OAuth users and blocks guest, anonymous, and email-only users', () => {
  assert.equal(isGoogleQuizUser(null), false);
  assert.equal(isGoogleQuizUser(undefined), false);

  assert.equal(
    isGoogleQuizUser({ uid: 'anon-1', isAnonymous: true, raw: { is_anonymous: true, app_metadata: { provider: 'anonymous' } } }),
    false
  );

  // Anonymous flag in raw user must still be rejected even if stale provider says google
  assert.equal(
    isGoogleQuizUser({ uid: 'anon-2', isAnonymous: false, raw: { is_anonymous: true, app_metadata: { provider: 'google' } } }),
    false
  );

  // Email/password user must be rejected for Quiziz
  assert.equal(
    isGoogleQuizUser({
      uid: 'email-1',
      email: 'user@example.com',
      isAnonymous: false,
      provider: 'email',
      providers: ['email'],
      raw: { is_anonymous: false, app_metadata: { provider: 'email', providers: ['email'] }, identities: [{ provider: 'email' }] },
    }),
    false
  );

  // Google user via Supabase app_metadata
  assert.equal(
    isGoogleQuizUser({
      uid: 'google-1',
      email: 'mhs@gmail.com',
      isAnonymous: false,
      raw: { is_anonymous: false, app_metadata: { provider: 'google', providers: ['google'] } },
    }),
    true
  );

  // Linked Google identity also passes
  assert.equal(
    isGoogleQuizUser({
      uid: 'google-2',
      email: 'mhs@gmail.com',
      isAnonymous: false,
      raw: {
        is_anonymous: false,
        app_metadata: { provider: 'email', providers: ['email', 'google'] },
        identities: [{ provider: 'email' }, { provider: 'google' }],
      },
    }),
    true
  );
});

test('getQuizizAuthStatus reports exact rejection reasons and shouldAutoRedirectAfterLogin guards quiziz area', () => {
  assert.deepEqual(getQuizizAuthStatus(null), { allowed: false, reason: 'unauthenticated' });
  assert.deepEqual(getQuizizAuthStatus({ uid: 'a1', isAnonymous: true }), { allowed: false, reason: 'anonymous' });
  assert.deepEqual(
    getQuizizAuthStatus({ uid: 'e1', isAnonymous: false, raw: { app_metadata: { provider: 'email' } } }),
    { allowed: false, reason: 'non-google' }
  );
  assert.deepEqual(
    getQuizizAuthStatus({ uid: 'g1', isAnonymous: false, raw: { app_metadata: { provider: 'google' } } }),
    { allowed: true, reason: 'ok' }
  );

  const emailUser = { uid: 'e1', isAnonymous: false, raw: { app_metadata: { provider: 'email' } } };
  const anonUser = { uid: 'a1', isAnonymous: true };
  const googleUser = { uid: 'g1', isAnonymous: false, raw: { app_metadata: { provider: 'google' } } };

  assert.equal(shouldAutoRedirectAfterLogin('quiziz', anonUser), false);
  assert.equal(shouldAutoRedirectAfterLogin('quiziz', emailUser), false);
  assert.equal(shouldAutoRedirectAfterLogin('quiziz', googleUser), true);
  assert.equal(shouldAutoRedirectAfterLogin('quiziz', googleUser, true), false);

  // Main / Dashboard area still allows email users to auto-redirect
  assert.equal(shouldAutoRedirectAfterLogin('main', emailUser), true);
  assert.equal(shouldAutoRedirectAfterLogin('main', anonUser), false);
});

test('announcement banner dismissal helper persists and clears cleanly', () => {
  const store = new Map();
  const mockStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  };

  assert.equal(isBannerDismissed(mockStorage), false);
  assert.equal(persistBannerDismissed(mockStorage, true), true);
  assert.equal(isBannerDismissed(mockStorage), true);
  assert.equal(persistBannerDismissed(mockStorage, false), true);
  assert.equal(isBannerDismissed(mockStorage), false);
});
