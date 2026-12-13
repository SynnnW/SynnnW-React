// src/lib/motion.js — Preset gerak editorial SynnnW Studio (halus, tenang, ramah reduced-motion).
import { useEffect, useState } from 'react';

export const EASE_OUT = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT = [0.65, 0, 0.35, 1];

export const DUR = {
  micro: 0.16,
  fast: 0.28,
  base: 0.45,
  slow: 0.72,
};

/** Editorial critically-damped springs: responsif tapi tenang, tidak memantul berlebihan. */
export const SPRING_EDITORIAL = {
  type: 'spring',
  stiffness: 280,
  damping: 32,
  mass: 0.9,
};

export const SPRING_GENTLE = {
  type: 'spring',
  stiffness: 220,
  damping: 30,
  mass: 1,
};

export const SPRING_PILL = {
  type: 'spring',
  stiffness: 340,
  damping: 34,
  mass: 0.85,
};

export const SPRING_NUMBER = {
  stiffness: 110,
  damping: 26,
  mass: 0.8,
};

/** Variasi stagger halus untuk daftar/grid kartu. */
export const staggerContainer = (stagger = 0.055, delayChildren = 0.04) => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

export const staggerItem = (y = 14) => ({
  hidden: { opacity: 0, y },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.36, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.98,
    transition: { duration: 0.18, ease: EASE_IN_OUT },
  },
});

export const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isTouch = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: none)').matches;

/** React hook reaktif terhadap preferensi prefers-reduced-motion pengguna. */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => prefersReduced());

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    onChange();
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  return reduced;
}
