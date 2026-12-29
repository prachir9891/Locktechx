import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { fadeUpVariant, viewportConfig } from '../../utils/animations';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className = '',
}) {
  const prefersReduced = useReducedMotion();
  const alignment = align === 'left' ? 'text-left max-w-2xl' : 'text-center max-w-3xl mx-auto';

  return (
    <motion.div
      initial={prefersReduced ? false : 'hidden'}
      whileInView="visible"
      viewport={viewportConfig}
      variants={fadeUpVariant}
      className={`${alignment} ${className}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-violet/20 bg-brand-violetSoft/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-violet">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl lg:text-[2.6rem] lg:leading-[1.14]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-brand-muted sm:text-lg">{description}</p>
      )}
    </motion.div>
  );
}
