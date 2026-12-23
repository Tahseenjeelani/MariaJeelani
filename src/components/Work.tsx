'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { projects, type ProjectSlug } from '@/lib/projects';
import { ProjectPreview } from '@/components/ProjectPreview';
import { Reveal, SectionLabel } from '@/components/ui/Reveal';
import { DemoModal } from '@/components/DemoModal';

const filters = ['All projects', 'Applications', 'Platforms'];

export function Work() {
  const [filter, setFilter] = useState('All projects');
  const [demo, setDemo] = useState<ProjectSlug | null>(null);
  const visible = projects.filter(
    (project) => filter === 'All projects' || project.filter === filter,
  );

  return (
    <section id="portfolio" className="section work-section" aria-labelledby="work-heading">
      <div className="container">
        <Reveal>
          <SectionLabel number="02">PORTFOLIO</SectionLabel>
        </Reveal>
        <Reveal className="section-heading work-heading">
          <div>
            <h2 id="work-heading">
              Our portfolio,
              <br />
              <span className="text-muted">in action.</span>
            </h2>
          </div>
          <div className="section-heading-aside">
            <p>
              Try each demonstration in your browser to see how a website, web application or custom
              platform could work for your business.
            </p>
            <a href="#project-grid" className="text-link">
              Browse the projects <ArrowDownRightIcon />
            </a>
          </div>
        </Reveal>
        <Reveal className="work-toolbar">
          <div className="work-filters" role="group" aria-label="Filter portfolio projects">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                className={filter === item ? 'active' : ''}
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
              >
                {item}
                {item === 'All projects' && <span>03</span>}
              </button>
            ))}
          </div>
          <span className="sample-note">
            <span aria-hidden="true" /> CONCEPT PREVIEWS / SAMPLE DATA — NOT CLIENT PROJECTS
          </span>
        </Reveal>
        <motion.div layout className="project-grid" id="project-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <motion.article
                layout
                key={project.slug}
                className={`project-card project-${project.color}`}
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
              >
                <Link
                  href={`/work/${project.slug}`}
                  className="project-image"
                  aria-label={`View ${project.title} project details`}
                >
                  <span className="project-number">0{index + 1} / CONCEPT DEMO</span>
                  <ProjectPreview type={project.slug} />
                  <span className="project-open" aria-hidden="true">
                    <ArrowUpRight size={20} />
                  </span>
                </Link>
                <div className="project-info">
                  <div>
                    <p>{project.category}</p>
                    <h3>
                      <Link href={`/work/${project.slug}`}>{project.title}</Link>
                    </h3>
                  </div>
                  <span className="project-status">Interactive demo</span>
                </div>
                <p className="project-description">{project.description}</p>
                <p className="project-problem">
                  <strong>Business problem:</strong> {project.businessProblem}
                </p>
                <p className="project-tech">
                  Demo built with React &amp; TypeScript · Sample data only
                </p>
                <div className="project-actions">
                  <Link
                    href={`/work/${project.slug}`}
                    className="button button-outline project-view-button"
                    aria-label={`View ${project.title} project`}
                  >
                    View Project
                  </Link>
                  <button
                    type="button"
                    className="button button-primary project-demo-button"
                    onClick={() => setDemo(project.slug)}
                    aria-label={`Launch ${project.title} demo`}
                  >
                    <Play size={14} fill="currentColor" aria-hidden="true" /> Launch Demo
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        <Reveal className="work-foot">
          <p>
            <span>THREE DEMONSTRATIONS</span> Each one explores a real category of business problem.
          </p>
          <Link href="/#contact" className="text-link">
            Discuss a similar project <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
      {demo && (
        <DemoModal
          project={projects.find((item) => item.slug === demo)!}
          onClose={() => setDemo(null)}
        />
      )}
    </section>
  );
}

function ArrowDownRightIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 6l12 12M18 7v11H7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
