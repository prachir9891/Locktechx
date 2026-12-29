import React from 'react';
import { Mail, Phone, Clock, ShieldCheck, Info } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/common/PageTransition';
import InquiryForm from '../components/common/InquiryForm';
import { BRAND_NAME, CONTACT_CONFIG } from '../config/brand';
import { ROUTES } from '../config/routes';

export default function ContactPage() {
  return (
    <PageTransition>
      <SeoHead
        title="Contact Us"
        description={`Request a live demonstration or submit a business inquiry to the ${BRAND_NAME} partner onboarding team.`}
        path={ROUTES.CONTACT}
      />

      <section className="bg-hero-mesh py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-brand-violet/20 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-violet">
            Contact &amp; Product Demo
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
            Let’s Discuss Your <span className="text-gradient">Financing Operations</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-lg">
            Schedule a product demonstration, inquire about digital activation keys, or discuss
            onboarding for your retail counters, distribution territory, or lending program.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Information Column */}
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-brand-border bg-white p-6 shadow-card">
              <h2 className="font-heading text-xl font-bold text-brand-navy">
                Direct Communication Channels
              </h2>
              <p className="mt-2 text-sm text-brand-muted">
                Reach our onboarding and support desks using the configured channels below.
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-cyanSoft text-brand-cyanDark">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                      Contact Number
                    </div>
                    <a
                      href={`tel:${CONTACT_CONFIG.phoneNumber}`}
                      className="font-semibold text-brand-navy hover:text-brand-violet"
                    >
                      {CONTACT_CONFIG.phoneNumber}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-violetSoft text-brand-violet">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                      Partner &amp; Demo Inquiries
                    </div>
                    <div className="break-all font-semibold text-brand-navy sm:break-normal">
                      {CONTACT_CONFIG.salesEmail}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-cyanSoft text-brand-cyanDark">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                      Technical Support Desk
                    </div>
                    <div className="break-all font-semibold text-brand-navy sm:break-normal">
                      {CONTACT_CONFIG.supportEmail}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-surface text-brand-navy">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                      Business Hours
                    </div>
                    <div className="font-medium text-brand-navy">
                      {CONTACT_CONFIG.businessHours}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-brand-border bg-brand-surface p-4 text-xs leading-relaxed text-brand-muted">
                <div className="flex items-center gap-1.5 font-semibold text-brand-navy">
                  <Info className="h-3.5 w-3.5 text-brand-violet" />
                  Verification Note
                </div>
                <p className="mt-1">{CONTACT_CONFIG.officeNote}</p>
              </div>
            </div>

            <div className="rounded-3xl bg-brand-navy p-6 text-white shadow-card">
              <ShieldCheck className="h-6 w-6 text-brand-cyan" />
              <h3 className="mt-3 font-heading text-lg font-bold">
                What Happens After You Submit?
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300">
                <li>1. Our onboarding specialist reviews your business category and volume.</li>
                <li>2. We arrange a live console walkthrough tailored to your workflow.</li>
                <li>3. Authorized partners receive structured onboarding documentation.</li>
              </ul>
            </div>
          </div>

          {/* Business Inquiry Form */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl border border-brand-border bg-white p-6 shadow-elevated sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-brand-navy">
                Request a Demo or Business Inquiry
              </h2>
              <p className="mt-1.5 text-sm text-brand-muted">
                All fields marked with * are required so we can route your inquiry accurately.
              </p>
              <div className="mt-6">
                <InquiryForm sourcePage="contact" submitLabel="Request Business Demo" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
