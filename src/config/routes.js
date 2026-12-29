import { BRAND_NAME } from './brand';

export const ROUTES = {
  HOME: '/',
  PLATFORM: '/platform',
  HOW_IT_WORKS: '/how-it-works',
  DISTRIBUTORS: '/solutions/distributors',
  RETAILERS: '/solutions/retailers',
  NBFC: '/solutions/nbfc-lenders',
  FEATURES: '/features',
  MOBILE_APP: '/mobile-app',
  ABOUT: '/about',
  BLOGS: '/blogs',
  BLOG_DETAIL: '/blogs/:slug',
  FAQ: '/faq',
  CONTACT: '/contact',
  PARTNER: '/become-partner',
  PRIVACY: '/privacy-policy',
  TERMS: '/terms-and-conditions',
};

export const NAV_GROUPS = [
  {
    label: 'Platform',
    items: [
      {
        title: 'Platform Overview',
        description: 'Unified EMI management software and device lifecycle workspace.',
        to: ROUTES.PLATFORM,
      },
      {
        title: 'How It Works',
        description: 'Five-stage smartphone financing workflow from key setup to closure.',
        to: ROUTES.HOW_IT_WORKS,
      },
      {
        title: 'Product Features',
        description: 'Explore digital keys, installment alerts, and authorized device controls.',
        to: ROUTES.FEATURES,
      },
      {
        title: 'Mobile Application',
        description: 'Dedicated retail counter & field-ready Android EMI locker app experience.',
        to: ROUTES.MOBILE_APP,
      },
    ],
  },
  {
    label: 'Solutions',
    items: [
      {
        title: 'Distributor Solutions',
        description: 'Bulk digital key allocation, territory visibility, and dealer support.',
        to: ROUTES.DISTRIBUTORS,
      },
      {
        title: 'Retailer Solutions',
        description: 'Faster customer enrollment, installment schedules, and payment reminders.',
        to: ROUTES.RETAILERS,
      },
      {
        title: 'NBFC & Lending Partners',
        description: 'Portfolio repayment visibility and configurable device policy workflows.',
        to: ROUTES.NBFC,
      },
    ],
  },
  {
    label: 'Resources',
    items: [
      {
        title: 'Blogs & Resources',
        description: `Practical guides on mobile device management and smartphone financing.`,
        to: ROUTES.BLOGS,
      },
      {
        title: 'Frequently Asked Questions',
        description: `Answers on digital keys, onboarding, device restrictions, and support.`,
        to: ROUTES.FAQ,
      },
      {
        title: 'About Us',
        description: `Learn about ${BRAND_NAME}'s mission, product philosophy, and values.`,
        to: ROUTES.ABOUT,
      },
    ],
  },
];
