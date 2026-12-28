import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { getService, services } from '@/lib/services';
import { getProject } from '@/lib/projects';
import { canonical, site, socialImages } from '@/lib/site';
import { ProjectPreview } from '@/components/ProjectPreview';
import { ProjectCard } from '@/components/ProjectCard';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CtaSection } from '@/components/CtaSection';
import { Reveal, SectionLabel } from '@/components/ui/Reveal';

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: 'Service not found' };
  return {
    title: service.title,
    description: service.summary,
    alternates: canonical(`/services/${service.slug}`),
    openGraph: {
      title: `${service.title} | ${site.name}`,
      description: service.summary,
      ...(site.url ? { url: `/services/${service.slug}` } : {}),
      images: socialImages(`${site.name} — ${service.title}`),
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const showcase = getProject(service.showcaseProject);
  const related = service.relatedProjects
    .map((projectSlug) => getProject(projectSlug))
    .filter((project) => project !== undefined);
  const Icon = service.icon;

  return (
    <main id="main-content" className={`service-page service-${service.color}`}>
      <section className="page-hero service-detail-hero" aria-labelledby="service-heading">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' },
              { label: service.title },
            ]}
          />
          <div className="service-detail-hero-grid">
            <div>
              <p className="page-eyebrow">
                <Icon size={15} aria-hidden="true" /> {service.tagline}
              </p>
              <h1 id="service-heading">{service.title}</h1>
              <p className="page-intro">{service.description}</p>
              <div className="hero-actions service-detail-actions">
                <Link
                  href={`/start-project?service=${service.slug}`}
                  className="button button-primary"
                >
                  Start a Project <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
                <Link href="/portfolio" className="button button-outline">
                  View Portfolio <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
            {showcase && (
              <div className="service-detail-visual">
                <div className="service-showcase service-showcase-large" aria-hidden="true">
                  <ProjectPreview type={showcase.slug} />
                </div>
                <p>
                  <span className="status-dot" aria-hidden="true" /> {service.showcaseCaption} —
                  illustrative preview
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="problems-heading">
        <div className="container">
          <Reveal>
            <SectionLabel number="01">PROBLEMS THIS SOLVES</SectionLabel>
            <h2 id="problems-heading" className="detail-heading">
              Sound familiar?
            </h2>
          </Reveal>
          <div className="problem-grid">
            {service.problems.map((problem, index) => (
              <Reveal key={problem} delay={index * 0.05}>
                <article className="problem-card">
                  <span aria-hidden="true">0{index + 1}</span>
                  <p>{problem}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section detail-split-section" aria-labelledby="features-heading">
        <div className="container detail-split">
          <Reveal className="detail-sticky">
            <SectionLabel number="02">KEY FEATURES</SectionLabel>
            <h2 id="features-heading">What is included</h2>
            <p>
              A practical feature set agreed with you up front — no surprise extras, and no features
              promised that are not part of the agreed scope.
            </p>
            <Link href={`/start-project?service=${service.slug}`} className="text-link">
              Discuss your requirements <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
          <div className="feature-list">
            {service.features.map((feature, index) => (
              <Reveal key={feature} delay={index * 0.04}>
                <article className="feature-item">
                  <span className="feature-check" aria-hidden="true">
                    <Check size={17} />
                  </span>
                  <p>{feature}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="benefits-heading">
        <div className="container">
          <div className="benefit-panels">
            <Reveal className="benefit-panel">
              <SectionLabel number="03">BUSINESS BENEFITS</SectionLabel>
              <h2 id="benefits-heading">What improves for your business</h2>
              <ul className="detail-list">
                {service.benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="benefit-panel" delay={0.08}>
              <SectionLabel number="04">WHO IT HELPS</SectionLabel>
              <h2>Types of businesses that benefit</h2>
              <ul className="detail-list">
                {service.audiences.map((audience) => (
                  <li key={audience}>{audience}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section detail-split-section" aria-labelledby="process-heading">
        <div className="container">
          <Reveal>
            <SectionLabel number="05">DEVELOPMENT APPROACH</SectionLabel>
            <h2 id="process-heading" className="detail-heading">
              How a {service.navLabel.toLowerCase()} project runs
            </h2>
          </Reveal>
          <ol className="process-steps">
            {service.process.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.05}>
                  <article className="process-step">
                    <span aria-hidden="true">0{index + 1}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section" aria-labelledby="related-heading">
          <div className="container">
            <Reveal className="section-heading">
              <div>
                <SectionLabel number="06">SEE IT IN ACTION</SectionLabel>
                <h2 id="related-heading">
                  Relevant portfolio
                  <br />
                  <span className="text-muted">demonstrations.</span>
                </h2>
              </div>
              <div className="section-heading-aside">
                <p>
                  Interactive concepts built with fictional sample data — a realistic starting point
                  for what we could build for you.
                </p>
                <Link href="/portfolio" className="text-link">
                  View full portfolio <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
            <div className="project-grid related-project-grid">
              {related.map((project, index) => (
                <ProjectCard key={project.slug} project={project} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section faq-section" aria-labelledby="faq-heading">
        <div className="container faq-container">
          <Reveal>
            <SectionLabel number="07">COMMON QUESTIONS</SectionLabel>
            <h2 id="faq-heading" className="detail-heading">
              Frequently asked questions
            </h2>
          </Reveal>
          <div className="faq-list">
            {service.faqs.map((faq) => (
              <details key={faq.question} className="faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
          <Reveal className="faq-more">
            <p>
              Still deciding?{' '}
              <Link href={`/start-project?service=${service.slug}`}>Describe your project</Link> and
              we will tell you honestly whether this service fits.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaSection
        heading={`Start your ${service.navLabel.toLowerCase()} project`}
        intro="Share a few details about what you need. We will reply with sensible next steps and an honest view of scope and cost."
        primaryHref={`/start-project?service=${service.slug}`}
        primaryLabel="Start a Project"
        secondaryHref="/contact"
        secondaryLabel="Contact Us"
      />
    </main>
  );
}
