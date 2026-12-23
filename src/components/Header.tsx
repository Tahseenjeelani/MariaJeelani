'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { useTheme } from '@/components/ui/ThemeProvider';
import { services } from '@/lib/services';

const topLinks = [
  { href: '/', label: 'Home' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/business-solutions', label: 'Business Solutions' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

function isPathActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggle } = useTheme();
  const reduced = useReducedMotion();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const servicesActive =
    pathname === '/services' || pathname.startsWith('/services/') || pathname.startsWith('/work/');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open && !servicesOpen) return;
    const handle = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        setServicesOpen(false);
        toggleRef.current?.focus();
      }
    };
    const handlePointer = (event: MouseEvent) => {
      if (
        servicesOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', handle);
    document.addEventListener('mousedown', handlePointer);
    return () => {
      window.removeEventListener('keydown', handle);
      document.removeEventListener('mousedown', handlePointer);
    };
  }, [open, servicesOpen]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link
            href="/"
            className={isPathActive(pathname, '/') ? 'is-active' : undefined}
            aria-current={isPathActive(pathname, '/') ? 'page' : undefined}
          >
            Home
          </Link>
          <div className="nav-dropdown" ref={dropdownRef}>
            <button
              ref={servicesButtonRef}
              type="button"
              className={`nav-link ${servicesActive ? 'is-active' : ''}`}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              aria-current={servicesActive && pathname === '/services' ? 'page' : undefined}
              onClick={() => setServicesOpen(!servicesOpen)}
              onKeyDown={(event) => {
                if (event.key === 'ArrowDown' && !servicesOpen) setServicesOpen(true);
              }}
            >
              Services
              <ChevronDown
                size={14}
                aria-hidden="true"
                className={servicesOpen ? 'is-open' : undefined}
              />
            </button>
            {servicesOpen && (
              <div className="nav-menu" role="menu" aria-label="Services">
                <Link
                  href="/services"
                  role="menuitem"
                  className={pathname === '/services' ? 'is-active' : undefined}
                  aria-current={pathname === '/services' ? 'page' : undefined}
                >
                  <strong>All Services</strong>
                  <span>Compare every service we offer</span>
                </Link>
                {services.map((service) => {
                  const href = `/services/${service.slug}`;
                  const active = isPathActive(pathname, href);
                  return (
                    <Link
                      key={service.slug}
                      href={href}
                      role="menuitem"
                      className={active ? 'is-active' : undefined}
                      aria-current={active ? 'page' : undefined}
                    >
                      <strong>{service.title}</strong>
                      <span>{service.tagline}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
          {topLinks.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={isPathActive(pathname, link.href) ? 'is-active' : undefined}
              aria-current={isPathActive(pathname, link.href) ? 'page' : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <button
            type="button"
            className="icon-button theme-toggle"
            onClick={toggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? (
              <Sun size={18} strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Moon size={18} strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>
          <Link className="button button-small button-primary header-cta" href="/start-project">
            Start a Project <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="icon-button mobile-menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: reduced ? 0.01 : 0.2 }}
          >
            <Link
              href="/"
              className={isPathActive(pathname, '/') ? 'is-active' : undefined}
              aria-current={isPathActive(pathname, '/') ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              <span>01</span> Home <ArrowUpRight size={22} aria-hidden="true" />
            </Link>
            <div className="mobile-nav-group">
              <button
                type="button"
                className={`mobile-nav-services-toggle ${servicesActive ? 'is-active' : ''}`}
                aria-expanded={mobileServicesOpen}
                aria-controls="mobile-services-navigation"
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              >
                <span>02</span> Services
                <ChevronDown
                  size={22}
                  aria-hidden="true"
                  className={mobileServicesOpen ? 'is-open' : undefined}
                />
              </button>
              {mobileServicesOpen && (
                <div id="mobile-services-navigation" className="mobile-subnav">
                  <Link
                    href="/services"
                    aria-current={pathname === '/services' ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    All Services
                  </Link>
                  {services.map((service) => {
                    const href = `/services/${service.slug}`;
                    const active = isPathActive(pathname, href);
                    return (
                      <Link
                        key={service.slug}
                        href={href}
                        className={active ? 'is-active' : undefined}
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setOpen(false)}
                      >
                        {service.navLabel}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
            {topLinks.slice(1).map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={isPathActive(pathname, link.href) ? 'is-active' : undefined}
                aria-current={isPathActive(pathname, link.href) ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                <span>0{index + 3}</span> {link.label} <ArrowUpRight size={22} aria-hidden="true" />
              </Link>
            ))}
            <Link href="/start-project" className="mobile-contact" onClick={() => setOpen(false)}>
              <span>06</span> Start a Project <ArrowUpRight size={22} aria-hidden="true" />
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
