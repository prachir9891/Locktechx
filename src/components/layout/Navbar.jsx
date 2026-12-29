import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import BrandLogo from '../common/BrandLogo';
import { NAV_GROUPS, ROUTES } from '../../config/routes';

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-brand-border/90 bg-white/90 shadow-sm backdrop-blur-md'
          : 'border-b border-transparent bg-brand-surface/85 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex min-h-[4.5rem] max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to={ROUTES.HOME} aria-label="Go to homepage" className="shrink-0">
          <BrandLogo size="md" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          <NavLink
            to={ROUTES.HOME}
            className={({ isActive }) =>
              `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive ? 'text-brand-violet bg-brand-violetSoft/70' : 'text-brand-navy hover:text-brand-violet'
              }`
            }
          >
            Home
          </NavLink>

          {NAV_GROUPS.map((group) => {
            const isOpen = openDropdown === group.label;
            return (
              <div
                key={group.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(group.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenDropdown(isOpen ? null : group.label)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isOpen ? 'bg-brand-violetSoft/70 text-brand-violet' : 'text-brand-navy hover:text-brand-violet'
                  }`}
                >
                  {group.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 top-full w-80 pt-2"
                    >
                      <div className="rounded-2xl border border-brand-border bg-white p-2 shadow-elevated">
                        {group.items.map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            className="block rounded-xl p-3 transition-colors hover:bg-brand-surface"
                          >
                            <div className="text-sm font-semibold text-brand-navy">{item.title}</div>
                            <p className="mt-0.5 text-xs leading-relaxed text-brand-muted">
                              {item.description}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          <NavLink
            to={ROUTES.CONTACT}
            className={({ isActive }) =>
              `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive ? 'text-brand-violet bg-brand-violetSoft/70' : 'text-brand-navy hover:text-brand-violet'
              }`
            }
          >
            Contact
          </NavLink>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to={ROUTES.PARTNER}
            className="rounded-xl border border-brand-border bg-white px-4 py-2.5 text-sm font-semibold text-brand-navy transition-colors hover:border-brand-violet/40 hover:text-brand-violet"
          >
            Become a Partner
          </Link>
          <Link
            to={ROUTES.CONTACT}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-gradient px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow"
          >
            Request Demo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-xl border border-brand-border bg-white p-2 text-brand-navy lg:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            className="overflow-hidden border-t border-brand-border bg-white lg:hidden"
          >
            <div className="max-h-[82vh] space-y-5 overflow-y-auto px-4 py-5 sm:px-6">
              <Link
                to={ROUTES.HOME}
                className="block rounded-xl px-3 py-2 text-base font-semibold text-brand-navy hover:bg-brand-surface"
              >
                Home
              </Link>

              {NAV_GROUPS.map((group) => (
                <div key={group.label} className="space-y-1.5">
                  <div className="px-3 text-xs font-bold uppercase tracking-wider text-brand-violet">
                    {group.label}
                  </div>
                  {group.items.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block rounded-xl px-3 py-2 text-sm font-medium text-brand-navy hover:bg-brand-surface"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              ))}

              <div className="border-t border-brand-border pt-4 space-y-3">
                <Link
                  to={ROUTES.CONTACT}
                  className="block rounded-xl px-3 py-2 text-base font-semibold text-brand-navy hover:bg-brand-surface"
                >
                  Contact Us
                </Link>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <Link
                    to={ROUTES.PARTNER}
                    className="flex items-center justify-center rounded-xl border border-brand-border px-4 py-3 text-sm font-semibold text-brand-navy"
                  >
                    Become a Partner
                  </Link>
                  <Link
                    to={ROUTES.CONTACT}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-brand-gradient px-4 py-3 text-sm font-semibold text-white"
                  >
                    Request Demo
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
