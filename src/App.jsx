import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import MainLayout from './components/layout/MainLayout';
import { ROUTES } from './config/routes';

const HomePage = lazy(() => import('./pages/HomePage'));
const PlatformOverviewPage = lazy(() => import('./pages/PlatformOverviewPage'));
const HowItWorksPage = lazy(() => import('./pages/HowItWorksPage'));
const DistributorSolutionsPage = lazy(() => import('./pages/DistributorSolutionsPage'));
const RetailerSolutionsPage = lazy(() => import('./pages/RetailerSolutionsPage'));
const NbfcSolutionsPage = lazy(() => import('./pages/NbfcSolutionsPage'));
const ProductFeaturesPage = lazy(() => import('./pages/ProductFeaturesPage'));
const MobileAppPage = lazy(() => import('./pages/MobileAppPage'));
const AboutUsPage = lazy(() => import('./pages/AboutUsPage'));
const BlogsPage = lazy(() => import('./pages/BlogsPage'));
const BlogDetailPage = lazy(() => import('./pages/BlogDetailPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const BecomePartnerPage = lazy(() => import('./pages/BecomePartnerPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function RouteLoader() {
  return (
    <div className="flex min-h-[55vh] items-center justify-center px-4">
      <div className="flex items-center gap-3 rounded-2xl border border-brand-border bg-white px-5 py-3 shadow-sm">
        <span className="h-3 w-3 animate-pulse rounded-full bg-brand-cyan" />
        <span className="text-sm font-medium text-brand-navy">Loading page...</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <MainLayout>
          <Suspense fallback={<RouteLoader />}>
            <Routes>
              <Route path={ROUTES.HOME} element={<HomePage />} />
              <Route path={ROUTES.PLATFORM} element={<PlatformOverviewPage />} />
              <Route path={ROUTES.HOW_IT_WORKS} element={<HowItWorksPage />} />
              <Route path={ROUTES.DISTRIBUTORS} element={<DistributorSolutionsPage />} />
              <Route path={ROUTES.RETAILERS} element={<RetailerSolutionsPage />} />
              <Route path={ROUTES.NBFC} element={<NbfcSolutionsPage />} />
              <Route path={ROUTES.FEATURES} element={<ProductFeaturesPage />} />
              <Route path={ROUTES.MOBILE_APP} element={<MobileAppPage />} />
              <Route path={ROUTES.ABOUT} element={<AboutUsPage />} />
              <Route path={ROUTES.BLOGS} element={<BlogsPage />} />
              <Route path={ROUTES.BLOG_DETAIL} element={<BlogDetailPage />} />
              <Route path={ROUTES.FAQ} element={<FaqPage />} />
              <Route path={ROUTES.CONTACT} element={<ContactPage />} />
              <Route path={ROUTES.PARTNER} element={<BecomePartnerPage />} />
              <Route path={ROUTES.PRIVACY} element={<PrivacyPolicyPage />} />
              <Route path={ROUTES.TERMS} element={<TermsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </MainLayout>
      </BrowserRouter>
    </MotionConfig>
  );
}
