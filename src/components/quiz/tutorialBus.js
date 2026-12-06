// src/components/quiz/tutorialBus.js
// Helper & event bus ringan untuk Tutorial Pemula (terpisah dari komponen agar React Fast Refresh bersih).

const TUTORIAL_STORAGE_KEY = 'synnnw_beginner_tutorial_v2';
export const TUTORIAL_OPEN_EVENT = 'synnnw:open-tutorial';

export function hasSeenBeginnerTutorial() {
  try {
    return localStorage.getItem(TUTORIAL_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function markBeginnerTutorialSeen() {
  try {
    localStorage.setItem(TUTORIAL_STORAGE_KEY, '1');
  } catch {
    /* ignore storage restrictions */
  }
}

export function openBeginnerTutorial(step = 0) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(TUTORIAL_OPEN_EVENT, { detail: { step } }));
}
