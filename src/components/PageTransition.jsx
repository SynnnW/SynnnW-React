// src/components/PageTransition.jsx — animasi perpindahan halaman yang halus dan cepat tanpa tirai loading
import { motion } from 'framer-motion';
import { EASE_IN_OUT, EASE_OUT, prefersReduced } from '../lib/motion';

export default function PageTransition({ children }) {
  const reduced = prefersReduced();
  if (reduced) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        style={{ width: '100%' }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      style={{ width: '100%' }}
      initial={{ opacity: 0, y: 12 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: { duration: 0.24, ease: EASE_OUT },
      }}
      exit={{
        opacity: 0,
        y: -8,
        transition: { duration: 0.14, ease: EASE_IN_OUT },
      }}
      onAnimationStart={() => {
        window.__lenis?.scrollTo(0, { immediate: true });
      }}
    >
      {children}
    </motion.div>
  );
}
