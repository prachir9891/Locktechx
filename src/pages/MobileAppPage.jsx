import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Smartphone, QrCode, KeyRound, BellRing, PhoneCall, ArrowRight } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/common/PageTransition';
import AnimatedCard from '../components/common/AnimatedCard';
import InquiryBanner from '../components/common/InquiryBanner';
import { BRAND_NAME } from '../config/brand';
import { ROUTES } from '../config/routes';
import { MOBILE_APP_HIGHLIGHTS } from '../data/platformData';

const APP_SCREENS = [
  {
    id: 'enroll',
    label: 'Counter Enrollment',
    title: 'Fast Point-of-Sale Handset Pairing',
    subtitle: 'Register IMEI, customer contact, and installment dates in one guided flow.',
    badge: 'Retailer App Screen',
    items: ['Verify handset IMEI & model', 'Assign 1 digital activation key', 'Confirm customer policy disclosure'],
  },
  {
    id: 'keys',
    label: 'Key Balance',
    title: 'Live Digital Key Inventory',
    subtitle: 'Track available activation keys and request distributor top-ups instantly.',
    badge: 'Partner Stock Screen',
    items: ['Available keys ready for sale', 'Recently consumed device keys', 'One-tap distributor request log'],
  },
  {
    id: 'payments',
    label: 'Payment Verification',
    title: 'Instant Settlement Confirmation',
    subtitle: 'Log paid installments on mobile and trigger automatic access updates.',
    badge: 'EMI Ledger Screen',
    items: ['Search customer by phone or ID', 'Enter payment reference & date', 'Sync unlock action with cloud ledger'],
  },
  {
    id: 'customer',
    label: 'Customer Notice UI',
    title: 'Transparent Customer Notice Screen',
    subtitle: 'Clear due information with emergency calling access preserved at all times.',
    badge: 'Customer Device Screen',
    items: ['Displays exact installment due date', 'Shows verified store support contact', 'Emergency dialer always accessible'],
  },
];

export default function MobileAppPage() {
  const [activeScreen, setActiveScreen] = useState(APP_SCREENS[0].id);
  const current = APP_SCREENS.find((s) => s.id === activeScreen) || APP_SCREENS[0];

  return (
    <PageTransition>
      <SeoHead
        title="Mobile Application"
        description={`Discover the ${BRAND_NAME} mobile EMI locker app built for fast retail counter onboarding, key tracking, and customer payment transparency.`}
        path={ROUTES.MOBILE_APP}
      />

      <section className="bg-hero-mesh py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-violet/20 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-violet">
              <Smartphone className="h-3.5 w-3.5 text-brand-cyanDark" />
              Android Partner &amp; Device App
            </span>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
              Retail-Ready <span className="text-gradient">Mobile EMI Locker App</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-lg">
              Built for busy shop counters and field coordinators. Enroll eligible financed
              smartphones, check digital key stock, verify payments, and keep customer notices clear
              right from your mobile device.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={ROUTES.CONTACT}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white hover:shadow-glow"
              >
                Request App Walkthrough
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={ROUTES.RETAILERS}
                className="inline-flex items-center gap-2 rounded-xl border border-brand-border bg-white px-6 py-3.5 text-sm font-semibold text-brand-navy hover:border-brand-violet/40"
              >
                For Mobile Retailers
              </Link>
            </div>
          </div>

          {/* Interactive Mobile Screen Switcher */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-brand-border bg-white p-6 shadow-elevated">
              <div className="flex flex-wrap gap-2">
                {APP_SCREENS.map((screen) => (
                  <button
                    key={screen.id}
                    type="button"
                    onClick={() => setActiveScreen(screen.id)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                      activeScreen === screen.id
                        ? 'bg-brand-navy text-white'
                        : 'bg-brand-surface text-brand-muted hover:text-brand-navy'
                    }`}
                  >
                    {screen.label}
                  </button>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <div className="mx-auto max-w-[220px] rounded-[2rem] border-[6px] border-brand-navy bg-brand-navy p-2 shadow-card">
                    <div className="rounded-[1.5rem] bg-brand-surface p-4">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-brand-violet">
                        {current.badge}
                      </div>
                      <div className="mt-2 font-heading text-sm font-bold text-brand-navy">
                        {current.title}
                      </div>
                      <div className="mt-3 space-y-2">
                        {current.items.map((item, idx) => (
                          <div
                            key={item}
                            className="rounded-xl border border-brand-border bg-white p-2.5 text-[11px] font-medium text-brand-navy"
                          >
                            <span className="mr-1.5 font-bold text-brand-cyanDark">0{idx + 1}.</span>
                            {item}
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 flex items-center justify-between rounded-xl bg-brand-navy px-3 py-2 text-[10px] text-white">
                        <span className="inline-flex items-center gap-1">
                          <PhoneCall className="h-3 w-3 text-brand-cyan" />
                          Emergency Safe
                        </span>
                        <span>Synced</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 sm:col-span-7">
                  <span className="inline-flex rounded-full bg-brand-cyanSoft px-3 py-1 text-xs font-semibold text-brand-cyanDark">
                    {current.badge}
                  </span>
                  <h2 className="font-heading text-2xl font-bold text-brand-navy">
                    {current.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-brand-muted">{current.subtitle}</p>
                  <div className="rounded-2xl border border-brand-border bg-brand-surface p-4 text-xs text-brand-muted">
                    Illustrative mobile interface preview. Actual partner credentials and APK access
                    are provisioned after partner onboarding verification.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {MOBILE_APP_HIGHLIGHTS.map((item, idx) => {
              const Icon = idx === 0 ? QrCode : idx === 1 ? BellRing : idx === 2 ? KeyRound : Smartphone;
              return (
                <AnimatedCard key={item.title} delay={idx * 0.05} className="p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-violetSoft text-brand-violet">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    {item.description}
                  </p>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      <InquiryBanner />
    </PageTransition>
  );
}
