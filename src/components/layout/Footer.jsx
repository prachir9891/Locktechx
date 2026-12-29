import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Clock, ShieldCheck } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { BRAND_NAME, CONTACT_CONFIG } from '../../config/brand';
import { ROUTES } from '../../config/routes';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-border bg-brand-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Summary */}
          <div className="lg:col-span-2">
            <Link to={ROUTES.HOME} className="inline-block">
              <BrandLogo showTagline lightText size="md" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {BRAND_NAME} provides modern EMI management software, digital activation keys, and responsible mobile device management for distributors, mobile retailers, and lending partners.
            </p>
            <div className="mt-5 space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-cyan" />
                <a
                  href={`tel:${CONTACT_CONFIG.phoneNumber}`}
                  className="font-medium text-white transition-colors hover:text-brand-cyan"
                >
                  {CONTACT_CONFIG.phoneNumber}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-brand-cyan" />
                <span className="break-all sm:break-normal">{CONTACT_CONFIG.salesEmail}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-brand-cyan" />
                <span>{CONTACT_CONFIG.businessHours}</span>
              </div>
              <div className="flex items-start gap-2 pt-1 text-slate-400">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
                <span>Emergency calling remains preserved on managed devices under policy control.</span>
              </div>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to={ROUTES.PLATFORM} className="hover:text-brand-cyan transition-colors">
                  Platform Overview
                </Link>
              </li>
              <li>
                <Link to={ROUTES.HOW_IT_WORKS} className="hover:text-brand-cyan transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to={ROUTES.FEATURES} className="hover:text-brand-cyan transition-colors">
                  Product Features
                </Link>
              </li>
              <li>
                <Link to={ROUTES.MOBILE_APP} className="hover:text-brand-cyan transition-colors">
                  Mobile Application
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions Links */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to={ROUTES.DISTRIBUTORS} className="hover:text-brand-cyan transition-colors">
                  Distributor Solutions
                </Link>
              </li>
              <li>
                <Link to={ROUTES.RETAILERS} className="hover:text-brand-cyan transition-colors">
                  Retailer Solutions
                </Link>
              </li>
              <li>
                <Link to={ROUTES.NBFC} className="hover:text-brand-cyan transition-colors">
                  NBFC &amp; Lending Partners
                </Link>
              </li>
              <li>
                <Link to={ROUTES.PARTNER} className="hover:text-brand-cyan transition-colors">
                  Become a Partner
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to={ROUTES.ABOUT} className="hover:text-brand-cyan transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to={ROUTES.BLOGS} className="hover:text-brand-cyan transition-colors">
                  Blogs &amp; Resources
                </Link>
              </li>
              <li>
                <Link to={ROUTES.FAQ} className="hover:text-brand-cyan transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to={ROUTES.CONTACT} className="hover:text-brand-cyan transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to={ROUTES.PRIVACY} className="hover:text-brand-cyan transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to={ROUTES.TERMS} className="hover:text-brand-cyan transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {year} {BRAND_NAME}. All rights reserved.
          </p>
          <p>
            Designed for responsible smartphone financing workflows and transparent partner operations.
          </p>
        </div>
      </div>
    </footer>
  );
}
