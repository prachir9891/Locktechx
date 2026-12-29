import React from 'react';
import { Link } from 'react-router-dom';
import {
  Eye,
  MessageSquareText,
  Settings2,
  GitMerge,
  FileCheck2,
  Database,
  ShieldAlert,
  ArrowRight,
} from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/common/PageTransition';
import SectionHeading from '../components/common/SectionHeading';
import AnimatedCard from '../components/common/AnimatedCard';
import InquiryBanner from '../components/common/InquiryBanner';
import SolutionIllustration from '../components/common/SolutionIllustration';
import { BRAND_NAME } from '../config/brand';
import { ROUTES } from '../config/routes';
import { NBFC_CONTENT } from '../data/solutionsData';

const ICONS = {
  Eye,
  MessageSquareText,
  Settings2,
  GitMerge,
  FileCheck2,
  Database,
};

export default function NbfcSolutionsPage() {
  return (
    <PageTransition>
      <SeoHead
        title="Solutions for NBFCs and Lending Partners"
        description={`Connected device intelligence, transparent borrower alerts, and policy-driven controls for NBFCs and lending partners with ${BRAND_NAME}.`}
        path={ROUTES.NBFC}
      />

      <section className="bg-hero-mesh py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex rounded-full border border-brand-navy/20 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-navy">
              NBFC &amp; Lending Operations
            </span>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
              {NBFC_CONTENT.heading}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-lg">
              {NBFC_CONTENT.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={ROUTES.CONTACT}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white hover:shadow-glow"
              >
                Schedule Lending Team Briefing
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={ROUTES.PLATFORM}
                className="inline-flex items-center gap-2 rounded-xl border border-brand-border bg-white px-6 py-3.5 text-sm font-semibold text-brand-navy hover:border-brand-violet/40"
              >
                Explore Platform Architecture
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-brand-border bg-white p-6 shadow-elevated">
              <SolutionIllustration
                variant="navy"
                label="Portfolio governance and lending partner oversight interface"
              />
              <div className="mt-5 rounded-2xl border border-brand-border bg-brand-surface p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-brand-violet">
                  Policy-Aligned Oversight
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                  Configure reminder timings, grace windows, and partner permission scopes to mirror
                  your institution’s credit operations manual.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Lending Infrastructure"
            title="Operational Clarity Across Every Participating Counter"
            description="Structured visibility, borrower communication standards, and full auditability."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {NBFC_CONTENT.pillars.map((pillar, idx) => {
              const Icon = ICONS[pillar.icon] || Eye;
              return (
                <AnimatedCard key={pillar.title} delay={idx * 0.05} className="p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy text-white">
                    <Icon className="h-5 w-5 text-brand-cyan" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-brand-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    {pillar.description}
                  </p>
                </AnimatedCard>
              );
            })}
          </div>

          <div className="mt-12 rounded-2xl border border-amber-200 bg-amber-50/80 p-6">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <h3 className="font-heading text-base font-bold text-amber-950">
                  Responsible Disclosure &amp; Policy Scope
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-amber-900">
                  {NBFC_CONTENT.responsibleNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <InquiryBanner
        heading="Align Your Lending Network on One Platform"
        description={`Speak with our solutions team to review how ${BRAND_NAME} supports lending operations and partner governance.`}
        ctaLabel="Connect with Solutions Team"
      />
    </PageTransition>
  );
}
