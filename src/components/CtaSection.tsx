import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

export function CtaSection({
  heading = 'Ready to start your project?',
  intro = 'Tell us what you are building and the problem it should solve. We will reply with sensible next steps — no obligation to proceed.',
  primaryHref = '/start-project',
  primaryLabel = 'Start Your Project',
  secondaryHref = '/contact',
  secondaryLabel = 'Contact Us',
}: {
  heading?: string;
  intro?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="section cta-section" aria-labelledby="cta-heading">
      <div className="container">
        <Reveal className="cta-panel">
          <div className="cta-copy">
            <h2 id="cta-heading">{heading}</h2>
            <p>{intro}</p>
          </div>
          <div className="cta-actions">
            <Link href={primaryHref} className="button button-primary">
              {primaryLabel} <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link href={secondaryHref} className="button button-outline">
              {secondaryLabel} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
