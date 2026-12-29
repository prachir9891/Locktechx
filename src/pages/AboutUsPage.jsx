import React from 'react';
import { ShieldCheck, Compass, Target, Cpu, Users, TrendingUp } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/common/PageTransition';
import SectionHeading from '../components/common/SectionHeading';
import AnimatedCard from '../components/common/AnimatedCard';
import InquiryBanner from '../components/common/InquiryBanner';
import { BRAND_NAME } from '../config/brand';
import { ROUTES } from '../config/routes';

const ABOUT_BLOCKS = [
  {
    icon: Target,
    title: 'Our Mission',
    body: `To give smartphone distributors, retail merchants, and lending partners organized, transparent software that simplifies everyday EMI operations while respecting financed buyers.`,
  },
  {
    icon: Compass,
    title: 'Our Vision',
    body: `A mobile retail ecosystem where structured installment management helps businesses grow responsibly and customers enjoy clear, predictable paths to device ownership.`,
  },
  {
    icon: ShieldCheck,
    title: 'Core Business Values',
    body: 'Transparency at handover, role-based accountability across every action, disciplined engineering, and straightforward B2B support without exaggerated promises.',
  },
  {
    icon: Cpu,
    title: 'Product Philosophy',
    body: 'Software should reduce manual friction—not introduce complexity. Every screen is built for quick adoption at busy retail counters and clarity in regional offices.',
  },
  {
    icon: Users,
    title: 'Customer Commitment',
    body: 'Timely notifications always precede policy restrictions, emergency calling stays preserved on enrolled devices, and verified settlements restore full access cleanly.',
  },
  {
    icon: TrendingUp,
    title: 'Technology & Future Strategy',
    body: `${BRAND_NAME} is engineered on modular web and mobile services with audit logging and configurable policies, preparing cleanly for deeper partner integrations as networks scale.`,
  },
];

export default function AboutUsPage() {
  return (
    <PageTransition>
      <SeoHead
        title="About Us"
        description={`Learn about ${BRAND_NAME}'s mission, vision, product philosophy, and commitment to responsible smartphone financing technology.`}
        path={ROUTES.ABOUT}
      />

      <section className="bg-hero-mesh py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-brand-violet/20 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-violet">
            About {BRAND_NAME}
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
            Building Technology for a <span className="text-gradient">Better Financing Experience</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-lg">
            {BRAND_NAME} builds digital device management and EMI workflow infrastructure designed
            specifically for smartphone retailers, regional distributors, and consumer credit
            programs. We focus on clarity, operational reliability, and fair customer treatment.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-brand-border bg-white p-8 shadow-card sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-violet">
                  Company Introduction
                </span>
                <h2 className="mt-2 font-heading text-2xl font-bold text-brand-navy sm:text-3xl">
                  Designed Around Real Retail &amp; Lending Workflows
                </h2>
              </div>
              <div className="space-y-4 text-sm leading-relaxed text-brand-muted sm:text-base lg:col-span-7">
                <p>
                  Smartphone financing depends on close coordination between three distinct teams:
                  the store counter enrolling the customer, the distributor managing activation keys,
                  and the finance desk monitoring repayment calendars. When those teams rely on
                  disconnected tools, errors and delays multiply.
                </p>
                <p>
                  {BRAND_NAME} brings those operational layers together inside a single cloud-synced
                  workspace and mobile companion—helping businesses standardize enrollment, automate
                  installment reminders, and govern authorized device policies responsibly.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ABOUT_BLOCKS.map((block, idx) => {
              const Icon = block.icon;
              return (
                <AnimatedCard key={block.title} delay={idx * 0.05} className="p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-violetSoft text-brand-violet">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold text-brand-navy">
                    {block.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">{block.body}</p>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-brand-border bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Leadership & Company Details"
            title="Verified Corporate Information"
            description="Authentic leadership profiles, corporate registration numbers, and office addresses are published only upon verified organizational documentation."
          />
        </div>
      </section>

      <InquiryBanner />
    </PageTransition>
  );
}
