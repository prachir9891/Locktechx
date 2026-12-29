import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TRANSITION_EASE } from '../../utils/animations';

export default function PageTransition({ children }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: TRANSITION_EASE }}
    >
      {children}
    </motion.div>
  );
}
