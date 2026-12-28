import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { Solutions } from '@/components/Solutions';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { ProjectCard } from '@/components/ProjectCard';
import { CtaSection } from '@/components/CtaSection';
import { Reveal, SectionLabel } from '@/components/ui/Reveal';
import { projects } from '@/lib/projects';
import { site } from '@/lib/site';

const capabilities = [
  { label: 'WEBSITE DEVELOPMENT', href: '/services/website-development' },
  { label: 'PROGRESSIVE WEB APPS', href: '/services/progressive-web-apps' },
  { label: 'CUSTOM BUSINESS SOFTWARE', href: '/services/custom-software' },
  { label: 'BUSINESS AUTOMATION', href: '/services/business-automation' },
];

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    alternateName: site.shortName,
    ...(site.url ? { url: site.url, logo: `${site.url}${site.logoPng}` } : {}),
    description: site.description,
    knowsAbout: [
      'Website development',
      'Progressive web applications',
      'Custom business software',
      'Business automation',
    ],
  };
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Hero />
      <div className="capability-strip">
        <div className="container">
          {capabilities.map((capability) => (
            <span className="capability-item" key={capability.label}>
              <Link href={capability.href}>{capability.label}</Link>
              <Sparkles aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      <Services />

      <section
        id="featured-projects"
        className="section featured-section"
        aria-labelledby="featured-heading"
      >
        <div className="container">
          <Reveal>
            <SectionLabel number="02">FEATURED PROJECTS</SectionLabel>
          </Reveal>
          <Reveal className="section-heading work-heading">
            <div>
              <h2 id="featured-heading">
                Featured projects,
                <br />
                <span className="text-muted">ready to explore.</span>
              </h2>
            </div>
            <div className="section-heading-aside">
              <p>
                Interactive concept previews with fictional sample data — open one, try the demo,
                and picture the equivalent built around your business.
              </p>
              <Link href="/portfolio" className="text-link">
                View Full Portfolio <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <div className="project-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
          <Reveal className="featured-foot">
            <Link href="/portfolio" className="button button-outline">
              View Full Portfolio <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <WhyChooseUs />
      <Solutions />
      <CtaSection />
    </main>
  );
}
