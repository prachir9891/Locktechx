import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Boxes,
  UserPlus,
  MapPinned,
  WalletCards,
  LineChart,
  Headset,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/common/PageTransition';
import SectionHeading from '../components/common/SectionHeading';
import AnimatedCard from '../components/common/AnimatedCard';
import InquiryBanner from '../components/common/InquiryBanner';
import { BRAND_NAME } from '../config/brand';
import { ROUTES } from '../config/routes';
import { DISTRIBUTOR_CONTENT } from '../data/solutionsData';

const ICONS = {
  Boxes,
  UserPlus,
  MapPinned,
  WalletCards,
  LineChart,
  Headset,
};

const TERRITORIES = [
  {
    id: 'north',
    name: 'Region Zone A (Illustrative)',
    stores: 'Multi-Store Dealer Cluster',
    keyStatus: 'Master Key Pool Active',
    syncState: 'All Branches Synchronized',
  },
  {
    id: 'west',
    name: 'Region Zone B (Illustrative)',
    stores: 'Sub-Distributor Network',
    keyStatus: 'Replenishment Ready',
    syncState: 'Live Activation Ledger',
  },
  {
    id: 'south',
    name: 'Region Zone C (Illustrative)',
    stores: 'Independent Retail Counters',
    keyStatus: 'Threshold Alerts Enabled',
    syncState: 'Daily Summary Active',
  },
];

export default function DistributorSolutionsPage() {
  const [selectedZone, setSelectedZone] = useState(TERRITORIES[0].id);
  const currentZone = TERRITORIES.find((t) => t.id === selectedZone) || TERRITORIES[0];

  return (
    <PageTransition>
      <SeoHead
        title="Distributor Solutions"
        description={`${BRAND_NAME} helps smartphone distributors manage bulk digital key allocation, retailer onboarding, territory reporting, and partner support.`}
        path={ROUTES.DISTRIBUTORS}
      />

      <section className="bg-hero-mesh py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex rounded-full border border-brand-violet/20 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-violet">
              Distributor Solutions
            </span>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
              {DISTRIBUTOR_CONTENT.heading}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-lg">
              {DISTRIBUTOR_CONTENT.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={ROUTES.PARTNER}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white hover:shadow-glow"
              >
                Apply as a Distributor Partner
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={ROUTES.CONTACT}
                className="inline-flex items-center gap-2 rounded-xl border border-brand-border bg-white px-6 py-3.5 text-sm font-semibold text-brand-navy hover:border-brand-violet/40"
              >
                Request Distributor Demo
              </Link>
            </div>
          </div>

          {/* Unique Distributor Dashboard Visualization */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-brand-border bg-white p-6 shadow-elevated">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-border pb-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-violet">
                    Distributor Console • Sample Territory View
                  </div>
                  <h2 className="font-heading text-lg font-bold text-brand-navy">
                    Key Allocation &amp; Network Overview
                  </h2>
                </div>
                <span className="rounded-full bg-brand-cyanSoft px-3 py-1 text-xs font-semibold text-brand-cyanDark">
                  Role: Master Distributor
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {TERRITORIES.map((zone) => (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedZone(zone.id)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                      selectedZone === zone.id
                        ? 'bg-brand-navy text-white'
                        : 'bg-brand-surface text-brand-muted hover:text-brand-navy'
                    }`}
                  >
                    {zone.name.split(' (')[0]}
                  </button>
                ))}
              </div>

              <div className="mt-5 space-y-3 rounded-2xl border border-brand-border bg-brand-surface p-4">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-base font-bold text-brand-navy">
                    {currentZone.name}
                  </span>
                  <span className="text-xs font-semibold text-brand-violet">
                    {currentZone.syncState}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-white p-3.5 border border-brand-border">
                    <div className="text-xs text-brand-muted">Channel Structure</div>
                    <div className="mt-1 text-sm font-semibold text-brand-navy">
                      {currentZone.stores}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white p-3.5 border border-brand-border">
                    <div className="text-xs text-brand-muted">Key Ledger Status</div>
                    <div className="mt-1 text-sm font-semibold text-brand-cyanDark">
                      {currentZone.keyStatus}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-brand-muted">
                  <CheckCircle2 className="h-4 w-4 text-brand-cyanDark" />
                  Bulk key transfers, dealer KYC review, and store support logged cleanly.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Distributor Capabilities"
            title="Built to Remove Channel Complexity"
            description="Manage sub-dealers, monitor activation stock, and support retail counters without disjointed spreadsheets."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DISTRIBUTOR_CONTENT.features.map((feat, idx) => {
              const Icon = ICONS[feat.icon] || Boxes;
              return (
                <AnimatedCard key={feat.title} delay={idx * 0.05} className="p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-violetSoft text-brand-violet">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-brand-navy">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    {feat.description}
                  </p>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Onboarding Timeline */}
      <section className="border-t border-brand-border bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Partner Launch"
            title="Structured Distributor Onboarding Timeline"
            description="Get your territory hierarchy, key balance pool, and initial retail stores operational cleanly."
          />

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {DISTRIBUTOR_CONTENT.timeline.map((item, idx) => (
              <AnimatedCard key={item.phase} delay={idx * 0.06} className="p-6 bg-brand-surface">
                <span className="inline-flex rounded-full bg-brand-navy px-3 py-1 text-xs font-bold text-white">
                  {item.phase}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-brand-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{item.detail}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <InquiryBanner
        heading="Scale Your Smartphone Distribution Territory"
        description={`Connect with the ${BRAND_NAME} onboarding desk for a customized distributor console walkthrough and digital key workflow review.`}
        ctaLabel="Inquire About Distribution"
      />
    </PageTransition>
  );
}
