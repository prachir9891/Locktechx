import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowRight, Compass } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/common/PageTransition';
import { ROUTES } from '../config/routes';

export default function NotFoundPage() {
  return (
    <PageTransition>
      <SeoHead
        title="Page Not Found"
        description="The requested page could not be located. Return to the homepage or explore platform resources."
      />

      <section className="bg-hero-mesh py-24 sm:py-32">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-elevated">
            <Compass className="h-8 w-8" />
          </div>
          <p className="mt-6 text-xs font-bold uppercase tracking-widest text-brand-violet">
            Error 404
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
            We Couldn’t Find That Page
          </h1>
          <p className="mt-4 text-base leading-relaxed text-brand-muted">
            The link you followed may be outdated or mistyped. You can head back to the homepage,
            browse our platform capabilities, or reach out to our team directly.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to={ROUTES.HOME}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white hover:shadow-glow"
            >
              <Home className="h-4 w-4" />
              Return to Homepage
            </Link>
            <Link
              to={ROUTES.PLATFORM}
              className="inline-flex items-center gap-2 rounded-xl border border-brand-border bg-white px-6 py-3.5 text-sm font-semibold text-brand-navy hover:border-brand-violet/40"
            >
              Explore Platform
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
