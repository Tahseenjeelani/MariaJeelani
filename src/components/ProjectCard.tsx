'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import type { Project } from '@/lib/projects';
import { ProjectPreview } from '@/components/ProjectPreview';

// Keep the large demo experience out of the initial portfolio chunk. The cards and
// project previews stay in the initial render; only the on-demand modal is client-loaded.
const DemoModal = dynamic(
  () => import('@/components/DemoModal').then((module) => module.DemoModal),
  {
    ssr: false,
    loading: () => <div className="demo-modal-loading">Loading demo…</div>,
  },
);

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const [demoOpen, setDemoOpen] = useState(false);
  return (
    <>
      <motion.article
        layout
        className={`project-card project-${project.color}`}
        initial={{ opacity: 1, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.4, delay: index * 0.07 }}
      >
        <Link
          href={`/portfolio/${project.slug}`}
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
              <Link href={`/portfolio/${project.slug}`}>{project.title}</Link>
            </h3>
          </div>
          <span className="project-status">Interactive demo</span>
        </div>
        <p className="project-description">{project.description}</p>
        <p className="project-problem">
          <strong>Business problem:</strong> {project.businessProblem}
        </p>
        <p className="project-tech">Demo built with React &amp; TypeScript · Sample data only</p>
        <div className="project-actions">
          <Link
            href={`/portfolio/${project.slug}`}
            className="button button-outline project-view-button"
            aria-label={`View ${project.title} project`}
          >
            View Project
          </Link>
          <button
            type="button"
            className="button button-primary project-demo-button"
            onClick={() => setDemoOpen(true)}
            aria-label={`Launch ${project.title} demo`}
          >
            <Play size={14} fill="currentColor" aria-hidden="true" /> Launch Demo
          </button>
        </div>
      </motion.article>
      {demoOpen && <DemoModal project={project} onClose={() => setDemoOpen(false)} />}
    </>
  );
}
