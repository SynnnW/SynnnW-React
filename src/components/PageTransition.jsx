// src/components/PageTransition.jsx — transisi masuk halaman ringan tanpa transform (aman untuk sticky/fixed)
import { motion } from 'framer-motion';
import { EASE_OUT, usePrefersReducedMotion } from '../lib/motion';

export default function PageTransition({ children }) {
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    return <div style={{ width: '100%' }}>{children}</div>;
  }

  return (
    <motion.div
      style={{ width: '100%' }}
      initial={{ opacity: 0.01 }}
      animate={{
        opacity: 1,
        transition: { duration: 0.18, ease: EASE_OUT },
      }}
    >
      {children}
    </motion.div>
  );
}
