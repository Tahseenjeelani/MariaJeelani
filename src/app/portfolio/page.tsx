import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/projects';
import { canonical, site, socialImages } from '@/lib/site';
import { ProjectPreview } from '@/components/ProjectPreview';
import { PortfolioGallery } from '@/components/PortfolioGallery';
import { CaseStudyDemo } from '@/components/CaseStudyDemo';
import { PageHero } from '@/components/PageHero';
import { CtaSection } from '@/components/CtaSection';
import { Reveal, SectionLabel } from '@/components/ui/Reveal';

export const metadata: Metadata = {
  title: 'Portfolio — Interactive Project Demonstrations',
  description: `Explore ${site.name} project demonstrations: a business operations PWA, a communication platform and an education portal, each solving a defined business problem with sample data.`,
  alternates: canonical('/portfolio'),
  openGraph: {
    title: `Portfolio | ${site.name}`,
    description:
      'Interactive demonstrations of websites, web applications and business platforms — clearly labelled concepts with sample data.',
    ...(site.url ? { url: '/portfolio' } : {}),
    images: socialImages(`${site.name} portfolio`),
  },
};

export default function PortfolioPage() {
  const featured = projects[0];

  return (
    <main id="main-content">
      <PageHero
        eyebrow="PORTFOLIO"
        title={
          <>
            Our portfolio,
            <br />
            <span className="text-muted">in working demonstrations.</span>
          </>
        }
        intro="These are interactive concept previews built with fictional sample data — not client projects, and no results are claimed. They exist so you can feel how a well-scoped website, web application or business platform could work for your organisation."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Portfolio' }]}
      />

      <section className="section featured-project-section" aria-labelledby="featured-heading">
        <div className="container">
          <Reveal>
            <SectionLabel number="01">FEATURED PROJECT</SectionLabel>
          </Reveal>
          <div className="featured-project-grid">
            <Reveal className="featured-project-visual">
              <div className={`service-showcase service-showcase-large project-${featured.color}`}>
                <ProjectPreview type={featured.slug} />
              </div>
            </Reveal>
            <Reveal className="featured-project-copy" delay={0.08}>
              <p className="project-category-label">{featured.category}</p>
              <h2 id="featured-heading">{featured.title}</h2>
              <p>{featured.description}</p>
              <p className="project-problem">
                <strong>Business problem:</strong> {featured.businessProblem}
              </p>
              <ul className="detail-list">
                {featured.functionality.slice(0, 3).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="hero-actions featured-actions">
                <Link
                  href={`/portfolio/${featured.slug}`}
                  className="button button-outline"
                  aria-label={`View ${featured.title} project details`}
                >
                  View Project <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
                <CaseStudyDemo project={featured} />
              </div>
              <p className="project-tech">
                Concept preview · Sample data only · Demo built with React &amp; TypeScript
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section portfolio-gallery-section" aria-labelledby="gallery-heading">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <SectionLabel number="02">PROJECT GALLERY</SectionLabel>
              <h2 id="gallery-heading">
                Browse every
                <br />
                <span className="text-muted">demonstration.</span>
              </h2>
            </div>
            <div className="section-heading-aside">
              <p>
                Filter by type or search by the problem you are trying to solve. Open any project
                for the full overview, or launch its demo immediately.
              </p>
              <Link href="/start-project" className="text-link">
                Discuss a similar project <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <PortfolioGallery />
        </div>
      </section>

      <CtaSection
        heading="See something that fits your problem?"
        intro="Each demonstration is a starting point, not a template. Tell us your requirements and we will scope the version your business actually needs."
      />
    </main>
  );
}
