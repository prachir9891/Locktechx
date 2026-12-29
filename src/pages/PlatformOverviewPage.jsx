import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layers, Sliders, KeyRound, MessageSquare, ArrowRight, ShieldCheck } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/common/PageTransition';
import SectionHeading from '../components/common/SectionHeading';
import AnimatedCard from '../components/common/AnimatedCard';
import InquiryBanner from '../components/common/InquiryBanner';
import DeviceVault3D from '../components/three/DeviceVault3D';
import WorkspacePreview from '../components/interactive/WorkspacePreview';
import { BRAND_NAME } from '../config/brand';
import { ROUTES } from '../config/routes';
import { PLATFORM_PILLARS } from '../data/platformData';

const ICONS = {
  Layers,
  Sliders,
  KeyRound,
  MessageSquareCheck: MessageSquare,
};

export default function PlatformOverviewPage() {
  const [vaultLocked, setVaultLocked] = useState(false);

  return (
    <PageTransition>
      <SeoHead
        title="Platform Overview"
        description={`Explore how ${BRAND_NAME} unifies EMI management software, digital activation keys, and mobile device management in a modern workspace.`}
        path={ROUTES.PLATFORM}
      />

      {/* Editorial Hero with Genuine 3D Interactive Vault */}
      <section className="bg-hero-mesh py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-violet/20 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-violet">
              Platform Architecture
            </span>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
              Unified Infrastructure for <span className="text-gradient">Smartphone Financing</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-lg">
              {BRAND_NAME} brings together distributor key allocation, retail device registration,
              EMI payment reminder software, and authorized policy enforcement into a single
              dependable architecture.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={ROUTES.HOW_IT_WORKS}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:shadow-glow"
              >
                See How It Works
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={ROUTES.FEATURES}
                className="inline-flex items-center gap-2 rounded-xl border border-brand-border bg-white px-6 py-3.5 text-sm font-semibold text-brand-navy hover:border-brand-violet/40"
              >
                Explore All Features
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-brand-border bg-white p-5 shadow-elevated">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-border pb-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-brand-navy">
                  <ShieldCheck className="h-4 w-4 text-brand-violet" />
                  Interactive 3D Device Policy Model
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setVaultLocked(false)}
                    className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                      !vaultLocked
                        ? 'bg-brand-cyanSoft text-brand-cyanDark'
                        : 'bg-brand-surface text-brand-muted'
                    }`}
                  >
                    Active Access
                  </button>
                  <button
                    type="button"
                    onClick={() => setVaultLocked(true)}
                    className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                      vaultLocked
                        ? 'bg-brand-violetSoft text-brand-violet'
                        : 'bg-brand-surface text-brand-muted'
                    }`}
                  >
                    Policy Restricted
                  </button>
                </div>
              </div>
              <DeviceVault3D
                accent={vaultLocked ? '#5E2CE8' : '#00C4E2'}
                locked={vaultLocked}
                className="h-72 w-full sm:h-80"
              />
              <p className="mt-2 text-center text-xs text-brand-muted">
                Toggle between Active Access and Policy Restricted states to preview managed device status.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Core Architecture"
            title="Built for Multi-Role Coordination"
            description="Every module works across web dashboards and mobile field operations without duplicating manual entries."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PLATFORM_PILLARS.map((pillar, idx) => {
              const Icon = ICONS[pillar.icon] || Layers;
              return (
                <AnimatedCard key={pillar.title} delay={idx * 0.06} className="p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-violetSoft text-brand-violet">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-bold text-brand-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                    {pillar.description}
                  </p>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Workspace */}
      <section className="border-y border-brand-border bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Live Interface Preview"
            title="Explore Every Operational Module"
            description="Switch across modules below to inspect how devices, payments, keys, and partner permissions work together."
          />
          <div className="mt-12">
            <WorkspacePreview />
          </div>
        </div>
      </section>

      <InquiryBanner />
    </PageTransition>
  );
}
