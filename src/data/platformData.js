import { BRAND_NAME } from '../config/brand';

export const PLATFORM_PILLARS = [
  {
    title: 'Unified Web & Mobile Operations',
    description:
      `${BRAND_NAME} connects back-office managers, territory distributors, and store-floor retail staff through synchronized web dashboards and mobile workflows.`,
    icon: 'Layers',
  },
  {
    title: 'Configurable Financing Policies',
    description:
      'Set installment intervals, grace durations, reminder schedules, and post-completion release rules tailored to your business model.',
    icon: 'Sliders',
  },
  {
    title: 'Traceable Digital Key Economy',
    description:
      'Replace informal paper tracking with instant digital key allocation, balance alerts, and transparent partner-to-partner transfers.',
    icon: 'KeyRound',
  },
  {
    title: 'Customer-First Communication',
    description:
      'Prioritize timely notifications and clear repayment instructions before any authorized device restriction is triggered.',
    icon: 'MessageSquareCheck',
  },
];

export const FEATURE_GROUPS = [
  {
    category: 'Device Lifecycle & Enrollment',
    items: [
      {
        title: 'Guided Smartphone Registration',
        detail:
          'Enroll eligible Android smartphones during retail handover with structured IMEI validation and customer consent logging.',
      },
      {
        title: 'Authorized EMI Locker Controls',
        detail:
          'Apply policy-aligned usage restrictions when installments remain unresolved past the agreed grace window, while retaining emergency calling.',
      },
      {
        title: 'Clean Tenure Completion Release',
        detail:
          'Release managed policies smoothly once the final installment is verified, completing the customer ownership journey.',
      },
    ],
  },
  {
    category: 'EMI & Payment Management',
    items: [
      {
        title: 'Flexible Installment Schedules',
        detail:
          'Support common smartphone financing frequencies, down-payment tracking, and custom due dates from a single EMI management software interface.',
      },
      {
        title: 'Automated EMI Payment Reminder Software',
        detail:
          'Send proactive pre-due, due-day, and overdue notifications so borrowers stay aware without constant manual dialing.',
      },
      {
        title: 'Verified Settlement Logging',
        detail:
          'Record payment references, dates, and operator confirmations with clean audit trails before updating device status.',
      },
    ],
  },
  {
    category: 'Partner & Network Administration',
    items: [
      {
        title: 'Multi-Tier Partner Hierarchy',
        detail:
          'Organize master distributors, regional sub-distributors, and retail shops with scoped permissions and branch-level visibility.',
      },
      {
        title: 'Real-Time Digital Key Allocation',
        detail:
          'Transfer, reclaim, or audit activation keys instantaneously across your partner network with zero manual guesswork.',
      },
      {
        title: 'Centralized Operational Reporting',
        detail:
          'Generate clear summaries of enrolled devices, due installments, key balances, and team activity for daily reviews.',
      },
    ],
  },
];

export const MOBILE_APP_HIGHLIGHTS = [
  {
    title: 'Fast Counter Provisioning',
    description:
      'Designed for busy retail floors so store staff can register a financed smartphone in minutes without slowing down checkout.',
  },
  {
    title: 'On-the-Go Payment Updates',
    description:
      'Retailers and authorized field coordinators can verify settlements and trigger device status updates directly from mobile.',
  },
  {
    title: 'Live Key Balance Check',
    description:
      'Check remaining digital activation keys, request top-ups from your distributor, and review recent activations anytime.',
  },
  {
    title: 'Clear Customer Notice Screen',
    description:
      'Customers see structured payment due information, retailer contact details, and emergency call access in a clean, respectful UI.',
  },
];
