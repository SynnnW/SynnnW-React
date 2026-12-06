import { useState, useEffect } from 'react';
import TRANSLATIONS from '../data/translations';
import { getTheme, applyTheme, subscribeSystemTheme } from '../lib/theme';

/* ══════════════════════════════════════════════════════
   useTheme
   — Selalu mengikuti preferensi gelap/terang perangkat (OS)
══════════════════════════════════════════════════════ */
export function useTheme() {
  const [theme, setThemeState] = useState(getTheme);

  // Sinkronisasi ke <html data-theme="..."> + <meta theme-color>
  useEffect(() => { applyTheme(theme); }, [theme]);

  // Ikuti perubahan tema gelap/terang dari HP/OS secara real-time
  useEffect(() => subscribeSystemTheme(setThemeState), []);

  return { theme };
}

/* ══════════════════════════════════════════════════════
   useLang
   — Auto-detect bahasa dari browser (navigator.language)
   — Fallback ke 'id' untuk ID/Bahasa Indonesia
   — Saves manual toggle ke localStorage
══════════════════════════════════════════════════════ */
export function useLang() {
  const [lang, setLang] = useState(() => {
    // 1. User pernah pilih manual
    const saved = localStorage.getItem('synw-lang');
    if (saved) return saved;
    // 2. Auto-detect dari browser
    const browserLang = navigator.language || navigator.languages?.[0] || 'id';
    // Jika browser pakai bahasa Indonesia → 'id', sisanya → 'en'
    return browserLang.toLowerCase().startsWith('id') ? 'id' : 'en';
  });

  const toggleLang = () => {
    setLang(prev => {
      const next = prev === 'id' ? 'en' : 'id';
      localStorage.setItem('synw-lang', next);
      return next;
    });
  };

  useEffect(() => { document.documentElement.setAttribute('lang', lang); }, [lang]);

  const t = TRANSLATIONS[lang];

  return { lang, t, toggleLang };
}