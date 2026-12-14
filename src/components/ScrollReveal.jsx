// src/components/ScrollReveal.jsx
import { motion } from 'framer-motion';

export default function ScrollReveal({ 
  children, 
  className = '',
  delay = 0,
  direction = 'up', // up, down, left, right
}) {
  const directionVariants = {
    up: { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } },
    down: { initial: { opacity: 0, y: -20 }, animate: { opacity: 1, y: 0 } },
    left: { initial: { opacity: 0, x: 24 }, animate: { opacity: 1, x: 0 } },
    right: { initial: { opacity: 0, x: -24 }, animate: { opacity: 1, x: 0 } },
  };

  const { initial, animate } = directionVariants[direction];

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, amount: 'some' }}
      transition={{ 
        duration: 0.45, 
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      {children}
    </motion.div>
  );
}
