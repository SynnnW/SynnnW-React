// src/components/SmoothScroll.jsx — Lenis satu RAF, mati di reduced-motion, perangkat sentuh, dan route aplikasi/quiz.
// Halaman aplikasi (Quiziz, Anatomy 3D, Menfess, Dashboard, Makrab) memakai scroll native agar hemat CPU & bebas lag.
import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { prefersReduced } from '../lib/motion';

function shouldDisableLenis() {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia?.('(pointer: coarse)')?.matches) return true;
  const root = document.documentElement;
  if (root.classList.contains('mk-route')) return true;
  const p = window.location.pathname || '/';
  return (
    p === '/quiziz' ||
    p.startsWith('/quiziz/') ||
    p.startsWith('/quizizuas') ||
    p.startsWith('/anatomy-lab') ||
    p.startsWith('/26menfess') ||
    p === '/app' ||
    p.startsWith('/app/') ||
    p.startsWith('/admin-dashboard') ||
    p.startsWith('/Dashboard') ||
    p === '/login' ||
    p === '/complete-profile'
  );
}

export default function SmoothScroll({ children }) {
  const containerRef = useRef(null);
  useEffect(() => {
    if (prefersReduced()) return undefined;
    const root = document.documentElement;
    let lenis = null;
    let id = 0;
    const raf = (time) => {
      if (!document.hidden && lenis) {
        lenis.raf(time);
      }
      if (lenis) {
        id = requestAnimationFrame(raf);
      }
    };
    const create = () => {
      if (lenis) return;
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      window.__lenis = lenis;
      id = requestAnimationFrame(raf);
    };
    const clearLenisClasses = () => {
      root.classList.remove('lenis', 'lenis-smooth', 'lenis-scrolling', 'lenis-stopped');
    };
    const destroy = () => {
      if (lenis) {
        cancelAnimationFrame(id);
        lenis.destroy();
        lenis = null;
        delete window.__lenis;
      }
      clearLenisClasses();
    };
    const sync = () => (shouldDisableLenis() ? destroy() : create());
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(root, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('popstate', sync);
    const origPush = history.pushState;
    const origReplace = history.replaceState;
    history.pushState = function (...args) {
      const r = origPush.apply(this, args);
      sync();
      return r;
    };
    history.replaceState = function (...args) {
      const r = origReplace.apply(this, args);
      sync();
      return r;
    };
    return () => {
      mo.disconnect();
      window.removeEventListener('popstate', sync);
      history.pushState = origPush;
      history.replaceState = origReplace;
      destroy();
    };
  }, []);
  return <div ref={containerRef}>{children}</div>;
}
