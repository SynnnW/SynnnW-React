// src/components/MotionPrimitives.jsx
// Primitif animasi editorial reusable untuk seluruh ekosistem SynnnW Studio:
// - RollingNumber  : angka bergulir halus (tabular-nums) berbasis spring editorial, otomatis instan saat reduced-motion
// - StaggerGroup   : wadah stagger halus sekali saat tampil
// - StaggerCard    : item anak stagger dengan dukungan layout reflow & exit animation
// - SharedActiveBg : indikator shared-element (layoutId) untuk tab/nav/filter
// - MorphSurface   : modal/sheet/panel dengan animasi masuk & exit bersih (AnimatePresence-ready)
import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import {
  EASE_IN_OUT,
  EASE_OUT,
  SPRING_EDITORIAL,
  SPRING_NUMBER,
  SPRING_PILL,
  staggerContainer,
  staggerItem,
  usePrefersReducedMotion,
} from '@/lib/motion';

/**
 * RollingNumber — menampilkan angka yang bergulir halus dengan tabular-nums.
 * Menghormati prefers-reduced-motion (langsung ke nilai akhir tanpa animasi).
 */
export function RollingNumber({
  value = 0,
  prefix = '',
  suffix = '',
  decimals = 0,
  locale = 'id-ID',
  className = '',
  startFrom = 0,
}) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [activated, setActivated] = useState(false);
  const target = Number.isFinite(Number(value)) ? Number(value) : 0;

  const mv = useMotionValue(reduced ? target : startFrom);
  const spring = useSpring(mv, SPRING_NUMBER);
  const [display, setDisplay] = useState(() => formatNum(reduced ? target : startFrom, decimals, locale));

  useEffect(() => {
    if (inView) {
      setActivated(true);
      return undefined;
    }
    const timer = setTimeout(() => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120 && rect.bottom > -120) {
        setActivated(true);
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [inView]);

  useEffect(() => {
    if (reduced) {
      mv.jump(target);
      setDisplay(formatNum(target, decimals, locale));
      return;
    }
    if (inView || activated) {
      mv.set(target);
    }
  }, [target, inView, activated, reduced, mv, decimals, locale]);

  useEffect(() => {
    if (reduced) return undefined;
    const unsub = spring.on('change', (latest) => {
      setDisplay(formatNum(latest, decimals, locale));
    });
    return () => unsub();
  }, [spring, decimals, locale, reduced]);

  return (
    <span
      ref={ref}
      className={className}
      style={{ display: 'inline-block', fontVariantNumeric: 'tabular-nums' }}
    >
      {prefix}
      {reduced ? formatNum(target, decimals, locale) : display}
      {suffix}
    </span>
  );
}

function formatNum(num, decimals, locale) {
  const safe = Number.isFinite(num) ? num : 0;
  if (decimals > 0) {
    return safe.toLocaleString(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }
  return Math.round(safe).toLocaleString(locale);
}

/** Wadah stagger tenang untuk daftar/grid. */
export function StaggerGroup({
  children,
  className = '',
  style,
  as = 'div',
  stagger = 0.055,
  delay = 0.04,
  ...rest
}) {
  const reduced = usePrefersReducedMotion();
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      style={style}
      variants={reduced ? undefined : staggerContainer(stagger, delay)}
      initial={reduced ? false : 'hidden'}
      animate="show"
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** Item anak di dalam StaggerGroup (mendukung layout reflow & exit). */
export function StaggerCard({
  children,
  className = '',
  style,
  as = 'div',
  y = 14,
  layout = false,
  ...rest
}) {
  const reduced = usePrefersReducedMotion();
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      style={style}
      layout={reduced ? false : layout}
      variants={reduced ? undefined : staggerItem(y)}
      transition={reduced ? { duration: 0 } : SPRING_EDITORIAL}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** Indikator shared-element (layoutId) yang meluncur halus antar tab/filter/nav aktif. */
export function SharedActiveBg({ layoutId, className = '', style }) {
  const reduced = usePrefersReducedMotion();
  return (
    <motion.span
      layoutId={layoutId}
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        ...style,
      }}
      aria-hidden="true"
      transition={reduced ? { duration: 0.08 } : SPRING_PILL}
    />
  );
}

/** Backdrop & panel modal/sheet dengan exit animation halus. */
export function MorphBackdrop({ children, className = '', onClick, ...rest }) {
  const reduced = usePrefersReducedMotion();
  return (
    <motion.div
      className={className}
      onClick={onClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: reduced ? 0.1 : 0.2, ease: EASE_OUT } }}
      exit={{ opacity: 0, transition: { duration: reduced ? 0.08 : 0.16, ease: EASE_IN_OUT } }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function MorphDialog({ children, className = '', layoutId, onClick, ...rest }) {
  const reduced = usePrefersReducedMotion();
  return (
    <motion.div
      layoutId={reduced ? undefined : layoutId}
      className={className}
      onClick={onClick}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
      animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1, transition: SPRING_EDITORIAL }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.97, transition: { duration: 0.16, ease: EASE_IN_OUT } }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
