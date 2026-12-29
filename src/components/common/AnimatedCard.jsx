import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TRANSITION_EASE } from '../../utils/animations';

export default function AnimatedCard({ children, className = '', delay = 0, tilt = false }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.36, delay, ease: TRANSITION_EASE }}
      whileHover={prefersReduced ? undefined : { y: -4, transition: { duration: 0.28, ease: TRANSITION_EASE } }}
      className={`rounded-2xl border border-brand-border bg-white shadow-card transition-shadow duration-300 hover:shadow-elevated ${
        tilt ? 'tilt-card' : ''
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
