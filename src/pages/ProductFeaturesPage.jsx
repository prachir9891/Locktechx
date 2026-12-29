import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/common/PageTransition';
import SectionHeading from '../components/common/SectionHeading';
import AnimatedCard from '../components/common/AnimatedCard';
import InquiryBanner from '../components/common/InquiryBanner';
import { BRAND_NAME } from '../config/brand';
import { ROUTES } from '../config/routes';
import { FEATURE_GROUPS } from '../data/platformData';

export default function ProductFeaturesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...FEATURE_GROUPS.map((g) => g.category)];

  const visibleGroups =
    selectedCategory === 'All'
      ? FEATURE_GROUPS
      : FEATURE_GROUPS.filter((g) => g.category === selectedCategory);

  return (
    <PageTransition>
      <SeoHead
        title="Product Features"
        description={`Detailed capabilities of ${BRAND_NAME}: smartphone enrollment, digital key balances, automated EMI reminders, and authorized device control.`}
        path={ROUTES.FEATURES}
      />

      <section className="bg-hero-mesh py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-brand-cyan/30 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-cyanDark">
            Feature Matrix
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
            Every Tool Needed for <span className="text-gradient">Modern EMI Operations</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-lg">
            Explore how our EMI locker app, payment reminder engine, and partner management modules
            reduce manual work across retail counters and distributor teams.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  selectedCategory === cat
                    ? 'bg-brand-navy text-white shadow-sm'
                    : 'border border-brand-border bg-white text-brand-muted hover:text-brand-navy'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          {visibleGroups.map((group) => (
            <div key={group.category}>
              <SectionHeading align="left" title={group.category} />
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                {group.items.map((item, idx) => (
                  <AnimatedCard key={item.title} delay={idx * 0.05} className="p-6">
                    <CheckCircle2 className="h-6 w-6 text-brand-violet" />
                    <h3 className="mt-4 font-heading text-lg font-bold text-brand-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                      {item.detail}
                    </p>
                  </AnimatedCard>
                ))}
              </div>
            </div>
          ))}

          <div className="rounded-3xl border border-brand-border bg-white p-8 text-center shadow-card">
            <h2 className="font-heading text-2xl font-bold text-brand-navy">
              Need a Custom Walkthrough of Specific Modules?
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-brand-muted">
              Our onboarding team can demonstrate how {BRAND_NAME} maps to your store count, key
              volume, and financing policies.
            </p>
            <div className="mt-6 flex justify-center gap-4">
              <Link
                to={ROUTES.CONTACT}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-6 py-3 text-sm font-semibold text-white hover:shadow-glow"
              >
                Request Feature Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={ROUTES.MOBILE_APP}
                className="inline-flex items-center gap-2 rounded-xl border border-brand-border bg-brand-surface px-6 py-3 text-sm font-semibold text-brand-navy hover:border-brand-violet/40"
              >
                View Mobile App
              </Link>
            </div>
          </div>
        </div>
      </section>

      <InquiryBanner />
    </PageTransition>
  );
}
