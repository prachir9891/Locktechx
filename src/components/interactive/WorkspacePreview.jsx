import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Monitor, Smartphone, CheckCircle2 } from 'lucide-react';
import { WORKSPACE_TABS } from '../../data/homeData';
import { BRAND_NAME } from '../../config/brand';

export default function WorkspacePreview() {
  const [activeTabId, setActiveTabId] = useState(WORKSPACE_TABS[0].id);
  const prefersReduced = useReducedMotion();

  const currentTab = WORKSPACE_TABS.find((t) => t.id === activeTabId) || WORKSPACE_TABS[0];

  return (
    <div className="space-y-6">
      {/* Scrollable Tab Pills on Mobile, Wrapped Grid on Larger Viewports */}
      <div
        className="flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:items-center sm:justify-center sm:overflow-visible sm:pb-0"
        role="tablist"
        aria-label="Workspace interface modules"
      >
        {WORKSPACE_TABS.map((tab) => {
          const isActive = tab.id === activeTabId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTabId(tab.id)}
              className={`shrink-0 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                isActive
                  ? 'bg-brand-navy text-white shadow-sm'
                  : 'border border-brand-border bg-white text-brand-muted hover:border-brand-violet/40 hover:text-brand-navy'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Synchronized Web Console + Mobile App Preview */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentTab.id}
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {/* Desktop Web Dashboard Preview */}
          <div className="rounded-3xl border border-brand-border bg-white p-6 shadow-elevated lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-border pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-violetSoft text-brand-violet">
                  <Monitor className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                    {BRAND_NAME} Web Console • Illustrative Preview
                  </div>
                  <h3 className="font-heading text-lg font-bold text-brand-navy">
                    {currentTab.title}
                  </h3>
                </div>
              </div>
              <span className="rounded-full bg-brand-cyanSoft px-3 py-1 text-xs font-semibold text-brand-cyanDark">
                {currentTab.label}
              </span>
            </div>

            <p className="mt-4 text-sm text-brand-muted">{currentTab.subtitle}</p>

            {/* Metric Cards */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {currentTab.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-brand-border bg-brand-surface p-3.5"
                >
                  <div className="text-xs font-medium text-brand-muted">{metric.label}</div>
                  <div className="mt-1 font-heading text-sm font-bold text-brand-navy">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Table Rows */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-brand-border">
              <div className="divide-y divide-brand-border bg-white">
                {currentTab.rows.map((row) => (
                  <div
                    key={row.col1}
                    className="flex flex-col justify-between gap-2 px-4 py-3.5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="text-sm font-semibold text-brand-navy">{row.col1}</div>
                      <div className="text-xs text-brand-muted">{row.col2}</div>
                    </div>
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-surface px-3 py-1 text-xs font-semibold text-brand-violet">
                      <CheckCircle2 className="h-3.5 w-3.5 text-brand-cyanDark" />
                      {row.col3}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile App Companion Preview */}
          <div className="rounded-3xl border border-brand-border bg-brand-navy p-6 text-white shadow-elevated lg:col-span-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Smartphone className="h-4 w-4 text-brand-cyan" />
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Mobile Companion
                </span>
              </div>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-brand-cyan">
                Android Partner UI
              </span>
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-xs text-slate-300">Active Workspace Module</div>
              <div className="mt-1 font-heading text-lg font-bold text-white">
                {currentTab.label}
              </div>

              <div className="mt-4 space-y-2.5">
                {currentTab.rows.map((row) => (
                  <div
                    key={row.col1}
                    className="rounded-xl border border-white/10 bg-white/5 p-3 text-xs"
                  >
                    <div className="font-semibold text-white">{row.col1}</div>
                    <div className="mt-0.5 text-slate-300">{row.col3}</div>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              Changes verified in the field mobile app reflect cleanly across your central web dashboard.
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
