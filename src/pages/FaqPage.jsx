import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/common/PageTransition';
import InquiryBanner from '../components/common/InquiryBanner';
import { BRAND_NAME } from '../config/brand';
import { ROUTES } from '../config/routes';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../data/faqData';

export default function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  const visibleFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      const queryMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <PageTransition>
      <SeoHead
        title="Frequently Asked Questions"
        description={`Answers to common questions about ${BRAND_NAME} device registration, digital activation keys, installment reminders, partner onboarding, and support.`}
        path={ROUTES.FAQ}
      />

      <section className="bg-hero-mesh py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-violet/20 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-violet">
            <HelpCircle className="h-3.5 w-3.5" />
            Frequently Asked Questions
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
            Answers for <span className="text-gradient">Partners &amp; Operations Teams</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-lg">
            Everything you need to know about enrolling smartphones, managing activation keys,
            configuring payment schedules, and supporting financed customers.
          </p>

          <div className="mx-auto mt-8 max-w-xl">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions (e.g., digital keys, grace period, unlock)..."
                aria-label="Search frequently asked questions"
                className="w-full rounded-2xl border border-brand-border bg-white py-3.5 pl-11 pr-4 text-sm text-brand-navy shadow-sm focus:border-brand-violet focus:outline-none focus:ring-2 focus:ring-brand-violet/15"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  selectedCategory === cat
                    ? 'bg-brand-navy text-white'
                    : 'border border-brand-border bg-white text-brand-muted hover:text-brand-navy'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-10 space-y-3">
            {visibleFaqs.length === 0 ? (
              <div className="rounded-2xl border border-brand-border bg-white p-8 text-center">
                <p className="font-heading text-lg font-bold text-brand-navy">
                  No matching questions found
                </p>
                <p className="mt-1 text-sm text-brand-muted">
                  Try another keyword or reach out directly through our Contact page.
                </p>
              </div>
            ) : (
              visibleFaqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-2xl border border-brand-border bg-white shadow-sm"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-brand-violet">
                          {faq.category}
                        </span>
                        <div className="mt-1 font-heading text-base font-bold text-brand-navy sm:text-lg">
                          {faq.question}
                        </div>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-brand-violet transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24 }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-brand-border bg-brand-surface px-6 py-4 text-sm leading-relaxed text-brand-muted">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      <InquiryBanner />
    </PageTransition>
  );
}
