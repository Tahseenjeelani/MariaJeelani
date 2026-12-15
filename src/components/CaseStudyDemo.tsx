'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';
import type { Project } from '@/lib/projects';
import { DemoModal } from '@/components/DemoModal';

export function CaseStudyDemo({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className="button button-primary case-demo-button"
        onClick={() => setOpen(true)}
      >
        <Play size={16} fill="currentColor" /> Explore the interactive demo
      </button>
      {open && <DemoModal project={project} onClose={() => setOpen(false)} />}
    </>
  );
}
