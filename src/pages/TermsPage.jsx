import React from 'react';
import { AlertTriangle } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/common/PageTransition';
import { BRAND_NAME } from '../config/brand';
import { ROUTES } from '../config/routes';
import { TERMS_SECTIONS } from '../data/legalData';

export default function TermsPage() {
  return (
    <PageTransition>
      <SeoHead
        title="Terms and Conditions"
        description={`Platform usage rules, partner obligations, customer consent standards, and device management terms for ${BRAND_NAME}.`}
        path={ROUTES.TERMS}
      />

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-brand-violet/20 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-violet">
            Platform Terms
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-brand-navy sm:text-4xl">
            Terms and Conditions
          </h1>
          <p className="mt-3 text-sm text-brand-muted">
            Effective Status: Pre-Publication Draft — outlines authorized B2B operation of{' '}
            {BRAND_NAME}’s EMI management and device policy platform.
          </p>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <span>
              <strong>Pre-Launch Legal Review Required:</strong> Finalize registered business name,
              jurisdiction, commercial SLA appendices, and dispute resolution terms with legal
              counsel before going live.
            </span>
          </div>

          <div className="mt-8 space-y-6 rounded-3xl border border-brand-border bg-white p-6 shadow-card sm:p-10">
            {TERMS_SECTIONS.map((sec) => (
              <section key={sec.title}>
                <h2 className="font-heading text-xl font-bold text-brand-navy">{sec.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-muted sm:text-base">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
