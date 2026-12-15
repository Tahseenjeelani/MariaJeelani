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
              Thoughtful design. Practical engineering.
              <br />
              Extraordinary possibilities.
            </p>
          </div>
          <div className="footer-links">
            <div>
              <span>EXPLORE</span>
              <Link href="/#work">Selected work</Link>
              <Link href="/#services">Our services</Link>
              <Link href="/#about">About MJ</Link>
            </div>
            <div>
              <span>LET’S CONNECT</span>
              <Link href="/#contact">
                Start a project <ArrowUpRight size={14} />
              </Link>
              <Link href="/#approach">Our approach</Link>
              <Link href="/#contact">
                Project enquiries <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
          <div className="footer-statement">
            <Monogram />
            <span>
              Ideas without limits.
              <br />
              <strong>Digital by design.</strong>
            </span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getUTCFullYear()} Maria Jeelani. All rights reserved.</p>
          <div>
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms & conditions</Link>
            <a href="#main-content" className="back-top">
              Back to top <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
