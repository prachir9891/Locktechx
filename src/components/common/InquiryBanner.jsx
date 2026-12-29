import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { BRAND_NAME } from '../../config/brand';
import { ROUTES } from '../../config/routes';

export default function InquiryBanner({
  heading = 'Build a More Connected Mobile Financing Business',
  description = `Discover how ${BRAND_NAME} can support your retail network, organize installment operations and simplify everyday device financing management.`,
  ctaLabel = 'Schedule Your Demo',
  ctaTo = ROUTES.CONTACT,
  secondaryLabel = 'Become a Partner',
  secondaryTo = ROUTES.PARTNER,
}) {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-brand-navy px-6 py-12 text-white shadow-elevated sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-brand-cyan/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-brand-violet/30 blur-3xl"
          />
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-cyan">
                <Sparkles className="h-3.5 w-3.5" />
                Partner Onboarding &amp; Live Walkthrough
              </span>
              <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                {heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-lg">
                {description}
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                to={ctaTo}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-transform duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-brand-cyan sm:w-auto"
              >
                {ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={secondaryTo}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white/15 sm:w-auto"
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
