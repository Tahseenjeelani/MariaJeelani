import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { getProject, projects } from '@/lib/projects';
import { canonical, site, socialImages } from '@/lib/site';
import { ProjectPreview } from '@/components/ProjectPreview';
import { SectionLabel } from '@/components/ui/Reveal';
import { CaseStudyDemo } from '@/components/CaseStudyDemo';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: 'Project not found' };
  return {
    title: `${project.title} — Project overview`,
    description: project.description,
    alternates: canonical(`/portfolio/${slug}`),
    openGraph: {
      title: `${project.title} | ${site.name}`,
      description: project.description,
      ...(site.url ? { url: `/portfolio/${slug}` } : {}),
      images: socialImages(`${site.name} — ${project.title} concept preview`),
    },
  };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = projects[(projects.findIndex((item) => item.slug === slug) + 1) % projects.length];
  return (
    <main id="main-content" className={`case-study project-${project.color}`}>
      <div className="container">
        <Link href="/portfolio" className="back-link">
          <ArrowLeft size={17} /> Back to portfolio
        </Link>
        <div className="case-heading">
          <div>
            <SectionLabel number={project.number}>PROJECT OVERVIEW / CONCEPT PREVIEW</SectionLabel>
            <h1>
              {project.title}
              <span>.</span>
            </h1>
            <p>{project.description}</p>
            <p className="case-problem-line">
              <strong>Business problem:</strong> {project.businessProblem}
            </p>
          </div>
          <div className="case-meta">
            <span>PROJECT CATEGORY</span>
            <strong>{project.category}</strong>
            <span>CONTENT STATUS</span>
            <strong>Clearly labelled concept / sample data</strong>
            <span>INTERACTIVE DEMONSTRATION</span>
            <strong>Available on this page — fictional sample data only</strong>
          </div>
        </div>
        <div className="case-hero">
          <ProjectPreview type={project.slug} />
          <CaseStudyDemo project={project} />
        </div>
        <div className="case-content">
          <aside>
            <span>INSIDE THIS PROJECT</span>
            <a href="#problem">01 / The problem</a>
            <a href="#solution">02 / The solution</a>
            <a href="#design">03 / Design decisions</a>
            <a href="#engineering">04 / Development approach</a>
            <a href="#outcome">05 / Outcome & next steps</a>
          </aside>
          <div>
            <section id="problem">
              <span>01 / THE PROBLEM</span>
              <h2>Start with what matters.</h2>
              <p>{project.problem}</p>
              <h3>Requirements to explore</h3>
              <ul>
                {project.requirements.map((item) => (
                  <li key={item}>
                    <Check size={16} />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
            <section id="solution">
              <span>02 / THE SOLUTION</span>
              <h2>A more considered way forward.</h2>
              <p>{project.solution}</p>
              <h3>What the demo lets you explore</h3>
              <ul>
                {project.functionality.map((item) => (
                  <li key={item}>
                    <Check size={16} />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
            <section id="design">
              <span>03 / DESIGN DECISIONS</span>
              <h2>Useful should feel good.</h2>
              <p>{project.design}</p>
            </section>
            <section id="engineering">
              <span>04 / DEVELOPMENT APPROACH</span>
              <h2>Built with intention.</h2>
              <p>{project.engineering}</p>
              <h3>Technologies</h3>
              <p>{project.technologies}</p>
            </section>
            <section id="outcome">
              <span>05 / OUTCOME & NEXT STEPS</span>
              <h2>Honest about what’s here.</h2>
              <p>{project.outcome}</p>
            </section>
          </div>
        </div>
        <div className="case-next">
          <div>
            <span>KEEP EXPLORING</span>
            <h2>
              {next.title}
              <span>.</span>
            </h2>
          </div>
          <Link href={`/portfolio/${next.slug}`} className="button button-primary">
            View next project <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="case-cta">
          <p>Have a problem worth solving?</p>
          <Link href="/start-project" className="button button-primary">
            Start a Project <ArrowUpRight size={19} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
