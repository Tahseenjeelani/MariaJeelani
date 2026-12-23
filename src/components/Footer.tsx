import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Logo, Monogram } from '@/components/ui/Logo';
import { services } from '@/lib/services';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Logo footer />
            <p>
              Websites, progressive web applications,
              <br />
              custom business software and automation
              <br />
              for growing businesses.
            </p>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            <div>
              <span>COMPANY</span>
              <Link href="/about">About Us</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/business-solutions">Business Solutions</Link>
            </div>
            <div>
              <span>SERVICES</span>
              {services.map((service) => (
                <Link key={service.slug} href={`/services/${service.slug}`}>
                  {service.navLabel}
                </Link>
              ))}
            </div>
            <div>
              <span>EXPLORE</span>
              <Link href="/portfolio">Portfolio</Link>
              <Link href="/services">All Services</Link>
              <Link href="/start-project">
                Start a Project <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </nav>
          <div className="footer-statement" aria-hidden="true">
            <Monogram />
            <span>
              Digital solutions.
              <br />
              <strong>Real business impact.</strong>
            </span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getUTCFullYear()} Maria Jeelani. All rights reserved.</p>
          <div>
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms &amp; conditions</Link>
            <a href="#main-content" className="back-top">
              Back to top <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
