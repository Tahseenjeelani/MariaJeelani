import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Logo, Monogram } from '@/components/ui/Logo';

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
              <span>EXPLORE</span>
              <Link href="/#home">Home</Link>
              <Link href="/#services">Services</Link>
              <Link href="/#portfolio">Portfolio</Link>
              <Link href="/#about">About</Link>
            </div>
            <div>
              <span>GET STARTED</span>
              <Link href="/#contact">
                Start a Project <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <Link href="/#solutions">Business Solutions</Link>
              <Link href="/#approach">Our Approach</Link>
              <Link href="/#contact">Contact</Link>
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
