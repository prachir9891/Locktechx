import { BRAND_NAME } from '../config/brand';

export const DISTRIBUTOR_CONTENT = {
  heading: 'Expand Your Distribution Network with Greater Operational Clarity',
  intro:
    `${BRAND_NAME} equips smartphone distributors with structured digital key management, sub-dealer onboarding workflows, and territory-wide visibility from one organized workspace.`,
  features: [
    {
      title: 'Bulk Digital Key Allocation',
      description:
        'Assign activation keys to retail partners in bulk or individually while maintaining a real-time ledger of every key issued and consumed.',
      icon: 'Boxes',
    },
    {
      title: 'Streamlined Retailer Onboarding',
      description:
        'Create and verify new dealer accounts with structured KYC documentation tracking and scoped counter permissions.',
      icon: 'UserPlus',
    },
    {
      title: 'Territory & Branch Management',
      description:
        'Group retailers by city, district, or sales executive so regional managers monitor activity without overlapping spreadsheets.',
      icon: 'MapPinned',
    },
    {
      title: 'Live Key Balance Monitoring',
      description:
        'See available reserves across your distributor pool and partner counters, preventing activation delays during peak sales weekends.',
      icon: 'WalletCards',
    },
    {
      title: 'Network-Wide Reporting',
      description:
        'Review enrollment volume, active EMI schedules, and overdue trends across every retailer in your distribution footprint.',
      icon: 'LineChart',
    },
    {
      title: 'Responsive Partner Support',
      description:
        'Inspect device enrollment status and assist dealers quickly when customers update devices or confirm payments.',
      icon: 'Headset',
    },
  ],
  timeline: [
    {
      phase: 'Step 1',
      title: 'Distributor Workspace Activation',
      detail: 'Set up your master account, regional territories, and operational team roles.',
    },
    {
      phase: 'Step 2',
      title: 'Initial Key Pool Provisioning',
      detail: 'Receive your digital activation key inventory with transparent ledger tracking.',
    },
    {
      phase: 'Step 3',
      title: 'Retailer Network Onboarding',
      detail: 'Invite mobile retailers, verify profiles, and assign store-level key allowances.',
    },
    {
      phase: 'Step 4',
      title: 'Live Network Oversight',
      detail: 'Monitor activations, replenishment requests, and portfolio health across branches.',
    },
  ],
};

export const RETAILER_CONTENT = {
  heading: 'Make Every Financed Smartphone Sale Easier to Manage',
  intro:
    `Give your retail counter a dependable EMI locker app and payment workflow. Enroll eligible handsets smoothly, automate respectful reminders, and stay organized across every customer installment.`,
  expandableFeatures: [
    {
      title: 'Guided Customer Onboarding & Device Registration',
      summary: 'Capture customer details, device identifiers, and consent cleanly at sale time.',
      details:
        'Structured forms ensure IMEI details, down-payment amounts, and repayment dates are recorded accurately before the customer leaves the store.',
    },
    {
      title: 'Digital Key Management at the Counter',
      summary: 'Track available activation keys and request stock from your distributor effortlessly.',
      details:
        'Never lose track of how many financed sales your store can activate today. View key usage tied directly to customer device records.',
    },
    {
      title: 'Clear Installment Schedules & Automated Reminders',
      summary: 'Replace manual phone calls with scheduled pre-due and due-date notifications.',
      details:
        'Customers receive clear upcoming installment notices ahead of due dates, reducing confusion and improving on-time store collections.',
    },
    {
      title: 'Authorized Lock and Unlock Workflows',
      summary: 'Apply or lift device restrictions strictly according to documented policy.',
      details:
        'When an account passes its grace period, authorized controls restrict non-essential access while keeping emergency calling available. Verified payments restore access promptly.',
    },
    {
      title: 'Complete Customer Payment Records',
      summary: 'Maintain an organized ledger of every receipt, due cycle, and settlement note.',
      details:
        'Quickly look up any customer by name, phone, or device reference to answer billing questions in seconds.',
    },
    {
      title: 'Direct Distributor Coordination',
      summary: 'Communicate key replenishment and escalation requests inside your partner hierarchy.',
      details:
        'Stay connected with your regional distributor for activation assistance, key top-ups, and operational guidance.',
    },
  ],
  onboardingSteps: [
    {
      step: '01',
      title: 'Connect Through Your Distributor or Direct Inquiry',
      text: 'Complete store verification to receive your retailer workspace credentials.',
    },
    {
      step: '02',
      title: 'Load Your Digital Activation Keys',
      text: 'Receive keys in your store balance ready for eligible Android device enrollments.',
    },
    {
      step: '03',
      title: 'Enroll Your First Financed Handset',
      text: 'Follow the guided mobile setup, review terms with the customer, and activate the EMI calendar.',
    },
  ],
};

export const NBFC_CONTENT = {
  heading: 'Connected Device Intelligence for Modern Lending Operations',
  intro:
    `${BRAND_NAME} supports NBFCs, credit programs, and structured lending partners with transparent device lifecycle visibility, consistent reminder governance, and multi-partner reporting—without making unverified compliance or guaranteed recovery claims.`,
  pillars: [
    {
      title: 'Portfolio Repayment Visibility',
      description:
        'View active, upcoming, grace-period, and overdue financed devices across participating retail channels in a single structured console.',
      icon: 'Eye',
    },
    {
      title: 'Transparent Borrower Communication',
      description:
        'Standardize advance payment reminders and clear overdue notices so borrowers always understand due amounts and settlement channels.',
      icon: 'MessageSquareText',
    },
    {
      title: 'Configurable Device Policies',
      description:
        'Align grace windows, notification cadence, and restriction parameters with your lending institution’s documented credit policies.',
      icon: 'Settings2',
    },
    {
      title: 'Distributor & Dealer Coordination',
      description:
        'Bridge underwriting oversight and point-of-sale execution through role-scoped permissions and verified partner accountability.',
      icon: 'GitMerge',
    },
    {
      title: 'Auditable Operational Logs',
      description:
        'Every key issuance, enrollment record, policy change, and unlock event is preserved with operator identity and timestamp.',
      icon: 'FileCheck2',
    },
    {
      title: 'Exportable Operational Reporting',
      description:
        'Supply collections, operations, and finance teams with clean dataset exports for reconciliation and portfolio reviews.',
      icon: 'Database',
    },
  ],
  responsibleNote:
    'Note on Governance & Claims: Device management capabilities operate strictly alongside applicable local regulations, borrower consent agreements, and lending institution policies. LockTechX provides operational tooling and does not guarantee specific repayment percentages or replace independent legal and regulatory counsel.',
};
