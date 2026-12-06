import { lazy, Suspense, useEffect, useState } from 'react';
import { isMascotRouteHidden, readMascotHidden, MASCOT_EVENT } from '../lib/leoMascot';

const LeoMascot = lazy(() => import('./LeoMascot'));

/* Loads the floating non-AI Pico mascot after idle on public pages when not dismissed. */
export default function MascotMount({ pathname, lang }) {
  const [idle, setIdle] = useState(false);
  const [dismissed, setDismissed] = useState(readMascotHidden);
  useEffect(() => {
    const go = () => setIdle(true);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(go, { timeout: 2200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(go, 1200);
    return () => clearTimeout(id);
  }, []);
  useEffect(() => {
    const onPref = () => setDismissed(readMascotHidden());
    window.addEventListener(MASCOT_EVENT, onPref);
    return () => window.removeEventListener(MASCOT_EVENT, onPref);
  }, []);
  if (!idle || dismissed || isMascotRouteHidden(pathname)) return null;
  return <Suspense fallback={null}><LeoMascot lang={lang} /></Suspense>;
}
