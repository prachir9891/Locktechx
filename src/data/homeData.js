import { BRAND_NAME } from '../config/brand';
import { ROUTES } from '../config/routes';

export const HERO_DEMO_STAGES = [
  {
    id: 'upcoming',
    label: 'Upcoming Installment',
    statusTag: 'Active Policy • On Schedule',
    statusTone: 'cyan',
    deviceModel: 'Demo Financed Smartphone',
    accountRef: 'DEMO-8492',
    installmentProgress: 'Installment 4 of 9',
    dueAmount: 'Scheduled EMI Due in 5 Days',
    summary:
      'Automated reminder queued across SMS and app alert so the customer stays informed ahead of the billing date.',
    actionLabel: 'Reminder Scheduled',
    screenHeadline: 'Upcoming Payment Notice',
    screenBody:
      'Friendly pre-due alert displayed cleanly inside the customer portal with verified payment instructions.',
    deviceLocked: false,
  },
  {
    id: 'overdue',
    label: 'Payment Overdue',
    statusTag: 'Grace Window Elapsed',
    statusTone: 'amber',
    deviceModel: 'Demo Financed Smartphone',
    accountRef: 'DEMO-8492',
    installmentProgress: 'Installment 5 of 9',
    dueAmount: 'Overdue Notice Active',
    summary:
      'After the configured grace period expires, authorized policy controls restrict non-essential device functions while preserving emergency calling.',
    actionLabel: 'Policy Restriction Applied',
    screenHeadline: 'Installment Overdue — Action Required',
    screenBody:
      'Authorized finance locker notice shows exact overdue installment details, retailer contact, and direct repayment reference.',
    deviceLocked: true,
  },
  {
    id: 'verification',
    label: 'Payment Verification',
    statusTag: 'Settlement Under Review',
    statusTone: 'violet',
    deviceModel: 'Demo Financed Smartphone',
    accountRef: 'DEMO-8492',
    installmentProgress: 'Installment 5 of 9',
    dueAmount: 'Payment Reference Submitted',
    summary:
      'Once the retailer or lending desk confirms payment receipt, the verification event is logged with timestamp and operator ID.',
    actionLabel: 'Verifying Settlement',
    screenHeadline: 'Payment Confirmation Received',
    screenBody:
      'Transaction reference synced with the EMI management software ledger for instant auditability and unlock authorization.',
    deviceLocked: true,
  },
  {
    id: 'restored',
    label: 'Restored Access',
    statusTag: 'Active Policy • Normal Access',
    statusTone: 'emerald',
    deviceModel: 'Demo Financed Smartphone',
    accountRef: 'DEMO-8492',
    installmentProgress: 'Installment 5 of 9 Settled',
    dueAmount: 'Next Due: Cycle 6',
    summary:
      'Full smartphone usability resumes automatically upon verification, keeping the repayment history updated across retailer and partner dashboards.',
    actionLabel: 'Full Access Restored',
    screenHeadline: 'Device Access Restored',
    screenBody:
      'Thank you for confirming your installment. Normal device access is active and your schedule has advanced to the next cycle.',
    deviceLocked: false,
  },
];

export const BENTO_CAPABILITIES = [
  {
    id: 'partner-management',
    title: 'Multi-Tier Channel Architecture',
    description:
      'Organize regional distributors, branch outlets, and retail operators under role-scoped permissions with live operational visibility.',
    icon: 'Network',
    span: 'lg:col-span-2',
    accent: 'violet',
    tag: 'Channel Hierarchy',
  },
  {
    id: 'digital-keys',
    title: 'Traceable Key Inventory',
    description:
      'Provision, transfer, and reconcile activation credentials instantaneously with an immutable branch-level audit trail.',
    icon: 'KeyRound',
    span: 'lg:col-span-1',
    accent: 'cyan',
    tag: 'Key Ledger',
  },
  {
    id: 'installment-monitoring',
    title: 'Live EMI Schedule Ledger',
    description:
      'View upcoming billing cycles, settled receipts, and grace-window accounts across every enrolled handset in seconds.',
    icon: 'CalendarClock',
    span: 'lg:col-span-1',
    accent: 'navy',
    tag: 'Repayment Clarity',
  },
  {
    id: 'smart-notifications',
    title: 'Automated Borrower Alerts',
    description:
      'Dispatch courteous pre-due and billing-day notifications automatically so buyers never miss a scheduled payment by oversight.',
    icon: 'BellRing',
    span: 'lg:col-span-2',
    accent: 'cyan',
    tag: 'Proactive Outreach',
  },
  {
    id: 'authorized-control',
    title: 'Consent-Backed Policy Locks',
    description:
      'Enforce or release temporary usage restrictions strictly under signed financing terms while keeping emergency calls reachable.',
    icon: 'ShieldCheck',
    span: 'lg:col-span-1',
    accent: 'violet',
    tag: 'Policy Driven',
  },
  {
    id: 'business-reports',
    title: 'Exportable Portfolio Analytics',
    description:
      'Inspect store enrollment volume, key utilization rates, and settlement activity through structured operational reports.',
    icon: 'BarChart3',
    span: 'lg:col-span-2',
    accent: 'navy',
    tag: 'Operational Insights',
  },
];

export const ECOSYSTEM_ROLES = [
  {
    id: 'distributor',
    title: 'Regional Distributors',
    tag: 'Channel Supply & Territory Control',
    accent: 'violet',
    upstream: 'Central Key Pool',
    downstream: 'Authorized Retail Counters',
    headline: 'Keep every dealer stocked and accountable without manual spreadsheets',
    summary:
      'Distribution leads manage territory-wide digital key reserves, approve new store profiles, and track daily activation velocity across districts from one live ledger.',
    highlights: [
      'Instant digital key transfers across sub-dealer branches',
      'Store-level credit & activation history visibility',
      'Automated low-balance alerts before peak retail weekends',
    ],
    ctaLabel: 'Explore Distributor Console',
    ctaTo: ROUTES.DISTRIBUTORS,
  },
  {
    id: 'retailer',
    title: 'Retail Counter Teams',
    tag: 'Checkout Enrollment & Billing',
    accent: 'cyan',
    upstream: 'Distributor Key Balance',
    downstream: 'Customer Handset & Schedule',
    headline: 'Turn financed phone handovers into a clean three-minute checkout flow',
    summary:
      'Counter staff verify handset identifiers, walk buyers through transparent EMI dates, and let automated reminders handle routine due-date outreach.',
    highlights: [
      'Guided IMEI capture & customer consent acknowledgment',
      'One-tap payment verification with instant ledger sync',
      'Organized daily view of upcoming and overdue installments',
    ],
    ctaLabel: 'Explore Retailer App',
    ctaTo: ROUTES.RETAILERS,
  },
  {
    id: 'lender',
    title: 'Credit & NBFC Desks',
    tag: 'Portfolio Rules & Audit Trail',
    accent: 'navy',
    upstream: 'Retail Enrollment Stream',
    downstream: 'Policy & Grace Governance',
    headline: 'Apply uniform repayment policies across hundreds of partner shops',
    summary:
      'Lending operations teams configure grace periods, standardize reminder cadences, and audit every device state transition with operator timestamps.',
    highlights: [
      'Configurable grace windows aligned to credit policy',
      'Role-scoped permissions for risk and collections teams',
      'Exportable reconciliation logs across partner territories',
    ],
    ctaLabel: 'Explore Lending Solutions',
    ctaTo: ROUTES.NBFC,
  },
  {
    id: 'customer',
    title: 'Smartphone Buyers',
    tag: 'Clarity & Continuous Safety',
    accent: 'emerald',
    upstream: 'Verified Retail Handover',
    downstream: 'Unrestricted Ownership',
    headline: 'Clear installment visibility with essential emergency access preserved',
    summary:
      'Buyers receive upfront schedule disclosures, advance payment alerts ahead of due dates, and clean policy release once the final installment settles.',
    highlights: [
      'Advance reminders before any grace window expires',
      'Clear payment reference & store support visibility',
      'Emergency calling remains active under every policy state',
    ],
    ctaLabel: 'See Mobile Experience',
    ctaTo: ROUTES.MOBILE_APP,
  },
];

export const WORKFLOW_STAGES = [
  {
    step: '01',
    title: 'Configure your partner network',
    description:
      'Establish distributor, retailer, and finance manager accounts with clearly scoped access permissions inside the admin console.',
    detail:
      'Role-based onboarding ensures each branch or sub-dealer only accesses the accounts and reports relevant to their territory.',
  },
  {
    step: '02',
    title: 'Assign device activation credentials',
    description:
      'Distribute digital activation keys from the central pool to authorized retail counters with real-time ledger tracking.',
    detail:
      'Every key assignment and return is recorded with timestamps so inventory reconciliation stays accurate.',
  },
  {
    step: '03',
    title: 'Register an eligible financed smartphone',
    description:
      'Enroll the device at the point of sale with customer consent, IMEI verification, and the agreed EMI repayment calendar.',
    detail:
      'The mobile EMI locker setup takes only a few guided steps via QR provisioning or installer pairing.',
  },
  {
    step: '04',
    title: 'Monitor installments and communicate payment status',
    description:
      'Automated notifications alert customers before due dates while dashboards surface upcoming and overdue accounts clearly.',
    detail:
      'Consistent communication helps retail teams address delays early instead of relying on ad-hoc follow-up calls.',
  },
  {
    step: '05',
    title: 'Verify payment and update device access according to the agreed policy',
    description:
      'Confirm installment receipt in the workspace to restore full device access automatically and advance the repayment schedule.',
    detail:
      'Once all scheduled installments conclude, authorized policy removal releases the handset cleanly to full customer ownership.',
  },
];

export const SOLUTION_PILLARS = [
  {
    id: 'distributors',
    badge: 'Regional Distributors',
    title: 'Control Territory Key Pools & Dealer Networks',
    summary:
      'Replace manual allocation sheets with instant digital key transfers, store verification, and live regional visibility.',
    points: ['Bulk & single-store key distribution', 'Branch-level inventory & audit logs'],
    to: ROUTES.DISTRIBUTORS,
    cta: 'Distributor Solutions',
    accent: 'violet',
  },
  {
    id: 'retailers',
    badge: 'Mobile Retailers',
    title: 'Speed Up Checkout & Automate EMI Follow-Ups',
    summary:
      'Enroll financed handsets in minutes, automate pre-due customer reminders, and verify payments right from your store.',
    points: ['Guided mobile EMI locker setup', 'Instant settlement & unlock sync'],
    to: ROUTES.RETAILERS,
    cta: 'Retailer Solutions',
    accent: 'cyan',
  },
  {
    id: 'nbfc',
    badge: 'NBFCs & Lenders',
    title: 'Standardize Governance Across Lending Partners',
    summary:
      'Align grace windows, borrower communication rules, and portfolio reporting across every participating retail counter.',
    points: ['Configurable credit policy rules', 'Timestamped operator audit trails'],
    to: ROUTES.NBFC,
    cta: 'Lending Solutions',
    accent: 'navy',
  },
];

export const WORKSPACE_TABS = [
  {
    id: 'overview',
    label: 'Device Overview',
    title: 'Live Device Lifecycle & Policy Status',
    subtitle: 'Illustrative workspace view displaying enrolled handset state and sync health.',
    metrics: [
      { label: 'Policy State', value: 'Configured Active' },
      { label: 'Enrollment Mode', value: 'Managed Provisioning' },
      { label: 'Last Sync Check', value: 'Real-Time Heartbeat' },
    ],
    rows: [
      { col1: 'Device ID #LT-2041', col2: 'Android Handset • IMEI Verified', col3: 'Active Schedule' },
      { col1: 'Device ID #LT-2042', col2: 'Android Handset • IMEI Verified', col3: 'Reminder Sent' },
      { col1: 'Device ID #LT-2043', col2: 'Android Handset • IMEI Verified', col3: 'Grace Period' },
    ],
  },
  {
    id: 'installments',
    label: 'Installment Records',
    title: 'Structured Customer EMI Calendars',
    subtitle: 'Track down payment, tenure cycles, due dates, and settlement timestamps clearly.',
    metrics: [
      { label: 'Schedule View', value: 'Monthly / Bi-Weekly' },
      { label: 'Due Alerts', value: 'Automated Queue' },
      { label: 'Receipt Logging', value: 'Reference Verified' },
    ],
    rows: [
      { col1: 'Cycle 01–04', col2: 'Settled via Verified Counter Receipt', col3: 'Completed' },
      { col1: 'Cycle 05', col2: 'Upcoming Due Window', col3: 'Notice Queued' },
      { col1: 'Cycle 06–09', col2: 'Future Scheduled Installments', col3: 'Pending' },
    ],
  },
  {
    id: 'keys',
    label: 'Digital Key Balance',
    title: 'Transparent Activation Key Ledger',
    subtitle: 'Monitor available, assigned, and utilized digital keys across every branch.',
    metrics: [
      { label: 'Allocation Type', value: 'Instant Digital Transfer' },
      { label: 'Audit Trail', value: 'Full History Logged' },
      { label: 'Reconciliation', value: 'Branch-Level View' },
    ],
    rows: [
      { col1: 'Distributor Pool', col2: 'Master Key Reserve & Transfers', col3: 'Balanced' },
      { col1: 'Retail Branch A', col2: 'Point-of-Sale Enrollment Keys', col3: 'Active Stock' },
      { col1: 'Retail Branch B', col2: 'Sub-Dealer Assigned Keys', col3: 'Active Stock' },
    ],
  },
  {
    id: 'history',
    label: 'Payment History',
    title: 'Auditable Settlement & Receipt Log',
    subtitle: 'Review recorded installment transactions with operator and reference metadata.',
    metrics: [
      { label: 'Entry Source', value: 'Retailer / Finance Desk' },
      { label: 'Verification', value: 'Reference ID Linked' },
      { label: 'Export Format', value: 'CSV / Operational PDF' },
    ],
    rows: [
      { col1: 'TXN-REF-901', col2: 'Installment Settled • Operator Verified', col3: 'Posted' },
      { col1: 'TXN-REF-844', col2: 'Installment Settled • Operator Verified', col3: 'Posted' },
      { col1: 'TXN-REF-782', col2: 'Down Payment Recorded at Handover', col3: 'Posted' },
    ],
  },
  {
    id: 'partners',
    label: 'Partner Management',
    title: 'Hierarchical Dealer & Team Directory',
    subtitle: 'Manage distributor territories, retail outlets, and role permissions cleanly.',
    metrics: [
      { label: 'Access Control', value: 'Role-Based Scopes' },
      { label: 'Onboarding', value: 'Verified Partner Profiles' },
      { label: 'Status Controls', value: 'Activate / Suspend' },
    ],
    rows: [
      { col1: 'Regional Distributor', col2: 'Key Allocation & Territory Oversight', col3: 'Enabled' },
      { col1: 'Store Manager', col2: 'Enrollment & Payment Confirmation', col3: 'Enabled' },
      { col1: 'Collections Desk', col2: 'Reminder & Policy Review Access', col3: 'Enabled' },
    ],
  },
  {
    id: 'recovery',
    label: 'Recovery Workflow',
    title: 'Policy-Guided Overdue Resolution',
    subtitle: 'Escalate overdue accounts gracefully from polite alerts to authorized device restrictions.',
    metrics: [
      { label: 'Stage 1', value: 'Pre-Due & Due Reminders' },
      { label: 'Stage 2', value: 'Configured Grace Window' },
      { label: 'Stage 3', value: 'Authorized Policy Restriction' },
    ],
    rows: [
      { col1: 'Step A — Notify', col2: 'Customer receives clear overdue details', col3: 'Automated' },
      { col1: 'Step B — Restrict', col2: 'Policy lock applied with emergency call access', col3: 'Authorized' },
      { col1: 'Step C — Restore', col2: 'Verified settlement unlocks device cleanly', col3: 'Instant Sync' },
    ],
  },
  {
    id: 'insights',
    label: 'Business Insights',
    title: 'Operational Reporting & Portfolio Clarity',
    subtitle: 'Spot active schedules, key utilization trends, and collection bottlenecks early.',
    metrics: [
      { label: 'Branch Metrics', value: 'Enrollment & Due Status' },
      { label: 'Report Cadence', value: 'Daily / Monthly Views' },
      { label: 'Data Hygiene', value: 'Unified Ledger Sync' },
    ],
    rows: [
      { col1: 'Enrollment Summary', col2: 'Devices registered by branch & period', col3: 'Live View' },
      { col1: 'Repayment Queue', col2: 'Upcoming vs. overdue schedule breakdown', col3: 'Live View' },
      { col1: 'Key Utilization', col2: 'Keys issued vs. activated across network', col3: 'Live View' },
    ],
  },
];

export const SECURITY_CONTROLS = [
  {
    title: 'Role-Based Access Governance',
    description:
      'Separate permissions for administrators, distributors, store operators, and support desks ensure sensitive actions remain restricted to authorized personnel.',
    status: 'Supported',
  },
  {
    title: 'Transparent Customer Disclosures',
    description:
      'Financing terms, reminder cadence, and policy conditions are communicated upfront during handset enrollment so customers know exactly what to expect.',
    status: 'Supported',
  },
  {
    title: 'Authorized Lock & Unlock Actions',
    description:
      'Device restriction and restoration commands execute only through authenticated sessions aligned with the documented financing agreement.',
    status: 'Supported',
  },
  {
    title: 'Payment Verification Before Release',
    description:
      'Unlock workflows tie directly to verified payment entries and operator accountability to prevent accidental or unauthorized state changes.',
    status: 'Supported',
  },
  {
    title: 'Immutable Operational Activity Logs',
    description:
      'Key transfers, device enrollments, policy updates, and unlock commands generate timestamped audit entries for internal review.',
    status: 'Supported',
  },
  {
    title: 'Responsible Data Minimization',
    description:
      'The platform focuses on enrollment, device identifier, and installment workflow metadata while avoiding unnecessary access to private personal media.',
    status: 'Supported',
  },
  {
    title: 'Automated Payment Gateway Webhooks',
    description:
      `Direct settlement webhook adapters with third-party payment aggregators are planned as an optional enterprise integration module for ${BRAND_NAME}.`,
    status: 'Proposed Feature',
  },
];
