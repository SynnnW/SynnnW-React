// src/components/PageTransition.jsx — transisi masuk & keluar halaman editorial yang tenang + reduced-motion
import { motion } from 'framer-motion';
import { EASE_IN_OUT, EASE_OUT, usePrefersReducedMotion } from '../lib/motion';

export default function PageTransition({ children }) {
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.12 } }}
        exit={{ opacity: 0, transition: { duration: 0.1 } }}
        style={{ width: '100%' }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      style={{ width: '100%' }}
      initial={{ opacity: 0, y: 10 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: { duration: 0.3, ease: EASE_OUT },
      }}
      exit={{
        opacity: 0,
        y: -6,
        transition: { duration: 0.16, ease: EASE_IN_OUT },
      }}
      onAnimationStart={() => {
        window.__lenis?.scrollTo(0, { immediate: true });
      }}
    >
      {children}
    </motion.div>
  );
}
