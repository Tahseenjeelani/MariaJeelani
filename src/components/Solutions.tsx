import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { availableSolutions } from '@/lib/solutions';
import { Reveal, SectionLabel } from '@/components/ui/Reveal';

export function Solutions() {
  return (
    <section
      id="solutions"
      className="section solutions-section"
      aria-labelledby="solutions-heading"
    >
      <div className="container">
        <Reveal>
          <SectionLabel number="04">BUSINESS SOLUTIONS</SectionLabel>
        </Reveal>
        <Reveal className="section-heading">
          <div>
            <h2 id="solutions-heading">
              Solutions for real
              <br />
              <span className="text-muted">business challenges.</span>
            </h2>
          </div>
          <div className="section-heading-aside">
            <p>
              We start with the operational problem — the paperwork, chasing and repetition — then
              build the simplest technology that solves it.
            </p>
            <Link href="/business-solutions" className="text-link">
              Explore all business solutions <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
        <div className="solution-grid">
          {availableSolutions.map((solution, index) => (
            <Reveal key={solution.title} delay={index * 0.06}>
              <article className="solution-card">
                <div className="solution-top">
                  <span className="solution-icon">
                    <solution.icon size={22} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="solution-status">{solution.status}</span>
                </div>
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
                <Link
                  href={solution.href}
                  className="text-link solution-link"
                  aria-label={`${solution.cta} — ${solution.title}`}
                >
                  {solution.cta} <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
