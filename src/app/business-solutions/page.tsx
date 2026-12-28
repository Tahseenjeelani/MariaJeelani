import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { availableSolutions, futureSolutions } from '@/lib/solutions';
import { services } from '@/lib/services';
import { canonical, site, socialImages } from '@/lib/site';
import { PageHero } from '@/components/PageHero';
import { CtaSection } from '@/components/CtaSection';
import { Reveal, SectionLabel } from '@/components/ui/Reveal';

export const metadata: Metadata = {
  title: 'Business Solutions — Digital Operations, Automation & Future Expansion',
  description: `Business technology solutions from ${site.name}: digital business systems, operations, inventory, customer management and automation available now — plus clearly labelled coming-soon logistics, supply chain, administration and operational management solutions.`,
  alternates: canonical('/business-solutions'),
  openGraph: {
    title: `Business Solutions | ${site.name}`,
    description:
      'Available-now digital business solutions and clearly labelled future logistics, supply chain and operational capabilities.',
    ...(site.url ? { url: '/business-solutions' } : {}),
    images: socialImages(`${site.name} business solutions`),
  },
};

export default function BusinessSolutionsPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="BUSINESS SOLUTIONS"
        title={
          <>
            Technology organised
            <br />
            <span className="text-muted">around your operations.</span>
          </>
        }
        intro="Beyond individual services, we help businesses digitise the way they run: records, workflows, customer information, inventory and reporting. Available capabilities are separated clearly from our planned future expansion below."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Business Solutions' }]}
      >
        <ul className="page-hero-chips" aria-label="Available now at a glance">
          <li>
            <Check size={15} aria-hidden="true" /> Websites &amp; web applications
          </li>
          <li>
            <Check size={15} aria-hidden="true" /> Custom business software
          </li>
          <li>
            <Check size={15} aria-hidden="true" /> Workflow automation
          </li>
          <li>
            <Check size={15} aria-hidden="true" /> Interactive demonstrations
          </li>
        </ul>
      </PageHero>

      <section className="section" aria-labelledby="available-heading">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <SectionLabel number="01">AVAILABLE NOW</SectionLabel>
              <h2 id="available-heading">
                Capabilities you can
                <br />
                <span className="text-muted">commission today.</span>
              </h2>
            </div>
            <div className="section-heading-aside">
              <p>
                Each solution below is delivered through one of our four services. Several are shown
                as working demonstrations with sample data.
              </p>
            </div>
          </Reveal>

          <div className="solution-page-grid">
            {availableSolutions.map((solution, index) => (
              <Reveal key={solution.title} delay={index * 0.05}>
                <article className="solution-card solution-page-card">
                  <div className="solution-top">
                    <span className="solution-icon">
                      <solution.icon size={22} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="solution-status">{solution.status}</span>
                  </div>
                  <h3>{solution.title}</h3>
                  <p>{solution.description}</p>
                  <p className="solution-detail">{solution.detail}</p>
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

          <Reveal className="solution-connections">
            <h3>How the capabilities connect</h3>
            <p>
              A typical engagement combines them: a website captures demand, a custom application
              manages the work, automation removes the repetitive steps, and reporting makes the
              whole operation visible.
            </p>
            <ol className="solution-flow">
              {services.map((service, index) => (
                <li key={service.slug}>
                  <span aria-hidden="true">0{index + 1}</span>
                  <Link href={`/services/${service.slug}`}>{service.title}</Link>
                  {index < services.length - 1 && (
                    <ArrowRight size={16} aria-hidden="true" className="solution-flow-arrow" />
                  )}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="section future-expansion-section" aria-labelledby="future-heading">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <SectionLabel number="02">FUTURE EXPANSION</SectionLabel>
              <h2 id="future-heading">
                Coming soon,
                <br />
                <span className="text-muted">honestly labelled.</span>
              </h2>
            </div>
            <div className="section-heading-aside">
              <p>
                These capabilities are in development. They are not operational yet — we are sharing
                the direction early, not selling what does not exist.
              </p>
            </div>
          </Reveal>

          <div className="solution-page-grid">
            {futureSolutions.map((solution, index) => (
              <Reveal key={solution.title} delay={index * 0.05}>
                <article className="solution-card solution-page-card is-future">
                  <div className="solution-top">
                    <span className="solution-icon">
                      <solution.icon size={22} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="solution-status is-coming-soon">{solution.status}</span>
                  </div>
                  <h3>{solution.title}</h3>
                  <p>{solution.description}</p>
                  <p className="solution-detail">{solution.detail}</p>
                  <Link
                    href={solution.href}
                    className="text-link solution-link"
                    aria-label={`Register your interest in ${solution.title}`}
                  >
                    {solution.cta} <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        heading="Start with the problem, not the product"
        intro="Tell us what is taking too long or going wrong operationally. We will recommend the available capability that fits — and say so plainly if your need belongs to a future service."
        primaryHref="/start-project"
        primaryLabel="Start a Project"
        secondaryHref="/contact"
        secondaryLabel="Contact Us"
      />
    </main>
  );
}
