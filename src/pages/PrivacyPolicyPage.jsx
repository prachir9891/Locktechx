import React from 'react';
import { AlertTriangle } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/common/PageTransition';
import { BRAND_NAME } from '../config/brand';
import { ROUTES } from '../config/routes';
import { PRIVACY_SECTIONS } from '../data/legalData';

export default function PrivacyPolicyPage() {
  return (
    <PageTransition>
      <SeoHead
        title="Privacy Policy"
        description={`Privacy practices, device management data handling, and customer transparency policies for ${BRAND_NAME}.`}
        path={ROUTES.PRIVACY}
      />

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-brand-violet/20 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-violet">
            Legal &amp; Data Practices
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-brand-navy sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-brand-muted">
            Effective Status: Pre-Publication Draft — reflects {BRAND_NAME}’s intended product data
            handling and requires legal counsel verification prior to commercial launch.
          </p>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <span>
              <strong>Pre-Launch Legal Review Required:</strong> Corporate entity name, statutory
              retention timelines, and Grievance/Data Protection Officer contact particulars must be
              verified by legal counsel before publishing live.
            </span>
          </div>

          <div className="mt-8 space-y-6 rounded-3xl border border-brand-border bg-white p-6 shadow-card sm:p-10">
            {PRIVACY_SECTIONS.map((sec) => (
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
