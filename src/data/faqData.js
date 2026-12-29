import { BRAND_NAME } from '../config/brand';

export const FAQ_CATEGORIES = [
  'All',
  'Device Registration',
  'Digital Keys',
  'Payment Schedules',
  'Partner Onboarding',
  'Device Controls',
  'Technical Support',
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    category: 'Device Registration',
    question: `How does ${BRAND_NAME} register a financed smartphone at the retail counter?`,
    answer:
      'During handover of an eligible financed Android smartphone, the retailer uses an assigned digital activation key, records the device IMEI and agreed installment schedule, reviews the disclosure terms with the customer, and completes guided provisioning in a few minutes.',
  },
  {
    id: 'faq-2',
    category: 'Digital Keys',
    question: 'What are digital activation keys and how are they managed?',
    answer:
      'Digital activation keys are traceable credentials used to enroll eligible smartphones onto the platform. Distributors can allocate keys across their retail network in bulk or per store, and every key assignment or usage appears in a real-time ledger.',
  },
  {
    id: 'faq-3',
    category: 'Payment Schedules',
    question: 'How do automated EMI payment reminders work for customers?',
    answer:
      `${BRAND_NAME} sends structured pre-due and due-date notifications ahead of each scheduled installment. Clear payment reminders reduce accidental missed dates and ensure customers have accurate balance and retailer contact details.`,
  },
  {
    id: 'faq-4',
    category: 'Device Controls',
    question: 'Under what conditions are device restrictions applied or removed?',
    answer:
      'Device restrictions are applied only after an installment passes its configured grace period and in accordance with the customer’s signed financing terms. Emergency calling remains accessible, and full access is restored once payment settlement is verified.',
  },
  {
    id: 'faq-5',
    category: 'Device Controls',
    question: 'What happens to the device once all EMI installments are paid?',
    answer:
      'Once the final scheduled installment is confirmed and settled in the workspace, authorized policy removal releases the smartphone cleanly so the customer has unrestricted long-term ownership.',
  },
  {
    id: 'faq-6',
    category: 'Partner Onboarding',
    question: 'Who can join the platform as a partner?',
    answer:
      `Mobile device distributors, regional multi-brand retailers, single-store dealers, and NBFC or structured consumer lending partners can apply through the Become a Partner or Contact page to schedule a walkthrough with our team.`,
  },
  {
    id: 'faq-7',
    category: 'Technical Support',
    question: 'Does the platform keep an audit trail of team actions?',
    answer:
      'Yes. Role-based permissions govern what distributors, store staff, and managers can execute, while key transfers, enrollments, payment verifications, and device state updates are recorded with timestamps and operator IDs.',
  },
  {
    id: 'faq-8',
    category: 'Technical Support',
    question: 'How can partners get onboarding help or technical assistance?',
    answer:
      'Authorized partners receive onboarding guidance, documentation, and dedicated support channels to resolve enrollment questions, key allocation queries, or device synchronization checks during business hours.',
  },
];
