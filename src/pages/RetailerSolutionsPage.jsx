import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Smartphone, ArrowRight, CheckCircle2 } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/common/PageTransition';
import SectionHeading from '../components/common/SectionHeading';
import AnimatedCard from '../components/common/AnimatedCard';
import InquiryBanner from '../components/common/InquiryBanner';
import SolutionIllustration from '../components/common/SolutionIllustration';
import { BRAND_NAME } from '../config/brand';
import { ROUTES } from '../config/routes';
import { RETAILER_CONTENT } from '../data/solutionsData';

export default function RetailerSolutionsPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <PageTransition>
      <SeoHead
        title="Retailer Solutions"
        description={`Simplify customer enrollment, installment calendars, digital keys, and automated EMI reminders for your mobile retail shop with ${BRAND_NAME}.`}
        path={ROUTES.RETAILERS}
      />

      <section className="bg-hero-mesh py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex rounded-full border border-brand-cyan/30 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-cyanDark">
              Retailer Solutions
            </span>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
              {RETAILER_CONTENT.heading}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-lg">
              {RETAILER_CONTENT.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={ROUTES.CONTACT}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white hover:shadow-glow"
              >
                Request Retailer Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={ROUTES.MOBILE_APP}
                className="inline-flex items-center gap-2 rounded-xl border border-brand-border bg-white px-6 py-3.5 text-sm font-semibold text-brand-navy hover:border-brand-violet/40"
              >
                Preview Retail App
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-brand-border bg-white p-6 shadow-elevated">
              <SolutionIllustration
                variant="cyan"
                label="Original mobile retailer counter enrollment workflow illustration"
              />
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-brand-border bg-brand-surface p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-violet">
                    <Smartphone className="h-4 w-4" />
                    Counter Checkout
                  </div>
                  <p className="mt-1.5 text-xs text-brand-muted">
                    Guided IMEI registration and transparent EMI calendar creation in minutes.
                  </p>
                </div>
                <div className="rounded-2xl border border-brand-border bg-brand-surface p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-cyanDark">
                    <CheckCircle2 className="h-4 w-4" />
                    Automated Follow-Up
                  </div>
                  <p className="mt-1.5 text-xs text-brand-muted">
                    Scheduled payment reminders keep customers informed ahead of every due date.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expandable Feature Cards */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Retail Capabilities"
            title="Expand Each Capability to See Store-Level Benefits"
            description="Designed for single-outlet mobile shops and multi-branch smartphone retailers."
          />

          <div className="mt-10 space-y-3">
            {RETAILER_CONTENT.expandableFeatures.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.title}
                  className="overflow-hidden rounded-2xl border border-brand-border bg-white shadow-sm"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <div>
                      <h3 className="font-heading text-lg font-bold text-brand-navy">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-brand-muted">{item.summary}</p>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-brand-violet transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-brand-border bg-brand-surface px-6 py-4 text-sm leading-relaxed text-brand-navy">
                          {item.details}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Retailer Onboarding Steps */}
      <section className="border-t border-brand-border bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Getting Started"
            title="Three Simple Steps to Start Enrolling Devices"
            description="Move away from paper EMI notebooks with quick store onboarding."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {RETAILER_CONTENT.onboardingSteps.map((s, idx) => (
              <AnimatedCard key={s.step} delay={idx * 0.06} className="p-6 bg-brand-surface">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient font-heading text-sm font-extrabold text-white">
                  {s.step}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-brand-navy">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{s.text}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <InquiryBanner
        heading="Upgrade Your Retail Counter EMI Workflow"
        description={`See how ${BRAND_NAME} helps mobile retailers organize customer installments and reduce overdue friction.`}
        ctaLabel="Schedule a Store Demo"
      />
    </PageTransition>
  );
}
