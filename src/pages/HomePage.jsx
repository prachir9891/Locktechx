import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Network,
  KeyRound,
  CalendarClock,
  BellRing,
  ShieldCheck,
  BarChart3,
  Building2,
  Store,
  Landmark,
  Check,
  Sparkles,
} from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/common/PageTransition';
import SectionHeading from '../components/common/SectionHeading';
import AnimatedCard from '../components/common/AnimatedCard';
import InquiryBanner from '../components/common/InquiryBanner';
import HeroDeviceDemo from '../components/interactive/HeroDeviceDemo';
import EcosystemDiagram from '../components/interactive/EcosystemDiagram';
import WorkflowTimeline from '../components/interactive/WorkflowTimeline';
import WorkspacePreview from '../components/interactive/WorkspacePreview';
import { BRAND_NAME } from '../config/brand';
import { ROUTES } from '../config/routes';
import { BENTO_CAPABILITIES, SOLUTION_PILLARS, SECURITY_CONTROLS } from '../data/homeData';

const CAPABILITY_ICONS = {
  Network,
  KeyRound,
  CalendarClock,
  BellRing,
  ShieldCheck,
  BarChart3,
};

const ROLE_ICONS = {
  distributors: Building2,
  retailers: Store,
  nbfc: Landmark,
};

export default function HomePage() {
  const heroRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !heroRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, heroRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <PageTransition>
      <SeoHead
        title="Smartphone Financing & EMI Device Management Platform"
        description={`${BRAND_NAME} brings installment management, mobile device management, digital activation keys, and partner coordination into one modern fintech workspace.`}
        path={ROUTES.HOME}
      />

      {/* 1. Editorial Split Hero */}
      <section ref={heroRef} className="relative overflow-hidden bg-hero-mesh pb-14 pt-10 sm:pb-20 sm:pt-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="hero-stagger inline-flex items-center gap-2 rounded-full border border-brand-violet/20 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-violet shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-brand-cyanDark" />
              EMI Management &amp; Digital Device Platform
            </span>

            <h1 className="hero-stagger mt-5 font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-brand-navy sm:text-5xl lg:text-[3.25rem]">
              Turn Smartphone Financing into{' '}
              <span className="text-gradient">Smarter Business Growth</span>
            </h1>

            <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-brand-muted sm:text-lg">
              Bring installment management, connected retail operations and intelligent device
              protection together with {BRAND_NAME}. Simplify everyday financing workflows, stay
              informed about repayments and build a more dependable mobile retail business.
            </p>

            <div className="hero-stagger mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                to={ROUTES.CONTACT}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow sm:w-auto"
              >
                Request a Business Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={ROUTES.PLATFORM}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-brand-border bg-white px-6 py-3.5 text-sm font-semibold text-brand-navy shadow-sm transition-colors duration-300 hover:border-brand-violet/40 hover:text-brand-violet sm:w-auto"
              >
                Discover the Platform
              </Link>
            </div>

            <div className="hero-stagger mt-7 grid grid-cols-1 gap-3 border-t border-brand-border pt-5 sm:grid-cols-3">
              <div>
                <div className="flex items-center gap-1.5 font-heading text-sm font-bold text-brand-navy">
                  <span className="h-2 w-2 rounded-full bg-brand-violet" />
                  Connect
                </div>
                <p className="mt-0.5 text-xs text-brand-muted">Partner &amp; key network</p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 font-heading text-sm font-bold text-brand-navy">
                  <span className="h-2 w-2 rounded-full bg-brand-cyan" />
                  Control
                </div>
                <p className="mt-0.5 text-xs text-brand-muted">Schedule &amp; alert policies</p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 font-heading text-sm font-bold text-brand-navy">
                  <span className="h-2 w-2 rounded-full bg-brand-navy" />
                  Protect
                </div>
                <p className="mt-0.5 text-xs text-brand-muted">Authorized lock &amp; release</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroDeviceDemo />
          </div>
        </div>
      </section>

      {/* 2. Compact Role Solutions Strip */}
      <section className="border-y border-brand-border bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Role Workflows"
            title="Engineered Around Every Financing Team"
            description="Dedicated consoles tailored for distribution territories, retail checkout counters, and lending oversight."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {SOLUTION_PILLARS.map((card, idx) => {
              const Icon = ROLE_ICONS[card.id] || Building2;
              const isCyan = card.accent === 'cyan';
              const isNavy = card.accent === 'navy';
              return (
                <AnimatedCard key={card.id} delay={idx * 0.05} className="flex flex-col p-5">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        isCyan
                          ? 'bg-brand-cyanSoft text-brand-cyanDark'
                          : isNavy
                          ? 'bg-brand-navy text-white'
                          : 'bg-brand-violetSoft text-brand-violet'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-violet">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-lg font-bold leading-snug text-brand-navy">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">{card.summary}</p>

                  <ul className="mt-4 space-y-1.5 border-t border-brand-border pt-3.5">
                    {card.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2 text-xs font-medium text-brand-navy">
                        <Check className="h-3.5 w-3.5 shrink-0 text-brand-cyanDark" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-4">
                    <Link
                      to={card.to}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-violet transition-colors hover:text-brand-cyanDark"
                    >
                      {card.cta}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Interactive Product Workspace */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Interactive Product Tour"
            title="Inspect Every Financing Workflow Live"
            description="Switch across modules to preview how web dashboards and the mobile companion organize devices, installments, key balances, and settlements."
          />
          <div className="mt-10">
            <WorkspacePreview />
          </div>
        </div>
      </section>

      {/* 4. Compact Core Capabilities Grid (Uniform Tight Cards) */}
      <section className="border-y border-brand-border bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Core Infrastructure"
            title="Precision Control for Retail Financing Teams"
            description="Every essential capability—key inventory, schedule tracking, borrower alerts, and audit reporting—structured cleanly in compact modules."
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BENTO_CAPABILITIES.map((item, idx) => {
              const Icon = CAPABILITY_ICONS[item.icon];
              const isCyan = item.accent === 'cyan';
              const isNavy = item.accent === 'navy';
              return (
                <AnimatedCard key={item.id} delay={idx * 0.04} tilt className="group p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
                          isCyan
                            ? 'bg-brand-cyanSoft text-brand-cyanDark'
                            : isNavy
                            ? 'bg-brand-navy text-white'
                            : 'bg-brand-violetSoft text-brand-violet'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="font-heading text-base font-bold text-brand-navy">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                    {item.description}
                  </p>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Synchronized Operations (3D Interactive Role Deck) */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Synchronized Operations"
            title="How Partners, Stores &amp; Buyers Stay Aligned"
            description="Select any role on the rail to inspect upstream inputs, downstream handoffs, and operational responsibilities."
          />
          <div className="mt-10">
            <EcosystemDiagram />
          </div>
        </div>
      </section>

      {/* 6. Five-Stage Execution Sequence */}
      <section className="border-t border-brand-border bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Execution Sequence"
            title="Five Clear Checkpoints from Enrollment to Release"
            description="Follow each operational stage from initial partner configuration and key assignment to verified payment release."
          />
          <div className="mt-10">
            <WorkflowTimeline />
          </div>
        </div>
      </section>

      {/* 7. Compact Governance & Security Control Band */}
      <section className="bg-brand-navy py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-cyan">
              Governance &amp; Trust
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Accountability Built Into Every Device Policy
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Role-scoped permissions, transparent buyer consent, verified settlements, and
              timestamped activity logs keep every action auditable.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SECURITY_CONTROLS.slice(0, 6).map((ctrl) => (
              <div
                key={ctrl.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-brand-cyan/40 hover:bg-white/10"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-base font-bold text-white">{ctrl.title}</h3>
                  <span className="rounded-full bg-brand-cyan/15 px-2.5 py-0.5 text-[10px] font-semibold text-brand-cyan">
                    {ctrl.status}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{ctrl.description}</p>
              </div>
            ))}
          </div>

          {SECURITY_CONTROLS[6] && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-400/25 bg-amber-500/10 px-5 py-3.5 text-xs text-amber-100">
              <div>
                <span className="font-bold uppercase tracking-wider text-amber-300">
                  {SECURITY_CONTROLS[6].status}:{' '}
                </span>
                <span className="font-semibold text-white">{SECURITY_CONTROLS[6].title}</span> —{' '}
                {SECURITY_CONTROLS[6].description}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 8. Final Demo & Partner CTA */}
      <InquiryBanner />
    </PageTransition>
  );
}
