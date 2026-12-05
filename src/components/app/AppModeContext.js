// src/components/app/AppModeContext.js
// Konteks bersama agar modul Quiziz, 26Menfess, dan Dashboard tahu saat dirender di dalam SynnnW Studio App Shell.
import { createContext, useContext } from 'react';

export const AppModeContext = createContext({
  inAppShell: false,
  openDrawer: () => {},
  replaySplash: () => {},
});

export function useAppMode() {
  return useContext(AppModeContext);
}
