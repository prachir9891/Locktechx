import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/common/PageTransition';
import SectionHeading from '../components/common/SectionHeading';
import AnimatedCard from '../components/common/AnimatedCard';
import InquiryBanner from '../components/common/InquiryBanner';
import WorkflowTimeline from '../components/interactive/WorkflowTimeline';
import { BRAND_NAME } from '../config/brand';
import { ROUTES } from '../config/routes';
import { WORKFLOW_STAGES } from '../data/homeData';

export default function HowItWorksPage() {
  return (
    <PageTransition>
      <SeoHead
        title="How It Works"
        description={`Understand the five-stage ${BRAND_NAME} workflow from partner configuration and digital activation keys to payment verification and device release.`}
        path={ROUTES.HOW_IT_WORKS}
      />

      <section className="bg-hero-mesh py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-brand-violet/20 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-violet">
            Step-by-Step Workflow
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
            From the First Sale to the <span className="text-gradient">Final Installment</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-lg">
            See how {BRAND_NAME} aligns distributors, retailers, finance partners, and buyers around
            one structured lifecycle—keeping customer terms transparent at every milestone.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              to={ROUTES.CONTACT}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white hover:shadow-glow"
            >
              Book a Guided Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <WorkflowTimeline />
        </div>
      </section>

      <section className="border-t border-brand-border bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Operational Breakdown"
            title="What Happens at Each Stage"
            description="Every milestone leaves a clear audit trail for store managers, distributors, and lending teams."
          />

          <div className="mt-12 space-y-5">
            {WORKFLOW_STAGES.map((stage, idx) => (
              <AnimatedCard key={stage.step} delay={idx * 0.05} className="p-6 sm:p-8">
                <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                  <div className="md:col-span-2">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-navy font-heading text-lg font-extrabold text-white">
                      {stage.step}
                    </span>
                  </div>
                  <div className="md:col-span-5">
                    <h3 className="font-heading text-xl font-bold text-brand-navy">{stage.title}</h3>
                    <p className="mt-1.5 text-sm text-brand-muted">{stage.description}</p>
                  </div>
                  <div className="md:col-span-5">
                    <div className="flex items-start gap-2.5 rounded-2xl border border-brand-border bg-brand-surface p-4 text-sm text-brand-navy">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyanDark" />
                      <span>{stage.detail}</span>
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <InquiryBanner />
    </PageTransition>
  );
}
