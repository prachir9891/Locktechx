import { BRAND_NAME, CONTACT_CONFIG } from '../config/brand';

export const PRIVACY_SECTIONS = [
  {
    title: '1. Scope & Purpose of Data Processing',
    body: `${BRAND_NAME} provides mobile device management, digital activation key administration, and EMI installment tracking software for authorized distributors, mobile retailers, and lending partners. Information collected through this website and platform workflows is used strictly to deliver partner onboarding, product demonstrations, device enrollment lifecycle management, and payment reminder operations.`,
  },
  {
    title: '2. Categories of Information Handled',
    body: 'Depending on whether you visit our website or operate an authorized partner account, processed information may include business contact details (name, company name, business email, phone number, city/state), partner hierarchy identifiers, device enrollment metadata (such as IMEI and policy state), and installment schedule or settlement logs entered by authorized retail or lending operators.',
  },
  {
    title: '3. Device Management & Customer Transparency',
    body: `When a financed smartphone is enrolled onto ${BRAND_NAME}, enrollment occurs at the point of sale with customer disclosure and documented consent under the applicable financing agreement. Our device management policies focus on installment status communication and authorized policy controls—never accessing unrelated personal files, private photos, or personal conversations.`,
  },
  {
    title: '4. Role-Based Access & Security Practices',
    body: 'Access to operational dashboards is segmented by partner role (administrator, distributor, retailer, or finance desk). Actions such as digital key allocation, payment verification, and device policy updates are logged with timestamps and operator identifiers to support accountability.',
  },
  {
    title: '5. Data Retention & Legal Review Notice',
    body: `Inquiry records and operational logs are retained only as long as necessary to fulfill business communications, contractual obligations, or applicable legal recordkeeping duties. [Legal Review Required Before Publication: Update this section with exact retention periods, regional data protection statutory references, and designated Grievance/Data Protection Officer contact details prior to production launch. Contact: ${CONTACT_CONFIG.legalEmail}]`,
  },
];

export const TERMS_SECTIONS = [
  {
    title: '1. Platform Scope & Authorized Business Use',
    body: `${BRAND_NAME} offers B2B software tools for smartphone financing workflows, including digital activation key management, installment schedule monitoring, automated payment alerts, and authorized device control. Access to operational consoles is restricted to verified business partners acting under lawful retail or lending agreements.`,
  },
  {
    title: '2. Partner Responsibilities & Customer Consent',
    body: 'Distributors, mobile retailers, and lending partners are solely responsible for obtaining explicit, informed customer consent before enrolling any financed smartphone into device management. Partners must clearly disclose installment terms, grace periods, reminder practices, and authorized restriction policies at the time of sale.',
  },
  {
    title: '3. Acceptable Use of Device Control Features',
    body: 'Authorized restriction and unlock workflows may only be triggered in alignment with verified installment status and the underlying customer financing contract. Emergency calling access must remain preserved, and device restrictions must be lifted promptly upon verified settlement or final tenure completion.',
  },
  {
    title: '4. No Guaranteed Recovery or Legal Advice',
    body: `${BRAND_NAME} provides operational software infrastructure to organize workflows and support payment communication. Nothing on this website constitutes financial, legal, or regulatory advice, nor does ${BRAND_NAME} guarantee specific collection outcomes or repayment percentages.`,
  },
  {
    title: '5. Governing Law & Pre-Launch Legal Review Flag',
    body: `[Legal Review Required Before Publication: Insert registered corporate entity name, company registration/CIN details, governing jurisdiction, arbitration/dispute resolution venue, SLA terms, and verified legal notice address prior to live commercial deployment. Legal contact placeholder: ${CONTACT_CONFIG.legalEmail}]`,
  },
];
