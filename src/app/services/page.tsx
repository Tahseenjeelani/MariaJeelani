import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { services } from '@/lib/services';
import { getProject } from '@/lib/projects';
import { canonical, site, socialImages } from '@/lib/site';
import { ProjectPreview } from '@/components/ProjectPreview';
import { PageHero } from '@/components/PageHero';
import { CtaSection } from '@/components/CtaSection';
import { Reveal } from '@/components/ui/Reveal';

export const metadata: Metadata = {
  title: 'Services — Website Development, PWAs, Custom Software & Automation',
  description: `Explore ${site.name} services: website development, progressive web applications, custom business software and business process automation, each scoped around a real business problem.`,
  alternates: canonical('/services'),
  openGraph: {
    title: `Services | ${site.name}`,
    description:
      'Website development, progressive web applications, custom business software and business automation.',
    ...(site.url ? { url: '/services' } : {}),
    images: socialImages(`${site.name} services`),
  },
};

export default function ServicesPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="OUR SERVICES"
        title={
          <>
            Four services,
            <br />
            <span className="text-muted">one practical goal.</span>
          </>
        }
        intro="Every service below starts from a business problem — wasted time, scattered information, an outdated website — and ends with the simplest technology that solves it. Choose a service to see exactly what is included, who it helps and how we approach it."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
      />

      <section className="section service-index-section" aria-label="All services">
        <div className="container">
          {services.map((service, index) => {
            const showcase = getProject(service.showcaseProject);
            return (
              <Reveal key={service.slug} className={`service-row service-${service.color}`}>
                <div className="service-row-visual">
                  {showcase && (
                    <div className="service-showcase" aria-hidden="true">
                      <ProjectPreview type={showcase.slug} />
                    </div>
                  )}
                  <p className="service-showcase-caption">{service.showcaseCaption}</p>
                </div>
                <div className="service-row-copy">
                  <p className="service-row-number">
                    0{index + 1} — {service.category.toUpperCase()} SERVICE
                  </p>
                  <h2>{service.title}</h2>
                  <p className="service-row-summary">{service.summary}</p>
                  <p>{service.description}</p>
                  <ul className="service-row-benefits">
                    {service.benefits.slice(0, 3).map((benefit) => (
                      <li key={benefit}>
                        <Check size={16} aria-hidden="true" /> {benefit}
                      </li>
                    ))}
                  </ul>
                  <div className="service-row-actions">
                    <Link
                      href={`/services/${service.slug}`}
                      className="button button-primary"
                      aria-label={`Explore ${service.title} service`}
                    >
                      Explore Service <ArrowUpRight size={18} aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/start-project?service=${service.slug}`}
                      className="text-link"
                      aria-label={`Start a project enquiry for ${service.title}`}
                    >
                      Start a project <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section not-sure-section" aria-labelledby="not-sure-heading">
        <div className="container not-sure-panel">
          <Reveal>
            <h2 id="not-sure-heading">Not sure which service fits your problem?</h2>
            <p>
              That is normal — most business problems do not arrive labelled. Describe what is
              taking too long, going wrong or holding growth back, and we will recommend the
              simplest practical route, even if that is a standard website rather than custom
              software.
            </p>
            <Link href="/start-project?category=other" className="button button-outline">
              Describe your problem <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaSection
        heading="Ready to improve how your business works?"
        intro="Tell us the problem first. We will map it to the right service — or tell you honestly if a simpler option fits better."
      />
    </main>
  );
}
