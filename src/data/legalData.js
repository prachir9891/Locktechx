import { BRAND_NAME, CONTACT_CONFIG } from '../config/brand';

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
