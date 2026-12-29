import React from 'react';
import { Building2, Store, Landmark, CheckCircle2 } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/common/PageTransition';
import AnimatedCard from '../components/common/AnimatedCard';
import InquiryForm from '../components/common/InquiryForm';
import { BRAND_NAME } from '../config/brand';
import { ROUTES } from '../config/routes';

const PARTNER_TIERS = [
  {
    icon: Building2,
    title: 'Regional Distributors',
    description:
      'Manage bulk digital activation keys, onboard retail shops across districts, and monitor territory-wide device activations.',
    points: ['Master & sub-dealer key pools', 'Branch activity visibility', 'Partner onboarding support'],
  },
  {
    icon: Store,
    title: 'Mobile Retailers',
    description:
      'Simplify customer smartphone enrollment at checkout, automate EMI due alerts, and keep payment ledgers organized.',
    points: ['Quick mobile app provisioning', 'Scheduled payment reminders', 'Verified unlock controls'],
  },
  {
    icon: Landmark,
    title: 'NBFCs & Lending Desks',
    description:
      'Standardize installment policies, grace windows, and operational audit logs across participating retail counters.',
    points: ['Role-based oversight', 'Configurable policy rules', 'Exportable portfolio reports'],
  },
];

export default function BecomePartnerPage() {
  return (
    <PageTransition>
      <SeoHead
        title="Become a Partner"
        description={`Join the ${BRAND_NAME} partner network as a smartphone distributor, mobile retailer, or lending partner.`}
        path={ROUTES.PARTNER}
      />

      <section className="bg-hero-mesh py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-brand-cyan/30 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-cyanDark">
            Partner Onboarding Program
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
            Partner with <span className="text-gradient">{BRAND_NAME}</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-lg">
            Whether you distribute digital keys across a state, operate mobile retail outlets, or
            manage consumer smartphone credit portfolios, our onboarding team will tailor a walkthrough
            for your business model.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PARTNER_TIERS.map((tier, idx) => {
              const Icon = tier.icon;
              return (
                <AnimatedCard key={tier.title} delay={idx * 0.05} className="p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-violetSoft text-brand-violet">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 font-heading text-xl font-bold text-brand-navy">
                    {tier.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    {tier.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {tier.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2 text-xs font-medium text-brand-navy">
                        <CheckCircle2 className="h-4 w-4 text-brand-cyanDark" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-20 pt-8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-brand-border bg-white p-6 shadow-elevated sm:p-10">
            <h2 className="font-heading text-2xl font-bold text-brand-navy sm:text-3xl">
              Partner Onboarding Application
            </h2>
            <p className="mt-2 text-sm text-brand-muted">
              Complete the form below to start partner verification and schedule your platform onboarding session.
            </p>
            <div className="mt-6">
              <InquiryForm
                sourcePage="become-partner"
                submitLabel="Submit Partner Application"
                defaultBusinessType="Smartphone Distributor"
              />
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
