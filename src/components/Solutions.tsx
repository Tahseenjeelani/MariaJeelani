import Link from 'next/link';
import { ArrowUpRight, Boxes, GraduationCap, Settings2, Truck, Users } from 'lucide-react';
import { Reveal, SectionLabel } from '@/components/ui/Reveal';

const solutions = [
  {
    icon: Settings2,
    title: 'Business Operations',
    description:
      'Digitise records, workflows, reporting and routine administrative processes in one clear workspace.',
    status: 'Demo available',
    href: '/work/business-operations',
    cta: 'See the operations demo',
  },
  {
    icon: Boxes,
    title: 'Inventory Management',
    description:
      'Improve stock visibility, inventory tracking and operational control instead of relying on scattered spreadsheets.',
    status: 'Demo available',
    href: '/work/business-operations',
    cta: 'See inventory in the demo',
  },
  {
    icon: Users,
    title: 'Customer Management',
    description:
      'Organise customer information, enquiries and service conversations so nothing important gets lost between tools.',
    status: 'Demo available',
    href: '/work/communication-platform',
    cta: 'See the communication demo',
  },
  {
    icon: GraduationCap,
    title: 'Education Management',
    description:
      'Support digital learning, course communication and educational administration in one approachable portal.',
    status: 'Demo available',
    href: '/work/education-portal',
    cta: 'See the education demo',
  },
  {
    icon: Truck,
    title: 'Logistics & Supply Chain',
    description:
      'Planned future solutions for operational coordination, shipment tracking and supply-chain management.',
    status: 'Coming soon',
    href: '/#contact',
    cta: 'Register your interest',
  },
] as const;

export function Solutions() {
  return (
    <section
      id="solutions"
      className="section solutions-section"
      aria-labelledby="solutions-heading"
    >
      <div className="container">
        <Reveal>
          <SectionLabel number="03">BUSINESS SOLUTIONS</SectionLabel>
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
          </div>
        </Reveal>
        <div className="solution-grid">
          {solutions.map((solution, index) => (
            <Reveal key={solution.title} delay={index * 0.06}>
              <article className="solution-card">
                <div className="solution-top">
                  <span className="solution-icon">
                    <solution.icon size={22} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span
                    className={`solution-status ${solution.status === 'Coming soon' ? 'is-coming-soon' : ''}`}
                  >
                    {solution.status}
                  </span>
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
