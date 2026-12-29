import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { WORKFLOW_STAGES } from '../../data/homeData';

export default function WorkflowTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeStage = WORKFLOW_STAGES[activeIndex];
  const progressPercent = ((activeIndex + 1) / WORKFLOW_STAGES.length) * 100;

  return (
    <div className="rounded-3xl border border-brand-border bg-white p-4 shadow-card sm:p-8 lg:p-10">
      {/* Connected Progress Bar */}
      <div className="mb-6 sm:mb-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-brand-muted">
          <span>Stage {activeStage.step} of 05</span>
          <span>{Math.round(progressPercent)}% Workflow Progression</span>
        </div>
        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-brand-surface">
          <motion.div
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="h-full rounded-full bg-brand-gradient"
          />
        </div>
      </div>

      {/* Interactive Steps Selector */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {WORKFLOW_STAGES.map((stage, idx) => {
          const isActive = idx === activeIndex;
          const isCompleted = idx < activeIndex;
          return (
            <button
              key={stage.step}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-300 ${
                isActive
                  ? 'border-brand-violet bg-brand-violetSoft/70 shadow-sm'
                  : isCompleted
                  ? 'border-brand-cyan/40 bg-brand-cyanSoft/40 hover:bg-brand-cyanSoft/70'
                  : 'border-brand-border bg-brand-surface hover:border-brand-violet/30 hover:bg-white'
              }`}
            >
              <span
                className={`inline-flex h-8 w-8 items-center justify-center rounded-xl text-xs font-bold ${
                  isActive
                    ? 'bg-brand-navy text-white'
                    : isCompleted
                    ? 'bg-brand-cyan text-white'
                    : 'bg-white text-brand-navy border border-brand-border'
                }`}
              >
                {stage.step}
              </span>
              <span className="mt-3 font-heading text-sm font-bold text-brand-navy line-clamp-2">
                {stage.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Stage Explanation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStage.step}
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mt-8 grid grid-cols-1 items-center gap-6 rounded-2xl border border-brand-border bg-brand-surface p-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-8">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-violet">
              Stage {activeStage.step}
            </span>
            <h3 className="mt-1 font-heading text-2xl font-bold text-brand-navy">
              {activeStage.title}
            </h3>
            <p className="mt-2.5 text-base leading-relaxed text-brand-muted">
              {activeStage.description}
            </p>
            <p className="mt-2 text-sm text-brand-navy/80">{activeStage.detail}</p>
          </div>
          <div className="flex justify-start lg:col-span-4 lg:justify-end">
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % WORKFLOW_STAGES.length)}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-violet"
            >
              {activeIndex < WORKFLOW_STAGES.length - 1 ? 'Next Stage' : 'Restart Timeline'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
