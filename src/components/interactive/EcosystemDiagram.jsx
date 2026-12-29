import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Building2,
  Store,
  Landmark,
  Smartphone,
  ArrowRight,
  ArrowLeftRight,
  Check,
} from 'lucide-react';
import { ECOSYSTEM_ROLES } from '../../data/homeData';
import { TRANSITION_EASE } from '../../utils/animations';

const ROLE_ICONS = {
  distributor: Building2,
  retailer: Store,
  lender: Landmark,
  customer: Smartphone,
};

const ACCENT_STYLES = {
  violet: {
    pill: 'bg-brand-violetSoft text-brand-violet border-brand-violet/25',
    iconBg: 'bg-brand-violet text-white',
    glow: 'from-brand-violet/20 via-brand-cyan/10 to-transparent',
  },
  cyan: {
    pill: 'bg-brand-cyanSoft text-brand-cyanDark border-brand-cyan/30',
    iconBg: 'bg-brand-cyan text-white',
    glow: 'from-brand-cyan/20 via-brand-violet/10 to-transparent',
  },
  navy: {
    pill: 'bg-slate-100 text-brand-navy border-brand-navy/20',
    iconBg: 'bg-brand-navy text-white',
    glow: 'from-brand-navy/15 via-brand-cyan/10 to-transparent',
  },
  emerald: {
    pill: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    iconBg: 'bg-emerald-600 text-white',
    glow: 'from-emerald-500/15 via-brand-cyan/10 to-transparent',
  },
};

export default function EcosystemDiagram() {
  const [selectedId, setSelectedId] = useState(ECOSYSTEM_ROLES[0].id);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const prefersReduced = useReducedMotion();

  const activeIndex = Math.max(
    0,
    ECOSYSTEM_ROLES.findIndex((role) => role.id === selectedId)
  );
  const activeRole = ECOSYSTEM_ROLES[activeIndex];
  const ActiveIcon = ROLE_ICONS[activeRole.id];
  const accentStyle = ACCENT_STYLES[activeRole.accent] || ACCENT_STYLES.violet;

  const handleMouseMove = (event) => {
    if (prefersReduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 7).toFixed(2)),
      rotateY: Number((x * 8).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <div className="grid grid-cols-1 items-stretch gap-8 overflow-x-clip lg:grid-cols-12">
      {/* Left: Interactive Sync Stream Selector */}
      <div className="flex flex-col justify-between gap-3 lg:col-span-6">
        {ECOSYSTEM_ROLES.map((role, index) => {
          const Icon = ROLE_ICONS[role.id];
          const isSelected = role.id === selectedId;
          const style = ACCENT_STYLES[role.accent] || ACCENT_STYLES.violet;

          return (
            <button
              key={role.id}
              type="button"
              onClick={() => setSelectedId(role.id)}
              className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition-colors duration-300 sm:p-5 ${
                isSelected
                  ? 'border-brand-violet/40 bg-white shadow-elevated'
                  : 'border-brand-border bg-brand-surface/75 hover:border-brand-violet/25 hover:bg-white'
              }`}
            >
              {isSelected && !prefersReduced && (
                <motion.div
                  layoutId="ecosystem-active-rail"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-y-0 left-0 w-1.5 bg-brand-gradient"
                />
              )}
              {isSelected && prefersReduced && (
                <div className="absolute inset-y-0 left-0 w-1.5 bg-brand-gradient" />
              )}

              <div className="flex items-center justify-between gap-4 pl-2">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
                      isSelected ? style.iconBg : 'bg-white text-brand-navy border border-brand-border'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                        0{index + 1}
                      </span>
                      <span className="font-heading text-base font-bold text-brand-navy sm:text-lg">
                        {role.title}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-brand-muted">{role.tag}</p>
                  </div>
                </div>

                <ArrowRight
                  className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                    isSelected
                      ? 'translate-x-0.5 text-brand-violet'
                      : 'text-slate-400 group-hover:translate-x-0.5 group-hover:text-brand-navy'
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Right: 3D Perspective Depth Card */}
      <div
        className="perspective-1200 relative flex items-center lg:col-span-6"
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
      >
        {/* Layered 3D background card depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 hidden translate-x-2 translate-y-3 rounded-3xl border border-brand-violet/15 bg-brand-violetSoft/50 sm:block"
        />

        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  rotateX: tilt.rotateX,
                  rotateY: tilt.rotateY,
                }
          }
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          className="preserve-3d relative w-full overflow-hidden rounded-3xl border border-brand-border bg-white p-6 shadow-elevated sm:p-8"
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${accentStyle.glow}`}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeRole.id}
              initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -10, scale: 0.985 }}
              transition={{ duration: 0.26, ease: TRANSITION_EASE }}
              className="relative z-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${accentStyle.pill}`}
                >
                  <ActiveIcon className="h-3.5 w-3.5" />
                  {activeRole.title}
                </span>
                <span className="text-xs font-semibold text-brand-muted">
                  Layer 0{activeIndex + 1} of 04
                </span>
              </div>

              <h3 className="mt-4 font-heading text-2xl font-extrabold leading-snug text-brand-navy">
                {activeRole.headline}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                {activeRole.summary}
              </p>

              {/* Directional Handoff Strip */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 rounded-2xl border border-brand-border bg-brand-surface p-3.5 sm:grid-cols-2">
                <div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-muted">
                    <ArrowLeftRight className="h-3 w-3 text-brand-violet" />
                    Syncs From
                  </div>
                  <div className="mt-1 text-xs font-semibold text-brand-navy">
                    {activeRole.upstream}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-muted">
                    <ArrowRight className="h-3 w-3 text-brand-cyanDark" />
                    Delivers To
                  </div>
                  <div className="mt-1 text-xs font-semibold text-brand-navy">
                    {activeRole.downstream}
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                {activeRole.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-brand-navy">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-cyanSoft text-brand-cyanDark">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-brand-border pt-5">
                <Link
                  to={activeRole.ctaTo}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-violet transition-colors hover:text-brand-cyanDark"
                >
                  {activeRole.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
