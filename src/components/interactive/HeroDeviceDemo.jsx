import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Play, Pause, ShieldCheck, PhoneCall } from 'lucide-react';
import LockTechXLogo3D from '../three/LockTechXLogo3D';
import { HERO_DEMO_STAGES } from '../../data/homeData';
import { BRAND_NAME } from '../../config/brand';

const STAGE_ACCENTS = {
  upcoming: {
    hex: '#00C4E2',
    pillar: 'Connect',
    pill: 'bg-brand-cyanSoft text-brand-cyanDark border-brand-cyan/30',
  },
  overdue: {
    hex: '#F59E0B',
    pillar: 'Control',
    pill: 'bg-amber-50 text-amber-800 border-amber-300',
  },
  verification: {
    hex: '#5E2CE8',
    pillar: 'Verify',
    pill: 'bg-brand-violetSoft text-brand-violet border-brand-violet/30',
  },
  restored: {
    hex: '#10B981',
    pillar: 'Protect',
    pill: 'bg-emerald-50 text-emerald-700 border-emerald-300',
  },
};

export default function HeroDeviceDemo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isPlaying || prefersReduced) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_DEMO_STAGES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [isPlaying, prefersReduced]);

  const current = HERO_DEMO_STAGES[activeIndex];
  const stageVisual = STAGE_ACCENTS[current.id] || STAGE_ACCENTS.upcoming;

  return (
    <div className="relative mx-auto w-full max-w-lg">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-full bg-brand-gradient-subtle blur-3xl"
      />

      <div className="relative rounded-3xl border border-brand-border bg-white/90 p-4 shadow-elevated backdrop-blur-md sm:p-5">
        {/* Top Control Header */}
        <div className="flex items-center justify-between gap-2 px-1">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
            <span className="h-2 w-2 rounded-full bg-brand-violet" />
            {BRAND_NAME} 3D Core • {stageVisual.pillar} Mode
          </span>
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border bg-white px-2.5 py-1 text-xs font-semibold text-brand-navy transition-colors hover:border-brand-violet/40 hover:text-brand-violet"
            aria-label={isPlaying ? 'Pause 3D emblem animation' : 'Play 3D emblem animation'}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isPlaying ? 'Pause' : 'Play'}
          </button>
        </div>

        {/* Interactive 3D LockTechX Logo Animation */}
        <div className="relative mt-2">
          <LockTechXLogo3D
            accent={stageVisual.hex}
            locked={current.deviceLocked}
            animated={isPlaying}
            className="h-[240px] w-full sm:h-[325px]"
          />

          <div className="pointer-events-none absolute left-2 top-4 hidden rounded-xl border border-brand-border bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur sm:flex sm:items-center sm:gap-2">
            <ShieldCheck className="h-4 w-4 text-brand-violet" />
            <span className="text-[11px] font-semibold text-brand-navy">
              {current.installmentProgress}
            </span>
          </div>

          <div className="pointer-events-none absolute bottom-4 right-2 hidden rounded-xl border border-brand-border bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur sm:flex sm:items-center sm:gap-2">
            <PhoneCall className="h-3.5 w-3.5 text-brand-cyanDark" />
            <span className="text-[11px] font-semibold text-brand-navy">Emergency Call Ready</span>
          </div>
        </div>

        {/* Mobile Telemetry Summary Strip (visible on < sm screens) */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 sm:hidden">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border bg-brand-surface px-2.5 py-1 text-[11px] font-semibold text-brand-navy">
            <ShieldCheck className="h-3.5 w-3.5 text-brand-violet" />
            {current.installmentProgress}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border bg-brand-surface px-2.5 py-1 text-[11px] font-semibold text-brand-navy">
            <PhoneCall className="h-3.5 w-3.5 text-brand-cyanDark" />
            Emergency Ready
          </span>
        </div>

        {/* Compact Stage Selector Pills */}
        <div
          className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4"
          role="tablist"
          aria-label="3D LockTechX workflow states"
        >
          {HERO_DEMO_STAGES.map((stage, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveIndex(idx);
                  setIsPlaying(false);
                }}
                className={`rounded-xl px-2.5 py-2 text-center text-[11px] font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-brand-navy text-white shadow-sm'
                    : 'bg-brand-surface text-brand-muted hover:text-brand-navy'
                }`}
              >
                {stage.label}
              </button>
            );
          })}
        </div>

        {/* Single Concise Status Caption */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={prefersReduced ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-brand-border bg-brand-surface px-4 py-2.5"
          >
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${stageVisual.pill}`}
            >
              {current.actionLabel}
            </span>
            <span className="text-xs text-brand-muted">
              Drag to orbit 3D emblem • Sample demo
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
