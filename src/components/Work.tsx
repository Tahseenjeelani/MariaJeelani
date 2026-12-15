'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { projects, type ProjectSlug } from '@/lib/projects';
import { ProjectPreview } from '@/components/ProjectPreview';
import { Reveal, SectionLabel } from '@/components/ui/Reveal';
import { DemoModal } from '@/components/DemoModal';

const filters = ['All work', 'Applications', 'Platforms'];

export function Work() {
  const [filter, setFilter] = useState('All work');
  const [demo, setDemo] = useState<ProjectSlug | null>(null);
  const visible = projects.filter((project) => filter === 'All work' || project.filter === filter);

  return (
    <section id="work" className="section work-section" aria-labelledby="work-heading">
      <div className="container">
        <Reveal>
          <SectionLabel number="01">SELECTED WORK</SectionLabel>
        </Reveal>
        <Reveal className="section-heading work-heading">
          <div>
            <h2 id="work-heading">
              Good ideas.
              <br />
              <span className="text-muted">Extraordinary execution.</span>
            </h2>
          </div>
          <div className="section-heading-aside">
            <p>
              A glimpse into what we can build.
              <br />
              Real categories. Thoughtful possibilities.
            </p>
            <a href="#project-grid" className="text-link">
              Explore the possibilities <ArrowDownRightIcon />
            </a>
          </div>
        </Reveal>
        <Reveal className="work-toolbar">
          <div className="work-filters" role="group" aria-label="Filter selected work">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                className={filter === item ? 'active' : ''}
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
              >
                {item}
                {item === 'All work' && <span>03</span>}
              </button>
            ))}
          </div>
          <span className="sample-note">
            <span /> CONCEPT PREVIEWS / SAMPLE DATA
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
                  aria-label={`Explore ${project.title} concept`}
                >
                  <span className="project-number">0{index + 1} / CONCEPT</span>
                  <ProjectPreview type={project.slug} />
                  <span className="project-open">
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
                  <button
                    type="button"
                    className="demo-button"
                    onClick={() => setDemo(project.slug)}
                    aria-label={`Try ${project.title} interactive demo`}
                  >
                    <Play size={13} fill="currentColor" /> Try demo
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        <Reveal className="work-foot">
          <p>
            <span>01 — 03</span> Every great product starts with a better question.
          </p>
          <Link href="/#contact" className="text-link">
            What could we build together? <ArrowRight size={17} />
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
